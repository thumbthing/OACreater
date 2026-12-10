

function getRandomNumber(range) {
    const number = Math.round(Math.random() * range) + 1;
    return number;
}

const data = require("../defaultData/data.json");
const patientAmount = Object.values(data.patientNumber).reduce((acc, cur) => acc + cur, 0);

const ATemplateAmount = data.template.a.count;

const numberList = [];

while(numberList.length < patientAmount) {
    const listSize = getRandomNumber(6);
    if (listSize < 2 || listSize > 7) continue;
    numberList.push(listSize)    
}

const templateCodeList = numberList.map((size) => {
    const uniqueTemplate = new Set();
    const templateCodeList = [];

    while(uniqueTemplate.size < size) {
        const templateId = Math.round(Math.random() * 6) + 1;
        if (uniqueTemplate.has(templateId)) continue;
        
        uniqueTemplate.add(templateId);
        const categoryIndex = templateId - 1;
        const categoryKey = data.template.list[categoryIndex];
        const categoryAmount = data.template.o.category[categoryKey].amount;

        const templateCode = `${templateId}-${getRandomNumber(categoryAmount)}`

        templateCodeList.push(templateCode)
    }
    return templateCodeList;
});


const ATemplateCodeList = [];


while(ATemplateCodeList.length < patientAmount) {
    ATemplateCodeList.push(getRandomNumber(ATemplateAmount))
}
