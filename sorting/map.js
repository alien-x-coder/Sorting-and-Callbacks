

let map = new Map()


map.set("a", 40)
map.set("b", 10)
map.set("c", 24)
map.set("d", 60)
map.set("e", 1)


// console.log(map)

// for(let t of map){
//     console.log(t)
// }

// console.log(map.entries())
console.log([...map])

console.log(new Map([...map]))