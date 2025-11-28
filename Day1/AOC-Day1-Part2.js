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

let similarityScore = 0;
leftColumnSorted.forEach(number => {
  let numberOfOccurrences = rightColumnSorted.filter(x => x === number).length;
  similarityScore += number * numberOfOccurrences;
})

// Part 2 Answer
console.log(`similarityScore: ${similarityScore}`);