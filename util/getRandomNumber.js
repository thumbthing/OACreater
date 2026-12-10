async function getRandomNumber(range, min) {
  const randomNumber = Math.floor(Math.random() * range) + min;
  return randomNumber;
}

module.exports = getRandomNumber;