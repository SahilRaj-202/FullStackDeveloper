//---------------------------event Listener------------------------
// let h1 = document.querySelector("h1");
// h1.addEventListener("click", function () {
//     h1.style.backgroundColor = "red";
//     h1.style.display = "inline";
//     h1.style.color = "blue";
// })

//----------------------------------QUESTION 1 IN  SINGLE CLICK----------------------------------------
// let p =document.querySelector("p");
// p.addEventListener("click",function()
// {
//     p.style.color="green";
//     p.style.backgroundColor="black"
// })

//----------------------------------QUESTION 1 IN DOUBLE CLICK----------------------------------------
// let p=document.querySelector('p')
// p.addEventListener("dblclick",function()
// {
//     p.style.color="yellow";
//     p.style.backgroundColor="lightblue"
// })

//-----------------------------------other method in eventlistener-------------------------------
// let p=document.querySelector('p');
// function dblclick()
// {
//        p.style.color="yellow";
//        p.style.backgroundColor="lightblue"
// }
// p.addEventListener("dblclick",dblclick);
//----------------------------------remove eventlistener----------------------------------------------
// p.removeEventListener("dblclick",dblclick)


//--------------------------------------------QUESTION 2-----------------------------------------------
// let inp=document.querySelector("input");
// inp.addEventListener("input",function(dets)
// {
//     if(dets.data!==null)
//     {
//    console.log(dets.data);
//     }
// })

//--------------------------------------------QUESTION 2-----------------------------------------------
// let inp = document.querySelector("input");
// inp.addEventListener("input", function (dets) {
//     if (dets.target.value !== null) {
//         console.log(dets.target.value)
//     }
// })

//---------------------------------------------QUESTION 3-----------------------------------------------
//  let inp = document.querySelector("input");
// inp.addEventListener("change", function (dets) {

//     console.log(dets.target.value);

// })


//--------------------------------QUESTION 4-----------------------------------------------
// let sel=document.querySelector("select");
// let dev=document.getElementById("Device");

// sel.addEventListener("change",function(dets)
// {
//     console.log(dets.target.value);
//     // dev.innerText=dets.target.value+ "Device Selected";
//     dev.innerText=` ${dets.target.value} Device Selected`;
// })

//--------------------------------QUESTION 5-----------------------------------------------
let h2 = document.querySelector("h2");
window.addEventListener("keydown", function (dets) {
    if (dets.key === " ") {
        h2.textContent = "SKP";
    }
    else {
        h2.innerText = dets.key;
    }
});