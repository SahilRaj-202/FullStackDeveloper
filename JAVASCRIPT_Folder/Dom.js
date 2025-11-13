/*
//----------------------------textContent------innerText--------innerHTML----------------------------------

let H1=document.querySelector("h1")
console.dir(H1)
H1.textContent="Hello sahil kaise ho";          //method 1
H1.innerText="hello sahil raj<";                //method 2
H1.innerHTML="<i>hello</i>";                    //method 3

*/
//--------------------------------setAttribute----------------------------------------------

// let A=document.querySelector("a");
// console.dir(A)
// A.href="https:/www.google.com"      //method 1
// A.setAttribute("href","https:/www.google.com")   //method2


//----------------------------------setAttribute--------------------------------------------

// let A1=document.querySelector("a")
// console.log(A1.getAttribute("href"));


//---------------------------------removeAttribute---------------------------------------------------

// let A2=document.querySelector("a");
// console.log(A2.removeAttribute("href"));

//---------------------------------------createElement---------------------------------------------------
// let h2=document.createElement("h2");
// h2.textContent="hello";
// console.log(h2);
// document.body.appendChild(h2)            //method 1
// document.querySelector("body").appendChild(h2)

//---------------------------------------style.color---------------------------------------------------
// let h3=document.querySelector("h3")
// h3.style.color="red";
// h3.style.backgroundColor="blue";

//----------------------------------------classlist.add------------------------------------------------
// let h4=document.querySelector("h4");
// h4.classList.add("hulu1");



//----------------------------------------classlist.remove------------------------------------------------
// let h5=document.querySelector("h5");
// h5.classList.remove("hulu2");
//----------------------------------------classlist.toggle------------------------------------------------
// let h5=document.querySelector('h5');
// h5.classList.toggle();                //class na ho to add karta hai ya ho  to remove karta hai class 




//-------------------------------------------PRACTICE QUESTION 1-------------------------------------------------
// let ul=document.querySelector("ul");
// let li=document.querySelectorAll('li')
// ul.removeChild(li[2]);
//--------------------------------------------PRACTICE QUESTION 2----------------------------------------------
let ul=document.querySelector("ul")
let li=document.querySelectorAll("li:nth-child(2n)");
li.forEach(function(elem)
{
elem.classList.add("highlight")
})