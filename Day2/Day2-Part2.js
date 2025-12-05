const fs = require('fs');

const fileData = fs.readFileSync('input.txt', 'utf8');

const lines = fileData.trim().split('\n');

const checkIsLineSafe = (lineNumbers) => {
  let isLineSafe = true;
  let isAscending = (parseInt(lineNumbers[1]) - parseInt(lineNumbers[0])) > 0
  for (let i = 1; i < lineNumbers.length && isLineSafe; i++) {
    if (isAscending && (parseInt(lineNumbers[i]) < parseInt(lineNumbers[i - 1]))) {
      // unsafe
      isLineSafe = false;
      break;
    }
    if (!isAscending && (parseInt(lineNumbers[i]) > parseInt(lineNumbers[i - 1]))) {
      // unsafe
      isLineSafe = false;
      break;
    }
    let difference = parseInt(lineNumbers[i]) - parseInt(lineNumbers[i - 1]);
    if (Math.abs(difference) > 3 || difference === 0) {
      // unsafe
      isLineSafe = false;
      break;
    }
  }
  return isLineSafe;
}

let numberOfSafeReports = 0;

lines.forEach(line => {
  const lineNumbers = line.trim().split(' ');

  let isLineSafe = false;

  isLineSafe = checkIsLineSafe(lineNumbers);

  if (isLineSafe) {
    numberOfSafeReports++;
  } else {
    let foundSafe = false;
    for (let i = 0; i < lineNumbers.length; i++) {
      const testArray = lineNumbers.filter((_, index) => index !== i);
      const testResult = checkIsLineSafe(testArray);
      if (testResult) {
        foundSafe = true;
        break;
      }
    }
    if (foundSafe) {
      numberOfSafeReports++
    }
  }
});

console.log(`Number of safe reports: ${numberOfSafeReports}`);