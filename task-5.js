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
