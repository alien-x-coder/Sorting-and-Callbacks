const peopleArr = [
  { name: "Rohan", age: 25, city: "Mumbai", pinCodes: [400001, 400050] },
  { name: "Aarav", age: 22, city: "Delhi", pinCodes: [110001, 110007, 110008] },
  { name: "Kabir", age: 25, city: "Pune", pinCodes: [411001, 411002] },
  { name: "Neha", age: 22, city: "Chennai", pinCodes: [600001, 600020] },
  { name: "Zara", age: 25, city: "Bengaluru", pinCodes: [560001, 560010, 560020] },
  { name: "Isha", age: 22, city: "Kolkata", pinCodes: [700001, 700002] }
];
// Sort the array with the following rules:
// 	1.	Primary:
// Sort by age in ascending order.
// 	2.	Secondary (when age is same):
// Compute the average of pinCodes for each person and sort by this average in ascending order.
// 	3.	Tertiary (when age and average pin both same):
// Sort by name in descending alphabetical order.

peopleArr.sort(customLogic)


function customLogic(obj1, obj2){
   if(obj1.age> obj2.age){
      return 1
   }
   else if(obj1.age < obj2.age){
    return -1
   }
   else if(obj1.age == obj2.age){
      if(avgOfPinCode(obj1.pinCodes) > avgOfPinCode(obj2.pinCodes)){
        return 1
      }
      else if(avgOfPinCode(obj1.pinCodes) < avgOfPinCode(obj2.pinCodes)){
        return -1
      }
      else{
        return obj2.name.localeCompare(obj1.name)
      }
   }
} 
console.log(peopleArr)

function avgOfPinCode(arr){
    let sum = 0
    for(let t of arr){
       sum = sum +t
    }
    return (sum / arr.length)
}