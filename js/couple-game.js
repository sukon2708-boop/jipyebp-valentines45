const questions = [
  {
    q: "คำพูดสั้นๆ ที่เราใช้พูดกับเธออยู่บ่อยๆ คืออะไร?",
    c: ["น่ารักมากกอไก่ล้านตัววว", "คิดถึงที่รักจัง", "ถูกทุกข้อ"],
    correct: 2,
  },
  {
    q: "สิ่งเล็กๆ น้อยๆ ที่เราทำแล้วทำให้ยิ้มได้ทุกครั้งคืออะไร?",
    c: ["กอด", "หอมแก้ม", "จุ๊บ"],
    correct: 0,
  },
  {
    q: "เวลาที่คิดถึงกันมากที่สุดคือเวลาไหน",
    c: ["ก่อนนอน", "ตอนเหนื่อย", "ทุกเวลา"],
    correct: 2,
  },
  {
    q: "วันวาเลนไทน์อยากบอกอะไร",
    c: ["ขอบคุณ", "รักนะ", "อยู่ด้วยกันนานๆ"],
    correct: 0,
  },
  {
    q: "ถ้ามีวันว่าง 1 วัน อยากทำอะไรด้วยกันมากที่สุด",
    c: ["ช้อปปิ้ง", "ไปเที่ยวด้วยกัน", "อยู่บ้านนอนกอดกัน"],
    correct: 2,
  }
];


let index = 0;
let score = 0;

const questionText = document.getElementById("questionText");
const choicesBox = document.getElementById("choices");
const answerHint = document.getElementById("answerHint");
const gameCard = document.getElementById("gameCard");

function renderQuestion() {
  const q = questions[index];
  questionText.textContent = `${index + 1}. ${q.q}`;
  answerHint.textContent = "";
  choicesBox.innerHTML = "";

  q.c.forEach((choice, i) => {
    const btn = document.createElement("button");
    btn.className = "btn";
    btn.textContent = choice;
    btn.onclick = () => selectAnswer(i);
    choicesBox.appendChild(btn);
  });
}

function selectAnswer(selected) {
  const q = questions[index];

  if (selected === q.correct) {
    score++;
    answerHint.textContent = " ตอบได้ตรงใจ";
  } else {
    answerHint.textContent = " ไม่เป็นไรนะ";
  }

  answerHint.textContent += " — " + q.explain;

  index++;

  setTimeout(() => {
    if (index < questions.length) {
      renderQuestion();
    } else {
      showResult();
    }
  }, 1200);
}

function showResult() {
  gameCard.innerHTML = `
    <h2>เล่นจบแล้ว </h2>
    <p class="subtle">คุณได้</p>
    <h6>${score} / ${questions.length} คะแนน</h6>
    <p class="subtle">${resultMessage()}</p>
  `;
}

function resultMessage() {
  if (score === 5) return "เข้ากันได้ดีมาก เหมือนเกิดมาเพื่อกันเลย ";
  if (score >= 3) return "หวานกำลังดี น่ารักมาก ";
  return "ความรักไม่ได้วัดที่คะแนน แต่หัวใจ ";
}

renderQuestion();
