//!!!!  Variable
// "use strict"
// ! bare declaration
// a=20;
// console.log(a);
// a=10;
// a = "hello";
// console.log(a)
// !!  var keyword

// var productName= "NOthing phone (3a) 5G"; //  possible
// var productName; // in separate lines
// productName="IPhone" // redeclaration
// productName="QsmQsm"; // reinitialization 
// var productName="QsmQsm" //redec+reinitization

//!let

// let productPrice = 234599;
// productPrice=30000; // reassignment
//let productPrice;//redec not possible

//! const
const productId = "DFG@#bt%^&6@#";
//const productId;//syntax error
//productId = "xcgvhj"
//productID = "sagfhr"

//!! hoisting:- variable declarations will move to the to of the script
// accessing the value before its declaration
//! we can use the variable/accessing the variable before declaration
//window is a global object
//when you var keyword :-undefined
// when we use const keyword :- reference error

// console.log(window)
// console.log(a)
// var a = 10;
// let b;
// console.log(b)
// ! Scope
//!! types:-
//! local/func scope:-
//!!Global- var,let and const
// var b = 20;
// let a = 10;
// const c = 30;
// console.log(b);
// console.log(a);
// console.log(c);

// function demo (){
//     console.log(b);
//     console.log(a);
//     console.log(c);
//     var d=34;
//     let e=35;
//     const f=56;
//     console.log(d);
//     console.log(e);
//     console.log(f);
//}

// demo();
// console.log(d);// i will get reference error bcz i am accessing it outside the func
//  console.log(e);
// console.log(f);

// console.log(a);
// console.log(b);
// console.log(c);

// !! block scope:- {},[],(),if(),while{}

//!! if condition :-

/**
 * syntax
 * if(condition){
 *  executable state
 * }
 */

// let passedoutYear=2023;
// let stream = "CS";
// / let isWorking="yes"
// / let isWorking = true;
// /let isWorking = false;
// let isWorking = "erty";
// if(isWorking = true){
//     alert("You are eligible to apply for job")
// }

//! truthy and falsy values
// truthy values-

//!! if-else condition

// let passoutYear=2023;
//  let stream = "CS";
//  let isWorking = "true";
// if(isWorking==="true"){
//     console.log("You are eligible to apply for job");
// }
// else{
//     console.log("You are not eligible to apply for job")
// }


//!! nested if

// let passoutYear=2022;
// let stream = "CS";
// let isWorking = true;
// if(passoutYear>=2024){
//     if( stream === "CS"){
//         if(isWorking){
//             console.log("You are eligible to apply for job");
//         }
//     }
// }
// else{
//     console.log("You are not eligible to apply for job");
// }


//!! else-if ladder
//let productName = "Kurti";
// let category = "fashion";
// let price = 2000;
// if(category === "Electronic"){
//     let discount = price*10/100;
//     let totprice= price-discount;
//     console.log(totprice);
//     console.log("You will get Discount upto" + totprice);
// }
// else if(category ==="mobiles"){
//     console.log("you will get discount upto 15%");
// }
// else if (category === "fashion"){
//     console.log("You will get discount upto 20%");
// }
// else{
//     console.log("No discount applicable for this category")
// }


//!! switch

// let productName = "T-shrits";
// let category = "Men-Fashion";
// let price = 2500;

// switch(category){
//     case "Electronics":
//         console.log("You will get 20% discount");
//     break;

//     case "Men-Fashion":
//         console.log("You will get 15% discount");
//     break;

//     case "Mobiles":
//         console.log("You will get 10% discount");
//     break;
    
//     default:
//         console.log("This product is not applicable for any discount");
// }


//!! Conditional Statement
// case value is boolean bcz it return the output in true or false
let cartSubTotal=10000;

switch(true){

    case (cartSubTotal === 10000):
        console.log("you will get 20% discount");
    break;

    case (cartSubTotal<10000 && cartSubTotal>=50000 ):
        console.log("You will get 15% discount");
    break;

    case (cartSubTotal<5000 && cartSubTotal>=2000):
        console.log("you will get 10% discount");
    break;

    case (cartSubTotal<2000 || cartSubTotal>=1000):
        console.log("you will get 10% discount");
    break;

    case (cartSubTotal<1000):
        console.log("No Discount");
}


/// tdz (data of the variable undefined)
