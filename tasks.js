// ========== Завдання 1: Прості числа через while ==========
document.getElementById("btn-1").onclick = function () {
    // Починаємо з 2, тому що 0 і 1 не прості числа
    let number = 2;
    let primeNumbers = "";
    
    // Перебираємо всі числа до 100
    while (number <= 100) {
        let isPrime = true;
        let divisor = 2;
        
        // Перевіряємо чи ділиться число на щось крім 1 і себе
        // Для оптимізації перевіряємо тільки до квадратного кореня
        while (divisor <= Math.sqrt(number)) {
            if (number % divisor === 0) {
                isPrime = false;
                break; // Якщо знайшли дільник - виходимо з циклу
            }
            divisor++;
        }
        
        // Якщо число просте - додаємо до результату
        if (isPrime) {
            primeNumbers += number + " ";
        }
        number++;
    }
    
    // Виводимо результат на сторінку
    document.getElementById("res-1").textContent = primeNumbers;
}

// ========== Завдання 2: Парні/непарні через do...while ==========
document.getElementById("btn-2").onclick = function () {
    let counter = 0;
    let output = "";
    
    // Використовуємо do...while як вимагається в завданні
    do {
        if (counter === 0) {
            output += counter + " - це нуль\n";
        }
        else if (counter % 2 === 0) {
            output += counter + " - парне число\n";
        }
        else {
            output += counter + " - непарне число\n";
        }
        counter++; // Збільшуємо лічильник
    }
    while (counter <= 10); // Умова продовження циклу
    
    document.getElementById("res-2").textContent = output;
}

// ========== Завдання 3: Ділення 10000 на 2 ==========
document.getElementById("btn-3").onclick = function () {
    let numb = 10000;
    let counter = 0;
    
    // Ділимо поки число не стане менше 50
    while (numb >= 50) {
        counter++; // Рахуємо кожну ітерацію
        numb = numb / 2;
        // Запам'ятовуємо результат після ділення
        var result = numb;
    }
    
    // Виводимо в консоль (як просять в завданні)
    console.log("Результат ділення: " + result);
    console.log("Кількість ітерацій: " + counter);
    
    // Дублюємо на сторінку для зручності
    document.getElementById("res-3").textContent = 
        "Результат: " + result + "\nКількість ітерацій: " + counter;
}

// ========== Завдання 4: Пори року та назви місяців ==========
document.getElementById("btn-4").onclick = function () {
    // Отримуємо дані від користувача
    let userInput = prompt("Введіть номер місяця (від 1 до 12):");
    
    // Перевіряємо чи користувач не натиснув "Скасувати"
    if (userInput === null) {
        alert("Ви скасували введення. Спробуйте ще раз.");
        return;
    }
    
    // Перевіряємо чи поле не пусте
    if (userInput.trim() === "") {
        alert("Ви нічого не ввели. Введіть число від 1 до 12.");
        return;
    }
    
    // Конвертуємо в число
    let month = Number(userInput);
    
    // Перевіряємо чи це число
    if (isNaN(month)) {
        alert("Помилка! Введіть саме число, а не текст.");
        return;
    }
    
    // Перевіряємо діапазон
    if (month < 1 || month > 12) {
        alert("Помилка! Число має бути в діапазоні від 1 до 12.");
        return;
    }
    
    // Визначаємо назву місяця
    let monthName = "";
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
        default: monthName = "Невідомий місяць";
    }
    
    // Визначаємо пору року
    let season = "";
    if (month === 12 || month === 1 || month === 2) {
        season = "Зима";
    } else if (month >= 3 && month <= 5) {
        season = "Весна";
    } else if (month >= 6 && month <= 8) {
        season = "Літо";
    } else if (month >= 9 && month <= 11) {
        season = "Осінь";
    }
    
    // Виводимо результат
    alert("Місяць: " + monthName + "\nПора року: " + season);
}

// ========== Завдання 5: Конвертер температури ==========
document.getElementById("btn-5").onclick = function () {
    // Запитуємо температуру
    let celsiusInput = prompt("Введіть температуру в градусах Цельсія:");
    
    // Перевірки
    if (celsiusInput === null) {
        alert("Операцію скасовано. Для продовження введіть температуру.");
        return;
    }
    
    if (celsiusInput.trim() === "") {
        alert("Поле не може бути пустим. Введіть температуру.");
        return;
    }
    
    let celsius = Number(celsiusInput);
    
    if (isNaN(celsius)) {
        alert("Помилка! Введіть числове значення температури.");
        return;
    }
    
    // Конвертуємо за формулою Tf = (9/5)*Tc + 32
    let fahrenheit = (9/5) * celsius + 32;
    
    // Виводимо результат з одним знаком після коми
    alert("Температура за Фаренгейтом: " + fahrenheit.toFixed(1) + "°F");
}

// ========== Завдання 6: День тижня ==========
document.getElementById("btn-6").onclick = function () {
    // Отримуємо число від користувача
    let dayNumberInput = prompt("Введіть число від 1 до 7, щоб дізнатися день тижня:");
    
    // Перевірки
    if (dayNumberInput === null) {
        alert("Ви скасували вибір. Спробуйте ще раз.");
        return;
    }
    
    if (dayNumberInput.trim() === "") {
        alert("Ви нічого не ввели. Введіть число від 1 до 7.");
        return;
    }
    
    let dayNumber = Number(dayNumberInput);
    
    if (isNaN(dayNumber)) {
        alert("Помилка! Потрібно ввести число, а не текст.");
        return;
    }
    
    if (dayNumber < 1 || dayNumber > 7) {
        alert("Помилка! Число має бути в діапазоні від 1 до 7.");
        return;
    }
    
    // Визначаємо день тижня
    let dayName = "";
    switch (dayNumber) {
        case 1: dayName = "Понеділок"; break;
        case 2: dayName = "Вівторок"; break;
        case 3: dayName = "Середа"; break;
        case 4: dayName = "Четвер"; break;
        case 5: dayName = "П'ятниця"; break;
        case 6: dayName = "Субота"; break;
        case 7: dayName = "Неділя"; break;
        default: dayName = "Невідомий день";
    }
    
    // Виводимо результат
    document.getElementById("res-6").textContent = dayName;
    
    // Додатково виводимо в alert для наочності
    alert("Ви вибрали: " + dayName);
}