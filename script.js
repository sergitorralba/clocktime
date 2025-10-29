class Clock {
    constructor(containerId, initialTime = { hour: 12, minute: 0 }) {
        this.container = document.getElementById(containerId);
        if (!this.container) {
            console.error(`Container with id ${containerId} not found.`);
            return;
        }

        this.selectedHour = initialTime.hour;
        this.currentMinute = initialTime.minute;
        this.activeHand = null;
        this.isDraggable = true; // New property to control hand dragging

        this.centerX = 72;
        this.centerY = 72;

        this.init();
    }

    init() {
        this.createSVG();
        this.generateClockNumbers();
        this.addEventListeners();
        this.updateDisplay();
    }

    createSVG() {
        const SVG_NS = "http://www.w3.org/2000/svg";
        this.svg = document.createElementNS(SVG_NS, "svg");
        this.svg.setAttribute("viewBox", "0 0 144 144");

        const circle = document.createElementNS(SVG_NS, "circle");
        circle.setAttribute("cx", this.centerX);
        circle.setAttribute("cy", this.centerY);
        circle.setAttribute("r", 57.6); // 48 * 1.2
        circle.setAttribute("stroke", "black");
        circle.setAttribute("stroke-width", 2);
        circle.setAttribute("fill", "white");
        this.svg.appendChild(circle);

        this.numbersGroup = document.createElementNS(SVG_NS, "g");
        this.numbersGroup.setAttribute("font-size", "9.6"); // 8 * 1.2
        this.numbersGroup.setAttribute("text-anchor", "middle");
        this.numbersGroup.setAttribute("dominant-baseline", "central");
        this.svg.appendChild(this.numbersGroup);

        this.minuteHand = document.createElementNS(SVG_NS, "line");
        this.minuteHand.setAttribute("x1", this.centerX);
        this.minuteHand.setAttribute("y1", this.centerY);
        this.minuteHand.setAttribute("x2", this.centerX);
        this.minuteHand.setAttribute("y2", 36); // 30 * 1.2
        this.minuteHand.setAttribute("stroke", "black");
        this.minuteHand.setAttribute("stroke-width", 4.8); // 4 * 1.2
        this.minuteHand.setAttribute("stroke-linecap", "round");
        this.svg.appendChild(this.minuteHand);

        this.hourHand = document.createElementNS(SVG_NS, "line");
        this.hourHand.setAttribute("x1", this.centerX);
        this.hourHand.setAttribute("y1", this.centerY);
        this.hourHand.setAttribute("x2", this.centerX);
        this.hourHand.setAttribute("y2", 50.4); // 42 * 1.2
        this.hourHand.setAttribute("stroke", "orange");
        this.hourHand.setAttribute("stroke-width", 8.4); // 7 * 1.2
        this.hourHand.setAttribute("stroke-linecap", "round");
        this.svg.appendChild(this.hourHand);

        const centerDot = document.createElementNS(SVG_NS, "circle");
        centerDot.setAttribute("cx", this.centerX);
        centerDot.setAttribute("cy", this.centerY);
        centerDot.setAttribute("r", 2.88); // 2.4 * 1.2
        centerDot.setAttribute("fill", "black");
        this.svg.appendChild(centerDot);

        this.container.appendChild(this.svg);
    }

    generateClockNumbers() {
        const SVG_NS = "http://www.w3.org/2000/svg";
        const hourRadius = 40.32; // 33.6 * 1.2
        const minuteOuterRadius = 54.72; // 45.6 * 1.2
        const minuteInnerRadius = 51.84; // 43.2 * 1.2
        const fiveMinuteInnerRadius = 48.96; // 40.8 * 1.2

        // Draw hour numbers
        for (let i = 1; i <= 12; i++) {
            const angle = (i - 3) * (Math.PI / 6); // Angle for hour numbers
            const x = this.centerX + hourRadius * Math.cos(angle);
            const y = this.centerY + hourRadius * Math.sin(angle);

            const textElement = document.createElementNS(SVG_NS, 'text');
            textElement.setAttribute('x', x.toFixed(2));
            textElement.setAttribute('y', y.toFixed(2));
            textElement.textContent = i;
            this.numbersGroup.appendChild(textElement);
        }

        // Draw minute markers
        for (let i = 0; i < 60; i++) {
            const angle = (i - 15) * (Math.PI / 30); // Angle for minute marks (0 at 12 o'clock)
            let innerRadius = minuteInnerRadius;
            let strokeWidth = 1;

            if (i % 5 === 0) { // Every 5 minutes (hour marks)
                innerRadius = fiveMinuteInnerRadius;
                strokeWidth = 2;
            }

            const x1 = this.centerX + innerRadius * Math.cos(angle);
            const y1 = this.centerY + innerRadius * Math.sin(angle);
            const x2 = this.centerX + minuteOuterRadius * Math.cos(angle);
            const y2 = this.centerY + minuteOuterRadius * Math.sin(angle);

            const lineElement = document.createElementNS(SVG_NS, 'line');
            lineElement.setAttribute('x1', x1.toFixed(2));
            lineElement.setAttribute('y1', y1.toFixed(2));
            lineElement.setAttribute('x2', x2.toFixed(2));
            lineElement.setAttribute('y2', y2.toFixed(2));
            lineElement.setAttribute('stroke', 'black');
            lineElement.setAttribute('stroke-width', strokeWidth);
            this.svg.insertBefore(lineElement, this.hourHand); // Insert before hands
        }
    }

    updateDisplay() {
        const minuteAngle = this.currentMinute * 6;
        const hourAngle = (this.selectedHour % 12 + this.currentMinute / 60) * 30;

        this.hourHand.setAttribute('transform', `rotate(${hourAngle}, ${this.centerX}, ${this.centerY})`);
        this.minuteHand.setAttribute('transform', `rotate(${minuteAngle}, ${this.centerX}, ${this.centerY})`);
    }

    handleInteraction(event) {
        if (!this.isDraggable || !this.activeHand) return; // Check isDraggable
        event.preventDefault();
        hasUserInteracted = true;

        const rect = this.svg.getBoundingClientRect();
        const clientX = event.touches ? event.touches[0].clientX : event.clientX;
        const clientY = event.touches ? event.touches[0].clientY : event.clientY;

        const x = clientX - rect.left;
        const y = clientY - rect.top;
        
        const svgX = (x / rect.width) * 100;
        const svgY = (y / rect.height) * 100;

        const angle = Math.atan2(svgY - this.centerY, svgX - this.centerX) * (180 / Math.PI) + 90;
        const normalizedAngle = (angle + 360) % 360;

        if (this.activeHand === 'hour') {
            this.selectedHour = Math.round(normalizedAngle / 30);
            if (this.selectedHour === 0) this.selectedHour = 12;
        } else if (this.activeHand === 'minute') {
            const lastMinute = this.currentMinute;
            this.currentMinute = Math.round(normalizedAngle / 6) % 60;

            if (lastMinute > 50 && this.currentMinute < 10) {
                this.currentMinute = 0;
            }
        }
        this.updateDisplay();
    }

    addEventListeners() {
        this.hourHand.addEventListener('mousedown', () => this.activeHand = 'hour');
        this.minuteHand.addEventListener('mousedown', () => this.activeHand = 'minute');
        window.addEventListener('mouseup', () => this.activeHand = null);
        this.svg.addEventListener('mousemove', this.handleInteraction.bind(this));

        // Touch events
        this.hourHand.addEventListener('touchstart', () => this.activeHand = 'hour');
        this.minuteHand.addEventListener('touchstart', () => this.activeHand = 'minute');
        window.addEventListener('touchend', () => this.activeHand = null);
        this.svg.addEventListener('touchmove', this.handleInteraction.bind(this));
    }

    getTime() {
        return { hour: this.selectedHour, minute: this.currentMinute };
    }

    // Added reset method
    reset() {
        this.selectedHour = 12;
        this.currentMinute = 0;
        this.updateDisplay();
        const feedbackDiv = document.getElementById(`feedback-${this.container.id.split('-').pop()}`);
        if (feedbackDiv) {
            feedbackDiv.innerHTML = ''; // Clear feedback
        }
    }

    setTime(hour, minute) {
        this.selectedHour = hour;
        this.currentMinute = minute;
        this.updateDisplay();
    }

    setDraggable(isDraggable) {
        this.isDraggable = isDraggable;
        if (isDraggable) {
            this.hourHand.style.pointerEvents = 'auto';
            this.minuteHand.style.pointerEvents = 'auto';
        } else {
            this.hourHand.style.pointerEvents = 'none';
            this.minuteHand.style.pointerEvents = 'none';
        }
    }

    showFeedback(isCorrect) {
        const feedbackDiv = document.getElementById(`feedback-${this.container.id.split('-').pop()}`);
        if(isCorrect) {
            feedbackDiv.innerHTML = `<span class="fs-6 text-success">✔ Correct!</span>`;
        } else {
            const userTime = this.getTime();
            const formattedTime = `${userTime.hour}:${String(userTime.minute).padStart(2, '0')}`;
            feedbackDiv.innerHTML = `<span class="fs-6 text-danger">❌ ${formattedTime} is not correct</span>`;
        }
    }
}

let questions = [];
let clocks = [];
let currentDifficulty = 'easy'; // Default difficulty
let hasUserInteracted = false;

const okImages = ['pics/ok1.png', 'pics/ok2.png', 'pics/ok3.png', 'pics/ok4.png', 'pics/ok5.png', 'pics/ok6.png'];
const koImages = ['pics/ko1.png', 'pics/ko2.png', 'pics/ko3.png', 'pics/ko4.png', 'pics/ko5.png', 'pics/ko6.png'];
let feedbackModal;
let feedbackImage;
let feedbackText;

// UI Helper Functions
const dragHandsUI = document.getElementById('drag-hands-ui');
const clockToTimeUI = document.getElementById('clock-to-time-ui');

function showDragUI() { dragHandsUI.style.display = 'block'; }
function hideDragUI() { dragHandsUI.style.display = 'none'; }
function showInputUI() { clockToTimeUI.style.display = 'block'; }
function hideInputUI() { clockToTimeUI.style.display = 'none'; }

function updateDifficultyButtons() {
    const buttons = document.querySelectorAll('#difficulty-selection .btn');
    buttons.forEach(button => {
        button.classList.remove('active-difficulty');
    });
    const activeButton = document.getElementById(`btn-${currentDifficulty}`);
    if (activeButton) {
        activeButton.classList.add('active-difficulty');
    }
}


// Function to generate a random time
function generateRandomTime() {
    const hour = Math.floor(Math.random() * 12) + 1; // 1-12
    const minute = Math.floor(Math.random() * 60); // 0-59
    return { hour, minute };
}

// Function to generate an "easy" time
function generateEasyTime() {
    const easyMinutes = [0, 15, 30, 45];
    const hour = Math.floor(Math.random() * 12) + 1; // 1-12
    const minute = easyMinutes[Math.floor(Math.random() * easyMinutes.length)];
    return { hour, minute };
}

// Function to generate a "hard" time (24-hour format)
function generateHardTime() {
    const hardHours = [0, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23];
    const hour24 = hardHours[Math.floor(Math.random() * hardHours.length)];
    const minute = Math.floor(Math.random() * 60);

    let hour12 = hour24 % 12;
    if (hour12 === 0) {
        hour12 = 12; // Midnight and Noon are 12 on a 12-hour clock
    }

    return {
        question: `${String(hour24).padStart(2, '0')}:${String(minute).padStart(2, '0')}`,
        answer: { hour: hour12, minute: minute }
    };
}

function setupNewRound() {
    hasUserInteracted = false;
    let timeGenerator;
    let generatedQuestions = [];
    let usedHours = new Set();

    // Clear all feedback and inputs
    for (let i = 1; i <= 6; i++) {
        const feedbackDiv = document.getElementById(`feedback-${i}`);
        if (feedbackDiv) feedbackDiv.innerHTML = '';
        if (i >= 4) { // Only clear inputs for clock-to-time mode
            const hourInput = document.getElementById(`hour-input-${i}`);
            const minuteInput = document.getElementById(`minute-input-${i}`);
            if (hourInput) {
                hourInput.value = '';
                hourInput.oninput = () => { hasUserInteracted = true; };
            }
            if (minuteInput) {
                minuteInput.value = '';
                minuteInput.oninput = () => { hasUserInteracted = true; };
            }
        }
    }

    switch (currentDifficulty) {
        case 'easy':
            showDragUI();
            hideInputUI();
            timeGenerator = generateEasyTime;
            for (let i = 0; i < 3; i++) {
                let newTime;
                let retries = 0;
                do {
                    newTime = timeGenerator();
                    retries++;
                } while (usedHours.has(newTime.hour) && retries < 5);
                generatedQuestions.push(newTime);
                usedHours.add(newTime.hour);
            }
            questions = generatedQuestions;
            clocks.slice(0, 3).forEach((clock, i) => {
                document.getElementById(`time-q${i+1}`).textContent = `${questions[i].hour}:${String(questions[i].minute).padStart(2, '0')}`;
                clock.reset();
                clock.setDraggable(true);
            });
            break;
        case 'hard':
            showDragUI();
            hideInputUI();
            for (let i = 0; i < 3; i++) {
                let newTimeObj;
                let retries = 0;
                do {
                    newTimeObj = generateHardTime();
                    retries++;
                } while (usedHours.has(newTimeObj.answer.hour) && retries < 5);
                generatedQuestions.push(newTimeObj);
                usedHours.add(newTimeObj.answer.hour);
            }
            questions = generatedQuestions.map(q => q.answer);
            clocks.slice(0, 3).forEach((clock, i) => {
                document.getElementById(`time-q${i+1}`).textContent = generatedQuestions[i].question;
                clock.reset();
                clock.setDraggable(true);
            });
            break;
        case 'clock-to-time':
            hideDragUI();
            showInputUI();
            timeGenerator = generateRandomTime;
            for (let i = 0; i < 3; i++) {
                let newTime;
                let retries = 0;
                do {
                    newTime = timeGenerator();
                    retries++;
                } while (usedHours.has(newTime.hour) && retries < 5);
                generatedQuestions.push(newTime);
                usedHours.add(newTime.hour);
            }
            questions = generatedQuestions;
            clocks.slice(3, 6).forEach((clock, i) => {
                clock.setTime(questions[i].hour, questions[i].minute);
                clock.setDraggable(false);
            });
            break;
        case 'medium':
        default:
            showDragUI();
            hideInputUI();
            timeGenerator = generateRandomTime;
            for (let i = 0; i < 3; i++) {
                let newTime;
                let retries = 0;
                do {
                    newTime = timeGenerator();
                    retries++;
                } while (usedHours.has(newTime.hour) && retries < 5);
                generatedQuestions.push(newTime);
                usedHours.add(newTime.hour);
            }
            questions = generatedQuestions;
            clocks.slice(0, 3).forEach((clock, i) => {
                document.getElementById(`time-q${i+1}`).textContent = `${questions[i].hour}:${String(questions[i].minute).padStart(2, '0')}`;
                clock.reset();
                clock.setDraggable(true);
            });
            break;
    }
    updateDifficultyButtons(); // Update button active state after setup
}

document.addEventListener('DOMContentLoaded', () => {
    const modalElement = document.getElementById('feedbackModal');
    feedbackModal = new bootstrap.Modal(modalElement);
    feedbackImage = document.getElementById('feedback-image');
    feedbackText = document.getElementById('feedback-text');

    // Initialize all 6 clocks
    clocks = Array.from({ length: 6 }, (_, i) => new Clock(`clock-container-${i+1}`));

    setupNewRound(); // Initial setup
    updateDifficultyButtons(); // Set initial active button

    document.getElementById('validate-btn').addEventListener('click', () => {
        if (!hasUserInteracted) return; // Do nothing if no changes were made

        let correctAnswersCount = 0;
        const totalQuestions = 3;

        switch (currentDifficulty) {
            case 'clock-to-time':
                questions.forEach((question, i) => {
                    const hourInput = document.getElementById(`hour-input-${i+4}`);
                    const minuteInput = document.getElementById(`minute-input-${i+4}`);
                    const userHour = parseInt(hourInput.value, 10) || 0;
                    const userMinute = parseInt(minuteInput.value, 10) || 0;
                    const isCorrect = userHour === question.hour && userMinute === question.minute;
                    
                    showInputFeedback(i + 4, isCorrect, { hour: userHour, minute: userMinute });

                    if (isCorrect) {
                        correctAnswersCount++;
                    }
                });
                break;
            case 'easy':
            case 'medium':
            case 'hard':
            default:
                clocks.slice(0, 3).forEach((clock, i) => {
                    const userTime = clock.getTime();
                    const questionTime = questions[i];
                    const isCorrect = userTime.hour === questionTime.hour && userTime.minute === questionTime.minute;

                    clock.showFeedback(isCorrect);

                    if (isCorrect) {
                        correctAnswersCount++;
                    }
                });
                break;
        }

        const isSuccess = correctAnswersCount === totalQuestions;
        const imageArray = isSuccess ? okImages : koImages;
        const feedbackMessage = isSuccess ? "Well done!" : "Keep trying!";

        const randomImage = imageArray[Math.floor(Math.random() * imageArray.length)];
        
        feedbackImage.src = randomImage;
        feedbackText.textContent = feedbackMessage;
        feedbackModal.show();
        hasUserInteracted = false; // Reset for the next interaction
        setTimeout(() => { feedbackModal.hide(); }, 3500);
    });

    document.getElementById('reset-btn').addEventListener('click', () => {
        feedbackModal.hide();
        setupNewRound(); // Generate new questions and reset clocks
        updateDifficultyButtons(); // Update button active state after reset
    });

    // Difficulty button listeners
    document.getElementById('btn-easy').addEventListener('click', () => {
        currentDifficulty = 'easy';
        setupNewRound();
        updateDifficultyButtons();
    });
    document.getElementById('btn-medium').addEventListener('click', () => {
        currentDifficulty = 'medium';
        setupNewRound();
        updateDifficultyButtons();
    });
    document.getElementById('btn-hard').addEventListener('click', () => {
        currentDifficulty = 'hard';
        setupNewRound();
        updateDifficultyButtons();
    });
    document.getElementById('btn-clock-to-time').addEventListener('click', () => {
        currentDifficulty = 'clock-to-time';
        setupNewRound();
        updateDifficultyButtons();
    });
});

function showInputFeedback(feedbackId, isCorrect, userTime) {
    const feedbackDiv = document.getElementById(`feedback-${feedbackId}`);
    if(isCorrect) {
        feedbackDiv.innerHTML = `<span class="fs-6 text-success">✔ Correct!</span>`;
    } else {
        const formattedTime = `${userTime.hour}:${String(userTime.minute).padStart(2, '0')}`;
        feedbackDiv.innerHTML = `<span class="fs-6 text-danger">❌ ${formattedTime} is not correct</span>`;
    }
}