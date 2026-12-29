
/* ==========================================
   UNIVERSAL MOCK TEST ENGINE
   Version 1.0
========================================== */

export function startQuiz(config) {

    const form = document.getElementById("quiz");
    const result = document.getElementById("res");
    const timerElement = document.getElementById("timer");
    const submitButton = document.getElementById("submitBtn");

    if (!form || !result || !submitButton) {
        console.error("Required quiz elements are missing.");
        return;
    }

    const questions = config.answers;
    const total = Object.keys(questions).length;

    let submitted = false;
    let remaining = (config.duration || 10) * 60;
    let timerInterval = null;

    // TIMER
    function updateTimer() {

        if (!timerElement) return;

        const minutes = Math.floor(remaining / 60);
        const seconds = remaining % 60;

        timerElement.textContent =
            `${String(minutes).padStart(2, "0")}:` +
            `${String(seconds).padStart(2, "0")}`;
    }

    function startTimer() {

        if (!timerElement) return;

        updateTimer();

        timerInterval = setInterval(() => {

            remaining--;

            updateTimer();

            if (remaining <= 0) {
                submitQuiz(true);
            }

        }, 1000);
    }

    // SUBMIT QUIZ
    function submitQuiz(autoSubmit = false) {

        if (submitted) return;

        submitted = true;

        clearInterval(timerInterval);

        let score = 0;
        let attempted = 0;
        let correct = 0;
        let incorrect = 0;
        let unanswered = 0;

        const negativeMarking = config.negativeMarking || 0;

        for (const [question, answer] of Object.entries(questions)) {

            const selected = form.querySelector(
                `input[name="${question}"]:checked`
            );

            const options = form.querySelectorAll(
                `input[name="${question}"]`
            );

            options.forEach(option => {
                option.disabled = true;
            });

            if (!selected) {

                unanswered++;

            } else {

                attempted++;

                if (selected.value === answer) {

                    correct++;
                    score++;

                } else {

                    incorrect++;
                    score -= negativeMarking;

                }
            }
        }

        const percentage = total
            ? Math.round((correct / total) * 100)
            : 0;

        const finalScore = Math.max(0, score);

        // RESULTS
        result.style.display = "block";

        result.innerHTML = `
            <h2>${autoSubmit ? "Time's Up!" : "Test Submitted!"}</h2>

            <div class="result-grid">

                <div class="result-card">
                    <span>Final Score</span>
                    <strong>${finalScore}/${total}</strong>
                </div>

                <div class="result-card">
                    <span>Percentage</span>
                    <strong>${percentage}%</strong>
                </div>

                <div class="result-card">
                    <span>Correct</span>
                    <strong>${correct}</strong>
                </div>

                <div class="result-card">
                    <span>Incorrect</span>
                    <strong>${incorrect}</strong>
                </div>

                <div class="result-card">
                    <span>Unanswered</span>
                    <strong>${unanswered}</strong>
                </div>

                <div class="result-card">
                    <span>Attempted</span>
                    <strong>${attempted}/${total}</strong>
                </div>

            </div>

            <p class="result-message">
                ${percentage >= 80
                    ? "Excellent work!"
                    : percentage >= 50
                    ? "Good effort! Keep practising."
                    : "Keep learning and try again!"}
            </p>
        `;

        submitButton.disabled = true;
        submitButton.textContent = "Submitted";

        // Prevent further changes
        form.querySelectorAll("input").forEach(input => {
            input.disabled = true;
        });

        result.scrollIntoView({ behavior: "smooth" });
    }

    // SUBMIT BUTTON
    submitButton.addEventListener("click", () => {

        if (submitted) return;

        const confirmed = confirm(
            "Are you sure you want to submit your test?"
        );

        if (confirmed) {
            submitQuiz(false);
        }

    });

    // INITIALISE
    startTimer();

    return {
        submit: submitQuiz
    };
}
