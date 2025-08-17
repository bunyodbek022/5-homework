function arrayValuesTypes(arr){
let type = []
for (let value of arr){
    type.push(typeof value)
}
return type;
}
alert(arrayValuesTypes([1, 2, "salom"]) )