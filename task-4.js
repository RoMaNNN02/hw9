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
