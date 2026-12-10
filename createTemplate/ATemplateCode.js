const A_DEFAULT_DATA = require("../defaultData/ADefaultData.json");
const getRandomNumber = require("../util/getRandomNumber.js");
const getFrontTextCode = require("../util/getFrontTextCode.js");
const getEndTextCode = require("../util/getEndTextCode.js");
const getExtraTextCode = require("../util/getExtraTextCode.js");
const getTextCodeObject = require("../util/getTextCodeObject.js");

class ATemplateCode {
  async #getSelectedStyleList(amount) {
    const templateStyleList = [];

    while(templateStyleList.length < amount) {
      const randomNumber = await getRandomNumber(3, 1);
      templateStyleList.push(randomNumber);
    }
    return templateStyleList;
  }

  // 1 -> default
  // 2 -> frontText, medication, supportive
  // 3 -> frontText, medication, supportive, extra
  async #getCodeList(numberList) {
    const templateList = await Promise.all(
      numberList.map(async(number) => {
        switch(number) {
          case 1: {
            const sheetName = A_DEFAULT_DATA.category.default.sheetName;
            const amount = A_DEFAULT_DATA.category.default.amount;
            const templateCode = await getRandomNumber(amount, 1);
            // "A-숫자"
            // case: number
            // sheet: string
            // code: number
            const codeData = {
              case: 1,
              sheet: [sheetName],
              code: templateCode
            };
            return await getTextCodeObject(codeData)
          }
          case 2: {
            const categoryKey = [...A_DEFAULT_DATA.categoryKey].slice(1,4);
            const sheetList = categoryKey.map((category) => {
              const sheetName = A_DEFAULT_DATA.category[category].sheetName;
              return sheetName
            })

            const { medicationFrontId, supportiveFrontId } = await getFrontTextCode(A_DEFAULT_DATA);
            const { medicationEndId, supportiveEndId } = await getEndTextCode(A_DEFAULT_DATA);
            
            const codeData = {
              case: 2,
              sheet: sheetList,
              code: {
                medication: {
                  frontId: medicationFrontId,
                  endId: medicationEndId
                },
                supportive: {
                  frontId: supportiveFrontId,
                  endId: supportiveEndId
                }
              }
            };

            return await getTextCodeObject(codeData);
          }
          case 3: {
            const categoryKey = [...A_DEFAULT_DATA.categoryKey].slice(1);
            const sheetList = categoryKey.map((category) => {
              const sheetName = A_DEFAULT_DATA.category[category].sheetName;
              return sheetName
            })
            
            const { medicationFrontId, supportiveFrontId } = await getFrontTextCode(A_DEFAULT_DATA);
            const { medicationEndId, supportiveEndId } = await getEndTextCode(A_DEFAULT_DATA);
            const extra = await getExtraTextCode(A_DEFAULT_DATA);
            const codeData = {
              case: 3,
              sheet: sheetList,
              code: {
                medication: {
                  frontId: medicationFrontId,
                  endId: medicationEndId
                },
                supportive: {
                  frontId: supportiveFrontId,
                  endId: supportiveEndId
                },
                extra: {
                  id: extra.id,
                  order: extra.order
                }
              }
            };

            return await getTextCodeObject(codeData);
          }
        }
      })
    );

    return templateList;
  }

  async getTemplateCodeData(amount) {
    const codeList = await this.#getSelectedStyleList(amount);
    const templateCodeData = await this.#getCodeList(codeList);
    return templateCodeData;
  }
}

module.exports = ATemplateCode;