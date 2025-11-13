//---------------------------ForEach Method-----------------------
let array1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
console.log("The foreach method in array")
array1.forEach(function (val) {
    console.log(val * 2);
})
console.log('\n\n')

//----------------------------map method------------------------------
let array2 = [1, 2, 3, 4, 5]
console.log("The map method in arrray ");
console.log("The before array is", array2)
let newArr1 = array2.map(function (val) {
    return 1
})
console.log("The after array is", newArr1)
console.log('\n\n')

//----------------------------filter method------------------------------
let array3 = [1, 2, 3, 4, 5, 6, 7, 8]
console.log("The filter method in arrray ");
console.log("The before array is", array3)

let newArr2 = array3.filter(function (val) {
    if (val > 4) return true;
});
console.log("The after array is", newArr2)
console.log('\n\n')

//------------------------------reduce method----------------------------------
let array4 = [1, 2, 3, 4, 5]
console.log("The reduce method in arrray ");
console.log("The before array is", array4);

let newArr3 = array4.reduce(function (accumlator, val) {
    return accumlator + val
}, 0);
console.log("The after array is", newArr3)
console.log('\n\n')

//-----------------------------find method-------------------------------------
let array5 = [1, 2, 3, 4, 5]
console.log("The find method in arrray ");
console.log("The before array is", array5);
let newArr4 = array5.find(function (val) {
    return val === 3
});
console.log("The after array is", newArr4);
console.log('\n\n');

//-----------------------------some method-------------------------------------
let array6 = [71, 82, 93, 46, 85]
console.log("The some method in arrray ");
console.log("The before array is", array6);
let newArr5 = array6.some(function (val) {
    return val > 85
});
console.log("The after array is", newArr5);
console.log('\n\n');

//-----------------------------every method-------------------------------------
let array7 = [71, 82, 93, 46, 85]
console.log("The every method in arrray ");
console.log("The before array is", array7);
let newArr6 = array7.every(function (val) {
    return val > 45
});
console.log("The after array is", newArr6);
console.log('\n\n');
