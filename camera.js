const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const fs = require("fs");

function createWindow() {
  const win = new BrowserWindow({
    width: 900,
    height: 700,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
    },
  });

  win.loadFile("index.html");
}

// Save photo
ipcMain.handle("save-photo", async (event, { dataUrl, index }) => {
  const photosDir = path.join(__dirname, "photos");
  if (!fs.existsSync(photosDir)) fs.mkdirSync(photosDir);

  const base64Data = dataUrl.replace(/^data:image\/png;base64,/, "");
  const filePath = path.join(photosDir, `photo_${index}.png`);

  fs.writeFileSync(filePath, base64Data, "base64");
  return filePath;
});

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
