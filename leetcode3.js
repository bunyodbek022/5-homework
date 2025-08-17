function sortByHeight(names, heights) {
    let arr = [];
    for (let i = 0; i < names.length; i++) {
        arr.push([names[i], heights[i]]);
    }
    arr.sort((a, b) => b[1] - a[1]);
    return arr.map(item => item[0]);
}

let names = ["Mary", "John", "Emma"];
let heights = [180, 165, 170];
console.log(sortByHeight(names, heights));

