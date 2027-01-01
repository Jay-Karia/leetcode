function sumOddLengthSubarrays(arr: number[]): number {
  const len = arr.length;
  let sum = 0;

  for (let i = 0; i < len; i++) {
    for (let j = i; j < len; j += 2) {
      for (let k = i; k <= j; k++) {
        sum += arr[k];
      }
    }
  }

  return sum;
};

console.log(sumOddLengthSubarrays([1, 4, 2, 5, 3])); // 58
