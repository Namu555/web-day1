// for loop
//for (int,condition,ince/decre)
//statement 


//print 1 to 10 number

for (let i=1; i<=11; i++){
    console.log(i)
}

// // Even number code //
 for(let i=1; i<50; i++){
if( i%2  === 0){
     console.log(i)
    }
}

// //odd number//

for(let i=1; i<50; i++){
     if( i%2  !== 0){
       console.log(i)
      }
}

// //prime number//

let num = 8;
let count = 0;
for (let i = 1; i <= num; i++) {
   if (num % i == 0) {
        count++;
   }
 }
 if (count == 2) {
  console.log("Prime Number");
} else {
       console.log("Not Prime Number");
}

// //fact//
let num = 5;
let fact=1;
for (let i = 1; i <= num; i++) {
    fact = fact * i;
}
console.log(fact);