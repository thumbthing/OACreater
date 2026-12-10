const createExcelFile = require('./excel/createExcelFile');
const getOATextList = require('./excel/createOATemplateText');
const TemplateCode = require('./SOAP/getRandomOATemplateCode');

async function createTemplateFile(templateCode) {
  const CodeData = await templateCode.getOACodeList();
  const randomOAText = await getOATextList(CodeData.O, CodeData.A);

  return randomOAText;
}

const templateCode = new TemplateCode();

(
  async () => {
    try {
      const text = await createTemplateFile(templateCode);
      console.log(text)
    } catch (error) {
      console.error(error)
    }
  }
)

