//object
//it is real time entity for ex chair,table 
//literals
let emp={
    id:101,
    "name":"javascript",
    "address":"pune"
}
console.log(emp);
console.table(emp);                       // table //
console.log(Object.keys(emp));            //defined keys 
console.log(Object.values(emp));           //values

// constructor fun//
let emp1={
    id:101,
    "name":"javascript",
    e_add:{
        e_area:"snager",
        e_city:"pune"
    }
}
console.log(emp1);
console.table(emp1);
console.log(Object.keys(emp1));
console.log(Object.values(emp1));


//array// collection of heterogenies type of data 
// we can the store the same memory roctions 

let arr1=[13,'hii','js','true',320.55]
let arr=['python','hello','ds']
console.log(arr1);
console.log(arr1[3]);

let a=arr1.push(456)
console.log(arr1);

arr1.pop()
console.log(arr1);

arr1.reverse()
console.log(arr1);

arr1.unshift(false)
console.log(arr1);

arr1.shift()
console.log(arr1);

arr3=arr1.concat(arr)
console.log(arr3)


//math//

let cd=Math.sqrt(8)
console.log(cd);

let ef=Math.round(4.5)
console.log(ef);

let gh=Math.random()
console.log(gh)

let f=Math.ceil(4.563)
console.log(f);

let x=Math.pow(4,3)
console.log(x);

let y=Math.floor(5.66)
console.log(y);


//date//

let m=new Date()
console.log(m);

let n=m.getMonth()
console.log(n);

let w=m.getFullYear()
console.log(w);

let i=m.getTimezoneOffset()
console.log(i);

let o=m.getDay()
console.log(o);

let p=m.getHours()
console.log(p);

let r=m.getSeconds()
console.log(r);
