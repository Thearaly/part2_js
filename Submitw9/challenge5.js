function countWord(text) {
  let count = 0;
  let inWord = false;

  for (let i = 0; i < text.length; i++) {
    if (text[i] !== ' ' && inWord === false) {
      count++;
      inWord = true;
    } else if (text[i] === ' ') {
      inWord = false;
    }
  }
  return count;
}

console.log(countWord("hello world"));
console.log(countWord("this is the best day"));
console.log(countWord("a bb ccc ddddddd e"));
