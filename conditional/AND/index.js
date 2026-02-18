let a = true;
let b = true;
let c = a && b;
console.log(c);

a = true;
a = false;
console.log(a && b);

a = false;
b = true;
console.log(a && b);

a = false;
a = false;
console.log(a && b);

a = 5 > 3;
b = 6 > 3;
console.log(a && b);

if(5>3){
    if(6>3){
        console.log("Both are true")
    }
}


if(5>3 && 6>3){
    console.log("Both are true")
}

let numbers=5<6 && 1<1 && 7>2 && 5>3
console.log(numbers)