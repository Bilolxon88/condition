//1
let zero = prompt("Son kiriting");
if (zero <= 1) {
  console.log("Bu musbat son");
}else{
  console.log("Bu manfiy son");
}

//2

let son = prompt("Son kiriting:");

if (son % 2 === 0) {
    console.log("Juft son");
} else {
    console.log("Toq son");
}

//3
let a = prompt("1-sonni kiriting:");
let b = prompt("2-sonni kiriting:");
let c = prompt("3-sonni kiriting:");

if (a >= b && a >= c) {
    console.log(a);
} else if (b >= a && b >= c) {
    console.log(b);
} else {
    console.log(c);
} 

//4
let baho = prompt("ballingizni kiring")

if (baho >= 90) {
  console.log("alo");
} else if (baho >= 80 && baho <= 89) {
  console.log("yaxshi");
} else if (baho >= 70 && baho >= 79) {
  console.log("qoniqarli");
} else if (baho >= 0 && baho <= 69) {
  console.log("qoniqarsiz");
}  

//6
let age = prompt("yoshingizni kiriting")
if (age <= 17) {
  console.log("voyaga yetmagan");
  
} else {
  console.log("voyaga yetgan");
  
}


//7  
let login = prompt("login kiriting")
let password = prompt("parolingizni kiriting")

if (password === 1234 || login === "admin") {
  console.log("hush kelibsiz");
  
} else {
  console.log("login yoki parol xato");
  
}

