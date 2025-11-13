//-------------------creation of array---------------------------------------
let arr1 = [1, 2, 3, 4, 5];
for (let i = 0; i < arr1.length; i++) {
    console.log(arr1[i]);
}
console.log("\n\n");;
//---------------------push method in array---------------------------------
console.log("This is push method in array  \n");
let arr2 = [1, 2, 3, 4, 5, 6];
console.log("the before array is ", arr2);
arr2.push(11);
arr2.push(12);
arr2.push(13);
arr2.push(14);
arr2.push(15);
console.log("The after array is ", arr2);
console.log("\n\n");

//---------------------pop method in array---------------------------------
let arr3 = [1, 2, 3, 4, 5, 6];
console.log("This is pop method in array")
console.log("the before array is ", arr3);
arr3.pop();
arr3.pop();
arr3.pop();
arr3.pop();
arr3.pop();
arr3.pop();
console.log("The after array is ", arr3);
console.log("\n\n");

//---------------------shift method in array---------------------------------
let arr4 = [11, 12, 13, 14, 15, 16];
console.log("This is shift method in array")
console.log("the before array is ", arr4);
arr4.shift();
arr4.shift();
arr4.shift();
arr4.shift();

console.log("The after array is ", arr4);
console.log("\n\n");

//---------------------unshift method in array---------------------------------
let arr5 = [11, 12, 13, 14, 15, 16];
console.log("This is unshift method in array")
console.log("the before array is ", arr5);
arr5.unshift(7);
arr5.unshift(8);
arr5.unshift(9);
arr5.unshift(10);
console.log("The after array is ", arr5);
console.log("\n\n");

//-----------------------------------splice method in array----------------------
let arr6 = [1, 2, 3, 4, 5]
console.log("This is splice method in array")
console.log("the before array is ", arr6);
arr6.splice(0, 1);//0 value is index number ,1 value can talk how many number should be delete 
console.log("The after array is ", arr6);
console.log("\n\n");

//-------------------------------slice method in array-----------------------------
let arr7 = [1, 2, 3, 4, 5];
console.log("This is slice method in array")
console.log("the before array is ", arr7);
let newArr = arr7.slice(0, 3);
console.log("The after array is ", newArr);
console.log("\n\n");

//----------------------------------reverse method in array------------------------------
let arr8 = [5, 4, 3, 2, 1]
console.log("This is reverse method in array")
console.log("the before array is ", arr8);
arr8.reverse();
console.log("The after array is ", arr8);
console.log("\n\n");
//----------------------------------sort method in array(Increaseing order)------------------------------
let arr9 = [534, 344, 333, 322, 341]
console.log("This is sort method in array")
console.log("the before array is ", arr9);
let sort_Icre = arr9.sort(function (a, b) {
    return a - b
});
console.log("The after array is ", arr9);
console.log("\n\n");
//----------------------------------sort method in array( descreasing order)------------------------------
let arr10 = [534, 344, 333, 322, 341]
console.log("This is sort method in array")
console.log("the before array is ", arr9);
let sort_Desc = arr9.sort(function (a, b) {
    return b - a
});
console.log("The after array is ", arr9);