//---------------------------QUESTION 1---------------------------------
let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];
let num = 5;
function getElements(arr) {
    for (let i = 0; i <= arr.length; i++) {
        if (arr[i] > num) {
            console.log(arr[i]);
        }
    }
}
getElements(arr, num);

//----------------------------QUESTION 2----------------------------------
let str = "abcdabcdefgggh";
function getUnique(str) {
    let ans = "";

    for (let i = 0; i < str.length; i++) {
        let currchar = str[i]
        if (ans.indexOf(currchar) == -1) {
            ans = ans + currchar
        }
    }
    return ans;
}
console.log(getUnique(str));
//----------------------------QUESTION 2----------------------------------
let country = ["Australia", "Germany", "United States of America"]
function longestName(country) {
    let ansIdx = 0
    for (let i = 0; i < country.length; i++) {
        let ansLen = country[ans.Idx].length;
        let currLen = country[i].length;
        if (currLen > ansLen) {
            ansLen = i;
        }

    }
    return country[ansIdx]
}
longestName(country)