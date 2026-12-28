function buddyStrings(s: string, goal: string): boolean {
  let n = s.length;
  if (n !== goal.length) return false;

  if (s === goal) {
    let set = new Set(s);
    return set.size < n;
  }

  let diff: number[] = [];
  for (let i = 0; i < n; i++) {
    if (s[i] !== goal[i]) {
      diff.push(i);
    }
  }

  return (
    diff.length === 2 &&
    s[diff[0]] === goal[diff[1]] &&
    s[diff[1]] === goal[diff[0]]
  );
}

console.log(buddyStrings("ab", "ba")); // true
