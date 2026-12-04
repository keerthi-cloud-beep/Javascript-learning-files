let x="100"
console.log(x);
console.log(typeof x);
let num=Number(x)
console.log(num);
console.log(typeof num);



let num1=Number(x);
console.log(num1);
console.log(typeof num1);
console.log(Number(null));
console.log(Number(NaN));


let z="Hello";
console.log(z);//Hello
console.log(typeof z);//string
let num3=Number(z)
console.log(num3);//NAN
console.log(typeof num3);//NUM

let A2="HELLO"-50;
console.log(A2);//NAN
console.log(typeof A2);//NUM

let b2="false"
console.log(b2);//false
console.log(typeof b2)//string
let num4=Number(b2);
console.log(num4);//NAN
console.log(typeof num4);//NUM

let b2=false
console.log(b2);//FALSE
console.log(typeof b2)//BOOLEAN
let num4=Number(b2);
console.log(num4);//0
console.log(typeof num4);//NUMBER


validate a bill statement and the anount should be less than or equal to 10000
your total amount is 5000

let bill="your total amount is 5000"

let fetchdata=bill.split(" ")[4]
console.log(fetchdata);
console.log(typeof fetchdata);

let amount=Number(fetchdata)
if(amount<=10000)
{
    console.log("valid");
}
else{
    console.log("amount Invalid");
}