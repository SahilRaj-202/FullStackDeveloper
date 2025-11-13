let btn = document.querySelector("button");
let ul = document.querySelector("ul");
let inp = document.querySelector("input");
let btn12 = document.getElementById("btn1");

btn.addEventListener('click',function()
{
    let item=document.createElement("li");
    item.textContent=inp.value;
    ul.appendChild(item);
   console.log(inp.value);
   inp.value = "";
})
//delete onlt one task delete at a time
btn12.addEventListener('click',function()
{
    let last=ul.lastElementChild;
    if(last)
    {   
        ul.removeChild(last);
    }
})
