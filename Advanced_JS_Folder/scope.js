// -----------------------------functional Scope-----------------------------------------

function printNum() {
    var num = 12;
}
//console.log(num);  //Error-->ReferenceError: num is not defined

// -----------------------------Global Scope-----------------------------------------
let n = 10;
function printNum1() {
    console.log(n + n + n + n);
}
printNum1();
// --------------------------------counter-------------------------------------

function countForMe() {
    let c = 0;
    return function () {
        c = c + 1;
        console.log(c)
    };
}
let fnc1 = countForMe();
fnc1();
fnc1();
fnc1();
fnc1();
fnc1();

let fnc2 = countForMe();
fnc2();
fnc2();
fnc2();
fnc2();
fnc2();

//--------------------------------encapsulation---------------------------------------
function clickLimiter() {
    let click = 0;
    return function () {
        if (click < 5) {
            click++;
            console.log(` clicked : ${click} times`)
        }
        else {
            console.log("limit Exceeded")
        }
    };
}
let fnc3=clickLimiter();
fnc3();
fnc3();
fnc3();
fnc3();
fnc3();
// 