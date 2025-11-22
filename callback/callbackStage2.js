
function hello(n, def){
    console.log("n", n) // 10
    console.log("def", def) //()=>{console.log("Pankaj")}

    def()
}



// let x = 10 

let y = ()=>{console.log("Pankaj")}

// hello(10,()=>{console.log("Pankaj")})

hello(10, function(){console.log("Pnakj")})



// [10,20,30,40]


// ()=>{
//     console.log("hello")
// }

// ()