//1)Assignment - Odd or even
function isOddOrEven(num) {
    if (!Number.isInteger(num)) {
        console.log("Please give a whole number");
    }
    if (num % 2 === 0) {

        console.log("Given Number is Even number")

    } else {

        console.log("Given Number is Odd Number")

    }
}

isOddOrEven(1)
isOddOrEven(2)
//************************************************************ */
//2)Assignment - Number type

function numberType(num) {
    if (num > 0) {
        console.log("Given Number is Positive")

    } else if (num < 0) {
        console.log("Given Number is Negative")

    } else {
        console.log("Given Number is Zero")
    }
}

numberType(0)
numberType(-1)
numberType(1)

//3) assignment - conditional statement
function launchBrowser(browser) {
    if (browser === "chrome") {
        console.log("Launch Chrome Browser")

    } else if (browser === "safari") {
        console.log("Launch Safari Browser")

    } else if (browser === "firefox") {
        console.log("Launch Firefox Browser")

    } else if (browser === "edge") {
        console.log("Launch Edge Browser")
    } else {
        console.log("Unsupported Browser")
    }
}

//assignment - Swi statement
function runTest(testType) {

    switch (testType) {

        case "sanity":
            console.log("Sanity test Triggered")
            break;
        case "regression":
            console.log("Regression test triggered")
            break;
        default:
            console.log("Smoke test triggered")


    }
}

launchBrowser("chrome")
//launchBrowser("safari")
//launchBrowser("firefox")
//launchBrowser("edge")
//launchBrowser()

runTest()
runTest("sanity")
runTest("regression")

