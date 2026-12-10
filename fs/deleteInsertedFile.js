const fs = require("fs/promises");
const PATH = require("../defaultData/excelData.json")

async function deleteInsertedFile(fileName) {
  try {
    const deletePath = `${PATH.createFilePath}\\${fileName}.xlsx`;
    await fs.unlink(deletePath);
    console.log(`\n[FILE] ${fileName}.xlsx is deleted\n`);
  } catch (error) {
    console.error(`[ERROR] delete fail`);
  }
}

module.exports = deleteInsertedFile;