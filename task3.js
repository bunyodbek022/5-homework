function incrementItems(arr){
    let result = [];
    for (let i = 0; i < arr.length; i++){
        result.push(arr[i]+1);
    }
    return result;
}
alert(incrementItems([0, 1, 2, 3]))