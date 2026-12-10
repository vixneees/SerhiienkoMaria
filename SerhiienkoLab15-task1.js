function task1() {
    console.log("Завдання 1: Прості числа від 0 до 100");
    let num = 2;

    while (num <= 100) {
        let isPrime = true;
        let divisor = 2;

        while (divisor < num) {
            if (num % divisor === 0) {
                isPrime = false;
                break;
            }
            divisor++;
        }

        if (isPrime) {
            console.log(num);
        }
        num++;
    }
}