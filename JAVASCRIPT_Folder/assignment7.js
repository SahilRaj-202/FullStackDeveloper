//----------------------------------------------------------
let arr=[1,2,3,4,5];
let Square=arr.map((arr) =>arr*arr);
console.log("Square ",Square)

let Add=Square.reduce((acc,el)=> acc+el);
let avg=Add / arr.length;
console.log("The average is ",avg)
//----------------------------------------------------------
let number=[2,4,6,8,-2,-4]
console.log(number.map((number) => number+5));
//------------------------------------------------------------
let name=['sahil','raja','satyam','shivam'];
console.log(name.map((name)=>name.toUpperCase()));
//------------------------------------------------------------
let name1=['sahil','raja','satyam','shivam'];
console.log(name1.map((name1)=>name1.toLowerCase()));
//------------------------------------------------------------
