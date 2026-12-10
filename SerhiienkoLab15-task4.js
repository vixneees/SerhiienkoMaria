function task4() {
    let month = Number(prompt("Введіть номер місяця (від 1 до 12):"));
    let season = "";
    let monthName = "";

    if (month === 12 || month === 1 || month === 2) {
        season = "зима";
    } else if (month >= 3 && month <= 5) {
        season = "весна";
    } else if (month >= 6 && month <= 8) {
        season = "літо";
    } else if (month >= 9 && month <= 11) {
        season = "осінь";
    }

    switch (month) {
        case 1: monthName = "Січень"; break;
        case 2: monthName = "Лютий"; break;
        case 3: monthName = "Березень"; break;
        case 4: monthName = "Квітень"; break;
        case 5: monthName = "Травень"; break;
        case 6: monthName = "Червень"; break;
        case 7: monthName = "Липень"; break;
        case 8: monthName = "Серпень"; break;
        case 9: monthName = "Вересень"; break;
        case 10: monthName = "Жовтень"; break;
        case 11: monthName = "Листопад"; break;
        case 12: monthName = "Грудень"; break;
        default:
            alert("Помилка! Введіть число від 1 до 12.");
            return;
    }

    alert("Місяць: " + monthName + "\nПора року: " + season);
}