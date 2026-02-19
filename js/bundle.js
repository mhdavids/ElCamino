/**
 * El Camino - MBA AP Spanish Language Adventure
 * Bundled JavaScript - All modules combined
 */

// ============================================
// FIREBASE CONFIGURATION
// ============================================

const firebaseConfig = {
    apiKey: "AIzaSyB-LVIUaDV12XX4nbWEdz6LxDSeawBzKU8",
    authDomain: "the-hill-leaderboard.firebaseapp.com",
    databaseURL: "https://the-hill-leaderboard-default-rtdb.firebaseio.com",
    projectId: "the-hill-leaderboard",
    storageBucket: "the-hill-leaderboard.appspot.com",
    messagingSenderId: "1098765432",
    appId: "1:1098765432:web:elcamino"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// ============================================
// AUTH MODULE
// ============================================

const Auth = {
    currentUser: null,
    allowedDomain: 'montgomerybell.edu',

    init() {
        // Listen for auth state changes
        firebase.auth().onAuthStateChanged((user) => {
            this.currentUser = user;
            this.updateUI(user);
        });

        // Set up event listeners
        const signInBtn = document.getElementById('google-sign-in-btn');
        const signOutBtn = document.getElementById('sign-out-btn');

        if (signInBtn) {
            signInBtn.addEventListener('click', () => this.signInWithGoogle());
        }
        if (signOutBtn) {
            signOutBtn.addEventListener('click', () => this.signOut());
        }
    },

    async signInWithGoogle() {
        const provider = new firebase.auth.GoogleAuthProvider();
        provider.setCustomParameters({
            hd: this.allowedDomain // Restrict to MBA domain
        });

        try {
            const result = await firebase.auth().signInWithPopup(provider);
            const user = result.user;

            // Verify email domain
            if (!user.email.endsWith('@' + this.allowedDomain)) {
                await this.signOut();
                alert('Please sign in with your @montgomerybell.edu account.');
                return null;
            }

            console.log('Signed in as:', user.displayName);
            return user;
        } catch (error) {
            console.error('Sign-in error:', error);
            if (error.code !== 'auth/popup-closed-by-user') {
                alert('Sign-in failed. Please use your @montgomerybell.edu account.');
            }
            return null;
        }
    },

    async signOut() {
        try {
            await firebase.auth().signOut();
            console.log('Signed out');
        } catch (error) {
            console.error('Sign-out error:', error);
        }
    },

    updateUI(user) {
        const signedOutSection = document.getElementById('auth-signed-out');
        const signedInSection = document.getElementById('auth-signed-in');
        const userDisplayName = document.getElementById('user-display-name');
        const mapUserName = document.getElementById('map-user-name');

        if (user) {
            // User is signed in
            if (signedOutSection) signedOutSection.classList.add('hidden');
            if (signedInSection) signedInSection.classList.remove('hidden');

            // Extract first name from display name
            const firstName = user.displayName ? user.displayName.split(' ')[0] : 'Peregrino';
            if (userDisplayName) userDisplayName.textContent = firstName;
            if (mapUserName) mapUserName.textContent = firstName;
        } else {
            // User is signed out
            if (signedOutSection) signedOutSection.classList.remove('hidden');
            if (signedInSection) signedInSection.classList.add('hidden');
            if (userDisplayName) userDisplayName.textContent = 'Peregrino';
            if (mapUserName) mapUserName.textContent = 'Peregrino';
        }
    },

    getUser() {
        return this.currentUser;
    },

    isSignedIn() {
        return this.currentUser !== null;
    },

    getUserId() {
        return this.currentUser ? this.currentUser.uid : null;
    },

    getUserName() {
        if (!this.currentUser) return 'Peregrino';
        return this.currentUser.displayName ? this.currentUser.displayName.split(' ')[0] : 'Peregrino';
    }
};

// ============================================
// LEADERBOARD MODULE
// ============================================

const Leaderboard = {
    dbRef: null,

    init() {
        this.dbRef = firebase.database().ref('elcamino-leaderboard');
        this.setupEventListeners();
    },

    setupEventListeners() {
        const submitScoreBtn = document.getElementById('submit-score-btn');
        const leaderboardSubmitBtn = document.getElementById('leaderboard-submit-btn');

        if (submitScoreBtn) {
            submitScoreBtn.addEventListener('click', () => this.submitScore());
        }
        if (leaderboardSubmitBtn) {
            leaderboardSubmitBtn.addEventListener('click', () => this.submitScore());
        }
    },

    async loadLeaderboard() {
        const listContainer = document.getElementById('leaderboard-list');
        const yourScoreEl = document.getElementById('leaderboard-your-score');

        if (yourScoreEl) {
            yourScoreEl.textContent = Game.getPoints();
        }

        if (!listContainer) return;

        listContainer.innerHTML = '<div class="leaderboard-loading">Loading scores...</div>';

        try {
            const snapshot = await this.dbRef.orderByChild('score').limitToLast(20).once('value');
            const entries = [];

            snapshot.forEach((child) => {
                entries.push({ key: child.key, ...child.val() });
            });

            // Sort by score descending
            entries.sort((a, b) => b.score - a.score);

            if (entries.length === 0) {
                listContainer.innerHTML = '<div class="leaderboard-empty">No scores yet. Be the first!</div>';
                return;
            }

            listContainer.innerHTML = entries.map((entry, index) => `
                <div class="leaderboard-entry ${Auth.getUserId() === entry.userId ? 'your-entry' : ''}">
                    <span class="leaderboard-rank">${index + 1}</span>
                    <span class="leaderboard-name">${this.escapeHtml(entry.name)}</span>
                    <span class="leaderboard-points">${entry.score} pts</span>
                </div>
            `).join('');

        } catch (error) {
            console.error('Failed to load leaderboard:', error);
            listContainer.innerHTML = '<div class="leaderboard-error">Failed to load scores</div>';
        }
    },

    async submitScore() {
        if (!Auth.isSignedIn()) {
            alert('Please sign in to submit your score.');
            return;
        }

        const score = Game.getPoints();
        const userId = Auth.getUserId();
        const name = Auth.getUserName();

        try {
            // Check if user already has a score
            const existingSnapshot = await this.dbRef.orderByChild('userId').equalTo(userId).once('value');

            if (existingSnapshot.exists()) {
                // Update existing score if new one is higher
                let updated = false;
                existingSnapshot.forEach((child) => {
                    if (score > child.val().score) {
                        child.ref.update({ score, name, timestamp: Date.now() });
                        updated = true;
                    }
                });
                if (updated) {
                    alert('Score updated!');
                } else {
                    alert('Your previous score was higher.');
                }
            } else {
                // Add new score
                await this.dbRef.push({
                    userId,
                    name,
                    score,
                    timestamp: Date.now()
                });
                alert('Score submitted!');
            }

            // Reload leaderboard
            this.loadLeaderboard();

        } catch (error) {
            console.error('Failed to submit score:', error);
            alert('Failed to submit score. Please try again.');
        }
    },

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
};

// ============================================
// GAME ENGINE - game.js
// ============================================

const STORAGE_KEY = 'elcamino_save';
const MASTERY_THRESHOLD = 5;

function createNewGameState() {
    return {
        version: 1,
        created: Date.now(),
        lastPlayed: Date.now(),
        currentRegion: null,
        currentTopic: null,
        sellos: {
            'saint-jean': false,
            'pamplona': false,
            'burgos': false,
            'leon': false,
            'ponferrada': false,
            'santiago': false
        },
        topics: {},
        points: 0,
        stats: {
            totalProblemsAttempted: 0,
            totalProblemsCorrect: 0,
            totalTopicsMastered: 0,
            playTime: 0
        },
        hasSeenIntro: false,
        gameCompleted: false
    };
}

let gameState = null;

const Game = {
    MASTERY_THRESHOLD,

    initGame() {
        const saved = this.loadFromStorage();
        if (saved) {
            gameState = saved;
            gameState.lastPlayed = Date.now();
        } else {
            gameState = createNewGameState();
        }
        return gameState;
    },

    newGame() {
        gameState = createNewGameState();
        this.saveToStorage();
        return gameState;
    },

    getState() {
        return gameState;
    },

    hasSavedGame() {
        try {
            return localStorage.getItem(STORAGE_KEY) !== null;
        } catch (e) {
            return false;
        }
    },

    saveToStorage() {
        try {
            gameState.lastPlayed = Date.now();
            localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
            return true;
        } catch (e) {
            console.error('Failed to save game:', e);
            return false;
        }
    },

    loadFromStorage() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) return JSON.parse(saved);
        } catch (e) {
            console.error('Failed to load game:', e);
        }
        return null;
    },

    clearSave() {
        try {
            localStorage.removeItem(STORAGE_KEY);
            return true;
        } catch (e) {
            return false;
        }
    },

    addPoints(amount) {
        gameState.points += amount;
        this.saveToStorage();
        return gameState.points;
    },

    getPoints() {
        return gameState.points;
    },

    getTopicProgress(topicId) {
        if (!gameState.topics[topicId]) {
            gameState.topics[topicId] = {
                mastered: false,
                streak: 0,
                attempts: 0,
                correctAnswers: 0
            };
        }
        return gameState.topics[topicId];
    },

    recordAnswer(topicId, isCorrect) {
        const progress = this.getTopicProgress(topicId);
        const wasMastered = progress.mastered;
        let pointsEarned = 0;

        progress.attempts++;
        gameState.stats.totalProblemsAttempted++;

        if (isCorrect) {
            progress.streak++;
            progress.correctAnswers++;
            gameState.stats.totalProblemsCorrect++;
            pointsEarned = 10 + (progress.streak - 1) * 5;
            this.addPoints(pointsEarned);

            if (progress.streak >= MASTERY_THRESHOLD && !progress.mastered) {
                progress.mastered = true;
                gameState.stats.totalTopicsMastered++;
                this.addPoints(50);
                pointsEarned += 50;
            }
        } else {
            progress.streak = 0;
        }

        this.saveToStorage();

        return {
            correct: isCorrect,
            streak: progress.streak,
            mastered: progress.mastered,
            justMastered: progress.mastered && !wasMastered,
            pointsEarned
        };
    },

    isTopicMastered(topicId) {
        const progress = gameState.topics[topicId];
        return progress ? progress.mastered : false;
    },

    getTopicStreak(topicId) {
        const progress = gameState.topics[topicId];
        return progress ? progress.streak : 0;
    },

    countMasteredTopics(topicIds) {
        return topicIds.filter(id => this.isTopicMastered(id)).length;
    },

    areAllTopicsMastered(topicIds) {
        return topicIds.every(id => this.isTopicMastered(id));
    },

    collectSello(regionId) {
        if (!gameState.sellos[regionId]) {
            gameState.sellos[regionId] = true;
            this.addPoints(100);
            this.saveToStorage();
            return true;
        }
        return false;
    },

    hasSello(regionId) {
        return gameState.sellos[regionId] === true;
    },

    countSellos() {
        return Object.values(gameState.sellos).filter(v => v).length;
    },

    hasAllSellos() {
        return this.countSellos() === 6;
    },

    setCurrentRegion(regionId) {
        gameState.currentRegion = regionId;
        this.saveToStorage();
    },

    setCurrentTopic(topicId) {
        gameState.currentTopic = topicId;
        this.saveToStorage();
    },

    getCurrentRegion() {
        return gameState.currentRegion;
    },

    getCurrentTopic() {
        return gameState.currentTopic;
    },

    markIntroSeen() {
        gameState.hasSeenIntro = true;
        this.saveToStorage();
    },

    hasSeenIntro() {
        return gameState.hasSeenIntro;
    },

    markGameCompleted() {
        gameState.gameCompleted = true;
        this.saveToStorage();
    },

    isGameCompleted() {
        return gameState.gameCompleted;
    },

    getStats() {
        return { ...gameState.stats };
    },

    isRegionAvailable(regionId) {
        const regionOrder = ['saint-jean', 'pamplona', 'burgos', 'leon', 'ponferrada', 'santiago'];
        const regionIndex = regionOrder.indexOf(regionId);
        if (regionIndex === 0) return true;
        const previousRegion = regionOrder[regionIndex - 1];
        return this.hasSello(previousRegion);
    }
};

// ============================================
// CONTENT - locations.js
// ============================================

const regions = {
    'saint-jean': {
        id: 'saint-jean',
        name: 'Saint-Jean-Pied-de-Port',
        unit: 1,
        unitName: 'Las familias y las comunidades',
        icon: '🏔️',
        selloSymbol: '🐚',
        description: `
            <p>You stand at the foot of the Pyrenees, in the ancient town of Saint-Jean-Pied-de-Port.
            This is where countless pilgrims have begun their journey across Spain for over a thousand years.</p>
            <p>As you walked through the doors of the Carter Building moments ago, you found yourself here instead—
            at the starting point of El Camino de Santiago. The only way home is forward.</p>
            <p>In this first stage, you will explore themes of <strong>family, community, and belonging</strong>—
            the bonds that connect us across cultures and languages.</p>
        `,
        selloMessage: 'You have taken your first steps on El Camino, learning about families and communities across the Spanish-speaking world. Your credential receives its first sello.',
        topics: [
            { id: '1.1', name: 'Family Structure and Roles' },
            { id: '1.2', name: 'Traditions and Celebrations' },
            { id: '1.3', name: 'Community and Neighborhood' },
            { id: '1.4', name: 'Citizenship and Social Responsibility' },
            { id: '1.5', name: 'Vocabulary: La familia y la comunidad' },
            { id: '1.6', name: 'Grammar: Present Tense and Ser vs. Estar' }
        ]
    },
    'pamplona': {
        id: 'pamplona',
        name: 'Pamplona',
        unit: 2,
        unitName: 'Las identidades personales y públicas',
        icon: '🐂',
        selloSymbol: '🐂',
        description: `
            <p>The streets of Pamplona stretch before you, famous for the Running of the Bulls and the vibrant
            Festival of San Fermín. This city pulses with questions of identity—who we are, who we show the world.</p>
            <p>Here you will explore the themes of <strong>personal and public identity</strong>.</p>
        `,
        selloMessage: 'In Pamplona, you have explored the depths of personal and public identity. Another sello marks your credential.',
        topics: [
            { id: '2.1', name: 'Personal Identity and Self-Expression' },
            { id: '2.2', name: 'National and Regional Identities' },
            { id: '2.3', name: 'Language and Identity' },
            { id: '2.4', name: 'Heroes and Historical Figures' },
            { id: '2.5', name: 'Vocabulary: La identidad' },
            { id: '2.6', name: 'Grammar: Preterite vs. Imperfect' }
        ]
    },
    'burgos': {
        id: 'burgos',
        name: 'Burgos',
        unit: 3,
        unitName: 'La belleza y la estética',
        icon: '⛪',
        selloSymbol: '🎨',
        description: `
            <p>The magnificent Gothic cathedral of Burgos rises before you. In Burgos, you will contemplate
            <strong>beauty and aesthetics</strong>—how art, architecture, literature, and music reflect our world.</p>
        `,
        selloMessage: 'Beneath the soaring arches of Burgos Cathedral, you have discovered beauty in Spanish and Latin American arts.',
        topics: [
            { id: '3.1', name: 'Visual Arts and Architecture' },
            { id: '3.2', name: 'Literature and Poetry' },
            { id: '3.3', name: 'Music and Performing Arts' },
            { id: '3.4', name: 'Fashion and Design' },
            { id: '3.5', name: 'Vocabulary: El arte y la belleza' },
            { id: '3.6', name: 'Grammar: Subjunctive Mood' }
        ]
    },
    'leon': {
        id: 'leon',
        name: 'León',
        unit: 4,
        unitName: 'La ciencia y la tecnología',
        icon: '🦁',
        selloSymbol: '🔬',
        description: `
            <p>León bridges past and future. Here you will explore <strong>science and technology</strong>
            in the Spanish-speaking world.</p>
        `,
        selloMessage: 'In León, you have mastered the language of science and technology.',
        topics: [
            { id: '4.1', name: 'Scientific Discoveries and Innovations' },
            { id: '4.2', name: 'Technology in Daily Life' },
            { id: '4.3', name: 'Healthcare and Medicine' },
            { id: '4.4', name: 'Ethics and Future of Technology' },
            { id: '4.5', name: 'Vocabulary: La ciencia y la tecnología' },
            { id: '4.6', name: 'Grammar: Future and Conditional Tenses' }
        ]
    },
    'ponferrada': {
        id: 'ponferrada',
        name: 'Ponferrada',
        unit: 5,
        unitName: 'La vida contemporánea',
        icon: '🏰',
        selloSymbol: '🎭',
        description: `
            <p>The Templar Castle of Ponferrada looms on the hillside. Here you will examine
            <strong>contemporary life</strong>—education, careers, leisure, and daily existence.</p>
        `,
        selloMessage: 'Among the towers of the Templar fortress, you have learned the vocabulary of contemporary life.',
        topics: [
            { id: '5.1', name: 'Education and Career' },
            { id: '5.2', name: 'Entertainment and Leisure' },
            { id: '5.3', name: 'Travel and Tourism' },
            { id: '5.4', name: 'Food and Cuisine' },
            { id: '5.5', name: 'Vocabulary: La vida diaria' },
            { id: '5.6', name: 'Grammar: Commands and Imperatives' }
        ]
    },
    'santiago': {
        id: 'santiago',
        name: 'Santiago de Compostela',
        unit: 6,
        unitName: 'Los desafíos mundiales',
        icon: '🐚',
        selloSymbol: '🌍',
        description: `
            <p>At last—the spires of the Cathedral of Santiago de Compostela rise before you.
            But the final stage demands that you confront the <strong>global challenges</strong> facing our world.</p>
        `,
        selloMessage: '¡Buen Camino! You have reached Santiago and confronted global challenges. The way home is open.',
        topics: [
            { id: '6.1', name: 'Environmental Issues' },
            { id: '6.2', name: 'Social and Economic Inequality' },
            { id: '6.3', name: 'Human Rights and Peace' },
            { id: '6.4', name: 'Population and Demographics' },
            { id: '6.5', name: 'Vocabulary: Los desafíos globales' },
            { id: '6.6', name: 'Grammar: Perfect Tenses and Review' }
        ]
    }
};

const Locations = {
    getRegion(regionId) {
        return regions[regionId] || null;
    },
    getAllRegions() {
        return Object.values(regions);
    },
    getRegionIds() {
        return Object.keys(regions);
    },
    getTopicsForRegion(regionId) {
        const region = regions[regionId];
        return region ? region.topics : [];
    }
};

// ============================================
// CONTENT - lessons.js (abbreviated for bundle)
// ============================================

const lessons = {
    '1.1': {
        id: '1.1',
        title: 'Family Structure and Roles',
        content: `
            <h3>La Estructura Familiar</h3>
            <p>The family is the foundation of society in Spanish-speaking cultures.</p>
            <div class="vocab-box">
                <strong>Vocabulario Esencial:</strong>
                <ul>
                    <li><span class="spanish-text">los padres</span> - parents</li>
                    <li><span class="spanish-text">los hijos</span> - children</li>
                    <li><span class="spanish-text">los abuelos</span> - grandparents</li>
                    <li><span class="spanish-text">los tíos</span> - aunts and uncles</li>
                    <li><span class="spanish-text">los primos</span> - cousins</li>
                </ul>
            </div>
            <div class="culture-box">
                <div class="culture-header">Cultural Insight</div>
                <p>In Hispanic culture, <span class="spanish-text">la familia</span> extends beyond blood relatives.
                Godparents (<span class="spanish-text">padrinos</span>) are considered part of the family.</p>
            </div>
        `
    },
    '1.2': {
        id: '1.2',
        title: 'Traditions and Celebrations',
        content: `
            <h3>Las Tradiciones y Las Celebraciones</h3>
            <p>Spanish-speaking cultures are rich with traditions and celebrations.</p>
            <div class="vocab-box">
                <strong>Vocabulario:</strong>
                <ul>
                    <li><span class="spanish-text">la quinceañera</span> - 15th birthday celebration</li>
                    <li><span class="spanish-text">el Día de los Muertos</span> - Day of the Dead</li>
                    <li><span class="spanish-text">la Nochebuena</span> - Christmas Eve</li>
                </ul>
            </div>
        `
    },
    '1.3': { id: '1.3', title: 'Community and Neighborhood', content: '<h3>La Comunidad y El Barrio</h3><p>The neighborhood is often an extension of the family in Hispanic cultures.</p>' },
    '1.4': { id: '1.4', title: 'Citizenship and Social Responsibility', content: '<h3>La Ciudadanía</h3><p>Being a good citizen involves participating in civic life.</p>' },
    '1.5': { id: '1.5', title: 'Vocabulary: La familia y la comunidad', content: '<h3>Vocabulario Completo</h3><p>Master these essential vocabulary words.</p>' },
    '1.6': { id: '1.6', title: 'Grammar: Present Tense and Ser vs. Estar', content: '<h3>El Tiempo Presente</h3><p>The present tense describes actions happening now.</p>' },
    '2.1': { id: '2.1', title: 'Personal Identity', content: '<h3>La Identidad Personal</h3><p>Who are we? How do we define ourselves?</p>' },
    '2.2': { id: '2.2', title: 'National and Regional Identities', content: '<h3>Identidades Nacionales</h3><p>Each region has its unique identity.</p>' },
    '2.3': { id: '2.3', title: 'Language and Identity', content: '<h3>El Idioma y La Identidad</h3><p>Language shapes how we express our identity.</p>' },
    '2.4': { id: '2.4', title: 'Heroes and Historical Figures', content: '<h3>Héroes y Figuras Históricas</h3><p>Every culture has its heroes.</p>' },
    '2.5': { id: '2.5', title: 'Vocabulary: La identidad', content: '<h3>Vocabulario</h3><p>Identity vocabulary.</p>' },
    '2.6': { id: '2.6', title: 'Grammar: Preterite vs. Imperfect', content: '<h3>Pretérito vs. Imperfecto</h3><p>Two main past tenses in Spanish.</p>' },
    '3.1': { id: '3.1', title: 'Visual Arts and Architecture', content: '<h3>Las Artes Visuales</h3><p>Rich artistic heritage.</p>' },
    '3.2': { id: '3.2', title: 'Literature and Poetry', content: '<h3>La Literatura</h3><p>From Cervantes to García Márquez.</p>' },
    '3.3': { id: '3.3', title: 'Music and Performing Arts', content: '<h3>La Música</h3><p>From flamenco to reggaetón.</p>' },
    '3.4': { id: '3.4', title: 'Fashion and Design', content: '<h3>La Moda</h3><p>Fashion and design.</p>' },
    '3.5': { id: '3.5', title: 'Vocabulary: El arte', content: '<h3>Vocabulario</h3><p>Art vocabulary.</p>' },
    '3.6': { id: '3.6', title: 'Grammar: Subjunctive Mood', content: '<h3>El Subjuntivo</h3><p>Express doubt, desire, emotion.</p>' },
    '4.1': { id: '4.1', title: 'Scientific Discoveries', content: '<h3>Descubrimientos</h3><p>Scientific contributions.</p>' },
    '4.2': { id: '4.2', title: 'Technology in Daily Life', content: '<h3>La Tecnología</h3><p>Technology shapes daily life.</p>' },
    '4.3': { id: '4.3', title: 'Healthcare and Medicine', content: '<h3>La Salud</h3><p>Healthcare systems.</p>' },
    '4.4': { id: '4.4', title: 'Ethics and Technology', content: '<h3>La Ética</h3><p>Ethical implications.</p>' },
    '4.5': { id: '4.5', title: 'Vocabulary: La ciencia', content: '<h3>Vocabulario</h3><p>Science vocabulary.</p>' },
    '4.6': { id: '4.6', title: 'Grammar: Future and Conditional', content: '<h3>El Futuro</h3><p>Future and conditional tenses.</p>' },
    '5.1': { id: '5.1', title: 'Education and Career', content: '<h3>La Educación</h3><p>Educational systems.</p>' },
    '5.2': { id: '5.2', title: 'Entertainment and Leisure', content: '<h3>El Entretenimiento</h3><p>Free time activities.</p>' },
    '5.3': { id: '5.3', title: 'Travel and Tourism', content: '<h3>Los Viajes</h3><p>Travel vocabulary.</p>' },
    '5.4': { id: '5.4', title: 'Food and Cuisine', content: '<h3>La Comida</h3><p>Culinary traditions.</p>' },
    '5.5': { id: '5.5', title: 'Vocabulary: La vida diaria', content: '<h3>Vocabulario</h3><p>Daily life vocabulary.</p>' },
    '5.6': { id: '5.6', title: 'Grammar: Commands', content: '<h3>Los Mandatos</h3><p>Commands and imperatives.</p>' },
    '6.1': { id: '6.1', title: 'Environmental Issues', content: '<h3>Problemas Ambientales</h3><p>Environmental challenges.</p>' },
    '6.2': { id: '6.2', title: 'Social and Economic Inequality', content: '<h3>La Desigualdad</h3><p>Inequality issues.</p>' },
    '6.3': { id: '6.3', title: 'Human Rights and Peace', content: '<h3>Los Derechos Humanos</h3><p>Human rights.</p>' },
    '6.4': { id: '6.4', title: 'Population and Demographics', content: '<h3>La Población</h3><p>Demographic trends.</p>' },
    '6.5': { id: '6.5', title: 'Vocabulary: Los desafíos', content: '<h3>Vocabulario</h3><p>Challenge vocabulary.</p>' },
    '6.6': { id: '6.6', title: 'Grammar: Perfect Tenses', content: '<h3>Los Tiempos Perfectos</h3><p>Perfect tenses.</p>' }
};

const Lessons = {
    getLesson(topicId) {
        return lessons[topicId] || null;
    }
};

// ============================================
// CONTENT - puzzles.js
// ============================================

const puzzles = [
    // Topic 1.1
    { topic: '1.1', type: 'multiple_choice', stem: '¿Cómo se dice "grandparents" en español?', choices: ['los padres', 'los abuelos', 'los tíos', 'los primos'], correct: 1, explanation: '"Los abuelos" means grandparents.' },
    { topic: '1.1', type: 'multiple_choice', stem: 'Mi madre y mi padre son mis ___.', choices: ['hijos', 'padres', 'hermanos', 'abuelos'], correct: 1, explanation: '"Padres" means parents.' },
    { topic: '1.1', type: 'multiple_choice', stem: 'El hijo de mi tío es mi ___.', choices: ['hermano', 'primo', 'sobrino', 'nieto'], correct: 1, explanation: 'Tu tío\'s son is your primo (cousin).' },
    { topic: '1.1', type: 'multiple_choice', stem: '¿Quién es la hermana de mi madre?', choices: ['mi abuela', 'mi prima', 'mi tía', 'mi sobrina'], correct: 2, explanation: 'La hermana de tu madre es tu tía.' },
    { topic: '1.1', type: 'multiple_choice', stem: 'La hija de mi hermano es mi ___.', choices: ['prima', 'sobrina', 'nieta', 'ahijada'], correct: 1, explanation: 'La hija de tu hermano es tu sobrina (niece).' },

    // Topic 1.2
    { topic: '1.2', type: 'multiple_choice', stem: 'El Día de los Muertos se celebra en:', choices: ['octubre', 'noviembre', 'diciembre', 'enero'], correct: 1, explanation: 'El Día de los Muertos se celebra el 1 y 2 de noviembre.' },
    { topic: '1.2', type: 'multiple_choice', stem: '¿Qué es una quinceañera?', choices: ['A wedding', 'A girl\'s 15th birthday celebration', 'A graduation party', 'A religious confirmation'], correct: 1, explanation: 'La quinceañera es la celebración del cumpleaños número 15 de una chica.' },
    { topic: '1.2', type: 'multiple_choice', stem: 'En España, los niños reciben regalos el 6 de enero de:', choices: ['Papá Noel', 'el conejo de Pascua', 'los Reyes Magos', 'San Valentín'], correct: 2, explanation: 'Los Reyes Magos traen regalos el 6 de enero.' },
    { topic: '1.2', type: 'multiple_choice', stem: '"La Nochebuena" se refiere a:', choices: ['New Year\'s Eve', 'Christmas Eve', 'Halloween', 'Any special night'], correct: 1, explanation: 'La Nochebuena es Christmas Eve.' },
    { topic: '1.2', type: 'multiple_choice', stem: '¿Qué es el "pan de muerto"?', choices: ['Bread eaten on Day of the Dead', 'A sad poem', 'A funeral song', 'A type of flower'], correct: 0, explanation: 'El pan de muerto es pan dulce tradicional del Día de los Muertos.' },

    // Topic 1.3
    { topic: '1.3', type: 'multiple_choice', stem: '¿Cómo se dice "neighbor" en español?', choices: ['el barrio', 'el vecino', 'el pueblo', 'el edificio'], correct: 1, explanation: '"El vecino" means neighbor.' },
    { topic: '1.3', type: 'multiple_choice', stem: '¿Qué es "el paseo"?', choices: ['A shopping mall', 'An evening stroll through town', 'A type of dance', 'A formal dinner'], correct: 1, explanation: 'El paseo es la tradición de caminar por la plaza por la tarde.' },
    { topic: '1.3', type: 'multiple_choice', stem: 'El concepto de "la convivencia" se refiere a:', choices: ['Living alone', 'Living together harmoniously', 'Having a party', 'Going to school'], correct: 1, explanation: 'La convivencia es vivir juntos en armonía.' },

    // Topic 1.4
    { topic: '1.4', type: 'multiple_choice', stem: '¿Cómo se dice "rights" en español?', choices: ['los deberes', 'los derechos', 'las leyes', 'los votos'], correct: 1, explanation: '"Los derechos" means rights.' },
    { topic: '1.4', type: 'multiple_choice', stem: '"El voluntariado" significa:', choices: ['voting', 'volunteering', 'protesting', 'traveling'], correct: 1, explanation: 'El voluntariado es volunteer work.' },

    // Topic 1.5
    { topic: '1.5', type: 'multiple_choice', stem: '¿Cuál es el antónimo de "llevarse bien"?', choices: ['llevarse mal', 'llevarse mejor', 'llevarse poco', 'llevarse mucho'], correct: 0, explanation: '"Llevarse mal" es el opuesto de "llevarse bien".' },
    { topic: '1.5', type: 'multiple_choice', stem: '"Criar" significa:', choices: ['to cry', 'to raise (children)', 'to create', 'to believe'], correct: 1, explanation: '"Criar" means to raise children.' },
    { topic: '1.5', type: 'multiple_choice', stem: '"Reunirse" significa:', choices: ['to leave', 'to gather together', 'to argue', 'to forget'], correct: 1, explanation: '"Reunirse" means to gather together.' },

    // Topic 1.6
    { topic: '1.6', type: 'multiple_choice', stem: 'Yo ___ estudiante.', choices: ['soy', 'estoy', 'es', 'está'], correct: 0, explanation: 'Use "ser" for identity: "Yo soy estudiante".' },
    { topic: '1.6', type: 'multiple_choice', stem: 'Mi familia ___ en la casa.', choices: ['es', 'está', 'son', 'están'], correct: 3, explanation: 'Use "estar" for location: "Mi familia está en la casa."' },
    { topic: '1.6', type: 'multiple_choice', stem: 'Mi abuela ___ de México.', choices: ['es', 'está', 'son', 'están'], correct: 0, explanation: 'Use "ser" for origin.' },
    { topic: '1.6', type: 'multiple_choice', stem: 'Nosotros ___ muy contentos hoy.', choices: ['somos', 'estamos', 'es', 'están'], correct: 1, explanation: 'Use "estar" for emotions/conditions.' },
    { topic: '1.6', type: 'multiple_choice', stem: 'Mi hermano ___ alto, pero hoy ___ enfermo.', choices: ['es / está', 'está / es', 'es / es', 'está / está'], correct: 0, explanation: '"Es alto" (characteristic) pero "está enfermo" (condition).' },

    // Topic 2.1
    { topic: '2.1', type: 'multiple_choice', stem: '¿Cómo se dice "values" en español?', choices: ['los valores', 'las valoraciones', 'los válidos', 'las valencias'], correct: 0, explanation: '"Los valores" means values.' },
    { topic: '2.1', type: 'multiple_choice', stem: '"La autoestima" se refiere a:', choices: ['self-esteem', 'autobiography', 'automobile', 'automatic'], correct: 0, explanation: 'La autoestima es self-esteem.' },

    // Topic 2.2
    { topic: '2.2', type: 'multiple_choice', stem: '¿Cómo se dice "homeland" en español?', choices: ['la casa', 'la patria', 'el hogar', 'el país'], correct: 1, explanation: '"La patria" means homeland.' },
    { topic: '2.2', type: 'multiple_choice', stem: '"El mestizaje" se refiere a:', choices: ['A type of food', 'The mixing of cultures', 'A political system', 'A type of music'], correct: 1, explanation: 'El mestizaje es la mezcla de culturas.' },

    // Topic 2.3
    { topic: '2.3', type: 'multiple_choice', stem: '"Bilingüe" significa:', choices: ['speaking one language', 'speaking two languages', 'speaking many languages', 'not speaking'], correct: 1, explanation: 'Bilingüe = speaking two languages.' },
    { topic: '2.3', type: 'multiple_choice', stem: '¿Cómo dicen "bus" en el Caribe?', choices: ['autobús', 'camión', 'guagua', 'colectivo'], correct: 2, explanation: 'En el Caribe dicen "guagua" para bus.' },

    // Topic 2.4
    { topic: '2.4', type: 'multiple_choice', stem: 'Simón Bolívar es conocido como:', choices: ['El Conquistador', 'El Libertador', 'El Presidente', 'El Rey'], correct: 1, explanation: 'Simón Bolívar es "El Libertador".' },
    { topic: '2.4', type: 'multiple_choice', stem: 'Frida Kahlo es famosa por:', choices: ['Her novels', 'Her self-portraits', 'Her music', 'Her political leadership'], correct: 1, explanation: 'Frida Kahlo es famosa por sus autorretratos.' },

    // Topic 2.5
    { topic: '2.5', type: 'multiple_choice', stem: '"Orgulloso" significa:', choices: ['angry', 'proud', 'sad', 'tired'], correct: 1, explanation: 'Orgulloso = proud.' },
    { topic: '2.5', type: 'multiple_choice', stem: '"Pertenecer a" significa:', choices: ['to leave', 'to belong to', 'to pretend', 'to persist'], correct: 1, explanation: 'Pertenecer a = to belong to.' },

    // Topic 2.6
    { topic: '2.6', type: 'multiple_choice', stem: 'Ayer yo ___ al mercado. (ir)', choices: ['iba', 'fui', 'voy', 'iré'], correct: 1, explanation: 'Use preterite "fui" for completed action.' },
    { topic: '2.6', type: 'multiple_choice', stem: 'Cuando era niño, siempre ___ a la playa. (ir)', choices: ['fui', 'iba', 'voy', 'iré'], correct: 1, explanation: 'Use imperfect "iba" for habitual past actions.' },
    { topic: '2.6', type: 'multiple_choice', stem: 'Mientras mi madre ___ (cocinar), mi padre ___ (llegar) a casa.', choices: ['cocinaba / llegó', 'cocinó / llegaba', 'cocinaba / llegaba', 'cocinó / llegó'], correct: 0, explanation: 'Imperfect for ongoing action, preterite for interrupting action.' },

    // Topic 3.1
    { topic: '3.1', type: 'multiple_choice', stem: '¿Cómo se dice "painting" en español?', choices: ['la pintura', 'la pintada', 'el pintado', 'el pinto'], correct: 0, explanation: 'La pintura = painting.' },
    { topic: '3.1', type: 'multiple_choice', stem: 'Pablo Picasso creó el movimiento:', choices: ['Impresionismo', 'Cubismo', 'Realismo', 'Romanticismo'], correct: 1, explanation: 'Picasso creó el Cubismo.' },
    { topic: '3.1', type: 'multiple_choice', stem: 'Diego Rivera es famoso por sus:', choices: ['esculturas', 'murales', 'novelas', 'óperas'], correct: 1, explanation: 'Diego Rivera es famoso por sus murales.' },

    // Topics 3.2-3.6
    { topic: '3.2', type: 'multiple_choice', stem: 'Gabriel García Márquez es conocido por:', choices: ['el romanticismo', 'el realismo mágico', 'el naturalismo', 'el clasicismo'], correct: 1, explanation: 'García Márquez = realismo mágico.' },
    { topic: '3.3', type: 'multiple_choice', stem: 'El flamenco es originario de:', choices: ['México', 'Argentina', 'España', 'Cuba'], correct: 2, explanation: 'El flamenco viene de España.' },
    { topic: '3.4', type: 'multiple_choice', stem: '"La moda" significa:', choices: ['the mode', 'fashion', 'the mood', 'the model'], correct: 1, explanation: 'La moda = fashion.' },
    { topic: '3.5', type: 'multiple_choice', stem: '"Creativo" significa:', choices: ['critical', 'creative', 'crazy', 'cruel'], correct: 1, explanation: 'Creativo = creative.' },
    { topic: '3.6', type: 'multiple_choice', stem: 'Espero que tú ___ a la fiesta. (venir)', choices: ['vienes', 'vengas', 'vendrás', 'viniste'], correct: 1, explanation: 'After "espero que", use subjunctive: vengas.' },
    { topic: '3.6', type: 'multiple_choice', stem: 'Es importante que los estudiantes ___ español. (aprender)', choices: ['aprenden', 'aprendan', 'aprenderán', 'aprendieron'], correct: 1, explanation: 'After impersonal expressions, use subjunctive.' },

    // Topics 4.1-4.6
    { topic: '4.1', type: 'multiple_choice', stem: '"El invento" significa:', choices: ['the event', 'the invention', 'the investment', 'the inventory'], correct: 1, explanation: 'El invento = the invention.' },
    { topic: '4.5', type: 'multiple_choice', stem: '"Descubrir" significa:', choices: ['to describe', 'to discover', 'to discard', 'to discuss'], correct: 1, explanation: 'Descubrir = to discover.' },
    { topic: '4.6', type: 'multiple_choice', stem: 'Mañana nosotros ___ a España. (viajar)', choices: ['viajamos', 'viajábamos', 'viajaremos', 'viajamos'], correct: 2, explanation: 'Use future tense: viajaremos.' },

    // Topics 5.1-5.6
    { topic: '5.1', type: 'multiple_choice', stem: '"La carrera" puede significar:', choices: ['a car', 'a career or a race', 'a card', 'a care'], correct: 1, explanation: 'La carrera = career or race.' },
    { topic: '5.4', type: 'multiple_choice', stem: 'El plato típico de España con arroz y mariscos es:', choices: ['el taco', 'la paella', 'el ceviche', 'la empanada'], correct: 1, explanation: 'La paella es el plato típico valenciano.' },
    { topic: '5.6', type: 'multiple_choice', stem: '¡___ la tarea! (hacer - tú command)', choices: ['Hace', 'Haz', 'Hagas', 'Haces'], correct: 1, explanation: 'The tú command of hacer is "haz".' },

    // Topics 6.1-6.6
    { topic: '6.1', type: 'multiple_choice', stem: '"El cambio climático" significa:', choices: ['climate change', 'climate control', 'weather report', 'seasonal change'], correct: 0, explanation: 'El cambio climático = climate change.' },
    { topic: '6.2', type: 'multiple_choice', stem: '"La pobreza" significa:', choices: ['power', 'poverty', 'population', 'possibility'], correct: 1, explanation: 'La pobreza = poverty.' },
    { topic: '6.5', type: 'multiple_choice', stem: '"El desafío" significa:', choices: ['the disaster', 'the challenge', 'the desire', 'the design'], correct: 1, explanation: 'El desafío = the challenge.' },
    { topic: '6.6', type: 'multiple_choice', stem: 'Yo ___ el libro. (present perfect of leer)', choices: ['he leído', 'había leído', 'habré leído', 'hube leído'], correct: 0, explanation: 'Present perfect: he leído.' }
];

const Puzzles = {
    getPuzzlesForTopic(topicId) {
        return puzzles.filter(p => p.topic === topicId);
    },
    getTopicsWithPuzzles() {
        return [...new Set(puzzles.map(p => p.topic))].sort();
    },
    countPuzzlesForTopic(topicId) {
        return puzzles.filter(p => p.topic === topicId).length;
    }
};

// ============================================
// UI ENGINE - ui.js
// ============================================

let currentPuzzle = null;
let puzzleQueue = [];

const introStory = [
    "It's just another Tuesday at Montgomery Bell Academy...",
    "You tap your student ID against the reader and pull open the heavy metal doors of the Carter Building, heading to Spanish class.",
    "But something feels different. The hallway stretches longer than usual, the fluorescent lights flickering.",
    "You take another step—and the ground shifts beneath your feet.",
    "When you open your eyes, you're standing on a cobblestone path. Mountains rise in the distance.",
    "A weathered sign reads: 'Saint-Jean-Pied-de-Port — El Camino de Santiago'",
    "An old pilgrim approaches. 'The only way back,' she says, 'is forward. Complete El Camino.'",
    "She hands you a worn leather credential. 'Collect the sellos. Master the language. Find your way home.'"
];

const UI = {
    init() {
        this.setupEventListeners();
        this.updateContinueButton();
    },

    setupEventListeners() {
        document.getElementById('new-game-btn').addEventListener('click', () => this.startNewGame());
        document.getElementById('continue-btn').addEventListener('click', () => this.continueGame());
        document.getElementById('skip-intro-btn').addEventListener('click', () => this.skipIntro());

        document.querySelectorAll('.map-region').forEach(region => {
            region.addEventListener('click', () => {
                const regionId = region.dataset.region;
                if (!region.classList.contains('locked')) {
                    this.enterRegion(regionId);
                }
            });
        });

        document.getElementById('return-home-btn').addEventListener('click', () => this.returnHome());
        document.getElementById('view-leaderboard-btn').addEventListener('click', () => this.showScreen('leaderboard-screen'));
        document.getElementById('back-to-map-btn').addEventListener('click', () => this.showMap());
        document.getElementById('back-to-region-btn').addEventListener('click', () => this.backToRegion());
        document.getElementById('start-practice-btn').addEventListener('click', () => this.startPractice());
        document.getElementById('back-to-lesson-btn').addEventListener('click', () => this.backToLesson());
        document.getElementById('submit-text-btn').addEventListener('click', () => this.submitTextAnswer());
        document.getElementById('next-puzzle-btn').addEventListener('click', () => this.nextPuzzle());
        document.getElementById('text-answer').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.submitTextAnswer();
        });
        document.getElementById('claim-sello-btn').addEventListener('click', () => this.claimSello());
        document.getElementById('credits-btn').addEventListener('click', () => this.showScreen('title-screen'));
        document.getElementById('back-from-leaderboard').addEventListener('click', () => this.showMap());
    },

    updateContinueButton() {
        document.getElementById('continue-btn').disabled = !Game.hasSavedGame();
    },

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        document.getElementById(screenId).classList.add('active');
    },

    startNewGame() {
        Game.newGame();
        this.showIntro();
    },

    continueGame() {
        Game.initGame();
        if (Game.hasSeenIntro()) {
            this.showMap();
        } else {
            this.showIntro();
        }
    },

    showIntro() {
        this.showScreen('intro-screen');
        const textContainer = document.getElementById('intro-text');
        textContainer.innerHTML = '';

        introStory.forEach((line, index) => {
            setTimeout(() => {
                const p = document.createElement('p');
                p.textContent = line;
                textContainer.appendChild(p);
                if (index === introStory.length - 1) {
                    setTimeout(() => {
                        Game.markIntroSeen();
                        this.showMap();
                    }, 4000);
                }
            }, index * 2500);
        });
    },

    skipIntro() {
        Game.markIntroSeen();
        this.showMap();
    },

    showMap() {
        this.updateMapState();
        this.showScreen('map-screen');
    },

    updateMapState() {
        document.getElementById('sellos-collected').textContent = Game.countSellos();
        document.getElementById('total-points').textContent = Game.getPoints();

        document.querySelectorAll('.map-region').forEach(regionEl => {
            const regionId = regionEl.dataset.region;
            if (Game.isRegionAvailable(regionId)) {
                regionEl.classList.remove('locked');
                if (Game.hasSello(regionId)) {
                    regionEl.classList.add('completed');
                } else {
                    regionEl.classList.remove('completed');
                }
            } else {
                regionEl.classList.add('locked');
            }
        });

        const returnBtn = document.getElementById('return-home-btn');
        if (Game.hasAllSellos()) {
            returnBtn.classList.remove('hidden');
        } else {
            returnBtn.classList.add('hidden');
        }
    },

    enterRegion(regionId) {
        const region = Locations.getRegion(regionId);
        if (!region) return;

        Game.setCurrentRegion(regionId);
        document.getElementById('region-title').textContent = region.name;
        document.getElementById('region-description').innerHTML = region.description;

        const topicIds = region.topics.map(t => t.id);
        const mastered = Game.countMasteredTopics(topicIds);
        document.getElementById('topics-mastered').textContent = mastered;
        document.getElementById('topics-total').textContent = region.topics.length;

        const grid = document.getElementById('topics-grid');
        grid.innerHTML = '';
        region.topics.forEach(topic => {
            grid.appendChild(this.createTopicCard(topic));
        });

        this.showScreen('region-screen');
    },

    createTopicCard(topic) {
        const card = document.createElement('div');
        card.className = 'topic-card';
        const isMastered = Game.isTopicMastered(topic.id);
        if (isMastered) card.classList.add('mastered');
        const progress = Game.getTopicProgress(topic.id);
        const statusText = isMastered ? 'Mastered' : `${progress.streak}/${Game.MASTERY_THRESHOLD}`;
        card.innerHTML = `
            <div class="topic-info">
                <div class="topic-number">Topic ${topic.id}</div>
                <div class="topic-name">${topic.name}</div>
            </div>
            <div class="topic-status">${statusText}</div>
        `;
        card.addEventListener('click', () => this.openTopic(topic.id));
        return card;
    },

    backToRegion() {
        const regionId = Game.getCurrentRegion();
        if (regionId) {
            this.enterRegion(regionId);
        } else {
            this.showMap();
        }
    },

    openTopic(topicId) {
        const lesson = Lessons.getLesson(topicId);
        if (!lesson) return;
        Game.setCurrentTopic(topicId);
        document.getElementById('lesson-title').textContent = `${topicId}: ${lesson.title}`;
        document.getElementById('lesson-content').innerHTML = lesson.content;
        this.showScreen('lesson-screen');
    },

    backToLesson() {
        const topicId = Game.getCurrentTopic();
        if (topicId) {
            this.openTopic(topicId);
        } else {
            this.backToRegion();
        }
    },

    startPractice() {
        const topicId = Game.getCurrentTopic();
        if (!topicId) return;
        const topicPuzzles = Puzzles.getPuzzlesForTopic(topicId);
        if (!topicPuzzles || topicPuzzles.length === 0) {
            alert('No practice questions available for this topic yet. ¡Próximamente!');
            return;
        }
        puzzleQueue = this.shuffleArray([...topicPuzzles]);
        const lesson = Lessons.getLesson(topicId);
        document.getElementById('puzzle-topic-title').textContent = lesson ? lesson.title : `Topic ${topicId}`;
        this.updateStreakDisplay();
        document.getElementById('points-earned-display').textContent = '';
        this.showNextPuzzle();
        this.showScreen('puzzle-screen');
    },

    showNextPuzzle() {
        const topicId = Game.getCurrentTopic();
        if (Game.isTopicMastered(topicId)) {
            this.showMasteryComplete();
            return;
        }
        if (puzzleQueue.length === 0) {
            puzzleQueue = this.shuffleArray([...Puzzles.getPuzzlesForTopic(topicId)]);
        }
        currentPuzzle = puzzleQueue.shift();
        this.renderPuzzle(currentPuzzle);
    },

    renderPuzzle(puzzle) {
        document.getElementById('puzzle-feedback').classList.add('hidden');
        document.getElementById('puzzle-stem').innerHTML = puzzle.stem;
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
                btn.addEventListener('click', () => this.selectChoice(index));
                choicesContainer.appendChild(btn);
            });
        } else {
            choicesContainer.classList.add('hidden');
            inputArea.classList.remove('hidden');
            document.getElementById('text-answer').value = '';
            document.getElementById('text-answer').focus();
        }
    },

    selectChoice(index) {
        const choices = document.querySelectorAll('.puzzle-choice');
        choices.forEach(c => c.disabled = true);
        choices[index].classList.add('selected');
        const isCorrect = index === currentPuzzle.correct;
        this.checkAnswer(isCorrect, choices[index], choices[currentPuzzle.correct]);
    },

    submitTextAnswer() {
        const input = document.getElementById('text-answer');
        const userAnswer = input.value.trim().toLowerCase();
        if (!userAnswer) return;
        const correctAnswer = currentPuzzle.answer.toLowerCase();
        this.checkAnswer(userAnswer === correctAnswer);
    },

    checkAnswer(isCorrect, selectedEl = null, correctEl = null) {
        const topicId = Game.getCurrentTopic();
        const result = Game.recordAnswer(topicId, isCorrect);

        if (selectedEl) selectedEl.classList.add(isCorrect ? 'correct' : 'incorrect');
        if (correctEl && !isCorrect) correctEl.classList.add('correct');

        this.updateStreakDisplay();

        if (result.pointsEarned > 0) {
            const pointsDisplay = document.getElementById('points-earned-display');
            pointsDisplay.textContent = `+${result.pointsEarned} pts`;
        }
        document.getElementById('total-points').textContent = Game.getPoints();
        this.showFeedback(isCorrect, result);
    },

    showFeedback(isCorrect, result) {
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
        document.getElementById('next-puzzle-btn').textContent = result.justMastered ? 'Continuar' : 'Siguiente Pregunta';
    },

    nextPuzzle() {
        const topicId = Game.getCurrentTopic();
        if (Game.isTopicMastered(topicId)) {
            const regionId = Game.getCurrentRegion();
            const region = Locations.getRegion(regionId);
            if (region) {
                const topicIds = region.topics.map(t => t.id);
                if (Game.areAllTopicsMastered(topicIds) && !Game.hasSello(regionId)) {
                    this.showSelloScreen(regionId);
                    return;
                }
            }
            this.backToRegion();
        } else {
            this.showNextPuzzle();
        }
    },

    showMasteryComplete() {
        const feedbackArea = document.getElementById('puzzle-feedback');
        document.getElementById('feedback-result').className = 'correct';
        document.getElementById('feedback-result').textContent = '¡Ya Dominado!';
        document.getElementById('feedback-explanation').innerHTML = 'Ya has demostrado tu dominio de este tema.';
        document.getElementById('puzzle-stem').innerHTML = '';
        document.getElementById('puzzle-choices').innerHTML = '';
        document.getElementById('puzzle-input-area').classList.add('hidden');
        feedbackArea.classList.remove('hidden');
        document.getElementById('next-puzzle-btn').textContent = 'Volver';
    },

    updateStreakDisplay() {
        const topicId = Game.getCurrentTopic();
        const streak = Game.getTopicStreak(topicId);
        const container = document.getElementById('streak-dots');
        container.innerHTML = '';
        for (let i = 0; i < Game.MASTERY_THRESHOLD; i++) {
            const dot = document.createElement('div');
            dot.className = 'streak-dot';
            if (i < streak) dot.classList.add('filled');
            container.appendChild(dot);
        }
    },

    showSelloScreen(regionId) {
        const region = Locations.getRegion(regionId);
        if (!region) return;
        document.getElementById('sello-symbol').textContent = region.selloSymbol || '🐚';
        document.getElementById('sello-message').textContent = region.selloMessage || `Has completado ${region.name}. ¡Buen Camino!`;
        this.showScreen('sello-screen');
    },

    claimSello() {
        const regionId = Game.getCurrentRegion();
        Game.collectSello(regionId);
        if (Game.hasAllSellos()) {
            Game.markGameCompleted();
            this.showVictory();
        } else {
            this.showMap();
        }
    },

    showVictory() {
        const stats = Game.getStats();
        document.getElementById('total-problems-solved').textContent = stats.totalProblemsCorrect;
        document.getElementById('total-topics-mastered').textContent = stats.totalTopicsMastered;
        document.getElementById('victory-total-points').textContent = Game.getPoints();
        this.showScreen('victory-screen');
    },

    returnHome() {
        if (Game.hasAllSellos()) this.showVictory();
    },

    shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }
};

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('El Camino - MBA AP Spanish Language Adventure - Initializing...');

    // Initialize Firebase modules
    Auth.init();
    Leaderboard.init();

    // Initialize game
    Game.initGame();
    UI.init();
    UI.showScreen('title-screen');

    // Load leaderboard when viewing it
    document.getElementById('view-leaderboard-btn').addEventListener('click', () => {
        Leaderboard.loadLeaderboard();
    });

    console.log('Game initialized! ¡Buen Camino!');

    // Debug tools
    window.ElCaminoDebug = {
        Game, UI, Locations, Lessons, Puzzles, Auth, Leaderboard,
        resetGame: () => { Game.clearSave(); location.reload(); },
        getState: () => Game.getState(),
        grantAllSellos: () => {
            Locations.getRegionIds().forEach(id => Game.collectSello(id));
            console.log('All sellos granted!');
        }
    };
});
