async function getTextCodeObject(codeData) {
  const codeObject = {
    case: null,
    sheet: [],
    code: {
      default: null,
      medication: null,
      supportive: null,
      extra: null
    }
  }
  codeObject.case = codeData.case;
  
  switch(codeData.case) {
    case 1: {
      codeObject.sheet = codeData.sheet;
      codeObject.code.default = codeData.code;
      break;
    }
    case 2: {
      codeObject.sheet.push(...codeData.sheet);
      codeObject.code.medication = codeData.code.medication;
      codeObject.code.supportive = codeData.code.supportive;
      break;
    }
    case 3: {
      codeObject.sheet.push(...codeData.sheet);
      codeObject.code.medication = codeData.code.medication;
      codeObject.code.supportive = codeData.code.supportive;
      codeObject.code.extra = codeData.code.extra;
      break;
    }
  }
  return codeObject;
}

module.exports = getTextCodeObject;