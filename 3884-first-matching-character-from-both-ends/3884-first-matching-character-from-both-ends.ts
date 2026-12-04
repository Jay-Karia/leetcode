function firstMatchingIndex(s: string): number {
  const n = s.length;

  for (let i = 0; i < n; i++) if (s[i] === s[n - i - 1]) return i;
  return -1;
}

console.log(firstMatchingIndex("abcacbd")); // 1
console.log(firstMatchingIndex("abc")); // 1
console.log(firstMatchingIndex("abcdab")); // -1
