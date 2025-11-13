// -----------------------------setTimeout------------------------------
// setTimeout(function () {
//     console.log("hello sahil raj ")
// }, 5000);

// -----------------------------setInterval-------------------------
// setInterval(function()
// {
//     console.log("hello sahil raj");
// },5000);

// -----------------------------clearTimeout---------------------------
// let tm=setTimeout(function()
// {
//     console.log("hello");
// },3000);

// clearTimeout(tm);

// ------------------------------------------------------------------------
let count = 10;

let intertval = setInterval(function () {
    if (count >= 0) {
        console.log(count);
        count--;
    }
    else {
        clearInterval();
    }
}, 1000)