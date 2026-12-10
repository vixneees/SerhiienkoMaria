function task3() {
    console.log("Завдання 3: Ділення числа 10000");
    let numb = 10000;
    let result = numb;
    let counter = 0;

    while (result >= 50) {
        result = result / 2;
        counter++;
    }

    console.log("Результат (result): " + result);
    console.log("Кількість ітерацій (counter): " + counter);
}