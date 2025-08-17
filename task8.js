function arrBetween(begin, end, arr){
    let answer = [];
    for(let i = 0; i < arr.length; i++){
        if(arr[i] >= begin && arr[i] <= end){
            answer.push(arr[i]);
        }
    }
    return answer;
}

alert(arrBetween(3, 8, [1, 5, 95, 0, 4, 7]));