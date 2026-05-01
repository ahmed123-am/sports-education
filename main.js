// عدد الأسئلة
let totalQuestions = 4;

// السكور
let score = 0;

// الإجابات الصحيحة
const correctAnswers = {
  1: 'a', // وضع الجسم
  2: 'a', // الرجل
  3: 'a', // التنفس
  4: 'a'  // سباحة الظهر
};

// لتتبع الإجابات
let answeredQuestions = {};

// الدالة الرئيسية
function checkAnswer(questionNumber, selectedAnswer) {

  // منع التكرار
  if (answeredQuestions[questionNumber]) return;

  let resultElement = document.getElementById("q" + questionNumber);

  // تحقق من الإجابة
  if (selectedAnswer === correctAnswers[questionNumber]) {
    resultElement.innerHTML = "✔ إجابة صحيحة";
    resultElement.style.color = "green";
    score++;
  } else {
    resultElement.innerHTML = "❌ إجابة خاطئة";
    resultElement.style.color = "red";
  }

  // تسجيل إن السؤال اتجاوب
  answeredQuestions[questionNumber] = true;

  // لما يخلص كل الأسئلة
  if (Object.keys(answeredQuestions).length === totalQuestions) {
    showFinalResult();
  }
}

// عرض النتيجة النهائية
function showFinalResult() {
  let finalResult = document.getElementById("finalResult");

  finalResult.innerHTML = "درجتك: " + score + " من " + totalQuestions;

  if (score === totalQuestions) {
    finalResult.style.color = "green";
    finalResult.innerHTML += " 👏 ممتاز!";
  } else if (score >= 2) {
    finalResult.style.color = "orange";
    finalResult.innerHTML += " 👍 جيد";
  } else {
    finalResult.style.color = "red";
    finalResult.innerHTML += " ❌ حاول مرة أخرى";
  }
}

// زر إعادة الاختبار (اختياري)
function resetQuiz() {
  score = 0;
  answeredQuestions = {};

  for (let i = 1; i <= totalQuestions; i++) {
    let q = document.getElementById("q" + i);
    if (q) q.innerHTML = "";
  }

  document.getElementById("finalResult").innerHTML = "";
}

// عنصر الزرار
const toggleBtn = document.getElementById("toggleMode");

// تحميل الوضع المحفوظ أول ما الصفحة تفتح
window.onload = function () {
  const savedMode = localStorage.getItem("mode");

  if (savedMode === "dark") {
    document.body.classList.add("dark");
    toggleBtn.innerText = "☀️";
  } else {
    toggleBtn.innerText = "🌙";
  }
};

// عند الضغط على الزرار
toggleBtn.onclick = function () {

  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("mode", "dark");
    toggleBtn.innerText = "☀️";
  } else {
    localStorage.setItem("mode", "light");
    toggleBtn.innerText = "🌙";
  }
};