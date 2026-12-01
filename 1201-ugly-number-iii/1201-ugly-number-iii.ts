function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    let temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}

function lcm(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return Math.abs(a * b) / gcd(a, b);
}

function countUgly(
  x: number, a: number, b: number, c: number, lcmAB: number, lcmAC: number, lcmBC: number, lcmABC: number
): number {
  return (
    Math.floor(x / a) +
    Math.floor(x / b) +
    Math.floor(x / c) -
    Math.floor(x / lcmAB) -
    Math.floor(x / lcmAC) -
    Math.floor(x / lcmBC) +
    Math.floor(x / lcmABC)
  );
}

function nthUglyNumber(n: number, a: number, b: number, c: number): number {
  const lcmAB = lcm(a, b);
  const lcmAC = lcm(a, c);
  const lcmBC = lcm(b, c);
  const lcmABC = lcm(lcmAB, c);

  let low = 1;
  let max = 2000000000;
  while (low < max) {
    const mid = low + Math.floor((max - low) / 2);
    if (countUgly(mid, a, b, c, lcmAB, lcmAC, lcmBC, lcmABC) >= n) {
      max = mid;
    } else {
      low = mid + 1;
    }
  }
  return low;
}

console.log(nthUglyNumber(3, 2, 3, 5)); // 4
console.log(nthUglyNumber(4, 2, 3, 4)); // 6
