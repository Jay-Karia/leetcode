function thirdMax(nums: number[]): number {
  const len = nums.length;
  if (len < 3) {
    return Math.max(...nums);
  }

  const uniqueNums = Array.from(new Set(nums));
  uniqueNums.sort((a, b) => b - a);

  return uniqueNums.length >= 3 ? uniqueNums[2] : uniqueNums[0];
};

console.log(thirdMax([3, 2, 1])); // 1
