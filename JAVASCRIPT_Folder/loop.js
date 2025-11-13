//------------------for loop---------------------
console.log("FOR LOOP");
for (let i = 1; i <= 5; i++) {
  console.log(i);
}
//---------------while loop-------------------
console.log("WHILE LOOP");
let j = 5;
while (j <= 10) {
  console.log(j);
  j++;
}
//-----------------old print----------------------------
console.log("OLD NUMBER")
for (let i = 1; i <= 15; i++) {
  if (i % 2 != 0) {
    console.log("The odd number is ", i)
  }
}
//-------------------------even print---------------------------------
console.log("EVEN NUMBER")
for (let i = 1; i <= 15; i++) {
  if (i % 2 == 0) {
    console.log("The even number is ", i)
  }
}
//----------------print table-----------------------------------------
let table = 2;
console.log(" 2 table")
for (let i = 1; i <= 10; i++) {
  console.log(`${table} * ${i} = ${table * i}`);
}
//--------------------------nested for loop-------------------
for (let i = 1; i <= 5; i++) {
  console.log("The inner loop ", i)
  for (let j = 1; j <= 2; j++) {
    console.log("the outer loop ", j);
  }
}
//--------------------------------------movie guessing game-----------------------------
// const favmovie="kick";
//  let guess=prompt("guess my favorite movie ");
// while((guess !=favmovie) && (guess!="quit"))
// {
// guess=prompt("wrong guess, plase try again ");
// }
// if(guess==favmovie)
// {
// console.log("Congrats ,you guess movie is correct ");
// }
// else{
//   console.log("you quit");
// }
//-------------------------loop with array------------------------------
let fruits = ["mango", "apple", "banana", "litchi", "orange"];
for (let i = 0; i < fruits.length; i++) {
  console.log(`${i}----->${fruits[i]}`);
}
//-----------------------nested loop with array------------------------------
let heroes = [
  ["ironman", "spiderman", "thor"],
   ["antman", "wonder woman","suprman"]];
for (let i = 0; i < heroes.length; i++) {
  console.log(`${i} ${heroes[i]}`);
    for (let j = onabort; j < heroes[i].length; j++) {
    console.log(heroes[i][j]);
  }
}
//---------------------for of loop----------------------------------
let fruit1 = ["mango", "apple", "banana", "litchi", "orange"];
console.log("------------------------for of loop-------------------");
for(fruit of fruit1)
{
console.log(fruit);
}
//-------------------------------------------------------
for(char of "Sahil Raj")
{
console.log(char);
}
//---------------------------print number 1 to 10------------------------------------
for(let i=0;i<=10;i++)
{
console.log(i)
}