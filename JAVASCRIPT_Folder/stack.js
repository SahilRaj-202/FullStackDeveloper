// ------------------------------question 1-----------------------------
// function Hello()
// {
    
// console.log('inside hello fnx');
// console.log('hello sahil');
// }

// function demo()
// {
//     console.log("calling hello fnx");
//     Hello();
// }

// console.log('calling demo fnx');
// demo();
// console.log('good bye demo fnx!');

//--------------------------------question 2-----------------------------------

function one()
{
    return 1;
}

function two()
{
    return one() +one();
}

function three()
{
    let ans =two() + one();
    console.log(ans)
}

three();