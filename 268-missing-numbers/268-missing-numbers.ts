function missingNumber(nums: number[]): number {
  const len = nums.length;
  if (len === 1 && nums[0] === 1) return 0;

  const min = Math.min(...nums);
  let counter = 0;

  for (let i = min; i <= len; i++) {
    if (!nums.includes(i)) return i;
    else counter++;
  }

  return counter === len ? 0 : -1;
}

console.log(missingNumber([3, 0, 1])); //2
console.log(missingNumber([1, 2])); // 0
