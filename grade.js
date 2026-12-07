const mathematics = Number(prompt ("Enter Mathematics marks:"));
const english = Number(prompt ("Enter English marks:"));
const computer = Number(prompt ("Enter Computer marks:"));
const malayalam = Number(prompt ("Enter Malayalam marks:"));
const science = Number(prompt ("Enter Science marks:"));

const total = mathematics+
                english+
                computer+
                malayalam+
                science;


const average = total/5;

let grade;
if (average >= 90) {
        grade = "A";
    } else if (average >= 80) {
        grade = "B";
    } else if (average >= 70) {
        grade = "C";
    } else if (average >= 60) {
        grade = "D";
    } else {
        grade = "F";
    }

    alert("Mathematics :"  +mathematics+
        "\nEnglish :" +english+
        "\n Computer :" +computer+
        "\n Malayalam :" +malayalam+
        "\n Science :" +science+
        "\nTotal :" +total+ "/500"+
        "\nAverage :" +average.toFixed(2)+
        "\nGrade :" +grade
    );