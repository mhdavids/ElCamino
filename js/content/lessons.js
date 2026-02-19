/**
 * lessons.js - Lesson Content for All Topics
 * AP Spanish Language and Culture curriculum
 */

const lessons = {
    // ============================================
    // UNIT 1: FAMILIES AND COMMUNITIES
    // ============================================

    '1.1': {
        id: '1.1',
        title: 'Family Structure and Roles',
        content: `
            <h3>La Estructura Familiar</h3>
            <p>The family is the foundation of society in Spanish-speaking cultures. Understanding family
            structures and roles is essential for communicating effectively in Spanish.</p>

            <div class="vocab-box">
                <strong>Vocabulario Esencial:</strong>
                <ul>
                    <li><span class="spanish-text">los padres</span> - <span class="english-text">parents</span></li>
                    <li><span class="spanish-text">los hijos</span> - <span class="english-text">children</span></li>
                    <li><span class="spanish-text">los abuelos</span> - <span class="english-text">grandparents</span></li>
                    <li><span class="spanish-text">los tíos</span> - <span class="english-text">aunts and uncles</span></li>
                    <li><span class="spanish-text">los primos</span> - <span class="english-text">cousins</span></li>
                    <li><span class="spanish-text">los suegros</span> - <span class="english-text">in-laws</span></li>
                    <li><span class="spanish-text">el/la hermano/a</span> - <span class="english-text">brother/sister</span></li>
                </ul>
            </div>

            <h3>Extended Families in Hispanic Culture</h3>
            <p>In many Spanish-speaking countries, the extended family plays a much larger role than in
            typical American families. Multiple generations often live together or nearby, and family
            gatherings regularly include aunts, uncles, cousins, and grandparents.</p>

            <div class="culture-box">
                <div class="culture-header">Cultural Insight</div>
                <p>The concept of <span class="spanish-text">la familia</span> extends beyond blood relatives.
                Close family friends may be called <span class="spanish-text">tío</span> or <span class="spanish-text">tía</span>
                as a sign of respect and closeness. Godparents (<span class="spanish-text">padrinos</span>) are considered
                part of the family and have important responsibilities.</p>
            </div>

            <h3>Family Roles and Responsibilities</h3>
            <p>While traditional roles are evolving, understanding historical family dynamics helps in
            interpreting literature and understanding cultural references:</p>
            <ul>
                <li><span class="spanish-text">El patriarca / La matriarca</span> - The family head</li>
                <li><span class="spanish-text">El sostén de la familia</span> - The breadwinner</li>
                <li><span class="spanish-text">El/La cuidador/a</span> - The caregiver</li>
            </ul>

            <div class="example">
                <div class="example-header">Example Sentences</div>
                <p><span class="spanish-text">Mi abuela es el corazón de nuestra familia.</span><br>
                <span class="english-text">My grandmother is the heart of our family.</span></p>
                <p><span class="spanish-text">Los domingos, toda la familia se reúne en casa de mis abuelos.</span><br>
                <span class="english-text">On Sundays, the whole family gathers at my grandparents' house.</span></p>
            </div>
        `
    },

    '1.2': {
        id: '1.2',
        title: 'Traditions and Celebrations',
        content: `
            <h3>Las Tradiciones y Las Celebraciones</h3>
            <p>Spanish-speaking cultures are rich with traditions and celebrations that bring families
            and communities together. These events often blend indigenous, European, and African influences.</p>

            <div class="vocab-box">
                <strong>Vocabulario de Celebraciones:</strong>
                <ul>
                    <li><span class="spanish-text">la quinceañera</span> - <span class="english-text">15th birthday celebration</span></li>
                    <li><span class="spanish-text">el Día de los Muertos</span> - <span class="english-text">Day of the Dead</span></li>
                    <li><span class="spanish-text">la Nochebuena</span> - <span class="english-text">Christmas Eve</span></li>
                    <li><span class="spanish-text">la Semana Santa</span> - <span class="english-text">Holy Week</span></li>
                    <li><span class="spanish-text">las Fallas</span> - <span class="english-text">Valencian festival</span></li>
                    <li><span class="spanish-text">el carnaval</span> - <span class="english-text">carnival</span></li>
                </ul>
            </div>

            <h3>El Día de los Muertos</h3>
            <p>Perhaps the most iconic Mexican tradition, the Day of the Dead (November 1-2) honors
            deceased loved ones. Families create <span class="spanish-text">ofrendas</span> (altars) with:</p>
            <ul>
                <li><span class="spanish-text">Cempasúchil</span> - Marigold flowers</li>
                <li><span class="spanish-text">Pan de muerto</span> - Bread of the dead</li>
                <li><span class="spanish-text">Calaveras de azúcar</span> - Sugar skulls</li>
                <li>Photos and favorite items of the deceased</li>
            </ul>

            <div class="culture-box">
                <div class="culture-header">Regional Variations</div>
                <p>Celebrations vary widely across the Spanish-speaking world. Christmas in Spain features
                <span class="spanish-text">los Reyes Magos</span> (Three Kings) on January 6th, while
                many Latin American countries celebrate <span class="spanish-text">Nochebuena</span>
                with special foods like <span class="spanish-text">tamales</span> or <span class="spanish-text">lechón</span>.</p>
            </div>

            <div class="example">
                <div class="example-header">Example Sentences</div>
                <p><span class="spanish-text">Cada año, mi familia prepara una ofrenda para mis bisabuelos.</span><br>
                <span class="english-text">Every year, my family prepares an altar for my great-grandparents.</span></p>
                <p><span class="spanish-text">La quinceañera de mi prima fue una celebración enorme con toda la familia.</span><br>
                <span class="english-text">My cousin's quinceañera was a huge celebration with the whole family.</span></p>
            </div>
        `
    },

    '1.3': {
        id: '1.3',
        title: 'Community and Neighborhood',
        content: `
            <h3>La Comunidad y El Barrio</h3>
            <p>In Spanish-speaking cultures, the neighborhood (<span class="spanish-text">el barrio</span>)
            is often an extension of the family. Neighbors know each other, help each other, and participate
            in community life together.</p>

            <div class="vocab-box">
                <strong>Vocabulario de la Comunidad:</strong>
                <ul>
                    <li><span class="spanish-text">el vecino / la vecina</span> - <span class="english-text">neighbor</span></li>
                    <li><span class="spanish-text">el barrio</span> - <span class="english-text">neighborhood</span></li>
                    <li><span class="spanish-text">la plaza</span> - <span class="english-text">town square</span></li>
                    <li><span class="spanish-text">el mercado</span> - <span class="english-text">market</span></li>
                    <li><span class="spanish-text">la iglesia</span> - <span class="english-text">church</span></li>
                    <li><span class="spanish-text">el centro comunitario</span> - <span class="english-text">community center</span></li>
                    <li><span class="spanish-text">la convivencia</span> - <span class="english-text">living together harmoniously</span></li>
                </ul>
            </div>

            <h3>La Plaza: The Heart of Community</h3>
            <p>The plaza or town square is central to community life in Spanish-speaking countries.
            It serves as a meeting place, market, and venue for festivals and protests alike.</p>

            <div class="culture-box">
                <div class="culture-header">El Paseo</div>
                <p>In many Spanish-speaking countries, <span class="spanish-text">el paseo</span> is a
                beloved tradition. In the evening, families and friends stroll through the plaza or main
                streets, greeting neighbors, shopping, and enjoying the community atmosphere.</p>
            </div>

            <h3>Community Organizations</h3>
            <p>Many communities are organized around various institutions:</p>
            <ul>
                <li><span class="spanish-text">La parroquia</span> - The parish</li>
                <li><span class="spanish-text">Las asociaciones de vecinos</span> - Neighborhood associations</li>
                <li><span class="spanish-text">Los clubes deportivos</span> - Sports clubs</li>
                <li><span class="spanish-text">Las cooperativas</span> - Cooperatives</li>
            </ul>
        `
    },

    '1.4': {
        id: '1.4',
        title: 'Citizenship and Social Responsibility',
        content: `
            <h3>La Ciudadanía y La Responsabilidad Social</h3>
            <p>Being a good citizen involves more than legal status—it includes participating in civic
            life, helping others, and contributing to the common good.</p>

            <div class="vocab-box">
                <strong>Vocabulario Cívico:</strong>
                <ul>
                    <li><span class="spanish-text">el ciudadano / la ciudadana</span> - <span class="english-text">citizen</span></li>
                    <li><span class="spanish-text">los derechos</span> - <span class="english-text">rights</span></li>
                    <li><span class="spanish-text">los deberes</span> - <span class="english-text">duties</span></li>
                    <li><span class="spanish-text">votar</span> - <span class="english-text">to vote</span></li>
                    <li><span class="spanish-text">el voluntariado</span> - <span class="english-text">volunteering</span></li>
                    <li><span class="spanish-text">la solidaridad</span> - <span class="english-text">solidarity</span></li>
                    <li><span class="spanish-text">el bien común</span> - <span class="english-text">the common good</span></li>
                </ul>
            </div>

            <h3>Social Responsibility in Action</h3>
            <p>Spanish-speaking communities often demonstrate strong traditions of mutual aid:</p>
            <ul>
                <li><span class="spanish-text">La minga</span> (Andean) - Collective community work</li>
                <li><span class="spanish-text">El tequio</span> (Mexico) - Unpaid community service</li>
                <li><span class="spanish-text">Las ollas comunes</span> - Community kitchens</li>
            </ul>

            <div class="culture-box">
                <div class="culture-header">Historical Context</div>
                <p>Many Latin American countries have strong traditions of social movements and civic
                participation, from the Mothers of the Plaza de Mayo in Argentina to student movements
                across the region. Understanding this history helps contextualize contemporary discussions
                of citizenship and responsibility.</p>
            </div>
        `
    },

    '1.5': {
        id: '1.5',
        title: 'Vocabulary: La familia y la comunidad',
        content: `
            <h3>Vocabulario Completo: Unit 1</h3>
            <p>Master these essential vocabulary words for discussing families and communities.</p>

            <div class="vocab-box">
                <strong>La Familia Inmediata:</strong>
                <ul>
                    <li><span class="spanish-text">el padre / la madre</span> - father / mother</li>
                    <li><span class="spanish-text">el hijo / la hija</span> - son / daughter</li>
                    <li><span class="spanish-text">el hermano / la hermana</span> - brother / sister</li>
                    <li><span class="spanish-text">el esposo / la esposa</span> - husband / wife</li>
                    <li><span class="spanish-text">los gemelos</span> - twins</li>
                </ul>
            </div>

            <div class="vocab-box">
                <strong>La Familia Extendida:</strong>
                <ul>
                    <li><span class="spanish-text">el abuelo / la abuela</span> - grandfather / grandmother</li>
                    <li><span class="spanish-text">el nieto / la nieta</span> - grandson / granddaughter</li>
                    <li><span class="spanish-text">el tío / la tía</span> - uncle / aunt</li>
                    <li><span class="spanish-text">el primo / la prima</span> - cousin</li>
                    <li><span class="spanish-text">el sobrino / la sobrina</span> - nephew / niece</li>
                    <li><span class="spanish-text">el padrino / la madrina</span> - godfather / godmother</li>
                    <li><span class="spanish-text">el ahijado / la ahijada</span> - godson / goddaughter</li>
                </ul>
            </div>

            <div class="vocab-box">
                <strong>Verbos de Relaciones:</strong>
                <ul>
                    <li><span class="spanish-text">criar</span> - to raise (children)</li>
                    <li><span class="spanish-text">cuidar</span> - to care for</li>
                    <li><span class="spanish-text">apoyar</span> - to support</li>
                    <li><span class="spanish-text">reunirse</span> - to gather, meet</li>
                    <li><span class="spanish-text">llevarse bien/mal</span> - to get along well/poorly</li>
                    <li><span class="spanish-text">pertenecer</span> - to belong</li>
                </ul>
            </div>

            <div class="vocab-box">
                <strong>La Comunidad:</strong>
                <ul>
                    <li><span class="spanish-text">el vecindario</span> - neighborhood</li>
                    <li><span class="spanish-text">la ciudadanía</span> - citizenship</li>
                    <li><span class="spanish-text">el sentido de pertenencia</span> - sense of belonging</li>
                    <li><span class="spanish-text">las costumbres</span> - customs</li>
                    <li><span class="spanish-text">las tradiciones</span> - traditions</li>
                </ul>
            </div>
        `
    },

    '1.6': {
        id: '1.6',
        title: 'Grammar: Present Tense and Ser vs. Estar',
        content: `
            <h3>El Tiempo Presente</h3>
            <p>The present tense in Spanish is used to describe actions happening now, habitual actions,
            and general truths.</p>

            <div class="grammar-box">
                <strong>Regular Verb Conjugations:</strong>
                <table style="width:100%; margin: 1rem 0; border-collapse: collapse;">
                    <tr style="background: var(--bg-light);">
                        <th style="padding: 0.5rem; border: 1px solid var(--border-subtle);">Subject</th>
                        <th style="padding: 0.5rem; border: 1px solid var(--border-subtle);">-AR (hablar)</th>
                        <th style="padding: 0.5rem; border: 1px solid var(--border-subtle);">-ER (comer)</th>
                        <th style="padding: 0.5rem; border: 1px solid var(--border-subtle);">-IR (vivir)</th>
                    </tr>
                    <tr>
                        <td style="padding: 0.5rem; border: 1px solid var(--border-subtle);">yo</td>
                        <td style="padding: 0.5rem; border: 1px solid var(--border-subtle);">hablo</td>
                        <td style="padding: 0.5rem; border: 1px solid var(--border-subtle);">como</td>
                        <td style="padding: 0.5rem; border: 1px solid var(--border-subtle);">vivo</td>
                    </tr>
                    <tr>
                        <td style="padding: 0.5rem; border: 1px solid var(--border-subtle);">tú</td>
                        <td style="padding: 0.5rem; border: 1px solid var(--border-subtle);">hablas</td>
                        <td style="padding: 0.5rem; border: 1px solid var(--border-subtle);">comes</td>
                        <td style="padding: 0.5rem; border: 1px solid var(--border-subtle);">vives</td>
                    </tr>
                    <tr>
                        <td style="padding: 0.5rem; border: 1px solid var(--border-subtle);">él/ella/Ud.</td>
                        <td style="padding: 0.5rem; border: 1px solid var(--border-subtle);">habla</td>
                        <td style="padding: 0.5rem; border: 1px solid var(--border-subtle);">come</td>
                        <td style="padding: 0.5rem; border: 1px solid var(--border-subtle);">vive</td>
                    </tr>
                    <tr>
                        <td style="padding: 0.5rem; border: 1px solid var(--border-subtle);">nosotros</td>
                        <td style="padding: 0.5rem; border: 1px solid var(--border-subtle);">hablamos</td>
                        <td style="padding: 0.5rem; border: 1px solid var(--border-subtle);">comemos</td>
                        <td style="padding: 0.5rem; border: 1px solid var(--border-subtle);">vivimos</td>
                    </tr>
                    <tr>
                        <td style="padding: 0.5rem; border: 1px solid var(--border-subtle);">ellos/Uds.</td>
                        <td style="padding: 0.5rem; border: 1px solid var(--border-subtle);">hablan</td>
                        <td style="padding: 0.5rem; border: 1px solid var(--border-subtle);">comen</td>
                        <td style="padding: 0.5rem; border: 1px solid var(--border-subtle);">viven</td>
                    </tr>
                </table>
            </div>

            <h3>Ser vs. Estar: The Two "To Be" Verbs</h3>
            <p>Spanish has two verbs meaning "to be," each with distinct uses:</p>

            <div class="grammar-box">
                <strong>SER - Identity, Characteristics, Origin, Time</strong>
                <ul>
                    <li><strong>Identity:</strong> <span class="spanish-text">Soy estudiante.</span> (I am a student.)</li>
                    <li><strong>Characteristics:</strong> <span class="spanish-text">Mi madre es inteligente.</span></li>
                    <li><strong>Origin:</strong> <span class="spanish-text">Somos de España.</span></li>
                    <li><strong>Time:</strong> <span class="spanish-text">Son las tres.</span></li>
                </ul>
            </div>

            <div class="grammar-box">
                <strong>ESTAR - Location, Condition, Emotions, Actions in Progress</strong>
                <ul>
                    <li><strong>Location:</strong> <span class="spanish-text">Mi familia está en casa.</span></li>
                    <li><strong>Condition:</strong> <span class="spanish-text">La comida está caliente.</span></li>
                    <li><strong>Emotions:</strong> <span class="spanish-text">Estoy feliz con mi familia.</span></li>
                    <li><strong>Progressive:</strong> <span class="spanish-text">Estamos celebrando.</span></li>
                </ul>
            </div>

            <div class="example">
                <div class="example-header">Ser vs. Estar with Adjectives</div>
                <p><span class="spanish-text">Mi abuelo <strong>es</strong> viejo.</span> (characteristic)<br>
                <span class="spanish-text">Mi abuelo <strong>está</strong> enfermo.</span> (condition)</p>
                <p><span class="spanish-text">La fiesta <strong>es</strong> divertida.</span> (characteristic)<br>
                <span class="spanish-text">Estoy <strong>aburrido</strong>.</span> (current feeling)</p>
            </div>
        `
    },

    // ============================================
    // UNIT 2: PERSONAL AND PUBLIC IDENTITIES
    // ============================================

    '2.1': {
        id: '2.1',
        title: 'Personal Identity and Self-Expression',
        content: `
            <h3>La Identidad Personal</h3>
            <p>Who are we? How do we define ourselves? Personal identity is shaped by many factors:
            family, culture, experiences, beliefs, and choices.</p>

            <div class="vocab-box">
                <strong>Vocabulario de Identidad:</strong>
                <ul>
                    <li><span class="spanish-text">la identidad</span> - <span class="english-text">identity</span></li>
                    <li><span class="spanish-text">la personalidad</span> - <span class="english-text">personality</span></li>
                    <li><span class="spanish-text">los valores</span> - <span class="english-text">values</span></li>
                    <li><span class="spanish-text">las creencias</span> - <span class="english-text">beliefs</span></li>
                    <li><span class="spanish-text">la autoestima</span> - <span class="english-text">self-esteem</span></li>
                    <li><span class="spanish-text">el autoconcepto</span> - <span class="english-text">self-concept</span></li>
                </ul>
            </div>

            <h3>Factors That Shape Identity</h3>
            <ul>
                <li><span class="spanish-text">La familia y la crianza</span> - Family and upbringing</li>
                <li><span class="spanish-text">La cultura y las tradiciones</span> - Culture and traditions</li>
                <li><span class="spanish-text">Las experiencias de vida</span> - Life experiences</li>
                <li><span class="spanish-text">La educación</span> - Education</li>
                <li><span class="spanish-text">Los amigos y las relaciones</span> - Friends and relationships</li>
            </ul>

            <div class="culture-box">
                <div class="culture-header">Identity in Literature</div>
                <p>Many Spanish-language authors explore themes of identity. Gabriel García Márquez
                examines Colombian identity through magical realism, while Sandra Cisneros explores
                the bicultural identity of Mexican-Americans in <em>The House on Mango Street</em>.</p>
            </div>
        `
    },

    '2.2': {
        id: '2.2',
        title: 'National and Regional Identities',
        content: `
            <h3>Identidades Nacionales y Regionales</h3>
            <p>The Spanish-speaking world spans multiple continents, with each country and region
            having its own unique identity while sharing the common bond of language.</p>

            <div class="vocab-box">
                <strong>Vocabulario:</strong>
                <ul>
                    <li><span class="spanish-text">la patria</span> - <span class="english-text">homeland</span></li>
                    <li><span class="spanish-text">el orgullo nacional</span> - <span class="english-text">national pride</span></li>
                    <li><span class="spanish-text">las raíces</span> - <span class="english-text">roots</span></li>
                    <li><span class="spanish-text">el patrimonio</span> - <span class="english-text">heritage</span></li>
                    <li><span class="spanish-text">la diversidad</span> - <span class="english-text">diversity</span></li>
                </ul>
            </div>

            <h3>Regional Identities in Spain</h3>
            <p>Spain itself contains distinct regional identities:</p>
            <ul>
                <li><span class="spanish-text">Cataluña</span> - With its own language (Catalan) and culture</li>
                <li><span class="spanish-text">El País Vasco</span> - Home to the ancient Basque culture</li>
                <li><span class="spanish-text">Andalucía</span> - Known for flamenco and Moorish heritage</li>
                <li><span class="spanish-text">Galicia</span> - Celtic influences, home of Santiago de Compostela</li>
            </ul>

            <div class="culture-box">
                <div class="culture-header">Latin American National Identities</div>
                <p>Each Latin American nation has forged its own identity through its unique history.
                <span class="spanish-text">El mestizaje</span> (the mixing of indigenous, European, and
                African cultures) is a central concept in understanding Latin American identity.</p>
            </div>
        `
    },

    '2.3': {
        id: '2.3',
        title: 'Language and Identity',
        content: `
            <h3>El Idioma y La Identidad</h3>
            <p>Language is more than a communication tool—it shapes how we think and express our identity.
            For Spanish speakers, the language connects them to a global community while allowing for
            regional variation and personal expression.</p>

            <div class="vocab-box">
                <strong>Vocabulario:</strong>
                <ul>
                    <li><span class="spanish-text">el idioma / la lengua</span> - <span class="english-text">language</span></li>
                    <li><span class="spanish-text">el dialecto</span> - <span class="english-text">dialect</span></li>
                    <li><span class="spanish-text">el acento</span> - <span class="english-text">accent</span></li>
                    <li><span class="spanish-text">bilingüe</span> - <span class="english-text">bilingual</span></li>
                    <li><span class="spanish-text">el Spanglish</span> - <span class="english-text">Spanglish</span></li>
                    <li><span class="spanish-text">la lengua materna</span> - <span class="english-text">mother tongue</span></li>
                </ul>
            </div>

            <h3>Spanish Around the World</h3>
            <p>Spanish varies significantly across regions:</p>
            <ul>
                <li><span class="spanish-text">El castellano</span> - Spanish from Spain, with the "th" sound</li>
                <li><span class="spanish-text">El español mexicano</span> - Influenced by Nahuatl</li>
                <li><span class="spanish-text">El español rioplatense</span> - Argentine/Uruguayan, with voseo</li>
                <li><span class="spanish-text">El español caribeño</span> - Faster, with dropped consonants</li>
            </ul>

            <div class="example">
                <div class="example-header">Regional Vocabulary Differences</div>
                <p>"Bus" = <span class="spanish-text">autobús</span> (Spain), <span class="spanish-text">camión</span> (Mexico),
                <span class="spanish-text">colectivo</span> (Argentina), <span class="spanish-text">guagua</span> (Caribbean)</p>
            </div>
        `
    },

    '2.4': {
        id: '2.4',
        title: 'Heroes and Historical Figures',
        content: `
            <h3>Héroes y Figuras Históricas</h3>
            <p>Every culture has its heroes—historical figures who embody national values and inspire
            future generations. Learning about these figures provides insight into cultural identity.</p>

            <div class="vocab-box">
                <strong>Vocabulario:</strong>
                <ul>
                    <li><span class="spanish-text">el héroe / la heroína</span> - <span class="english-text">hero/heroine</span></li>
                    <li><span class="spanish-text">el líder</span> - <span class="english-text">leader</span></li>
                    <li><span class="spanish-text">el libertador</span> - <span class="english-text">liberator</span></li>
                    <li><span class="spanish-text">el revolucionario</span> - <span class="english-text">revolutionary</span></li>
                    <li><span class="spanish-text">la figura emblemática</span> - <span class="english-text">iconic figure</span></li>
                </ul>
            </div>

            <h3>Key Historical Figures</h3>
            <ul>
                <li><strong>Simón Bolívar</strong> - El Libertador, freed much of South America</li>
                <li><strong>Miguel Hidalgo</strong> - Father of Mexican independence</li>
                <li><strong>Frida Kahlo</strong> - Iconic Mexican artist</li>
                <li><strong>César Chávez</strong> - Labor leader and civil rights activist</li>
                <li><strong>Rigoberta Menchú</strong> - Guatemalan Nobel Peace Prize winner</li>
            </ul>

            <div class="culture-box">
                <div class="culture-header">Contemporary Heroes</div>
                <p>Modern heroes include athletes like Lionel Messi, activists fighting for social
                justice, doctors combating disease, and everyday people who demonstrate courage
                and compassion in their communities.</p>
            </div>
        `
    },

    '2.5': {
        id: '2.5',
        title: 'Vocabulary: La identidad',
        content: `
            <h3>Vocabulario Completo: Unit 2</h3>

            <div class="vocab-box">
                <strong>Descripción Personal:</strong>
                <ul>
                    <li><span class="spanish-text">orgulloso/a</span> - proud</li>
                    <li><span class="spanish-text">humilde</span> - humble</li>
                    <li><span class="spanish-text">ambicioso/a</span> - ambitious</li>
                    <li><span class="spanish-text">sensible</span> - sensitive</li>
                    <li><span class="spanish-text">reservado/a</span> - reserved</li>
                    <li><span class="spanish-text">extrovertido/a</span> - extroverted</li>
                </ul>
            </div>

            <div class="vocab-box">
                <strong>Identidad y Pertenencia:</strong>
                <ul>
                    <li><span class="spanish-text">pertenecer a</span> - to belong to</li>
                    <li><span class="spanish-text">identificarse con</span> - to identify with</li>
                    <li><span class="spanish-text">sentirse orgulloso de</span> - to feel proud of</li>
                    <li><span class="spanish-text">las raíces culturales</span> - cultural roots</li>
                    <li><span class="spanish-text">el sentido de identidad</span> - sense of identity</li>
                </ul>
            </div>

            <div class="vocab-box">
                <strong>Expresiones Útiles:</strong>
                <ul>
                    <li><span class="spanish-text">Me considero...</span> - I consider myself...</li>
                    <li><span class="spanish-text">Me identifico como...</span> - I identify as...</li>
                    <li><span class="spanish-text">Mis valores incluyen...</span> - My values include...</li>
                    <li><span class="spanish-text">Lo que me define es...</span> - What defines me is...</li>
                </ul>
            </div>
        `
    },

    '2.6': {
        id: '2.6',
        title: 'Grammar: Preterite vs. Imperfect',
        content: `
            <h3>El Pretérito vs. El Imperfecto</h3>
            <p>Spanish has two main past tenses for narrating events: the preterite for completed
            actions and the imperfect for ongoing or habitual past actions.</p>

            <div class="grammar-box">
                <strong>El Pretérito - Completed Actions</strong>
                <p>Use for:</p>
                <ul>
                    <li>Actions completed at a specific time</li>
                    <li>Actions with a clear beginning or end</li>
                    <li>A series of completed actions</li>
                </ul>
                <p><span class="spanish-text">Ayer, mi abuelo <strong>llegó</strong> a las tres.</span></p>
                <p><span class="spanish-text">Mi familia <strong>emigró</strong> de México en 1990.</span></p>
            </div>

            <div class="grammar-box">
                <strong>El Imperfecto - Ongoing/Habitual Past</strong>
                <p>Use for:</p>
                <ul>
                    <li>Habitual or repeated past actions</li>
                    <li>Descriptions and background information</li>
                    <li>Age, time, weather in the past</li>
                    <li>Ongoing actions interrupted by another</li>
                </ul>
                <p><span class="spanish-text">Cuando yo <strong>era</strong> niño, <strong>vivíamos</strong> en Argentina.</span></p>
                <p><span class="spanish-text">Mi abuela siempre <strong>cocinaba</strong> tamales los domingos.</span></p>
            </div>

            <div class="example">
                <div class="example-header">Using Both Together</div>
                <p><span class="spanish-text">Mientras mi padre <strong>trabajaba</strong> (imperfect - ongoing),
                mi madre <strong>recibió</strong> (preterite - interrupting action) una llamada importante.</span></p>
                <p><span class="english-text">While my father was working, my mother received an important call.</span></p>
            </div>
        `
    },

    // Additional placeholder lessons for remaining units
    '3.1': {
        id: '3.1',
        title: 'Visual Arts and Architecture',
        content: `
            <h3>Las Artes Visuales y La Arquitectura</h3>
            <p>The Spanish-speaking world boasts a rich artistic heritage, from the cave paintings of
            Altamira to the bold murals of Diego Rivera.</p>

            <div class="vocab-box">
                <strong>Vocabulario Artístico:</strong>
                <ul>
                    <li><span class="spanish-text">la pintura</span> - painting</li>
                    <li><span class="spanish-text">la escultura</span> - sculpture</li>
                    <li><span class="spanish-text">el mural</span> - mural</li>
                    <li><span class="spanish-text">el retrato</span> - portrait</li>
                    <li><span class="spanish-text">la obra maestra</span> - masterpiece</li>
                    <li><span class="spanish-text">el/la artista</span> - artist</li>
                </ul>
            </div>

            <h3>Major Artists</h3>
            <ul>
                <li><strong>Pablo Picasso</strong> - Cubism pioneer from Spain</li>
                <li><strong>Salvador Dalí</strong> - Surrealist master</li>
                <li><strong>Diego Rivera</strong> - Mexican muralist</li>
                <li><strong>Frida Kahlo</strong> - Iconic self-portraits</li>
                <li><strong>Fernando Botero</strong> - Colombian painter known for volumetric figures</li>
            </ul>

            <div class="culture-box">
                <div class="culture-header">Architectural Heritage</div>
                <p>From the Alhambra in Granada to the colonial churches of Latin America, Spanish-speaking
                countries showcase diverse architectural styles influenced by Moorish, indigenous, and
                European traditions.</p>
            </div>
        `
    },

    '3.2': { id: '3.2', title: 'Literature and Poetry', content: '<h3>La Literatura y La Poesía</h3><p>From Cervantes to García Márquez, explore the rich literary traditions of the Spanish-speaking world.</p><div class="vocab-box"><strong>Vocabulario:</strong><ul><li><span class="spanish-text">el/la escritor/a</span> - writer</li><li><span class="spanish-text">el/la poeta</span> - poet</li><li><span class="spanish-text">la novela</span> - novel</li><li><span class="spanish-text">el cuento</span> - short story</li><li><span class="spanish-text">el verso</span> - verse</li></ul></div>' },

    '3.3': { id: '3.3', title: 'Music and Performing Arts', content: '<h3>La Música y Las Artes Escénicas</h3><p>From flamenco to reggaetón, salsa to tango, discover the diverse musical traditions.</p><div class="vocab-box"><strong>Vocabulario:</strong><ul><li><span class="spanish-text">el/la cantante</span> - singer</li><li><span class="spanish-text">la canción</span> - song</li><li><span class="spanish-text">el baile</span> - dance</li><li><span class="spanish-text">el ritmo</span> - rhythm</li></ul></div>' },

    '3.4': { id: '3.4', title: 'Fashion and Design', content: '<h3>La Moda y El Diseño</h3><p>Explore fashion trends and design aesthetics across the Spanish-speaking world.</p><div class="vocab-box"><strong>Vocabulario:</strong><ul><li><span class="spanish-text">la moda</span> - fashion</li><li><span class="spanish-text">el diseño</span> - design</li><li><span class="spanish-text">la tendencia</span> - trend</li></ul></div>' },

    '3.5': { id: '3.5', title: 'Vocabulary: El arte y la belleza', content: '<h3>Vocabulario: Unit 3</h3><div class="vocab-box"><strong>Arte y Belleza:</strong><ul><li><span class="spanish-text">bello/a</span> - beautiful</li><li><span class="spanish-text">estético/a</span> - aesthetic</li><li><span class="spanish-text">creativo/a</span> - creative</li><li><span class="spanish-text">inspirador/a</span> - inspiring</li></ul></div>' },

    '3.6': { id: '3.6', title: 'Grammar: Subjunctive Mood', content: '<h3>El Modo Subjuntivo</h3><p>The subjunctive mood expresses doubt, desire, emotion, and hypothetical situations.</p><div class="grammar-box"><strong>WEIRDO - When to use subjunctive:</strong><ul><li><strong>W</strong>ishes and desires</li><li><strong>E</strong>motions</li><li><strong>I</strong>mpersonal expressions</li><li><strong>R</strong>ecommendations</li><li><strong>D</strong>oubt/Denial</li><li><strong>O</strong>jalá (hopefully)</li></ul></div>' },

    // Unit 4
    '4.1': { id: '4.1', title: 'Scientific Discoveries and Innovations', content: '<h3>Descubrimientos Científicos</h3><p>Learn about scientific contributions from Spanish-speaking scientists.</p>' },
    '4.2': { id: '4.2', title: 'Technology in Daily Life', content: '<h3>La Tecnología en la Vida Diaria</h3><p>Explore how technology shapes daily life in Spanish-speaking countries.</p>' },
    '4.3': { id: '4.3', title: 'Healthcare and Medicine', content: '<h3>La Salud y la Medicina</h3><p>Discuss healthcare systems and medical advances.</p>' },
    '4.4': { id: '4.4', title: 'Ethics and Future of Technology', content: '<h3>La Ética y el Futuro de la Tecnología</h3><p>Consider ethical implications of technological advances.</p>' },
    '4.5': { id: '4.5', title: 'Vocabulary: La ciencia y la tecnología', content: '<h3>Vocabulario: Unit 4</h3><div class="vocab-box"><ul><li><span class="spanish-text">el invento</span> - invention</li><li><span class="spanish-text">descubrir</span> - to discover</li><li><span class="spanish-text">el avance</span> - advance</li></ul></div>' },
    '4.6': { id: '4.6', title: 'Grammar: Future and Conditional Tenses', content: '<h3>El Futuro y el Condicional</h3><p>Express future plans and hypothetical situations.</p>' },

    // Unit 5
    '5.1': { id: '5.1', title: 'Education and Career', content: '<h3>La Educación y las Carreras</h3><p>Explore educational systems and career paths.</p>' },
    '5.2': { id: '5.2', title: 'Entertainment and Leisure', content: '<h3>El Entretenimiento y el Ocio</h3><p>Discuss free time activities and entertainment.</p>' },
    '5.3': { id: '5.3', title: 'Travel and Tourism', content: '<h3>Los Viajes y el Turismo</h3><p>Learn vocabulary for travel and tourism.</p>' },
    '5.4': { id: '5.4', title: 'Food and Cuisine', content: '<h3>La Comida y la Gastronomía</h3><p>Explore culinary traditions across the Spanish-speaking world.</p>' },
    '5.5': { id: '5.5', title: 'Vocabulary: La vida diaria', content: '<h3>Vocabulario: Unit 5</h3><div class="vocab-box"><ul><li><span class="spanish-text">la rutina</span> - routine</li><li><span class="spanish-text">el trabajo</span> - work</li><li><span class="spanish-text">el pasatiempo</span> - hobby</li></ul></div>' },
    '5.6': { id: '5.6', title: 'Grammar: Commands and Imperatives', content: '<h3>Los Mandatos</h3><p>Give commands and instructions in Spanish.</p>' },

    // Unit 6
    '6.1': { id: '6.1', title: 'Environmental Issues', content: '<h3>Los Problemas Ambientales</h3><p>Discuss environmental challenges facing our world.</p>' },
    '6.2': { id: '6.2', title: 'Social and Economic Inequality', content: '<h3>La Desigualdad Social y Económica</h3><p>Examine issues of inequality and poverty.</p>' },
    '6.3': { id: '6.3', title: 'Human Rights and Peace', content: '<h3>Los Derechos Humanos y la Paz</h3><p>Learn about human rights issues and peace movements.</p>' },
    '6.4': { id: '6.4', title: 'Population and Demographics', content: '<h3>La Población y la Demografía</h3><p>Understand demographic trends and their impacts.</p>' },
    '6.5': { id: '6.5', title: 'Vocabulary: Los desafíos globales', content: '<h3>Vocabulario: Unit 6</h3><div class="vocab-box"><ul><li><span class="spanish-text">el desafío</span> - challenge</li><li><span class="spanish-text">el cambio climático</span> - climate change</li><li><span class="spanish-text">la pobreza</span> - poverty</li></ul></div>' },
    '6.6': { id: '6.6', title: 'Grammar: Perfect Tenses and Review', content: '<h3>Los Tiempos Perfectos</h3><p>Master the present perfect, past perfect, and future perfect tenses.</p>' }
};

/**
 * Get a lesson by topic ID
 */
export function getLesson(topicId) {
    return lessons[topicId] || null;
}

/**
 * Get all lessons
 */
export function getAllLessons() {
    return Object.values(lessons);
}

/**
 * Check if a lesson exists
 */
export function hasLesson(topicId) {
    return topicId in lessons;
}

export { lessons };
