//to add two numbers using function
function add(a,b)
{
    let c=a+b;
    return c;
    // console.log(c)
}
let p=add(3,3);
console.log(p)

// arrow function
const arrowAdd =(a,b)=>{
    console.log(a+b);
};
arrowAdd(2,2);

//another function using fisrt name and last name
const fullname=(fname,lname)=>{
    console.log(`My name is ${fname} ${lname}`);

};
fullname("Jimsy","George")
