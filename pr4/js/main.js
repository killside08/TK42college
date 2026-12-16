// 1. Базовий конструктор Person (для прототипного наслідування)
function Person(name) {
    this.name = name;
    this.courses = [];
}

// Спільний метод у прототипі: отримання списку курсів
Person.prototype.getCourses = function () {
    if (this.courses.length === 0) {
        console.log(`${this.name} ще не має жодного курсу.`);
        return [];
    }
    const courseTitles = this.courses.map(course => course.title);
    console.log(`Курси (${this.name}): ${courseTitles.join(', ')}`);
    return this.courses;
};

// 2. Конструктор Course (Курс)
function Course(title) {
    this.title = title;
    this.students = [];
}

// Метод для додавання студента на курс
Course.prototype.addStudent = function (student) {
    if (!this.students.includes(student)) {
        this.students.push(student);
        // Автоматично додаємо цей курс у список курсів студента
        if (!student.courses.includes(this)) {
            student.courses.push(this);
        }
        console.log(`Студента "${student.name}" додано на курс "${this.title}".`);
    } else {
        console.log(`Студент "${student.name}" вже записаний на курс "${this.title}".`);
    }
};

// Допоміжний метод для перегляду студентів курсу
Course.prototype.getStudents = function () {
    const studentNames = this.students.map(s => s.name);
    console.log(`Студенти курсу "${this.title}": ${studentNames.join(', ') || 'немає'}`);
};

// 3. Конструктор Teacher (Викладач) — наслідує Person
function Teacher(name) {
    Person.call(this, name); // Виклик батьківського конструктора
}

// Налаштування прототипного наслідування від Person
Teacher.prototype = Object.create(Person.prototype);
Teacher.prototype.constructor = Teacher;

// Власний метод викладача: додавання курсу
Teacher.prototype.addCourse = function (course) {
    if (!this.courses.includes(course)) {
        this.courses.push(course);
        console.log(`Викладач "${this.name}" тепер веде курс "${course.title}".`);
    } else {
        console.log(`Викладач "${this.name}" вже веде курс "${course.title}".`);
    }
};

// 4. Конструктор Student (Студент) — наслідує Person
function Student(name) {
    Person.call(this, name); // Виклик батьківського конструктора
}

// Налаштування прототипного наслідування від Person
Student.prototype = Object.create(Person.prototype);
Student.prototype.constructor = Student;

// Метод перегляду курсів студента (використовує спільний метод із прототипу Person)
Student.prototype.viewCourses = function () {
    return this.getCourses();
};

// 5. Перевірка роботи програми (тестові об'єкти)
console.log('СТВОРЕННЯ ОБ\'ЄКТІВ');
const jsCourse = new Course('Основи JavaScript');
const webCourse = new Course('Веб-розробка та HTML/CSS');

const teacher1 = new Teacher('Олександр Коваленко');
const student1 = new Student('Іван Петренко');
const student2 = new Student('Марія Сидоренко');

console.log('\n РОБОТА МЕТОДІВ ВИКЛАДАЧА');
teacher1.addCourse(jsCourse);
teacher1.addCourse(webCourse);
teacher1.getCourses(); // Виклик успадкованого методу

console.log('\n ДОДАВАННЯ СТУДЕНТІВ НА КУРСИ');
jsCourse.addStudent(student1);
jsCourse.addStudent(student2);
webCourse.addStudent(student2);

console.log('\n ПЕРЕГЛЯД КУРСІВ СТУДЕНТАМИ ');
student1.viewCourses();
student2.viewCourses();

console.log('\n СПИСОК СТУДЕНТІВ НА КУРСІ ');
jsCourse.getStudents();
webCourse.getStudents();