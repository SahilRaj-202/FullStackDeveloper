//-----------------------------------------------------------------//
let num=[1,2,3,4,5,6,7,8,9,10]
let search=parseInt(prompt("enter a nuber to search"));

if(num.indexOf(search)!==-1)
{
console.log('The element is founded');
}
else
{
console.log('The element is not founded');
}

//--------------------------------------------------------------//
let str = prompt("Enter a strring with space");
console.log(`Orignal string = ${str}`);
console.log(`string without space = ${str.trim()}`);

//--------------------------------------------------------------//
let str1=prompt("Enter a string ");
if(str1.length==0)
{
console.log("The string is Empty");
}
else{
console.log("The string is not  Empty");
}