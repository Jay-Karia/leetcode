function wordPattern(pattern: string, s: string): boolean {
  s = s.trim() + " ";
  const len = s.length;
  let words: string[] = [];
  let word: string = "";

  for (let i = 0; i < len; i++) {
    const char = s[i];
    word += char;
    if (char === " ") {
      if (!words.includes(word.trim())) words.push(word.trim());
      word = "";
    }
  }

  const uniquePatterns = [...new Set(pattern)].join("")

  if (words.length != uniquePatterns.length) return false

  let newPattern: string = ""

  for (let i = 0; i < s.length; i++) {
    const char = s[i];
    word += char;
    if (char === " ") {
      newPattern += uniquePatterns[words.indexOf(word.trim())]
      word = "";
    }
  }

  return newPattern === pattern ? true : false;
}

console.log(wordPattern("abba", "dog cat cat dog")); // true
console.log(wordPattern("abba", "dog cat cat fish")); // false
console.log(wordPattern("aaaa", "dog cat cat dog")); // false
