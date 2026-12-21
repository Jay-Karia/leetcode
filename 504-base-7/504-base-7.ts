function convertToBase7(num: number): string {
  let result = "";
  let isNegative = num < 0;
  num = Math.abs(num);

  if (num === 0) return "0";

  while (num > 0) {
    result = (num % 7).toString() + result;
    num = Math.floor(num / 7);
  }

  return isNegative ? "-" + result : result;
}

console.log(convertToBase7(100)); // 202
