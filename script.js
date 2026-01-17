// ============================================
// CREATORE DI RACCONTI IN GIALLO - SCRIPT
// ============================================

// Story Generation Data
const storyData = {
    settings: {
        mansion: {
            name: "Villa Moretti",
            description: "un'antica villa nobiliare dalle pareti ricoperte di ritratti anneriti dal tempo",
            rooms: ["il salone principale", "la biblioteca", "la serra", "la cantina", "lo studio privato"],
            atmosphere: "L'aria era densa di segreti custoditi per generazioni"
        },
        city: {
            name: "le strade di Milano",
            description: "i vicoli bui della città avvolti nella nebbia notturna",
            rooms: ["un appartamento elegante", "un bar malfamato", "un ufficio polveroso", "un teatro abbandonato", "una galleria d'arte"],
            atmosphere: "La pioggia batteva incessante sui marciapiedi deserti"
        },
        village: {
            name: "San Pietro in Valle",
            description: "un pittoresco borgo dove tutti conoscevano i segreti di tutti",
            rooms: ["la piazza del paese", "la chiesa antica", "l'osteria", "il mulino abbandonato", "la casa del parroco"],
            atmosphere: "Dietro le persiane chiuse, occhi indiscreti osservavano ogni movimento"
        },
        train: {
            name: "l'Orient Express",
            description: "un treno di lusso sferragliante attraverso le Alpi innevate",
            rooms: ["il vagone ristorante", "la carrozza letto", "il salottino fumatori", "il corridoio", "il compartimento privato"],
            atmosphere: "Il ritmo monotono delle rotaie nascondeva il battito di cuori in tumulto"
        },
        hotel: {
            name: "il Grand Hotel Excelsior",
            description: "un albergo di lusso decadente dalla gloria sbiadita",
            rooms: ["la hall sfarzosa", "il bar dell'attico", "la suite imperiale", "le cucine", "la lavanderia"],
            atmosphere: "Gli specchi dorati riflettevano segreti che nessuno osava pronunciare"
        }
    },
    
    detectives: {
        classic: {
            name: "Aurelio Ferrante",
            title: "investigatore privato",
            trait: "con il suo inseparabile taccuino e la mente affilata come un rasoio",
            method: "Osservò ogni dettaglio con gli occhi socchiusi, elaborando connessioni invisibili"
        },
        police: {
            name: "il Commissario Benedetti",
            title: "veterano della Questura",
            trait: "con trent'anni di servizio e un istinto infallibile per le bugie",
            method: "Incrociò le braccia, lasciando che il silenzio facesse il suo lavoro"
        },
        journalist: {
            name: "Giulia Mancini",
            title: "giornalista investigativa",
            trait: "con la sua determinazione e il fiuto per le storie nascoste",
            method: "Prese appunti freneticamente, collegando fatti apparentemente scollegati"
        },
        amateur: {
            name: "il Professor Castelli",
            title: "storico dell'arte in pensione",
            trait: "con la sua curiosità insaziabile e l'occhio allenato ai dettagli",
            method: "Si aggiustò gli occhiali, riconoscendo schemi che altri non vedevano"
        }
    },
    
    eras: {
        victorian: {
            period: "sul finire dell'Ottocento",
            technology: "telegramma",
            transport: "carrozza",
            style: "I candelabri proiettavano ombre danzanti sulle pareti"
        },
        noir: {
            period: "negli anni Quaranta del Novecento",
            technology: "telefono a disco",
            transport: "automobile nera",
            style: "Il fumo delle sigarette formava spirali nell'aria"
        },
        modern: {
            period: "ai giorni nostri",
            technology: "smartphone",
            transport: "taxi",
            style: "Le luci LED conferivano un'atmosfera fredda e asettica"
        }
    },
    
    victims: [
        { name: "il Conte Orsini", role: "anziano aristocratico dai modi bruschi" },
        { name: "Elena Visconti", role: "affascinante vedova con molti ammiratori" },
        { name: "l'Avvocato Rossetti", role: "stimato legale con segreti inconfessabili" },
        { name: "Marco De Santis", role: "giovane imprenditore ambizioso" },
        { name: "la Professoressa Bianchi", role: "accademica brillante temuta dai colleghi" }
    ],
    
    suspects: [
        { name: "il nipote Edoardo", motive: "debiti di gioco e un'eredità cospicua", alibi: "sosteneva di essere stato al club fino a tardi" },
        { name: "la governante Maria", motive: "anni di umiliazioni e un testamento modificato", alibi: "affermava di essere rimasta in cucina tutta la sera" },
        { name: "l'avvocato di famiglia", motive: "un segreto professionale compromettente", alibi: "dichiarava di aver lasciato la casa prima di cena" },
        { name: "l'ex socio in affari", motive: "una truffa scoperta e la rovina imminente", alibi: "giurava di non essere mai stato lì quella sera" },
        { name: "l'amante segreto", motive: "una passione respinta e lettere compromettenti", alibi: "insisteva di essere partito il giorno prima" }
    ],
    
    weapons: [
        "un antico pugnale dalla lama cesellata",
        "una fiala di veleno orientale",
        "un candelabro d'argento massiccio",
        "una corda di seta intrecciata",
        "un revolver con impugnatura d'avorio"
    ],
    
    clues: [
        "un bottone di madreperla strappato",
        "tracce di fango da un giardino specifico",
        "un orologio fermo a un'ora significativa",
        "un biglietto bruciato ma parzialmente leggibile",
        "un profumo distintivo nell'aria",
        "un libro aperto su una pagina precisa",
        "impronte di scarpe dalla suola insolita"
    ],
    
    redHerrings: [
        "Una lettera anonima trovata nel cassetto sembrava puntare in una direzione completamente diversa.",
        "Un testimone giurava di aver visto una figura misteriosa, ma la descrizione non corrispondeva a nessuno dei sospettati.",
        "Un alibi apparentemente perfetto si rivelò costruito ad arte per depistare le indagini."
    ],
    
    titles: [
        "Il Mistero della Luna Rossa",
        "Delitto a Villa Serpente", 
        "L'Ultimo Valzer dell'Assassino",
        "Morte tra le Ombre",
        "Il Segreto del Guanto Nero",
        "Quando Tace la Verità",
        "L'Enigma della Stanza Chiusa",
        "Veleno e Seta",
        "La Confessione Silenziosa",
        "Tracce nel Buio"
    ]
};

// State
let currentStory = null;
let library = [];

// DOM Elements
const elements = {
    navBtns: document.querySelectorAll('.nav-btn'),
    views: document.querySelectorAll('.view'),
    settingSelect: document.getElementById('setting'),
    detectiveSelect: document.getElementById('detective'),
    eraSelect: document.getElementById('era'),
    generateBtn: document.getElementById('generate-btn'),
    storyPreview: document.getElementById('story-preview'),
    storyTitle: document.getElementById('story-title'),
    storyExcerpt: document.getElementById('story-excerpt'),
    saveBtn: document.getElementById('save-btn'),
    readBtn: document.getElementById('read-btn'),
    regenerateBtn: document.getElementById('regenerate-btn'),
    libraryGrid: document.getElementById('library-grid'),
    emptyLibrary: document.getElementById('empty-library'),
    storyCount: document.getElementById('story-count'),
    modal: document.getElementById('reading-modal'),
    modalTitle: document.getElementById('modal-title'),
    pageLeft: document.getElementById('page-left'),
    pageRight: document.getElementById('page-right'),
    closeModal: document.getElementById('close-modal'),
    printBtn: document.getElementById('print-btn')
};

// Utilities
function random(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function getOption(selectId, options) {
    const value = document.getElementById(selectId).value;
    if (value === 'random') {
        const keys = Object.keys(options);
        return options[keys[Math.floor(Math.random() * keys.length)]];
    }
    return options[value];
}

function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

function formatDate(date) {
    return new Date(date).toLocaleDateString('it-IT', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });
}

// Story Generation
function generateStory() {
    const setting = getOption('setting', storyData.settings);
    const detective = getOption('detective', storyData.detectives);
    const era = getOption('era', storyData.eras);
    const victim = random(storyData.victims);
    const weapon = random(storyData.weapons);
    const suspects = [...storyData.suspects].sort(() => Math.random() - 0.5).slice(0, 3);
    const culprit = suspects[Math.floor(Math.random() * suspects.length)];
    const clues = [...storyData.clues].sort(() => Math.random() - 0.5).slice(0, 3);
    const redHerring = random(storyData.redHerrings);
    const title = random(storyData.titles);
    
    const chapter1 = generateChapter1(setting, detective, era, victim, weapon);
    const chapter2 = generateChapter2(detective, suspects, clues, redHerring, setting);
    const chapter3 = generateChapter3(detective, culprit, weapon, victim, era);
    
    const fullContent = chapter1 + "\n\n" + chapter2 + "\n\n" + chapter3;
    
    currentStory = {
        id: generateId(),
        title: title,
        content: fullContent,
        chapter1,
        chapter2,
        chapter3,
        createdAt: new Date().toISOString()
    };
    
    return currentStory;
}

function generateChapter1(setting, detective, era, victim, weapon) {
    return `CAPITOLO I: LA SCOPERTA

Era una notte piovosa ${era.period} quando il cadavere fu rinvenuto presso ${setting.name}, ${setting.description}. ${setting.atmosphere}.

${victim.name}, ${victim.role}, giaceva esanime ${random(setting.rooms)}. La morte era sopraggiunta per mano di ${weapon}, uno strumento che suggeriva premeditazione e una conoscenza inquietante della vittima.

${detective.name}, ${detective.title} ${detective.trait}, fu chiamato sulla scena del crimine quando le prime luci dell'alba iniziavano a tingere il cielo di un grigio cenere. ${era.style}.

"Interessante," mormorò ${detective.name.split(' ')[0]} esaminando la scena con attenzione minuziosa. ${detective.method}.

I primi elementi raccolti dipingevano un quadro di rivalità, segreti e desideri repressi. La vittima aveva nemici, ma chi tra loro aveva varcato il confine del punto di non ritorno?

La ${era.transport} che aveva portato l'investigatore si allontanò nel silenzio della mattina, lasciando solo il crepitio della pioggia sui vetri. La verità attendeva nascosta tra le pieghe di quella casa, pronta a essere portata alla luce.`;
}

function generateChapter2(detective, suspects, clues, redHerring, setting) {
    const [suspect1, suspect2, suspect3] = suspects;
    const [clue1, clue2, clue3] = clues;
    
    return `CAPITOLO II: L'INDAGINE

Le ore seguenti furono dedicate agli interrogatori. ${detective.name.split(' ')[0]} convocò i presenti uno per uno, osservando ogni reazione, ogni tremito della voce.

Per primo comparve ${suspect1.name}, ${suspect1.motive}. "${suspect1.alibi}," affermò con voce ferma, forse troppo ferma. Nei suoi occhi brillava qualcosa di indefinibile.

Poi fu la volta di ${suspect2.name}. Il movente era chiaro: ${suspect2.motive}. L'alibi? "${suspect2.alibi}." Ma un dettaglio non tornava nella sua versione dei fatti.

${suspect3.name.charAt(0).toUpperCase() + suspect3.name.slice(1)} si presentò con aria di sfida. ${suspect3.motive.charAt(0).toUpperCase() + suspect3.motive.slice(1)}. "${suspect3.alibi}," disse, ma il nervosismo tradiva ogni parola.

Nel frattempo, gli indizi cominciavano a tessere una ragnatela di possibilità. ${detective.method}. Presso ${random(setting.rooms)} fu trovato ${clue1}. Un dettaglio apparentemente insignificante, ma che avrebbe rivelato la sua importanza.

${redHerring}

Eppure, procedendo nell'investigazione, nuovi elementi emergevano. C'era ${clue2} nascosto in un angolo, e ${clue3} che nessuno sembrava aver notato. Ogni pezzo del puzzle trovava lentamente il suo posto.

"I colpevoli," rifletté ${detective.name.split(' ')[0]} mentre la sera calava, "lasciano sempre una traccia. Basta saper guardare."`;
}

function generateChapter3(detective, culprit, weapon, victim, era) {
    return `CAPITOLO III: LA RISOLUZIONE

La notte portò consiglio. Nella quiete della sua mente, ${detective.name.split(' ')[0]} ricompose il mosaico di indizi e testimonianze, finché la verità non gli apparve chiara come cristallo.

"Riunite tutti," ordinò la mattina seguente. "È giunto il momento di fare luce su questa tragedia."

I sospettati si radunarono in silenzio teso. ${detective.name} li osservò uno per uno, poi iniziò a parlare con voce misurata.

"L'assassino è tra noi. Una persona spinta da ${culprit.motive}. Una persona che credeva di poter sfuggire alla giustizia nascondendosi dietro menzogne elaborate."

Una pausa carica di tensione riempì la stanza.

"L'errore fatale fu sottovalutare i dettagli. L'arma del delitto, ${weapon}, racconta una storia precisa. Una storia che conduce inevitabilmente a una sola persona."

Gli occhi dell'investigatore si posarono sul colpevole.

"${culprit.name.charAt(0).toUpperCase() + culprit.name.slice(1)}, l'alibi era costruito con cura, ma non abbastanza. La verità ha sempre un modo per emergere."

Il silenzio si spezzò. Le spalle del colpevole cedettero sotto il peso di mesi, forse anni, di tensioni accumulate. La confessione sgorgò come un torrente trattenuto troppo a lungo.

"Sì, sono stato io," ammise con voce rotta. "${victim.name} aveva scoperto tutto. Non potevo permettere che rovinasse la mia vita."

Mentre le autorità conducevano via l'assassino, ${detective.name} si concesse un momento di riflessione. Ogni caso portava con sé un frammento di verità sull'animo umano, sulla sottile linea tra ragione e follia.

Il ${era.technology} squillò, annunciando già un nuovo mistero. Ma quello, come si suol dire, è un altro racconto.

FINE`;
}

// Display Functions
function displayStory(story) {
    elements.storyTitle.textContent = story.title;
    elements.storyExcerpt.textContent = story.chapter1.substring(0, 500) + "...";
    elements.storyPreview.classList.remove('hidden');
}

function displayInModal(story) {
    elements.modalTitle.textContent = story.title;
    
    // Split content for two pages
    const midPoint = Math.floor(story.content.length / 2);
    let splitIndex = story.content.lastIndexOf('\n\n', midPoint);
    if (splitIndex === -1) splitIndex = midPoint;
    
    const leftContent = story.content.substring(0, splitIndex);
    const rightContent = story.content.substring(splitIndex);
    
    elements.pageLeft.innerHTML = formatStoryContent(leftContent);
    elements.pageRight.innerHTML = formatStoryContent(rightContent);
    
    elements.modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function formatStoryContent(text) {
    return text.split('\n\n').map((para, index) => {
        if (para.startsWith('CAPITOLO') || para.startsWith('FINE')) {
            return `<h4>${para}</h4>`;
        }
        return `<p>${para}</p>`;
    }).join('');
}

function closeModal() {
    elements.modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Library Functions
function loadLibrary() {
    const saved = localStorage.getItem('gialli_library');
    library = saved ? JSON.parse(saved) : [];
    renderLibrary();
}

function saveToLibrary(story) {
    library.unshift(story);
    localStorage.setItem('gialli_library', JSON.stringify(library));
    renderLibrary();
    showNotification('Racconto salvato nella libreria!');
}

function deleteFromLibrary(id) {
    library = library.filter(s => s.id !== id);
    localStorage.setItem('gialli_library', JSON.stringify(library));
    renderLibrary();
    showNotification('Racconto eliminato');
}

function renderLibrary() {
    elements.storyCount.textContent = library.length;
    
    if (library.length === 0) {
        elements.libraryGrid.innerHTML = '';
        elements.emptyLibrary.classList.remove('hidden');
        return;
    }
    
    elements.emptyLibrary.classList.add('hidden');
    elements.libraryGrid.innerHTML = library.map(story => `
        <article class="story-card" data-id="${story.id}">
            <h3 class="story-card-title">${story.title}</h3>
            <p class="story-card-date">${formatDate(story.createdAt)}</p>
            <p class="story-card-excerpt">${story.chapter1.substring(0, 150)}...</p>
            <div class="story-card-actions">
                <button class="action-btn read" onclick="openStoryFromLibrary('${story.id}')">
                    <span>📖</span> Leggi
                </button>
                <button class="action-btn delete" onclick="deleteFromLibrary('${story.id}')">
                    <span>🗑️</span> Elimina
                </button>
            </div>
        </article>
    `).join('');
}

function openStoryFromLibrary(id) {
    const story = library.find(s => s.id === id);
    if (story) {
        displayInModal(story);
    }
}

// Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(135deg, #d4af37 0%, #b8962e 100%);
        color: #000;
        padding: 16px 32px;
        border-radius: 8px;
        font-weight: 600;
        box-shadow: 0 4px 20px rgba(212, 175, 55, 0.4);
        z-index: 2000;
        animation: slideUp 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'fadeIn 0.3s ease reverse';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Event Listeners
function initEventListeners() {
    // Navigation
    elements.navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const view = btn.dataset.view;
            elements.navBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            elements.views.forEach(v => {
                v.classList.toggle('active', v.id === view);
            });
        });
    });
    
    // Generate
    elements.generateBtn.addEventListener('click', () => {
        elements.generateBtn.disabled = true;
        elements.generateBtn.innerHTML = '<span class="btn-icon">⏳</span> Generando...';
        
        setTimeout(() => {
            const story = generateStory();
            displayStory(story);
            elements.generateBtn.disabled = false;
            elements.generateBtn.innerHTML = '<span class="btn-icon">🖋️</span> Genera Racconto';
        }, 800);
    });
    
    // Save
    elements.saveBtn.addEventListener('click', () => {
        if (currentStory) {
            // Check if already saved
            if (!library.find(s => s.id === currentStory.id)) {
                saveToLibrary(currentStory);
            } else {
                showNotification('Questo racconto è già stato salvato!');
            }
        }
    });
    
    // Read
    elements.readBtn.addEventListener('click', () => {
        if (currentStory) {
            displayInModal(currentStory);
        }
    });
    
    // Regenerate
    elements.regenerateBtn.addEventListener('click', () => {
        elements.generateBtn.click();
    });
    
    // Close Modal
    elements.closeModal.addEventListener('click', closeModal);
    elements.modal.addEventListener('click', (e) => {
        if (e.target === elements.modal) {
            closeModal();
        }
    });
    
    // Print
    elements.printBtn.addEventListener('click', () => {
        window.print();
    });
    
    // Keyboard
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadLibrary();
    initEventListeners();
});

// Make functions available globally for onclick handlers
window.openStoryFromLibrary = openStoryFromLibrary;
window.deleteFromLibrary = deleteFromLibrary;
