function evenOddIndexSums(arr) {
    let obj = { oddIndexSum: 0, evenIndexSum: 0 };
    for (let i = 0; i < arr.length; i++) {
        if (i % 2 === 0) {
            obj.evenIndexSum += arr[i]; 
        } else {
            obj.oddIndexSum += arr[i];  
        }
    }
    return obj;
}

console.log(evenOddIndexSums([1, 2, 3, 4, 5, 6]));

