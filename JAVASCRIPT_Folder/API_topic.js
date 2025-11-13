// --------------------------FETCH(URL)--------------------------

// let url = "https://catfact.ninja/fact";
// fetch(url)
//     .then((Res) => {
//         console.log(Res);
//         return Res.json();
//     })
//     .then((data1) => {
//         console.log('Data1 :', data1.fact);
//         return fetch(url)
//     })
//     .then((Res) => {
//         return Res.json;
//     })
//     .then((data2) => {
//         console.log('Data2 :', data2.fact);

//     })
//     .catch((err) => {
//         console.log("ERROR -", err)
//     })

// --------------------------ASYNC & AWAIT WITH FETCH(URL) USED--------------------------

// let url="https://catfact.ninja/fact";
// async function getfact() {
//    try
//    {
//      let res=await fetch(url);
//     let data=await res.json();
//     console.log(data.fact);
//    }
//    catch(e)
//    {
// console.log('ERROR-404');
//    }

// }

// ------------------------AXOIS-----------------------------

let btn=document.querySelector('button');
btn.addEventListener("click", async ()=>
{
let fact =await getfact();
console.log(fact)
let p=document.getElementById('Result');
p.innerText =fact;
})
    
let url="https://catfact.ninja/fact";
async function getfact() {
   try
   {
     let res=await axios.get(url);
     return res.data.get.fact;
   }
   catch(e)
   {
console.log('ERROR-404');
return 'No Fact Found';
   }
}
