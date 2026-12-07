function minimumBuckets(hamsters: string): number {
  const cells = hamsters.split("");
  let buckets = 0;

  for (let i = 0; i < cells.length; i++) {
    if (cells[i] !== "H") continue;

    if (i > 0 && cells[i - 1] === "B") continue;

    if (i + 1 < cells.length && cells[i + 1] === ".") {
      cells[i + 1] = "B";
      buckets++;
    } else if (i > 0 && cells[i - 1] === ".") {
      cells[i - 1] = "B";
      buckets++;
    } else {
      return -1;
    }
  }

  return buckets;
}

console.log(minimumBuckets(".HH.H.H.H..")); // 3
console.log(minimumBuckets("HHHHHHH")); // -1
console.log(minimumBuckets(".")); // 0
console.log(minimumBuckets("H..H")); // 2
console.log(minimumBuckets(".H.H.")); // 1
console.log(minimumBuckets(".HHH.")); // -1
