
function countWords(paragraph) {
    return paragraph.trim().split(/\s+/).length;
}

let text = "JavaScript is a powerful programming language.";

console.log(countWords(text));