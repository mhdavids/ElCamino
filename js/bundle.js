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
                alert('Por favor, inicia sesión con tu cuenta @montgomerybell.edu.');
                return null;
            }

            console.log('Signed in as:', user.displayName);
            return user;
        } catch (error) {
            console.error('Sign-in error:', error);
            if (error.code !== 'auth/popup-closed-by-user') {
                alert('Error al iniciar sesión. Por favor, usa tu cuenta @montgomerybell.edu.');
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
                listContainer.innerHTML = '<div class="leaderboard-empty">Aún no hay puntuaciones. ¡Sé el primero!</div>';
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
            listContainer.innerHTML = '<div class="leaderboard-error">Error al cargar las puntuaciones</div>';
        }
    },

    async submitScore() {
        if (!Auth.isSignedIn()) {
            alert('Por favor, inicia sesión para enviar tu puntuación.');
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
                    alert('¡Puntuación actualizada!');
                } else {
                    alert('Tu puntuación anterior era más alta.');
                }
            } else {
                // Add new score
                await this.dbRef.push({
                    userId,
                    name,
                    score,
                    timestamp: Date.now()
                });
                alert('¡Puntuación enviada!');
            }

            // Reload leaderboard
            this.loadLeaderboard();

        } catch (error) {
            console.error('Failed to submit score:', error);
            alert('Error al enviar la puntuación. Por favor, intenta de nuevo.');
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
            <p>Te encuentras al pie de los Pirineos, en la antigua ciudad de Saint-Jean-Pied-de-Port.
            Aquí es donde innumerables peregrinos han comenzado su viaje a través de España durante más de mil años.</p>
            <p>Hace unos momentos cruzaste las puertas del Carter Building y te encontraste aquí—
            en el punto de partida de El Camino de Santiago. La única manera de volver a casa es hacia adelante.</p>
            <p>En esta primera etapa, explorarás temas de <strong>familia, comunidad y pertenencia</strong>—
            los lazos que nos conectan a través de culturas e idiomas.</p>
        `,
        selloMessage: 'Has dado tus primeros pasos en El Camino, aprendiendo sobre las familias y comunidades del mundo hispanohablante. Tu credencial recibe su primer sello.',
        topics: [
            { id: '1.1', name: 'La estructura familiar' },
            { id: '1.2', name: 'Tradiciones y celebraciones' },
            { id: '1.3', name: 'La comunidad y el barrio' },
            { id: '1.4', name: 'Ciudadanía y responsabilidad social' },
            { id: '1.5', name: 'Vocabulario: La familia y la comunidad' },
            { id: '1.6', name: 'Gramática: Ser vs. Estar' }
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
            <p>Las calles de Pamplona se extienden ante ti, famosas por los Sanfermines y el encierro de toros.
            Esta ciudad vibra con preguntas de identidad—quiénes somos, quiénes mostramos al mundo.</p>
            <p>Aquí explorarás los temas de <strong>la identidad personal y pública</strong>.</p>
        `,
        selloMessage: 'En Pamplona, has explorado las profundidades de la identidad personal y pública. Otro sello marca tu credencial.',
        topics: [
            { id: '2.1', name: 'La identidad personal' },
            { id: '2.2', name: 'Identidades nacionales y regionales' },
            { id: '2.3', name: 'El lenguaje y la identidad' },
            { id: '2.4', name: 'Héroes y figuras históricas' },
            { id: '2.5', name: 'Vocabulario: La identidad' },
            { id: '2.6', name: 'Gramática: Pretérito vs. Imperfecto' }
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
            <p>La magnífica catedral gótica de Burgos se alza ante ti. En Burgos, contemplarás
            <strong>la belleza y la estética</strong>—cómo el arte, la arquitectura, la literatura y la música reflejan nuestro mundo.</p>
        `,
        selloMessage: 'Bajo los arcos majestuosos de la Catedral de Burgos, has descubierto la belleza en las artes hispanas y latinoamericanas.',
        topics: [
            { id: '3.1', name: 'Las artes visuales y la arquitectura' },
            { id: '3.2', name: 'La literatura y la poesía' },
            { id: '3.3', name: 'La música y las artes escénicas' },
            { id: '3.4', name: 'La moda y el diseño' },
            { id: '3.5', name: 'Vocabulario: El arte y la belleza' },
            { id: '3.6', name: 'Gramática: El subjuntivo' }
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
            <p>León conecta el pasado con el futuro. Aquí explorarás <strong>la ciencia y la tecnología</strong>
            en el mundo hispanohablante—los avances, los desafíos éticos y el impacto en la sociedad.</p>
        `,
        selloMessage: 'En León, has dominado el lenguaje de la ciencia y la tecnología.',
        topics: [
            { id: '4.1', name: 'Descubrimientos e innovaciones' },
            { id: '4.2', name: 'La tecnología en la vida diaria' },
            { id: '4.3', name: 'La salud y la medicina' },
            { id: '4.4', name: 'La ética y la tecnología' },
            { id: '4.5', name: 'Vocabulario: La ciencia y la tecnología' },
            { id: '4.6', name: 'Gramática: El futuro y el condicional' }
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
            <p>El Castillo Templario de Ponferrada se alza en la colina. Aquí examinarás
            <strong>la vida contemporánea</strong>—la educación, las carreras, el ocio, los viajes y la gastronomía.</p>
        `,
        selloMessage: 'Entre las torres de la fortaleza templaria, has aprendido el vocabulario de la vida contemporánea.',
        topics: [
            { id: '5.1', name: 'La educación y la carrera' },
            { id: '5.2', name: 'El entretenimiento y el ocio' },
            { id: '5.3', name: 'Los viajes y el turismo' },
            { id: '5.4', name: 'La comida y la gastronomía' },
            { id: '5.5', name: 'Vocabulario: La vida contemporánea' },
            { id: '5.6', name: 'Gramática: Los mandatos' }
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
            <p>Por fin—las torres de la Catedral de Santiago de Compostela se alzan ante ti.
            Pero la etapa final exige que confrontes los <strong>desafíos mundiales</strong> que enfrenta nuestro mundo.</p>
        `,
        selloMessage: '¡Buen Camino! Has llegado a Santiago y confrontado los desafíos mundiales. El camino a casa está abierto.',
        topics: [
            { id: '6.1', name: 'Los problemas ambientales' },
            { id: '6.2', name: 'La desigualdad social y económica' },
            { id: '6.3', name: 'Los derechos humanos y la paz' },
            { id: '6.4', name: 'La población y la demografía' },
            { id: '6.5', name: 'Vocabulario: Los desafíos mundiales' },
            { id: '6.6', name: 'Gramática: Los tiempos perfectos' }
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
        title: 'La estructura familiar',
        content: `
            <h3>La Estructura Familiar en el Mundo Hispano</h3>
            <p>La familia es el núcleo fundamental de la sociedad en las culturas hispanohablantes. En muchas familias hispanas,
            la <strong>familia extendida</strong> (abuelos, tíos, primos) juega un papel importante en la vida cotidiana.</p>
            <div class="vocab-box">
                <strong>Conceptos Clave:</strong>
                <ul>
                    <li><span class="spanish-text">el compadrazgo</span> - sistema de parentesco ritual entre padrinos y padres</li>
                    <li><span class="spanish-text">el respeto</span> - deferencia hacia los mayores</li>
                    <li><span class="spanish-text">los lazos familiares</span> - vínculos entre miembros de la familia</li>
                    <li><span class="spanish-text">la crianza</span> - el proceso de criar a los hijos</li>
                </ul>
            </div>
            <div class="culture-box">
                <div class="culture-header">Perspectiva Cultural</div>
                <p>El concepto de familia en las culturas hispanas trasciende los lazos sanguíneos. Los <span class="spanish-text">padrinos</span>
                asumen responsabilidades espirituales y a veces económicas, formando parte integral del núcleo familiar extendido.</p>
            </div>
        `
    },
    '1.2': {
        id: '1.2',
        title: 'Tradiciones y celebraciones',
        content: `
            <h3>Las Tradiciones y Celebraciones del Mundo Hispano</h3>
            <p>Las celebraciones hispanas reflejan una rica mezcla de tradiciones indígenas, europeas y africanas, cada una con profundo significado cultural.</p>
            <div class="vocab-box">
                <strong>Celebraciones Importantes:</strong>
                <ul>
                    <li><span class="spanish-text">el Día de los Muertos</span> - celebración que honra a los difuntos (México)</li>
                    <li><span class="spanish-text">la quinceañera</span> - rito de paso de niña a mujer</li>
                    <li><span class="spanish-text">las posadas</span> - tradición navideña mexicana</li>
                    <li><span class="spanish-text">la Semana Santa</span> - celebraciones religiosas antes de Pascua</li>
                </ul>
            </div>
            <div class="culture-box">
                <div class="culture-header">Perspectiva Cultural</div>
                <p>El Día de los Muertos ejemplifica el sincretismo cultural: combina creencias prehispánicas sobre la muerte con tradiciones católicas,
                creando una celebración única que honra a los difuntos con alegría y no con tristeza.</p>
            </div>
        `
    },
    '1.3': { id: '1.3', title: 'La comunidad y el barrio', content: '<h3>La Comunidad y El Barrio</h3><p>La plaza central, el mercado y el barrio funcionan como extensiones de la familia, espacios donde se forjan relaciones comunitarias y se transmiten valores culturales.</p><div class="culture-box"><div class="culture-header">Conceptos Clave</div><p><strong>La convivencia:</strong> el arte de vivir juntos en armonía. <strong>El paseo:</strong> tradición de caminar por la plaza al atardecer.</p></div>' },
    '1.4': { id: '1.4', title: 'Ciudadanía y responsabilidad social', content: '<h3>La Ciudadanía y Responsabilidad Social</h3><p>Ser ciudadano implica participación cívica, voluntariado y compromiso con el bienestar de la comunidad. El concepto de "hacer patria" refleja el deber de contribuir positivamente a la sociedad.</p>' },
    '1.5': { id: '1.5', title: 'Vocabulario: La familia y la comunidad', content: '<h3>Vocabulario Avanzado</h3><p>Domina el vocabulario esencial para discutir temas de familia y comunidad a nivel avanzado: arraigo, desarraigo, pertenencia, lazos, vínculos, crianza, convivencia.</p>' },
    '1.6': { id: '1.6', title: 'Gramática: Ser vs. Estar', content: '<h3>Ser vs. Estar: Usos Avanzados</h3><p>Más allá de las reglas básicas, explora los matices: cómo el cambio entre ser y estar puede cambiar el significado (es listo vs. está listo), el uso con participios, y expresiones idiomáticas.</p>' },
    '2.1': { id: '2.1', title: 'La identidad personal', content: '<h3>La Identidad Personal</h3><p>¿Cómo nos definimos? Explora conceptos de identidad híbrida, autoestima, valores personales y cómo factores como género, clase social y origen étnico influyen en nuestra identidad.</p>' },
    '2.2': { id: '2.2', title: 'Identidades nacionales y regionales', content: '<h3>Identidades Nacionales y Regionales</h3><p>Desde el regionalismo español (catalanes, vascos, gallegos) hasta las identidades nacionales latinoamericanas, explora cómo la historia, la geografía y la política forjan identidades colectivas.</p>' },
    '2.3': { id: '2.3', title: 'El lenguaje y la identidad', content: '<h3>El Lenguaje y la Identidad</h3><p>El idioma es más que comunicación: es identidad. Explora el bilingüismo, el Spanglish, la preservación de lenguas indígenas y cómo las variaciones dialectales reflejan identidades regionales.</p>' },
    '2.4': { id: '2.4', title: 'Héroes y figuras históricas', content: '<h3>Héroes y Figuras Históricas</h3><p>De Simón Bolívar a Frida Kahlo, de Rigoberta Menchú a César Chávez. Analiza cómo diferentes generaciones y grupos interpretan el legado de figuras históricas.</p>' },
    '2.5': { id: '2.5', title: 'Vocabulario: La identidad', content: '<h3>Vocabulario de Identidad</h3><p>Términos avanzados: pertenecer, arraigarse, el mestizaje, la autoestima, el orgullo, la herencia cultural, el legado, la cosmovisión.</p>' },
    '2.6': { id: '2.6', title: 'Gramática: Pretérito vs. Imperfecto', content: '<h3>Pretérito vs. Imperfecto: Matices Avanzados</h3><p>Domina los usos sutiles: cambios de significado (conocí vs. conocía, supe vs. sabía), narración con acciones interrumpidas, descripción de estados vs. eventos.</p>' },
    '3.1': { id: '3.1', title: 'Las artes visuales y la arquitectura', content: '<h3>Las Artes Visuales y la Arquitectura</h3><p>Del muralismo mexicano de Rivera, Orozco y Siqueiros al surrealismo de Dalí, del barroco latinoamericano a la arquitectura de Gaudí. El arte como expresión social y política.</p>' },
    '3.2': { id: '3.2', title: 'La literatura y la poesía', content: '<h3>La Literatura y la Poesía</h3><p>De Cervantes a García Márquez, de Sor Juana a Neruda. Explora el realismo mágico, la poesía comprometida y cómo la literatura refleja las realidades sociales del mundo hispano.</p>' },
    '3.3': { id: '3.3', title: 'La música y las artes escénicas', content: '<h3>La Música y las Artes Escénicas</h3><p>El flamenco y su duende, el tango de los conventillos, la nueva canción latinoamericana, el reggaetón urbano. La música como espejo de la sociedad.</p>' },
    '3.4': { id: '3.4', title: 'La moda y el diseño', content: '<h3>La Moda y el Diseño</h3><p>Desde los textiles tradicionales como el huipil maya hasta diseñadores contemporáneos. Cómo la moda refleja identidad, estatus y la fusión de tradición con modernidad.</p>' },
    '3.5': { id: '3.5', title: 'Vocabulario: El arte y la belleza', content: '<h3>Vocabulario de Arte y Estética</h3><p>Términos avanzados: plasmar, conmover, el duende, estremecedor, la obra maestra, el lienzo, el patrimonio cultural, la cosmovisión.</p>' },
    '3.6': { id: '3.6', title: 'Gramática: El subjuntivo', content: '<h3>El Subjuntivo: Usos Avanzados</h3><p>Más allá de WEIRDO: subjuntivo en cláusulas adjetivales, temporales y concesivas. Secuencia de tiempos. El subjuntivo como expresión de subjetividad.</p>' },
    '4.1': { id: '4.1', title: 'Descubrimientos e innovaciones', content: '<h3>Descubrimientos e Innovaciones</h3><p>Contribuciones científicas del mundo hispano: de Severo Ochoa a investigadores contemporáneos. Los desafíos de desarrollar investigación científica en Latinoamérica.</p>' },
    '4.2': { id: '4.2', title: 'La tecnología en la vida diaria', content: '<h3>La Tecnología en la Vida Diaria</h3><p>La brecha digital, el impacto de los teléfonos móviles en economías informales, redes sociales y su influencia en la sociedad hispana contemporánea.</p>' },
    '4.3': { id: '4.3', title: 'La salud y la medicina', content: '<h3>La Salud y la Medicina</h3><p>Sistemas de salud universal vs. privados, la coexistencia de medicina tradicional y moderna, el curanderismo y su papel en comunidades hispanas.</p>' },
    '4.4': { id: '4.4', title: 'La ética y la tecnología', content: '<h3>La Ética y la Tecnología</h3><p>Dilemas éticos de la inteligencia artificial, privacidad de datos, organismos genéticamente modificados y soberanía alimentaria en el contexto latinoamericano.</p>' },
    '4.5': { id: '4.5', title: 'Vocabulario: La ciencia y la tecnología', content: '<h3>Vocabulario de Ciencia y Tecnología</h3><p>Términos avanzados: innovador, la alfabetización digital, el desarrollo sostenible, la brecha digital, la inteligencia artificial.</p>' },
    '4.6': { id: '4.6', title: 'Gramática: El futuro y el condicional', content: '<h3>El Futuro y el Condicional</h3><p>Usos avanzados: futuro de probabilidad, condicional de cortesía, oraciones condicionales con si, futuro perfecto para acciones completadas en el futuro.</p>' },
    '5.1': { id: '5.1', title: 'La educación y la carrera', content: '<h3>La Educación y la Carrera</h3><p>Sistemas educativos en España y Latinoamérica, movilidad social a través de la educación, desafíos laborales para jóvenes hispanos.</p>' },
    '5.2': { id: '5.2', title: 'El entretenimiento y el ocio', content: '<h3>El Entretenimiento y el Ocio</h3><p>El fútbol como identidad cultural, las telenovelas y su influencia global, tradiciones de ocio como el botellón, la tertulia y la sobremesa.</p>' },
    '5.3': { id: '5.3', title: 'Los viajes y el turismo', content: '<h3>Los Viajes y el Turismo</h3><p>Turismo sostenible vs. turismo masivo, el impacto en comunidades locales, El Camino de Santiago como experiencia transformadora.</p>' },
    '5.4': { id: '5.4', title: 'La comida y la gastronomía', content: '<h3>La Comida y la Gastronomía</h3><p>La gastronomía como reflejo de historia multicultural, el movimiento slow food, la importancia del maíz en culturas mesoamericanas, variaciones regionales.</p>' },
    '5.5': { id: '5.5', title: 'Vocabulario: La vida contemporánea', content: '<h3>Vocabulario de Vida Contemporánea</h3><p>Variaciones regionales (hacer cola/fila), expresiones idiomáticas (ir de tapas, el qué dirán), vocabulario de viajes y gastronomía.</p>' },
    '5.6': { id: '5.6', title: 'Gramática: Los mandatos', content: '<h3>Los Mandatos</h3><p>Mandatos formales e informales, afirmativos y negativos. Mandatos de nosotros. Posición de pronombres. Mandatos irregulares.</p>' },
    '6.1': { id: '6.1', title: 'Los problemas ambientales', content: '<h3>Los Problemas Ambientales</h3><p>La deforestación del Amazonas y su impacto global, países vulnerables al cambio climático, el concepto indígena del "Buen Vivir" como alternativa al desarrollo occidental.</p>' },
    '6.2': { id: '6.2', title: 'La desigualdad social y económica', content: '<h3>La Desigualdad Social y Económica</h3><p>Latinoamérica como la región más desigual del mundo, programas de transferencias condicionadas, la economía informal y sus implicaciones.</p>' },
    '6.3': { id: '6.3', title: 'Los derechos humanos y la paz', content: '<h3>Los Derechos Humanos y la Paz</h3><p>Procesos de paz y justicia transicional, las Madres de la Plaza de Mayo, el feminicidio y el movimiento Ni Una Menos.</p>' },
    '6.4': { id: '6.4', title: 'La población y la demografía', content: '<h3>La Población y la Demografía</h3><p>Migración centroamericana, envejecimiento poblacional en España, urbanización y crecimiento de megaciudades en Latinoamérica.</p>' },
    '6.5': { id: '6.5', title: 'Vocabulario: Los desafíos mundiales', content: '<h3>Vocabulario de Desafíos Globales</h3><p>Términos avanzados: erradicar, el desarrollo sostenible/sustentable, concienciar, la brecha, la desigualdad, los derechos humanos.</p>' },
    '6.6': { id: '6.6', title: 'Gramática: Los tiempos perfectos', content: '<h3>Los Tiempos Perfectos y Repaso</h3><p>Presente perfecto vs. pretérito, pluscuamperfecto, futuro perfecto. El subjuntivo perfecto. Ojalá + pluscuamperfecto para expresar arrepentimiento.</p>' }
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
    // ============================================
    // UNIDAD 1: Las familias y las comunidades
    // ============================================

    // Topic 1.1 - Estructura familiar (AP Level)
    { topic: '1.1', type: 'multiple_choice', stem: 'En muchas familias hispanas, los abuelos viven con sus hijos y nietos. Este tipo de estructura familiar se llama:', choices: ['familia nuclear', 'familia extendida', 'familia monoparental', 'familia adoptiva'], correct: 1, explanation: 'La familia extendida incluye a varias generaciones viviendo juntas, una tradición común en culturas hispanas.' },
    { topic: '1.1', type: 'multiple_choice', stem: '¿Cuál de las siguientes afirmaciones refleja mejor el papel tradicional de los padrinos en la cultura hispana?', choices: ['Solo asisten al bautizo del niño', 'Tienen responsabilidades espirituales y a veces económicas hacia el ahijado', 'Son únicamente amigos cercanos de los padres', 'No tienen ninguna obligación después de la ceremonia'], correct: 1, explanation: 'Los padrinos forman parte del "compadrazgo", un sistema de parentesco ritual con obligaciones mutuas.' },
    { topic: '1.1', type: 'multiple_choice', stem: 'La expresión "Mi casa es su casa" ejemplifica el valor hispano de:', choices: ['el individualismo', 'la hospitalidad', 'la competencia', 'la independencia'], correct: 1, explanation: 'Esta expresión refleja el valor cultural de la hospitalidad y la generosidad hacia los demás.' },
    { topic: '1.1', type: 'multiple_choice', stem: 'En el contexto de la familia hispana, ¿qué implica el término "respeto"?', choices: ['Obedecer sin cuestionar', 'Una deferencia hacia los mayores que incluye comportamiento y lenguaje apropiados', 'Miedo a los padres', 'Distancia emocional entre generaciones'], correct: 1, explanation: 'El respeto en la cultura hispana implica una deferencia especial hacia los mayores, manifestada en el trato formal y consideración.' },
    { topic: '1.1', type: 'multiple_choice', stem: '¿Cómo ha cambiado el rol de la mujer en las familias hispanas contemporáneas?', choices: ['No ha cambiado en absoluto', 'Las mujeres ahora rechazan completamente los roles tradicionales', 'Muchas mujeres equilibran carreras profesionales con responsabilidades familiares', 'Los hombres han asumido todos los roles domésticos'], correct: 2, explanation: 'En las familias hispanas modernas, muchas mujeres mantienen carreras mientras negocian las expectativas tradicionales y contemporáneas.' },

    // Topic 1.2 - Tradiciones y celebraciones (AP Level)
    { topic: '1.2', type: 'multiple_choice', stem: 'Durante el Día de los Muertos, las familias mexicanas crean ofrendas que incluyen cempasúchil, la flor de muerto. ¿Cuál es el significado de esta flor?', choices: ['Representa la tristeza por los fallecidos', 'Su color brillante guía a las almas de regreso a casa', 'Es simplemente decorativa sin significado especial', 'Simboliza el olvido de los muertos'], correct: 1, explanation: 'Se cree que el color anaranjado brillante del cempasúchil guía las almas de los difuntos de regreso al mundo de los vivos.' },
    { topic: '1.2', type: 'multiple_choice', stem: 'La quinceañera marca la transición de niña a mujer. ¿Cuál de los siguientes elementos NO es tradicionalmente parte de esta celebración?', choices: ['El cambio de zapatos planos a tacones', 'La última muñeca', 'El vals con el padre', 'La entrega de las llaves de un carro'], correct: 3, explanation: 'Los elementos tradicionales incluyen el cambio de zapatos, la última muñeca y el vals, pero las llaves del carro no son parte de la tradición.' },
    { topic: '1.2', type: 'multiple_choice', stem: 'Las posadas navideñas en México recrean:', choices: ['la llegada de los Reyes Magos', 'el nacimiento de Jesús', 'la búsqueda de alojamiento de María y José', 'la última cena'], correct: 2, explanation: 'Las posadas representan la peregrinación de María y José buscando posada antes del nacimiento de Jesús.' },
    { topic: '1.2', type: 'multiple_choice', stem: '¿Por qué se considera que la Semana Santa en Sevilla es única comparada con otras celebraciones similares?', choices: ['Es la única ciudad que la celebra', 'Combina fervor religioso con expresión artística a través de las procesiones de cofradías', 'Solo participan turistas extranjeros', 'Se celebra en una fecha diferente al resto del mundo'], correct: 1, explanation: 'La Semana Santa sevillana destaca por sus elaboradas procesiones de cofradías que combinan devoción religiosa con arte escultórico y musical.' },
    { topic: '1.2', type: 'multiple_choice', stem: 'El concepto de "sobremesa" en la cultura hispana se refiere a:', choices: ['un tipo de postre', 'el tiempo de conversación después de comer', 'la decoración de la mesa', 'una siesta después del almuerzo'], correct: 1, explanation: 'La sobremesa es el tiempo dedicado a la conversación después de una comida, reflejando la importancia de las relaciones sociales.' },

    // Topic 1.3 - Comunidad y barrio (AP Level)
    { topic: '1.3', type: 'multiple_choice', stem: 'En muchos países hispanohablantes, la plaza central del pueblo funciona como:', choices: ['solo un espacio comercial', 'el corazón social, político y religioso de la comunidad', 'un lugar exclusivo para turistas', 'un espacio privado para las élites'], correct: 1, explanation: 'La plaza es el centro de la vida comunitaria donde convergen actividades sociales, comerciales, políticas y religiosas.' },
    { topic: '1.3', type: 'multiple_choice', stem: 'El fenómeno de "brain drain" o "fuga de cerebros" afecta a muchas comunidades hispanas porque:', choices: ['los jóvenes prefieren no estudiar', 'profesionales educados emigran buscando mejores oportunidades', 'no hay universidades en países hispanohablantes', 'el gobierno prohíbe la educación superior'], correct: 1, explanation: 'La fuga de cerebros ocurre cuando profesionales capacitados emigran, privando a sus comunidades de origen de su talento.' },
    { topic: '1.3', type: 'multiple_choice', stem: '¿Qué papel juegan las remesas en las comunidades de origen de los emigrantes latinoamericanos?', choices: ['No tienen ningún impacto económico', 'Constituyen una fuente vital de ingresos para familias y economías locales', 'Solo benefician a los bancos', 'Están prohibidas por los gobiernos'], correct: 1, explanation: 'Las remesas representan miles de millones de dólares anuales y son fundamentales para la economía de muchas familias y comunidades.' },
    { topic: '1.3', type: 'multiple_choice', stem: 'El concepto de "localismo" en las comunidades hispanas implica:', choices: ['rechazo total a influencias externas', 'orgullo e identificación con las tradiciones y productos locales', 'aislamiento completo del mundo moderno', 'preferencia por productos importados'], correct: 1, explanation: 'El localismo refleja el orgullo por las tradiciones, productos y la identidad de la propia comunidad o región.' },

    // Topic 1.4 - Ciudadanía y responsabilidad social (AP Level)
    { topic: '1.4', type: 'multiple_choice', stem: 'En varios países latinoamericanos, el voto es obligatorio. ¿Cuál es el argumento principal a favor de esta política?', choices: ['Reduce los costos de las elecciones', 'Garantiza mayor participación ciudadana y legitimidad democrática', 'Beneficia solo a los partidos grandes', 'Es más fácil de administrar'], correct: 1, explanation: 'El voto obligatorio busca asegurar que todos los ciudadanos participen en el proceso democrático, aumentando la representatividad.' },
    { topic: '1.4', type: 'multiple_choice', stem: 'Las organizaciones de base comunitaria en barrios hispanos frecuentemente abordan:', choices: ['solo asuntos religiosos', 'problemas como vivienda, educación y derechos de inmigrantes', 'exclusivamente actividades recreativas', 'únicamente campañas políticas'], correct: 1, explanation: 'Las organizaciones comunitarias hispanas típicamente abordan una variedad de necesidades sociales incluyendo vivienda, educación e inmigración.' },
    { topic: '1.4', type: 'multiple_choice', stem: '¿Qué significa "hacer patria" en el contexto del servicio comunitario hispano?', choices: ['Unirse al ejército', 'Contribuir al bienestar de la comunidad y la nación', 'Mudarse a otro país', 'Criticar al gobierno'], correct: 1, explanation: '"Hacer patria" significa contribuir positivamente a la sociedad a través del servicio y la responsabilidad cívica.' },

    // Topic 1.5 - Vocabulario avanzado (AP Level)
    { topic: '1.5', type: 'multiple_choice', stem: 'Complete la oración: "Los lazos familiares en la cultura hispana tienden a ser muy ___."', choices: ['débiles', 'estrechos', 'formales', 'distantes'], correct: 1, explanation: '"Lazos estrechos" significa vínculos fuertes y cercanos, característicos de las relaciones familiares hispanas.' },
    { topic: '1.5', type: 'multiple_choice', stem: '¿Cuál es el significado de la expresión "de tal palo, tal astilla"?', choices: ['Los árboles son importantes', 'Los hijos se parecen a sus padres', 'La madera es valiosa', 'Hay que cuidar el medio ambiente'], correct: 1, explanation: 'Este refrán significa que los hijos heredan características de sus padres, similar a "like father, like son".' },
    { topic: '1.5', type: 'multiple_choice', stem: 'El término "arraigo" se refiere a:', choices: ['un tipo de planta', 'el sentimiento de pertenencia a un lugar o comunidad', 'una enfermedad común', 'un documento legal'], correct: 1, explanation: 'Arraigo describe el profundo sentido de conexión y pertenencia a un lugar, cultura o comunidad.' },
    { topic: '1.5', type: 'multiple_choice', stem: '¿Qué implica "velar por" alguien en el contexto familiar?', choices: ['Ignorar sus necesidades', 'Cuidar y proteger a esa persona', 'Competir con esa persona', 'Alejarse de ella'], correct: 1, explanation: '"Velar por" significa cuidar, proteger y estar pendiente del bienestar de alguien.' },

    // Topic 1.6 - Gramática: Ser vs. Estar avanzado (AP Level)
    { topic: '1.6', type: 'multiple_choice', stem: '"María es muy guapa" vs. "María está muy guapa hoy". La diferencia es:', choices: ['No hay diferencia', '"Es guapa" = característica permanente; "está guapa" = apariencia en este momento', '"Está guapa" es incorrecto gramaticalmente', 'Ambas significan lo mismo pero en diferentes regiones'], correct: 1, explanation: 'Ser + adjetivo indica característica inherente; estar + adjetivo indica estado o condición temporal.' },
    { topic: '1.6', type: 'multiple_choice', stem: '¿Por qué decimos "La fiesta es en mi casa" pero "Mi casa está en la calle Main"?', choices: ['Ambos usos son incorrectos', 'Ser indica dónde ocurre un evento; estar indica ubicación física', 'Es una excepción sin explicación', 'Depende del hablante'], correct: 1, explanation: 'Ser se usa para indicar dónde tiene lugar un evento; estar indica la ubicación física de objetos o personas.' },
    { topic: '1.6', type: 'multiple_choice', stem: '"El café está frío" implica que:', choices: ['El café siempre es frío', 'El café se ha enfriado o no está a la temperatura esperada', 'Es un tipo especial de café', 'El café es de mala calidad'], correct: 1, explanation: 'Estar + frío indica un cambio de estado o condición actual, sugiriendo que el café debería estar caliente.' },
    { topic: '1.6', type: 'multiple_choice', stem: '¿Cuál es correcta? "Pedro es listo" o "Pedro está listo"?', choices: ['Solo "es listo" es correcta', 'Solo "está listo" es correcta', 'Ambas son correctas pero con significados diferentes', 'Ninguna es correcta'], correct: 2, explanation: '"Es listo" = es inteligente (característica); "está listo" = está preparado (estado temporal).' },
    { topic: '1.6', type: 'multiple_choice', stem: 'En la oración "Los invitados están siendo muy amables", el uso de estar + gerundio indica:', choices: ['una característica permanente', 'una acción en progreso o comportamiento temporal', 'un error gramatical', 'una orden'], correct: 1, explanation: 'Estar + siendo + adjetivo enfatiza un comportamiento temporal o en progreso, no una característica permanente.' },

    // ============================================
    // UNIDAD 2: Las identidades personales y públicas
    // ============================================

    // Topic 2.1 - Identidad personal (AP Level)
    { topic: '2.1', type: 'multiple_choice', stem: 'El concepto de "identidad híbrida" en comunidades latinas en EE.UU. se refiere a:', choices: ['rechazar completamente la cultura de origen', 'la integración de múltiples influencias culturales en la identidad personal', 'adoptar solo la cultura estadounidense', 'vivir aislado de ambas culturas'], correct: 1, explanation: 'La identidad híbrida describe cómo los individuos integran elementos de múltiples culturas en su sentido de sí mismos.' },
    { topic: '2.1', type: 'multiple_choice', stem: '¿Cómo influye el "machismo" en la construcción de la identidad masculina en algunas culturas hispanas?', choices: ['No tiene ninguna influencia', 'Puede crear expectativas sobre comportamiento, emociones y roles de género', 'Solo afecta a las mujeres', 'Es un concepto exclusivamente positivo'], correct: 1, explanation: 'El machismo históricamente ha influido en las expectativas sobre cómo los hombres deben comportarse, expresar emociones y cumplir ciertos roles.' },
    { topic: '2.1', type: 'multiple_choice', stem: 'La expresión "Soy de aquí y soy de allá" refleja:', choices: ['confusión geográfica', 'el sentimiento de pertenecer a múltiples lugares y culturas', 'un problema de documentación', 'rechazo a todas las culturas'], correct: 1, explanation: 'Esta expresión captura la experiencia de quienes se sienten conectados a múltiples lugares y culturas simultáneamente.' },
    { topic: '2.1', type: 'multiple_choice', stem: '¿Qué papel juegan los apellidos en la identidad hispana?', choices: ['No tienen importancia cultural', 'Conectan al individuo con su linaje materno y paterno', 'Solo el apellido paterno importa', 'Se cambian frecuentemente'], correct: 1, explanation: 'El sistema de dos apellidos hispano (paterno y materno) refleja la importancia de ambas líneas familiares en la identidad.' },

    // Topic 2.2 - Identidades nacionales y regionales (AP Level)
    { topic: '2.2', type: 'multiple_choice', stem: '¿Por qué el término "hispano" es considerado problemático por algunos?', choices: ['Es muy moderno', 'Agrupa diversas culturas bajo una etiqueta colonial', 'Solo se usa en España', 'Es demasiado específico'], correct: 1, explanation: 'Algunos critican "hispano" porque agrupa culturas muy diversas y tiene raíces en la colonización española.' },
    { topic: '2.2', type: 'multiple_choice', stem: 'El "regionalismo" en España se manifiesta en:', choices: ['el deseo de todas las regiones de ser iguales', 'movimientos que reivindican identidades culturales y lingüísticas distintas como la catalana o vasca', 'la prohibición de lenguas regionales', 'la uniformidad cultural total'], correct: 1, explanation: 'España tiene fuertes identidades regionales con lenguas y culturas propias, como Cataluña, País Vasco y Galicia.' },
    { topic: '2.2', type: 'multiple_choice', stem: '¿Qué representa la figura del gaucho en la identidad argentina?', choices: ['Un político famoso', 'Un símbolo de libertad, independencia y tradición rural', 'Un tipo de comida', 'Un estilo de música urbana'], correct: 1, explanation: 'El gaucho representa valores como la libertad, la vida rural y la independencia en el imaginario cultural argentino.' },
    { topic: '2.2', type: 'multiple_choice', stem: 'El concepto de "la raza cósmica" de José Vasconcelos propone:', choices: ['la superioridad de una raza', 'la celebración del mestizaje como fuerza positiva', 'la separación de las razas', 'el rechazo de todas las mezclas culturales'], correct: 1, explanation: 'Vasconcelos propuso que el mestizaje latinoamericano crearía una nueva "raza cósmica" que combinaría lo mejor de todas las culturas.' },

    // Topic 2.3 - Lenguaje e identidad (AP Level)
    { topic: '2.3', type: 'multiple_choice', stem: 'El "Spanglish" es visto por algunos lingüistas como:', choices: ['una degradación del español', 'una forma legítima de expresión que refleja una identidad bicultural', 'un error que debe corregirse', 'algo que solo hablan los niños'], correct: 1, explanation: 'Muchos lingüistas consideran el Spanglish como una práctica lingüística válida que refleja la realidad bicultural de sus hablantes.' },
    { topic: '2.3', type: 'multiple_choice', stem: '¿Por qué el uso del "voseo" (vos en lugar de tú) es significativo en países como Argentina?', choices: ['Es un error gramatical', 'Marca una identidad lingüística regional distinta de España', 'Solo lo usan personas sin educación', 'Es una forma muy formal'], correct: 1, explanation: 'El voseo distingue el español rioplatense y es un marcador de identidad regional que diferencia a estos países de España.' },
    { topic: '2.3', type: 'multiple_choice', stem: 'La preservación de lenguas indígenas como el náhuatl, quechua o maya es importante porque:', choices: ['solo tienen valor histórico', 'representan cosmovisiones únicas y patrimonio cultural invaluable', 'son más fáciles de aprender que el español', 'el gobierno las impone'], correct: 1, explanation: 'Las lenguas indígenas contienen conocimientos, cosmovisiones y patrimonios culturales únicos que se perderían con su extinción.' },
    { topic: '2.3', type: 'multiple_choice', stem: '¿Qué fenómeno describe el "code-switching" o alternancia de códigos?', choices: ['Traducir profesionalmente', 'Cambiar entre dos o más lenguas o variedades en una conversación', 'Hablar solo en inglés', 'Olvidar cómo hablar español'], correct: 1, explanation: 'El code-switching es el cambio fluido entre lenguas en una conversación, común en comunidades bilingües.' },

    // Topic 2.4 - Héroes y figuras históricas (AP Level)
    { topic: '2.4', type: 'multiple_choice', stem: '¿Por qué la figura de Simón Bolívar sigue siendo controvertida en algunos círculos?', choices: ['Porque fue mal militar', 'Porque su legado se interpreta diferentemente según la ideología política', 'Porque no logró nada importante', 'Porque era extranjero'], correct: 1, explanation: 'Bolívar es invocado por diversos grupos políticos, desde conservadores hasta revolucionarios, para justificar diferentes agendas.' },
    { topic: '2.4', type: 'multiple_choice', stem: 'El legado de Frida Kahlo trasciende el arte porque:', choices: ['sus pinturas son muy caras', 'su vida y obra desafían normas de género y celebran la identidad mexicana', 'solo pintaba autorretratos', 'era esposa de un artista famoso'], correct: 1, explanation: 'Frida se ha convertido en símbolo de resistencia, feminismo y orgullo mexicano, trascendiendo su valor artístico.' },
    { topic: '2.4', type: 'multiple_choice', stem: 'Rigoberta Menchú recibió el Premio Nobel de la Paz por:', choices: ['sus novelas', 'su defensa de los derechos de los pueblos indígenas', 'sus pinturas', 'su carrera política'], correct: 1, explanation: 'Menchú recibió el Nobel en 1992 por su trabajo defendiendo los derechos de los pueblos indígenas de Guatemala.' },
    { topic: '2.4', type: 'multiple_choice', stem: '¿Cómo se ha reinterpretado la figura de La Malinche en el discurso contemporáneo?', choices: ['Siempre ha sido vista positivamente', 'De traidora a figura compleja que navegó circunstancias imposibles', 'Nunca ha sido importante', 'Solo como figura religiosa'], correct: 1, explanation: 'La Malinche ha sido reevaluada: de símbolo de traición a mujer que sobrevivió y negoció en circunstancias extremas.' },

    // Topic 2.5 - Vocabulario de identidad (AP Level)
    { topic: '2.5', type: 'multiple_choice', stem: '"Tener don de gentes" significa:', choices: ['ser rico', 'tener habilidad natural para relacionarse con los demás', 'ser tímido', 'tener muchos títulos'], correct: 1, explanation: '"Don de gentes" describe la habilidad natural de conectar y relacionarse bien con las personas.' },
    { topic: '2.5', type: 'multiple_choice', stem: '¿Qué significa "encontrarse a sí mismo"?', choices: ['perderse físicamente', 'descubrir la propia identidad y propósito', 'mirarse en un espejo', 'conocer a un gemelo'], correct: 1, explanation: '"Encontrarse a sí mismo" es el proceso de autodescubrimiento y comprensión de la propia identidad.' },
    { topic: '2.5', type: 'multiple_choice', stem: 'El término "desarraigo" describe:', choices: ['plantar un árbol', 'la sensación de no pertenecer a ningún lugar', 'mudarse a una casa nueva', 'tener muchas raíces'], correct: 1, explanation: 'El desarraigo es el sentimiento de desconexión de las propias raíces culturales o geográficas.' },

    // Topic 2.6 - Pretérito vs. Imperfecto avanzado (AP Level)
    { topic: '2.6', type: 'multiple_choice', stem: '"Conocí a mi esposa en 2010" vs. "Conocía a tu hermano cuando éramos niños". ¿Cuál es la diferencia?', choices: ['No hay diferencia', '"Conocí" = momento específico de encuentro; "conocía" = relación continua en el pasado', 'Ambas son incorrectas', '"Conocía" es más formal'], correct: 1, explanation: 'Conocer en pretérito indica el momento de conocer a alguien; en imperfecto indica una relación o familiaridad continua.' },
    { topic: '2.6', type: 'multiple_choice', stem: '¿Por qué usamos imperfecto en "Mientras caminaba por el parque, vi a un amigo"?', choices: ['Porque es más elegante', 'El imperfecto establece el contexto de una acción en progreso cuando ocurre otra', 'Es un error común', 'No importa cuál se use'], correct: 1, explanation: 'El imperfecto describe la acción de fondo en progreso; el pretérito marca la acción puntual que interrumpe.' },
    { topic: '2.6', type: 'multiple_choice', stem: '"Era médico durante veinte años" vs. "Fue médico durante veinte años". La diferencia es:', choices: ['Ninguna diferencia', '"Era" enfatiza la duración; "fue" enfatiza el período como completado', '"Era" es incorrecto', 'Depende de la región'], correct: 1, explanation: '"Era" presenta la profesión como estado continuo; "fue" la presenta como período cerrado y completado.' },
    { topic: '2.6', type: 'multiple_choice', stem: '¿Cuándo usamos el pretérito con verbos de estado mental como "saber" o "querer"?', choices: ['Nunca', 'Cuando indican un cambio de estado: supe = encontré/descubrí, quise = traté de', 'Siempre', 'Solo en preguntas'], correct: 1, explanation: 'Saber/querer/poder en pretérito cambian de significado: supe = found out, quise = tried, pude = managed to.' },
    { topic: '2.6', type: 'multiple_choice', stem: '"El niño tenía miedo" vs. "El niño tuvo miedo cuando vio al perro". La diferencia contextual es:', choices: ['No hay diferencia', '"Tenía" = estado general; "tuvo" = reacción a un evento específico', 'Son intercambiables', '"Tuvo" es incorrecto'], correct: 1, explanation: 'Tenía describe un estado general o continuo; tuvo indica una reacción puntual a un evento específico.' },

    // ============================================
    // UNIDAD 3: La belleza y la estética
    // ============================================

    // Topic 3.1 - Artes visuales y arquitectura (AP Level)
    { topic: '3.1', type: 'multiple_choice', stem: 'El muralismo mexicano de Rivera, Orozco y Siqueiros tenía como propósito principal:', choices: ['decorar edificios gubernamentales', 'comunicar la historia y luchas sociales al pueblo, incluyendo a los analfabetos', 'imitar el arte europeo', 'solo expresión personal'], correct: 1, explanation: 'Los muralistas usaron el arte público para educar y comunicar ideales revolucionarios y la historia mexicana a todas las clases sociales.' },
    { topic: '3.1', type: 'multiple_choice', stem: '¿Qué caracteriza al estilo arquitectónico del "barroco latinoamericano"?', choices: ['simplicidad y minimalismo', 'la fusión de elementos europeos con motivos indígenas locales', 'rechazo total de influencias europeas', 'uso exclusivo de materiales importados'], correct: 1, explanation: 'El barroco latinoamericano fusiona la ornamentación europea con símbolos y técnicas indígenas, creando un estilo único.' },
    { topic: '3.1', type: 'multiple_choice', stem: 'La obra "Guernica" de Picasso representa:', choices: ['una celebración de la guerra', 'el horror del bombardeo de civiles durante la Guerra Civil Española', 'un paisaje rural español', 'una escena religiosa tradicional'], correct: 1, explanation: 'Guernica es una poderosa denuncia contra la violencia de guerra, específicamente el bombardeo nazi de la ciudad vasca.' },
    { topic: '3.1', type: 'multiple_choice', stem: '¿Por qué Salvador Dalí y el surrealismo son significativos en el arte hispano?', choices: ['Solo por su valor comercial', 'Exploraron el subconsciente y desafiaron percepciones convencionales de la realidad', 'Porque copiaron a otros artistas', 'Por su simplicidad técnica'], correct: 1, explanation: 'Dalí y los surrealistas revolucionaron el arte al explorar el subconsciente, los sueños y lo irracional.' },

    // Topic 3.2 - Literatura y poesía (AP Level)
    { topic: '3.2', type: 'multiple_choice', stem: 'El "realismo mágico" de García Márquez se caracteriza por:', choices: ['rechazar todos los elementos fantásticos', 'integrar lo sobrenatural en la vida cotidiana como algo normal', 'escribir solo ciencia ficción', 'evitar referencias culturales latinoamericanas'], correct: 1, explanation: 'El realismo mágico presenta elementos mágicos o fantásticos como parte natural de la realidad cotidiana.' },
    { topic: '3.2', type: 'multiple_choice', stem: '¿Qué temas explora Pablo Neruda en su poesía?', choices: ['Solo el amor romántico', 'El amor, la política, la naturaleza y la justicia social', 'Exclusivamente temas religiosos', 'Solo descripciones de paisajes'], correct: 1, explanation: 'Neruda escribió sobre una amplia gama de temas, desde el amor apasionado hasta el compromiso político y la naturaleza chilena.' },
    { topic: '3.2', type: 'multiple_choice', stem: 'Don Quijote de la Mancha es considerado importante porque:', choices: ['es el libro más corto en español', 'es considerado la primera novela moderna y explora la relación entre realidad e ilusión', 'solo cuenta chistes', 'es una biografía histórica'], correct: 1, explanation: 'El Quijote innovó narrativamente y explora temas universales como idealismo vs. realidad.' },
    { topic: '3.2', type: 'multiple_choice', stem: 'La poesía de Sor Juana Inés de la Cruz es notable porque:', choices: ['solo escribía sobre religión', 'defendió el derecho de las mujeres a la educación en el siglo XVII', 'nunca publicó sus obras', 'escribía exclusivamente en latín'], correct: 1, explanation: 'Sor Juana fue una figura extraordinaria que defendió los derechos intelectuales de las mujeres en el México colonial.' },

    // Topic 3.3 - Música y artes escénicas (AP Level)
    { topic: '3.3', type: 'multiple_choice', stem: 'El flamenco tradicional expresa:', choices: ['solo alegría y celebración', 'una gama de emociones profundas incluyendo duende, pasión y dolor', 'música clásica europea', 'ritmos exclusivamente africanos'], correct: 1, explanation: 'El flamenco expresa emociones profundas a través del concepto del "duende" - una fuerza emocional intensa.' },
    { topic: '3.3', type: 'multiple_choice', stem: '¿Cómo refleja el reggaetón las realidades sociales de sus comunidades de origen?', choices: ['No tiene conexión social', 'Aborda temas de vida urbana, identidad y a veces desigualdad social', 'Solo habla de fiestas', 'Evita todos los temas controversiales'], correct: 1, explanation: 'El reggaetón frecuentemente refleja experiencias de comunidades urbanas latinoamericanas y caribeñas.' },
    { topic: '3.3', type: 'multiple_choice', stem: 'El tango argentino originalmente:', choices: ['era música de la aristocracia', 'surgió en barrios marginales de Buenos Aires entre inmigrantes', 'fue importado de España sin cambios', 'solo se bailaba en teatros'], correct: 1, explanation: 'El tango nació en los conventillos de Buenos Aires, mezclando influencias de inmigrantes europeos y africanos.' },
    { topic: '3.3', type: 'multiple_choice', stem: 'La "nueva canción" latinoamericana de artistas como Violeta Parra y Víctor Jara:', choices: ['evitaba todos los temas políticos', 'combinaba música folklórica con mensajes de protesta social', 'imitaba música pop estadounidense', 'solo se cantaba en inglés'], correct: 1, explanation: 'La nueva canción usó la música folklórica como vehículo para la protesta social y política en Latinoamérica.' },

    // Topic 3.4 - Moda y diseño (AP Level)
    { topic: '3.4', type: 'multiple_choice', stem: 'Los textiles tradicionales como el huipil maya representan:', choices: ['solo ropa económica', 'identidad comunitaria, estatus y cosmovisión a través de sus diseños', 'imitación de moda europea', 'producción industrial moderna'], correct: 1, explanation: 'Los textiles tradicionales comunican identidad, origen comunitario y creencias a través de símbolos y técnicas específicas.' },
    { topic: '3.4', type: 'multiple_choice', stem: '¿Cómo ha influido la globalización en la moda latinoamericana contemporánea?', choices: ['Ha eliminado toda tradición', 'Ha creado fusiones entre elementos tradicionales y tendencias globales', 'No ha tenido ningún efecto', 'Solo ha importado moda europea'], correct: 1, explanation: 'Diseñadores contemporáneos frecuentemente fusionan técnicas y motivos tradicionales con tendencias de moda global.' },

    // Topic 3.5 - Vocabulario de arte y belleza (AP Level)
    { topic: '3.5', type: 'multiple_choice', stem: 'El concepto de "duende" en el arte flamenco se refiere a:', choices: ['un instrumento musical', 'una fuerza emocional intensa que posee al artista', 'una técnica de baile específica', 'el vestuario tradicional'], correct: 1, explanation: 'El duende es un concepto difícil de traducir que describe un poder emocional y espiritual que transciende la técnica.' },
    { topic: '3.5', type: 'multiple_choice', stem: '"Plasmar" en el contexto artístico significa:', choices: ['destruir una obra', 'expresar o representar algo en forma artística', 'copiar exactamente', 'vender arte'], correct: 1, explanation: 'Plasmar significa dar forma artística a ideas, emociones o visiones.' },
    { topic: '3.5', type: 'multiple_choice', stem: '¿Qué significa "estremecedor" cuando describe una obra de arte?', choices: ['que es aburrida', 'que provoca una reacción emocional profunda', 'que es muy cara', 'que es muy antigua'], correct: 1, explanation: 'Una obra estremecedora conmueve profundamente, causando una reacción emocional intensa.' },

    // Topic 3.6 - Subjuntivo (AP Level)
    { topic: '3.6', type: 'multiple_choice', stem: '¿Por qué usamos subjuntivo en "Busco un artista que pueda pintar mi retrato"?', choices: ['Es un error gramatical', 'El artista es hipotético, no identificado específicamente', 'Siempre se usa subjuntivo con artistas', 'El indicativo sería igual'], correct: 1, explanation: 'Usamos subjuntivo en cláusulas adjetivales cuando el antecedente es indefinido o hipotético.' },
    { topic: '3.6', type: 'multiple_choice', stem: '"Ojalá que el concierto sea increíble" usa subjuntivo porque:', choices: ['es un hecho comprobado', 'expresa un deseo sobre algo incierto', 'describe el pasado', 'es una pregunta'], correct: 1, explanation: 'Ojalá siempre requiere subjuntivo porque expresa deseo sobre algo que no es un hecho.' },
    { topic: '3.6', type: 'multiple_choice', stem: '¿Cuál es correcta? "Cuando llegue a España, visitaré el Prado" o "Cuando llego a España, visitaré el Prado"?', choices: ['Solo la segunda', 'Solo la primera, porque la llegada es futura e incierta', 'Ambas son correctas', 'Ninguna es correcta'], correct: 1, explanation: 'Cuando + subjuntivo se usa para acciones futuras; cuando + indicativo para acciones habituales.' },
    { topic: '3.6', type: 'multiple_choice', stem: '"Dudo que el artista haya terminado la obra" usa subjuntivo porque:', choices: ['es un hecho comprobado', 'expresa duda sobre la acción', 'describe una acción cierta', 'es un mandato'], correct: 1, explanation: 'Verbos de duda (dudar, no creer, no estar seguro) requieren subjuntivo en la cláusula subordinada.' },
    { topic: '3.6', type: 'multiple_choice', stem: '¿Por qué "Es obvio que Picasso fue un genio" usa indicativo, pero "Es increíble que Picasso pintara tanto" usa subjuntivo?', choices: ['Son intercambiables', '"Es obvio" presenta un hecho; "es increíble" presenta una reacción emocional', 'Ambas deberían usar indicativo', 'Depende del gusto del hablante'], correct: 1, explanation: 'Expresiones de certeza usan indicativo; expresiones de emoción o juicio de valor usan subjuntivo.' },

    // ============================================
    // UNIDAD 4: La ciencia y la tecnología
    // ============================================

    // Topic 4.1 - Descubrimientos científicos (AP Level)
    { topic: '4.1', type: 'multiple_choice', stem: '¿Cuál fue la contribución de Severo Ochoa a la ciencia?', choices: ['Inventó el teléfono', 'Ganó el Nobel por descubrir cómo se sintetiza el ARN', 'Descubrió América', 'Inventó la vacuna contra la polio'], correct: 1, explanation: 'Severo Ochoa, científico español, ganó el Nobel de Medicina en 1959 por su trabajo sobre la síntesis del ARN.' },
    { topic: '4.1', type: 'multiple_choice', stem: 'El concepto de "apropiación tecnológica" en comunidades latinoamericanas se refiere a:', choices: ['robar tecnología', 'adaptar tecnología a necesidades y contextos locales', 'rechazar toda tecnología', 'copiar exactamente tecnología extranjera'], correct: 1, explanation: 'La apropiación tecnológica describe cómo las comunidades adaptan tecnologías a sus propias necesidades culturales y sociales.' },
    { topic: '4.1', type: 'multiple_choice', stem: '¿Qué desafíos enfrentan los países hispanohablantes para desarrollar investigación científica?', choices: ['No tienen científicos capacitados', 'Limitaciones de financiamiento, fuga de cerebros y dependencia tecnológica', 'La ciencia está prohibida', 'No hay universidades'], correct: 1, explanation: 'Los países hispanohablantes enfrentan retos como financiamiento limitado, emigración de científicos y dependencia de tecnología importada.' },

    // Topic 4.2 - Tecnología en la vida diaria (AP Level)
    { topic: '4.2', type: 'multiple_choice', stem: 'La "brecha digital" en América Latina se refiere a:', choices: ['una grieta en los dispositivos', 'la desigualdad en acceso y uso de tecnología entre diferentes grupos sociales', 'la diferencia entre marcas de teléfonos', 'un tipo de virus informático'], correct: 1, explanation: 'La brecha digital describe las desigualdades en acceso a internet y tecnología basadas en factores socioeconómicos y geográficos.' },
    { topic: '4.2', type: 'multiple_choice', stem: '¿Cómo han transformado los teléfonos móviles las economías informales en Latinoamérica?', choices: ['No han tenido ningún efecto', 'Facilitan pagos móviles, comunicación comercial y acceso a mercados', 'Han eliminado todo comercio informal', 'Solo sirven para entretenimiento'], correct: 1, explanation: 'Los móviles han revolucionado el comercio informal permitiendo transacciones, comunicación con clientes y acceso a información de mercado.' },
    { topic: '4.2', type: 'multiple_choice', stem: 'El fenómeno de las "fake news" o noticias falsas en redes sociales hispanohablantes:', choices: ['no existe', 'representa un desafío para la democracia y requiere pensamiento crítico', 'solo afecta a jóvenes', 'es controlado completamente por los gobiernos'], correct: 1, explanation: 'Las noticias falsas son un problema global que requiere alfabetización mediática y pensamiento crítico de los ciudadanos.' },

    // Topic 4.3 - Salud y medicina (AP Level)
    { topic: '4.3', type: 'multiple_choice', stem: '¿Cómo coexisten la medicina tradicional y la medicina moderna en muchas comunidades hispanas?', choices: ['La medicina tradicional ha desaparecido', 'Muchas personas usan ambas según el tipo de enfermedad y sus creencias', 'La medicina moderna está prohibida', 'No hay ninguna interacción entre ellas'], correct: 1, explanation: 'En muchas comunidades, las personas combinan remedios tradicionales con medicina moderna según la situación y sus creencias culturales.' },
    { topic: '4.3', type: 'multiple_choice', stem: 'El sistema de salud universal en países como Cuba y Costa Rica:', choices: ['no existe', 'ha logrado indicadores de salud comparables a países desarrollados', 'es idéntico al sistema estadounidense', 'solo atiende a turistas'], correct: 1, explanation: 'Países como Cuba y Costa Rica han desarrollado sistemas de salud universal con buenos resultados en esperanza de vida y mortalidad infantil.' },
    { topic: '4.3', type: 'multiple_choice', stem: 'El "curanderismo" en la cultura hispana:', choices: ['es ilegal en todos los países', 'es una práctica de sanación tradicional que incluye hierbas y rituales', 'fue inventado recientemente', 'es idéntico a la medicina moderna'], correct: 1, explanation: 'El curanderismo es una tradición de sanación que combina conocimientos de hierbas, espiritualidad y prácticas culturales.' },

    // Topic 4.4 - Ética y tecnología (AP Level)
    { topic: '4.4', type: 'multiple_choice', stem: '¿Qué dilemas éticos plantea el uso de inteligencia artificial en la toma de decisiones?', choices: ['Ninguno, la IA es perfecta', 'Preocupaciones sobre sesgo algorítmico, privacidad y desplazamiento laboral', 'Solo preocupaciones económicas', 'La IA no se usa en países hispanos'], correct: 1, explanation: 'La IA plantea cuestiones éticas sobre prejuicios en algoritmos, vigilancia, privacidad de datos y el futuro del empleo.' },
    { topic: '4.4', type: 'multiple_choice', stem: 'El debate sobre organismos genéticamente modificados (OGM) en Latinoamérica incluye:', choices: ['solo aspectos económicos', 'preocupaciones sobre soberanía alimentaria, biodiversidad y salud', 'apoyo universal sin críticas', 'prohibición total en todos los países'], correct: 1, explanation: 'El debate sobre OGM abarca seguridad alimentaria, control corporativo de semillas, impacto ambiental y derechos de agricultores.' },

    // Topic 4.5 - Vocabulario de ciencia y tecnología (AP Level)
    { topic: '4.5', type: 'multiple_choice', stem: '"Innovador" y "novedoso" son:', choices: ['antónimos', 'sinónimos que describen algo nuevo y original', 'palabras sin relación', 'términos despectivos'], correct: 1, explanation: 'Ambos términos describen algo que introduce nuevas ideas o métodos, aunque "innovador" enfatiza más el aspecto de cambio.' },
    { topic: '4.5', type: 'multiple_choice', stem: '¿Qué significa "alfabetización digital"?', choices: ['Aprender el abecedario', 'Desarrollar competencias para usar tecnología de manera efectiva y crítica', 'Leer libros electrónicos', 'Escribir código de programación'], correct: 1, explanation: 'La alfabetización digital incluye habilidades para usar, evaluar y crear contenido digital de manera crítica.' },
    { topic: '4.5', type: 'multiple_choice', stem: '"Desarrollo sostenible" implica:', choices: ['crecimiento económico sin límites', 'progreso que satisface necesidades actuales sin comprometer las de futuras generaciones', 'detener todo desarrollo', 'solo protección ambiental'], correct: 1, explanation: 'El desarrollo sostenible equilibra crecimiento económico, bienestar social y protección ambiental para el presente y futuro.' },

    // Topic 4.6 - Futuro y condicional (AP Level)
    { topic: '4.6', type: 'multiple_choice', stem: '¿Cuándo usamos el futuro para expresar probabilidad? "¿Dónde estará Juan?"', choices: ['Preguntamos la ubicación exacta', 'Especulamos sobre dónde podría estar Juan ahora', 'Es un error gramatical', 'Preguntamos sobre el futuro de Juan'], correct: 1, explanation: 'El futuro de probabilidad expresa especulación sobre el presente: "¿Dónde estará?" = "Me pregunto dónde está".' },
    { topic: '4.6', type: 'multiple_choice', stem: '"Si tuviera más dinero, viajaría a España" usa condicional porque:', choices: ['es una acción segura', 'expresa una situación hipotética contraria a la realidad', 'describe el pasado', 'es una promesa'], correct: 1, explanation: 'El condicional en oraciones con "si" + imperfecto de subjuntivo expresa situaciones hipotéticas o contrarias a la realidad.' },
    { topic: '4.6', type: 'multiple_choice', stem: '¿Cuál es la diferencia entre "Dijo que vendría" y "Dijo que vendrá"?', choices: ['Ninguna diferencia', '"Vendría" = futuro desde perspectiva pasada; "vendrá" = el hablante cree que aún es válido', 'Ambas son incorrectas', 'Solo la segunda es correcta'], correct: 1, explanation: '"Vendría" es futuro del pasado (condicional); "vendrá" mantiene la perspectiva actual del hablante sobre la promesa.' },
    { topic: '4.6', type: 'multiple_choice', stem: '"¿Podrías ayudarme?" usa condicional para:', choices: ['describir el pasado', 'expresar una petición cortés', 'indicar certeza', 'dar una orden'], correct: 1, explanation: 'El condicional de cortesía suaviza peticiones y solicitudes, haciéndolas más educadas que el presente o imperativo.' },
    { topic: '4.6', type: 'multiple_choice', stem: '"Para el año 2050, habremos desarrollado nuevas tecnologías" usa:', choices: ['futuro simple', 'futuro perfecto para indicar acción completada antes de un momento futuro', 'condicional', 'presente'], correct: 1, explanation: 'El futuro perfecto indica que una acción estará completada antes de un punto específico en el futuro.' },

    // ============================================
    // UNIDAD 5: La vida contemporánea
    // ============================================

    // Topic 5.1 - Educación y carrera (AP Level)
    { topic: '5.1', type: 'multiple_choice', stem: '¿Cómo difiere el sistema educativo en España de muchos países latinoamericanos?', choices: ['No hay diferencias', 'España tiene más influencia del sistema europeo; Latinoamérica tiene diversidad de modelos', 'Latinoamérica no tiene universidades', 'España no tiene educación pública'], correct: 1, explanation: 'Los sistemas educativos varían significativamente, con España siguiendo modelos europeos y países latinoamericanos con sistemas diversos.' },
    { topic: '5.1', type: 'multiple_choice', stem: 'El concepto de "movilidad social" a través de la educación en Latinoamérica:', choices: ['funciona perfectamente para todos', 'enfrenta obstáculos como desigualdad de acceso y calidad educativa', 'no existe', 'solo beneficia a las élites'], correct: 1, explanation: 'Aunque la educación puede promover movilidad social, las desigualdades en acceso y calidad limitan su efectividad.' },
    { topic: '5.1', type: 'multiple_choice', stem: '¿Qué desafíos enfrentan los jóvenes hispanos al entrar al mercado laboral?', choices: ['Ningún desafío', 'Altas tasas de desempleo juvenil, subempleo y trabajo informal', 'Demasiadas ofertas de trabajo', 'Salarios excesivamente altos'], correct: 1, explanation: 'Los jóvenes en países hispanos frecuentemente enfrentan desempleo, trabajos precarios y dificultades para acceder a empleos formales.' },

    // Topic 5.2 - Entretenimiento y ocio (AP Level)
    { topic: '5.2', type: 'multiple_choice', stem: '¿Cómo refleja el fútbol la identidad cultural en países hispanos?', choices: ['Es solo un deporte sin significado cultural', 'Genera identidad colectiva, pasión nacional y puede reflejar divisiones sociales', 'Nadie lo sigue en países hispanos', 'Es exclusivamente un negocio'], correct: 1, explanation: 'El fútbol en países hispanos trasciende el deporte, generando identidades nacionales y locales intensas.' },
    { topic: '5.2', type: 'multiple_choice', stem: 'Las telenovelas latinoamericanas han influido en la cultura global porque:', choices: ['son baratas de producir', 'han exportado narrativas, estéticas y vocabulario a todo el mundo', 'solo se ven en Latinoamérica', 'copian exactamente las series estadounidenses'], correct: 1, explanation: 'Las telenovelas latinoamericanas se exportan globalmente, influyendo en formatos televisivos y cultura popular mundial.' },
    { topic: '5.2', type: 'multiple_choice', stem: 'El "botellón" en España es:', choices: ['un tipo de vino', 'una reunión social de jóvenes para beber en espacios públicos', 'una tradición religiosa', 'un baile tradicional'], correct: 1, explanation: 'El botellón es una práctica social juvenil española de reunirse a beber en espacios públicos, generando debates sobre regulación.' },

    // Topic 5.3 - Viajes y turismo (AP Level)
    { topic: '5.3', type: 'multiple_choice', stem: 'El "turismo sostenible" busca:', choices: ['maximizar ganancias sin considerar impacto', 'equilibrar beneficios económicos con conservación ambiental y cultural', 'eliminar todo turismo', 'solo atraer turistas ricos'], correct: 1, explanation: 'El turismo sostenible busca beneficios económicos mientras protege el medio ambiente y las culturas locales.' },
    { topic: '5.3', type: 'multiple_choice', stem: '¿Qué impacto tiene el turismo masivo en ciudades como Barcelona o Cartagena?', choices: ['Solo beneficios positivos', 'Puede causar gentrificación, contaminación y pérdida de autenticidad cultural', 'Ningún impacto', 'Reduce el costo de vida para locales'], correct: 1, explanation: 'El turismo masivo puede aumentar costos de vivienda, degradar el medio ambiente y transformar negativamente comunidades locales.' },
    { topic: '5.3', type: 'multiple_choice', stem: 'El Camino de Santiago atrae peregrinos porque:', choices: ['es el camino más corto a España', 'combina espiritualidad, historia, cultura y desafío personal', 'es obligatorio para los españoles', 'no requiere ningún esfuerzo físico'], correct: 1, explanation: 'El Camino ofrece una experiencia que combina elementos espirituales, culturales, históricos y de superación personal.' },

    // Topic 5.4 - Comida y cocina (AP Level)
    { topic: '5.4', type: 'multiple_choice', stem: '¿Cómo refleja la gastronomía mexicana su historia multicultural?', choices: ['Solo usa ingredientes europeos', 'Fusiona tradiciones indígenas, españolas, africanas y otras influencias', 'Rechaza todas las influencias extranjeras', 'Es idéntica a la española'], correct: 1, explanation: 'La cocina mexicana es producto del mestizaje culinario entre tradiciones prehispánicas, coloniales y posteriores influencias.' },
    { topic: '5.4', type: 'multiple_choice', stem: 'El concepto de "slow food" en oposición a "fast food" promueve:', choices: ['comer más rápido', 'valorar ingredientes locales, tradiciones culinarias y comer conscientemente', 'solo comida cara', 'eliminar toda comida tradicional'], correct: 1, explanation: 'El movimiento slow food valora la producción local, las tradiciones culinarias y una relación más consciente con la alimentación.' },
    { topic: '5.4', type: 'multiple_choice', stem: '¿Por qué el maíz es tan importante en las culturas mesoamericanas?', choices: ['Es el único cultivo posible', 'Tiene significado nutricional, económico, cultural y espiritual profundo', 'Fue introducido por los españoles', 'Solo se usa para alimentar animales'], correct: 1, explanation: 'El maíz es fundamental en la cosmovisión, religión, economía y alimentación de las culturas mesoamericanas desde tiempos prehispánicos.' },

    // Topic 5.5 - Vocabulario de vida diaria (AP Level)
    { topic: '5.5', type: 'multiple_choice', stem: '"Hacer cola" y "hacer fila" son ejemplos de:', choices: ['errores gramaticales', 'variación regional del español para la misma acción', 'palabras con significados opuestos', 'términos técnicos'], correct: 1, explanation: '"Hacer cola" (España) y "hacer fila" (Latinoamérica) son variantes regionales para esperar en línea.' },
    { topic: '5.5', type: 'multiple_choice', stem: '¿Qué significa "ir de tapas" en la cultura española?', choices: ['Ir de compras', 'Ir de bar en bar comiendo pequeños platos', 'Ir a una fiesta formal', 'Ir a trabajar'], correct: 1, explanation: 'Ir de tapas es la práctica social española de visitar varios bares probando pequeños platos en cada uno.' },
    { topic: '5.5', type: 'multiple_choice', stem: '"El qué dirán" se refiere a:', choices: ['una pregunta gramatical', 'la preocupación por la opinión y juicio de los demás', 'un programa de televisión', 'una expresión de sorpresa'], correct: 1, explanation: '"El qué dirán" refleja la importancia de la opinión social y la reputación en culturas hispanas.' },

    // Topic 5.6 - Mandatos (AP Level)
    { topic: '5.6', type: 'multiple_choice', stem: '¿Cuál es la forma correcta del mandato negativo informal para "ir"?', choices: ['No ve', 'No vayas', 'No vas', 'No irás'], correct: 1, explanation: 'Los mandatos negativos informales usan el subjuntivo: no vayas, no hables, no comas.' },
    { topic: '5.6', type: 'multiple_choice', stem: '¿Dónde se colocan los pronombres con mandatos afirmativos?', choices: ['Antes del verbo', 'Después del verbo, unidos a él', 'No se pueden usar pronombres', 'En cualquier lugar'], correct: 1, explanation: 'Con mandatos afirmativos, los pronombres se adjuntan al final del verbo: Dámelo, Hazlo, Escríbele.' },
    { topic: '5.6', type: 'multiple_choice', stem: '"Sentémonos" es un ejemplo de:', choices: ['mandato informal', 'mandato formal', 'mandato de nosotros (let\'s)', 'un error gramatical'], correct: 2, explanation: 'Los mandatos de "nosotros" expresan "let\'s" y pueden formarse con el subjuntivo: sentémonos, hablemos, comamos.' },
    { topic: '5.6', type: 'multiple_choice', stem: '¿Cuál es el mandato formal (usted) de "decir"?', choices: ['Dice', 'Diga', 'Di', 'Decía'], correct: 1, explanation: 'Los mandatos formales usan formas del subjuntivo: diga (usted), digan (ustedes).' },
    { topic: '5.6', type: 'multiple_choice', stem: '¿Por qué "Ven acá" es correcto pero "Ve acá" es incorrecto para el mandato informal de venir?', choices: ['Ambos son correctos', '"Ven" es el mandato irregular de venir; "ve" es de ir o ver', 'Ambos son incorrectos', '"Ve" es más formal'], correct: 1, explanation: 'Venir tiene mandato informal irregular "ven". "Ve" es el mandato de ir (go) o ver (see, look).' },

    // ============================================
    // UNIDAD 6: Los desafíos mundiales
    // ============================================

    // Topic 6.1 - Problemas ambientales (AP Level)
    { topic: '6.1', type: 'multiple_choice', stem: 'La deforestación del Amazonas afecta a todo el planeta porque:', choices: ['solo afecta a Brasil', 'el Amazonas produce oxígeno, almacena carbono y regula el clima global', 'la deforestación no tiene efectos negativos', 'el Amazonas no es importante'], correct: 1, explanation: 'El Amazonas es crucial para el clima global, la biodiversidad y el ciclo del carbono, afectando a todo el planeta.' },
    { topic: '6.1', type: 'multiple_choice', stem: '¿Qué países hispanohablantes son más vulnerables al cambio climático?', choices: ['Ninguno es vulnerable', 'Países costeros y centroamericanos por huracanes, sequías y aumento del nivel del mar', 'Solo España', 'Los países sin costa'], correct: 1, explanation: 'Países como Honduras, Guatemala y las islas del Caribe son especialmente vulnerables a eventos climáticos extremos.' },
    { topic: '6.1', type: 'multiple_choice', stem: 'El concepto de "Buen Vivir" o "Sumak Kawsay" de origen andino propone:', choices: ['desarrollo económico ilimitado', 'armonía entre humanos y naturaleza como alternativa al desarrollo occidental', 'explotación de recursos naturales', 'ignorar el medio ambiente'], correct: 1, explanation: 'El Buen Vivir es una filosofía indígena que propone equilibrio con la naturaleza como alternativa al modelo de desarrollo occidental.' },

    // Topic 6.2 - Desigualdad social y económica (AP Level)
    { topic: '6.2', type: 'multiple_choice', stem: 'Latinoamérica es considerada la región más desigual del mundo porque:', choices: ['todos tienen el mismo ingreso', 'existe una gran brecha entre ricos y pobres en distribución de riqueza e ingresos', 'la pobreza no existe', 'todos son extremadamente ricos'], correct: 1, explanation: 'América Latina tiene los índices de desigualdad más altos del mundo, con grandes diferencias en ingresos, educación y oportunidades.' },
    { topic: '6.2', type: 'multiple_choice', stem: 'Los programas de transferencias condicionadas como "Bolsa Familia" buscan:', choices: ['dar dinero sin condiciones', 'combatir la pobreza vinculando ayuda económica a asistencia escolar y atención médica', 'solo ayudar a los ricos', 'eliminar toda ayuda social'], correct: 1, explanation: 'Estos programas condicionan la ayuda económica a que las familias envíen a sus hijos a la escuela y acudan a centros de salud.' },
    { topic: '6.2', type: 'multiple_choice', stem: 'La "economía informal" en Latinoamérica:', choices: ['no existe', 'emplea a millones de personas sin protecciones laborales ni beneficios', 'es ilegal en todos los países', 'solo incluye actividades criminales'], correct: 1, explanation: 'La economía informal emplea a gran parte de la población en trabajos sin contratos, seguridad social ni protecciones laborales.' },

    // Topic 6.3 - Derechos humanos y paz (AP Level)
    { topic: '6.3', type: 'multiple_choice', stem: 'El proceso de paz en Colombia buscó resolver:', choices: ['un conflicto deportivo', 'décadas de conflicto armado entre el gobierno, guerrillas y paramilitares', 'disputas comerciales', 'diferencias culinarias'], correct: 1, explanation: 'El proceso de paz colombiano intentó terminar más de 50 años de conflicto armado interno que causó millones de desplazados.' },
    { topic: '6.3', type: 'multiple_choice', stem: 'Las "Madres de la Plaza de Mayo" en Argentina son conocidas por:', choices: ['vender productos en la plaza', 'exigir justicia por sus hijos desaparecidos durante la dictadura militar', 'organizar festivales', 'promover el turismo'], correct: 1, explanation: 'Las Madres se convirtieron en símbolo de resistencia al exigir información sobre los desaparecidos durante la dictadura (1976-1983).' },
    { topic: '6.3', type: 'multiple_choice', stem: 'El feminicidio en Latinoamérica es un problema que:', choices: ['no existe', 'refleja violencia de género sistemática y ha motivado movimientos como "Ni Una Menos"', 'solo afecta a un país', 'ha sido completamente resuelto'], correct: 1, explanation: 'El feminicidio es un problema grave en la región que ha generado movimientos sociales exigiendo justicia y cambios legales.' },

    // Topic 6.4 - Población y demografía (AP Level)
    { topic: '6.4', type: 'multiple_choice', stem: 'La migración de Centroamérica hacia Estados Unidos es impulsada principalmente por:', choices: ['turismo', 'violencia, pobreza, falta de oportunidades y reunificación familiar', 'el buen clima de EE.UU.', 'requisitos legales'], correct: 1, explanation: 'Los factores de expulsión incluyen violencia, pobreza y falta de oportunidades; los de atracción incluyen empleo y familia.' },
    { topic: '6.4', type: 'multiple_choice', stem: 'El "envejecimiento poblacional" que enfrentan países como España significa:', choices: ['que todos viven más sanos', 'una proporción creciente de personas mayores con implicaciones económicas y sociales', 'que nacen más niños', 'que la población es más joven'], correct: 1, explanation: 'El envejecimiento poblacional presenta desafíos para sistemas de pensiones, salud y la economía en general.' },
    { topic: '6.4', type: 'multiple_choice', stem: 'El fenómeno de la "urbanización" en Latinoamérica ha resultado en:', choices: ['menos ciudades', 'crecimiento de megaciudades con desafíos de vivienda, transporte y servicios', 'abandono de todas las ciudades', 'distribución perfecta de la población'], correct: 1, explanation: 'La rápida urbanización ha creado megaciudades con problemas de infraestructura, vivienda informal y desigualdad.' },

    // Topic 6.5 - Vocabulario de desafíos globales (AP Level)
    { topic: '6.5', type: 'multiple_choice', stem: '¿Qué significa "erradicar" en el contexto de problemas sociales?', choices: ['aumentar', 'eliminar completamente', 'ignorar', 'estudiar'], correct: 1, explanation: 'Erradicar significa eliminar algo de raíz, completamente, como en "erradicar la pobreza".' },
    { topic: '6.5', type: 'multiple_choice', stem: '"Desarrollo sostenible" y "desarrollo sustentable" son:', choices: ['términos opuestos', 'sinónimos que varían según la región hispanohablante', 'conceptos no relacionados', 'errores gramaticales'], correct: 1, explanation: 'Ambos términos se refieren al mismo concepto, con "sostenible" más usado en España y "sustentable" en Latinoamérica.' },
    { topic: '6.5', type: 'multiple_choice', stem: '"Concienciar" o "concientizar" a la población significa:', choices: ['dormir a la gente', 'hacer que las personas tomen conciencia de un problema', 'ignorar los problemas', 'crear nuevos problemas'], correct: 1, explanation: 'Concienciar/concientizar significa educar y hacer que las personas sean conscientes de problemas importantes.' },

    // Topic 6.6 - Tiempos perfectos y repaso (AP Level)
    { topic: '6.6', type: 'multiple_choice', stem: '"He vivido en tres países" vs. "Viví en tres países". ¿Cuál sugiere que aún podrías vivir en más?', choices: ['La segunda', 'La primera, porque el presente perfecto conecta el pasado con el presente', 'Ambas significan lo mismo', 'Ninguna'], correct: 1, explanation: 'El presente perfecto sugiere una experiencia relevante al presente y potencialmente abierta; el pretérito presenta la acción como cerrada.' },
    { topic: '6.6', type: 'multiple_choice', stem: '"Había terminado el trabajo cuando llegó mi jefe" usa pluscuamperfecto para:', choices: ['describir una acción futura', 'indicar que una acción pasada ocurrió antes de otra acción pasada', 'expresar duda', 'dar una orden'], correct: 1, explanation: 'El pluscuamperfecto indica una acción completada antes de otro momento en el pasado (past before the past).' },
    { topic: '6.6', type: 'multiple_choice', stem: '"Ojalá hubiera estudiado más" expresa:', choices: ['satisfacción con el pasado', 'arrepentimiento sobre algo que no hiciste', 'un plan futuro', 'una orden'], correct: 1, explanation: 'Ojalá + pluscuamperfecto de subjuntivo expresa un deseo sobre el pasado que no se cumplió (arrepentimiento).' },
    { topic: '6.6', type: 'multiple_choice', stem: '¿Cuál es la diferencia entre "Si hubiera sabido" y "Si supiera"?', choices: ['Ninguna diferencia', '"Hubiera sabido" = contrario al pasado; "supiera" = contrario al presente', 'Ambas se refieren al futuro', 'Son intercambiables'], correct: 1, explanation: 'Pluscuamperfecto de subjuntivo refiere a situaciones hipotéticas del pasado; imperfecto de subjuntivo al presente.' },
    { topic: '6.6', type: 'multiple_choice', stem: '"Para cuando llegues, ya habré terminado" combina:', choices: ['dos pasados', 'futuro perfecto (acción completada en el futuro) con subjuntivo (evento futuro incierto)', 'dos presentes', 'dos imperfectos'], correct: 1, explanation: 'Esta estructura combina futuro perfecto para una acción que estará completada y subjuntivo para el evento futuro incierto.' }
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
    "Es un martes cualquiera en Montgomery Bell Academy...",
    "Pasas tu carnet de estudiante por el lector y abres las pesadas puertas metálicas del Carter Building, camino a la clase de español.",
    "Pero algo se siente diferente. El pasillo se extiende más de lo normal, las luces fluorescentes parpadean.",
    "Das otro paso—y el suelo se mueve bajo tus pies.",
    "Cuando abres los ojos, estás parado en un sendero de piedra. Las montañas se alzan en la distancia.",
    "Un letrero desgastado dice: 'Saint-Jean-Pied-de-Port — El Camino de Santiago'",
    "Una vieja peregrina se acerca. 'La única manera de volver,' dice, 'es hacia adelante. Completa El Camino.'",
    "Te entrega una credencial de cuero gastado. 'Recoge los sellos. Domina el idioma. Encuentra tu camino a casa.'"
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
        const statusText = isMastered ? 'Dominado' : `${progress.streak}/${Game.MASTERY_THRESHOLD}`;
        card.innerHTML = `
            <div class="topic-info">
                <div class="topic-number">Tema ${topic.id}</div>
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
            alert('Aún no hay preguntas de práctica para este tema. ¡Próximamente!');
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
        document.getElementById('next-puzzle-btn').textContent = result.justMastered ? 'Continuar' : 'Siguiente';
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
        document.getElementById('feedback-explanation').innerHTML = 'Ya has demostrado tu dominio de este tema. ¡Buen trabajo!';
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
// SEÑOR PAOLICCHI AVATAR
// ============================================
const SenorPaolicchi = (function() {
    let bubbleTimeout = null;
    let isOpen = false;

    const phrases = [
        "La vida es dura.",
        "El camino no es fácil, pero vale la pena.",
        "Así es la vida.",
        "No hay atajo en el aprendizaje.",
        "El que no arriesga, no gana... pero a veces igual pierde.",
        "La vida te pone a prueba todos los días.",
        "Hay días buenos y días malos. Hoy es un día.",
        "El sufrimiento construye el carácter.",
        "Nada en la vida es gratis.",
        "A veces las cosas son difíciles. Eso es todo.",
        "La excelencia tiene un precio.",
        "El mundo no te espera.",
        "Sin esfuerzo, no hay progreso.",
        "La paciencia es la madre de todas las virtudes... y cuesta mucho.",
        "Más vale tarde que nunca, pero más vale nunca tarde.",
    ];

    function getRandomPhrase() {
        return phrases[Math.floor(Math.random() * phrases.length)];
    }

    function showBubble() {
        const bubble = document.getElementById('paolicchi-bubble');
        const avatar = document.getElementById('senor-paolicchi-avatar');
        if (!bubble || !avatar) return;

        bubble.textContent = getRandomPhrase();
        bubble.classList.add('visible');
        avatar.classList.add('paolicchi-talking');

        setTimeout(function() {
            avatar.classList.remove('paolicchi-talking');
        }, 1200);

        clearTimeout(bubbleTimeout);
        bubbleTimeout = setTimeout(function() {
            hideBubble();
        }, 7000);

        isOpen = true;
    }

    function hideBubble() {
        const bubble = document.getElementById('paolicchi-bubble');
        if (bubble) bubble.classList.remove('visible');
        isOpen = false;
    }

    function show() {
        const avatar = document.getElementById('senor-paolicchi-avatar');
        if (avatar) avatar.classList.add('paolicchi-visible');
    }

    function hide() {
        const avatar = document.getElementById('senor-paolicchi-avatar');
        if (avatar) {
            avatar.classList.remove('paolicchi-visible');
            hideBubble();
        }
    }

    function init() {
        const avatar = document.getElementById('senor-paolicchi-avatar');
        if (!avatar) return;

        avatar.addEventListener('click', function(e) {
            e.stopPropagation();
            if (isOpen) {
                hideBubble();
            } else {
                showBubble();
            }
        });

        // Click outside closes bubble
        document.addEventListener('click', function() {
            if (isOpen) hideBubble();
        });

        show();
    }

    return { init: init, show: show, hide: hide };
})();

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
    SenorPaolicchi.init();

    // Load leaderboard when viewing it
    document.getElementById('view-leaderboard-btn').addEventListener('click', () => {
        Leaderboard.loadLeaderboard();
    });

    console.log('Game initialized! ¡Buen Camino!');

    // Debug tools
    window.ElCaminoDebug = {
        Game, UI, Locations, Lessons, Puzzles, Auth, Leaderboard, SenorPaolicchi,
        resetGame: () => { Game.clearSave(); location.reload(); },
        getState: () => Game.getState(),
        grantAllSellos: () => {
            Locations.getRegionIds().forEach(id => Game.collectSello(id));
            console.log('All sellos granted!');
        }
    };
});
