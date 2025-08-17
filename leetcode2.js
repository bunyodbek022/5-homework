function mostCommonWord(paragraph, banned) {
    let words = paragraph
        .toLowerCase()
        .replace(/[^a-z\s]/g, '') 
        .split(/\s+/); 

    let bannedSet = new Set(banned);
    let counts = {};

    for (let word of words) {
        if (!bannedSet.has(word) && word !== "") {
            counts[word] = (counts[word] || 0) + 1;
        }
    }

    let maxWord = '';
    let maxCount = 0;
    for (let word in counts) {
        if (counts[word] > maxCount) {
            maxCount = counts[word];
            maxWord = word;
        }
    }

    return maxWord;
}

console.log(mostCommonWord("Bob hit a ball, the hit BALL flew far after it was hit.", ["hit"]));

