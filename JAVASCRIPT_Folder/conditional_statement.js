//if statement example
let x = 6;
if (x >= 5) {
    console.log(`${x} is greater than 5`);
}
//if-else statement example
let age = 10;
if (age >= 18) {
    console.log('eligible for voting');
}
else {
    console.log('not eligible for voting');
}

//else-if statement example
let age1 = 14;
if (age1 >= 18) {
    console.log('you can vote');
}
else if(age1<18) {
    console.log('you cannot vote');
}
else {
    console.log('you cannot vote');
}

//switch statement
let color="Red";
switch(color)
{

    case "Red" :
        {
            console.log("RED");
            break;
        }
        
    case "Green" :
        {
            console.log("GREEN");
            break;
        }
        
    case "Yellow" :
        {
            console.log("YELLOW");
            break;
        }
        
    case "Pink" :
        {
            console.log("PINK");
            break;
        }
        
    case "Black" :
        {
            console.log("BLACK");
            break;
        }
        default :
        console.log("Broken Light ")
}

