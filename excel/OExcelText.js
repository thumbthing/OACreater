const XLSX = require("xlsx");
const PATH = require("../defaultData/excelData.json");

const EXCEL_DATA = XLSX.readFile(PATH.OTemplateFilePath);
const EXCEL_SHEET = EXCEL_DATA.Sheets["Sheet1"];

const EXCEL_JSON = XLSX.utils.sheet_to_json(EXCEL_SHEET);

const observation = EXCEL_JSON.filter((data) => data["분류번호"] === 1);
const reaction = EXCEL_JSON.filter((data) => data["분류번호"] === 2);
const wardData = EXCEL_JSON.filter((data) => data["분류번호"] === 3);
const inconvenience = EXCEL_JSON.filter((data) => data["분류번호"] === 4);
const maintenance = EXCEL_JSON.filter((data) => data["분류번호"] === 5);
const action = EXCEL_JSON.filter((data) => data["분류번호"] === 6);
const symptoms = EXCEL_JSON.filter((data) => data["분류번호"] === 7);

const excelCategory = [observation, reaction, wardData, inconvenience, maintenance, action, symptoms];

// console
// excelCategory.forEach(data => console.table(data))

class OExcelText {
  async #getTextFromCode(OData) {
    const OTextList = [];

    OData.forEach((codeList) => {
      const stringList = [];
      codeList.forEach((code) => {
        const [id, order] = code.split("-")
                                .map((str) => Number(str));
        const categoryIndex = id - 1;
        const category = excelCategory[categoryIndex];
        const OTextData = category.find((data) => data["순서"] === order);
        stringList.push(OTextData['텍스트']);
      });
      OTextList.push(stringList.join("\n"));
    });

    return OTextList;
  }

  async init(OData) {
    const OTextList = await this.#getTextFromCode(OData);
    return OTextList;
  }
}

module.exports= OExcelText;