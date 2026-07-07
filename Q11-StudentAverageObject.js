
const students = [
    {
        student1: {
            subject1: 44,
            subject2: 56,
            subject3: 87,
            subject4: 97,
            subject5: 37
        }
    },
    {
        student2: {
            subject1: 44,
            subject2: 56,
            subject3: 87,
            subject4: 97,
            subject5: 37
        }
    },
    {
        student3: {
            subject1: 44,
            subject2: 56,
            subject3: 87,
            subject4: 97,
            subject5: 37
        }
    }
];

const result = students.map(student => {
    const key = Object.keys(student)[0];
    const marks = Object.values(student[key]);

    const average = marks.reduce((sum, mark) => sum + mark, 0) / marks.length;

    return {
        [key]: {
            average: average
        }
    };
});

console.log(result);