const fs = require("fs");

const input = fs.readFileSync(0, "utf-8").trim();
const data = JSON.parse(input);

const k = data.keys.k;

function decodeValue(value, base) {
  let result = 0n;
  for (const ch of value) {
    let digit;
    if (ch >= "0" && ch <= "9") {
      digit = BigInt(ch);
    } else {
      digit = BigInt(ch.charCodeAt(0) - 87);
    }
    result = result * base + digit;
  }
  return result;
}

let points = [];
for (const key in data) {
  if (key === "keys") continue;

  const x = BigInt(key);
  const base = BigInt(data[key].base);
  const value = data[key].value;
  const y = decodeValue(value, base);

  points.push({ x, y });
}

points.sort((a, b) => (a.x < b.x ? -1 : 1));
points = points.slice(0, k);

let constant = 0n;

for (let i = 0; i < k; i++) {
  let xi = points[i].x;
  let yi = points[i].y;

  let numerator = 1n;
  let denominator = 1n;

  for (let j = 0; j < k; j++) {
    if (i !== j) {
      let xj = points[j].x;
      numerator *= -xj;
      denominator *= (xi - xj);
    }
  }

  constant += (yi * numerator) / denominator;
}

console.log(constant.toString());
