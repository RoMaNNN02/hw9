//3 Напиши функцію findLongestWord(string),
// яка приймає параметром довільний рядок (в рядку будуть тільки слова і прогалини)
// і повертає найдовше слово в цьому рядку.
function findLongestWord(string) {
  const words = string.split(" ");
  let longestWord = "";

  for (const word of words) {
    if (word.length > longestWord.length) {
      longestWord = word;
    }
  }

  return longestWord;
}

const result = findLongestWord("HI How Are You?");
console.log(result);
