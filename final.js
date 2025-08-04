/** Problem -01 ( Divide the Asset ) */
var area = 600;
//write your code here

var output = area / 2;
console.log(output);



/** Problem -02 ( Cycle or Laptop ) */
var money = 9999;
//write your code here

if (money >= 25000) {
  console.log("Laptop");
} else if (money >= 10000) {
  console.log("Cycle");
} else {
  console.log("Chocolate");
}


/** Problem -03 ( Medicine Planner ) */
var lastDay = 11;
//write your code here

for (var i = 1; i <= 11; i++) {
  if (i % 3 === 0) {
    console.log(i + " - " + "medicine");
  } else {
    console.log(i + " - " + "rest");
  }
}


/** Problem 04 - (Delete / Store) */
var fileName = "pdfData.jpg";
//write your code here

var fileName = "result.pdf";

if (fileName.includes("result.pdf")) {
  console.log("Store");
} else if (fileName.includes("data.docx")) {
  console.log("Store");
} else if (fileName.includes("#exp.mp4")) {
  console.log("Store");
} else {
  console.log("Delete");
}


/** Problem 05 - ( PH Email Generator )  */
var student= { name: "rakib" ,roll: 1015 ,department: "cse" };
//write your code here

var output = student.name + student.roll + '.' + student.department + '@ph.ac.bd';
console.log(output)


/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write your code here

var currentSalary = startingSalary;
for (var i = 0; i < 30; i++) {
  currentSalary *= 1.05;
}

currentSalary = currentSalary.toFixed(2);
console.log(currentSalary);

