const O_DEFAULT_DATA = require("../defaultData/ODefaultData.json");
const getRandomNumber = require("../util/getRandomNumber.js");

class OTemplateCode {
  async #getSizeList(amount) {
    const numberList = []

    while (numberList.length < amount) {
      const listSize = await getRandomNumber(3, 2);

      numberList.push(listSize);
    }
    return numberList;
  }

  async #getCodeList(numberList) {
    const templateList = await Promise.all(
      numberList.map(async (listSize) => {
        const uniqueTemplateCode = new Set();
        const templateCodeList = [];

        while (uniqueTemplateCode.size < listSize) {
          const templateCategoryId = await getRandomNumber(7, 1);
          if (uniqueTemplateCode.has(templateCategoryId)) continue;

          uniqueTemplateCode.add(templateCategoryId);
          const categoryIndex = templateCategoryId - 1;
          const categoryKey = O_DEFAULT_DATA.categoryKey[categoryIndex];
          const categoryAmount = O_DEFAULT_DATA.category[categoryKey].amount;
          const templateOrderNumber = await getRandomNumber(categoryAmount, 1);

          templateCodeList.push(`${templateCategoryId}-${templateOrderNumber}`);
        }

        return templateCodeList;
      })
    )

    return templateList;
  }

  async getTemplateCodeData(amount) {
    const templateNumberList = await this.#getSizeList(amount);
    const codeList = await this.#getCodeList(templateNumberList);

    return codeList;
  }
}

module.exports = OTemplateCode;