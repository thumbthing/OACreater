const getRandomNumber = require("./getRandomNumber.js");

async function getExtraTextCode(aDefaultData) {
  const extraData = aDefaultData.category.extra;
  
  const extraCodeKey = extraData.codeKey;

  const extraIdIndex = await getRandomNumber(extraCodeKey.length, 0);
  const extraId = extraCodeKey[extraIdIndex];
  const extraAmount = extraData[extraId].amount;

  const extraTextId = await getRandomNumber(extraAmount, 1);

  return {
    id: extraId,
    order: extraTextId
  }
}

module.exports = getExtraTextCode;