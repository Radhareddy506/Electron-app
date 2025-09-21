const { app, BrowserWindow } = require("electron");
const fs = require("fs");
const path = require("path");

let win;

function createWindow() {
  win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });

  // Load a simple HTML content
  win.loadURL(
    "data:text/html;charset=utf-8," +
      encodeURIComponent(`
    <html>
    <head><title>Screenshot App</title></head>
    <body>
      <h1>🖼️ Electron Screenshot App</h1>
      <button id="capture">Take 4 Screenshots</button>
      <p id="status"></p>
      <script>
        const { ipcRenderer } = require('electron');
        const btn = document.getElementById('capture');
        const status = document.getElementById('status');

        btn.addEventListener('click', () => {
          ipcRenderer.invoke('capture-screenshots');
        });

        ipcRenderer.on('screenshot-status', (event, msg) => {
          status.innerText = msg;
        });
      </script>
    </body>
    </html>
  `)
  );
}

// Capture screenshots
const { ipcMain } = require("electron");

ipcMain.handle("capture-screenshots", async () => {
  for (let i = 1; i <= 4; i++) {
    const image = await win.capturePage();
    const buffer = image.toPNG();
    const fileName = `screenshot_${i}.png`;
    fs.writeFileSync(path.join(__dirname, fileName), buffer);
    win.webContents.send(
      "screenshot-status",
      `Saved screenshot ${i}: ${fileName}`
    );
    await new Promise((res) => setTimeout(res, 800)); // small delay between screenshots
  }
  win.webContents.send(
    "screenshot-status",
    "✅ All 4 screenshots saved in current directory!"
  );
});

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
