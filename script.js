let user = "Айбек";

try {
    console.log(userName);
} catch (error) {
    console.log("Что-то пошло не так");
}

console.log("Привет!");

try {
    console.log(userName);
} catch (error) {
    console.log(error.name);
    console.log(error.message);
}

const divide = (a, b) => {
    if (b === 0) {
        throw new Error("На ноль делить нельзя!");
    }
    return a / b;
};

try {
    console.log(divide(10, 2)); 
    console.log(divide(10, 0)); 
} catch (error) {
    console.log(error.message); 
} finally {
    console.log("Вычисление завершено"); 
}

const checkAge = (age) => {
    if (typeof age !== "number" || Number.isNaN(age)) {
        throw new Error("Введите число!");
    }
    if (age < 0) {
        throw new Error("Возраст не может быть отрицательным");
    }
    if (age > 120) {
        throw new Error("Слишком большой возраст");
    }
    console.log("Возраст принят");
};

const ages = [15, -5, 200, "abc"];

ages.forEach(item => {
    try {
        checkAge(item);
    } catch (error) {
        console.log(error.message);
    }
});

const calc = () => { 
    try { 
        let a = 10;
        let b = 0;
        if (b === 0) {
            throw new Error("Деление на ноль!");
        }
        let result = a / b; 
        console.log(result); 
    } catch (err) {
        console.log("Ошибка: " + err.message);
    } 
};

calc();
