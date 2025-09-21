const fs = require("fs");
const path = require("path");

function deleteAllFiles(dirPath) {
  try {
    const files = fs.readdirSync(dirPath); // List files in directory

    files.forEach((file) => {
      const filePath = path.join(dirPath, file);
      const stat = fs.statSync(filePath);

      if (stat.isFile()) {
        fs.unlinkSync(filePath); // Delete file
        console.log(`Deleted: ${filePath}`);
      } else if (stat.isDirectory()) {
        // If you also want to delete subfolders and their contents:
        deleteAllFiles(filePath);
        fs.rmdirSync(filePath);
        console.log(`Deleted folder: ${filePath}`);
      }
    });

    console.log("✅ All files deleted successfully!");
  } catch (err) {
    console.error("❌ Error deleting files:", err);
  }
}

// Run the function for your directory
deleteAllFiles("D:\\mydata");
