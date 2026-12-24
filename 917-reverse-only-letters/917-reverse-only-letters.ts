function reverseOnlyLetters(s: string): string {
  const letters: string[] = [];
  for (const char of s) {
    if (/[a-zA-Z]/.test(char)) {
      letters.push(char);
    }
  }

  let result = '';
  for (const char of s) {
    if (/[a-zA-Z]/.test(char)) {
      result += letters.pop();
    } else {
      result += char;
    }
  }

  return result;
};

console.log(reverseOnlyLetters("ab-cd")); // Output: "dc-ba"
