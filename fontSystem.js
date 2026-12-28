/**
 * TypingDost Pure Phonetic Multi-Language Font & Keyboard Manager (fontSystem.js)
 * Universal Phonetic English QWERTY Engine for all 14 languages.
 * Clean Latin Typography (Space Grotesk, Roboto Mono, Outfit, Inter, Fira Code).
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
const INDIC_FONT_FALLBACK = "'Noto Sans Devanagari', 'Noto Sans Telugu', 'Noto Sans Bengali', 'Noto Sans Tamil', 'Noto Sans Gujarati', 'Noto Sans Kannada', 'Noto Sans Malayalam', 'Noto Sans Oriya', 'Noto Sans Gurmukhi', 'Noto Sans Arabic', 'Noto Nastaliq Urdu'";

const STANDARD_FONTS = [
    { id: 'f-space', name: 'Space Grotesk', family: `'Space Grotesk', ${INDIC_FONT_FALLBACK}, sans-serif`, icon: '🚀', badge: 'Default' },
    { id: 'f-roboto', name: 'Roboto Mono', family: `'Roboto Mono', ${INDIC_FONT_FALLBACK}, monospace`, icon: '🔤', badge: 'Mono' },
    { id: 'f-outfit', name: 'Outfit', family: `'Outfit', ${INDIC_FONT_FALLBACK}, sans-serif`, icon: '✨', badge: 'Modern' },
    { id: 'f-inter', name: 'Inter', family: `'Inter', ${INDIC_FONT_FALLBACK}, sans-serif`, icon: '💡', badge: 'Clean' },
    { id: 'f-fira', name: 'Fira Code', family: `'Fira Code', ${INDIC_FONT_FALLBACK}, monospace`, icon: '💻', badge: 'Code' }
];

const DEVANAGARI_FONTS = [
    { id: 'f-noto-hi', name: 'Noto Sans Devanagari', family: `'Noto Sans Devanagari', ${INDIC_FONT_FALLBACK}, sans-serif`, icon: '✨', badge: 'Clean' },
    { id: 'f-mukta-hi', name: 'Mukta Devanagari', family: `'Mukta', 'Noto Sans Devanagari', sans-serif`, icon: '📝', badge: 'Fast' },
    { id: 'f-space', name: 'Space Grotesk', family: `'Space Grotesk', ${INDIC_FONT_FALLBACK}, sans-serif`, icon: '🚀', badge: 'UI' }
];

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
    'phonetic': { icon: '🔤', name: 'Phonetic (English QWERTY)', badge: 'Phonetic' },
    'inscript': { icon: '🏛️', name: 'Mangal InScript (Govt)', badge: 'InScript' },
    'remington-gail': { icon: '⌨️', name: 'Mangal Remington GAIL', badge: 'Remington' },
    'krutidev': { icon: '📜', name: 'Kruti Dev 010 Layout', badge: 'Kruti Dev' }
};

const HINDI_INSCRIPT_MAP = {
    normal: {
        KeyQ: 'ौ', KeyW: 'ै', KeyE: 'ा', KeyR: 'ी', KeyT: 'ू', KeyY: 'ब', KeyU: 'ह', KeyI: 'ग', KeyO: 'द', KeyP: 'ज',
        BracketLeft: 'ड', BracketRight: '़', KeyA: 'ो', KeyS: 'े', KeyD: '्', KeyF: 'ि', KeyG: 'ु', KeyH: 'प', KeyJ: 'र',
        KeyK: 'क', KeyL: 'त', Semicolon: 'च', Quote: 'ट', KeyZ: 'ॉ', KeyX: 'ं', KeyC: 'म', KeyV: 'न', KeyB: 'व',
        KeyN: 'ल', KeyM: 'स', Comma: ',', Period: '.', Slash: 'य', Space: ' '
    },
    shift: {
        KeyQ: 'औ', KeyW: 'ऐ', KeyE: 'आ', KeyR: 'ई', KeyT: 'ऊ', KeyY: 'भ', KeyU: 'ङ', KeyI: 'घ', KeyO: 'ध', KeyP: 'झ',
        BracketLeft: 'ढ', BracketRight: 'ञ', KeyA: 'ओ', KeyS: 'ए', KeyD: 'अ', KeyF: 'इ', KeyG: 'उ', KeyH: 'फ', KeyJ: 'ऱ',
        KeyK: 'ख', KeyL: 'थ', Semicolon: 'छ', Quote: 'ठ', KeyZ: 'ऑ', KeyX: 'ँ', KeyC: 'ण', KeyV: 'ऩ', KeyB: 'ऴ',
        KeyN: 'ळ', KeyM: 'श', Comma: 'ष', Period: '।', Slash: 'य़', Space: ' '
    }
};

const HINDI_REMINGTON_MAP = {
    normal: {
        KeyQ: 'ु', KeyW: 'ू', KeyE: 'म', KeyR: 'त', KeyT: 'ज', KeyY: 'ल', KeyU: 'न', KeyI: 'प', KeyO: 'व', KeyP: 'च',
        BracketLeft: 'ख', BracketRight: ',', KeyA: 'ं', KeyS: 'े', KeyD: 'क', KeyF: 'ि', KeyG: 'ह', KeyH: 'ी', KeyJ: 'र',
        KeyK: 'ा', KeyL: 'स', Semicolon: 'य', Quote: 'श', KeyZ: '्र', KeyX: 'ग', KeyC: 'ब', KeyV: 'अ', KeyB: 'इ',
        KeyN: 'द', KeyM: 'उ', Comma: 'ए', Period: 'ण', Slash: 'ध', Space: ' '
    },
    shift: {
        KeyQ: 'फ', KeyW: 'ॅ', KeyE: 'म्', KeyR: 'त्', KeyT: 'ज्', KeyY: 'ल्', KeyU: 'न्', KeyI: 'प्', KeyO: 'व्', KeyP: 'च्',
        BracketLeft: 'ख्', BracketRight: 'द्व', KeyA: '।', KeyS: 'ै', KeyD: 'क्', KeyF: 'थ', KeyG: 'ळ', KeyH: 'भ', KeyJ: 'श्र',
        KeyK: 'ज्ञ', KeyL: 'स्', Semicolon: 'रू', Quote: 'ष्', KeyZ: 'र्', KeyX: 'ग्', KeyC: 'ब्', KeyV: 'ट', KeyB: 'ठ',
        KeyN: 'छ', KeyM: 'ड', Comma: 'ढ', Period: 'झ', Slash: 'घ', Space: ' '
    }
};

const LANGUAGE_KEYBOARDS = {
    hindi: {
        'inscript': HINDI_INSCRIPT_MAP,
        'remington-gail': HINDI_REMINGTON_MAP,
        'krutidev': HINDI_REMINGTON_MAP
    }
};

function isHardwareIndicLayout(lang, layoutId) {
    return String(lang).toLowerCase() === 'hindi' && ['inscript', 'remington-gail', 'krutidev'].includes(String(layoutId).toLowerCase());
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
    if (lang) injectIndianFonts(lang);
    let safeFamily = fontFamily || `'Space Grotesk', ${INDIC_FONT_FALLBACK}, sans-serif`;
    if (!safeFamily.includes('Noto Sans Devanagari')) {
        safeFamily = `${safeFamily}, ${INDIC_FONT_FALLBACK}`;
    }
    if (lang) {
        document.documentElement.setAttribute('data-lang', String(lang).toLowerCase());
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

    const customMap = getLanguageKeymap(lang, layoutId, isShift);
    const labels = isShift ? shiftQWERTY : normalQWERTY;

    if (keyElements && keyElements.length > 0) {
        keyElements.forEach(keyEl => {
            const code = keyEl.getAttribute('data-keycode');
            if (!code) return;
            const mappedChar = customMap && customMap[code] && code !== 'Space' ? customMap[code] : null;
            if (mappedChar) {
                keyEl.textContent = mappedChar;
                keyEl.classList.add('mapped-key');
                keyEl.style.fontFamily = `${INDIC_FONT_FALLBACK}, sans-serif`;
                keyEl.style.fontSize = mappedChar.length > 1 ? '0.82rem' : '0.95rem';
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
    syncMobileVirtualKeyboard(layoutId, lang, isShift);
}

function syncMobileVirtualKeyboard(layoutId, lang, isShift = false) {
    if (typeof document === 'undefined') return;
    const vKeys = document.querySelectorAll('#mobile-virtual-keyboard .v-key[data-key]');
    if (!vKeys || vKeys.length === 0) return;
    vKeys.forEach(vk => {
        const key = vk.getAttribute('data-key');
        if (key && key.length === 1 && /[a-zA-Z]/.test(key)) {
            vk.textContent = isShift ? key.toUpperCase() : key.toLowerCase();
            vk.style.fontFamily = "var(--font-mono, monospace)";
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
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { LANGUAGE_KEYBOARDS, getLanguageKeymap, isHardwareIndicLayout };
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
