const getRandomNumber = require("./getRandomNumber.js");

async function getEndTextCode(aDefaultData) {
  const medicationData = aDefaultData.category.medication;
  const suppportiveData = aDefaultData.category.supportive;

  const mediCodeKey = medicationData.codeKey;
  const supportiveCodeKey = suppportiveData.codeKey;

  const mediIdIndex = await getRandomNumber(mediCodeKey.length, 0);
  const supportiveIdIndex = await getRandomNumber(supportiveCodeKey.length, 0);

  const mediId = mediCodeKey[mediIdIndex];
  const suppportiveId = supportiveCodeKey[supportiveIdIndex];

  const mediTextAmount = medicationData[mediId].amount;
  const supportiveTextAmount = suppportiveData.amount;

  const mediEndTextId = await getRandomNumber(mediTextAmount, 1);
  const supportiveTextId = await getRandomNumber(supportiveTextAmount, 1);

  return {
    medicationEndId: {
      id: mediId,
      order: mediEndTextId
    },
    supportiveEndId: {
      id: suppportiveId,
      order: supportiveTextId
    }
  }
}

module.exports = getEndTextCode;