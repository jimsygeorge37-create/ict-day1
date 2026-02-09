let fruits = ["Apple","Grapes",2];
console.log(fruits)
console.log(fruits[0])

//to add an element in the last of this array
fruits.push("orange")
console.log(fruits)
//to add an element in first 
fruits.unshift("watermelon")
console.log(fruits)
//to delete the last element
fruits.pop();
console.log(fruits)
//to delete first element
fruits.shift();
console.log(fruits)
//to find the length of an array
console.log(fruits.length)
// array of objects
let MCAbatchA=[
    {name:"Jimsy",rollno:30},
    {name:"George",rollno:31},
    {name:"Jim",rollno:32},
];
console.log(MCAbatchA[1].name)
console.log(`${MCAbatchA[1].name} RollNO is ${MCAbatchA[1].rollno} from MCA batch A`)