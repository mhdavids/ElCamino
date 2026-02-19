/**
 * game.js - Core Game State Management
 * Handles save/load, progression tracking, and game state
 */

const STORAGE_KEY = 'elcamino_save';
const MASTERY_THRESHOLD = 5; // Consecutive correct answers needed

// Default game state structure
function createNewGameState() {
    return {
        version: 1,
        created: Date.now(),
        lastPlayed: Date.now(),

        // Player progress
        currentRegion: null,
        currentTopic: null,

        // Sellos collected (one per region)
        sellos: {
            'saint-jean': false,
            'pamplona': false,
            'burgos': false,
            'leon': false,
            'ponferrada': false,
            'santiago': false
        },

        // Topic mastery tracking
        // Key: topic ID (e.g., "1.1"), Value: { mastered: bool, streak: number, attempts: number }
        topics: {},

        // Points system
        points: 0,

        // Statistics
        stats: {
            totalProblemsAttempted: 0,
            totalProblemsCorrect: 0,
            totalTopicsMastered: 0,
            playTime: 0 // in seconds
        },

        // Flags
        hasSeenIntro: false,
        gameCompleted: false
    };
}

// Game state singleton
let gameState = null;

/**
 * Initialize or load game state
 */
export function initGame() {
    const saved = loadFromStorage();
    if (saved) {
        gameState = saved;
        gameState.lastPlayed = Date.now();
    } else {
        gameState = createNewGameState();
    }
    return gameState;
}

/**
 * Start a new game, clearing any existing save
 */
export function newGame() {
    gameState = createNewGameState();
    saveToStorage();
    return gameState;
}

/**
 * Get current game state
 */
export function getState() {
    return gameState;
}

/**
 * Check if a saved game exists
 */
export function hasSavedGame() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved !== null;
    } catch (e) {
        return false;
    }
}

/**
 * Save game state to localStorage
 */
export function saveToStorage() {
    try {
        gameState.lastPlayed = Date.now();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
        return true;
    } catch (e) {
        console.error('Failed to save game:', e);
        return false;
    }
}

/**
 * Load game state from localStorage
 */
function loadFromStorage() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            return JSON.parse(saved);
        }
    } catch (e) {
        console.error('Failed to load game:', e);
    }
    return null;
}

/**
 * Clear saved game
 */
export function clearSave() {
    try {
        localStorage.removeItem(STORAGE_KEY);
        return true;
    } catch (e) {
        console.error('Failed to clear save:', e);
        return false;
    }
}

// ============================================
// POINTS SYSTEM
// ============================================

/**
 * Add points
 */
export function addPoints(amount) {
    gameState.points += amount;
    saveToStorage();
    return gameState.points;
}

/**
 * Get current points
 */
export function getPoints() {
    return gameState.points;
}

// ============================================
// PROGRESSION TRACKING
// ============================================

/**
 * Get or create topic progress object
 */
export function getTopicProgress(topicId) {
    if (!gameState.topics[topicId]) {
        gameState.topics[topicId] = {
            mastered: false,
            streak: 0,
            attempts: 0,
            correctAnswers: 0
        };
    }
    return gameState.topics[topicId];
}

/**
 * Record an answer attempt
 * @returns {Object} { correct, streak, mastered, justMastered, pointsEarned }
 */
export function recordAnswer(topicId, isCorrect) {
    const progress = getTopicProgress(topicId);
    const wasMastered = progress.mastered;
    let pointsEarned = 0;

    progress.attempts++;
    gameState.stats.totalProblemsAttempted++;

    if (isCorrect) {
        progress.streak++;
        progress.correctAnswers++;
        gameState.stats.totalProblemsCorrect++;

        // Award points based on streak
        pointsEarned = 10 + (progress.streak - 1) * 5; // 10, 15, 20, 25, 30...
        addPoints(pointsEarned);

        // Check for mastery
        if (progress.streak >= MASTERY_THRESHOLD && !progress.mastered) {
            progress.mastered = true;
            gameState.stats.totalTopicsMastered++;
            // Bonus points for mastery
            addPoints(50);
            pointsEarned += 50;
        }
    } else {
        // Reset streak on wrong answer
        progress.streak = 0;
    }

    saveToStorage();

    return {
        correct: isCorrect,
        streak: progress.streak,
        mastered: progress.mastered,
        justMastered: progress.mastered && !wasMastered,
        pointsEarned: pointsEarned
    };
}

/**
 * Check if a topic is mastered
 */
export function isTopicMastered(topicId) {
    const progress = gameState.topics[topicId];
    return progress ? progress.mastered : false;
}

/**
 * Get mastery progress for a topic
 */
export function getTopicStreak(topicId) {
    const progress = gameState.topics[topicId];
    return progress ? progress.streak : 0;
}

/**
 * Count mastered topics for a region
 */
export function countMasteredTopics(topicIds) {
    return topicIds.filter(id => isTopicMastered(id)).length;
}

/**
 * Check if all topics in a list are mastered
 */
export function areAllTopicsMastered(topicIds) {
    return topicIds.every(id => isTopicMastered(id));
}

// ============================================
// SELLO MANAGEMENT
// ============================================

/**
 * Collect a sello for a region
 */
export function collectSello(regionId) {
    if (!gameState.sellos[regionId]) {
        gameState.sellos[regionId] = true;
        // Bonus points for sello
        addPoints(100);
        saveToStorage();
        return true;
    }
    return false;
}

/**
 * Check if a sello has been collected
 */
export function hasSello(regionId) {
    return gameState.sellos[regionId] === true;
}

/**
 * Count collected sellos
 */
export function countSellos() {
    return Object.values(gameState.sellos).filter(v => v).length;
}

/**
 * Check if all sellos are collected
 */
export function hasAllSellos() {
    return countSellos() === 6;
}

// ============================================
// REGION/NAVIGATION STATE
// ============================================

/**
 * Set current region
 */
export function setCurrentRegion(regionId) {
    gameState.currentRegion = regionId;
    saveToStorage();
}

/**
 * Set current topic
 */
export function setCurrentTopic(topicId) {
    gameState.currentTopic = topicId;
    saveToStorage();
}

/**
 * Get current region
 */
export function getCurrentRegion() {
    return gameState.currentRegion;
}

/**
 * Get current topic
 */
export function getCurrentTopic() {
    return gameState.currentTopic;
}

// ============================================
// INTRO/COMPLETION FLAGS
// ============================================

/**
 * Mark intro as seen
 */
export function markIntroSeen() {
    gameState.hasSeenIntro = true;
    saveToStorage();
}

/**
 * Check if intro was seen
 */
export function hasSeenIntro() {
    return gameState.hasSeenIntro;
}

/**
 * Mark game as completed
 */
export function markGameCompleted() {
    gameState.gameCompleted = true;
    saveToStorage();
}

/**
 * Check if game is completed
 */
export function isGameCompleted() {
    return gameState.gameCompleted;
}

// ============================================
// STATISTICS
// ============================================

/**
 * Get game statistics
 */
export function getStats() {
    return { ...gameState.stats };
}

/**
 * Update play time
 */
export function updatePlayTime(seconds) {
    gameState.stats.playTime += seconds;
    saveToStorage();
}

// ============================================
// REGION AVAILABILITY
// ============================================

/**
 * Check if a region is available to play
 * Regions unlock sequentially
 */
export function isRegionAvailable(regionId) {
    const regionOrder = ['saint-jean', 'pamplona', 'burgos', 'leon', 'ponferrada', 'santiago'];
    const regionIndex = regionOrder.indexOf(regionId);

    if (regionIndex === 0) return true; // First region always available

    // Check if previous region has been completed (has sello)
    const previousRegion = regionOrder[regionIndex - 1];
    return hasSello(previousRegion);
}

/**
 * Check if a region is completed (all topics mastered)
 */
export function isRegionCompleted(regionId, topicIds) {
    return areAllTopicsMastered(topicIds);
}

export {
    MASTERY_THRESHOLD
};
