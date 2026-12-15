// --- 1. POMODORO TIMER ---
let timeLeft = 25 * 60;
let timerInterval = null;
let currentModeMinutes = 25;

function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    document.getElementById('timer-display').textContent = 
        `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function startTimer() {
    if (timerInterval !== null) return; // Prevent multiple intervals
    timerInterval = setInterval(() => {
        if (timeLeft > 0) {
            timeLeft--;
            updateTimerDisplay();
        } else {
            clearInterval(timerInterval);
            timerInterval = null;
            alert("Time's up!");
        }
    }, 1000);
}

function pauseTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
}

function resetTimer() {
    pauseTimer();
    timeLeft = currentModeMinutes * 60;
    updateTimerDisplay();
}

function setMode(minutes) {
    currentModeMinutes = minutes;
    resetTimer();
}

// --- 2. TASKS & QUICK NOTES ---
function addTask() {
    const input = document.getElementById('task-input');
    const taskText = input.value.trim();
    if (taskText === '') return;

    const li = document.createElement('li');
    
    const span = document.createElement('span');
    span.textContent = taskText;
    span.onclick = () => li.classList.toggle('completed');

    const delBtn = document.createElement('button');
    delBtn.textContent = 'X';
    delBtn.className = 'delete-btn';
    delBtn.onclick = () => li.remove();

    li.appendChild(span);
    li.appendChild(delBtn);
    document.getElementById('task-list').appendChild(li);

    input.value = '';
}

// Allow pressing "Enter" to add a task
document.getElementById('task-input').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') addTask();
});

// Auto-save Quick Notes using browser LocalStorage
const notesArea = document.getElementById('quick-notes');
notesArea.value = localStorage.getItem('savedNotes') || '';
notesArea.addEventListener('input', () => {
    localStorage.setItem('savedNotes', notesArea.value);
});

// --- 3. CALCULATOR ---
const calcDisplay = document.getElementById('calc-display');

function appendCalc(value) {
    calcDisplay.value += value;
}

function clearCalc() {
    calcDisplay.value = '';
}

function deleteLast() {
    calcDisplay.value = calcDisplay.value.slice(0, -1);
}

function calculateResult() {
    try {
        // Evaluates standard math expressions safely
        const result = Function('"use strict";return (' + calcDisplay.value + ')')();
        calcDisplay.value = result;
    } catch (error) {
        calcDisplay.value = 'Error';
    }
}
function updateDateTime() {
    const d = new Date();
    document.getElementById("date").textContent = d.toLocaleDateString(undefined, {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    document.getElementById("time").textContent = d.toLocaleTimeString();
    document.getElementById("Reminder").textContent = "Don't forget to take breaks";
}

updateDateTime();
setInterval(updateDateTime, 1000);
