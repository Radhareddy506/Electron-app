const video = document.getElementById("video");
const captureBtn = document.getElementById("capture");
const statusEl = document.getElementById("status");

// Start camera
navigator.mediaDevices
  .getUserMedia({ video: true })
  .then((stream) => {
    video.srcObject = stream;
  })
  .catch((err) => console.error("Camera error:", err));

captureBtn.addEventListener("click", async () => {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;

  for (let i = 1; i <= 4; i++) {
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL("image/png");
    const filePath = await window.electronAPI.savePhoto(dataUrl, i);
    statusEl.innerText = `Saved photo ${i}: ${filePath}`;
    await new Promise((res) => setTimeout(res, 1000)); // 1-second delay
  }

  statusEl.innerText = "✅ All 4 photos saved!";
});
