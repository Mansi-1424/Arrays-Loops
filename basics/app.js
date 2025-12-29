
// console.log("Hello Mansi");
// let name="mansi";
// console.log(name);

// !!!!!! Keywords in JS !!!!!
// let, const, var, if, else, for, while, function, return, switch, case, break, 
// continue, try, catch, finally, throw, class,
//  extends, super, import, export, default, new, this, typeof, instanceof, void, delete, in, of

//!!! Identifiers in JS !!!
// Identifiers are the names we give to variables, functions, classes, etc.
// Rules for naming identifiers:
// 1. Can contain letters, digits, underscores, and dollar signs.
// 2. Must begin with a letter, underscore (_), or dollar sign ($).
// 3. Cannot be a reserved keyword.
// 4. Case-sensitive (e.g., myVar and myvar are different).

// Examples of valid identifiers
// let empname = "Santosh";
// let _empId = 101;
// let $salary = 50000;
// let skill1="JavaScript";
// let EmployeeProjectDetails= true;

// Examples of invalid identifiers
// let 1stName = "John"; // Invalid: starts with a digit
// let emp-name = "Doe"; // Invalid: contains a hyphen
// let for = 10; // Invalid: 'for' is a reserved keyword

// console.log(empname);
// console.log(_empId);
// console.log($salary);
// console.log(skill1);
// console.log(EmployeeProjectDetails);


// !!!!! literals in JS !!!!!
// Literals are fixed values that are directly written into the code.
// Types of literals in JavaScript:
// 1. String literals,number,boolean,object,array,template,
// let productName="Smartphone"; // String literal ("",',``)
// let productId=22344; // Number literal
// let productPrice=299.99; // Number literal
// let isAvailable=true; // Boolean literal (true,false)
// let product=["smartphone","laptop","tablet","TV"]; // Array literal ([]) homogeneous type
//heterogeneous type
// let productDetails1 = ["smartphone", 22344,299.99,true]
// console.log(productDetails1)
// // value inside the array is called as element.
// console.log(productDetails1.length)
// zero based indexing
// arr_name[index]
// if index is negative  ,out of it will say:- undefined
// console.log(productDetails1[10]);
///!!!!!!! Object literal ({})
// object is a collection od data in key value pair format
// that to in organized manner
// let obj ={
//     key: value; we can call it as property
// }
// let product ={
//     productName: "Smartphone",
//     productId : "dell@123",
//     productPrice: 299.99,
//     isAvailable: true,
// } // object literal
// console.log(product)
// console.log(product.productPrice.object

 //!! template literal

// let brand = "hp";
 //syntax to add the variable valuex inside string we use this syntav&{varibale name}
// let productDescription =`${brand}` // string interpolation:- adding variable value inside string.. 
//     console.log(productDescription) // anything which is inside back tick it willtemplate literal
    // let text = `Hello people
    // welcome to js class;`. we can create multple line string using template literal "\n is used to take new line in string"

    // let text = "hello people \n welcome to js class";
    // console.log(text)

    //!!! Data Types in JS !!!
    //!! typeof - input is variable name
    //!! output - type of data that variable is holding

    //Primitive Data Types: //

    // number can be -ve,+ve,and decimal

    // let age = 25;
    // console.log(age)//number
    // let studRollNo = 101;
    // console.log(typeof studRollNo)//number


    //!!   String
    // let firstName = "Mansi";
    // console.log(firstName)//string
    // console.log(typeof firstName)

    //!! Boolean
    // let isStudent = true;
    // console.log(isStudent)//boolean
    // console.log(typeof isStudent)

    // //!! null:- intensionally the programmer wants to make the varibale empty
    // let address = null;
    // console.log(address)//null
    // console.log(typeof address) //object (this is a bug in JS)

    //!! undefined !! if you have  VARIABLE AND CYRRENTLY THERE IS NO VALUE ASSIGNED TO IT THEN IT WILL BE UNDEFINED
    // let phoneNumber;
    // console.log(phoneNumber)//undefined
    // console.log(typeof phoneNumber)//undefined

    //BigInt 2^53-1
    //bigInt
    // let bigIntValue = 1234567890123456789012345678901234567890n;
    // console.log(bigIntValue)//bigint
    // console.log(typeof bigIntValue)//bigint

    //!!Symbol if we want to create unique data
    
    // let sID = Symbol("s123");
    // console.log(sID)//symbol
    // console.log(typeof sID)//symbol
    // console.log(Symbol(123)=== Symbol(123));
    // console.log(2===2);

    // //!!!!!!! Non-Primitive Data Types: ////

    // Array :- collection of homogeneous and heterogeneous data
    // type of data array is holding is object
    // type of array is object
    // let skills = ["JavaScript", "HTML", "CSS", 101, true];
    // console.log(skills)//array
    // console.log(typeof skills)//object
    
    //  Object :- collection of data in key value pair format
    // let studentData = {
    //     sName: "Mansi",
    //     sGender:"male"
    // }
    // console.log(studentData)//object
    // console.log(typeof studentData)//object
    // function :- block of code to perform a specific task
    /**
     * function is a block of code designed to perform a particular task.
     * It is executed when "something" invokes or calls it.
     * Functions help in reusing code, improving modularity, and organizing logic.
     * They can take inputs (parameters) and return outputs (return values).
     * syntax(
     * func func_identifier(parameter){
     *   function body
     * }) togethere it is called function declaration..
     */

//     function Addition (){
//         let a = 10;
//         let b = 20;
//         let sum = a + b;
//         console.log(sum);
//     }
// Addition(); // function invocation or function call


// function Addition (a,b){
//         let sum = a + b;
//         console.log(sum);
//         return sum;
//     }
// Addition(100,200);
//     console.log(Addition(5,15) )
//! argument
//arguments are passed by the programmer during function call
//parameters are used during function declaration
// parameters are container to store the arguments in the func `
//parameters act as placeholders for the values that will be passed as arguments during function invocation

// let finalRes=Addition(345,567);
// console.log(finalRes)
// console.log(typeof Addition ); // function
// console.log(typeof Addition())

//type of object object
//type of array object
//but type of function is function

//!! Typecasting in JS !!!
// Typecasting is the process of converting a variable from one data type to another.
// In JavaScript, typecasting can be done implicitly (automatic) or explicitly (manual).

// Implicit Typecasting
// let num1="123";
// let num2=123;
// console.log(num1 + num2);
// console.log(num1 * num2);
// console.log(false + 1);
// console.log(true +1 );

// console.log(true + false + +"1");
// console.log(true + false + +"123");

///!!!! Explicity:- programmer will it explicity convert one datatype  into another datatype.
// window is the browser
// function productPriceCal(p1,p2){
//     let price1 = Number(p1) // number() constructor it will convert strung datatyppe into number datatype
//     let price2 = Number(p2)
//     console.log(price1+price2)
// }
// productPriceCal("1000", 1000);

//!! number() will convert any datatype into number
//!! parseInt():- thhis will also do the same 
//!! parseFloat():- for decimal value

// let n1 = parseInt("123");
// console.log(n1);
// let n2 = parseFloat(123.33);
// console.log(n2);
//! string():- it will convert any dataype into string
// let userName=1235;
// let str = String(userName);
// console.log(typeof str);
// console.log(typeof userName);

//! Boolean :- it will convert any datatype into boolean

// let value="true";
// console.log(value);
// console.log(typeof value);
// let bool = Boolean(value);
// console.log(bool);

//!!! Primitive datatype are immutable in nature..
//!! we have to reassign it i can't change particular letter form string but i have re assign it and again call it

// let personName = "Chandana";
// console.log(personName[0]);
// personName[0]="Sp";
// console.log(personName);

//!! here what happend as string is inmutable in nature so by index value i cant make any changes so to change the value i will
//!! re-assign the string value or i will change it in this form

// personName="Ahandana";
// console.log(personName);

//!! Non-primitive datatype are mutable in nature

// let arr = [12,345,4567,567];
// console.log(arr);
// arr[0] = 1200;
// console.log(arr);

//!!! Operators- these are symbols which are used to perform some operation among operands..

// Arithmetic
// Assignment
// Comparision/relational
// logical
// ternary
// Nullish coalasing
// optional chaining

// % to get remainder
// (/) to get the qutiotent
//(1 * for multiple )
// (2 ** for power of)

//!! Arithmetic
// let num1=1003;
// let num2=300;
// console.log(num1+num2);
// console.log(num1*num2);
// console.log(num1-num2);
// console.log(num1/num2);
// console.log(num1%num2);
// console.log(num1 ** 2);

//!! Unary operators:- (++,--) we also have (pre increment,post increment)
//!! Pre & post increment

// let preIncre = ++num1;
// console.log(preIncre)

// let postIncre = num2++;
// console.log(postIncre);
// console.log(num2)

//! Pre & post decrement
// let preDecr = --num1;
// console.log(preDecr);

// let postDecr = num2--;
// console.log(postDecr);
// console.log(num2)

//!! Assignment operators

// it used to assign the value(=,-=,+=,). the value will be get stored always in left side
//ASSIGNMENT (=)

// let a = 100;
// let b = 20;

// !! AdditionEqsto:-
// a+=b;
// console.log(a);
// console.log(b);
//!! Subtraction Equalsto -=
// a -= b;
// console.log(a);
// console.log(b);

//!! Multiplication
// a *= b;
// console.log(a);
// console.log(b);
//!1 divison Equalsto

// a /= b;
// console.log(a);
// console.log(b)

// %=

// a %= b;
// console.log(a);
// console.log(b);

// a**=2;
// console.log(a);

//!! relational/comparsion operators -return boolean value

// let a = 10;
// let b = 10;
// console.log(a<b);
// console.log(a>b);
// console.log(a<=b);
// console.log(a>=b);
// console.log(a==b);// only check with the values
// console.log(a===b); // will check value and also its datatypes it is called as strictly datatype
// console.log(a!=b);
// console.log(a!==b);

//!! Logical Operators:- &,||,!
// let a =10;
// let b=100;
// let c=200;

///! when the condition is true we will get false
//when the condition is false it will get true

// console.log((a<b)&&(b<c));
// console.log((a<b)|| (b==c));
// console.log(!(a<b));

/**
 * & truth table
 *  t|t|t
 *  t|f|f
 *  f|f|f

 */

/**
 * || Truth Table
 * t|t|t
 * t|f|t
 * f|t|t
 * f|f|f
 */

/**
 * /! truth table
 *  t|t|f
 *  f|f|t
 *
 */

// //! Nullish Coalasing (?)
// let userName = null;//! null/undefined 
// console.log("hello" + (userName ?? "guest"));

// //!! optional Chaning 

// let person = {
//     pName : "Mansi",
//     pGender: "Female",
//     pAge:23,
//     location:{
//         city:"Pune",
//         state:"Maharashtra",
//         obj:{
//             pincode : 234545
//         }
//     }

// }

// console.log(person ?.location?.obj)

