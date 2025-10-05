const today = new Date();
const month = new Intl.DateTimeFormat("en-US", {
  month: "2-digit",
}).format(today);
const day = today.getDate();
const year = today.getFullYear();
const formattedDate = `${year}-${month}-${day}`;

console.log(formattedDate);

formDate = "2025-09-15";
let dateTest = formattedDate <= formDate;
console.log(dateTest);

/*console.log();
const currentDate = new Date();
const twoDigitMonth = new Intl.DateTimeFormat("en-US", {
  month: "2-digit",
}).format(currentDate);

console.log(twoDigitMonth); // Example output: "09" for September, "12" for December
*/
