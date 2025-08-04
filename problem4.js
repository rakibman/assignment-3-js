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
