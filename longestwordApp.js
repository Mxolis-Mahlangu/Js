function findLongestWordLength(sentence) {
  let longestLength = 0;

  for (const word of sentence.split(/\s+/)) {
    if (word.length > longestLength) {
      longestLength = word.length;
    }
  }

  return longestLength;
}

console.log(findLongestWordLength("The quick brown fox jumped over the lazy dog")); // 6