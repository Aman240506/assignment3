// Count vowels and consonants

let str = "JavaScript is very interesting";

let vowels = 0;
let consonants = 0;

for (let ch of str.toLowerCase()) {
    if (/[a-z]/.test(ch)) {
        if ("aeiou".includes(ch)) {
            vowels++;
        } else {
            consonants++;
        }
    }
}

console.log("Vowels:", vowels);
console.log("Consonants:", consonants);