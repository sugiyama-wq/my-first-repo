"use strict";

// 現在のタブURLを保持する変数
let currentUrl = "";
let currentQr = null;

const qrEl = document.getElementById("qr");
const urlEl = document.getElementById("url");
const msgEl = document.getElementById("msg");

// 指定URLからQRコードを生成する。誤り訂正レベルを順に試し、
// URLが長くて容量オーバーになる場合はレベルを下げて再試行する。
function buildQr(text) {
  const levels = ["M", "L"];
  let lastError = null;
  for (const level of levels) {
    try {
      const qr = qrcode(0, level); // 0 = タイプ自動選択
      qr.addData(text);
      qr.make();
      return qr;
    } catch (e) {
      lastError = e;
    }
  }
  throw lastError || new Error("QRコードを生成できませんでした");
}

function init() {
  chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
    const tab = tabs && tabs[0];
    currentUrl = (tab && tab.url) || "";

    if (!currentUrl) {
      msgEl.textContent = "URLを取得できませんでした。";
      return;
    }

    urlEl.textContent = currentUrl;

    try {
      currentQr = buildQr(currentUrl);
      // SVGで描画（拡大してもぼやけない）
      qrEl.innerHTML = currentQr.createSvgTag({ cellSize: 6, margin: 2, scalable: true });
    } catch (e) {
      msgEl.textContent = "QR生成エラー: " + (e && e.message ? e.message : e);
    }
  });
}

// URLをクリップボードにコピー
document.getElementById("copy").addEventListener("click", function () {
  if (!currentUrl) return;
  navigator.clipboard.writeText(currentUrl).then(
    function () {
      msgEl.style.color = "#2e7d32";
      msgEl.textContent = "URLをコピーしました。";
    },
    function () {
      msgEl.style.color = "#c0392b";
      msgEl.textContent = "コピーに失敗しました。";
    }
  );
});

// QRコードをPNGとして保存
document.getElementById("download").addEventListener("click", function () {
  if (!currentQr) return;
  const gifDataUrl = currentQr.createDataURL(10, 2); // ライブラリ生成のGIF
  const img = new Image();
  img.onload = function () {
    const canvas = document.createElement("canvas");
    canvas.width = img.width;
    canvas.height = img.height;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0);
    const pngUrl = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = pngUrl;
    a.download = "qrcode.png";
    a.click();
  };
  img.onerror = function () {
    msgEl.style.color = "#c0392b";
    msgEl.textContent = "画像の生成に失敗しました。";
  };
  img.src = gifDataUrl;
});

init();
