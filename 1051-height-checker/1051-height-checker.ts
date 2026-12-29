function heightChecker(heights: number[]): number {
  const len = heights.length;
  const sortedHeights = [...heights].sort((a, b) => a - b);
  let count = 0;

  for (let i = 0; i < len; i++) {
    if (heights[i] !== sortedHeights[i]) {
      count++;
    }
  }

  return count;
};

console.log(heightChecker([1, 1, 4, 2, 1, 3])); // 3
