function task2() {
    console.log("Завдання 2: Числа від 0 до 10");
    let i = 0;

    do {
        if (i === 0) {
            console.log(i + " - це нуль");
        } else if (i % 2 === 0) {
            console.log(i + " - парне число");
        } else {
            console.log(i + " - непарне число");
        }
        i++;
    } while (i <= 10);
}