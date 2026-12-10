const XLSX = require("xlsx");
const path = require("../defaultData/excelData.json")

const templateExcel = XLSX.readFile(path.readFilePath);

const OSheet = templateExcel.Sheets["템플릿 추가 O"];
const ASheet = templateExcel.Sheets["템플릿 추가 A"];

const OSheetJSON = XLSX.utils.sheet_to_json(OSheet);
const ASheetJSON = XLSX.utils.sheet_to_json(ASheet);

const observation = OSheetJSON.filter((data) => data["분류번호"] === 1);
const reaction = OSheetJSON.filter((data) => data["분류번호"] === 2);
const wardData = OSheetJSON.filter((data) => data["분류번호"] === 3);
const inconvenience = OSheetJSON.filter((data) => data["분류번호"] === 4);
const maintenance = OSheetJSON.filter((data) => data["분류번호"] === 5);
const action = OSheetJSON.filter((data) => data["분류번호"] === 6);
const symptoms = OSheetJSON.filter((data) => data["분류번호"] === 7);


async function getOTextFromCodeList(codeList) {
  const OTextList = [];

  codeList.forEach((code) => {
    const [categoryStr, orderStr] = code.split("-");

    const category = Number(categoryStr);
    const order = Number(orderStr)
                 
  
    let textData;

    switch(category) {
      case 1: {
        textData = observation;
        break;
      }
      case 2: {
        textData = reaction;
        break;
      }
      case 3: {
        textData = wardData
        break;
      }
      case 4: {
        textData = inconvenience
        break;
      }
      case 5: {
        textData = maintenance
        break;
      }
      case 6: {
        textData = action
        break;
      }
      case 7: {
        textData = symptoms
        break;
      }
    };

    const selectedTextData = textData.find((data) => data["순서"] === order);
    OTextList.push(selectedTextData['텍스트']);
  });

  return OTextList.join("\n");
}

async function getATextFromCodeList(ACode) {
  // const ATextData = ASheetJSON.find(async (code) => code["코드"] ===  ACode);
  // return ATextData["텍스트"];

  // for (let i = 0; i < ASheetJSON.length; i++) {
  //   if (ASheetJSON[i]["코드"] === ACode) return ASheetJSON[i]["텍스트"]
  // }
}

async function createRandomOATextList(OCodeList, ACodeList) {
  // const OTextList = OCodeList.map(async (code) => await getOTextFromCodeList(code));
  // const ATextList = ACodeList.map(async (code) => await getATextFromCodeList(code));

  const OTextList = await Promise.all(
                      OCodeList.map(async (code) => {
                        const text = await getOTextFromCodeList(code);
                        return text;
                      })
                    );
  
  const ATextList = await Promise.all(
                      ACodeList.map(async (code) => {
                        const text = await getATextFromCodeList(code);
                        return text;
                      })
                    )

  return {
    "O": OTextList,
    "A": ATextList
  }
}

module.exports = createRandomOATextList;


// "분류": "증상",
// "분류번호": "숫자",
// "순서": "숫자",
// "텍스트": "text"


// "코드": "숫자",
// "텍스트": "text"