//function //

 //syntax//
 //function fun_name(){
 //statement }

 //defaut and parameterized //

 function hello(){
console.log("hello function");
}
 hello()


 //parameterized//
 //name fun//

 function add(a,b){     //a,b parameter 
 console.log(a+b);
 }
 add(5,5)


 //ananomous //

function(q,p){
    console.log(q-p)
}
(8,9)


//arrow fun//

let div=((m,n)=>{
   console.log(m/n);
})
div(10,2);

((a,b)=>{
   console.log(a+b);
})
(6,7);


//nested fun//

function grandparent(){
    console.log("i am gp");

    function parent(){
        console.log("i am parent");

        function child(){
            console.log("i am child");
        }
        return child();
    } 
    parent()


}
grandparent()


