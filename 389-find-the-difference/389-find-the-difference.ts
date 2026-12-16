function findTheDifference(s: string, t: string): string {
  const sASCIISum = s.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const tASCIISum = t.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);

  const difference = tASCIISum - sASCIISum;

  return String.fromCharCode(difference);
};

console.log(findTheDifference("abcd", "abcde"));
