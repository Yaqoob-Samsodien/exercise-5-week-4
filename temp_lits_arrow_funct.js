// TODO: Create a multiline string using template literals
name='Jaquintavious'
age=21
favouriteColour='Green'

let intro= `Hi ... My name is ${name} and I am ${age} years old, my favourite colour is ${favouriteColour}`

console.log(intro);

// TODO: Create a function that uses template literals for HTML generation
let HTMLgenerator = function (name,age){ return `
<body>
       <h1> ${name} </h1>
       <h2> ${age}  </h2>
</body>
`;}
console.log(HTMLgenerator('phoenix',20));


// TODO: Convert regular functions to arrow functions


let add= function calculate(a,b){
    return (a+b);
    
}
console.log(add(3,4))

let addWithArrow= (a,b)=>  {return a+b};

console.log(addWithArrow(3,4))
// TODO: Use arrow functions with array methods`
const array=[1,2,3,4,5,6,7,8,9]
let nameArray='John'


let reverseString=(string)=>{
    return string.split('').reverse().join('');
}
console.log(reverseString(nameArray));


const filterOddNumbers=(arr)=>{
    return arr.filter( num => num % 2 !== 0
);
    }
console.log(filterOddNumbers(array));



const filterEvenNumbers=(arr)=>{
    return arr.filter(num=> num % 2===0);
}
console.log(filterEvenNumbers(array));

