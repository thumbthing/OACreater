const getRandomNumber = require("./getRandomNumber");

async function getFrontTextCode(aDefaultData) {
  const frontSheetData = aDefaultData.category.frontText;

  const frontTextcodeAmount = frontSheetData.codeAmount;
  const frontTextTemplateAmount = frontSheetData.amount;

  const mediFrontId = await getRandomNumber(frontTextcodeAmount, 1);
  const mediFrontTextOrder = await getRandomNumber(frontTextTemplateAmount, 1);

  const supportiveFrontId = await getRandomNumber(frontTextcodeAmount, 1);
  const supportiveFrontTextOrder = await getRandomNumber(frontTextTemplateAmount, 1);

  return {
    medicationFrontId: {
      id: mediFrontId,
      order: mediFrontTextOrder
    },
    supportiveFrontId: {
      id: supportiveFrontId,
      order: supportiveFrontTextOrder
    }
  }
}

module.exports = getFrontTextCode;