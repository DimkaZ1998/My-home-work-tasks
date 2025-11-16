'use strict';

function calculateAverage(grades){
    let sumGrades = 0;
    for (let grade of grades){
        sumGrades += grade;
    }
}

function getStudentReport(studentsList){
    let StudentsList = [];
    for (const student of studentsList){
        letStudentObj = {name: student.name, avg : calculateAverage(student.grades)};
        newStudentsList.push(newStudentObj);
    }
    return newStudentsList;
}

const students = [
  { name: "Иван", grades: [5, 4, 3, 5] },
  { name: "Мария", grades: [5, 5, 5, 4] },
  { name: "Алексей", grades: [3, 3, 4, 3] }
];

console.log(getStudentReport(students));