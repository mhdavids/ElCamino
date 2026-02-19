/**
 * locations.js - El Camino de Santiago Locations
 * Defines all 6 stops along the pilgrimage route
 * Each corresponds to an AP Spanish Language unit
 */

const regions = {
    'saint-jean': {
        id: 'saint-jean',
        name: 'Saint-Jean-Pied-de-Port',
        unit: 1,
        unitName: 'Las familias y las comunidades',
        unitNameEnglish: 'Families and Communities',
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
        unitNameEnglish: 'Personal and Public Identities',
        icon: '🐂',
        selloSymbol: '🐂',
        description: `
            <p>The streets of Pamplona stretch before you, famous for the Running of the Bulls and the vibrant
            Festival of San Fermín. This city pulses with questions of identity—who we are, who we show the world.</p>
            <p>Pilgrims have walked these same cobblestones, reflecting on their place in the world.
            Now it is your turn to explore the themes of <strong>personal and public identity</strong>.</p>
            <p>What shapes who we are? How do we present ourselves to others? How does culture influence identity?</p>
        `,
        selloMessage: 'In Pamplona, you have explored the depths of personal and public identity. Another sello marks your credential—you are finding yourself on this journey.',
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
        unitNameEnglish: 'Beauty and Aesthetics',
        icon: '⛪',
        selloSymbol: '🎨',
        description: `
            <p>The magnificent Gothic cathedral of Burgos rises before you, its spires reaching toward heaven.
            This UNESCO World Heritage site has inspired artists, poets, and pilgrims for centuries.</p>
            <p>In Burgos, you will contemplate <strong>beauty and aesthetics</strong>—how art, architecture,
            literature, and music reflect and shape our understanding of the world.</p>
            <p>From the paintings of Goya to the poetry of Neruda, from flamenco to reggaetón—beauty takes many forms.</p>
        `,
        selloMessage: 'Beneath the soaring arches of Burgos Cathedral, you have discovered the beauty in Spanish and Latin American arts. Your artistic awakening earns another sello.',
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
        unitNameEnglish: 'Science and Technology',
        icon: '🦁',
        selloSymbol: '🔬',
        description: `
            <p>León, the ancient Roman city, bridges past and future. Its medieval walls stand alongside
            modern innovations, reminding us that progress builds on history.</p>
            <p>Here you will explore <strong>science and technology</strong> in the Spanish-speaking world—
            from ancient astronomical knowledge of the Maya to modern medical breakthroughs in Spain.</p>
            <p>How does technology change our lives? What ethical questions do scientific advances raise?</p>
        `,
        selloMessage: 'In León, where ancient wisdom meets modern innovation, you have mastered the language of science and technology. Your credential grows heavier with knowledge.',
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
        unitNameEnglish: 'Contemporary Life',
        icon: '🏰',
        selloSymbol: '🎭',
        description: `
            <p>The Templar Castle of Ponferrada looms on the hillside, a fortress built to protect pilgrims
            on this very route. Now it stands as a testament to how life changes across generations.</p>
            <p>In Ponferrada, you will examine <strong>contemporary life</strong>—education, careers,
            leisure, travel, and the rhythms of daily existence in Spanish-speaking cultures.</p>
            <p>What does a typical day look like in Madrid, Mexico City, or Buenos Aires?</p>
        `,
        selloMessage: 'Among the towers of the Templar fortress, you have learned the vocabulary of contemporary life. Another sello—you are almost home.',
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
        unitNameEnglish: 'Global Challenges',
        icon: '🐚',
        selloSymbol: '🌍',
        description: `
            <p>At last—the spires of the Cathedral of Santiago de Compostela rise before you.
            For over a millennium, pilgrims have wept with joy at this sight. You have nearly completed El Camino.</p>
            <p>But the final stage demands that you confront the <strong>global challenges</strong> facing
            our world: climate change, inequality, human rights, and the quest for peace.</p>
            <p>Complete this final stage, and the doors of the Carter Building will appear once more.</p>
        `,
        selloMessage: '¡Buen Camino! You have reached Santiago de Compostela and confronted the challenges facing our global community. Your final sello completes the credential—the way home is open.',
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

/**
 * Get a region by ID
 */
export function getRegion(regionId) {
    return regions[regionId] || null;
}

/**
 * Get all regions
 */
export function getAllRegions() {
    return Object.values(regions);
}

/**
 * Get region IDs
 */
export function getRegionIds() {
    return Object.keys(regions);
}

/**
 * Get topics for a region
 */
export function getTopicsForRegion(regionId) {
    const region = regions[regionId];
    return region ? region.topics : [];
}

/**
 * Get topic IDs for a region
 */
export function getTopicIdsForRegion(regionId) {
    return getTopicsForRegion(regionId).map(t => t.id);
}

/**
 * Find which region a topic belongs to
 */
export function getRegionForTopic(topicId) {
    for (const region of Object.values(regions)) {
        if (region.topics.some(t => t.id === topicId)) {
            return region;
        }
    }
    return null;
}

export { regions };
