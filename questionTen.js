function summarizeStudent(students) {
  let result = [];

  for (let i = 0; i < students.length; i++) {
    let name = students[i].name;
    let score = students[i].score;

    let grade;

    if (score >= 70) {
      grade = "A";
    } else if (score >= 60) {
      grade = "B";
    } else if (score >= 50) {
      grade = "C";
    } else if (score >= 40) {
      grade = "D";
    } else {
      grade = "F";
    }

    result.push(name + " scored " + score + " — Grade: " + grade);
  }

  return result;
}
console.log(
  summarizeStudent([
    { name: "Amara", score: 88 },
    { name: "John", score: 62 },
    { name: "Musa", score: 45 }
  ])
);