// let length = 5;
// for (let i = 0; i < length; i++) {
//     console.log(i);
// }
// let x = 45;
// let y = 55;

// let z = x + y;

// console.log("The total sum of x and y is: " + z);

// // is single line comment and 

// /* is multi line comment
//    this is multi line comment
//    this is multi line comment*/


//    // and ctrl +/ can make single line comment and ctrl + shift + / can make multi line comment if we select all
//    let carName = "BMW";
// console.log(carName);

// // or we can use const and let to declare variable but const is used for constant value and let is used for variable value which can be changed later on

// const price1 = 30;
// const price2 = 20;
// let totalPrice = price1 + price2;
// console.log("The total price is: " + totalPrice);

// // var and undrclared value are not recommened to use because they are not block scoped and can cause issues in larger code bases. 
// // Use let and const instead for better scoping and maintainability.
// // the example are like x =10; and var x = 10; and var y = 20; and var z = x + y; and console.log(z);
// //const is used to give constant value and let another coder to not change the value or like it is fixed eg. const pi = 3.14;
// let person = "John Doe", carName1 = "Volvo", carName2 = "BMW", carName3 = "Ford", price = 200;
// // let or const can be seperated by comma and can be declared in one line but it is not recommended to do so because it can cause confusion and make the code less readable. It is better to declare each variable in a separate line for better readability and maintainability.
// // decelaration cab soab multiple line 
// let sister="jane miles",
//     brother="john miles",
//     father="miles",
//     mother="jane";




//     // DAY 2





// // here let cannot be used to declare same variable again
// let name = "Alice";
// // let name = "Bob"; // This would cause a TypeError
// // it is also helpfull as to know we have already declared a value in that variable and we cannot declare it again in the same scope. It will give us an error and help us to avoid confusion and maintainability issues in larger code bases.

// var xx = 10;
// // Here xx is 10

// {
// var xx = 2;
// // Here xx is 2
// }

// // Here xx is 2

// let xxx = 10;
// //Here xxx is 10

// {
// let xxx = 2;
// // Here xxx is 2
// }
// // ig it happened cuz let run inside the block and after coming back it comes to orginal value unless if else is used or it may be used in case where we need diff output inside but different outside but need both value as we can print inside too and outside 
// // too so we can print both value and it will not give us error as it is block scoped and we can use it in different block but if we use var then it will give us error as it is function scoped and we cannot use it in different block.
// // Here xxx is 10


// var x = 2;   // Allowed
// let x = 3;   // Not allowed

// {
// let x = 2;   // Allowed
// let x = 3;   // Not allowed
// }

// {
// let x = 2;   // Allowed
// var x = 3;   // Not allowed
// }



// const PI = 3.14159265359;

// // but const PI;
// // PI = 3.14159... // will give error as const cannot be reassigned and it is constant value and it is block scoped and cannot be redeclared in the same scope but can be declared in different scope but it will give error if 
// // we try to redeclare it in the same scope. It is also helpfull as to know we have already declared a value in that variable and we cannot declare it again in the same scope. It will give us an error and help us to avoid confusion 
// // and maintainability issues in larger code bases.



// // some usefull codes i got when studying i cant write all so lemme copy and paste it here so i can use it later on and also for my reference 
// // and also for others who are learning javascript and want to learn from my code and also for my future reference as well.

// // You can create a constant array:
// const cars = ["Saab", "Volvo", "BMW"];

// // You can change an element:
// cars[0] = "Toyota";

// // You can add an element:
// cars.push("Audi");

// // here push method is used to add an element to the end of the array and it can be used with const array as well as it does not change the reference of the array but it changes the value of the array and 
// // it is also helpfull as to know we have already declared a value in that variable and we cannot declare it again in the same scope. 
// // It will give us an error and help us to avoid confusion and maintainability issues in larger code bases.

// const cars = ["Saab", "Volvo", "BMW"];

// cars = ["Toyota", "Volvo", "Audi"];    // ERROR

// // You can create a const object:
// const car = {type:"Fiat", model:"500", color:"white"};

// // You can change a property:
// car.color = "red";

// // You can add a property:
// car.owner = "Johnson";

// // this will give you access to change the properties of the object but you cannot reassign the object itself as it is a constant value and it is block scoped and cannot be redeclared in the same scope 
// // but can be declared in different scope but it will give error if we try to redeclare it in the same scope. It is also helpfull as to know we have already declared a value in that variable and we 
// // cannot declare it again in the same scope. 
// // It will give us an error and help us to avoid confusion and maintainability issues in larger code bases.

// // const is same like let 

// const x = 10;
// // Here x is 10

// ADDED: Filter the shortcut reference as the user types.
const shortcutFilter = document.querySelector("#shortcut-filter");
const shortcutRows = Array.from(document.querySelectorAll("#shortcut-list > div"));
const shortcutCount = document.querySelector("#shortcut-count");

if (shortcutFilter && shortcutCount) {
    const updateShortcutResults = () => {
        const query = shortcutFilter.value.trim().toLocaleLowerCase();
        let visibleCount = 0;

        shortcutRows.forEach((row) => {
            const matches = row.textContent.toLocaleLowerCase().includes(query);
            row.hidden = !matches;
            if (matches) visibleCount += 1;
        });

        shortcutCount.textContent = `${visibleCount} shortcut${visibleCount === 1 ? "" : "s"} found`;
    };

    shortcutFilter.addEventListener("input", updateShortcutResults);
    updateShortcutResults();
}

// ADDED: Update the study checklist completion count.
const studyChecklist = document.querySelector("#study-checklist");
const checklistStatus = document.querySelector("#checklist-status");

if (studyChecklist && checklistStatus) {
    const updateChecklistStatus = () => {
        const checkboxes = Array.from(studyChecklist.querySelectorAll('input[type="checkbox"]'));
        const completedCount = checkboxes.filter((checkbox) => checkbox.checked).length;
        checklistStatus.textContent = `${completedCount} of ${checkboxes.length} complete`;
    };

    studyChecklist.addEventListener("change", updateChecklistStatus);
    updateChecklistStatus();
}

// ADDED: Give the practice form a useful client-side success message.
const practiceForm = document.querySelector("#practice-form");
const formStatus = document.querySelector("#form-status");

if (practiceForm && formStatus) {
    practiceForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const firstName = new FormData(practiceForm).get("fname");
        formStatus.textContent = `Thanks, ${firstName}! Your example form is valid.`;
    });
}

// ADDED: Keep the footer year current on every page using this script.
document.querySelectorAll("[data-current-year]").forEach((yearElement) => {
    yearElement.textContent = new Date().getFullYear();
});

// {
// const x = 2;
// // Here x is 2
// }

// // Here x is 10

