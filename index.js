'use strict'
console.log(this)

function countWords(words){
    let counter = new Map()
    for (let word of words) {
        if (counter.has(word)) {
            counter.set(word, counter.get(word) + 1)
        } else {
            counter.set(word, 1)
        }
    }
    return counter
}

console.log(countWords(['a', 'b', 'a']));