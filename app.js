//arithmetic expression//
document.write("<h3>result</h3>");
let a = 10;
document.write("the value of a is :" + a +"<br><br>");
document.write(".............................................<br><br>");

// ++a
document.write("The value of ++a is: " + (++a) + "<br><br>");
document.write("Now the value of a is: " + a + "<br><br>");

//++a
document.write("the value of a++ is: " + a + "<br><br>");
document.write("Now the value of a is: " + (++a)+ "<br><br>");
//--a
document.write("The value of --a is: " + (--a) + "<br><br>");
document.write("Now the value of --a is: " + a + "<br><br>");
///a--
document.write("The value of a-- is: " + a + "<br><br>");
document.write("Now the value of a is: " + --a + "<br>");
//Ques 2//
// let aa = 2;
// let  bb = 1;
// let  result = --a - --b + ++b + b--;
// document.writeln(`a is :${aa} +"<br>"`);
// document.writeln(`b is :${bb} +"<br>"`);
// document.writeln(`result is :${result} +"<br>"`);
//Que 3/
let user = prompt("enter your name");
document.writeln("assalam o alikum "+ user)
//ques 4//
let table = 5;
document.writeln(`<h1> table of ${table}</h1> <br>`)
document.writeln(` ${table} x 1 = ${table*1} <br>`)
document.writeln(` ${table} x 2 =${table*2} <br>`)
document.writeln(` ${table} x 3 =${table*3} <br>`)
document.writeln(` ${table} x 4= ${table*4} <br>`)
document.writeln(` ${table} x 5 =${table*5} <br>`)
document.writeln(` ${table} x 6= ${table*6} <br>`)
document.writeln(` ${table} x 7= ${table*7} <br>`)
document.writeln(` ${table} x 8= ${table*8} <br>`)
document.writeln(` ${table} x 9 =${table*9} <br>`)
document.writeln(` ${table} x 10 =${table*10} <br>`);
//ques 5//
// a) Subject names
let sub1 = prompt("Enter first subject name:");
let sub2 = prompt("Enter second subject name:");
let sub3 = prompt("Enter third subject name:");

// b) Total marks for each subject
let totalMarksPerSub = 100;

// c & d) Obtained marks
let marks1 = +prompt("Enter obtained marks for " + sub1 + ":");
let marks2 = +prompt("Enter obtained marks for " + sub2 + ":");
let marks3 = +prompt("Enter obtained marks for " + sub3 + ":");

// e) Total & Percentage
let totalMarks = totalMarksPerSub * 3;
let obtainedMarks = marks1 + marks2 + marks3;
let percentage = (obtainedMarks / totalMarks) * 100;

// Display result in table
document.write("<table border='1'>");
document.write("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th></tr>");

document.write("<tr><td>" + sub1 + "</td><td>" + totalMarksPerSub + "</td><td>" + marks1 + "</td></tr>");
document.write("<tr><td>" + sub2 + "</td><td>" + totalMarksPerSub + "</td><td>" + marks2 + "</td></tr>");
document.write("<tr><td>" + sub3 + "</td><td>" + totalMarksPerSub + "</td><td>" + marks3 + "</td></tr>");

document.write("<tr><th>Total</th><th>" + totalMarks + "</th><th>" + obtainedMarks + "</th></tr>");
document.write("<tr><th colspan='2'>Percentage</th><th>" + percentage.toFixed(2) + "%</th></tr>");

document.write("</table>");










