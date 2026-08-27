const form = document.getElementById("qrForm");
const urlInput = document.getElementById("urlInput");
const qrCode = document.getElementById("qrCode");
const emptyState = document.getElementById("emptyState");
const downloadButton = document.getElementById("downloadButton");
const message = document.getElementById("message");

let qrCanvas = null;

form.addEventListener("submit", event => {
    event.preventDefault();
    createQrCode();
});

downloadButton.addEventListener("click", () => {
    if (!qrCanvas) {
        return;
    }

    const link = document.createElement("a");
    link.download = "qr-code.png";
    link.href = qrCanvas.toDataURL("image/png");
    link.click();
});

function createQrCode() {
    let url = urlInput.value.trim();

    if (!url) {
        showMessage("Masukkan link terlebih dahulu.");
        return;
    }

    if (!/^https?:\/\//i.test(url)) {
        url = `https://${url}`;
    }

    try {
        new URL(url);
    } catch {
        showMessage("Link yang dimasukkan tidak valid.");
        return;
    }

    qrCode.innerHTML = "";
    qrCanvas = null;
    new QRCode(qrCode, {
        text: url,
        width: 280,
        height: 280,
        colorDark: "#111827",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
    });

    const canvas = qrCode.querySelector("canvas");
    const image = qrCode.querySelector("img");

    if (canvas) {
        qrCanvas = canvas;
    } else if (image) {
        convertImageToCanvas(image);
    }

    emptyState.classList.add("hidden");
    downloadButton.classList.remove("hidden");
    message.textContent = `QR Code untuk ${url}`;
}

function convertImageToCanvas(image) {
    const draw = () => {
        const canvas = document.createElement("canvas");
        canvas.width = image.naturalWidth || 280;
        canvas.height = image.naturalHeight || 280;
        canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
        image.replaceWith(canvas);
        qrCanvas = canvas;
    };

    if (image.complete) {
        draw();
    } else {
        image.addEventListener("load", draw, { once: true });
    }
}

function showMessage(text) {
    message.textContent = text;
}
