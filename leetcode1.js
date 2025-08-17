function findSame(arr1, arr2){
    let obj = {}
for (let i=0; i<arr1.length; i++){
    for(let j=0; j<arr2.length; j++){
        if(arr1[i]===arr2[j]){
            obj[arr1[i]] = i + j;

        }
    }
}
return obj;
}

function wordMinIndex(obj){
   let result = []
 let minValue = Math.min(...Object.values(obj));
 for(let key in obj){
    if(obj[key]==minValue){
        result.push(key)
    }
 }
 console.log(result)
}

list1 = ["happy","sad","good"]
list2 = ["sad","happy","good"]
obj = findSame(list1, list2)
wordMinIndex(obj)