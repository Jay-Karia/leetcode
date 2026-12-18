function canPlaceFlowers(flowerbed: number[], n: number): boolean {
  const len = flowerbed.length;
  let count = 0;

  for (let i = 0; i < len; i++) {
    if (flowerbed[i] === 0) {
      const prev = i === 0 ? 0 : flowerbed[i - 1];
      const next = i === len - 1 ? 0 : flowerbed[i + 1];

      if (prev === 0 && next === 0) {
        flowerbed[i] = 1;
        count++;
      }
    }
  }

  return count >= n;
}

console.log(canPlaceFlowers([1, 0, 0, 0, 1], 1)); // true
