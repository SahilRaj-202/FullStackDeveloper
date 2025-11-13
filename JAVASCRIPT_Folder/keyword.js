const student = {
    name: "sahil raj",
    age: 23,
    eng: 87,
    math: 76,
    phy: 88,
    getAvg() {
        console.log(this)
        let avg = (this.eng + this.math + this.phy) / 3;
        return avg;
    }
};
console.log("The average marks are:", student.getAvg());

//----------------------------TRY & CATCH----------------------------------------
console.log("Hello1")
console.log("Hello1")
try {
    console.log(a)
}
catch (err) {
    console.log("a variabel don't define.")
    console.log(err)
}
console.log("Hello2")
console.log("Hello2")
console.log("Hello2")

//---------------------------------MISCELLANEOUS TOPICS---------------------------

//1.  ARROW FUNCTION

const sum = (a, b) => {
    console.log("the sum of two number is", a + b)
}
sum(45, 45)

//2. ARROW FUNCTION IMPLICIT RETURN

const mul = (a, b) => (
    "the multiple of two number :" + a * b
);
console.log(mul(4, 5))

//------------------------------------SET TIMEOUT------------------------------------

console.log("HI THERE!");
setTimeout(() => {
    console.log("APNA COLLEGE")
}, 4000);
console.log(" WELCOME TO")

//----------------------------------SET INTERVAL------------------------------

let id = setInterval(() => {
    console.log("sahil raj")
}, 2000);
clearInterval(id)

//--------------------THIS FUNCTION WITH ARROW FUNCTIONS---------------------

const student1 = {
    name: "sahil",
    marks: 45,
    prop: this,                        //global
    getName: function () {
        return this.name;
    },

    getMarks: function () {
        console.log(this);
        return this.marks;            

    },

    getInfo1: function () {
        setTimeout(() => {
            console.log(this)         //student is object

        }, 2000);
    },
    getInfo2: function () {
        setTimeout(function () {
            console.log(this)         //window is object
        }, 2000);
    },
};

console.log(student1.getName());
console.log(student1.getMarks());
student1.getInfo1();
student1.getInfo2();

//------------------------------------------PRACTICE QUESTION------------------------------------------
const square=(n)=>
{
    return n*n+" square of "+n;
}
//-----------------------------------PRACTICE QUESTION ----------------------------------------
let id1 =setInterval(() => {
  console.log("Hello world")  
}, 2000);

setTimeout(()=>
{
clearInterval(id1)
console.log("clear interval")
},10000);