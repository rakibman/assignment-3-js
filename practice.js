// ------PROBLEM ONE -------
//totalRows Row 1 - Normal Row, Row 4 - Premium Row 3/5 === 0
// var totalRows = 20
// for (let i = 1; i <= 50; i++) {
// 	if (i % 3 === 0 || i % 5 === 0) {
// 		console.log('Row ' + i + ' - ' + 'Premium Row 🚀')
// 	} else {
// 		console.log('Row ' + i + ' - ' + 'Normal Row')
// 	}
// }

// let totalSeat = 20;
// let totalIncome = 0;

for (let i = 1; i <= 20; i++) {
  if (i % 3 === 0 || i % 5 === 0) {
    console.log("Row " + i + "-" + "Premier Row " + "price " + ": " + "800");
    totalIncome = totalIncome + 800;
  } else {
    console.log("Row " + i + "-" + "Normal Row " + "price " + ": " + "500");
    // totalIncome = totalIncome + 500;
  }
}

// console.log(totalIncome);

// PROBLEM TWO -----
// Problem 02: find tag

// solution: 2
// var details = 'this febric is my with iron. and this is for'

// if (details.includes('Cotton')) {
// 	console.log('Material: Cotton')
// } else if (details.includes('Sale')) {
// 	console.log('Category: Sale Item')
// } else {
// 	console.log('Tag: General')
// }

// const details = 
//   "this is a retailar .shop we work for  money . we limited edition saes and";

// if (details.includes("cutton")) {
//   console.log("Material: cutton");
// } else if (details.includes("sale")) {
//   console.log("Category: Sale Item");
// } else if (details.includes("new arrival")) {
//   console.log("Status: New Arrival");
// } else if (details.includes("limited edition")) {
//   console.log("Availability: Limited");
// } else {
//   console.log("Tag: General");
// }

// PROBLEM THREE -----

//  * নিয়মাবলী:
// 👉 প্রথমে lastName এর প্রথম তিনটি অক্ষর ছোট হাতের হবে।
// 👉 তারপরে employeeId হবে।
// 👉 এরপরে @ হবে
// 👉 এরপরে কোম্পানি নাম ছোট হাতের হবে
// 👉 সর্বশেষে .com হবে।

// { firstName: "John", lastName: "Doe", employeeId: 101, departmentCode: "HR" }

// Output:
// username: doe101@alphacorp.com

// var person1 = {
//   firstName: "ahammed",
//   lastName: "shakil",
//   employeeId: 101,
//   departmentCode: "HR",
//   companyName: "Alphacorp",
// };

// var lastThreeCh;

// if (person1.lastName.length < 3) {
//   lastThreeCh = person1.lastName;
// } else {
//   lastThreeCh = person1.lastName.slice(0, 3).toLowerCase();
// }

// var firstThreeCh;

// if (person1.firstName.length < 3) {
//   firstThreeCh = person1.firstName;
// } else {
//   firstThreeCh = person1.firstName.slice(0, 3).toLowerCase();
// }

// var output = lastThreeCh + person1.employeeId + '@' + person1.companyName.toLowerCase() + '.com,  ' + 'TempPass:'+ firstThreeCh + '#' + person1.departmentCode;

// console.log(output)
