//1 Напиши функцію logItems(array), яка отримує масив і використовує цикл for,
//  який для кожного елемента масиву буде виводити в консоль повідомлення в форматі
// [номер елемента] - [значення елемента].
function logItems(array) {
  for (let i = 0; i < array.length; i++) {
    console.log(`${i + 1} - ${array[i]}`);
  }
}

logItems(["hhg", "sjbs", 6, "y", 98]);
//2 Напиши скрипт підрахунку вартості гравіювання прикрас.
//  Для цього створи функцію calculateEngravingPrice(message, pricePerWord)
// приймаючу рядок (в рядку будуть тільки слова і прогалини)
//  і ціну гравіювання одного слова, і повертає ціну гравіювання всіх слів в рядку.

// function calculateEngravingPrice(message, pricePerWord) {
//   const allWords = message.split(" ");
//   const total = allWords.length * pricePerWord;
//   return total;
// }
// const total = calculateEngravingPrice("Hi i am Roman", 10);
// console.log(total);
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

//4 Напиши функцію formatString(string) яка приймає рядок і форматує його якщо необхідно.
// Якщо довжина рядка не перевищує 40 символів, функція повертає її в початковому вигляді.
// Якщо довжина більше 40 символів, то функція обрізає рядок до 40-ка символів і додає в кінець рядка три крапки
// '...', після чого повертає укорочену версію.
function formatString(string) {
  if (string.length > 40) {
    return string.slice(0, 40) + "...";
  } else {
    return string;
  }
}

console.log(
  formatString(
    "GGVVHGTYghuiyyJHfeiuwsghjakSUAGYUZFJAUGYJKJJG NSH AGGHB WQYDFAZ AHQFTUAYG GYG",
  ),
);

// Завдання 5
// Напиши функцію checkForSpam(message), приймаючу 1 параметр message — рядок.
// Функція перевіряє її на вміст слів spam і sale. Якщо знайшли заборонене слово,
//  то функція повертає true, якщо заборонених слів немає функція повертає false. Слова в рядку можуть бути в довільному регістрі.

function checkForSpam(message) {
  const toLowerCaseMessage = message.toLowerCase();
  if (
    toLowerCaseMessage.includes("spam") ||
    toLowerCaseMessage.includes("sale")
  ) {
    return true;
  } else {
    return false;
  }
}

console.log(checkForSpam("hi i want to Spam"));
// Завдання 6

// Напиши скрипт з наступним функціоналом:

// При завантаженні сторінки користувачеві пропонується в prompt ввести число. Введення зберігається в змінну input і додається в масив чисел numbers.
// Операція введення числа користувачем і збереження в масив триває до тих пор, пір, поки користувач не натисне Cancel в prompt.
// Після того як користувач припинив введення натиснувши Cancel,
//  якщо масив не порожній, необхідно порахувати суму всіх елементів масиву і записати її в змінну total.
// Використовуй цикл for або for...of. Після чого в консоль виведи рядок 'Загальна сума чисел дорівнює [сума]'.

// 🔔 Робити перевірку того, що користувач ввів саме число, а не довільний набір символів, не обов'язково. Якщо хочеш, в разі некоректного введення,
// показуй alert з текстом 'Було введено не число, попробуйте ще раз', при цьому результат promptзаписувати в масив чисел не потрібно,
//  після чого знову користувачеві пропонується ввести число в prompt.
function summOfAllNumbers() {
  //Функція з промпт
  let input;
  const numbers = [];
  let total = 0;

  do {
    input = prompt("Введіть число");

    if (input === null) {
      break;
    }

    input = Number(input);

    if (isNaN(input)) {
      alert("Ви ввели не число, спробуйте ще раз");
    } else {
      numbers.push(input);
    }
  } while (true);

  if (numbers.length > 0) {
    for (let number of numbers) {
      total += number;
    }
    console.log(`Сума дорівнює ${total}`);
  } else {
    console.log("Масив чисел порожній");
  }
}

summOfAllNumbers();
