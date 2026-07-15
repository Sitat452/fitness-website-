const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", () => {

    document.getElementById("foods").scrollIntoView({
        behavior: "smooth"
    });

});
// BMI Calculator

const calculateBtn = document.getElementById("calculateBtn");

calculateBtn.addEventListener("click", () => {

    const height = parseFloat(document.getElementById("height").value);
    const weight = parseFloat(document.getElementById("weight").value);
    const result = document.getElementById("result");

    // Validate input
    if (!height || !weight || height <= 0 || weight <= 0) {
        result.innerHTML = "Please enter valid height and weight.";
        return;
    }

    // Convert height from cm to metres
    const heightInMetres = height / 100;

    // Calculate BMI
    const bmi = weight / (heightInMetres * heightInMetres);

    let category = "";

    if (bmi < 18.5) {
        category = "Underweight";
    } else if (bmi < 25) {
        category = "Normal Weight";
    } else if (bmi < 30) {
        category = "Overweight";
    } else {
        category = "Obese";
    }

    result.innerHTML = `
        Your BMI is <strong>${bmi.toFixed(1)}</strong><br>
        Category: <strong>${category}</strong>
    `;

});
// Health Quiz

const submitQuiz = document.getElementById("submitQuiz");

submitQuiz.addEventListener("click", () => {

    let score = 0;

    const answers = {
        q1: "b",
        q2: "a",
        q3: "a",
        q4: "a",
        q5: "a"
    };

    for (let question in answers) {

        const selected = document.querySelector(`input[name="${question}"]:checked`);

        if (selected && selected.value === answers[question]) {
            score++;
        }

    }

    const result = document.getElementById("quizResult");

    let message = "";

    if (score === 5) {

        message = "🌟 Excellent! You scored 5/5.";

    } else if (score >= 3) {

        message = `👍 Good job! You scored ${score}/5.`;

    } else {

        message = `💡 You scored ${score}/5. Keep learning about healthy living!`;

    }

    result.innerHTML = message;

});