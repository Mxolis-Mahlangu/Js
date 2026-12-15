function findLongestWordLength(sentence) {
  let longestWord = 0;

  for (const word of sentence.split(" ")) {
    if (word.length > longestWord) {
      longestWord = word.length;
    }
  }

  return longestWord;
}

console.log(findLongestWordLength("The quick brown fox jumped over the lazy dog")); // 6