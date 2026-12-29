
/**
 * UNIVERSAL MOCK TEST ENGINE
 * Import this file into every mock test.
 */

export function gradeQuiz(answers, formId = "quiz", resultId = "res") {

    const form = document.getElementById(formId);
    const result = document.getElementById(resultId);

    if (!form || !result) {
        console.error("Quiz form or result element not found.");
        return;
    }

    let score = 0;
    let attempted = 0;

    const total = Object.keys(answers).length;

    for (const [question, correctAnswer] of Object.entries(answers)) {

        const selected = form.querySelector(
            `input[name="${question}"]:checked`
        );

        if (selected) {
            attempted++;

            if (selected.value === correctAnswer) {
                score++;
            }
        }
    }

    const percentage = total
        ? Math.round((score / total) * 100)
        : 0;

    result.style.display = "block";
    result.style.background = "#e0e7ff";
    result.style.color = "#3730a3";

    result.textContent =
        `Score: ${score}/${total} | ` +
        `Percentage: ${percentage}% | ` +
        `Attempted: ${attempted}/${total}`;
}
