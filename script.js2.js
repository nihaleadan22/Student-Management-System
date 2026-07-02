// ==============================
// Student Management System
// Internship Project
// Features:
// - Add Student
// - Edit Student
// - Delete Student
// - Search Student
// - Sort by Marks
// - Local Storage
// ==============================


const  studentForm = document.querySelector("#studentForm");
const  nameInput = document.querySelector("#name");
const  marksInput = document.querySelector("#marks");
const  rollInput = document.querySelector("#rollNo");
const  searchInput = document.querySelector("#search");
const  sortSelect  = document.querySelector("#sort");
const  studentList = document.querySelector("#studentList");
const  totalSpan = document.querySelector("#totalStudents");

//Class
class Student{
//Encapsulation
#marks;
constructor(name, rollNumber, marks){
this.name = name;
this.rollNumber = rollNumber;
this.setMarks(marks);
}
//Getter of marks
getMarks() {
return this.#marks;
}
//setter of marks
setMarks(marks) {
    if (marks >= 0 && marks <= 100) {
this.#marks = marks;
} else {
console.log("Invalid marks");
}
}
}
//Array
let students = [
    new Student("Ahmad", 1, 90),
    new Student("Ali", 12, 85),
    new Student("Hamza", 11, 80),
    new Student("Sara",2 ,70)
];

//Event listener
studentForm.addEventListener("submit",function(event){
event.preventDefault();
const name = nameInput.value.trim();
const roll = rollInput.value.trim();
const marks = marksInput.value.trim();
//Input validation
 if (name === "" || roll === "" || marks === "") {
alert("Please fill all fields.");
return;// the other code
 }
const student = new Student(name, roll, marks);
students.push(student);
saveStudents();
displayStudents();
console.log(students);
studentForm.reset();
});

//Display function
function displayStudents(){
studentList.innerHTML = "";
students.forEach(function(student, index)  {
studentList.innerHTML += `
<tr>
<td>${student.name}</td>
<td>${student.rollNumber}</td>
<td>${student.getMarks()}</td>
<td>
<button onclick="editStudent(${index})" style="background-color: royalblue;">Edit</button>
<button onclick="deleteStudent(${index})" style="background-color:#dc3545;"">Delete</button>
</td>
 </tr>
`;
});
totalSpan.textContent = students.length;
}

//Delete function
function deleteStudent(index) {
students.splice(index, 1);
saveStudents();
displayStudents();
console.log("Student deleted.");
}

//Edit function
function editStudent(index) {
nameInput.value = students[index].name;
rollInput.value = students[index].rollNumber;
marksInput.value = students[index].getMarks();
students.splice(index, 1);
saveStudents();
displayStudents();
}
displayStudents();

// Search Function
function searchStudents() {
const searchValue = searchInput.value.toLowerCase();
studentList.innerHTML = "";
students.forEach(function(student, index) {
if (student.name.toLowerCase().includes(searchValue)) {
 studentList.innerHTML += `
    <tr>
        <td>${student.name}</td>
        <td>${student.rollNumber}</td>
        <td>${student.getMarks()}</td>
        <td>
            <button onclick="editStudent(${index})">Edit</button>
            <button onclick="deleteStudent(${index})">Delete</button>
            </td>
            </tr>
            `;
        }
    });
}
searchInput.addEventListener("input", searchStudents);
//Sort function
 function sortStudents() {
const option = sortSelect.value;
if (option === "ascending") {
students.sort(function(a, b) {
return a.getMarks() - b.getMarks();
        });
    }
else if (option === "descending") {
students.sort(function(a, b) {
            return b.getMarks() - a.getMarks();
        });
    }
    displayStudents();
}
sortSelect.addEventListener("change", sortStudents);

// Save Function
function saveStudents() {
const studentData = students.map(function(student) {
return {
    name: student.name,
    rollNumber: student.rollNumber,
    marks: student.getMarks()
        };
    });
    localStorage.setItem("students", JSON.stringify(studentData));
}

// Load Function
function loadStudents() {
const savedStudents = JSON.parse(localStorage.getItem("students"));
if (savedStudents) {
students = [];
savedStudents.forEach(function(student) {
students.push(
        new Student(
        student.name,
        student.rollNumber,
        student.marks
    )
            );
        });
    }
  loadStudents();

}




