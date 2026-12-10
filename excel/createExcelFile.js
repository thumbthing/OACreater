const XLSX = require("xlsx");
const fs = require("fs");
const path = require("../defaultData/excelData.json");

async function isExcelFileExist(filePath) {
  const isExist = fs.existsSync(filePath)

  return isExist
}

async function getSheetData(newData, filePath) {
  const isFileExist = await isExcelFileExist(filePath);

  if (isFileExist === false) {
    return newData;
  }

  const workBook = XLSX.readFile(filePath);
  const sheetName = workBook.SheetNames[0];
  const workSheet = workBook.Sheets[sheetName]

  const existingExcelData = XLSX.utils.sheet_to_json(workSheet, {header: 1});
  
  const mergedData = [];
  const maxRows = Math.max(existingExcelData.length, newData.length);

  for (let i = 0; i < maxRows; i++) {
    const rowOld = existingExcelData[i] || [];
    const rowNew = newData[i] || [];

    mergedData.push([...rowOld, ...rowNew]);
  }

  return mergedData;
}

// async function createExcelFile(OTextList, ATextList, day, amount) {
//   try {
//     const dateNow = new Date();
//     const fileName = `${dateNow.getMonth() + 1}월 OA 템플릿`;
//     const filePath = `${path.createFilePath}\\${fileName}.xlsx`
  
//     const dayAmount = day === undefined ? 1 : day

//     const data = [[`start`, `OA`]];
//     const listLength = amount * 2;
  
//     for(let i = 0; data.length < listLength; i++) {
//       const order = i + 1;
//       const OTextOrder = `${order}-O`;
//       const ATextOrder = `${order}-A`;
//       const OExcelText = [OTextOrder, OTextList[i]];
//       const AExcelText = [ATextOrder, ATextList[i]];

//       data.push(OExcelText, AExcelText);
//     }

//     const sheetData = await getSheetData(data, filePath);

//     const workBook = XLSX.utils.book_new();
    
//     // const workSheet = XLSX.utils.aoa_to_sheet(data);
//     const workSheet = XLSX.utils.aoa_to_sheet(sheetData);
  
//     XLSX.utils.book_append_sheet(workBook, workSheet, "Sheet1");

//     XLSX.writeFile(workBook, filePath, { bookType: 'xlsx', type: "file"})

//     console.log('[SUCCESS] OA Template file created\n')
//     console.log(`[CREATE] path: ${filePath}\n`)
//   } catch (error) {
//     console.error(error);    
//   }  
// }

async function createExcelFile(fileName, OTextList, ATextList, OADayList) {
  try {
    const filePath = `${path.createFilePath}\\${fileName}.xlsx`
  
    const Odata = await Promise.all(
      OADayList.map((day, index) => {
        const OTextOrder = `${day}-O`;
        const OExcelText = [OTextOrder, OTextList[index]];

        return OExcelText
      })
    );

    const Adata = await Promise.all(
      OADayList.map((day, index) => {
        const ATextOrder = `${day}-A`;
        const AExcelText = [ATextOrder, ATextList[index]];

        return AExcelText
      })
    );

    const data = [[`start`, `OA`]];

    for (let i = 0; i < Odata.length; i++) {
      data.push(Odata[i], Adata[i])
    }

    const sheetData = await getSheetData(data, filePath);

    const workBook = XLSX.utils.book_new();
    
    // const workSheet = XLSX.utils.aoa_to_sheet(data);
    const workSheet = XLSX.utils.aoa_to_sheet(sheetData);
  
    XLSX.utils.book_append_sheet(workBook, workSheet, "Sheet1");

    XLSX.writeFile(workBook, filePath, { bookType: 'xlsx', type: "file"})

    console.log('[SUCCESS] OA Template file created\n')
    console.log(`[CREATE] path: ${filePath}\n`)
  } catch (error) {
    console.error(error);    
  }  
}

module.exports = createExcelFile;
