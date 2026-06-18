"use strict";
// Задача 3. Дано список учнів школи.У школі
// проводиться декілька гуртків. Учень може
// брати участь у декількох гуртках. Реалізувати
// додавання/вірахування учнів з гуртків
const student1 = {
    surname: "Вишневецька",
    nameofStudent: "Галина",
    classNumber: 5
};
const student2 = {
    surname: "Білобров",
    nameofStudent: "Кирило",
    classNumber: 7
};
const student3 = {
    surname: "Калина",
    nameofStudent: "Анна",
    classNumber: 8
};
const student4 = {
    surname: "Задворна",
    nameofStudent: "Надія",
    classNumber: 5
};
const student5 = {
    surname: "Шкіндер",
    nameofStudent: "Андрій",
    classNumber: 9
};
class Club {
    constructor(name, dayOfEvent, members = []) {
        this.name = name;
        this.dayOfEvent = dayOfEvent;
        this.members = members;
        this.nextId = 1;
    }
    // - додвання учня
    addStudent(student) {
        if (this.isStudentInClub(student)) {
            console.log(`Учень ${student.surname} ${student.nameofStudent} вже є в гуртку "${this.name}"`);
            return;
        }
        const newMember = {
            id: this.nextId++,
            data: student
        };
        this.members.push(newMember);
        console.log(`Учень ${student.surname} ${student.nameofStudent} доданий до гуртка "${this.name}"`);
    }
    // - відрахування учня
    removeStudent(student) {
        const index = this.members.findIndex(member => member.data.surname === student.surname &&
            member.data.nameofStudent === student.nameofStudent &&
            member.data.classNumber === student.classNumber);
        if (index !== -1) {
            const removed = this.members.splice(index, 1)[0];
            console.log(`Учень ${removed.data.surname} ${removed.data.nameofStudent} відрахований з гуртка "${this.name}"`);
        }
        else {
            console.log(`Учень ${student.surname} ${student.nameofStudent} не знайдений у гуртку "${this.name}"`);
        }
    }
    // - перевірка належності учня до гуртка
    isStudentInClub(student) {
        return this.members.some(member => member.data.surname === student.surname &&
            member.data.nameofStudent === student.nameofStudent &&
            member.data.classNumber === student.classNumber);
    }
}
console.log("---- Завдання 3 ----");
const mathClub = new Club("Математичний гурток", "Понеділок");
const artClub = new Club("Художній гурток", "Середа");
mathClub.addStudent(student1);
mathClub.addStudent(student2);
mathClub.addStudent(student3);
mathClub.addStudent(student4);
artClub.addStudent(student1);
artClub.addStudent(student5);
mathClub.addStudent(student1);
console.log(`Чи є ${student1.nameofStudent} в ${mathClub.name}: ${mathClub.isStudentInClub(student1)}`);
console.log(`Чи є ${student5.nameofStudent} в ${mathClub.name}: ${mathClub.isStudentInClub(student5)}`);
mathClub.removeStudent(student2);
console.log(`Чи є ${student2.nameofStudent} в ${mathClub.name}: ${mathClub.isStudentInClub(student2)}`);
