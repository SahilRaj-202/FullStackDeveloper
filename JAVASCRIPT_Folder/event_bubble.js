// ------------------------------------------------------------------------------
// document.querySelector("nav").addEventListener("click",function()
// {
//     alert("Clcik")
// })

// ------------------------------------------------------------------------------
let ul=document.querySelector("ul");
ul.addEventListener("click",function(dets)
{
    // alert("Clicked");
    // console.log(dets.target);
     dets.target.style.textDecoration="line-through";
   
});
