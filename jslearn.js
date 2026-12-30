console.log ("Hello boyss This is A BITCH")
console.log (3*5)
// alert ("This is My learning Place So feel free to see")
let letxw = 67+33;

console.log(letxw)

const pie = 22/7; // This is Constant value for pie 
let greeting = "Hello"
console.log ("pie = " + pie)
console.log ("greeting = " + greeting)

// "//" is used for comment
/*  This is comment
for multiline comment
used to explain long thingss  */
let radius = 5;
const areaCircle = pie*radius*radius;

console.log ("Area of Circle = " + areaCircle)

//variables are used above like letwx, greeting, radius 
// const are used to let other user know that value shall not be changed and its constant value like pie value birthdate... etc
const now = new Date();
const hour = now.getHours();
const min = now.getMinutes();
const sec = now.getSeconds();

console.log(`${hour}:${min}:${sec}`);

function checkTime() {
    let now = new Date();
    let hour = now.getHours();

    // The function is called by the button in learning.html.
    let greeting;
    if (hour < 5 || hour >= 21) {
        greeting = "Good Night";
    } else if (hour < 12) {
        greeting = "Good Morning";
    } else if (hour < 17) {
        greeting = "Good Afternoon";
    } else if (hour < 21) {
        greeting = "Good Evening";
    }

    // Convert 24-hour time to 12-hour time and add AM or PM.
    let displayHour = hour % 12 || 12;
    let period = hour < 12 ? "AM" : "PM";
    let minutes = String(now.getMinutes()).padStart(2, "0");
    let timeText = `${displayHour}:${minutes} ${period}`;

    // Find the element with id="time" and display the time and greeting.
    document.getElementById("time").innerHTML =
        `It's ${timeText} — ${greeting}!`;
}

// This function runs when the weekday button is clicked.
function checkDay() {
    // getDay() returns 0 for Sunday through 6 for Saturday.
    const day = new Date().getDay();
    let dayName;

    switch (day) {
  case 0: dayName = "Sunday";    break;
  case 1: dayName = "Monday";    break;
  case 2: dayName = "Tuesday";   break;
  case 3: dayName = "Wednesday"; break;
  case 4: dayName = "Thursday";  break;
  case 5: dayName = "Friday";    break;
  case 6: dayName = "Saturday";  break;
  default: dayName = "Unknown";
}

    // Find the HTML element with id="weekDays" and display the weekday.
    document.getElementById("weekDays").textContent = "Today is " + dayName;
}


for ( let i=1; i<=5; i++ ) {
    console.log("This is loop number " + i);
}

const fruits = ["Apple", "Banana", "Cherry", "Date", "Elderberry"];

for (let i = 0; i < fruits.length; i++) {
    console.log("Fruit " + (i + 1) + ": " + fruits[i]);
}

for (let i=1; i<=10; i++) {
    console.log( "3 * " + i + " = " + 3*i )
}

let item12 = "Apple , Banana, Kiwi"
let cut = item12.slice(16, 20);

console.log("Slice 15,20 is " + cut) 

let text = "This is me Saksham Regmi. I am from Nepal"

console.log(text)
let newText = text
    .replaceAll("This is me", "I am")
    .replaceAll("Saksham", "Sxam")
    .replaceAll("Nepal", "Butwal");

console.log(newText);

let x = `This is multiline
        Text using back tick 
        not any html tag or anything
        it doesn't affect if the sentence are in different line
        We can use "Double quote" here too`
document.getElementById("BackTick").innerHTML = x

document.getElementById("BackTick1").innerHTML = "<pre>" + x + "</pre>";

let Nam = "Saksham";
let Surname = "Regmi";
let age1 = 20;

document.getElementById("Interpolation_Template_literals").textContent = `My name is ${Nam} ${Surname}. My age is ${age1}. `;

let x1 = 123e5;    // 12300000
let y1 = 123e-5;   // 0.00123

console.log(x1, y1)

let y = 0.2 + 0.1;
console.log(y, `It is never accurate "0.2" + "0.1" is "0.3" but at end it does little error`)


let text4 = "  HELLO WORLD ";
document.getElementById("demo").innerHTML =
  "charAt(0): " + text.charAt(0) + "<br>" +
  "charCodeAt(0): " + text.charCodeAt(0) + "<br>" +
  "text[0]: " + text[0];

let first = "Hello";
let second = " world";

console.log(first.concat(second)); // "Hello world"

console.log(text4.trim())








