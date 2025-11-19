// Create a program that manages a list of students and their scores
// Requirements:
// Store at least 5 students as objects in an array (each with a name and score).
// use:
// map() to get all student names.
// filter() to find those who passed (score >= 50).
// reduce() to find the average store.
// A loop to display all student results in the console.
// Use an if...else to assign grades (A, B, C, D, E, F) based on their score.

const studentsList = [
    {name : "Dennis", score : 99 },
    {name : "Blessing", score : 45 },
    {name : "Kadriel", score : 71 },
    {name : "Michael", score : 83},
    {name : "Mary", score : 57 },
    {name : "paul", score : 65 },
    {name : "Alice", score : 28},
    {name : "Angela", score :33 }
]

const studentNames = studentsList.map(student => student.name);
// console.log(studentNames)

// I store the list of the students that passed inside passedStudents
const passedStudents = studentsList.filter(student => student.score >= 50);

//created a functionthat when aver it's called it displays the list of the students that passed
function passedStudent(){
// mapped the list of the students that passed to get their names and score, then add them to my message
passedStudents.map((students) => {
    console.log(`hello  ${students.name}, you passed with a score of ${students.score}.`);
 }
 )};
 // called the function that displays the list of the students that passed
 passedStudent()
 console.log(`***********************`);
 console.log(`***********************`);
// used reduce to add all the students score together. Where the initial sum = 0, and store it in totalScore
 const totalScore = studentsList.reduce(function(sum, eachStudent){
    return sum + eachStudent.score;
 }, 0);
//  console.log(totalScore)
// stored the number of students in my list into numberOfStudents
 const numberOfStudents = studentsList.length;
 // divided the total score of all the students together by the number of students to get the average
 const averageScore = totalScore/ numberOfStudents;
 // rounded the average score to the nearest whole number
 const roundedAverageScore = Math.round(averageScore)

 console.log(`Hey fellow, the average score is ${averageScore} which is = ${roundedAverageScore}`)

 console.log(`***********************`);
 console.log(`***********************`);


for(let student of studentsList){
    if(student.score >= 90){
        console.log(`Dear ${student.name} your score is ${student.score}, and your grade is A`);
    }

     //**********NO {} **********//
    else if(student.score >= 80)
        console.log(`Dear ${student.name} your score is ${student.score}, and your grade is B`);
    
    else if(student.score >= 60){
        console.log("Dear "+ student.name + "your score is "+ student.score + " , and your grade is C");
    }
     //**********NO {} **********//
    else if(student.score >= 40)
        console.log("Dear "+ student.name + "your score is "+ student.score + " , and your grade is D");
    else if(student.score >= 50)

        console.log(`Dear ${student.name} your score is ${student.score}, and your grade is E`);
    else
        console.log(`Dear ${student.name} your score is ${student.score}, and your grade is F`);
    
}

// for(let student of studentsList){
//     let grade;
//     if (student.score >= 90){
//         grade = "A";
//     }
//     else if (student.score >= 80){
//         grade= "B";
//     }
//     else if (student.score >= 70){
//          grade= "C";
//     }
//    //**********NO {} **********/
//     else if (student.score >= 60)
//          grade= "D";
//     else if (student.score >= 50)
//          grade= "E";
//     else
//          grade= "F";


//   console.log(`Dear ${student.name} your score is ${student.score}, and your grade is ${grade}`);

// }