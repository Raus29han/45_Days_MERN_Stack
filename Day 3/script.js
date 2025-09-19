

function calculateGrade() {
    const paragraph = document.getElementById('message');
    const gradeInput = document.getElementById('gradeInput');
    const grade = parseFloat(gradeInput.value);
    let letterGrade;

    if (isNaN(grade) || grade < 0 || grade > 100) {
        // alert('Please enter a valid grade between 0 and 100.');
        paragraph.innerHTML = "⚠️ Please enter a valid grade between 0 and 100.";
        paragraph.style.color = "orange";
        return;
    }

    if (grade >= 90) {
        letterGrade = 'A';
        paragraph.style.color = "green";
    } else if (grade >= 80) {
        letterGrade = 'B';
        paragraph.style.color = "lightgreen";
    } else if (grade >= 70) {
        letterGrade = 'C';
        paragraph.style.color = "goldenrod";
    } else if (grade >= 60) {
        letterGrade = 'D';
        paragraph.style.color = "orangered";
    } else {
        letterGrade = 'F';
        paragraph.style.color = "Red";
    }

    paragraph.innerHTML = `Your letter grade is: <strong>${letterGrade}</strong>`;
}