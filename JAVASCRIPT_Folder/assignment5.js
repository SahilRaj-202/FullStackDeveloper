//--------------------  QUESTION 1 ------------------
let arr=[1,2,3,4,5,6,7,8,9,10];
let num=2;

for(let i=0;i<arr.length;i++)
{
if(arr[i]==num)
{

arr.splice(i,1);
i--;

}
}
console.log(arr);

//------------------------QUESTION 2---------------------------------
let number=287152;
let count=0;
let  copy=number;

while(copy>0)
{

count++;
copy=Math.floor(copy/10);

}
console.log(count);

//--------------------------QUESTION 3------------------------------

let number1=287152;
let sum=0;
let c=number1;
while(c>0)
{
digit=c%10;
sum=sum+digit;
c=Math.floor(c/10);
}
console.log(sum);
