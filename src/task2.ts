// Задача 2.

// Створити клас Product, що представляє товар на
// складі
// поля:





// методи:

class Product {
    constructor(
        // Назва товару
        private _title:string, 
        // Кількість одиниць
        protected price:number,
        // Ціна одиниці
        public productQuantity:number) {
    }

    // визначення загальної вартості товару
    get Price () {
        return this.price
    }

    // визначення вартості вказаної кількості товару
    getGeneralPrice() {
        return this.productQuantity * this.price
    }

    // нарахування вказаної знижки (у відсотках)
    getDiscount(percentages:number) {
        this.price = this.price *  ( 1 - percentages / 100)
    }

    // зменшення кількості товару
    decreaseQuantity(quantity:number) {
        this.productQuantity = this.productQuantity - quantity
    }

    // збільшення кількості товару
    increaseQuantity(quantity:number) {
        this.productQuantity = this.productQuantity + quantity
    }

}

console.log(" ---- Завдання 2 ----");


const phone = new Product("iPhone", 30000, 5);
console.log(`Товар: iPhone`);
console.log(`Ціна: ${phone.Price} грн`);
console.log(`Кількість: ${phone.productQuantity}`);
console.log(`Загальна вартість: ${phone.getGeneralPrice()} грн`);

phone.getDiscount(10); 
console.log(`Ціна зі знижкою 10%: ${phone.Price} грн`);

phone.increaseQuantity(3); 
console.log(`Кількість +3: ${phone.productQuantity}`);

phone.decreaseQuantity(2); 
console.log(`Кількість -2: ${phone.productQuantity}`);

console.log(`Нова вартість: ${phone.getGeneralPrice()} грн`);