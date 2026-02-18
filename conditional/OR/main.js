let a = true;
let b = true;
let c = a || b;
console.log(c);

a = true;
a = false;
console.log(a || b);

a = false;
b = true;
console.log(a || b);

a = false;
a = false;
console.log(a || b);

