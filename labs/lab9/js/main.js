(() => {
  'use strict';

  /*
   * Очікувані винятки перехоплюємо окремо, щоб виконати
   * всі приклади під час одного завантаження сторінки.
   */

  console.group('1. Hoisting');

  console.log(a); // undefined: var вже ініціалізовано значенням undefined.
  var a = 10;

  try {
    console.log(b); // ReferenceError: b ще в тимчасовій мертвій зоні.
    let b = 20;
  } catch (error) {
    console.log(error.toString());
  }

  // У вихідному фрагменті виняток для b зупиняє виконання перед c.
  try {
    console.log(c); // ReferenceError: c також перебуває в мертвій зоні.
    const c = 30;
  } catch (error) {
    console.log(error.toString());
  }

  console.groupEnd();
  console.group('2. Область видимості');

  function testScope() {
    if (true) {
      var x = 5;
      let y = 10;
      const z = 15;
    }

    console.log(x); // 5: область видимості var охоплює всю функцію.

    try {
      console.log(y); // ReferenceError: y доступна тільки в if.
    } catch (error) {
      console.log(error.toString());
    }

    // У вихідному фрагменті виняток для y зупиняє виконання перед z.
    try {
      console.log(z); // ReferenceError: z доступна тільки в if.
    } catch (error) {
      console.log(error.toString());
    }
  }

  testScope();
  console.groupEnd();
  console.group('3. Приведення типів');

  console.log(5 + "5"); // "55": число стає рядком, + об’єднує рядки.
  console.log("5" - 2); // 3: оператор - перетворює "5" на число.
  console.log(true + false); // 1: true стає 1, false стає 0.
  console.log(null + 1); // 1: null перетворюється на 0.
  console.log(undefined + 1); // NaN: числове перетворення undefined дає NaN.
  console.log(0 == false); // true: false перетворюється на 0.
  console.log(0 === false); // false: число й логічне значення мають різні типи.

  console.groupEnd();
  console.group('4. const і Object.freeze()');

  const person = {
    name: "John",
    age: 30
  };

  person.age = 31;
  person.city = "New York";
  console.log(person); // {name: "John", age: 31, city: "New York"}.

  try {
    person = { name: "Alice", age: 25 }; // TypeError: const не допускає нового присвоєння.
  } catch (error) {
    console.log(error.toString());
  }

  Object.freeze(person);
  console.log(Object.isFrozen(person)); // true.

  try {
    person.age = 32; // У строгому режимі запис у заморожену властивість дає TypeError.
  } catch (error) {
    console.log(error.toString());
  }

  try {
    person.country = "USA"; // У строгому режимі додавання властивості дає TypeError.
  } catch (error) {
    console.log(error.toString());
  }

  console.log(person.age, Object.hasOwn(person, "country")); // 31 false.

  console.groupEnd();
  console.group('5. Визначення типу');

  function checkType(value) {
    return typeof value;
  }

  console.log(checkType(10)); // "number".
  console.log(checkType("Hello")); // "string".
  console.log(checkType(null)); // "object": історична особливість typeof.

  console.groupEnd();
})();
