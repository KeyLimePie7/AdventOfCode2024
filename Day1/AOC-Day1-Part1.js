const fs = require('fs');

const fileData = fs.readFileSync('AOC-Day1-Input.txt', 'utf8');

const lines = fileData.trim().split('\n');

let leftColumn = [];
let rightColumn = [];

lines.forEach(line => {
  const [left, right] = line.trim().split(/\s+/);
  leftColumn.push(parseInt(left));
  rightColumn.push(parseInt(right));
})

// Need to pair up the numbers first
// smallest number on the left with the smallest number on the right

let leftColumnSorted = leftColumn.toSorted((a,b) => a-b);
let rightColumnSorted = rightColumn.toSorted((a,b) => a-b);

let totalDistance = 0

for (let i = 0; i < leftColumn.length ; i++) {
  let difference = Math.abs(leftColumnSorted[i] - rightColumnSorted[i]);
  totalDistance += difference;
}

// Part 1 Answer
console.log(`totalDistance: ${totalDistance}`);