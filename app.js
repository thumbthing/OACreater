const getMonthlyOADayList = require("./util/getMonthlyOADayList.js")
const OTemplateCode = require("./createTemplate/OTemplateCode.js");
const ATemplateCode = require("./createTemplate/ATemplateCode.js");
const OExcelText = require("./excel/OExcelText.js");
const AExcelText = require("./excel/AExcelText.js");
const createExcelFile = require("./excel/createExcelFile.js");
const deleteInsertedFile = require("./fs/deleteInsertedFile.js");
const openFile = require("./fs/openFile.js");

const O = new OTemplateCode();
const A = new ATemplateCode();

const OExcel = new OExcelText();
const AExcel = new AExcelText();

async function getPatientAmount() {
  // Date : 12/01
  const SixFloor = 50;
  const FifthFloor = 56;
  const thirdFloor = 58;
  const secondFloor = 51;

  const amount = SixFloor + FifthFloor + thirdFloor + secondFloor;
  return amount;
}

async function getFileName(date) {
  const fileNameList = ['OA 템플릿']
  
  if (date === undefined) {
    const today = new Date();
    fileNameList.unshift(`${today.getMonth() + 1}월`, `${today.getDate()}일`)
  } else {
    fileNameList.unshift(`${date.getMonth() + 1}월`)
  }

  const fileName = fileNameList.join(` `);
  return fileName;
}

async function app() {
  // November OA Amount

  // const date = new Date(2026, 11, 1);

  // const monthlyOADayList = await getMonthlyOADayList(date);
  // const amount = monthlyOADayList.length;
  
  //


  // daily

  const date = undefined;
  const amount = await getPatientAmount();
  const monthlyOADayList = [];

  while(monthlyOADayList.length < amount) {
    const order = monthlyOADayList.length + 1;
    monthlyOADayList.push(order)
  }

  //

  const OTemplateData = await O.getTemplateCodeData(amount);
  const ATemplateData = await A.getTemplateCodeData(amount);

  const OText = await OExcel.init(OTemplateData);

  const AText = await AExcel.init(ATemplateData);

  // const fileName = `${date.getMonth()}월 OA 템플릿`
  const fileName = await getFileName(date);

  await deleteInsertedFile(fileName)
  // await createExcelFile(OText, AText, day = 1, amount)
  await createExcelFile(fileName, OText, AText, monthlyOADayList)
  await openFile(fileName, 0);
}

(
  async () => {
    try {
      await app();
    } catch (error) {
      console.error(error);
    }
  }
)()