"use strict";
// Задача 1.
// Приклад. Створити об’єкт учень.
// ----------- Властивості - характеристики ---------
// ------------ Методи (функіональні можливості) -------------
class Student {
    constructor(
    // • ПІБ (прізвище, ім"я, по-батькові)
    name, 
    // • клас, у якому навчається
    grade, 
    // • вік
    age, 
    // • середній бал
    averageGrade) {
        this.name = name;
        this.grade = grade;
        this.age = age;
        this.averageGrade = averageGrade;
    }
    // • визначення того, ким він є (відмінник, хорошист, ...)
    getGradeStatus() {
        if (this.averageGrade >= 10) {
            console.log(`Учень(иця) ${this.name} є відмінником(цею)`);
        }
        else if (this.averageGrade >= 7) {
            console.log(`Учень(иця) ${this.name} є хорошистом(кою)`);
        }
        else {
            console.log(`Учень(иця) ${this.name} має середній рівень`);
        }
    }
    // • визначити кількості років до закінчення школи
    getYearsToFinalGrade() {
        console.log(`Учню(ениці) залишилось навчатись ${11 - this.grade} років`);
    }
}
console.log("---- Завдання 1 ----");
const student11 = new Student("Петренко Іван", 5, 11, 11);
student11.getGradeStatus();
student11.getYearsToFinalGrade();
console.log(`Ім'я: ${student11.name}`);
console.log(`Клас: ${student11.grade}`);
student11.grade = 6;
console.log(`Новий клас: ${student11.grade}`);
