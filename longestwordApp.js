function findLongestWordLength(sentence){
  let longestWord = 0;
  for (const words in sentence.split(",")){
    if (words.length > longestWord){
      longestWord = word.length;
    }
  }
  return longestWord;
}



console.log(findLongestWordLength("The quick brown fox jumped over the lazy dog")); // 6