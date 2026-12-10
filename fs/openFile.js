const FS = require("fs");
const PATH = require("../defaultData/excelData.json");
const { exec } = require('child_process');

async function openFile(fileName, openCount) {
  try {
    if (openCount > 3) throw new Error('[ERROR] file does not exist');

    const filePath = `${PATH.createFilePath}\\${fileName}.xlsx`;
    const isFileCreated = await FS.existsSync(filePath);
    if (isFileCreated === false) return await openFile(fileName, openCount++)

    const command = `start "" "${filePath}"`;
    
    exec(command, (error) => {
      if (error) {
        console.error(`[ERROR] open file failed ${filePath} `)
      } else {
        console.log(`[FILE] open file ${fileName}.xlsx`);
      }
    });
  } catch (error) {
    console.error(error);
  }
}

module.exports = openFile;