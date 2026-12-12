if (currentUser) {
  document.body.dataset.user = currentUser;   // lets CSS theme each parent if you want
  showQuestion(questions[currentUser]);
  setupCoupon();
}

function showQuestion(userQuestions) {
  const q = userQuestions.find(q => q.id === dayNumber);
  if (!q) {
    console.log("No question for day", dayNumber);
    return;
  }
  document.getElementById("question").textContent = q.question;

  for (let i = 0; i < 4; i++) {
    const btn = document.getElementById("option-" + i);
    btn.textContent = q.options[i];
    btn.addEventListener("click", () =>
      i === q.answer ? correctAnswer() : incorrectAnswer(q.options[q.answer])
    );
  }
}

function setupCoupon() {
  const coupon = document.getElementById("coupon-img");
  coupon.src = couponPath(dayNumber);

  coupon.addEventListener("animationend", (e) => {
    if (e.animationName === "couponRise") coupon.classList.add("ready");
  });

  coupon.addEventListener("click", () => {
    window.location.href = "coupon-book.html";
  });
}

function flipCard() {
  document.querySelectorAll(".options .button").forEach(b => b.disabled = true);
  document.getElementById("card-inner").classList.add("flipped");
  localStorage.setItem(claimedKey(), dayNumber);
}

function correctAnswer() {
  document.getElementById("result").textContent = "Correct answer!";
  document.getElementById("incorrect").style.display = "none";
  flipCard();
}

function incorrectAnswer(answer) {
  document.getElementById("result").textContent = `Incorrect, the correct answer is "${answer}"`;
  document.getElementById("incorrect").style.display = "block";
  flipCard();
}