// Задача 3. Дано список учнів школи.У школі
// проводиться декілька гуртків. Учень може
// брати участь у декількох гуртках. Реалізувати
// додавання/вірахування учнів з гуртків


// ===== Учень ======
// - прізвище
// - ім’я
// - номер класу
interface IStudent {
    surname:string,
    nameofStudent:string,
    classNumber:number
}

const student1:IStudent = {
    surname:"Вишневецька",
    nameofStudent:"Галина",
    classNumber:5
}

const student2:IStudent = {
    surname:"Білобров",
    nameofStudent:"Кирило",
    classNumber:7
}

const student3:IStudent = {
    surname:"Калина",
    nameofStudent:"Анна",
    classNumber:8
}

const student4:IStudent = {
    surname:"Задворна",
    nameofStudent:"Надія",
    classNumber:5
}

const student5:IStudent = {
    surname:"Шкіндер",
    nameofStudent:"Андрій",
    classNumber:9
}

//   ===== Гурток ======
//   ----- Властивості ------
// - назва
// - день провдення
// - список учасників-учнів. Список об’єктів
//   {
//   id - учасника
//   data - інформація про учасника
//   }
//   ---- Методи -----

interface IMember {
    id: number;
    data: IStudent; 
}

class Club {
    private nextId: number = 1;

    constructor(
        public name:string,
        public dayOfEvent:string,
        public members:IMember[] = []
    ){}


    // - додвання учня
    addStudent(student: IStudent) {
        if (this.isStudentInClub(student)) {
            console.log(`Учень ${student.surname} ${student.nameofStudent} вже є в гуртку "${this.name}"`);
            return;
        }

        const newMember: IMember = {
            id: this.nextId++,
            data: student
        };
        this.members.push(newMember);
        console.log(`Учень ${student.surname} ${student.nameofStudent} доданий до гуртка "${this.name}"`);
    }

    // - відрахування учня
    removeStudent(student: IStudent) {
        const index = this.members.findIndex(member => 
            member.data.surname === student.surname && 
            member.data.nameofStudent === student.nameofStudent &&
            member.data.classNumber === student.classNumber
        );

        if (index !== -1) {
            const removed = this.members.splice(index, 1)[0];
            console.log(`Учень ${removed.data.surname} ${removed.data.nameofStudent} відрахований з гуртка "${this.name}"`);
        } else {
            console.log(`Учень ${student.surname} ${student.nameofStudent} не знайдений у гуртку "${this.name}"`);
        }
    }

    // - перевірка належності учня до гуртка
    isStudentInClub(student: IStudent) {
        return this.members.some(member => 
            member.data.surname === student.surname && 
            member.data.nameofStudent === student.nameofStudent &&
            member.data.classNumber === student.classNumber
        );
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