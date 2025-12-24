const quotes = [
    "The quick brown fox jumps over the lazy dog.",
    "Practice typing every day to improve your speed and accuracy.",
    "Learn to type without looking at the keyboard.",
    "Typing speed tests are fun and help you improve each day.",
    "Proper hand placement helps you type faster and more efficiently."
];

const quoteDisplay = document.getElementById('quote');
const input = document.getElementById('input');
const startBtn = document.getElementById('start-btn');
const timeDisplay = document.getElementById('time');
const wordsDisplay = document.getElementById('words');
const resultDisplay = document.getElementById('result');

let timeLeft = 60;
let timer = null;
let started = false;

function getRandomQuote() {
    return quotes[Math.floor(Math.random() * quotes.length)];
}

function startTest() {
    input.value = "";
    resultDisplay.textContent = "";
    wordsDisplay.textContent = 0;
    timeLeft = 60;
    timeDisplay.textContent = timeLeft;
    started = true;

    quoteDisplay.textContent = getRandomQuote();
    input.disabled = false;
    input.focus();

    clearInterval(timer);
    timer = setInterval(updateTimer, 1000);
}

function updateTimer() {
    if (timeLeft > 0) {
        timeLeft--;
        timeDisplay.textContent = timeLeft;
    } else {
        endTest();
    }
}

function endTest() {
    clearInterval(timer);
    input.disabled = true;
    started = false;

    const text = input.value.trim();
    const wordCount = text === "" ? 0 : text.split(/\s+/).length;

    resultDisplay.textContent = `✅ Time’s up! You typed ${wordCount} words in 1 minute.`;
}

input.addEventListener('input', () => {
    const text = input.value.trim();
    const wordCount = text === "" ? 0 : text.split(/\s+/).length;
    wordsDisplay.textContent = wordCount;
});

startBtn.addEventListener('click', startTest);
