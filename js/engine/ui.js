/**
 * ui.js - User Interface Management
 * Handles screen rendering, transitions, navigation, and input
 */

import * as Game from './game.js';

// Module references (set during initialization)
let Locations = null;
let Lessons = null;
let Puzzles = null;

// Current puzzle state
let currentPuzzle = null;
let puzzleQueue = [];

// Intro story text - Carter Building to El Camino
const introStory = [
    "It's just another Tuesday at Montgomery Bell Academy...",
    "You push open the heavy wooden doors of the Carter Building, heading to Spanish class.",
    "But something feels different. The hallway stretches longer than usual, the fluorescent lights flickering.",
    "You take another step—and the ground shifts beneath your feet.",
    "When you open your eyes, you're standing on a cobblestone path. Mountains rise in the distance.",
    "A weathered sign reads: 'Saint-Jean-Pied-de-Port — El Camino de Santiago'",
    "An old pilgrim approaches. 'The only way back,' she says, 'is forward. Complete El Camino.'",
    "She hands you a worn leather credential. 'Collect the sellos. Master the language. Find your way home.'"
];

/**
 * Initialize UI with content modules
 */
export function init(locations, lessons, puzzles) {
    Locations = locations;
    Lessons = lessons;
    Puzzles = puzzles;

    setupEventListeners();
    updateContinueButton();
}

/**
 * Set up all event listeners
 */
function setupEventListeners() {
    // Title screen
    document.getElementById('new-game-btn').addEventListener('click', startNewGame);
    document.getElementById('continue-btn').addEventListener('click', continueGame);

    // Intro screen
    document.getElementById('skip-intro-btn').addEventListener('click', skipIntro);

    // Map screen
    document.querySelectorAll('.map-region').forEach(region => {
        region.addEventListener('click', () => {
            const regionId = region.dataset.region;
            if (!region.classList.contains('locked')) {
                enterRegion(regionId);
            }
        });
    });
    document.getElementById('return-home-btn').addEventListener('click', returnHome);
    document.getElementById('view-leaderboard-btn').addEventListener('click', () => showScreen('leaderboard-screen'));

    // Region screen
    document.getElementById('back-to-map-btn').addEventListener('click', () => showMap());

    // Lesson screen
    document.getElementById('back-to-region-btn').addEventListener('click', backToRegion);
    document.getElementById('start-practice-btn').addEventListener('click', startPractice);

    // Puzzle screen
    document.getElementById('back-to-lesson-btn').addEventListener('click', backToLesson);
    document.getElementById('submit-text-btn').addEventListener('click', submitTextAnswer);
    document.getElementById('next-puzzle-btn').addEventListener('click', nextPuzzle);

    // Text input enter key
    document.getElementById('text-answer').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            submitTextAnswer();
        }
    });

    // Sello screen
    document.getElementById('claim-sello-btn').addEventListener('click', claimSello);

    // Victory screen
    document.getElementById('credits-btn').addEventListener('click', () => showScreen('title-screen'));

    // Leaderboard
    document.getElementById('back-from-leaderboard').addEventListener('click', () => showMap());
}

/**
 * Update continue button state
 */
function updateContinueButton() {
    const continueBtn = document.getElementById('continue-btn');
    continueBtn.disabled = !Game.hasSavedGame();
}

/**
 * Show a specific screen
 */
export function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

// ============================================
// TITLE SCREEN
// ============================================

function startNewGame() {
    Game.newGame();
    showIntro();
}

function continueGame() {
    Game.initGame();
    if (Game.hasSeenIntro()) {
        showMap();
    } else {
        showIntro();
    }
}

// ============================================
// INTRO SCREEN
// ============================================

function showIntro() {
    showScreen('intro-screen');
    const textContainer = document.getElementById('intro-text');
    textContainer.innerHTML = '';

    // Animate story text
    introStory.forEach((line, index) => {
        setTimeout(() => {
            const p = document.createElement('p');
            p.textContent = line;
            p.style.animationDelay = '0s';
            textContainer.appendChild(p);

            // Auto-advance after all text shown
            if (index === introStory.length - 1) {
                setTimeout(() => {
                    Game.markIntroSeen();
                    showMap();
                }, 4000);
            }
        }, index * 2500);
    });
}

function skipIntro() {
    Game.markIntroSeen();
    showMap();
}

// ============================================
// MAP SCREEN
// ============================================

export function showMap() {
    updateMapState();
    showScreen('map-screen');
}

function updateMapState() {
    // Update sello counter
    document.getElementById('sellos-collected').textContent = Game.countSellos();

    // Update points
    document.getElementById('total-points').textContent = Game.getPoints();

    // Update each region
    document.querySelectorAll('.map-region').forEach(regionEl => {
        const regionId = regionEl.dataset.region;
        const region = Locations.getRegion(regionId);

        // Check if region is available
        if (Game.isRegionAvailable(regionId)) {
            regionEl.classList.remove('locked');

            // Check if completed
            if (region && Game.hasSello(regionId)) {
                regionEl.classList.add('completed');
            } else {
                regionEl.classList.remove('completed');
            }
        } else {
            regionEl.classList.add('locked');
        }
    });

    // Show return home button if all sellos collected
    const returnBtn = document.getElementById('return-home-btn');
    if (Game.hasAllSellos()) {
        returnBtn.classList.remove('hidden');
    } else {
        returnBtn.classList.add('hidden');
    }
}

// ============================================
// REGION SCREEN
// ============================================

function enterRegion(regionId) {
    const region = Locations.getRegion(regionId);
    if (!region) return;

    Game.setCurrentRegion(regionId);

    // Update header
    document.getElementById('region-title').textContent = region.name;

    // Update description
    document.getElementById('region-description').innerHTML = region.description;

    // Calculate progress
    const topicIds = region.topics.map(t => t.id);
    const mastered = Game.countMasteredTopics(topicIds);
    document.getElementById('topics-mastered').textContent = mastered;
    document.getElementById('topics-total').textContent = region.topics.length;

    // Render topic cards
    const grid = document.getElementById('topics-grid');
    grid.innerHTML = '';

    region.topics.forEach(topic => {
        const card = createTopicCard(topic);
        grid.appendChild(card);
    });

    showScreen('region-screen');
}

function createTopicCard(topic) {
    const card = document.createElement('div');
    card.className = 'topic-card';

    const isMastered = Game.isTopicMastered(topic.id);
    if (isMastered) {
        card.classList.add('mastered');
    }

    const progress = Game.getTopicProgress(topic.id);
    const statusText = isMastered ? 'Mastered' : `${progress.streak}/${Game.MASTERY_THRESHOLD}`;

    card.innerHTML = `
        <div class="topic-info">
            <div class="topic-number">Topic ${topic.id}</div>
            <div class="topic-name">${topic.name}</div>
        </div>
        <div class="topic-status">${statusText}</div>
    `;

    card.addEventListener('click', () => openTopic(topic.id));
    return card;
}

function backToRegion() {
    const regionId = Game.getCurrentRegion();
    if (regionId) {
        enterRegion(regionId);
    } else {
        showMap();
    }
}

// ============================================
// LESSON SCREEN
// ============================================

function openTopic(topicId) {
    const lesson = Lessons.getLesson(topicId);
    if (!lesson) {
        console.error('Lesson not found:', topicId);
        return;
    }

    Game.setCurrentTopic(topicId);

    document.getElementById('lesson-title').textContent = `${topicId}: ${lesson.title}`;
    document.getElementById('lesson-content').innerHTML = lesson.content;

    showScreen('lesson-screen');
}

function backToLesson() {
    const topicId = Game.getCurrentTopic();
    if (topicId) {
        openTopic(topicId);
    } else {
        backToRegion();
    }
}

// ============================================
// PUZZLE SCREEN
// ============================================

function startPractice() {
    const topicId = Game.getCurrentTopic();
    if (!topicId) return;

    // Get puzzles for this topic
    const puzzles = Puzzles.getPuzzlesForTopic(topicId);
    if (!puzzles || puzzles.length === 0) {
        alert('No practice questions available for this topic yet. ¡Próximamente!');
        return;
    }

    // Shuffle and create queue
    puzzleQueue = shuffleArray([...puzzles]);

    // Update header
    const lesson = Lessons.getLesson(topicId);
    document.getElementById('puzzle-topic-title').textContent = lesson ? lesson.title : `Topic ${topicId}`;

    // Update streak display
    updateStreakDisplay();

    // Clear points display
    document.getElementById('points-earned-display').textContent = '';

    // Show first puzzle
    showNextPuzzle();
    showScreen('puzzle-screen');
}

function showNextPuzzle() {
    // Check if already mastered
    const topicId = Game.getCurrentTopic();
    if (Game.isTopicMastered(topicId)) {
        showMasteryComplete();
        return;
    }

    // Get next puzzle (cycle through if needed)
    if (puzzleQueue.length === 0) {
        const puzzles = Puzzles.getPuzzlesForTopic(topicId);
        puzzleQueue = shuffleArray([...puzzles]);
    }

    currentPuzzle = puzzleQueue.shift();
    renderPuzzle(currentPuzzle);
}

function renderPuzzle(puzzle) {
    // Hide feedback
    document.getElementById('puzzle-feedback').classList.add('hidden');

    // Render question
    document.getElementById('puzzle-stem').innerHTML = puzzle.stem;

    // Render based on type
    const choicesContainer = document.getElementById('puzzle-choices');
    const inputArea = document.getElementById('puzzle-input-area');

    if (puzzle.type === 'multiple_choice') {
        inputArea.classList.add('hidden');
        choicesContainer.classList.remove('hidden');
        choicesContainer.innerHTML = '';

        puzzle.choices.forEach((choice, index) => {
            const btn = document.createElement('button');
            btn.className = 'puzzle-choice';
            btn.innerHTML = choice;
            btn.addEventListener('click', () => selectChoice(index));
            choicesContainer.appendChild(btn);
        });
    } else if (puzzle.type === 'text_input') {
        choicesContainer.classList.add('hidden');
        inputArea.classList.remove('hidden');
        document.getElementById('text-answer').value = '';
        document.getElementById('text-answer').focus();
    }
}

function selectChoice(index) {
    // Disable all choices
    const choices = document.querySelectorAll('.puzzle-choice');
    choices.forEach(choice => choice.disabled = true);

    // Mark selected
    choices[index].classList.add('selected');

    // Check answer
    const isCorrect = index === currentPuzzle.correct;
    checkAnswer(isCorrect, choices[index], choices[currentPuzzle.correct]);
}

function submitTextAnswer() {
    const input = document.getElementById('text-answer');
    const userAnswer = input.value.trim().toLowerCase();

    if (!userAnswer) return;

    const correctAnswer = currentPuzzle.answer.toLowerCase();
    const isCorrect = userAnswer === correctAnswer;
    checkAnswer(isCorrect);
}

function checkAnswer(isCorrect, selectedEl = null, correctEl = null) {
    const topicId = Game.getCurrentTopic();
    const result = Game.recordAnswer(topicId, isCorrect);

    // Update visuals
    if (selectedEl) {
        selectedEl.classList.add(isCorrect ? 'correct' : 'incorrect');
    }
    if (correctEl && !isCorrect) {
        correctEl.classList.add('correct');
    }

    // Update streak display
    updateStreakDisplay();

    // Show points earned
    if (result.pointsEarned > 0) {
        const pointsDisplay = document.getElementById('points-earned-display');
        pointsDisplay.textContent = `+${result.pointsEarned} pts`;
        pointsDisplay.classList.add('animate');
        setTimeout(() => pointsDisplay.classList.remove('animate'), 600);
    }

    // Update total points
    document.getElementById('total-points').textContent = Game.getPoints();

    // Show feedback
    showFeedback(isCorrect, result);
}

function showFeedback(isCorrect, result) {
    const feedbackArea = document.getElementById('puzzle-feedback');
    const feedbackResult = document.getElementById('feedback-result');
    const feedbackExplanation = document.getElementById('feedback-explanation');

    feedbackResult.className = isCorrect ? 'correct' : 'incorrect';

    if (result.justMastered) {
        feedbackResult.textContent = '¡Tema Dominado!';
    } else if (isCorrect) {
        feedbackResult.textContent = '¡Correcto!';
    } else {
        feedbackResult.textContent = 'No exactamente...';
    }

    feedbackExplanation.innerHTML = currentPuzzle.explanation || '';

    feedbackArea.classList.remove('hidden');

    // Update button text
    const nextBtn = document.getElementById('next-puzzle-btn');
    if (result.justMastered) {
        nextBtn.textContent = 'Continuar';
    } else {
        nextBtn.textContent = 'Siguiente Pregunta';
    }
}

function nextPuzzle() {
    const topicId = Game.getCurrentTopic();

    if (Game.isTopicMastered(topicId)) {
        // Check if region is complete
        const regionId = Game.getCurrentRegion();
        const region = Locations.getRegion(regionId);

        if (region) {
            const topicIds = region.topics.map(t => t.id);
            if (Game.areAllTopicsMastered(topicIds) && !Game.hasSello(regionId)) {
                showSelloScreen(regionId);
                return;
            }
        }

        backToRegion();
    } else {
        showNextPuzzle();
    }
}

function showMasteryComplete() {
    const feedbackArea = document.getElementById('puzzle-feedback');
    const feedbackResult = document.getElementById('feedback-result');
    const feedbackExplanation = document.getElementById('feedback-explanation');

    feedbackResult.className = 'correct';
    feedbackResult.textContent = '¡Ya Dominado!';
    feedbackExplanation.innerHTML = 'Ya has demostrado tu dominio de este tema. ¡Buen trabajo!';

    document.getElementById('puzzle-stem').innerHTML = '';
    document.getElementById('puzzle-choices').innerHTML = '';
    document.getElementById('puzzle-input-area').classList.add('hidden');

    feedbackArea.classList.remove('hidden');
    document.getElementById('next-puzzle-btn').textContent = 'Volver';
}

function updateStreakDisplay() {
    const topicId = Game.getCurrentTopic();
    const streak = Game.getTopicStreak(topicId);
    const container = document.getElementById('streak-dots');
    container.innerHTML = '';

    for (let i = 0; i < Game.MASTERY_THRESHOLD; i++) {
        const dot = document.createElement('div');
        dot.className = 'streak-dot';
        if (i < streak) {
            dot.classList.add('filled');
        }
        container.appendChild(dot);
    }
}

// ============================================
// SELLO SCREEN
// ============================================

function showSelloScreen(regionId) {
    const region = Locations.getRegion(regionId);
    if (!region) return;

    document.getElementById('sello-symbol').textContent = region.selloSymbol || '🐚';
    document.getElementById('sello-message').textContent = region.selloMessage ||
        `Has completado ${region.name}. ¡Buen Camino!`;

    showScreen('sello-screen');
}

function claimSello() {
    const regionId = Game.getCurrentRegion();
    Game.collectSello(regionId);

    // Check for game completion
    if (Game.hasAllSellos()) {
        Game.markGameCompleted();
        showVictory();
    } else {
        showMap();
    }
}

// ============================================
// VICTORY SCREEN
// ============================================

function showVictory() {
    const stats = Game.getStats();
    document.getElementById('total-problems-solved').textContent = stats.totalProblemsCorrect;
    document.getElementById('total-topics-mastered').textContent = stats.totalTopicsMastered;
    document.getElementById('victory-total-points').textContent = Game.getPoints();

    showScreen('victory-screen');
}

function returnHome() {
    if (Game.hasAllSellos()) {
        showVictory();
    }
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}
