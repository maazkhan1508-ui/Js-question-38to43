// 38. Functions: local vs global variables
var userName = "Maaz";

function showName() {
  var city = "Karachi";
  console.log(userName + " - " + city);
}
showName();

// 39. switch statements: how to start them
var day = "Mon";

switch (day) {
  case "Mon":
    console.log("Monday");
    break;
  case "Tue":
    console.log("Tuesday");
    break;
}

// 40. switch statements: how to complete them
var grade = "A";

switch (grade) {
  case "A":
    console.log("Excellent");
    break;
  case "B":
    console.log("Good");
    break;
  default:
    console.log("Keep trying");
}

// 41. while loops
var i = 1;
while (i <= 5) {
  console.log("while: " + i);
  i++;
}

// 42. do...while loops
var j = 1;
do {
  console.log("do while: " + j);
  j++;
} while (j <= 3);

// 43. Placing scripts
console.log("app.js loaded");
