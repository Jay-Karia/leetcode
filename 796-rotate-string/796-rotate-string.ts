function rotateString(s: string, goal: string): boolean {
  let n = s.length;
  if (n !== goal.length) return false;

  for (let i = 0; i < n; i++) {
    if (s === goal) return true;
    s = s.slice(1) + s[0];
  }

  return false;
};

console.log(rotateString("abcde", "cdeab")); true
