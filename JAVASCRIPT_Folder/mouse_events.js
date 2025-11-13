//--------------------------mouseover and mouseout--------------------------

// let div1 = document.querySelector("#div1");
// div1.addEventListener("mouseover", function () {
//     div1.style.backgroundColor = "yellow";
// });

// div1.addEventListener("mouseout", function () {
//     div1.style.backgroundColor = "red";
// });

//--------------------------mouse move--------------------------

// let div1=document.querySelector("#div1");

// window.addEventListener("mousemove",function(dets)
// {
// div1.style.top=dets.clientY +"px";
// div1.style.left=dets.clientX +"px";
// });

//----------------------my question in mind---------------------------

let boxes=document.querySelectorAll(".box");
window.addEventListener("mousemove",function(dets)
{
boxes.forEach((boxes,index) =>{
boxes.style.left=dets.clientX +(index*100)+ "px";
boxes.style.top=dets.clientY + (index*100)+"px";
});
});