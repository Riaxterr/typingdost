/**
 * TypingDost Multi-Language Font & Official Indic Keyboard Manager (fontSystem.js)
 * Supports Easy Phonetic QWERTY + official government/exam Unicode layouts for all
 * 12 Indian languages with zero-install browser rendering & dynamic Shift flip.
 */

// Immediate early URL-based Language Detection (Synchronous before any render)
(function() {
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined' && window.location) {
        const pageCfg = window.TYPINGDOST_PAGE_CONFIG || null;
        const pathname = (window.location.pathname || '').toLowerCase();
        let detected = null;
        if (pageCfg && pageCfg.lang) {
            detected = pageCfg.lang.toLowerCase();
        } else if (pathname.includes('tamil-typing-test')) detected = 'tamil';
        else if (pathname.includes('hindi-typing-test')) detected = 'hindi';
        else if (pathname.includes('marathi-typing-test')) detected = 'marathi';
        else if (pathname.includes('bengali-typing-test')) detected = 'bengali';
        else if (pathname.includes('telugu-typing-test')) detected = 'telugu';
        else if (pathname.includes('gujarati-typing-test')) detected = 'gujarati';
        else if (pathname.includes('kannada-typing-test')) detected = 'kannada';
        else if (pathname.includes('malayalam-typing-test')) detected = 'malayalam';
        else if (pathname.includes('odia-typing-test')) detected = 'odia';
        else if (pathname.includes('punjabi-typing-test')) detected = 'punjabi';
        else if (pathname.includes('assamese-typing-test')) detected = 'assamese';
        else if (pathname.includes('urdu-typing-test')) detected = 'urdu';
        else if (pathname.includes('hinglish-typing-test')) detected = 'hinglish';
        else if (
            pathname.includes('english-typing-test') ||
            pathname.includes('-minute-typing-test') ||
            pathname.includes('ssc-chsl-typing-test') ||
            pathname.includes('ssc-cgl-typing-test') ||
            pathname.includes('rrb-ntpc-typing-test') ||
            pathname.includes('bsf-hcm-typing-test') ||
            pathname.includes('high-court-typing-test') ||
            pathname.includes('coding-typing-test') ||
            pathname.includes('data-entry-typing-test') ||
            pathname.includes('touch-typing-lessons')
        ) {
            detected = 'english';
        }

        const urlParams = new URLSearchParams(window.location.search);
        const urlLang = urlParams.get('lang');
        if (urlLang) detected = urlLang.toLowerCase();

        if (detected) {
            try { localStorage.setItem('typingDostLang', detected); } catch(e){}
            const targetLayout = (pageCfg && pageCfg.lang && pageCfg.lang.toLowerCase() === detected && pageCfg.layout)
                ? pageCfg.layout
                : 'phonetic';
            try { localStorage.setItem('typingDostLayout_' + detected, targetLayout); } catch(e){}
        }
    }
})();

// Universal typography stack with full Indic Noto Sans fallbacks
const INDIC_FONT_FALLBACK = "'Noto Sans Devanagari', 'Noto Sans Bengali', 'Noto Sans Gurmukhi', 'Noto Sans Gujarati', 'Noto Sans Oriya', 'Noto Sans Tamil', 'Noto Sans Telugu', 'Noto Sans Kannada', 'Noto Sans Malayalam', 'Noto Nastaliq Urdu', 'Noto Sans Arabic'";

const STANDARD_FONTS = [
    { id: 'f-space', name: 'Space Grotesk', family: `'Space Grotesk', ${INDIC_FONT_FALLBACK}, sans-serif`, icon: '🚀', badge: 'Default' },
    { id: 'f-roboto', name: 'Roboto Mono', family: `'Roboto Mono', ${INDIC_FONT_FALLBACK}, monospace`, icon: '🔤', badge: 'Mono' },
    { id: 'f-outfit', name: 'Outfit', family: `'Outfit', ${INDIC_FONT_FALLBACK}, sans-serif`, icon: '✨', badge: 'Modern' },
    { id: 'f-inter', name: 'Inter', family: `'Inter', ${INDIC_FONT_FALLBACK}, sans-serif`, icon: '💡', badge: 'Clean' },
    { id: 'f-fira', name: 'Fira Code', family: `'Fira Code', ${INDIC_FONT_FALLBACK}, monospace`, icon: '💻', badge: 'Code' }
];

const DEVANAGARI_FONTS = [
    { id: 'f-noto-hi', name: 'Noto Sans Devanagari', family: `'Noto Sans Devanagari', ${INDIC_FONT_FALLBACK}, sans-serif`, icon: '✨', badge: 'Clean' },
    { id: 'f-space', name: 'Space Grotesk', family: `'Space Grotesk', ${INDIC_FONT_FALLBACK}, sans-serif`, icon: '🚀', badge: 'UI' }
];

const SCRIPT_NATIVE_FONT_STACK = {
    hindi: `'Noto Sans Devanagari', sans-serif`,
    marathi: `'Noto Sans Devanagari', sans-serif`,
    bengali: `'Noto Sans Bengali', sans-serif`,
    assamese: `'Noto Sans Bengali', sans-serif`,
    punjabi: `'Noto Sans Gurmukhi', sans-serif`,
    gujarati: `'Noto Sans Gujarati', sans-serif`,
    odia: `'Noto Sans Oriya', sans-serif`,
    tamil: `'Noto Sans Tamil', sans-serif`,
    telugu: `'Noto Sans Telugu', sans-serif`,
    kannada: `'Noto Sans Kannada', sans-serif`,
    malayalam: `'Noto Sans Malayalam', sans-serif`,
    urdu: `'Noto Nastaliq Urdu', 'Noto Sans Arabic', serif`,
    arabic: `'Noto Sans Arabic', sans-serif`,
    japanese: `'Noto Sans JP', sans-serif`
};

const LANG_FONTS = {
    english: STANDARD_FONTS,
    hinglish: STANDARD_FONTS,
    hindi: STANDARD_FONTS,
    bengali: STANDARD_FONTS,
    marathi: STANDARD_FONTS,
    tamil: STANDARD_FONTS,
    telugu: STANDARD_FONTS,
    gujarati: STANDARD_FONTS,
    kannada: STANDARD_FONTS,
    malayalam: STANDARD_FONTS,
    odia: STANDARD_FONTS,
    punjabi: STANDARD_FONTS,
    urdu: STANDARD_FONTS,
    assamese: STANDARD_FONTS,
    arabic: STANDARD_FONTS,
    japanese: STANDARD_FONTS
};

const LAYOUT_META = {
    'phonetic': { icon: '🔤', name: 'Easy Phonetic', badge: 'Phonetic' },
    'inscript': { icon: '🏛️', name: 'InScript (Govt)', badge: 'InScript' },
    'remington-gail': { icon: '⌨️', name: 'Remington GAIL', badge: 'Remington' },
    'krutidev': { icon: '📜', name: 'Kruti Dev 010', badge: 'Kruti Dev' },
    'asees': { icon: '📜', name: 'Asees', badge: 'Asees' },
    'bijoy': { icon: '⌨️', name: 'Bijoy Classic', badge: 'Bijoy' },
    'ramdhenu': { icon: '⌨️', name: 'Ramdhenu', badge: 'Ramdhenu' },
    'tamil-99': { icon: '🏛️', name: 'Tamil 99', badge: 'Tamil 99' },
    'remington-te': { icon: '⌨️', name: 'Anu / Remington', badge: 'Anu' },
    'remington-gu': { icon: '⌨️', name: 'Terafont / Remington', badge: 'Terafont' },
    'nudi': { icon: '🏛️', name: 'Nudi (KaGaPa)', badge: 'Nudi' },
    'remington-ml': { icon: '⌨️', name: 'ML-TT / Remington', badge: 'ML-TT' },
    'akruti': { icon: '⌨️', name: 'Akruti', badge: 'Akruti' },
    'urdu-phonetic': { icon: '⌨️', name: 'Urdu Phonetic (CRULP)', badge: 'CRULP' },
    'urdu-inscript': { icon: '🏛️', name: 'Urdu InScript (Govt)', badge: 'InScript' }
};

// ============================================================================
// 1. HINDI & MARATHI — Devanagari InScript, Remington GAIL & Kruti Dev 010
// ============================================================================
const HINDI_INSCRIPT_MAP = {
    normal: {
        Backquote: 'ॉ',
        Digit1: '1', Digit2: '2', Digit3: '3', Digit4: '4', Digit5: '5',
        Digit6: '6', Digit7: '7', Digit8: '8', Digit9: '9', Digit0: '0',
        Minus: '-', Equal: 'ृ',
        KeyQ: 'ौ', KeyW: 'ै', KeyE: 'ा', KeyR: 'ी', KeyT: 'ू', KeyY: 'ब', KeyU: 'ह', KeyI: 'ग', KeyO: 'द', KeyP: 'ज',
        BracketLeft: 'ड', BracketRight: '़', Backslash: 'ऑ',
        KeyA: 'ो', KeyS: 'े', KeyD: '्', KeyF: 'ि', KeyG: 'ु', KeyH: 'प', KeyJ: 'र',
        KeyK: 'क', KeyL: 'त', Semicolon: 'च', Quote: 'ट',
        KeyZ: 'ॆ', KeyX: 'ं', KeyC: 'म', KeyV: 'न', KeyB: 'व',
        KeyN: 'ल', KeyM: 'स', Comma: ',', Period: '.', Slash: 'य', Space: ' '
    },
    shift: {
        Backquote: 'ँ',
        Digit1: '!', Digit2: 'ऍ', Digit3: 'ॅ', Digit4: 'र्', Digit5: 'ज्ञ',
        Digit6: 'त्र', Digit7: 'क्ष', Digit8: 'श्र', Digit9: '(', Digit0: ')',
        Minus: 'ः', Equal: 'ऋ',
        KeyQ: 'औ', KeyW: 'ऐ', KeyE: 'आ', KeyR: 'ई', KeyT: 'ऊ', KeyY: 'भ', KeyU: 'ङ', KeyI: 'घ', KeyO: 'ध', KeyP: 'झ',
        BracketLeft: 'ढ', BracketRight: 'ञ', Backslash: 'ऽ',
        KeyA: 'ओ', KeyS: 'ए', KeyD: 'अ', KeyF: 'इ', KeyG: 'उ', KeyH: 'फ', KeyJ: 'ऱ',
        KeyK: 'ख', KeyL: 'थ', Semicolon: 'छ', Quote: 'ठ',
        KeyZ: 'ऎ', KeyX: 'ँ', KeyC: 'ण', KeyV: 'ऩ', KeyB: 'ऴ',
        KeyN: 'ळ', KeyM: 'श', Comma: 'ष', Period: '।', Slash: 'य़', Space: ' '
    }
};

const HINDI_REMINGTON_MAP = {
    normal: {
        Backquote: 'ृ',
        Digit1: '1', Digit2: '2', Digit3: '3', Digit4: '4', Digit5: '5',
        Digit6: '6', Digit7: '7', Digit8: '8', Digit9: '9', Digit0: '0',
        Minus: '-', Equal: '=',
        KeyQ: 'ु', KeyW: 'ू', KeyE: 'म', KeyR: 'त', KeyT: 'ज', KeyY: 'ल', KeyU: 'न', KeyI: 'प', KeyO: 'व', KeyP: 'च',
        BracketLeft: 'ख', BracketRight: ',', Backslash: '?',
        KeyA: 'ं', KeyS: 'े', KeyD: 'क', KeyF: 'ि', KeyG: 'ह', KeyH: 'ी', KeyJ: 'र',
        KeyK: 'ा', KeyL: 'स', Semicolon: 'य', Quote: 'श',
        KeyZ: '्र', KeyX: 'ग', KeyC: 'ब', KeyV: 'अ', KeyB: 'इ',
        KeyN: 'द', KeyM: 'उ', Comma: 'ए', Period: 'ण', Slash: 'ध', Space: ' '
    },
    shift: {
        Backquote: 'ँ',
        Digit1: '!', Digit2: 'ृ', Digit3: '्', Digit4: '़', Digit5: 'ः',
        Digit6: 'ञ', Digit7: 'ङ', Digit8: 'क्ष', Digit9: '(', Digit0: ')',
        Minus: 'ऋ', Equal: 'त्र',
        KeyQ: 'फ', KeyW: 'ॅ', KeyE: 'म्', KeyR: 'त्', KeyT: 'ज्', KeyY: 'ल्', KeyU: 'न्', KeyI: 'प्', KeyO: 'व्', KeyP: 'च्',
        BracketLeft: 'ख्', BracketRight: 'द्व', Backslash: 'द्य',
        KeyA: '।', KeyS: 'ै', KeyD: 'क्', KeyF: 'थ', KeyG: 'ळ', KeyH: 'भ', KeyJ: 'श्र',
        KeyK: 'ज्ञ', KeyL: 'स्', Semicolon: 'रू', Quote: 'ष्',
        KeyZ: 'र्', KeyX: 'ग्', KeyC: 'ब्', KeyV: 'ट', KeyB: 'ठ',
        KeyN: 'छ', KeyM: 'ड', Comma: 'ढ', Period: 'झ', Slash: 'घ', Space: ' '
    }
};

// Kruti Dev 010 shares Remington physical layout with exact legacy exam labels (includes period/fullstop & nuqta access)
const HINDI_KRUTIDEV_MAP = {
    normal: { ...HINDI_REMINGTON_MAP.normal },
    shift: {
        ...HINDI_REMINGTON_MAP.shift,
        Backquote: 'ँ',
        Digit5: 'ः',
        Digit4: '़',
        Digit3: '्',
        KeyA: '।',
        KeyZ: 'र्',
        KeyJ: 'श्र',
        KeyK: 'ज्ञ',
        Quote: 'ष्'
    }
};

// ============================================================================
// 2. STANDARD BIS IS 13194 / C-DAC INSCRIPT GENERATOR (ALL BRAHMIC SCRIPTS)
// ============================================================================
const INSCRIPT_OFFSETS = {
    Backquote: [null, null],
    Minus: [null, 0x03],     // ः (Visarga)
    Equal: [0x43, 0x0B],     // ृ / ऋ
    KeyQ: [0x4C, 0x14],      // ौ / औ
    KeyW: [0x48, 0x10],      // ै / ऐ
    KeyE: [0x3E, 0x06],      // ा / आ
    KeyR: [0x40, 0x08],      // ी / ई
    KeyT: [0x42, 0x0A],      // ू / ऊ
    KeyY: [0x2C, 0x2D],      // ब / भ
    KeyU: [0x39, 0x19],      // ह / ङ
    KeyI: [0x17, 0x18],      // ग / घ
    KeyO: [0x26, 0x27],      // द / ध
    KeyP: [0x1C, 0x1D],      // ज / झ
    BracketLeft: [0x21, 0x22],  // ड / ढ
    BracketRight: [0x3C, 0x1E], // ़ / ञ
    KeyA: [0x4B, 0x13],      // ो / ओ
    KeyS: [0x47, 0x0F],      // े / ए
    KeyD: [0x4D, 0x05],      // ् / अ
    KeyF: [0x3F, 0x07],      // ि / इ
    KeyG: [0x41, 0x09],      // ु / उ
    KeyH: [0x2A, 0x2B],      // प / फ
    KeyJ: [0x30, 0x31],      // र / ऱ
    KeyK: [0x15, 0x16],      // क / ख
    KeyL: [0x24, 0x25],      // त / थ
    Semicolon: [0x1A, 0x1B], // च / छ
    Quote: [0x1F, 0x20],     // ट / ठ
    KeyZ: [0x46, 0x0E],      // ॆ / ऎ (South scripts short e)
    KeyX: [0x02, 0x01],      // ं / ँ
    KeyC: [0x2E, 0x23],      // म / ण
    KeyV: [0x28, 0x23],      // न / ण
    KeyB: [0x35, 0x34],      // व / ऴ
    KeyN: [0x32, 0x33],      // ल / ळ
    KeyM: [0x38, 0x36],      // स / ष
    Comma: [null, 0x37],     // , / श -> overridden per script
    Period: [null, null],    // . / ।
    Slash: [0x2F, 0x5F]      // य / य़
};

function buildInScriptMap(base, normalOverrides, shiftOverrides) {
    const normal = {
        Digit1: '1', Digit2: '2', Digit3: '3', Digit4: '4', Digit5: '5',
        Digit6: '6', Digit7: '7', Digit8: '8', Digit9: '9', Digit0: '0',
        Minus: '-', Equal: '=', Comma: ',', Period: '.', Space: ' '
    };
    const shift = {
        Digit1: '!', Digit2: '@', Digit3: '#', Digit4: '$', Digit5: '%',
        Digit6: '^', Digit7: '&', Digit8: '*', Digit9: '(', Digit0: ')',
        Space: ' '
    };
    for (const [code, [nOff, sOff]] of Object.entries(INSCRIPT_OFFSETS)) {
        if (nOff !== null && nOff !== undefined) normal[code] = String.fromCodePoint(base + nOff);
        if (sOff !== null && sOff !== undefined) shift[code] = String.fromCodePoint(base + sOff);
    }
    if (normalOverrides) Object.assign(normal, normalOverrides);
    if (shiftOverrides) Object.assign(shift, shiftOverrides);
    return { normal, shift };
}

// Marathi InScript (Devanagari base + full Marathi conjunct/vowel support)
const MARATHI_INSCRIPT_MAP = {
    normal: { ...HINDI_INSCRIPT_MAP.normal },
    shift: { ...HINDI_INSCRIPT_MAP.shift }
};

// Bengali InScript
const BENGALI_INSCRIPT_MAP = buildInScriptMap(0x0980,
    {
        Backquote: 'ঁ',
        KeyB: 'ব', KeyZ: 'য়', KeyM: 'স', Slash: 'য',
        BracketRight: '়',
        Comma: ',', Period: '.', Backslash: 'ৎ'
    },
    {
        Backquote: 'ঁ',
        KeyJ: 'ড়', BracketLeft: 'ঢ', KeyP: 'ঝ', KeyZ: 'য়',
        KeyC: 'ণ', KeyV: 'ঙ', KeyB: 'ঢ়',
        KeyN: 'ল', KeyM: 'শ', Comma: 'ষ',
        Period: '।', Slash: 'য়', Backslash: 'ৎ'
    }
);

// Assamese InScript (uses authentic ৰ U+09F0 & ৱ U+09F1)
const ASSAMESE_INSCRIPT_MAP = buildInScriptMap(0x0980,
    {
        Backquote: 'ঁ',
        KeyJ: 'ৰ', KeyB: 'ৱ', KeyZ: 'য়',
        BracketRight: '়',
        Comma: ',', Period: '.', Backslash: 'ৎ'
    },
    {
        Backquote: 'ঁ',
        KeyJ: 'ৰ', KeyB: 'ৱ', KeyC: 'ণ', KeyZ: 'য়', KeyN: 'ল',
        KeyM: 'শ', Comma: 'ষ', Period: '।',
        Slash: 'য়', Backslash: 'ৎ'
    }
);

// Gurmukhi (Punjabi Raavi) InScript
const PUNJABI_INSCRIPT_MAP = buildInScriptMap(0x0A00,
    {
        Backquote: 'ੱ',
        Equal: 'ੰ', Minus: '-',
        KeyZ: 'ੱ', KeyX: 'ਂ',
        KeyC: 'ਮ', KeyV: 'ਨ', KeyB: 'ਵ',
        BracketRight: '਼',
        Comma: ',', Period: '.', Backslash: '।',
        Slash: 'ਯ'
    },
    {
        Backquote: 'ਁ',
        Equal: 'ੑ', Minus: 'ਃ',
        KeyY: 'ਭ', KeyU: 'ਙ', KeyI: 'ਘ', KeyO: 'ਧ', KeyP: 'ਝ',
        KeyJ: 'ੜ', KeyK: 'ਖ', KeyL: 'ਥ', Semicolon: 'ਛ', Quote: 'ਠ',
        KeyZ: 'ੰ', KeyX: 'ੱ', KeyC: 'ਣ', KeyV: 'ਲ਼',
        KeyN: 'ਲ਼', KeyM: 'ਸ਼', Comma: 'ਸ਼', Period: '।',
        Backslash: 'ੜ', Digit4: 'ਖ਼', Digit5: 'ਗ਼', Digit6: 'ਜ਼', Digit7: 'ਫ਼',
        KeyD: 'ਅ', KeyF: 'ਇ', KeyG: 'ਉ', KeyE: 'ਆ', KeyR: 'ਈ', KeyT: 'ਊ',
        KeyA: 'ਓ', KeyS: 'ਏ', KeyQ: 'ਔ', KeyW: 'ਐ', Slash: 'ਯ', KeyB: 'ਫ਼'
    }
);

// Gujarati (Shruti) InScript
const GUJARATI_INSCRIPT_MAP = buildInScriptMap(0x0A80,
    {
        Backquote: 'ૉ',
        Equal: 'ૃ', Minus: '-',
        KeyZ: 'ૅ', Backslash: 'ઑ',
        Comma: ',', Period: '.',
        BracketRight: '઼'
    },
    {
        Backquote: 'ઁ',
        Equal: 'ઋ', Minus: 'ઃ',
        KeyZ: 'ઍ', Backslash: 'ઽ',
        KeyM: 'શ', Comma: 'ષ', Period: '।',
        KeyN: 'ળ', KeyB: 'ળ', KeyC: 'ણ', KeyJ: 'ર',
        KeyD: 'અ', KeyF: 'ઇ', KeyG: 'ઉ', KeyE: 'આ', KeyR: 'ઈ', KeyT: 'ઊ',
        KeyA: 'ઓ', KeyS: 'એ', KeyQ: 'ઔ', KeyW: 'ઐ', Slash: 'ય'
    }
);

// Odia InScript
const ODIA_INSCRIPT_MAP = buildInScriptMap(0x0B00,
    {
        Backquote: 'ଁ',
        Equal: 'ୃ', Minus: '-',
        KeyZ: 'ୟ', BracketRight: '଼',
        Comma: ',', Period: '.', Backslash: 'ଡ଼'
    },
    {
        Backquote: 'ଁ',
        Equal: 'ଋ', Minus: 'ଃ',
        KeyC: 'ଣ', KeyN: 'ଳ', KeyM: 'ଶ', Comma: 'ଷ', Period: '।',
        Slash: 'ୟ', KeyZ: 'ଡ଼', Backslash: 'ଢ଼',
        KeyJ: 'ଡ଼', KeyB: 'ୱ'
    }
);

// Tamil InScript (official BIS IS 13194 Tamil mapping)
const TAMIL_INSCRIPT_MAP = {
    normal: {
        Digit1: '1', Digit2: '2', Digit3: '3', Digit4: '4', Digit5: '5',
        Digit6: '6', Digit7: '7', Digit8: '8', Digit9: '9', Digit0: '0',
        Minus: '-', Equal: '=',
        KeyQ: 'ௌ', KeyW: 'ை', KeyE: 'ா', KeyR: 'ீ', KeyT: 'ூ', KeyY: 'ப', KeyU: 'ஹ', KeyI: 'க', KeyO: 'த', KeyP: 'ஜ',
        BracketLeft: 'ட', BracketRight: 'ஞ', Backslash: 'ஃ',
        KeyA: 'ோ', KeyS: 'ே', KeyD: '்', KeyF: 'ி', KeyG: 'ு', KeyH: 'ப', KeyJ: 'ர',
        KeyK: 'க', KeyL: 'த', Semicolon: 'ச', Quote: 'ட',
        KeyZ: 'ெ', KeyX: 'ொ', KeyC: 'ம', KeyV: 'ந', KeyB: 'வ',
        KeyN: 'ல', KeyM: 'ஸ', Comma: ',', Period: '.', Slash: 'ய', Space: ' '
    },
    shift: {
        Digit1: '!', Digit2: '@', Digit3: '#', Digit4: '$', Digit5: '%',
        Digit6: '^', Digit7: '&', Digit8: '*', Digit9: '(', Digit0: ')',
        Minus: 'ஃ', Equal: '=',
        KeyQ: 'ஔ', KeyW: 'ஐ', KeyE: 'ஆ', KeyR: 'ஈ', KeyT: 'ஊ', KeyY: 'ப', KeyU: 'ங', KeyI: 'க', KeyO: 'த', KeyP: 'ஜ',
        BracketLeft: 'ட', BracketRight: 'ஞ', Backslash: 'ஶ',
        KeyA: 'ஓ', KeyS: 'ஏ', KeyD: 'அ', KeyF: 'இ', KeyG: 'உ', KeyH: 'ப', KeyJ: 'ற',
        KeyK: 'க', KeyL: 'த', Semicolon: 'ச', Quote: 'ட',
        KeyZ: 'எ', KeyX: 'ஒ', KeyC: 'ண', KeyV: 'ன', KeyB: 'ழ',
        KeyN: 'ள', KeyM: 'ஷ', Comma: 'ஷ', Period: '.', Slash: 'ய', Space: ' '
    }
};

// Telugu InScript
const TELUGU_INSCRIPT_MAP = buildInScriptMap(0x0C00,
    {
        KeyZ: 'ె', Backquote: 'ొ',
        Equal: 'ృ', Minus: '-',
        Comma: ',', Period: '.',
        KeyB: 'వ', KeyN: 'ల', KeyM: 'స'
    },
    {
        KeyZ: 'ఎ', Backquote: 'ఒ',
        Equal: 'ఋ', Minus: 'ః',
        KeyJ: 'ఱ', KeyN: 'ళ', KeyM: 'శ', Comma: 'ష', KeyC: 'ణ',
        KeyX: 'ఁ', Period: '.', KeyB: 'ళ', Slash: 'య'
    }
);

// Kannada InScript
const KANNADA_INSCRIPT_MAP = buildInScriptMap(0x0C80,
    {
        KeyZ: 'ೆ', Backquote: 'ೊ',
        Equal: 'ೃ', Minus: '-',
        Comma: ',', Period: '.',
        KeyB: 'ವ', KeyN: 'ಲ', KeyM: 'ಸ'
    },
    {
        KeyZ: 'ಎ', Backquote: 'ಒ',
        Equal: 'ಋ', Minus: 'ಃ',
        KeyJ: 'ಱ', KeyN: 'ಳ', KeyM: 'ಶ', Comma: 'ಷ', KeyC: 'ಣ',
        KeyX: 'ಁ', Period: '.', KeyB: 'ಳ', Slash: 'ಯ'
    }
);

// Malayalam InScript (plus Chillu keys accessible via Shift/Bracket/Backslash; no unassigned nukta/0D5F)
const MALAYALAM_INSCRIPT_MAP = buildInScriptMap(0x0D00,
    {
        KeyZ: 'െ', Backquote: 'ൊ',
        Equal: 'ൃ', Minus: '-',
        Comma: ',', Period: '.',
        BracketRight: 'ൺ',
        Backslash: '്',
        KeyB: 'വ', KeyN: 'ല', KeyM: 'സ'
    },
    {
        Digit6: '^', Digit7: '&', Digit8: '*', Digit9: '(', Digit0: ')',
        Minus: 'ഃ', Equal: 'ഋ',
        KeyZ: 'എ', Backquote: 'ഒ',
        KeyJ: 'റ', KeyN: 'ള', KeyM: 'ശ', Comma: 'ഷ', KeyC: 'ണ',
        KeyV: 'ന', KeyB: 'ഴ',
        Digit1: 'ൺ', Digit2: 'ൻ', Digit3: 'ർ', Digit4: 'ൽ', Digit5: 'ൾ',
        Period: '.', Backslash: 'ൿ', Slash: 'യ'
    }
);

// ============================================================================
// 3. OFFICIAL SECONDARY / STATE EXAM LAYOUTS (NON-INSCRIPT)
// ============================================================================

// Tamil 99 (Official Govt of Tamil Nadu standard — vowel auto-attaches as sign after consonant!)
const TAMIL_99_MAP = {
    normal: {
        Digit1: '1', Digit2: '2', Digit3: '3', Digit4: '4', Digit5: '5',
        Digit6: '6', Digit7: '7', Digit8: '8', Digit9: '9', Digit0: '0',
        Minus: '-', Equal: '=',
        KeyQ: 'ஆ', KeyW: 'ஈ', KeyE: 'ஊ', KeyR: 'ஐ', KeyT: 'ஏ', KeyY: 'ள', KeyU: 'ற', KeyI: 'ன', KeyO: 'ட', KeyP: 'ண',
        BracketLeft: 'ச', BracketRight: 'ஞ', Backslash: '\\',
        KeyA: 'அ', KeyS: 'இ', KeyD: 'உ', KeyF: '்', KeyG: 'எ', KeyH: 'க', KeyJ: 'ப',
        KeyK: 'ம', KeyL: 'த', Semicolon: 'ந', Quote: 'ய',
        KeyZ: 'ஔ', KeyX: 'ஓ', KeyC: 'ஒ', KeyV: 'வ', KeyB: 'ங',
        KeyN: 'ல', KeyM: 'ர', Comma: 'ழ', Period: 'ள', Slash: 'ய', Space: ' '
    },
    shift: {
        Digit1: '!', Digit2: '@', Digit3: '#', Digit4: '$', Digit5: '%',
        Digit6: '^', Digit7: '&', Digit8: '*', Digit9: '(', Digit0: ')',
        Minus: '_', Equal: '+',
        KeyQ: 'ஸ', KeyW: 'ஷ', KeyE: 'ஜ', KeyR: 'ஹ', KeyT: 'க்ஷ', KeyY: 'ஸ்ரீ', KeyU: 'ற', KeyI: 'ன', KeyO: 'ட', KeyP: 'ண',
        BracketLeft: 'ச', BracketRight: 'ஞ', Backslash: 'ஶ',
        KeyA: 'அ', KeyS: 'இ', KeyD: 'உ', KeyF: 'ஃ', KeyG: 'எ', KeyH: 'க', KeyJ: 'ப',
        KeyK: 'ம', KeyL: 'த', Semicolon: ':', Quote: '"',
        KeyZ: 'ஔ', KeyX: 'ஓ', KeyC: 'ஒ', KeyV: 'வ', KeyB: 'ங',
        KeyN: 'ல', KeyM: 'ர', Comma: ',', Period: '.', Slash: '?', Space: ' '
    }
};

// Punjabi Asees (Classic PSSSB / Punjab exam layout — pre-base sihari `ਿ` handled by engine!)
const PUNJABI_ASEES_MAP = {
    normal: {
        Backquote: '੍ਰ',
        Digit1: '1', Digit2: '2', Digit3: '3', Digit4: '4', Digit5: '5',
        Digit6: '6', Digit7: '7', Digit8: '8', Digit9: '9', Digit0: '0',
        Minus: '-', Equal: '=',
        KeyQ: 'ਉ', KeyW: 'ਅ', KeyE: 'ੲ', KeyR: 'ਸ', KeyT: 'ਜ', KeyY: 'ਲ', KeyU: 'ਨ', KeyI: 'ਬ', KeyO: 'ਮ', KeyP: 'ਗ',
        BracketLeft: 'ਖ', BracketRight: '਼', Backslash: 'ੱ',
        KeyA: 'ੋ', KeyS: 'ੇ', KeyD: 'ਕ', KeyF: 'ਿ', KeyG: 'ਹ', KeyH: 'ਪ', KeyJ: 'ਰ',
        KeyK: 'ਾ', KeyL: 'ਤ', Semicolon: 'ਚ', Quote: 'ਟ',
        KeyZ: 'ਂ', KeyX: 'ੰ', KeyC: 'ੱ', KeyV: 'ਵ', KeyB: 'ਦ',
        KeyN: 'ੁ', KeyM: 'ੂ', Comma: ',', Period: '।', Slash: 'ਯ', Space: ' '
    },
    shift: {
        Backquote: '੍ਵ',
        Digit1: '!', Digit2: 'ੈ', Digit3: 'ੌ', Digit4: '੍ਹ', Digit5: 'ਃ',
        Digit6: 'ਇ', Digit7: 'ਏ', Digit8: 'ਐ', Digit9: 'ਓ', Digit0: 'ਔ',
        Minus: '_', Equal: '+',
        KeyQ: 'ਊ', KeyW: 'ਆ', KeyE: 'ਈ', KeyR: 'ਸ਼', KeyT: 'ਝ', KeyY: 'ਲ਼', KeyU: 'ਣ', KeyI: 'ਭ', KeyO: 'ਞ', KeyP: 'ਘ',
        BracketLeft: 'ਖ਼', BracketRight: '੍', Backslash: 'ਫ਼',
        KeyA: 'ੌ', KeyS: 'ੈ', KeyD: 'ਖ', KeyF: 'ੀ', KeyG: 'ਙ', KeyH: 'ਫ', KeyJ: 'ੜ',
        KeyK: 'ੀ', KeyL: 'ਥ', Semicolon: 'ਛ', Quote: 'ਠ',
        KeyZ: 'ਜ਼', KeyX: 'ਁ', KeyC: '੍', KeyV: 'ਗ਼', KeyB: 'ਧ',
        KeyN: 'ੂ', KeyM: 'ਡ', Comma: 'ਢ', Period: '?', Slash: 'ਯ', Space: ' '
    }
};

// Bengali Bijoy Classic (Pre-base `ি`, `ে`, `ৈ` & `G` (`্`) independent vowel combos handled by engine!)
const BENGALI_BIJOY_MAP = {
    normal: {
        Backquote: 'ঁ',
        Digit1: '1', Digit2: '2', Digit3: '3', Digit4: '4', Digit5: '5',
        Digit6: '6', Digit7: '7', Digit8: '8', Digit9: '9', Digit0: '0',
        Minus: '-', Equal: '=',
        KeyQ: 'ঙ', KeyW: 'য', KeyE: 'ড', KeyR: 'প', KeyT: 'ট', KeyY: 'চ', KeyU: 'জ', KeyI: 'হ', KeyO: 'গ', KeyP: 'ড়',
        BracketLeft: 'ৃ', BracketRight: 'ঃ', Backslash: 'ৎ',
        KeyA: 'ৃ', KeyS: 'ু', KeyD: 'ি', KeyF: 'া', KeyG: '্', KeyH: 'ব', KeyJ: 'ক',
        KeyK: 'ত', KeyL: 'দ', Semicolon: 'ঁ', Quote: '’',
        KeyZ: '্র', KeyX: 'ও', KeyC: 'ে', KeyV: 'র', KeyB: 'ন',
        KeyN: 'স', KeyM: 'ম', Comma: ',', Period: '.', Slash: 'ঃ', Space: ' '
    },
    shift: {
        Backquote: 'ঁ',
        Digit1: '!', Digit2: '@', Digit3: '#', Digit4: '$', Digit5: '%',
        Digit6: '^', Digit7: 'ঁ', Digit8: '*', Digit9: '(', Digit0: ')',
        KeyQ: 'ং', KeyW: 'য়', KeyE: 'ঢ', KeyR: 'ফ', KeyT: 'ঠ', KeyY: 'ছ', KeyU: 'ঝ', KeyI: 'ঞ', KeyO: 'ঘ', KeyP: 'ঢ়',
        BracketLeft: 'ঋ', BracketRight: 'ৎ', Backslash: '।',
        KeyA: 'র্', KeyS: 'ূ', KeyD: 'ী', KeyF: 'অ', KeyG: '।', KeyH: 'ভ', KeyJ: 'খ',
        KeyK: 'থ', KeyL: 'ধ', Semicolon: 'ঃ', Quote: '“',
        KeyZ: '্য', KeyX: 'ৌ', KeyC: 'ৈ', KeyV: 'ল', KeyB: 'ণ',
        KeyN: 'ষ', KeyM: 'শ', Comma: ',', Period: '।', Slash: 'ৎ', Space: ' '
    }
};

// Assamese Ramdhenu (Standard Assam Govt/High Court layout — authentic ৰ & ৱ!)
const ASSAMESE_RAMDHENU_MAP = {
    normal: {
        ...BENGALI_BIJOY_MAP.normal,
        KeyV: 'ৰ',
        KeyH: 'ব',
        KeyW: 'য',
        KeyP: 'ড়',
        KeyZ: '\u09CD\u09F0',
        BracketRight: 'ৱ'
    },
    shift: {
        ...BENGALI_BIJOY_MAP.shift,
        KeyV: 'ল',
        KeyW: 'য়',
        KeyA: '\u09F0\u09CD',
        BracketRight: 'ৱ',
        KeyP: 'ঢ়'
    }
};

// Kannada Nudi / KaGaPa (Official Govt of Karnataka phonetic-structured layout!)
const KANNADA_NUDI_MAP = {
    normal: {
        Digit1: '1', Digit2: '2', Digit3: '3', Digit4: '4', Digit5: '5',
        Digit6: '6', Digit7: '7', Digit8: '8', Digit9: '9', Digit0: '0',
        Minus: '-', Equal: '=',
        KeyQ: 'ಟ', KeyW: 'ಡ', KeyE: 'ಎ', KeyR: 'ರ', KeyT: 'ತ', KeyY: 'ಯ', KeyU: 'ಉ', KeyI: 'ಇ', KeyO: 'ಒ', KeyP: 'ಪ',
        BracketLeft: 'ಙ', BracketRight: 'ಞ', Backslash: '್',
        KeyA: 'ಅ', KeyS: 'ಸ', KeyD: 'ದ', KeyF: '್', KeyG: 'ಗ', KeyH: 'ಹ', KeyJ: 'ಜ',
        KeyK: 'ಕ', KeyL: 'ಲ', Semicolon: ';', Quote: "'",
        KeyZ: 'ಙ', KeyX: 'ಷ', KeyC: 'ಚ', KeyV: 'ವ', KeyB: 'ಬ',
        KeyN: 'ನ', KeyM: 'ಮ', Comma: ',', Period: '.', Slash: '/', Space: ' '
    },
    shift: {
        Digit1: '!', Digit2: '@', Digit3: '#', Digit4: '$', Digit5: '%',
        Digit6: '^', Digit7: '&', Digit8: '*', Digit9: '(', Digit0: ')',
        KeyQ: 'ಠ', KeyW: 'ಢ', KeyE: 'ಏ', KeyR: 'ೃ', KeyT: 'ಥ', KeyY: 'ಐ', KeyU: 'ಊ', KeyI: 'ಈ', KeyO: 'ಓ', KeyP: 'ಫ',
        BracketLeft: 'ಋ', BracketRight: 'ೠ', Backslash: 'ಱ',
        KeyA: 'ಆ', KeyS: 'ಶ', KeyD: 'ಧ', KeyF: '್', KeyG: 'ಘ', KeyH: 'ಃ', KeyJ: 'ಝ',
        KeyK: 'ಖ', KeyL: 'ಳ', Semicolon: ':', Quote: '"',
        KeyZ: 'ಞ', KeyX: 'ಕ್ಷ', KeyC: 'ಛ', KeyV: 'ಔ', KeyB: 'ಭ',
        KeyN: 'ಣ', KeyM: 'ಂ', Comma: '<', Period: '>', Slash: '?', Space: ' '
    }
};

// Telugu Anu / Remington style (smart phonetic-remington access for AP/TS aspirants)
const TELUGU_REMINGTON_MAP = {
    normal: {
        Digit1: '1', Digit2: '2', Digit3: '3', Digit4: '4', Digit5: '5',
        Digit6: '6', Digit7: '7', Digit8: '8', Digit9: '9', Digit0: '0',
        Minus: '-', Equal: '=',
        KeyQ: 'ట', KeyW: 'డ', KeyE: 'ె', KeyR: 'ర', KeyT: 'త', KeyY: 'య', KeyU: 'ు', KeyI: 'ి', KeyO: 'ొ', KeyP: 'ప',
        BracketLeft: 'ఙ', BracketRight: 'ఞ', Backslash: '్',
        KeyA: 'ా', KeyS: 'స', KeyD: 'ద', KeyF: '్', KeyG: 'గ', KeyH: 'హ', KeyJ: 'జ',
        KeyK: 'క', KeyL: 'ల', Semicolon: 'చ', Quote: 'ట',
        KeyZ: 'అ', KeyX: 'ష', KeyC: 'చ', KeyV: 'వ', KeyB: 'బ',
        KeyN: 'న', KeyM: 'మ', Comma: ',', Period: '.', Slash: 'య', Space: ' '
    },
    shift: {
        Digit1: '!', Digit2: '@', Digit3: '#', Digit4: '$', Digit5: '%',
        Digit6: 'ఈ', Digit7: 'ఊ', Digit8: 'ఐ', Digit9: 'ఓ', Digit0: 'ఔ',
        Minus: '_', Equal: '+',
        KeyQ: 'ఠ', KeyW: 'ఢ', KeyE: 'ే', KeyR: 'ృ', KeyT: 'థ', KeyY: 'ై', KeyU: 'ూ', KeyI: 'ీ', KeyO: 'ో', KeyP: 'ఫ',
        BracketLeft: 'ఋ', BracketRight: 'ఌ', Backslash: 'ఱ',
        KeyA: 'ఆ', KeyS: 'శ', KeyD: 'ధ', KeyF: 'ఇ', KeyG: 'ఘ', KeyH: 'ః', KeyJ: 'ఝ',
        KeyK: 'ఖ', KeyL: 'ళ', Semicolon: 'ఛ', Quote: 'ఠ',
        KeyZ: 'ఎ', KeyX: 'ష', KeyC: 'ఛ', KeyV: 'ౌ', KeyB: 'భ',
        KeyN: 'ణ', KeyM: 'ం', Comma: 'ఒ', Period: 'ఉ', Slash: '?', Backquote: 'ఏ', Space: ' '
    }
};

// Gujarati Terafont / Remington style
const GUJARATI_REMINGTON_MAP = {
    normal: {
        Backquote: 'ૃ',
        Digit1: '1', Digit2: '2', Digit3: '3', Digit4: '4', Digit5: '5',
        Digit6: '6', Digit7: '7', Digit8: '8', Digit9: '9', Digit0: '0',
        Minus: '-', Equal: '=',
        KeyQ: 'ુ', KeyW: 'ૂ', KeyE: 'મ', KeyR: 'ત', KeyT: 'જ', KeyY: 'લ', KeyU: 'ન', KeyI: 'પ', KeyO: 'વ', KeyP: 'ચ',
        BracketLeft: 'ખ', BracketRight: ',', Backslash: '?',
        KeyA: 'ં', KeyS: 'ે', KeyD: 'ક', KeyF: 'િ', KeyG: 'હ', KeyH: 'ી', KeyJ: 'ર',
        KeyK: 'ા', KeyL: 'સ', Semicolon: 'ય', Quote: 'શ',
        KeyZ: '્ર', KeyX: 'ગ', KeyC: 'બ', KeyV: 'અ', KeyB: 'ઇ',
        KeyN: 'દ', KeyM: 'ઉ', Comma: 'એ', Period: 'ણ', Slash: 'ધ', Space: ' '
    },
    shift: {
        Backquote: 'ઁ',
        Digit1: '!', Digit2: 'ૃ', Digit3: '્', Digit4: '઼', Digit5: 'ઃ',
        Digit6: 'ઞ', Digit7: 'ઙ', Digit8: 'ક્ષ', Digit9: '(', Digit0: ')',
        Minus: 'ઋ', Equal: 'ત્ર',
        KeyQ: 'ફ', KeyW: 'ૅ', KeyE: 'મ્', KeyR: 'ત્', KeyT: 'જ્', KeyY: 'લ્', KeyU: 'ન્', KeyI: 'પ્', KeyO: 'વ્', KeyP: 'ચ્',
        BracketLeft: 'ખ્', BracketRight: 'દ્વ', Backslash: 'દ્ય',
        KeyA: '.', KeyS: 'ૈ', KeyD: 'ક્', KeyF: 'થ', KeyG: 'ળ', KeyH: 'ભ', KeyJ: 'શ્ર',
        KeyK: 'જ્ઞ', KeyL: 'સ્', Semicolon: 'રૂ', Quote: 'ષ્',
        KeyZ: 'ર્', KeyX: 'ગ્', KeyC: 'બ્', KeyV: 'ટ', KeyB: 'ઠ',
        KeyN: 'છ', KeyM: 'ડ', Comma: 'ઢ', Period: 'ઝ', Slash: 'ઘ', Space: ' '
    }
};

// Malayalam ML-TT / Remington style (includes Chillu support!)
const MALAYALAM_REMINGTON_MAP = {
    normal: {
        Digit1: '1', Digit2: '2', Digit3: '3', Digit4: '4', Digit5: '5',
        Digit6: '6', Digit7: '7', Digit8: '8', Digit9: '9', Digit0: '0',
        Minus: '-', Equal: '=',
        KeyQ: 'ട', KeyW: 'ഡ', KeyE: 'െ', KeyR: 'ര', KeyT: 'ത', KeyY: 'യ', KeyU: 'ു', KeyI: 'ി', KeyO: 'ൊ', KeyP: 'പ',
        BracketLeft: 'ങ', BracketRight: 'ഞ', Backslash: '്',
        KeyA: 'ാ', KeyS: 'സ', KeyD: 'ദ', KeyF: '്', KeyG: 'ഗ', KeyH: 'ഹ', KeyJ: 'ജ',
        KeyK: 'ക', KeyL: 'ല', Semicolon: 'ച', Quote: 'ട',
        KeyZ: 'ഴ', KeyX: 'ഷ', KeyC: 'ച', KeyV: 'വ', KeyB: 'ബ',
        KeyN: 'ന', KeyM: 'മ', Comma: ',', Period: '.', Slash: 'യ', Space: ' '
    },
    shift: {
        Digit1: 'ൺ', Digit2: 'ൻ', Digit3: 'ർ', Digit4: 'ൽ', Digit5: 'ൾ',
        Digit6: 'ഈ', Digit7: 'ഊ', Digit8: 'ഐ', Digit9: 'ഓ', Digit0: 'ഔ',
        Minus: 'അ', Equal: '+',
        KeyQ: 'ഠ', KeyW: 'ഢ', KeyE: 'േ', KeyR: 'ൃ', KeyT: 'ഥ', KeyY: 'ൈ', KeyU: 'ൂ', KeyI: 'ീ', KeyO: 'ോ', KeyP: 'ഫ',
        BracketLeft: 'ഋ', BracketRight: 'റ', Backslash: 'ൿ',
        KeyA: 'ആ', KeyS: 'ശ', KeyD: 'ധ', KeyF: 'ഇ', KeyG: 'ഘ', KeyH: 'ഃ', KeyJ: 'ഝ',
        KeyK: 'ഖ', KeyL: 'ള', Semicolon: 'ഛ', Quote: 'ഠ',
        KeyZ: 'എ', KeyX: 'ക്ഷ', KeyC: 'ഛ', KeyV: 'ൌ', KeyB: 'ഭ',
        KeyN: 'ണ', KeyM: 'ം', Comma: 'ഒ', Period: 'ഉ', Slash: '?', Backquote: 'ഏ', Space: ' '
    }
};

// Odia Akruti / Remington style
const ODIA_AKRUTI_MAP = {
    normal: {
        Backquote: 'ୃ',
        Digit1: '1', Digit2: '2', Digit3: '3', Digit4: '4', Digit5: '5',
        Digit6: '6', Digit7: '7', Digit8: '8', Digit9: '9', Digit0: '0',
        Minus: '-', Equal: '=',
        KeyQ: 'ୁ', KeyW: 'ୂ', KeyE: 'ମ', KeyR: 'ତ', KeyT: 'ଜ', KeyY: 'ଲ', KeyU: 'ନ', KeyI: 'ପ', KeyO: 'ବ', KeyP: 'ଚ',
        BracketLeft: 'ଖ', BracketRight: ',', Backslash: '୍',
        KeyA: 'ଂ', KeyS: 'େ', KeyD: 'କ', KeyF: 'ି', KeyG: 'ହ', KeyH: 'ୀ', KeyJ: 'ର',
        KeyK: 'ା', KeyL: 'ସ', Semicolon: 'ୟ', Quote: 'ଶ',
        KeyZ: '୍ର', KeyX: 'ଗ', KeyC: 'ବ', KeyV: 'ଅ', KeyB: 'ଇ',
        KeyN: 'ଦ', KeyM: 'ଉ', Comma: 'ଏ', Period: 'ଣ', Slash: 'ଧ', Space: ' '
    },
    shift: {
        Backquote: 'ଁ',
        Digit5: 'ଃ', Digit3: '୍', Digit4: '଼', Minus: 'ଋ', Equal: 'ତ୍ର',
        KeyQ: 'ଫ', KeyW: 'ୱ', KeyE: 'ମ୍', KeyR: 'ତ୍', KeyT: 'ଜ୍', KeyY: 'ଳ', KeyU: 'ନ୍', KeyI: 'ପ୍', KeyO: 'ୱ', KeyP: 'ଚ୍',
        BracketLeft: 'ଖ୍', BracketRight: 'ଡ଼', Backslash: 'ଢ଼',
        KeyA: '।', KeyS: 'ୈ', KeyD: 'କ୍', KeyF: 'ଥ', KeyG: 'ଳ', KeyH: 'ଭ', KeyJ: 'ଶ୍ର',
        KeyK: 'ଜ୍ଞ', KeyL: 'ସ୍', Semicolon: 'ଯ', Quote: 'ଷ',
        KeyZ: 'ର୍', KeyX: 'ଗ୍', KeyC: 'ବ୍', KeyV: 'ଟ', KeyB: 'ଠ',
        KeyN: 'ଛ', KeyM: 'ଡ', Comma: 'ଢ', Period: 'ଝ', Slash: 'ଘ', Space: ' '
    }
};

// ============================================================================
// 4. URDU — CRULP Phonetic (Official Standard) & Urdu InScript (CDAC/Govt)
// ============================================================================
const URDU_PHONETIC_MAP = {
    normal: {
        Backquote: '`',
        Digit1: '1', Digit2: '2', Digit3: '3', Digit4: '4', Digit5: '5',
        Digit6: '6', Digit7: '7', Digit8: '8', Digit9: '9', Digit0: '0',
        Minus: '-', Equal: '=',
        KeyQ: 'ق', KeyW: 'و', KeyE: 'ع', KeyR: 'ر', KeyT: 'ت', KeyY: 'ے', KeyU: 'ء', KeyI: 'ی', KeyO: 'ہ', KeyP: 'پ',
        BracketLeft: ']', BracketRight: '[', Backslash: '\\',
        KeyA: 'ا', KeyS: 'س', KeyD: 'د', KeyF: 'ف', KeyG: 'گ', KeyH: 'ھ', KeyJ: 'ج',
        KeyK: 'ک', KeyL: 'ل', Semicolon: '؛', Quote: "'",
        KeyZ: 'ز', KeyX: 'ش', KeyC: 'چ', KeyV: 'ط', KeyB: 'ب',
        KeyN: 'ن', KeyM: 'م', Comma: '،', Period: '۔', Slash: '/', Space: ' '
    },
    shift: {
        Backquote: '~',
        Digit1: '!', Digit2: '@', Digit3: '#', Digit4: '$', Digit5: '%',
        Digit6: '^', Digit7: '&', Digit8: '*', Digit9: '(', Digit0: ')',
        Minus: '_', Equal: '+',
        KeyQ: 'ق', KeyW: 'ؤ', KeyE: 'ئ', KeyR: 'ڑ', KeyT: 'ٹ', KeyY: 'ۓ', KeyU: 'ُ', KeyI: 'ِ', KeyO: 'ۃ', KeyP: 'َ',
        BracketLeft: '}', BracketRight: '{', Backslash: '|',
        KeyA: 'آ', KeyS: 'ص', KeyD: 'ڈ', KeyF: 'ۂ', KeyG: 'غ', KeyH: 'ح', KeyJ: 'ض',
        KeyK: 'خ', KeyL: 'ٰ', Semicolon: ':', Quote: '"',
        KeyZ: 'ذ', KeyX: 'ژ', KeyC: 'ث', KeyV: 'ظ', KeyB: 'ّ',
        KeyN: 'ں', KeyM: '٘', Comma: 'ٍ', Period: 'ْ', Slash: '؟', Space: ' '
    }
};

const URDU_INSCRIPT_MAP = {
    normal: {
        Digit1: '1', Digit2: '2', Digit3: '3', Digit4: '4', Digit5: '5',
        Digit6: '6', Digit7: '7', Digit8: '8', Digit9: '9', Digit0: '0',
        Minus: '-', Equal: '=',
        KeyQ: 'ُ', KeyW: 'َ', KeyE: 'ا', KeyR: 'ی', KeyT: 'و', KeyY: 'ب', KeyU: 'ہ', KeyI: 'گ', KeyO: 'د', KeyP: 'ج',
        BracketLeft: 'ڈ', BracketRight: 'ھ', Backslash: 'ء',
        KeyA: 'و', KeyS: 'ے', KeyD: 'ْ', KeyF: 'ِ', KeyG: 'ُ', KeyH: 'پ', KeyJ: 'ر',
        KeyK: 'ک', KeyL: 'ت', Semicolon: 'چ', Quote: 'ٹ',
        KeyZ: 'ذ', KeyX: 'ں', KeyC: 'م', KeyV: 'ن', KeyB: 'و',
        KeyN: 'ل', KeyM: 'س', Comma: '،', Period: '۔', Slash: 'ی', Space: ' '
    },
    shift: {
        Digit1: '!', Digit2: '@', Digit3: '#', Digit4: '$', Digit5: '%',
        Digit6: '^', Digit7: '&', Digit8: '*', Digit9: '(', Digit0: ')',
        Minus: '_', Equal: '+', Backslash: '|',
        KeyQ: 'ؤ', KeyW: 'ئ', KeyE: 'آ', KeyR: 'ے', KeyT: 'ؤ', KeyY: 'بھ', KeyU: 'ح', KeyI: 'غ', KeyO: 'ذ', KeyP: 'ژ',
        BracketLeft: 'ڑ', BracketRight: 'ۃ',
        KeyA: 'آ', KeyS: 'ع', KeyD: 'ا', KeyF: 'ئ', KeyG: 'ء', KeyH: 'ف', KeyJ: 'ڑ',
        KeyK: 'خ', KeyL: 'ث', Semicolon: 'ص', Quote: 'ط',
        KeyZ: 'ز', KeyX: 'ض', KeyC: 'ظ', KeyV: 'ں', KeyB: 'ق',
        KeyN: 'ٰ', KeyM: 'ش', Comma: '؛', Period: '؟', Slash: 'ق', Space: ' '
    }
};

// ============================================================================
// MASTER KEYBOARD REGISTRY (ALL 12 INDIAN LANGUAGES)
// ============================================================================
const LANGUAGE_KEYBOARDS = {
    hindi: {
        'inscript': HINDI_INSCRIPT_MAP,
        'remington-gail': HINDI_REMINGTON_MAP,
        'krutidev': HINDI_KRUTIDEV_MAP
    },
    marathi: {
        'inscript': MARATHI_INSCRIPT_MAP,
        'remington-gail': HINDI_REMINGTON_MAP
    },
    bengali: {
        'inscript': BENGALI_INSCRIPT_MAP,
        'bijoy': BENGALI_BIJOY_MAP
    },
    assamese: {
        'inscript': ASSAMESE_INSCRIPT_MAP,
        'ramdhenu': ASSAMESE_RAMDHENU_MAP
    },
    punjabi: {
        'inscript': PUNJABI_INSCRIPT_MAP,
        'asees': PUNJABI_ASEES_MAP
    },
    gujarati: {
        'inscript': GUJARATI_INSCRIPT_MAP,
        'remington-gu': GUJARATI_REMINGTON_MAP
    },
    odia: {
        'inscript': ODIA_INSCRIPT_MAP,
        'akruti': ODIA_AKRUTI_MAP
    },
    tamil: {
        'tamil-99': TAMIL_99_MAP,
        'inscript': TAMIL_INSCRIPT_MAP
    },
    telugu: {
        'inscript': TELUGU_INSCRIPT_MAP,
        'remington-te': TELUGU_REMINGTON_MAP
    },
    kannada: {
        'inscript': KANNADA_INSCRIPT_MAP,
        'nudi': KANNADA_NUDI_MAP
    },
    malayalam: {
        'inscript': MALAYALAM_INSCRIPT_MAP,
        'remington-ml': MALAYALAM_REMINGTON_MAP
    },
    urdu: {
        'urdu-phonetic': URDU_PHONETIC_MAP,
        'urdu-inscript': URDU_INSCRIPT_MAP
    }
};

function isHardwareIndicLayout(lang, layoutId) {
    const lKey = lang ? String(lang).toLowerCase() : '';
    const layKey = layoutId ? String(layoutId).toLowerCase() : '';
    if (!lKey || !layKey || layKey === 'phonetic' || layKey === 'direct') return false;
    return Boolean(LANGUAGE_KEYBOARDS[lKey] && LANGUAGE_KEYBOARDS[lKey][layKey]);
}

const SCRIPT_FONT_QUERIES = {
    hindi: 'Noto+Sans+Devanagari:wght@400;600;700',
    marathi: 'Noto+Sans+Devanagari:wght@400;600;700',
    bengali: 'Noto+Sans+Bengali:wght@400;600;700',
    assamese: 'Noto+Sans+Bengali:wght@400;600;700',
    tamil: 'Noto+Sans+Tamil:wght@400;600;700',
    telugu: 'Noto+Sans+Telugu:wght@400;600;700',
    gujarati: 'Noto+Sans+Gujarati:wght@400;600;700',
    kannada: 'Noto+Sans+Kannada:wght@400;600;700',
    malayalam: 'Noto+Sans+Malayalam:wght@400;600;700',
    odia: 'Noto+Sans+Oriya:wght@400;600;700',
    punjabi: 'Noto+Sans+Gurmukhi:wght@400;600;700',
    urdu: 'Noto+Nastaliq+Urdu:wght@400;600;700&family=Noto+Sans+Arabic:wght@400;600',
    arabic: 'Noto+Sans+Arabic:wght@400;600;700',
    japanese: 'Noto+Sans+JP:wght@400;600;700'
};

function injectIndianFonts(lang) {
    if (typeof document === 'undefined' || !lang) return;
    const key = String(lang).toLowerCase();
    const query = SCRIPT_FONT_QUERIES[key];
    if (!query) return;
    const linkId = 'td-font-' + key;
    if (document.getElementById(linkId)) return;
    const link = document.createElement('link');
    link.id = linkId;
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=' + query + '&display=swap';
    document.head.appendChild(link);
}

function applyTypingFont(fontFamily, lang) {
    if (typeof document === 'undefined') return;
    const lKey = lang ? String(lang).toLowerCase() : '';
    if (lKey) injectIndianFonts(lKey);
    const activeLay = (typeof window !== 'undefined' && typeof window.tdGetActiveLayoutSafe === 'function')
        ? window.tdGetActiveLayoutSafe(lKey)
        : (typeof localStorage !== 'undefined' && lKey ? (localStorage.getItem('typingDostLayout_' + lKey) || 'phonetic') : 'phonetic');
    const isNative = isHardwareIndicLayout(lKey, activeLay);
    let safeFamily = fontFamily || `'Space Grotesk', ${INDIC_FONT_FALLBACK}, sans-serif`;
    if (isNative && SCRIPT_NATIVE_FONT_STACK[lKey]) {
        safeFamily = SCRIPT_NATIVE_FONT_STACK[lKey];
    } else if (!safeFamily.includes('Noto Sans Devanagari')) {
        safeFamily = `${safeFamily}, ${INDIC_FONT_FALLBACK}`;
    }
    if (lKey) {
        document.documentElement.setAttribute('data-lang', lKey);
        document.documentElement.setAttribute('data-layout', activeLay || 'phonetic');
    }
    const typingArea = document.getElementById('text-display');
    const typingInput = document.getElementById('typing-input');
    if (typingArea) typingArea.style.fontFamily = safeFamily;
    if (typingInput) typingInput.style.fontFamily = safeFamily;
    const wordsWrapper = document.getElementById('words');
    if (wordsWrapper) wordsWrapper.style.fontFamily = safeFamily;
}

function getActiveFontForLanguage(lang) {
    const fonts = LANG_FONTS[lang] || STANDARD_FONTS;
    const savedId = (typeof localStorage !== 'undefined') ? localStorage.getItem('typingDostFont_' + lang) : null;
    return (savedId && fonts.find(f => f.id === savedId)) || fonts[0];
}

function getLanguageKeymap(lang, layoutId, isShift = false) {
    const lKey = lang ? String(lang).toLowerCase() : '';
    const layKey = layoutId ? String(layoutId).toLowerCase() : '';
    const langMaps = LANGUAGE_KEYBOARDS[lKey];
    if (!langMaps || !langMaps[layKey]) return null;
    return isShift ? langMaps[layKey].shift : langMaps[layKey].normal;
}

function updateOnScreenKeyboardLayout(layoutId, lang, isShift = false) {
    if (typeof document === 'undefined') return;
    const keyElements = document.querySelectorAll('#live-keyboard-guide .key[data-keycode], .learning-visualizer .key[data-keycode]');
    const lKey = lang ? String(lang).toLowerCase() : '';
    const nativeFont = SCRIPT_NATIVE_FONT_STACK[lKey] || INDIC_FONT_FALLBACK;

    const normalQWERTY = {
        Backquote: '`', Digit1: '1', Digit2: '2', Digit3: '3', Digit4: '4', Digit5: '5', Digit6: '6', Digit7: '7', Digit8: '8', Digit9: '9', Digit0: '0', Minus: '-', Equal: '=', Backspace: '⌫',
        Tab: 'Tab', KeyQ: 'Q', KeyW: 'W', KeyE: 'E', KeyR: 'R', KeyT: 'T', KeyY: 'Y', KeyU: 'U', KeyI: 'I', KeyO: 'O', KeyP: 'P', BracketLeft: '[', BracketRight: ']', Backslash: '\\',
        CapsLock: 'Caps', KeyA: 'A', KeyS: 'S', KeyD: 'D', KeyF: 'F', KeyG: 'G', KeyH: 'H', KeyJ: 'J', KeyK: 'K', KeyL: 'L', Semicolon: ';', Quote: "'", Enter: 'Enter',
        ShiftLeft: 'Shift', KeyZ: 'Z', KeyX: 'X', KeyC: 'C', KeyV: 'V', KeyB: 'B', KeyN: 'N', KeyM: 'M', Comma: ',', Period: '.', Slash: '/', ShiftRight: 'Shift',
        Space: 'Space'
    };

    const shiftQWERTY = {
        Backquote: '~', Digit1: '!', Digit2: '@', Digit3: '#', Digit4: '$', Digit5: '%', Digit6: '^', Digit7: '&', Digit8: '*', Digit9: '(', Digit0: ')', Minus: '_', Equal: '+', Backspace: '⌫',
        Tab: 'Tab', KeyQ: 'Q', KeyW: 'W', KeyE: 'E', KeyR: 'R', KeyT: 'T', KeyY: 'Y', KeyU: 'U', KeyI: 'I', KeyO: 'O', KeyP: 'P', BracketLeft: '{', BracketRight: '}', Backslash: '|',
        CapsLock: 'Caps', KeyA: 'A', KeyS: 'S', KeyD: 'D', KeyF: 'F', KeyG: 'G', KeyH: 'H', KeyJ: 'J', KeyK: 'K', KeyL: 'L', Semicolon: ':', Quote: '"', Enter: 'Enter',
        ShiftLeft: 'Shift', KeyZ: 'Z', KeyX: 'X', KeyC: 'C', KeyV: 'V', KeyB: 'B', KeyN: 'N', KeyM: 'M', Comma: '<', Period: '>', Slash: '?', ShiftRight: 'Shift',
        Space: 'Space'
    };

    const customMap = getLanguageKeymap(lKey, layoutId, isShift);
    const labels = isShift ? shiftQWERTY : normalQWERTY;

    if (keyElements && keyElements.length > 0) {
        keyElements.forEach(keyEl => {
            const code = keyEl.getAttribute('data-keycode');
            if (!code) return;
            const mappedChar = customMap && customMap[code] && code !== 'Space' ? customMap[code] : null;
            if (mappedChar) {
                keyEl.textContent = mappedChar;
                keyEl.classList.add('mapped-key');
                keyEl.style.fontFamily = `${nativeFont}, ${INDIC_FONT_FALLBACK}, sans-serif`;
                keyEl.style.fontSize = mappedChar.length > 1 ? '0.82rem' : '0.96rem';
            } else {
                const qLabel = labels[code];
                if (qLabel) keyEl.textContent = qLabel;
                keyEl.classList.remove('mapped-key');
                keyEl.style.fontFamily = "var(--font-mono, monospace)";
                keyEl.style.fontSize = '';
            }
            keyEl.style.color = isShift ? '#ffaa00' : '';
        });
    }
    syncMobileVirtualKeyboard(layoutId, lKey, isShift);
}

function syncMobileVirtualKeyboard(layoutId, lang, isShift = false) {
    if (typeof document === 'undefined') return;
    const vKeys = document.querySelectorAll('#mobile-virtual-keyboard .v-key[data-key]');
    if (!vKeys || vKeys.length === 0) return;
    const lKey = lang ? String(lang).toLowerCase() : '';
    const customMap = getLanguageKeymap(lKey, layoutId, isShift);
    const nativeFont = SCRIPT_NATIVE_FONT_STACK[lKey] || INDIC_FONT_FALLBACK;
    vKeys.forEach(vk => {
        const key = vk.getAttribute('data-key');
        if (key && key.length === 1 && /[a-zA-Z]/.test(key)) {
            const eCode = 'Key' + key.toUpperCase();
            if (customMap && customMap[eCode]) {
                vk.textContent = customMap[eCode];
                vk.style.fontFamily = `${nativeFont}, sans-serif`;
            } else {
                vk.textContent = isShift ? key.toUpperCase() : key.toLowerCase();
                vk.style.fontFamily = "var(--font-mono, monospace)";
            }
        }
    });
}

function ensureLayoutControlGroup() {
    if (typeof document === 'undefined') return null;
    let group = document.getElementById('layout-control-group');
    if (group) return group;
    const container = document.querySelector('.textbox-controls-container');
    if (!container) return null;

    group = document.createElement('div');
    group.className = 'lang-control-group';
    group.id = 'layout-control-group';
    group.innerHTML = `
        <button class="theme-trigger textbox-style-btn" id="layout-trigger" title="Select Typing Font" aria-haspopup="listbox" aria-expanded="false">
            <span id="current-layout-icon">🔤</span>
            <span id="current-layout-name">Font</span>
            <span class="dropdown-arrow">▼</span>
        </button>
        <div class="theme-menu hidden" id="layout-menu" role="listbox" aria-label="Font Selector"></div>
    `;
    const styleContainer = container.querySelector('.textbox-style-container');
    if (styleContainer) {
        container.insertBefore(group, styleContainer);
    } else {
        container.appendChild(group);
    }
    return group;
}

function initFontSelector(lang, layoutOverride) {
    if (typeof document === 'undefined') return;
    const pageCfg = (typeof window !== 'undefined' && window.TYPINGDOST_PAGE_CONFIG) ? window.TYPINGDOST_PAGE_CONFIG : null;
    const currentLang = (lang || (pageCfg && pageCfg.lang) || (typeof localStorage !== 'undefined' ? localStorage.getItem('typingDostLang') : 'english') || 'english').toLowerCase();
    const manualLayout = (typeof window !== 'undefined' && window.__tdManualLayoutLangs) ? window.__tdManualLayoutLangs[currentLang] : null;
    const activeLayout = layoutOverride || manualLayout || (pageCfg && pageCfg.lang && String(pageCfg.lang).toLowerCase() === currentLang && pageCfg.layout) || (typeof localStorage !== 'undefined' ? localStorage.getItem('typingDostLayout_' + currentLang) : null) || 'phonetic';

    const layoutControl = ensureLayoutControlGroup();
    const layoutMenu    = document.getElementById('layout-menu');
    const layoutTrigger = document.getElementById('layout-trigger');
    const layoutIcon    = document.getElementById('current-layout-icon');
    const layoutName    = document.getElementById('current-layout-name');

    const fonts = LANG_FONTS[currentLang] || STANDARD_FONTS;
    const fontStorageKey = 'typingDostFont_' + currentLang;
    const savedFontId = (typeof localStorage !== 'undefined') ? localStorage.getItem(fontStorageKey) : null;
    let activeFont = fonts.find(f => f.id === savedFontId) || fonts[0];

    applyTypingFont(activeFont.family, currentLang);
    updateOnScreenKeyboardLayout(activeLayout, currentLang, false);

    if (!layoutControl || !layoutMenu || !layoutTrigger) return;

    layoutControl.style.display = 'inline-flex';
    layoutControl.style.alignItems = 'center';
    layoutMenu.innerHTML = '';

    const fontHeader = document.createElement('div');
    fontHeader.className = 'dropdown-section-header';
    fontHeader.innerHTML = '🔤 Select Typography Font';
    layoutMenu.appendChild(fontHeader);

    fonts.forEach(font => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'theme-item layout-item font-option-item';
        btn.setAttribute('data-font-id', font.id);
        btn.setAttribute('data-font-family', font.family);
        btn.style.fontFamily = font.family;
        btn.innerHTML = `<span class="theme-item-icon">${font.icon}</span> <span class="item-label-text">${font.name}</span>${font.badge ? ' <small class="layout-badge badge-primary">'+font.badge+'</small>' : ''}`;

        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            layoutMenu.querySelectorAll('.font-option-item').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            if (typeof localStorage !== 'undefined') {
                localStorage.setItem(fontStorageKey, font.id);
            }
            applyTypingFont(font.family, currentLang);
            if (layoutName) layoutName.textContent = font.name.split(' ')[0];
            if (layoutIcon) layoutIcon.textContent = font.icon;
            layoutMenu.classList.add('hidden');
            layoutTrigger.classList.remove('open');
            layoutTrigger.setAttribute('aria-expanded', 'false');
            if (typeof window.tdSyncMobileMenuBackdrop === 'function') window.tdSyncMobileMenuBackdrop();
        });
        layoutMenu.appendChild(btn);
    });

    const activeFontBtn = layoutMenu.querySelector(`.font-option-item[data-font-id="${activeFont.id}"]`);
    if (activeFontBtn) activeFontBtn.classList.add('active');

    if (layoutName) layoutName.textContent = activeFont.name.split(' ')[0];
    if (layoutIcon) layoutIcon.textContent = activeFont.icon;

    layoutTrigger.onclick = function(e) {
        e.preventDefault();
        e.stopPropagation();
        const isHidden = layoutMenu.classList.contains('hidden');
        if (typeof window.tdCloseAllDropdowns === 'function') {
            window.tdCloseAllDropdowns(isHidden ? layoutMenu : null);
        } else {
            document.querySelectorAll('.theme-menu, .practice-menu').forEach(m => {
                if (m !== layoutMenu) m.classList.add('hidden');
            });
        }
        if (isHidden) {
            layoutMenu.classList.remove('hidden');
            layoutTrigger.classList.add('open');
            layoutTrigger.setAttribute('aria-expanded', 'true');
        } else {
            layoutMenu.classList.add('hidden');
            layoutTrigger.classList.remove('open');
            layoutTrigger.setAttribute('aria-expanded', 'false');
        }
        if (typeof window.tdSyncMobileMenuBackdrop === 'function') window.tdSyncMobileMenuBackdrop();
    };

    if (!window.__tdLayoutMenuOutsideBound) {
        window.__tdLayoutMenuOutsideBound = true;
        document.addEventListener('click', (e) => {
            const lc = document.getElementById('layout-control-group');
            const lm = document.getElementById('layout-menu');
            const lt = document.getElementById('layout-trigger');
            if (lc && lm && !lc.contains(e.target)) {
                const wasOpen = !lm.classList.contains('hidden');
                lm.classList.add('hidden');
                if (lt) {
                    lt.classList.remove('open');
                    lt.setAttribute('aria-expanded', 'false');
                }
                if (wasOpen) {
                    window.__tdJustClosedDropdownAt = Date.now();
                    if (typeof window.tdSyncMobileMenuBackdrop === 'function') window.tdSyncMobileMenuBackdrop();
                }
            }
        });
    }
}

if (typeof window !== 'undefined') {
    window.initFontSelector = initFontSelector;
    window.applyTypingFont = applyTypingFont;
    window.updateOnScreenKeyboardLayout = updateOnScreenKeyboardLayout;
    window.syncMobileVirtualKeyboard = syncMobileVirtualKeyboard;
    window.getLanguageKeymap = getLanguageKeymap;
    window.injectIndianFonts = injectIndianFonts;
    window.isHardwareIndicLayout = isHardwareIndicLayout;
    window.LANGUAGE_KEYBOARDS = LANGUAGE_KEYBOARDS;
    window.LANG_FONTS = LANG_FONTS;
    window.LAYOUT_META = LAYOUT_META;
    window.SCRIPT_NATIVE_FONT_STACK = SCRIPT_NATIVE_FONT_STACK;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { LANGUAGE_KEYBOARDS, getLanguageKeymap, isHardwareIndicLayout, LAYOUT_META };
}

if (typeof document !== 'undefined') {
    const runInit = () => {
        const pageCfg = window.TYPINGDOST_PAGE_CONFIG || null;
        const active = (pageCfg && pageCfg.lang) || (typeof localStorage !== 'undefined' ? localStorage.getItem('typingDostLang') : 'english') || 'english';
        initFontSelector(active);
    };
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', runInit);
    } else {
        runInit();
    }
}
