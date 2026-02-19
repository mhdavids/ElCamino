/**
 * puzzles.js - Problem Bank
 * AP Spanish Language questions for all topics
 * Includes vocabulary, grammar, reading, and cultural questions
 */

const puzzles = [
    // ============================================
    // TOPIC 1.1: Family Structure and Roles
    // ============================================
    {
        topic: '1.1',
        type: 'multiple_choice',
        difficulty: 'easy',
        stem: '¿Cómo se dice "grandparents" en español?',
        choices: ['los padres', 'los abuelos', 'los tíos', 'los primos'],
        correct: 1,
        explanation: '"Los abuelos" means grandparents. "Los padres" = parents, "los tíos" = aunts/uncles, "los primos" = cousins.'
    },
    {
        topic: '1.1',
        type: 'multiple_choice',
        difficulty: 'easy',
        stem: 'Mi madre y mi padre son mis ___.',
        choices: ['hijos', 'padres', 'hermanos', 'abuelos'],
        correct: 1,
        explanation: '"Padres" means parents. Your mother (madre) and father (padre) are your parents (padres).'
    },
    {
        topic: '1.1',
        type: 'multiple_choice',
        difficulty: 'medium',
        stem: 'El hijo de mi tío es mi ___.',
        choices: ['hermano', 'primo', 'sobrino', 'nieto'],
        correct: 1,
        explanation: 'El hijo de tu tío es tu primo (cousin). Your uncle\'s son is your cousin.'
    },
    {
        topic: '1.1',
        type: 'multiple_choice',
        difficulty: 'medium',
        stem: 'In Hispanic culture, godparents (padrinos) are considered:',
        choices: [
            'Only ceremonial figures',
            'Part of the extended family with real responsibilities',
            'Less important than in American culture',
            'Only relevant for religious ceremonies'
        ],
        correct: 1,
        explanation: 'In Hispanic culture, padrinos are considered part of the family and have important responsibilities for their godchildren (ahijados).'
    },
    {
        topic: '1.1',
        type: 'multiple_choice',
        difficulty: 'medium',
        stem: '¿Quién es la hermana de mi madre?',
        choices: ['mi abuela', 'mi prima', 'mi tía', 'mi sobrina'],
        correct: 2,
        explanation: 'La hermana de tu madre es tu tía (aunt).'
    },
    {
        topic: '1.1',
        type: 'multiple_choice',
        difficulty: 'hard',
        stem: 'La hija de mi hermano es mi ___.',
        choices: ['prima', 'sobrina', 'nieta', 'ahijada'],
        correct: 1,
        explanation: 'La hija de tu hermano es tu sobrina (niece).'
    },
    {
        topic: '1.1',
        type: 'multiple_choice',
        difficulty: 'easy',
        stem: '¿Cuál es el plural de "el hermano"?',
        choices: ['las hermanas', 'los hermanos', 'el hermanos', 'los hermanas'],
        correct: 1,
        explanation: '"Los hermanos" is the plural. Note: "los hermanos" can mean brothers OR siblings (brothers and sisters).'
    },
    {
        topic: '1.1',
        type: 'multiple_choice',
        difficulty: 'hard',
        stem: 'Los padres de mis padres son mis ___.',
        choices: ['bisabuelos', 'abuelos', 'tatarabuelos', 'suegros'],
        correct: 1,
        explanation: 'Los padres de tus padres son tus abuelos (grandparents). Bisabuelos = great-grandparents.'
    },

    // ============================================
    // TOPIC 1.2: Traditions and Celebrations
    // ============================================
    {
        topic: '1.2',
        type: 'multiple_choice',
        difficulty: 'easy',
        stem: 'El Día de los Muertos se celebra en:',
        choices: ['octubre', 'noviembre', 'diciembre', 'enero'],
        correct: 1,
        explanation: 'El Día de los Muertos se celebra el 1 y 2 de noviembre.'
    },
    {
        topic: '1.2',
        type: 'multiple_choice',
        difficulty: 'easy',
        stem: '¿Qué es una quinceañera?',
        choices: [
            'A wedding celebration',
            'A girl\'s 15th birthday celebration',
            'A graduation party',
            'A religious confirmation'
        ],
        correct: 1,
        explanation: 'La quinceañera es la celebración del cumpleaños número 15 de una chica, marking her transition to womanhood.'
    },
    {
        topic: '1.2',
        type: 'multiple_choice',
        difficulty: 'medium',
        stem: 'Las flores tradicionales del Día de los Muertos son:',
        choices: ['las rosas', 'los claveles', 'los cempasúchil', 'los tulipanes'],
        correct: 2,
        explanation: 'El cempasúchil (marigold) es la flor tradicional. Su color naranja brillante guía a los espíritus de regreso.'
    },
    {
        topic: '1.2',
        type: 'multiple_choice',
        difficulty: 'medium',
        stem: '¿Qué se pone en una ofrenda del Día de los Muertos?',
        choices: [
            'Solo flores',
            'Fotos, comida favorita, y objetos personales del difunto',
            'Solo velas',
            'Solo pan de muerto'
        ],
        correct: 1,
        explanation: 'Una ofrenda incluye fotos del difunto, su comida favorita, objetos personales, flores, velas, y pan de muerto.'
    },
    {
        topic: '1.2',
        type: 'multiple_choice',
        difficulty: 'medium',
        stem: 'En España, los niños reciben regalos el 6 de enero de:',
        choices: ['Papá Noel', 'el conejo de Pascua', 'los Reyes Magos', 'San Valentín'],
        correct: 2,
        explanation: 'En España, los Reyes Magos (Three Kings/Wise Men) traen regalos a los niños el 6 de enero.'
    },
    {
        topic: '1.2',
        type: 'multiple_choice',
        difficulty: 'hard',
        stem: '"La Nochebuena" se refiere a:',
        choices: [
            'La noche de Año Nuevo',
            'La noche antes de Navidad',
            'La noche de Halloween',
            'Cualquier noche especial'
        ],
        correct: 1,
        explanation: 'La Nochebuena es Christmas Eve, la noche del 24 de diciembre.'
    },
    {
        topic: '1.2',
        type: 'multiple_choice',
        difficulty: 'hard',
        stem: 'Las "posadas" son celebraciones navideñas típicas de:',
        choices: ['España', 'Argentina', 'México', 'Cuba'],
        correct: 2,
        explanation: 'Las posadas son una tradición mexicana que recrea el viaje de María y José buscando alojamiento.'
    },
    {
        topic: '1.2',
        type: 'multiple_choice',
        difficulty: 'easy',
        stem: '¿Qué es el "pan de muerto"?',
        choices: [
            'A type of bread eaten on Day of the Dead',
            'A sad poem',
            'A funeral song',
            'A type of flower'
        ],
        correct: 0,
        explanation: 'El pan de muerto es un pan dulce tradicional que se come durante el Día de los Muertos.'
    },

    // ============================================
    // TOPIC 1.3: Community and Neighborhood
    // ============================================
    {
        topic: '1.3',
        type: 'multiple_choice',
        difficulty: 'easy',
        stem: '¿Cómo se dice "neighbor" en español?',
        choices: ['el barrio', 'el vecino', 'el pueblo', 'el edificio'],
        correct: 1,
        explanation: '"El vecino" (or "la vecina") means neighbor.'
    },
    {
        topic: '1.3',
        type: 'multiple_choice',
        difficulty: 'easy',
        stem: 'La plaza central de un pueblo es importante porque:',
        choices: [
            'Es solo para turistas',
            'Es el centro de la vida comunitaria',
            'Solo se usa para mercados',
            'Está cerrada la mayoría del tiempo'
        ],
        correct: 1,
        explanation: 'La plaza es el corazón de la comunidad, un lugar de reunión, celebración, y convivencia.'
    },
    {
        topic: '1.3',
        type: 'multiple_choice',
        difficulty: 'medium',
        stem: '¿Qué es "el paseo"?',
        choices: [
            'A shopping mall',
            'An evening stroll through town',
            'A type of dance',
            'A formal dinner'
        ],
        correct: 1,
        explanation: 'El paseo es la tradición de caminar por la plaza o las calles principales por la tarde, saludando a vecinos y amigos.'
    },
    {
        topic: '1.3',
        type: 'multiple_choice',
        difficulty: 'medium',
        stem: 'El concepto de "la convivencia" se refiere a:',
        choices: [
            'Living alone',
            'Living together harmoniously in community',
            'Having a party',
            'Going to school'
        ],
        correct: 1,
        explanation: 'La convivencia es el arte de vivir juntos en armonía, un valor importante en las comunidades hispanas.'
    },
    {
        topic: '1.3',
        type: 'multiple_choice',
        difficulty: 'hard',
        stem: '¿Qué es "la minga" en la cultura andina?',
        choices: [
            'A type of food',
            'Collective community work',
            'A religious ceremony',
            'A type of music'
        ],
        correct: 1,
        explanation: 'La minga es una tradición andina de trabajo colectivo donde la comunidad se une para completar proyectos comunes.'
    },

    // ============================================
    // TOPIC 1.4: Citizenship and Social Responsibility
    // ============================================
    {
        topic: '1.4',
        type: 'multiple_choice',
        difficulty: 'easy',
        stem: '¿Cómo se dice "rights" en español?',
        choices: ['los deberes', 'los derechos', 'las leyes', 'los votos'],
        correct: 1,
        explanation: '"Los derechos" means rights. "Los deberes" = duties, "las leyes" = laws.'
    },
    {
        topic: '1.4',
        type: 'multiple_choice',
        difficulty: 'medium',
        stem: '"El voluntariado" significa:',
        choices: ['voting', 'volunteering', 'protesting', 'traveling'],
        correct: 1,
        explanation: 'El voluntariado es volunteer work, una forma importante de contribuir a la comunidad.'
    },
    {
        topic: '1.4',
        type: 'multiple_choice',
        difficulty: 'medium',
        stem: '"El bien común" se refiere a:',
        choices: [
            'Personal wealth',
            'The common good of society',
            'A type of government',
            'A community center'
        ],
        correct: 1,
        explanation: 'El bien común es el bienestar de toda la sociedad, no solo de individuos.'
    },
    {
        topic: '1.4',
        type: 'multiple_choice',
        difficulty: 'hard',
        stem: 'Las Madres de la Plaza de Mayo en Argentina son conocidas por:',
        choices: [
            'Cooking traditional foods',
            'Demanding justice for their disappeared children',
            'Teaching Spanish',
            'Creating art'
        ],
        correct: 1,
        explanation: 'Las Madres de la Plaza de Mayo son activistas que buscan justicia por sus hijos desaparecidos durante la dictadura militar.'
    },

    // ============================================
    // TOPIC 1.5: Vocabulary - La familia y la comunidad
    // ============================================
    {
        topic: '1.5',
        type: 'multiple_choice',
        difficulty: 'easy',
        stem: '¿Cuál es el antónimo de "llevarse bien"?',
        choices: ['llevarse mal', 'llevarse mejor', 'llevarse poco', 'llevarse mucho'],
        correct: 0,
        explanation: '"Llevarse mal" es el opuesto de "llevarse bien" (to get along well vs. to get along poorly).'
    },
    {
        topic: '1.5',
        type: 'multiple_choice',
        difficulty: 'medium',
        stem: '"Criar" significa:',
        choices: ['to cry', 'to raise (children)', 'to create', 'to believe'],
        correct: 1,
        explanation: '"Criar" means to raise or bring up children. "Llorar" = to cry, "crear" = to create, "creer" = to believe.'
    },
    {
        topic: '1.5',
        type: 'multiple_choice',
        difficulty: 'medium',
        stem: '"Reunirse" significa:',
        choices: ['to leave', 'to gather together', 'to argue', 'to forget'],
        correct: 1,
        explanation: '"Reunirse" means to gather together, to meet. La familia se reúne = the family gathers.'
    },
    {
        topic: '1.5',
        type: 'multiple_choice',
        difficulty: 'hard',
        stem: '"El sentido de pertenencia" se traduce como:',
        choices: [
            'The sense of belonging',
            'The feeling of sadness',
            'The idea of ownership',
            'The meaning of family'
        ],
        correct: 0,
        explanation: '"El sentido de pertenencia" means the sense of belonging, feeling part of a community or group.'
    },

    // ============================================
    // TOPIC 1.6: Grammar - Present Tense and Ser vs. Estar
    // ============================================
    {
        topic: '1.6',
        type: 'multiple_choice',
        difficulty: 'easy',
        stem: 'Yo ___ estudiante.',
        choices: ['soy', 'estoy', 'es', 'está'],
        correct: 0,
        explanation: 'Use "ser" for identity/profession: "Yo soy estudiante" (I am a student).'
    },
    {
        topic: '1.6',
        type: 'multiple_choice',
        difficulty: 'easy',
        stem: 'Mi familia ___ en la casa.',
        choices: ['es', 'está', 'son', 'están'],
        correct: 3,
        explanation: 'Use "estar" for location: "Mi familia está en la casa." (están because familia refers to multiple people)'
    },
    {
        topic: '1.6',
        type: 'multiple_choice',
        difficulty: 'medium',
        stem: 'Mi abuela ___ de México.',
        choices: ['es', 'está', 'son', 'están'],
        correct: 0,
        explanation: 'Use "ser" for origin: "Mi abuela es de México."'
    },
    {
        topic: '1.6',
        type: 'multiple_choice',
        difficulty: 'medium',
        stem: 'Nosotros ___ muy contentos hoy.',
        choices: ['somos', 'estamos', 'es', 'están'],
        correct: 1,
        explanation: 'Use "estar" for emotions/conditions: "Estamos contentos" (We are happy - current state).'
    },
    {
        topic: '1.6',
        type: 'multiple_choice',
        difficulty: 'medium',
        stem: '¿Cómo se conjuga "hablar" en la forma de "ellos"?',
        choices: ['hablan', 'hablas', 'hablamos', 'hablo'],
        correct: 0,
        explanation: 'Ellos/Ellas/Ustedes hablan. The -AR ending for third person plural is -an.'
    },
    {
        topic: '1.6',
        type: 'multiple_choice',
        difficulty: 'hard',
        stem: 'Mi hermano ___ alto, pero hoy ___ enfermo.',
        choices: ['es / está', 'está / es', 'es / es', 'está / está'],
        correct: 0,
        explanation: '"Es alto" (characteristic) pero "está enfermo" (temporary condition).'
    },
    {
        topic: '1.6',
        type: 'multiple_choice',
        difficulty: 'hard',
        stem: 'La fiesta ___ en la casa de mi tía. ___ muy divertida.',
        choices: ['está / Está', 'es / Es', 'está / Es', 'es / Está'],
        correct: 2,
        explanation: '"Está en la casa" (location) y "Es divertida" (characteristic of the party).'
    },
    {
        topic: '1.6',
        type: 'multiple_choice',
        difficulty: 'easy',
        stem: 'Tú ___ mi mejor amigo.',
        choices: ['eres', 'estás', 'es', 'está'],
        correct: 0,
        explanation: 'Use "ser" for relationships: "Tú eres mi mejor amigo."'
    },

    // ============================================
    // TOPIC 2.1: Personal Identity
    // ============================================
    {
        topic: '2.1',
        type: 'multiple_choice',
        difficulty: 'easy',
        stem: '¿Cómo se dice "values" en español?',
        choices: ['los valores', 'las valoraciones', 'los válidos', 'las valencias'],
        correct: 0,
        explanation: '"Los valores" means values (moral/personal values).'
    },
    {
        topic: '2.1',
        type: 'multiple_choice',
        difficulty: 'medium',
        stem: '"La autoestima" se refiere a:',
        choices: ['self-esteem', 'autobiography', 'automobile', 'automatic'],
        correct: 0,
        explanation: 'La autoestima es self-esteem, how you feel about yourself.'
    },
    {
        topic: '2.1',
        type: 'multiple_choice',
        difficulty: 'medium',
        stem: '"Las creencias" significa:',
        choices: ['creations', 'beliefs', 'creators', 'creatures'],
        correct: 1,
        explanation: 'Las creencias son beliefs, things you believe in.'
    },

    // ============================================
    // TOPIC 2.2: National and Regional Identities
    // ============================================
    {
        topic: '2.2',
        type: 'multiple_choice',
        difficulty: 'easy',
        stem: '¿Cómo se dice "homeland" en español?',
        choices: ['la casa', 'la patria', 'el hogar', 'el país'],
        correct: 1,
        explanation: '"La patria" means homeland, fatherland.'
    },
    {
        topic: '2.2',
        type: 'multiple_choice',
        difficulty: 'medium',
        stem: 'El País Vasco es conocido por:',
        choices: [
            'Flamenco dancing',
            'The ancient Basque language and culture',
            'Tango music',
            'Caribbean beaches'
        ],
        correct: 1,
        explanation: 'El País Vasco tiene su propia lengua antigua (euskera) y cultura distintiva.'
    },
    {
        topic: '2.2',
        type: 'multiple_choice',
        difficulty: 'hard',
        stem: '"El mestizaje" se refiere a:',
        choices: [
            'A type of Mexican food',
            'The mixing of indigenous, European, and African cultures',
            'A political system',
            'A type of music'
        ],
        correct: 1,
        explanation: 'El mestizaje es la mezcla de culturas indígenas, europeas y africanas que define la identidad latinoamericana.'
    },

    // ============================================
    // TOPIC 2.3: Language and Identity
    // ============================================
    {
        topic: '2.3',
        type: 'multiple_choice',
        difficulty: 'easy',
        stem: '"Bilingüe" significa:',
        choices: ['speaking one language', 'speaking two languages', 'speaking many languages', 'not speaking'],
        correct: 1,
        explanation: 'Bilingüe significa que habla dos idiomas.'
    },
    {
        topic: '2.3',
        type: 'multiple_choice',
        difficulty: 'medium',
        stem: 'En Argentina y Uruguay, se usa "vos" en lugar de:',
        choices: ['yo', 'tú', 'él', 'nosotros'],
        correct: 1,
        explanation: 'El voseo usa "vos" en lugar de "tú" en Argentina, Uruguay, y partes de Centroamérica.'
    },
    {
        topic: '2.3',
        type: 'multiple_choice',
        difficulty: 'hard',
        stem: '¿Cómo dicen "bus" en el Caribe?',
        choices: ['autobús', 'camión', 'guagua', 'colectivo'],
        correct: 2,
        explanation: 'En el Caribe (Cuba, Puerto Rico, República Dominicana), dicen "guagua" para bus.'
    },

    // ============================================
    // TOPIC 2.4: Heroes and Historical Figures
    // ============================================
    {
        topic: '2.4',
        type: 'multiple_choice',
        difficulty: 'easy',
        stem: 'Simón Bolívar es conocido como:',
        choices: ['El Conquistador', 'El Libertador', 'El Presidente', 'El Rey'],
        correct: 1,
        explanation: 'Simón Bolívar es "El Libertador" por liberar varios países sudamericanos de España.'
    },
    {
        topic: '2.4',
        type: 'multiple_choice',
        difficulty: 'medium',
        stem: 'Frida Kahlo es famosa por:',
        choices: [
            'Her novels',
            'Her self-portraits and surrealist art',
            'Her music',
            'Her political leadership'
        ],
        correct: 1,
        explanation: 'Frida Kahlo es famosa por sus autorretratos y arte surrealista que exploran el dolor, la identidad y la cultura mexicana.'
    },
    {
        topic: '2.4',
        type: 'multiple_choice',
        difficulty: 'hard',
        stem: 'Miguel Hidalgo comenzó la independencia mexicana con:',
        choices: [
            'Una batalla en Veracruz',
            'El Grito de Dolores',
            'Una carta al rey',
            'Una huelga de hambre'
        ],
        correct: 1,
        explanation: 'El Grito de Dolores (16 de septiembre de 1810) fue el llamado a la revolución de Miguel Hidalgo.'
    },

    // ============================================
    // TOPIC 2.5: Vocabulary - La identidad
    // ============================================
    {
        topic: '2.5',
        type: 'multiple_choice',
        difficulty: 'easy',
        stem: '"Orgulloso" significa:',
        choices: ['angry', 'proud', 'sad', 'tired'],
        correct: 1,
        explanation: 'Orgulloso/a means proud.'
    },
    {
        topic: '2.5',
        type: 'multiple_choice',
        difficulty: 'medium',
        stem: '"Pertenecer a" significa:',
        choices: ['to leave', 'to belong to', 'to pretend', 'to persist'],
        correct: 1,
        explanation: 'Pertenecer a = to belong to. "Pertenezco a esta comunidad" = I belong to this community.'
    },

    // ============================================
    // TOPIC 2.6: Grammar - Preterite vs. Imperfect
    // ============================================
    {
        topic: '2.6',
        type: 'multiple_choice',
        difficulty: 'easy',
        stem: 'Ayer yo ___ al mercado. (ir)',
        choices: ['iba', 'fui', 'voy', 'iré'],
        correct: 1,
        explanation: 'Use preterite "fui" for a completed action at a specific time (ayer = yesterday).'
    },
    {
        topic: '2.6',
        type: 'multiple_choice',
        difficulty: 'medium',
        stem: 'Cuando era niño, siempre ___ a la playa en verano. (ir)',
        choices: ['fui', 'iba', 'voy', 'iré'],
        correct: 1,
        explanation: 'Use imperfect "iba" for habitual past actions (siempre = always, used to).'
    },
    {
        topic: '2.6',
        type: 'multiple_choice',
        difficulty: 'hard',
        stem: 'Mientras mi madre ___ (cocinar), mi padre ___ (llegar) a casa.',
        choices: [
            'cocinaba / llegó',
            'cocinó / llegaba',
            'cocinaba / llegaba',
            'cocinó / llegó'
        ],
        correct: 0,
        explanation: 'Imperfect (cocinaba) for ongoing action, preterite (llegó) for the interrupting action.'
    },

    // ============================================
    // TOPIC 3.1: Visual Arts and Architecture
    // ============================================
    {
        topic: '3.1',
        type: 'multiple_choice',
        difficulty: 'easy',
        stem: '¿Cómo se dice "painting" en español?',
        choices: ['la pintura', 'la pintada', 'el pintado', 'el pinto'],
        correct: 0,
        explanation: 'La pintura = painting (both the art form and a specific painting).'
    },
    {
        topic: '3.1',
        type: 'multiple_choice',
        difficulty: 'medium',
        stem: 'Pablo Picasso es conocido por crear el movimiento:',
        choices: ['Impresionismo', 'Cubismo', 'Realismo', 'Romanticismo'],
        correct: 1,
        explanation: 'Picasso, junto con Georges Braque, creó el Cubismo.'
    },
    {
        topic: '3.1',
        type: 'multiple_choice',
        difficulty: 'hard',
        stem: 'Diego Rivera es famoso por sus:',
        choices: ['esculturas', 'murales', 'novelas', 'óperas'],
        correct: 1,
        explanation: 'Diego Rivera es famoso por sus murales que representan la historia y cultura mexicana.'
    },

    // ============================================
    // TOPIC 3.2-3.6: Arts and Subjunctive
    // ============================================
    {
        topic: '3.2',
        type: 'multiple_choice',
        difficulty: 'medium',
        stem: 'Gabriel García Márquez es conocido por el estilo literario:',
        choices: ['el romanticismo', 'el realismo mágico', 'el naturalismo', 'el clasicismo'],
        correct: 1,
        explanation: 'García Márquez es el maestro del realismo mágico, combinando lo real con lo fantástico.'
    },
    {
        topic: '3.3',
        type: 'multiple_choice',
        difficulty: 'easy',
        stem: 'El flamenco es originario de:',
        choices: ['México', 'Argentina', 'España', 'Cuba'],
        correct: 2,
        explanation: 'El flamenco viene de Andalucía, España.'
    },
    {
        topic: '3.4',
        type: 'multiple_choice',
        difficulty: 'easy',
        stem: '"La moda" significa:',
        choices: ['the mode', 'fashion', 'the mood', 'the model'],
        correct: 1,
        explanation: 'La moda = fashion.'
    },
    {
        topic: '3.5',
        type: 'multiple_choice',
        difficulty: 'easy',
        stem: '"Creativo" significa:',
        choices: ['critical', 'creative', 'crazy', 'cruel'],
        correct: 1,
        explanation: 'Creativo/a = creative.'
    },
    {
        topic: '3.6',
        type: 'multiple_choice',
        difficulty: 'medium',
        stem: 'Espero que tú ___ a la fiesta. (venir)',
        choices: ['vienes', 'vengas', 'vendrás', 'viniste'],
        correct: 1,
        explanation: 'After "espero que" (I hope that), use subjunctive: vengas.'
    },
    {
        topic: '3.6',
        type: 'multiple_choice',
        difficulty: 'hard',
        stem: 'Es importante que los estudiantes ___ español. (aprender)',
        choices: ['aprenden', 'aprendan', 'aprenderán', 'aprendieron'],
        correct: 1,
        explanation: 'After impersonal expressions (es importante que), use subjunctive: aprendan.'
    },

    // Additional questions for remaining topics
    {
        topic: '4.1',
        type: 'multiple_choice',
        difficulty: 'medium',
        stem: '"El invento" significa:',
        choices: ['the event', 'the invention', 'the investment', 'the inventory'],
        correct: 1,
        explanation: 'El invento = the invention.'
    },
    {
        topic: '4.5',
        type: 'multiple_choice',
        difficulty: 'easy',
        stem: '"Descubrir" significa:',
        choices: ['to describe', 'to discover', 'to discard', 'to discuss'],
        correct: 1,
        explanation: 'Descubrir = to discover.'
    },
    {
        topic: '4.6',
        type: 'multiple_choice',
        difficulty: 'medium',
        stem: 'Mañana nosotros ___ a España. (viajar)',
        choices: ['viajamos', 'viajábamos', 'viajaremos', 'viajamos'],
        correct: 2,
        explanation: 'Use future tense for actions that will happen: viajaremos.'
    },
    {
        topic: '5.1',
        type: 'multiple_choice',
        difficulty: 'easy',
        stem: '"La carrera" puede significar:',
        choices: ['a car', 'a career or a race', 'a card', 'a care'],
        correct: 1,
        explanation: 'La carrera = career or race (depending on context).'
    },
    {
        topic: '5.4',
        type: 'multiple_choice',
        difficulty: 'medium',
        stem: 'El plato típico de España que contiene arroz y mariscos es:',
        choices: ['el taco', 'la paella', 'el ceviche', 'la empanada'],
        correct: 1,
        explanation: 'La paella es el plato típico valenciano con arroz, azafrán, y mariscos o carne.'
    },
    {
        topic: '5.6',
        type: 'multiple_choice',
        difficulty: 'medium',
        stem: '¡___ la tarea! (hacer - tú command)',
        choices: ['Hace', 'Haz', 'Hagas', 'Haces'],
        correct: 1,
        explanation: 'The informal (tú) command of hacer is "haz".'
    },
    {
        topic: '6.1',
        type: 'multiple_choice',
        difficulty: 'easy',
        stem: '"El cambio climático" significa:',
        choices: ['climate change', 'climate control', 'weather report', 'seasonal change'],
        correct: 0,
        explanation: 'El cambio climático = climate change.'
    },
    {
        topic: '6.2',
        type: 'multiple_choice',
        difficulty: 'medium',
        stem: '"La pobreza" significa:',
        choices: ['power', 'poverty', 'population', 'possibility'],
        correct: 1,
        explanation: 'La pobreza = poverty.'
    },
    {
        topic: '6.5',
        type: 'multiple_choice',
        difficulty: 'easy',
        stem: '"El desafío" significa:',
        choices: ['the disaster', 'the challenge', 'the desire', 'the design'],
        correct: 1,
        explanation: 'El desafío = the challenge.'
    },
    {
        topic: '6.6',
        type: 'multiple_choice',
        difficulty: 'medium',
        stem: 'Yo ___ el libro. (present perfect of leer)',
        choices: ['he leído', 'había leído', 'habré leído', 'hube leído'],
        correct: 0,
        explanation: 'Present perfect: he + past participle. He leído = I have read.'
    }
];

/**
 * Get puzzles for a specific topic
 */
export function getPuzzlesForTopic(topicId) {
    return puzzles.filter(p => p.topic === topicId);
}

/**
 * Get all topics that have puzzles
 */
export function getTopicsWithPuzzles() {
    const topics = new Set(puzzles.map(p => p.topic));
    return Array.from(topics).sort();
}

/**
 * Count puzzles for a topic
 */
export function countPuzzlesForTopic(topicId) {
    return puzzles.filter(p => p.topic === topicId).length;
}

/**
 * Get all puzzles
 */
export function getAllPuzzles() {
    return puzzles;
}

export { puzzles };
