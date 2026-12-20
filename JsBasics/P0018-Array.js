let arr=[];
console.log(arr);//[]
console.log(typeof arr);//object

let stid=[101,102,103,104,105];
console.log(stid);//[101,102,103,104,105]
console.log(typeof stid);//oject

//length of an array
let stid =[101,102,103,104,105];
console.log("the length of an array is:" +stid.length);//[101,102,103,104,105]


let stid =[101,102,103,104,105];

console.log(stid[0]);//101
console.log(stid[6]);//undefined
console.log(stid[-2]);//undefined

let locationarray=['London', 'india', 'us'];
console.log("length of location"+locationarray.length)//3
console.log(typeof locationarray);//object


let loc=['London', 'india', 'us'];
console.log(loc[1]);//india
console.log(typeof loc);//object

let employeedata=['Sarah','M','19.2','PUNE',22];
console.log("length of an array " +employeedata.length)//4
console.log(employeedata[2]);
console.log(typeof employeedata);//object
console.log(typeof employeedata[4]);

//
let listname=new Array(201, 202, 203, 204);
console.log(listname[1]);
console.log(typeof listname);


let ds=new Array('301', 'keerthi', '203', 'true');
console.log(ds[1]);
console.log(typeof ds[0]);
console.log(typeof ds[1]);
console.log(typeof ds[3]);

//constructor

let store=new Array(8);
console.log(store);//[empty 8 items]
console.log(store.length);//8
console.log(typeof store);//object

//array.of()
let sid=Array.of(401,402,403);
console.log(sid);//[401,402,403]
console.log(sid.length);//3
console.log(typeof sid);//object
console.log(sid[1]);//402


//

let id=[10,20,30,40,50];
for(let i=0; i<id.length; i++)
{
    console.log(id[i]);
}
//
let id=[10,20,30,40,50];
for(let x of id){
    console.log(x);

}
//for in

let id=[10,20,30,40,50];
for(let x in id){
    console.log(x);

}

for(let x in id)
{
    console.log(id[x]);
}
