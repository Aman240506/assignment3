
const states = [
    "Andhra Pradesh",
    "Bihar",
    "Odisha",
    "Uttar Pradesh",
    "Maharashtra",
    "Karnataka",
    "Assam",
    "Tamil Nadu",
    "Rajasthan",
    "Goa"
];

const result = states.filter(state => {
    const firstLetter = state[0].toLowerCase();
    return !"aeiou".includes(firstLetter);
});

console.log(result);