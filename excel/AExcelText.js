const XLSX = require("xlsx");
const PATH = require("../defaultData/excelData.json");
const getRandomNumber = require("../util/getRandomNumber.js");
const getshuffledList = require("../util/getShuffledList.js");

const EXCEL_DATA = XLSX.readFile(PATH.ATemplateFilePath);

const DEFAULT_SHEET = EXCEL_DATA.Sheets["A"];
const FRONT_TEXT_SHEET = EXCEL_DATA.Sheets["Front 문구"];
const MEDICATION_SHEET = EXCEL_DATA.Sheets["약"];
const SUPPORTIVE_SHEET = EXCEL_DATA.Sheets["지지"];
const EXTRA_SHEET = EXCEL_DATA.Sheets["추가 문구"];

const SHEET_LIST = ["A", "Front 문구", "약", "지지", "추가문구"];

const DEFAULT_JSON = XLSX.utils.sheet_to_json(DEFAULT_SHEET);
const FRONT_TEXT_JSON = XLSX.utils.sheet_to_json(FRONT_TEXT_SHEET);
const MEDICATION_JSON = XLSX.utils.sheet_to_json(MEDICATION_SHEET);
const SUPPORTIVE_JSON = XLSX.utils.sheet_to_json(SUPPORTIVE_SHEET);
const EXTRA_JSON = XLSX.utils.sheet_to_json(EXTRA_SHEET);

const JSON_DATA = [
  DEFAULT_JSON, 
  FRONT_TEXT_JSON, 
  MEDICATION_JSON, 
  SUPPORTIVE_JSON,
  EXTRA_JSON
]

// printJSON(0)

class AExcelText {
  async #getSheetIndex(dataCase) {
    const sliceList = [];

    switch(dataCase) {
      case 1: {
        sliceList.push(0);
        break;
      }
      case 2: {
        sliceList.push(1,2,3);
        break;
      }
      case 3: {
        sliceList.push(1,2,3,4)
        break;
      }
    }

    return sliceList;
  }

  async #getDefaultText(defaultData, sheetIndex = 0) {
    const defaultTextData = JSON_DATA[sheetIndex].find(data => data["순서"] === defaultData.code.default);
    const text = defaultTextData["텍스트"];
    return text;
  }

  async #getFrontEndExtraText(idData, sheetIndex) {
    const textData = JSON_DATA[sheetIndex].find(data => data["분류번호"] === idData.id && data["순서"] === idData.order);
    const text = textData["텍스트"];
    return text;
  }

  async #getText(data, sheetIndex) {
    if (sheetIndex === 0) {
      return await this.#getDefaultText(data, sheetIndex);
    } else {
      return await this.#getFrontEndExtraText(data, sheetIndex);
    }
  }

  // 코드 데이터 하나 루프
  async #getTextData(singleCodeData) {    
    // sheet declare
    const sheetIndexList = await this.#getSheetIndex(singleCodeData.case);
    // [0,1,2,3,4];
    // [0]
    switch(singleCodeData.case) {
      case 1: {
        const defaultText = await this.#getText(singleCodeData, sheetIndexList[0]);
        return defaultText;
      }
      case 2: {
        const textCode = singleCodeData.code;
        const frontText = {
          medication: await this.#getText(textCode.medication.frontId, sheetIndexList[0]),
          supportive: await this.#getText(textCode.supportive.frontId, sheetIndexList[0])
        };
        const endText = {
          medication: await this.#getText(textCode.medication.endId, sheetIndexList[1]),
          supportvie: await this.#getText(textCode.supportive.endId, sheetIndexList[2])
        };

        const caseTwoTextList = [`${frontText.medication} ${endText.medication}`, `${frontText.supportive} ${endText.supportvie}`];

        const randomOrder = await getRandomNumber(1, 0);

        if (randomOrder === 0) {
          return caseTwoTextList.join("\n");
        } else {
          return caseTwoTextList.reverse().join("\n"); 
        }
      }
      case 3: {
        const textCode = singleCodeData.code;
        const frontText = {
          medication: await this.#getText(textCode.medication.frontId, sheetIndexList[0]),
          supportive: await this.#getText(textCode.supportive.frontId, sheetIndexList[0])
        };
        const endText = {
          medication: await this.#getText(textCode.medication.endId, sheetIndexList[1]),
          supportvie: await this.#getText(textCode.supportive.endId, sheetIndexList[2])
        };
        const extraText = await this.#getText(textCode.extra, sheetIndexList[3]);

        const textList = [
          `${frontText.medication} ${endText.medication}`,
          `${frontText.supportive} ${endText.supportvie}`,
          extraText
        ];

        const caseThreeTextList = await getshuffledList(textList, 0);

        return caseThreeTextList.join("\n")
    }
  }
 }

 async #getTextFromCode(AData) {
    const ATextList = await Promise.all(
      AData.map(async (code) => {
        const AText = await this.#getTextData(code);
        return AText
      })
    );

    return ATextList;
 }

 async init(ATemplateData) {
  const ATextList = await this.#getTextFromCode(ATemplateData);
  return ATextList;
 }
}

module.exports = AExcelText;

// const a = new AExcelText();

// (async () => {
//   await a.init()
// })()