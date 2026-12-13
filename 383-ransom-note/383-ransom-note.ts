function canConstruct(ransomNote: string, magazine: string): boolean {
  const magazineLength = magazine.length;
  let newRansomString = ransomNote;

  for (let i = 0; i < magazineLength; i++) {
    const char = magazine[i]
    const ransomIndex = newRansomString.indexOf(char)
    if (ransomIndex === -1) continue;
    newRansomString = newRansomString.slice(0, ransomIndex) + newRansomString.slice(ransomIndex + 1)
  }

  return newRansomString.length === 0 ? true : false
};

console.log(canConstruct("aa", "aab"))
console.log(canConstruct("a", "b"))
console.log(canConstruct("bg", "efjbdfbdgfjhhaiigfhbaejahgfbbgbjagbddfgdiaigdadhcfcj"))
console.log(canConstruct("fffbfg", "effjfggbffjdgbjjhhdegh")) // true
