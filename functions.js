//1)Assignment - Odd or even
function isOddOrEven(num){
if(num%2===0){

    console.log("Give Number is Even number");
       
}else{

    console.log("Given Number is Odd Number");
    
}
}

isOddOrEven(1.5)
//************************************************************ */
//2)Assignment - Number type

function numbertype(num){
if(num>0){
    console.log("Give Number is Positive");
    
}else if(num < 0){
    console.log("Given Number is Negative");
    
}else{
    console.log("Given Number is neutral");
}
}

numbertype(0)
numbertype(-1.5)
numbertype(1)

//3) assignment - conditional statement
function launchBrowser(browser){
if(browser === "chrome"){
    console.log("Launch Chrome Browser");
    
}else if(browser === "safari"){
    console.log("Launch Safari Browser");
    
}else if(browser === "firefox"){
    console.log("Launch Firefox Browser");
    
}else{
    console.log("Launch Edge Browser")
}
}

function testType(test){

   switch(test){

case "sanity":
console.log("Sanity test Triggered")
break;
case "regression":
    console.log("Regression test triggered")
    break;
default :
console.log("Smoke test triggered")


   }
}

launchBrowser("chrome")
testType()

