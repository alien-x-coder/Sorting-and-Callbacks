
function hello(def){
   
    console.log("def",def) // ()=>{console.log("y is getting called"); sum(10,20)}
    // ()=>{sum(10,20)}

    def()

}

let sum = (a,b)=>{console.log(a+b)}

// hello(sum)

// let y = ()=>{
//     console.log("y is getting called")
//     sum(10,20)
// }

// y()

// hello(()=>{sum(10,20)})

hello(function(){sum(10,20)})
