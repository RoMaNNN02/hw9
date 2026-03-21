//2 Напиши скрипт підрахунку вартості гравіювання прикрас.
//  Для цього створи функцію calculateEngravingPrice(message, pricePerWord)
// приймаючу рядок (в рядку будуть тільки слова і прогалини)
//  і ціну гравіювання одного слова, і повертає ціну гравіювання всіх слів в рядку.

function calculateEngravingPrice(message, pricePerWord) {
  const allWords = message.split(" ");
  const total = allWords.length * pricePerWord;
  return total;
}
const total = calculateEngravingPrice("Hi i am Roman", 10);
console.log(total);
