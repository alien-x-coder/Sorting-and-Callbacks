
let arr = [10,2,3,4,20,1]


arr.sort(customSort)


// function sort(customSort){


//     customSort(x,y)

// }

// function customSort(a,b){
//    return a-b
// }

function customSort(a,b){
    if(a>b){
        return 1000
    }
    else {
        return -1
    }
}

console.log(arr)


// sort => +ve 

// sort => -ve 

// sort => zero