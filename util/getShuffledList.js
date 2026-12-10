const getRandomNumber = require("./getRandomNumber.js");

async function getshuffledList(list, min) {
  const shuffledList = [...list];

  for (let currentIndex = 0; currentIndex < shuffledList.length; currentIndex++) {
    const shuffleIndex = await getRandomNumber(list.length - 1, min);
    [shuffledList[currentIndex], shuffledList[shuffleIndex]] = [shuffledList[shuffleIndex], shuffledList[currentIndex]];
  }
  
  return shuffledList;
}

module.exports = getshuffledList;