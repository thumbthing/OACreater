async function getDeclaredDate(dateValue) {
  const date = dateValue === undefined ? new Date() : dateValue;
  return date;
}

async function getHolidayData(currentDate) {

  const date = currentDate === undefined ? new Date() : currentDate;
  const year = date.getUTCFullYear();
  const month = date.getMonth();

  const monthKeyIndex = month - 1;

  const fileName = `holiday${year}.json`;

  const DATE_JSON = require(`../defaultData/${fileName}`);

  const monthKey = DATE_JSON.monthKey[monthKeyIndex];

  return {
    year,
    month,
    holiday: DATE_JSON[monthKey]
  }
}

async function getUniqueHolidayList(holiday, daysInMonth) {
  const {firstSunday, extraHoliday} = holiday;

  const uniqueHoliday = extraHoliday.length === 0 ? new Set() : new Set(extraHoliday)

  for(let sunday = firstSunday; sunday <= daysInMonth; sunday = sunday + 7) {
    uniqueHoliday.add(sunday);
  }

  return uniqueHoliday;
}

async function getMonthlyOADayList(currentDate) {
  const {year, month, holiday} = await getHolidayData(currentDate);

  const daysInMonth = new Date(year, month, 0).getDate();

  const holidayList = await getUniqueHolidayList(holiday, daysInMonth);

  const OADayList = [];


  for(let i = 1; i <= daysInMonth; i++) {
    if (holidayList.has(i) === false) {
      OADayList.push(i);
    }
  }
  return OADayList;
}

module.exports = getMonthlyOADayList;