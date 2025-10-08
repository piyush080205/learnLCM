// Function to show sections
function showSection(sectionId) {
    document.querySelectorAll('section').forEach(sec => sec.classList.remove('active'));
    document.getElementById(sectionId).classList.add('active');
}

// LCM calculation using GCD
function gcd(a, b) {
    while (b !== 0) {
        let t = b;
        b = a % b;
        a = t;
    }
    return a;
}

function lcm(a, b) {
    return (a * b) / gcd(a, b);
}

function calculateLCM() {
    const num1 = parseInt(document.getElementById('num1').value);
    const num2 = parseInt(document.getElementById('num2').value);
    if (isNaN(num1) || isNaN(num2) || num1 <= 0 || num2 <= 0) {
        document.getElementById('lcmResult').textContent = 'Please enter positive numbers!';
        return;
    }
    const result = lcm(num1, num2);
    document.getElementById('lcmResult').textContent = `LCM of ${num1} and ${num2} is ${result}`;
}

// Bingo game
let bingoNumbers = [];
function generateBingo() {
    const base1 = Math.floor(Math.random() * 5) + 2; // 2-6
    const base2 = Math.floor(Math.random() * 5) + 7; // 7-11 to avoid overlap
    bingoNumbers = [];
    for (let i = 1; i <= 25; i++) {
        bingoNumbers.push(i * base1); // multiples of base1
    }
    // But for LCM, perhaps mark where i * base1 is multiple of base2, i.e., LCM positions.
    // Simplify: Board is 1 to 25, mark LCMs of called pairs.
    // Actually, let's make board with numbers 1-25, and call out two numbers, students find LCM and mark if on board.
    const board = document.getElementById('bingoBoard');
    board.innerHTML = '';
    for (let i = 1; i <= 25; i++) {
        const cell = document.createElement('div');
        cell.className = 'bingoCell';
        cell.textContent = i;
        cell.onclick = () => cell.classList.toggle('marked');
        board.appendChild(cell);
    }
    // For simplicity, no auto calling, students mark manually.
}

// Puzzle
const riddles = [
    { text: "Two friends meet every 4 days, another every 6 days. When will they all meet? LCM of 4 and 6.", answer: 12 },
    { text: "Buses leave every 5 and 7 minutes. Next common leave? LCM of 5 and 7.", answer: 35 },
    { text: "Garden watered every 3 or 4 days. Next common day? LCM of 3 and 4.", answer: 12 }
];

let currentRiddle = 0;
function loadPuzzle() {
    document.getElementById('riddle').textContent = riddles[currentRiddle].text;
}

function checkPuzzle() {
    const answer = parseInt(document.getElementById('puzzleAnswer').value);
    const result = document.getElementById('puzzleResult');
    if (answer === riddles[currentRiddle].answer) {
        result.textContent = 'Correct! 🎉';
        result.className = 'correct';
        currentRiddle = (currentRiddle + 1) % riddles.length;
        loadPuzzle();
    } else {
        result.textContent = 'Try again!';
        result.className = 'wrong';
    }
}

// Scenarios
function checkScenario(type) {
    let correct;
    let resultId;
    if (type === 'bus') {
        correct = 24; // LCM 6,8
        resultId = 'busResult';
    }
    const answer = parseInt(document.getElementById(`${type}Answer`).value);
    const result = document.getElementById(resultId);
    if (answer === correct) {
        result.textContent = 'Yes! They leave together every 24 minutes.';
        result.className = 'correct';
    } else {
        result.textContent = 'Not quite, try again.';
        result.className = 'wrong';
    }
}

// Challenges
let timerInterval;
function startChallenge() {
    const num1 = parseInt(document.getElementById('ch1').value) || 4;
    const num2 = parseInt(document.getElementById('ch2').value) || 6;
    const num3 = parseInt(document.getElementById('ch3').value) || 8;
    const correct = lcm(lcm(num1, num2), num3);
    let time = 60; // 1 min
    document.getElementById('timer').textContent = `Time: ${time}s`;
    timerInterval = setInterval(() => {
        time--;
        document.getElementById('timer').textContent = `Time: ${time}s`;
        if (time <= 0) {
            clearInterval(timerInterval);
            document.getElementById('challengeResult').textContent = `Time's up! Correct LCM is ${correct}`;
        }
    }, 1000);
    document.getElementById('challengeAnswer').value = '';
}

function checkChallenge() {
    clearInterval(timerInterval);
    const num1 = parseInt(document.getElementById('ch1').value) || 4;
    const num2 = parseInt(document.getElementById('ch2').value) || 6;
    const num3 = parseInt(document.getElementById('ch3').value) || 8;
    const correct = lcm(lcm(num1, num2), num3);
    const answer = parseInt(document.getElementById('challengeAnswer').value);
    const result = document.getElementById('challengeResult');
    if (answer === correct) {
        result.textContent = 'Awesome! You got it!';
        result.className = 'correct';
    } else {
        result.textContent = `Oops, correct is ${correct}`;
        result.className = 'wrong';
    }
}

function visualizeLCM() {
    const num1 = parseInt(document.getElementById('visNum1').value);
    const num2 = parseInt(document.getElementById('visNum2').value);
    if (isNaN(num1) || isNaN(num2) || num1 <= 0 || num2 <= 0) {
        document.getElementById('visSteps').textContent = 'Please enter positive numbers!';
        return;
    }
    const lcmVal = lcm(num1, num2);
    const canvas = document.getElementById('lcmCanvas');
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw number line
    const max = Math.min(lcmVal * 3, 100); // Up to 100 or 3*LCM
    const step = canvas.width / max;
    ctx.beginPath();
    ctx.moveTo(0, 150);
    ctx.lineTo(canvas.width, 150);
    ctx.stroke();

    // Labels
    ctx.font = '16px Arial';
    ctx.textAlign = 'center';
    for (let i = 0; i <= max; i += Math.max(1, Math.floor(max / 10))) {
        ctx.fillText(i.toString(), i * step, 180);
    }

    // Multiples of num1 (blue)
    ctx.fillStyle = 'blue';
    for (let i = num1; i <= max; i += num1) {
        ctx.beginPath();
        ctx.arc(i * step, 150, 10, 0, 2 * Math.PI);
        ctx.fill();
        ctx.fillStyle = 'white';
        ctx.fillText(num1.toString(), i * step, 155);
        ctx.fillStyle = 'blue';
    }

    // Multiples of num2 (red)
    ctx.fillStyle = 'red';
    for (let i = num2; i <= max; i += num2) {
        ctx.beginPath();
        ctx.arc(i * step, 150, 10, 0, 2 * Math.PI);
        ctx.fill();
        ctx.fillStyle = 'white';
        ctx.fillText(num2.toString(), i * step, 155);
        ctx.fillStyle = 'red';
    }

    // LCM (purple)
    ctx.fillStyle = 'purple';
    ctx.beginPath();
    ctx.arc(lcmVal * step, 150, 15, 0, 2 * Math.PI);
    ctx.fill();
    ctx.fillStyle = 'white';
    ctx.fillText('LCM', lcmVal * step, 155);

    // Legend
    ctx.fillStyle = 'blue';
    ctx.fillRect(10, 10, 20, 20);
    ctx.fillStyle = 'black';
    ctx.fillText('Multiples of ' + num1, 40, 25);

    ctx.fillStyle = 'red';
    ctx.fillRect(10, 40, 20, 20);
    ctx.fillStyle = 'black';
    ctx.fillText('Multiples of ' + num2, 40, 55);

    ctx.fillStyle = 'purple';
    ctx.fillRect(10, 70, 20, 20);
    ctx.fillStyle = 'black';
    ctx.fillText('LCM: ' + lcmVal, 40, 85);

    // Steps
    const steps = `Steps to find LCM of ${num1} and ${num2}:<br>
    1. Multiples of ${num1}: ${Array.from({length: 10}, (_, i) => num1 * (i+1)).join(', ')}...<br>
    2. Multiples of ${num2}: ${Array.from({length: 10}, (_, i) => num2 * (i+1)).join(', ')}...<br>
    3. Common multiples: Find the smallest number in both lists.<br>
    4. LCM is ${lcmVal}.`;
    document.getElementById('visSteps').innerHTML = steps;
}

// Initialize
window.onload = () => {
    showSection('intro');
    loadPuzzle();
    generateBingo();
};
