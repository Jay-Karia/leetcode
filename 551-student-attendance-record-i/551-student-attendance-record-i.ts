function checkRecord(s: string): boolean {
  let aCount = 0;
  let lCount = 0;
  const len = s.length;

  for (let i = 0; i < len; i++) {
    const char = s[i];
    if (char === "A") aCount++;
    if (char === "L") {
      lCount++;
      if (lCount >= 3) return false;
    } else lCount = 0;
  }

  return aCount < 2;
}

console.log(checkRecord("PPALLP")); // true

// A < 2 in total
// L < 3 in a row
