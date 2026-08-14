// ==========================================
// PHISHGUARD JAVASCRIPT
// ==========================================

// Store the user's answers
let yesAnswers = 0;
let totalAnswers = 0;

// ==========================================
// QUESTION BUTTON
// ==========================================

function answerQuestion(answer) {
  // Find the question where the user clicked
  let button = event.target;

  // Find the question container
  let question = button.closest(".question");

  // Remove previous selection
  let buttons = question.querySelectorAll("button");

  buttons.forEach(function (btn) {
    btn.classList.remove("selected");
  });

  // Highlight selected answer
  button.classList.add("selected");

  // Save answer inside the question
  question.dataset.answer = answer;
}

// ==========================================
// CHECK RISK
// ==========================================

function checkRisk() {
  let questions = document.querySelectorAll(".question");

  yesAnswers = 0;
  totalAnswers = 0;

  // Check every question
  questions.forEach(function (question) {
    let answer = question.dataset.answer;

    if (answer) {
      totalAnswers++;

      if (answer === "yes") {
        yesAnswers++;
      }
    }
  });

  let result = document.getElementById("result");

  // User hasn't answered everything
  if (totalAnswers < questions.length) {
    result.innerHTML = "⚠️ Please answer all questions first.";

    return;
  }

  // HIGH RISK
  if (yesAnswers >= 2) {
    result.innerHTML =
      "🚨 HIGH RISK — This message has multiple scam warning signs. Do not click links or share personal information.";
  }

  // MEDIUM RISK
  else if (yesAnswers === 1) {
    result.innerHTML =
      "⚠️ MEDIUM RISK — Be careful. Verify the sender and information before taking action.";
  }

  // LOW RISK
  else {
    result.innerHTML =
      "🟢 LOW RISK — No major warning signs were detected, but always verify unexpected messages.";
  }
}
