const DEFAULT_DATA = require("../defaultData/data.json");
const XLSX = require("xlsx");

class TemplateCode {
  OTemplateList = [];
  ATemplateList = [];

  async #getRandomNumber(range) {
    const number = Math.round(Math.random() * range) + 1;
    return number;
  }

  async #getOTemplateCodeLengthList(defaultData) {
    const numberList = [];

    const patientAmount = Object.values(defaultData.patient).reduce((acc, cur) => acc + cur, 0)
    
    while(numberList.length < patientAmount) {
      const listSize = await this.#getRandomNumber(6);
      if (listSize < 2 || listSize > 6) continue;

      numberList.push(listSize);
    }

    return numberList;
  }

  async #getOTemplateCodeList(numberList) {
    const templateList = await Promise.all(
      numberList.map(async (listSize) => {
      const uniqueTemplateCode = new Set();
      const templateCodeList = [];

      while (uniqueTemplateCode.size < listSize) {
        const templateCategoryId = await this.#getRandomNumber(6);
        if (uniqueTemplateCode.has(templateCategoryId)) continue;

        uniqueTemplateCode.add(templateCategoryId);
        const categoryIndex = templateCategoryId - 1;
        const categoryKey = DEFAULT_DATA.template.categoryKey[categoryIndex];
        const categoryAmount = DEFAULT_DATA.template.o.category[categoryKey].amount;
        const categoryTemplateKey = await this.#getRandomNumber(categoryAmount - 1);

        templateCodeList.push(`${templateCategoryId}-${categoryTemplateKey}`);
      }

      return templateCodeList;
      })
    );
  
  return templateList;
  //   const templateList = numberList.map((listSize) => {
  //     const uniqueTemplateCode = new Set();
  //     const templateCodeList = [];

  //     while (uniqueTemplateCode.size < listSize) {
  //       const templateCategoryId = this.#getRandomNumber(6);
  //       if (uniqueTemplateCode.has(templateCategoryId)) continue;

  //       uniqueTemplateCode.add(templateCategoryId);
  //       const categoryIndex = templateCategoryId - 1;
  //       const categoryKey = DEFAULT_DATA.template.categoryKey[categoryIndex];
  //       const categoryAmount = DEFAULT_DATA.template.o.category[categoryKey].amount;
  //       const categoryTemplateKey = this.#getRandomNumber(categoryAmount - 1);

  //       templateCodeList.push(`${templateCategoryId}-${categoryTemplateKey}`);
  //     }

  //     return templateCodeList;
  //   });

  }

  async #getATemplateCodeList(numberList) {
    // const templateCodeList = [];
    // const repeatSeq = numberList.length;
    // const AtemplateAmount = DEFAULT_DATA.template.a.count;
    
    // while (templateCodeList.length < repeatSeq) {
    //   templateCodeList.push(this.#getRandomNumber(AtemplateAmount - 1))
    // }

    const emptyCodeList = new Array(numberList.length);
    const templateCodeList = await Promise.all(
      [...emptyCodeList.keys()].map(async () => {
        const code = await this.#getRandomNumber(DEFAULT_DATA.template.a.count - 1);
        return code;
      })
    );

    return templateCodeList;
  }

  async getOACodeList() {
    const numberList = await this.#getOTemplateCodeLengthList(DEFAULT_DATA);
    
    const OTemplateCodeList = await this.#getOTemplateCodeList(numberList);
    const ATemplateCodeList = await this.#getATemplateCodeList(numberList);
    // console.log(ATemplateCodeList)
    
    return {
      "O": OTemplateCodeList,
      "A": ATemplateCodeList
    }
  }
}

module.exports = TemplateCode;


// const templateCode = new TemplateCode();

// const {O, A} = templateCode.getOACodeList();

// console.table(O);
// console.table(A);
