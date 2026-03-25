const questions = [
    { text: "ด่วน!! นักเรียนคนนี้ทำสิ่งที่ไม่มีใครคาดคิด 😱", answer: true, explain: "คำว่า \"ด่วน!!\" และ \"ไม่มีใครคาดคิด\" เป็นลักษณะของ clickbait" },
    { text: "กระทรวงสาธารณสุขแนะ 5 วิธีล้างมือให้สะอาด", answer: false, explain: "เป็นการให้ข้อมูลที่เป็นประโยชน์ ไม่มีการปิดบังเนื้อหา" },
    { text: "ช็อกทั้งวงการ! ดาราดังซุ่มแต่งงานเงียบ (อ่านต่อ...)", answer: true, explain: "ใช้คำกระตุ้นอารมณ์และให้กดอ่านต่อเพื่อดูความจริง" },
    { text: "พยากรณ์อากาศ: พรุ่งนี้จะมีฝนตกหนักในบางพื้นที่", answer: false, explain: "แจ้งข้อเท็จจริงเพื่อเตือนภัย ไม่ใช่การล่อให้คลิก" },
    { text: "คุณจะไม่เชื่อแน่! แค่กินสิ่งนี้พุงยุบทันทีใน 1 คืน", answer: true, explain: "อวดอ้างสรรพคุณเกินจริงเพื่อสร้างความสนใจ" }
];

let current = 0;
let score = 0;
let userAnswers = []; // เก็บประวัติการตอบ

function playSound(type) {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    if (type === 'correct') {
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(523.25, audioCtx.currentTime); 
        oscillator.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.1); 
    } else {
        oscillator.type = 'sawtooth';
        oscillator.frequency.setValueAtTime(220, audioCtx.currentTime); 
        oscillator.frequency.exponentialRampToValueAtTime(110, audioCtx.currentTime + 0.2); 
    }
    gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
    oscillator.start();
    oscillator.stop(audioCtx.currentTime + 0.3);
}

function startGame() {
    current = 0; score = 0; userAnswers = []; 
    document.getElementById("start-screen").classList.add("hidden");
    document.getElementById("result-screen").classList.add("hidden");
    document.getElementById("quiz-screen").classList.remove("hidden");
    showQuestion();
}

function showQuestion() {
    const q = questions[current];
    document.getElementById("current-idx").innerText = current + 1;
    document.getElementById("question-text").innerText = q.text;
    document.getElementById("choices-area").classList.remove("hidden");
    document.getElementById("feedback-area").classList.add("hidden");
    const progress = ((current + 1) / questions.length) * 100;
    document.getElementById("progress-fill").style.width = progress + "%";
}

function answer(choice) {
    const q = questions[current];
    document.getElementById("choices-area").classList.add("hidden");
    document.getElementById("feedback-area").classList.remove("hidden");
    const pill = document.getElementById("status-pill");

    const isCorrect = (choice === q.answer);
    userAnswers.push({ text: q.text, correct: isCorrect }); // บันทึกประวัติ

    if (isCorrect) {
        score++;
        pill.innerText = "✔ ถูกต้อง!";
        pill.style.background = "#7dc97f";
        playSound('correct');
    } else {
        pill.innerText = "❌ ผิดไปนิดนะ";
        pill.style.background = "#f28d8d";
        playSound('wrong');
    }
    document.getElementById("explain-text").innerText = q.explain;
}

function nextQuestion() {
    current++;
    if (current < questions.length) showQuestion();
    else endGame();
}

function endGame() {
    document.getElementById("quiz-screen").classList.add("hidden");
    document.getElementById("result-screen").classList.remove("hidden");
    document.getElementById("total-score").innerText = score;
    renderSummary(); // เรียกฟังก์ชันสร้างสรุป
}

// ฟังก์ชันใหม่สำหรับสร้างลิสต์สรุปถูก/ผิด
function renderSummary() {
    const summaryArea = document.getElementById("answer-summary");
    summaryArea.innerHTML = ""; // ล้างข้อมูลเก่า
    
    userAnswers.forEach((ans, index) => {
        const item = document.createElement("div");
        item.className = `summary-item ${ans.correct ? 'correct' : 'wrong'}`;
        item.innerHTML = `
            <span>${ans.correct ? '✅' : '❌'}</span>
            <div>
                <strong>ข้อที่ ${index + 1}:</strong> ${ans.text}
            </div>
        `;
        summaryArea.appendChild(item);
    });
}

function restartGame() { startGame(); }

function createFallingElements() {
    const container = document.createElement('div');
    container.id = 'falling-container';
    document.body.appendChild(container);
    setInterval(() => {
        const qMark = document.createElement('div');
        qMark.className = 'question-mark';
        qMark.innerText = '?';
        qMark.style.left = Math.random() * 100 + 'vw';
        const duration = Math.random() * 5 + 5;
        qMark.style.animationDuration = duration + 's';
        container.appendChild(qMark);
        setTimeout(() => qMark.remove(), duration * 1000);
    }, 700);
}

window.onload = createFallingElements;