//-----------------------------------------------------------------------
// let a = document.querySelector('.a');
// let b = document.querySelector('.b');
// let c = document.querySelector('.c');
// let btn = document.querySelector('button');

// btn.addEventListener("click", function () {
//     console.log("Button Clicked");
// });
// c.addEventListener("click", function () {
//     console.log("Div C Clicked");
// });
// b.addEventListener("click", function () {
//     console.log("Div B Clicked");
// });
// a.addEventListener("click", function () {
//     console.log("Div A  Clicked");
// } ,true);


//-----------------------------------------------------------------------
let inp=document.querySelector('input');
let span=document.querySelector('span');

inp.addEventListener("input",function(){
let left=20-inp.value.length;
if(left<0){
    span.textContent=left;  span.style.color="red";
}
else{

    span.textContent=left;
    span.style.color="black";
}
});