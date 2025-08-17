function getOddValue(arr){
    let result = [];
    for (let i = 0; i < arr.length; i++) {
         if (arr[i] % 2 === 0){ 
            result.push(arr[i]);
         }
    }
    return result; 
}

alert(getOddValue([1, 2, 3, 6])); 
