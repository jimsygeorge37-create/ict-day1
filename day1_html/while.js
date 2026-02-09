let i=1
while(i<=10)
{
    
    console.log(i);
    i++;
}
// sum of the array
let num=[1,2,3,4,5]
let sum=0;
for(let i=0;i<num.length;i++)
{
    sum+=num[i];
}
console.log("Sum of these numbers are",sum);
// count the even numbers in an array
let n=[10,11,15,20,25,30];
let count=0;
for(let i=0;i<n.length;i++)
{
if(n[i]%2==0)
{
    count=count+1;
}

}
console.log("Even numbers in this array are",count);