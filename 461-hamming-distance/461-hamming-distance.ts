function hammingDistance(x: number, y: number): number {
  let binaryX = x.toString(2);
  let binaryY = y.toString(2);

  const len = Math.max(binaryX.length, binaryY.length);

  if (binaryX.length > binaryY.length) {
    const diff = binaryX.length - binaryY.length;
    let newStr = "";
    for (let i = 0; i < diff; i++) {
      newStr += "0";
    }
    binaryY = newStr + binaryY;
  } else if (binaryX.length < binaryY.length) {
    const diff = binaryY.length - binaryX.length;
    let newStr = "";
    for (let i = 0; i < diff; i++) {
      newStr += "0";
    }
    binaryX = newStr + binaryX;
  }

  let counter = 0;

  for (let i = 0; i < len; i++) {
    const charX = binaryX[i];
    const charY = binaryY[i];

    if (charX !== charY) counter++;
  }

  return counter;
}

console.log(hammingDistance(1, 4)); // 2
console.log(hammingDistance(4, 14)); // 2
