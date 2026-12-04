const quizQuestions = [
    {
        question: "What is the full form of HTML?",
        answer: "hypertext markup language"
    },
    {
        question: "Which language is used for web styling?",
        answer: "css"
    },
    {
        question: "What does CSS stand for?",
        answer: "cascading style sheets"
    },
    {
        question: "Which language is used to make websites interactive?",
        answer: "javascript"
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        answer: "//"
    }
];

function runQuiz() {
    let score = 0;

    for (let i = 0; i < quizQuestions.length; i++) {

        let userAnswer = prompt(quizQuestions[i].question);

        if (userAnswer === null) {
            alert("Quiz cancelled.");
            return;
        }

        userAnswer = userAnswer.toLowerCase().trim();

        if (userAnswer === quizQuestions[i].answer) {
            alert("Correct Answer!");
            score++;
        } else {
            alert("Wrong Answer! Correct answer is: " + quizQuestions[i].answer);
        }
    }

    alert("Quiz Completed! Your final score is " + score + " out of " + quizQuestions.length);
}

runQuiz();  