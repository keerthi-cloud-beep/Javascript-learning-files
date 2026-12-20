let products=['Mobile', 'Cameras', 'laptop'];
console.log(products);
console.log(products.length);
console.log(products[1]);

//

let usercredentials=[["admin", "admin123"],["smita", "Smita123"],["john","john123"],["kelly", "kelly123"]];


for(let row=0;row<usercredentials.length;row++)
{
    let rowdata="";
    for(let cell=0;cell<usercredentials[row].length;cell++)
    {
        rowdata=rowdata+usercredentials[row][cell]+ "  ";
    }
console.log(rowdata);
    
   
}


//sum of array element
let num=[10,20,30,40,50];
let sum=0;
for(let i=0;i<num.length;i++)
{
sum=sum+num[i];

}
console.log(sum);



//find all even numbers in the array

let data=[1,2,3,4,5,6,7,8,9,10];
let num=[];
for(i=0;i<data.length;i++){
if(data[i]%2==0){
num=num+data[i]+"";
}
console.log(num);
}