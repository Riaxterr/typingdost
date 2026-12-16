/**
 * TypingDost Blog, Tool & Info Portal Dynamic Theme Synchronizer
 * Auto-synced with all 92 themes from style.css & script.js via typingDostTheme
 */
(function () {
    const BLOG_THEMES = [
    {
        "id": "metablue",
        "name": "Meta Blue",
        "icon": "🔵"
    },
    {
        "id": "metahorizon",
        "name": "Meta Horizon",
        "icon": "♾️"
    },
    {
        "id": "metathreads",
        "name": "Meta Threads",
        "icon": "🧵"
    },
    {
        "id": "naturezen",
        "name": "Nature Zen",
        "icon": "🌿"
    },
    {
        "id": "darkteak",
        "name": "Dark Teak Wood",
        "icon": "🪵"
    },
    {
        "id": "alpineforest",
        "name": "Alpine Forest",
        "icon": "🌲"
    },
    {
        "id": "saharadune",
        "name": "Sahara Dunes",
        "icon": "🏜️"
    },
    {
        "id": "autumnmaple",
        "name": "Autumn Maple",
        "icon": "🍂"
    },
    {
        "id": "bamboorain",
        "name": "Bamboo Forest",
        "icon": "🎋"
    },
    {
        "id": "cedarcabin",
        "name": "Cedar Cabin",
        "icon": "🏡"
    },
    {
        "id": "mojavedesert",
        "name": "Mojave Desert",
        "icon": "🌵"
    },
    {
        "id": "himalayanmist",
        "name": "Himalayan Mist",
        "icon": "⛰️"
    },
    {
        "id": "goldenmeadow",
        "name": "Golden Meadow",
        "icon": "🌾"
    },
    {
        "id": "grayminimal",
        "name": "Gray Minimal",
        "icon": "💿"
    },
    {
        "id": "cyberpunk",
        "name": "Cyberpunk",
        "icon": "🌌"
    },
    {
        "id": "matrix",
        "name": "Matrix",
        "icon": "🟩"
    },
    {
        "id": "synthwave",
        "name": "Synthwave",
        "icon": "🌇"
    },
    {
        "id": "dracula",
        "name": "Dracula",
        "icon": "🧛"
    },
    {
        "id": "tokyonight",
        "name": "Tokyo Night",
        "icon": "🗼"
    },
    {
        "id": "rosepine",
        "name": "Rose Pine",
        "icon": "🌹"
    },
    {
        "id": "nord",
        "name": "Nord Frost",
        "icon": "❄️"
    },
    {
        "id": "gruvbox",
        "name": "Gruvbox Retro",
        "icon": "🪵"
    },
    {
        "id": "monokai",
        "name": "Monokai Neo",
        "icon": "🌺"
    },
    {
        "id": "onedark",
        "name": "One Dark Pro",
        "icon": "🕶️"
    },
    {
        "id": "forest",
        "name": "Forest Moss",
        "icon": "🌲"
    },
    {
        "id": "solarizedlight",
        "name": "Solarized Light",
        "icon": "☀️"
    },
    {
        "id": "cyberlime",
        "name": "Cyber Lime",
        "icon": "🍋"
    },
    {
        "id": "aurapurple",
        "name": "Aura Purple",
        "icon": "🔮"
    },
    {
        "id": "retrowave",
        "name": "Retro Wave",
        "icon": "📼"
    },
    {
        "id": "cyberdust",
        "name": "Cyber Dust",
        "icon": "🌪️"
    },
    {
        "id": "sunsetneon",
        "name": "Sunset Neon",
        "icon": "🌅"
    },
    {
        "id": "lavender",
        "name": "Lavender Cozy",
        "icon": "🪻"
    },
    {
        "id": "sakura",
        "name": "Sakura Pastel",
        "icon": "🌸"
    },
    {
        "id": "oceanic",
        "name": "Oceanic Deep",
        "icon": "🌊"
    },
    {
        "id": "laserlemon",
        "name": "Laser Lemon",
        "icon": "🍋‍🟩"
    },
    {
        "id": "vintage",
        "name": "Vintage Typewriter",
        "icon": "📜"
    },
    {
        "id": "cyberpunk2077",
        "name": "Cyberpunk 2077",
        "icon": "💛"
    },
    {
        "id": "hackergreen",
        "name": "Hacker Green",
        "icon": "💻"
    },
    {
        "id": "velvet",
        "name": "Royal Velvet",
        "icon": "👑"
    },
    {
        "id": "frozen",
        "name": "Frozen Ice",
        "icon": "🧊"
    },
    {
        "id": "crimsonneon",
        "name": "Crimson Neon",
        "icon": "🩸"
    },
    {
        "id": "pumpkin",
        "name": "Pumpkin Spice",
        "icon": "🎃"
    },
    {
        "id": "electricblue",
        "name": "Electric Blue",
        "icon": "⚡"
    },
    {
        "id": "pastelindigo",
        "name": "Pastel Indigo",
        "icon": "🎨"
    },
    {
        "id": "olive",
        "name": "Olive Garden",
        "icon": "🫒"
    },
    {
        "id": "coffee",
        "name": "Coffee Cozy",
        "icon": "☕"
    },
    {
        "id": "cybermint",
        "name": "Cyber Mint",
        "icon": "🍃"
    },
    {
        "id": "candyfloss",
        "name": "Candy Floss",
        "icon": "🍬"
    },
    {
        "id": "stealth",
        "name": "Stealth Dark",
        "icon": "🥷"
    },
    {
        "id": "rust",
        "name": "Copper Rust",
        "icon": "⚙️"
    },
    {
        "id": "nebula",
        "name": "Nebula Cloud",
        "icon": "☁️"
    },
    {
        "id": "mirage",
        "name": "Mirage Sand",
        "icon": "🏜️"
    },
    {
        "id": "cyberamber",
        "name": "Cyber Amber",
        "icon": "🥃"
    },
    {
        "id": "moonlight",
        "name": "Moonlight Soft",
        "icon": "🌙"
    },
    {
        "id": "retroslate",
        "name": "Retro Slate",
        "icon": "🪨"
    },
    {
        "id": "neongrape",
        "name": "Neon Grape",
        "icon": "🍇"
    },
    {
        "id": "cybergold",
        "name": "Cyber Gold",
        "icon": "🪙"
    },
    {
        "id": "eclipse",
        "name": "Solar Eclipse",
        "icon": "🌑"
    },
    {
        "id": "midnightforest",
        "name": "Midnight Forest",
        "icon": "🌳"
    },
    {
        "id": "cozywood",
        "name": "Cozy Wood",
        "icon": "🪵"
    },
    {
        "id": "neonaqua",
        "name": "Neon Aqua",
        "icon": "🐬"
    },
    {
        "id": "cybersalmon",
        "name": "Cyber Salmon",
        "icon": "🐟"
    },
    {
        "id": "velvetrose",
        "name": "Velvet Rose",
        "icon": "🥀"
    },
    {
        "id": "cyberstorm",
        "name": "Cyber Storm",
        "icon": "⛈️"
    },
    {
        "id": "india",
        "name": "India Flag",
        "icon": "<svg viewBox=\"0 0 3 2\" width=\"20\" height=\"14\" style=\"vertical-align: middle; display: inline-block; border-radius: 2px;\"><rect width=\"3\" height=\"0.67\" y=\"0\" fill=\"#ff9933\"/><rect width=\"3\" height=\"0.67\" y=\"0.67\" fill=\"#ffffff\"/><rect width=\"3\" height=\"0.67\" y=\"1.33\" fill=\"#138808\"/><circle cx=\"1.5\" cy=\"1\" r=\"0.18\" fill=\"#000080\"/></svg>"
    },
    {
        "id": "usa",
        "name": "USA Flag",
        "icon": "<svg viewBox=\"0 0 19 10\" width=\"20\" height=\"14\" style=\"vertical-align: middle; display: inline-block; border-radius: 2px;\"><rect width=\"19\" height=\"10\" fill=\"#b22234\"/><rect width=\"19\" height=\"0.77\" y=\"0.77\" fill=\"#fff\"/><rect width=\"19\" height=\"0.77\" y=\"2.3\" fill=\"#fff\"/><rect width=\"19\" height=\"0.77\" y=\"3.8\" fill=\"#fff\"/><rect width=\"19\" height=\"0.77\" y=\"5.4\" fill=\"#fff\"/><rect width=\"19\" height=\"0.77\" y=\"6.9\" fill=\"#fff\"/><rect width=\"19\" height=\"0.77\" y=\"8.5\" fill=\"#fff\"/><rect width=\"7.6\" height=\"5.4\" fill=\"#3c3b6e\"/></svg>"
    },
    {
        "id": "uk",
        "name": "UK Flag",
        "icon": "<svg viewBox=\"0 0 50 30\" width=\"20\" height=\"14\" style=\"vertical-align: middle; display: inline-block; border-radius: 2px;\"><rect width=\"50\" height=\"30\" fill=\"#00247d\"/><path d=\"M0,0 L50,30 M50,0 L0,30\" stroke=\"#fff\" stroke-width=\"6\"/><path d=\"M0,0 L50,30 M50,0 L0,30\" stroke=\"#cf142b\" stroke-width=\"2.5\"/><path d=\"M25,0 L25,30 M0,15 L50,15\" stroke=\"#fff\" stroke-width=\"10\"/><path d=\"M25,0 L25,30 M0,15 L50,15\" stroke=\"#cf142b\" stroke-width=\"6\"/></svg>"
    },
    {
        "id": "japan",
        "name": "Japan Flag",
        "icon": "<svg viewBox=\"0 0 3 2\" width=\"20\" height=\"14\" style=\"vertical-align: middle; display: inline-block; border-radius: 2px;\"><rect width=\"3\" height=\"2\" fill=\"#ffffff\"/><circle cx=\"1.5\" cy=\"1\" r=\"0.6\" fill=\"#bc002d\"/></svg>"
    },
    {
        "id": "brazil",
        "name": "Brazil Flag",
        "icon": "<svg viewBox=\"0 0 220 154\" width=\"20\" height=\"14\" style=\"vertical-align: middle; display: inline-block; border-radius: 2px;\"><rect width=\"220\" height=\"154\" fill=\"#009739\"/><polygon points=\"110,14 14,77 110,140 206,77\" fill=\"#fedd00\"/><circle cx=\"110\" cy=\"77\" r=\"38\" fill=\"#012169\"/></svg>"
    },
    {
        "id": "canada",
        "name": "Canada Flag",
        "icon": "<svg viewBox=\"0 0 2 1\" width=\"20\" height=\"14\" style=\"vertical-align: middle; display: inline-block; border-radius: 2px;\"><rect width=\"2\" height=\"1\" fill=\"#ff0000\"/><rect width=\"1\" height=\"1\" x=\"0.5\" fill=\"#ffffff\"/><path d=\"M1,0.2 L0.9,0.4 L0.7,0.35 L0.8,0.5 L0.6,0.6 L0.85,0.65 L0.8,0.85 L1,0.75 L1.2,0.85 L1.15,0.65 L1.4,0.6 L1.2,0.5 L1.3,0.35 L1.1,0.4 Z\" fill=\"#ff0000\"/></svg>"
    },
    {
        "id": "germany",
        "name": "Germany Flag",
        "icon": "<svg viewBox=\"0 0 3 2\" width=\"20\" height=\"14\" style=\"vertical-align: middle; display: inline-block; border-radius: 2px;\"><rect width=\"3\" height=\"0.67\" y=\"0\" fill=\"#000000\"/><rect width=\"3\" height=\"0.67\" y=\"0.67\" fill=\"#dd0000\"/><rect width=\"3\" height=\"0.67\" y=\"1.33\" fill=\"#ffcc00\"/></svg>"
    },
    {
        "id": "france",
        "name": "France Flag",
        "icon": "<svg viewBox=\"0 0 3 2\" width=\"20\" height=\"14\" style=\"vertical-align: middle; display: inline-block; border-radius: 2px;\"><rect width=\"1\" height=\"2\" x=\"0\" fill=\"#0050a1\"/><rect width=\"1\" height=\"2\" x=\"1\" fill=\"#ffffff\"/><rect width=\"1\" height=\"2\" x=\"2\" fill=\"#ef4135\"/></svg>"
    },
    {
        "id": "italy",
        "name": "Italy Flag",
        "icon": "<svg viewBox=\"0 0 3 2\" width=\"20\" height=\"14\" style=\"vertical-align: middle; display: inline-block; border-radius: 2px;\"><rect width=\"1\" height=\"2\" x=\"0\" fill=\"#009246\"/><rect width=\"1\" height=\"2\" x=\"1\" fill=\"#ffffff\"/><rect width=\"1\" height=\"2\" x=\"2\" fill=\"#ce2b37\"/></svg>"
    },
    {
        "id": "spain",
        "name": "Spain Flag",
        "icon": "<svg viewBox=\"0 0 3 2\" width=\"20\" height=\"14\" style=\"vertical-align: middle; display: inline-block; border-radius: 2px;\"><rect width=\"3\" height=\"0.5\" y=\"0\" fill=\"#ad1519\"/><rect width=\"3\" height=\"1\" y=\"0.5\" fill=\"#fabd00\"/><rect width=\"3\" height=\"0.5\" y=\"1.5\" fill=\"#ad1519\"/><circle cx=\"0.8\" cy=\"1\" r=\"0.25\" fill=\"#ad1519\"/></svg>"
    },
    {
        "id": "argentina",
        "name": "Argentina Flag",
        "icon": "<svg viewBox=\"0 0 3 2\" width=\"20\" height=\"14\" style=\"vertical-align: middle; display: inline-block; border-radius: 2px;\"><rect width=\"3\" height=\"0.67\" y=\"0\" fill=\"#74acdf\"/><rect width=\"3\" height=\"0.67\" y=\"0.67\" fill=\"#ffffff\"/><rect width=\"3\" height=\"0.67\" y=\"1.33\" fill=\"#74acdf\"/><circle cx=\"1.5\" cy=\"1\" r=\"0.15\" fill=\"#f6b426\"/></svg>"
    },
    {
        "id": "australia",
        "name": "Australia Flag",
        "icon": "<svg viewBox=\"0 0 2 1\" width=\"20\" height=\"14\" style=\"vertical-align: middle; display: inline-block; border-radius: 2px;\"><rect width=\"2\" height=\"1\" fill=\"#00008b\"/><path d=\"M0,0 L1,0.5 M1,0 L0,0.5\" stroke=\"#fff\" stroke-width=\"0.08\"/><path d=\"M0.5,0 L0.5,0.5 M0,0.25 L1,0.25\" stroke=\"#fff\" stroke-width=\"0.15\"/><path d=\"M0.5,0 L0.5,0.5 M0,0.25 L1,0.25\" stroke=\"#ff0000\" stroke-width=\"0.08\"/><circle cx=\"0.5\" cy=\"0.75\" r=\"0.05\" fill=\"#fff\"/><circle cx=\"1.5\" cy=\"0.3\" r=\"0.03\" fill=\"#fff\"/><circle cx=\"1.7\" cy=\"0.5\" r=\"0.03\" fill=\"#fff\"/><circle cx=\"1.5\" cy=\"0.7\" r=\"0.03\" fill=\"#fff\"/><circle cx=\"1.3\" cy=\"0.5\" r=\"0.03\" fill=\"#fff\"/></svg>"
    },
    {
        "id": "mexico",
        "name": "Mexico Flag",
        "icon": "<svg viewBox=\"0 0 3 2\" width=\"20\" height=\"14\" style=\"vertical-align: middle; display: inline-block; border-radius: 2px;\"><rect width=\"1\" height=\"2\" x=\"0\" fill=\"#006847\"/><rect width=\"1\" height=\"2\" x=\"1\" fill=\"#ffffff\"/><rect width=\"1\" height=\"2\" x=\"2\" fill=\"#c8102e\"/><circle cx=\"1.5\" cy=\"1\" r=\"0.18\" fill=\"#8b5a2b\"/></svg>"
    },
    {
        "id": "southkorea",
        "name": "S. Korea Flag",
        "icon": "<svg viewBox=\"0 0 3 2\" width=\"20\" height=\"14\" style=\"vertical-align: middle; display: inline-block; border-radius: 2px;\"><rect width=\"3\" height=\"2\" fill=\"#ffffff\"/><circle cx=\"1.5\" cy=\"1\" r=\"0.45\" fill=\"#0a5bc2\"/><path d=\"M1.5,0.55 A0.225,0.225 0 0,0 1.5,1 A0.225,0.225 0 0,1 1.5,1.45 A0.45,0.45 0 0,1 1.5,0.55\" fill=\"#cd2e3a\"/></svg>"
    },
    {
        "id": "southafrica",
        "name": "S. Africa Flag",
        "icon": "<svg viewBox=\"0 0 3 2\" width=\"20\" height=\"14\" style=\"vertical-align: middle; display: inline-block; border-radius: 2px;\"><rect width=\"3\" height=\"2\" fill=\"#007a3d\"/><path d=\"M0,0 L1.2,0.8 L3,0.8 L3,0 L0,0\" fill=\"#e21836\"/><path d=\"M0,2 L1.2,1.2 L3,1.2 L3,2 L0,2\" fill=\"#002395\"/><polygon points=\"0,0 0,2 1.2,1\" fill=\"#000000\"/><polygon points=\"0,0.2 0,1.8 1,1\" fill=\"#ffb81c\"/></svg>"
    },
    {
        "id": "netherlands",
        "name": "Netherlands Flag",
        "icon": "<svg viewBox=\"0 0 3 2\" width=\"20\" height=\"14\" style=\"vertical-align: middle; display: inline-block; border-radius: 2px;\"><rect width=\"3\" height=\"0.67\" y=\"0\" fill=\"#ae1c28\"/><rect width=\"3\" height=\"0.67\" y=\"0.67\" fill=\"#ffffff\"/><rect width=\"3\" height=\"0.67\" y=\"1.33\" fill=\"#21468b\"/></svg>"
    },
    {
        "id": "russia",
        "name": "Russia Flag",
        "icon": "<svg viewBox=\"0 0 3 2\" width=\"20\" height=\"14\" style=\"vertical-align: middle; display: inline-block; border-radius: 2px;\"><rect width=\"3\" height=\"0.67\" y=\"0\" fill=\"#ffffff\"/><rect width=\"3\" height=\"0.67\" y=\"0.67\" fill=\"#0039a6\"/><rect width=\"3\" height=\"0.67\" y=\"1.33\" fill=\"#d52b1e\"/></svg>"
    },
    {
        "id": "switzerland",
        "name": "Switzerland Flag",
        "icon": "<svg viewBox=\"0 0 1 1\" width=\"20\" height=\"14\" style=\"vertical-align: middle; display: inline-block; border-radius: 2px;\"><rect width=\"1\" height=\"1\" fill=\"#d52b1e\"/><rect width=\"0.2\" height=\"0.6\" x=\"0.4\" y=\"0.2\" fill=\"#fff\"/><rect width=\"0.6\" height=\"0.2\" x=\"0.2\" y=\"0.4\" fill=\"#fff\"/></svg>"
    },
    {
        "id": "sweden",
        "name": "Sweden Flag",
        "icon": "<svg viewBox=\"0 0 16 10\" width=\"20\" height=\"14\" style=\"vertical-align: middle; display: inline-block; border-radius: 2px;\"><rect width=\"16\" height=\"10\" fill=\"#006aa7\"/><rect width=\"2\" height=\"10\" x=\"5\" fill=\"#fecc00\"/><rect width=\"16\" height=\"2\" y=\"4\" fill=\"#fecc00\"/></svg>"
    },
    {
        "id": "portugal",
        "name": "Portugal Flag",
        "icon": "<svg viewBox=\"0 0 3 2\" width=\"20\" height=\"14\" style=\"vertical-align: middle; display: inline-block; border-radius: 2px;\"><rect width=\"1.2\" height=\"2\" x=\"0\" fill=\"#048343\"/><rect width=\"1.8\" height=\"2\" x=\"1.2\" fill=\"#ff0000\"/><circle cx=\"1.2\" cy=\"1\" r=\"0.3\" fill=\"#fedd00\"/></svg>"
    },
    {
        "id": "turkey",
        "name": "Turkey Flag",
        "icon": "<svg viewBox=\"0 0 3 2\" width=\"20\" height=\"14\" style=\"vertical-align: middle; display: inline-block; border-radius: 2px;\"><rect width=\"3\" height=\"2\" fill=\"#e30a17\"/><circle cx=\"1.2\" cy=\"1\" r=\"0.45\" fill=\"#fff\"/><circle cx=\"1.32\" cy=\"1\" r=\"0.36\" fill=\"#e30a17\"/><polygon points=\"1.75,1 1.9,1.1 1.85,0.9 2,0.8 1.8,0.8\" fill=\"#fff\"/></svg>"
    },
    {
        "id": "saudiarabia",
        "name": "Saudi Arabia Flag",
        "icon": "<svg viewBox=\"0 0 3 2\" width=\"20\" height=\"14\" style=\"vertical-align: middle; display: inline-block; border-radius: 2px;\"><rect width=\"3\" height=\"2\" fill=\"#006C35\"/><rect width=\"1.8\" height=\"0.12\" x=\"0.6\" y=\"1.3\" fill=\"#fff\"/></svg>"
    },
    {
        "id": "singapore",
        "name": "Singapore Flag",
        "icon": "<svg viewBox=\"0 0 3 2\" width=\"20\" height=\"14\" style=\"vertical-align: middle; display: inline-block; border-radius: 2px;\"><rect width=\"3\" height=\"1\" fill=\"#ef3340\"/><rect width=\"3\" height=\"1\" y=\"1\" fill=\"#ffffff\"/><circle cx=\"0.6\" cy=\"0.5\" r=\"0.3\" fill=\"#fff\"/><circle cx=\"0.7\" cy=\"0.5\" r=\"0.3\" fill=\"#ef3340\"/></svg>"
    },
    {
        "id": "newzealand",
        "name": "N. Zealand Flag",
        "icon": "<svg viewBox=\"0 0 2 1\" width=\"20\" height=\"14\" style=\"vertical-align: middle; display: inline-block; border-radius: 2px;\"><rect width=\"2\" height=\"1\" fill=\"#00247d\"/><path d=\"M0,0 L1,0.5 M1,0 L0,0.5\" stroke=\"#fff\" stroke-width=\"0.08\"/><path d=\"M0.5,0 L0.5,0.5 M0,0.25 L1,0.25\" stroke=\"#fff\" stroke-width=\"0.15\"/><path d=\"M0.5,0 L0.5,0.5 M0,0.25 L1,0.25\" stroke=\"#cf142b\" stroke-width=\"0.08\"/><circle cx=\"1.5\" cy=\"0.3\" r=\"0.03\" fill=\"#cf142b\" stroke=\"#fff\" stroke-width=\"0.008\"/><circle cx=\"1.7\" cy=\"0.5\" r=\"0.03\" fill=\"#cf142b\" stroke=\"#fff\" stroke-width=\"0.008\"/><circle cx=\"1.5\" cy=\"0.7\" r=\"0.03\" fill=\"#cf142b\" stroke=\"#fff\" stroke-width=\"0.008\"/></svg>"
    },
    {
        "id": "greece",
        "name": "Greece Flag",
        "icon": "<svg viewBox=\"0 0 9 6\" width=\"20\" height=\"14\" style=\"vertical-align: middle; display: inline-block; border-radius: 2px;\"><rect width=\"9\" height=\"6\" fill=\"#0d5eaf\"/><rect width=\"9\" height=\"0.67\" y=\"0.67\" fill=\"#fff\"/><rect width=\"9\" height=\"0.67\" y=\"2\" fill=\"#fff\"/><rect width=\"9\" height=\"0.67\" y=\"3.33\" fill=\"#fff\"/><rect width=\"9\" height=\"0.67\" y=\"4.67\" fill=\"#fff\"/><rect width=\"3.33\" height=\"3.33\" fill=\"#0d5eaf\"/><rect width=\"0.67\" height=\"3.33\" x=\"1.33\" fill=\"#fff\"/><rect width=\"3.33\" height=\"0.67\" y=\"1.33\" fill=\"#fff\"/></svg>"
    },
    {
        "id": "egypt",
        "name": "Egypt Flag",
        "icon": "<svg viewBox=\"0 0 3 2\" width=\"20\" height=\"14\" style=\"vertical-align: middle; display: inline-block; border-radius: 2px;\"><rect width=\"3\" height=\"0.67\" y=\"0\" fill=\"#c8102e\"/><rect width=\"3\" height=\"0.67\" y=\"0.67\" fill=\"#ffffff\"/><rect width=\"3\" height=\"0.67\" y=\"1.33\" fill=\"#000000\"/><circle cx=\"1.5\" cy=\"1\" r=\"0.15\" fill=\"#c09300\"/></svg>"
    },
    {
        "id": "ireland",
        "name": "Ireland Flag",
        "icon": "<svg viewBox=\"0 0 3 2\" width=\"20\" height=\"14\" style=\"vertical-align: middle; display: inline-block; border-radius: 2px;\"><rect width=\"1\" height=\"2\" x=\"0\" fill=\"#169b62\"/><rect width=\"1\" height=\"2\" x=\"1\" fill=\"#ffffff\"/><rect width=\"1\" height=\"2\" x=\"2\" fill=\"#ff883e\"/></svg>"
    },
    {
        "id": "uae",
        "name": "UAE Flag",
        "icon": "<svg viewBox=\"0 0 3 2\" width=\"20\" height=\"14\" style=\"vertical-align: middle; display: inline-block; border-radius: 2px;\"><rect width=\"3\" height=\"0.67\" y=\"0\" fill=\"#00732f\"/><rect width=\"3\" height=\"0.67\" y=\"0.67\" fill=\"#ffffff\"/><rect width=\"3\" height=\"0.67\" y=\"1.33\" fill=\"#000000\"/><rect width=\"0.75\" height=\"2\" fill=\"#ff0000\"/></svg>"
    }
];

    const THEME_PALETTES = {"metablue":{"bg":"#040d1c","pri":"#1877f2","sec":"#b0c4de","acc":"#42b72a","cor":"#42b72a","card":"rgba(4, 13, 28, 0.7)","border":"rgba(24, 119, 242, 0.2)","drop":"#0a1a33","light":0},"metahorizon":{"bg":"#080510","pri":"#693cff","sec":"#c4b5f0","acc":"#ff3d71","cor":"#00d9ff","card":"rgba(8, 5, 16, 0.72)","border":"rgba(105, 60, 255, 0.22)","drop":"#110a24","light":0},"metathreads":{"bg":"#050505","pri":"#ffffff","sec":"#999999","acc":"#1877f2","cor":"#ffffff","card":"rgba(5, 5, 5, 0.85)","border":"rgba(255, 255, 255, 0.08)","drop":"#111111","light":0},"naturezen":{"bg":"#0b1712","pri":"#48c78e","sec":"#a3e635","acc":"#f87171","cor":"#34d399","card":"rgba(11, 23, 18, 0.7)","border":"rgba(72, 199, 142, 0.25)","drop":"#10241c","light":0},"darkteak":{"bg":"#1a120b","pri":"#d97706","sec":"#b45309","acc":"#ef4444","cor":"#f59e0b","card":"rgba(26, 18, 11, 0.7)","border":"rgba(217, 119, 6, 0.25)","drop":"#271a10","light":0},"alpineforest":{"bg":"#071610","pri":"#10b981","sec":"#6ee7b7","acc":"#f43f5e","cor":"#22c55e","card":"rgba(7, 22, 16, 0.7)","border":"rgba(16, 185, 129, 0.25)","drop":"#0d281e","light":0},"saharadune":{"bg":"#1e1309","pri":"#f59e0b","sec":"#fbbf24","acc":"#dc2626","cor":"#eab308","card":"rgba(30, 19, 9, 0.7)","border":"rgba(245, 158, 11, 0.25)","drop":"#2d1c0e","light":0},"autumnmaple":{"bg":"#1b0f0b","pri":"#f97316","sec":"#ef4444","acc":"#fbbf24","cor":"#fb923c","card":"rgba(27, 15, 11, 0.7)","border":"rgba(249, 115, 22, 0.25)","drop":"#2b1812","light":0},"bamboorain":{"bg":"#0c1815","pri":"#2dd4bf","sec":"#86efac","acc":"#fb7185","cor":"#4ade80","card":"rgba(12, 24, 21, 0.7)","border":"rgba(45, 212, 191, 0.25)","drop":"#142a25","light":0},"cedarcabin":{"bg":"#17110e","pri":"#ca8a04","sec":"#ea580c","acc":"#e11d48","cor":"#eab308","card":"rgba(23, 17, 14, 0.7)","border":"rgba(202, 138, 4, 0.25)","drop":"#271c17","light":0},"mojavedesert":{"bg":"#180e1a","pri":"#ec4899","sec":"#a855f7","acc":"#eab308","cor":"#f472b6","card":"rgba(24, 14, 26, 0.7)","border":"rgba(236, 72, 153, 0.25)","drop":"#2b192e","light":0},"himalayanmist":{"bg":"#0c131a","pri":"#38bdf8","sec":"#93c5fd","acc":"#f87171","cor":"#67e8f9","card":"rgba(12, 19, 26, 0.7)","border":"rgba(56, 189, 248, 0.25)","drop":"#142230","light":0},"goldenmeadow":{"bg":"#1a160a","pri":"#eab308","sec":"#84cc16","acc":"#ef4444","cor":"#facc15","card":"rgba(26, 22, 10, 0.7)","border":"rgba(234, 179, 8, 0.25)","drop":"#292310","light":0},"grayminimal":{"bg":"#14171a","pri":"#94a3b8","sec":"#64748b","acc":"#cbd5e1","cor":"#94a3b8","card":"rgba(20, 23, 26, 0.85)","border":"rgba(148, 163, 184, 0.2)","drop":"#1e2227","light":0},"cyberpunk":{"bg":"#050b14","pri":"#00f0ff","sec":"#8b9bb4","acc":"#ff0055","cor":"#2ecc71","card":"rgba(10, 20, 35, 0.65)","border":"rgba(0, 240, 255, 0.22)","drop":"#0b1528","light":0},"matrix":{"bg":"#000000","pri":"#00ff00","sec":"#338833","acc":"#ff3333","cor":"#00ff00","card":"rgba(0, 15, 0, 0.6)","border":"rgba(0, 255, 0, 0.2)","drop":"#051405","light":0},"synthwave":{"bg":"#1a0b2e","pri":"#ff007f","sec":"#ffb86c","acc":"#00ffff","cor":"#f1fa8c","card":"rgba(26, 11, 46, 0.6)","border":"rgba(255, 0, 127, 0.2)","drop":"#271442","light":0},"dracula":{"bg":"#282a36","pri":"#bd93f9","sec":"#6272a4","acc":"#ff5555","cor":"#50fa7b","card":"rgba(40, 42, 54, 0.6)","border":"rgba(189, 147, 249, 0.2)","drop":"#343746","light":0},"tokyonight":{"bg":"#1a1b26","pri":"#7aa2f7","sec":"#9ab8e5","acc":"#f7768e","cor":"#9ece6a","card":"rgba(26, 27, 38, 0.6)","border":"rgba(122, 162, 247, 0.2)","drop":"#24283b","light":0},"rosepine":{"bg":"#191724","pri":"#ebbcba","sec":"#e0def4","acc":"#31748f","cor":"#9ccfd8","card":"rgba(25, 23, 36, 0.6)","border":"rgba(235, 188, 186, 0.2)","drop":"#26233a","light":0},"nord":{"bg":"#2e3440","pri":"#88c0d0","sec":"#d8dee9","acc":"#bf616a","cor":"#a3be8c","card":"rgba(46, 52, 64, 0.6)","border":"rgba(136, 192, 208, 0.2)","drop":"#3b4252","light":0},"gruvbox":{"bg":"#282828","pri":"#fabd2f","sec":"#ebdbb2","acc":"#fe8019","cor":"#b8bb26","card":"rgba(40, 40, 40, 0.6)","border":"rgba(250, 189, 47, 0.2)","drop":"#3c3836","light":0},"monokai":{"bg":"#272822","pri":"#f92672","sec":"#f8f8f2","acc":"#ae81ff","cor":"#a6e22e","card":"rgba(39, 40, 34, 0.6)","border":"rgba(249, 38, 114, 0.2)","drop":"#3e3d32","light":0},"onedark":{"bg":"#282c34","pri":"#61afef","sec":"#abb2bf","acc":"#e06c75","cor":"#98c379","card":"rgba(40, 44, 52, 0.6)","border":"rgba(97, 175, 239, 0.2)","drop":"#31353f","light":0},"forest":{"bg":"#131b15","pri":"#57b276","sec":"#bcc6be","acc":"#d08770","cor":"#a3be8c","card":"rgba(19, 27, 21, 0.6)","border":"rgba(87, 178, 118, 0.2)","drop":"#1a261d","light":0},"solarizedlight":{"bg":"#fcf9f2","pri":"#268bd2","sec":"#586e75","acc":"#d33682","cor":"#859900","card":"rgba(252, 249, 242, 0.85)","border":"rgba(38, 139, 210, 0.2)","drop":"#f3edd9","light":1},"cyberlime":{"bg":"#020502","pri":"#00ff40","sec":"#8cb892","acc":"#e5ff00","cor":"#00ff40","card":"rgba(2, 5, 2, 0.7)","border":"rgba(0, 255, 64, 0.25)","drop":"#081408","light":0},"aurapurple":{"bg":"#1c122c","pri":"#a252ff","sec":"#cac4db","acc":"#00e5ff","cor":"#f81ce5","card":"rgba(28, 18, 44, 0.6)","border":"rgba(162, 82, 255, 0.2)","drop":"#281b3e","light":0},"retrowave":{"bg":"#0d0221","pri":"#ff007f","sec":"#9ef8fc","acc":"#00f0ff","cor":"#00ffcc","card":"rgba(13, 2, 33, 0.6)","border":"rgba(255, 0, 127, 0.2)","drop":"#19053c","light":0},"cyberdust":{"bg":"#121214","pri":"#dfb15b","sec":"#a6a6b8","acc":"#c5834c","cor":"#e0ab5b","card":"rgba(18, 18, 20, 0.7)","border":"rgba(223, 177, 91, 0.2)","drop":"#1e1e24","light":0},"sunsetneon":{"bg":"#0f081d","pri":"#ff5722","sec":"#fcd7b6","acc":"#ff007f","cor":"#ffea00","card":"rgba(15, 8, 29, 0.65)","border":"rgba(255, 87, 34, 0.2)","drop":"#24113a","light":0},"lavender":{"bg":"#171424","pri":"#b39ddb","sec":"#ede7f6","acc":"#f48fb1","cor":"#80deea","card":"rgba(23, 20, 36, 0.65)","border":"rgba(179, 157, 219, 0.2)","drop":"#231f33","light":0},"sakura":{"bg":"#1a1625","pri":"#ffb6c1","sec":"#e1bee7","acc":"#f48fb1","cor":"#a5d6a7","card":"rgba(26, 22, 37, 0.7)","border":"rgba(255, 182, 193, 0.2)","drop":"#282035","light":0},"oceanic":{"bg":"#030f26","pri":"#00b4d8","sec":"#caf0f8","acc":"#0077b6","cor":"#90e0ef","card":"rgba(3, 15, 38, 0.65)","border":"rgba(0, 180, 216, 0.2)","drop":"#0b2246","light":0},"laserlemon":{"bg":"#080b02","pri":"#d4ff00","sec":"#b8c599","acc":"#80ff00","cor":"#d4ff00","card":"rgba(8, 11, 2, 0.75)","border":"rgba(212, 255, 0, 0.2)","drop":"#121a05","light":0},"vintage":{"bg":"#f7f1e1","pri":"#503a27","sec":"#7b6046","acc":"#a87c53","cor":"#5b8046","card":"rgba(247, 241, 225, 0.85)","border":"rgba(184, 150, 110, 0.25)","drop":"#ebdcb9","light":1},"cyberpunk2077":{"bg":"#fcee0a","pri":"#000000","sec":"#333333","acc":"#00f0ff","cor":"#000000","card":"rgba(252, 238, 10, 0.85)","border":"rgba(0, 0, 0, 0.25)","drop":"#dfd208","light":1},"hackergreen":{"bg":"#000000","pri":"#39ff14","sec":"#88ff88","acc":"#ffffff","cor":"#39ff14","card":"rgba(0, 0, 0, 0.8)","border":"rgba(57, 255, 20, 0.3)","drop":"#092205","light":0},"velvet":{"bg":"#100518","pri":"#d4af37","sec":"#bba8cd","acc":"#ff003c","cor":"#d4af37","card":"rgba(16, 5, 24, 0.75)","border":"rgba(212, 175, 55, 0.2)","drop":"#220e32","light":0},"frozen":{"bg":"#e1f5fe","pri":"#03a9f4","sec":"#546e7a","acc":"#01579b","cor":"#2e7d32","card":"rgba(225, 245, 254, 0.8)","border":"rgba(3, 169, 244, 0.25)","drop":"#cfd8dc","light":1},"crimsonneon":{"bg":"#0c0204","pri":"#ff003c","sec":"#cfa0a8","acc":"#ff8800","cor":"#ff003c","card":"rgba(12, 2, 4, 0.75)","border":"rgba(255, 0, 60, 0.25)","drop":"#22050b","light":0},"pumpkin":{"bg":"#1b0f0b","pri":"#ff6e00","sec":"#d7ccc8","acc":"#ffd54f","cor":"#a1887f","card":"rgba(27, 15, 11, 0.7)","border":"rgba(255, 110, 0, 0.2)","drop":"#2d1a13","light":0},"electricblue":{"bg":"#05051a","pri":"#0066ff","sec":"#9ebcff","acc":"#ff00aa","cor":"#00e5ff","card":"rgba(5, 5, 26, 0.7)","border":"rgba(0, 102, 255, 0.3)","drop":"#0c0d3a","light":0},"pastelindigo":{"bg":"#e8eaf6","pri":"#3f51b5","sec":"#5c6bc0","acc":"#ff4081","cor":"#4caf50","card":"rgba(232, 234, 246, 0.8)","border":"rgba(63, 81, 181, 0.2)","drop":"#c5cae9","light":1},"olive":{"bg":"#1a1c14","pri":"#8b966e","sec":"#bcc6a8","acc":"#d6b67b","cor":"#a8bd86","card":"rgba(26, 28, 20, 0.7)","border":"rgba(139, 150, 110, 0.2)","drop":"#25291d","light":0},"coffee":{"bg":"#18110b","pri":"#d7aa82","sec":"#a68d77","acc":"#8e5b3c","cor":"#d7aa82","card":"rgba(24, 17, 11, 0.7)","border":"rgba(215, 170, 130, 0.2)","drop":"#2a1e14","light":0},"cybermint":{"bg":"#020a07","pri":"#00ffa2","sec":"#8ac7b1","acc":"#ffffff","cor":"#00ffa2","card":"rgba(2, 10, 7, 0.75)","border":"rgba(0, 255, 162, 0.25)","drop":"#051f15","light":0},"candyfloss":{"bg":"#100926","pri":"#ff5caa","sec":"#cac0e8","acc":"#00f0ff","cor":"#00ffa2","card":"rgba(16, 9, 38, 0.65)","border":"rgba(255, 92, 170, 0.2)","drop":"#24154c","light":0},"stealth":{"bg":"#000000","pri":"#555555","sec":"#888888","acc":"#ff003c","cor":"#ffffff","card":"rgba(0, 0, 0, 0.85)","border":"rgba(255, 255, 255, 0.05)","drop":"#111111","light":0},"rust":{"bg":"#140d0a","pri":"#d85a28","sec":"#c8ac9c","acc":"#8d7a72","cor":"#e28a63","card":"rgba(20, 13, 10, 0.75)","border":"rgba(216, 90, 40, 0.25)","drop":"#261a14","light":0},"nebula":{"bg":"#0b061d","pri":"#e05cff","sec":"#d0c3eb","acc":"#ffd700","cor":"#00f0ff","card":"rgba(11, 6, 29, 0.7)","border":"rgba(224, 92, 255, 0.2)","drop":"#200f40","light":0},"mirage":{"bg":"#2b201a","pri":"#e5a87e","sec":"#c7bba8","acc":"#a3b2a4","cor":"#dfc7aa","card":"rgba(43, 32, 26, 0.7)","border":"rgba(229, 168, 126, 0.2)","drop":"#3d2f26","light":0},"cyberamber":{"bg":"#0a0802","pri":"#ffaa00","sec":"#ccbc9e","acc":"#ffffff","cor":"#ffaa00","card":"rgba(10, 8, 2, 0.75)","border":"rgba(255, 170, 0, 0.25)","drop":"#201402","light":0},"moonlight":{"bg":"#101424","pri":"#b2bed9","sec":"#d8e2dc","acc":"#ffe57f","cor":"#eaf4f4","card":"rgba(16, 20, 36, 0.75)","border":"rgba(178, 190, 217, 0.2)","drop":"#1c213a","light":0},"retroslate":{"bg":"#1e222b","pri":"#ff6e40","sec":"#b0bec5","acc":"#2979ff","cor":"#00e676","card":"rgba(30, 34, 43, 0.7)","border":"rgba(255, 110, 64, 0.2)","drop":"#2a2f3a","light":0},"neongrape":{"bg":"#12021c","pri":"#b500ff","sec":"#dfbbf2","acc":"#00ff40","cor":"#f81ce5","card":"rgba(18, 2, 28, 0.75)","border":"rgba(181, 0, 255, 0.25)","drop":"#240436","light":0},"cybergold":{"bg":"#050505","pri":"#ffd700","sec":"#dedede","acc":"#00f0ff","cor":"#ffd700","card":"rgba(5, 5, 5, 0.75)","border":"rgba(255, 215, 0, 0.2)","drop":"#1a1a1a","light":0},"eclipse":{"bg":"#000000","pri":"#ff3c00","sec":"#a6a6a6","acc":"#ffffff","cor":"#ff3c00","card":"rgba(0, 0, 0, 0.85)","border":"rgba(255, 60, 0, 0.25)","drop":"#120400","light":0},"midnightforest":{"bg":"#050f08","pri":"#00e676","sec":"#aed581","acc":"#ffd740","cor":"#00e676","card":"rgba(5, 15, 8, 0.75)","border":"rgba(0, 230, 118, 0.2)","drop":"#0e2616","light":0},"cozywood":{"bg":"#27140f","pri":"#f57c00","sec":"#e0a98f","acc":"#ffeb3b","cor":"#e0a98f","card":"rgba(39, 20, 15, 0.75)","border":"rgba(245, 124, 0, 0.2)","drop":"#3d221b","light":0},"neonaqua":{"bg":"#030f1a","pri":"#00e5ff","sec":"#9bdbeb","acc":"#ff8a80","cor":"#00ffa2","card":"rgba(3, 15, 26, 0.7)","border":"rgba(0, 229, 255, 0.2)","drop":"#082238","light":0},"cybersalmon":{"bg":"#1c1518","pri":"#ff8a80","sec":"#cfb3b9","acc":"#3f51b5","cor":"#ff8a80","card":"rgba(28, 21, 24, 0.75)","border":"rgba(255, 138, 128, 0.2)","drop":"#2c2126","light":0},"velvetrose":{"bg":"#1e0813","pri":"#e91e63","sec":"#dcb2c8","acc":"#8e24aa","cor":"#f48fb1","card":"rgba(30, 8, 19, 0.75)","border":"rgba(233, 30, 99, 0.2)","drop":"#2e1021","light":0},"cyberstorm":{"bg":"#0d0f12","pri":"#2979ff","sec":"#b0bec5","acc":"#d500f9","cor":"#00e5ff","card":"rgba(13, 15, 18, 0.75)","border":"rgba(41, 121, 255, 0.25)","drop":"#191e24","light":0},"india":{"bg":"#031207","pri":"#ff9933","sec":"#138808","acc":"#138808","cor":"#ffffff","card":"rgba(3, 18, 7, 0.65)","border":"rgba(255, 153, 51, 0.25)","drop":"#071f0d","light":0},"usa":{"bg":"#020612","pri":"#ff003c","sec":"#4d6cfa","acc":"#ffffff","cor":"#ffffff","card":"rgba(2, 6, 18, 0.65)","border":"rgba(77, 108, 250, 0.25)","drop":"#050f26","light":0},"uk":{"bg":"#01040f","pri":"#cf142b","sec":"#ffffff","acc":"#00247d","cor":"#ffffff","card":"rgba(1, 4, 15, 0.65)","border":"rgba(207, 20, 43, 0.25)","drop":"#030a24","light":0},"japan":{"bg":"#080808","pri":"#bc002d","sec":"#8c8c8c","acc":"#ffffff","cor":"#ffffff","card":"rgba(8, 8, 8, 0.65)","border":"rgba(188, 0, 45, 0.25)","drop":"#141414","light":0},"brazil":{"bg":"#010c05","pri":"#fedd00","sec":"#009739","acc":"#012169","cor":"#fedd00","card":"rgba(1, 12, 5, 0.65)","border":"rgba(254, 221, 0, 0.25)","drop":"#03200e","light":0},"canada":{"bg":"#120202","pri":"#ff0000","sec":"#e6a8a8","acc":"#ffffff","cor":"#ffffff","card":"rgba(18, 2, 2, 0.65)","border":"rgba(255, 0, 0, 0.25)","drop":"#210707","light":0},"germany":{"bg":"#050505","pri":"#ffcc00","sec":"#d9a3a3","acc":"#dd0000","cor":"#ffcc00","card":"rgba(5, 5, 5, 0.65)","border":"rgba(255, 204, 0, 0.25)","drop":"#141414","light":0},"france":{"bg":"#02050d","pri":"#0050a1","sec":"#d99d9d","acc":"#ef4135","cor":"#ffffff","card":"rgba(2, 5, 13, 0.65)","border":"rgba(0, 80, 161, 0.25)","drop":"#050f24","light":0},"italy":{"bg":"#031206","pri":"#009246","sec":"#a3d9b5","acc":"#ce2b37","cor":"#ffffff","card":"rgba(3, 18, 6, 0.65)","border":"rgba(0, 146, 70, 0.25)","drop":"#05240c","light":0},"spain":{"bg":"#120902","pri":"#fabd00","sec":"#d9a3a3","acc":"#ad1519","cor":"#fabd00","card":"rgba(18, 9, 2, 0.65)","border":"rgba(250, 189, 0, 0.25)","drop":"#261505","light":0},"argentina":{"bg":"#030d17","pri":"#74acdf","sec":"#ffffff","acc":"#f6b426","cor":"#ffffff","card":"rgba(3, 13, 23, 0.65)","border":"rgba(116, 172, 223, 0.25)","drop":"#06192d","light":0},"australia":{"bg":"#010412","pri":"#00008b","sec":"#ffffff","acc":"#ff0000","cor":"#ffffff","card":"rgba(1, 4, 18, 0.65)","border":"rgba(0, 0, 139, 0.25)","drop":"#030e33","light":0},"mexico":{"bg":"#010d06","pri":"#006847","sec":"#ffffff","acc":"#c8102e","cor":"#ffffff","card":"rgba(1, 13, 6, 0.65)","border":"rgba(0, 104, 71, 0.25)","drop":"#032410","light":0},"southkorea":{"bg":"#080808","pri":"#cd2e3a","sec":"#ffffff","acc":"#0a5bc2","cor":"#ffffff","card":"rgba(8, 8, 8, 0.65)","border":"rgba(205, 46, 58, 0.25)","drop":"#141414","light":0},"southafrica":{"bg":"#020b06","pri":"#ffb81c","sec":"#ffffff","acc":"#e21836","cor":"#007a3d","card":"rgba(2, 11, 6, 0.65)","border":"rgba(0, 122, 61, 0.25)","drop":"#052410","light":0},"netherlands":{"bg":"#0d0102","pri":"#ae1c28","sec":"#ffffff","acc":"#21468b","cor":"#ffffff","card":"rgba(13, 1, 2, 0.65)","border":"rgba(174, 28, 40, 0.25)","drop":"#210508","light":0},"russia":{"bg":"#02050f","pri":"#0039a6","sec":"#ffffff","acc":"#d52b1e","cor":"#ffffff","card":"rgba(2, 5, 15, 0.65)","border":"rgba(0, 57, 166, 0.25)","drop":"#050f2b","light":0},"switzerland":{"bg":"#120202","pri":"#d52b1e","sec":"#ffffff","acc":"#ffffff","cor":"#ffffff","card":"rgba(18, 2, 2, 0.65)","border":"rgba(213, 43, 30, 0.25)","drop":"#240505","light":0},"sweden":{"bg":"#020a12","pri":"#fecc00","sec":"#ffffff","acc":"#006aa7","cor":"#fecc00","card":"rgba(2, 10, 18, 0.65)","border":"rgba(0, 106, 167, 0.25)","drop":"#051a2e","light":0},"portugal":{"bg":"#021207","pri":"#048343","sec":"#ffffff","acc":"#ff0000","cor":"#fedd00","card":"rgba(2, 18, 7, 0.65)","border":"rgba(4, 131, 67, 0.25)","drop":"#042610","light":0},"turkey":{"bg":"#120102","pri":"#e30a17","sec":"#ffffff","acc":"#ffffff","cor":"#ffffff","card":"rgba(18, 1, 2, 0.65)","border":"rgba(227, 10, 23, 0.25)","drop":"#260507","light":0},"saudiarabia":{"bg":"#000f07","pri":"#006C35","sec":"#ffffff","acc":"#ffffff","cor":"#ffffff","card":"rgba(0, 15, 7, 0.65)","border":"rgba(0, 108, 53, 0.25)","drop":"#022613","light":0},"singapore":{"bg":"#120102","pri":"#ef3340","sec":"#ffffff","acc":"#ffffff","cor":"#ffffff","card":"rgba(18, 1, 2, 0.65)","border":"rgba(239, 51, 64, 0.25)","drop":"#240508","light":0},"newzealand":{"bg":"#010412","pri":"#00247d","sec":"#ffffff","acc":"#cf142b","cor":"#ffffff","card":"rgba(1, 4, 18, 0.65)","border":"rgba(0, 36, 125, 0.25)","drop":"#030e33","light":0},"greece":{"bg":"#010a14","pri":"#0d5eaf","sec":"#ffffff","acc":"#ffffff","cor":"#ffffff","card":"rgba(1, 10, 20, 0.65)","border":"rgba(13, 94, 175, 0.25)","drop":"#03172d","light":0},"egypt":{"bg":"#0a0501","pri":"#c09300","sec":"#ffffff","acc":"#c8102e","cor":"#ffffff","card":"rgba(10, 5, 1, 0.65)","border":"rgba(192, 147, 0, 0.25)","drop":"#1f1003","light":0},"ireland":{"bg":"#010f05","pri":"#169b62","sec":"#ffffff","acc":"#ff883e","cor":"#ffffff","card":"rgba(1, 15, 5, 0.65)","border":"rgba(22, 155, 98, 0.25)","drop":"#03240e","light":0},"uae":{"bg":"#080102","pri":"#00732f","sec":"#ffffff","acc":"#ff0000","cor":"#ffffff","card":"rgba(8, 1, 2, 0.65)","border":"rgba(0, 115, 47, 0.25)","drop":"#140306","light":0},"light":{"bg":"#f8fafc","pri":"#0284c7","sec":"#475569","acc":"#e11d48","cor":"#16a34a","card":"rgba(255, 255, 255, 0.9)","border":"rgba(2, 132, 199, 0.22)","drop":"#f1f5f9","light":1}};

    function applyBlogThemeVars(themeId) {
        var id = THEME_PALETTES[themeId] ? themeId : 'matrix';
        var p = THEME_PALETTES[id] || THEME_PALETTES.matrix;
        var root = document.documentElement;
        var isLight = !!p.light;
        var priGlow = 'color-mix(in srgb, ' + p.pri + ' 32%, transparent)';
        var accGlow = 'color-mix(in srgb, ' + p.acc + ' 32%, transparent)';
        var borderCol = p.border || ('color-mix(in srgb, ' + p.pri + ' 20%, transparent)');
        var borderHover = 'color-mix(in srgb, ' + p.pri + ' 48%, transparent)';
        var cardBg = p.card || (isLight ? 'rgba(255, 255, 255, 0.88)' : ('color-mix(in srgb, ' + p.bg + ' 82%, #000000 18%)'));
        var cardHover = isLight ? 'rgba(255, 255, 255, 0.96)' : ('color-mix(in srgb, ' + p.bg + ' 72%, ' + p.pri + ' 6%)');
        var headerBg = isLight ? ('color-mix(in srgb, ' + p.bg + ' 92%, #ffffff)') : ('color-mix(in srgb, ' + p.bg + ' 90%, rgba(0,0,0,0.4))');
        var dropBg = p.drop || (isLight ? '#f8fafc' : p.bg);

        root.setAttribute('data-theme', id);
        root.setAttribute('data-theme-mode', isLight ? 'light' : 'dark');
        if (document.body) {
            document.body.setAttribute('data-theme', id);
            document.body.setAttribute('data-theme-mode', isLight ? 'light' : 'dark');
        }

        var vars = {
            '--bg-primary': p.bg,
            '--bg-color': p.bg,
            '--bg': p.bg,
            '--bg-card': cardBg,
            '--card-bg': cardBg,
            '--glass-bg': cardBg,
            '--bg-card-hover': cardHover,
            '--primary': p.pri,
            '--primary-glow': priGlow,
            '--secondary': p.sec,
            '--accent': p.acc,
            '--accent-glow': accGlow,
            '--correct': p.cor,
            '--success': p.cor,
            '--text': isLight ? '#1e293b' : '#e2e8f0',
            '--text-main': isLight ? '#0f172a' : '#f8fafc',
            '--text-heading': isLight ? '#0f172a' : '#ffffff',
            '--text-sub': isLight ? '#475569' : p.sec,
            '--dropdown-text': isLight ? '#0f172a' : '#f8fafc',
            '--dropdown-sub': isLight ? '#475569' : '#94a3b8',
            '--border': borderCol,
            '--glass-border': borderCol,
            '--border-hover': borderHover,
            '--dropdown-bg': dropBg,
            '--header-bg': headerBg
        };
        for (var k in vars) {
            root.style.setProperty(k, vars[k]);
        }
        try {
            var meta = document.querySelector('meta[name="theme-color"]');
            if (meta) meta.setAttribute('content', p.pri);
        } catch (e) {}
        return id;
    }

    var savedTheme = 'matrix';
    try {
        savedTheme = localStorage.getItem('typingDostTheme') || 'matrix';
    } catch (e) {}
    savedTheme = applyBlogThemeVars(savedTheme);

    window.TypingDostBlogTheme = {
        apply: applyBlogThemeVars,
        themes: BLOG_THEMES,
        palettes: THEME_PALETTES
    };

    document.addEventListener('DOMContentLoaded', function () {
        applyBlogThemeVars(savedTheme);

        var themeMenu = document.getElementById('theme-menu');
        var themeTrigger = document.getElementById('theme-trigger');
        var currentThemeIcon = document.getElementById('current-theme-icon');
        var currentThemeName = document.getElementById('current-theme-name');

        if (!themeMenu || !themeTrigger) return;

        function renderMenu(activeThemeId) {
            themeMenu.innerHTML = '';
            BLOG_THEMES.forEach(function (t) {
                var btn = document.createElement('button');
                btn.className = 'theme-item' + (t.id === activeThemeId ? ' active' : '');
                btn.setAttribute('data-theme', t.id);
                btn.type = 'button';
                btn.setAttribute('role', 'option');
                btn.setAttribute('aria-selected', t.id === activeThemeId ? 'true' : 'false');
                btn.innerHTML = '<span class="theme-item-icon">' + t.icon + '</span> <span class="theme-item-name">' + t.name + '</span>';
                themeMenu.appendChild(btn);

                if (t.id === activeThemeId) {
                    if (currentThemeIcon) currentThemeIcon.innerHTML = t.icon;
                    if (currentThemeName) currentThemeName.textContent = 'Theme';
                }
            });
        }

        renderMenu(savedTheme);

        themeTrigger.addEventListener('click', function (e) {
            e.stopPropagation();
            var isOpen = !themeMenu.classList.contains('hidden');
            themeMenu.classList.toggle('hidden');
            themeTrigger.setAttribute('aria-expanded', !isOpen ? 'true' : 'false');
            themeTrigger.classList.toggle('open', !isOpen);
        });

        themeMenu.addEventListener('click', function (e) {
            var btn = e.target.closest('.theme-item');
            if (!btn) return;
            e.stopPropagation();
            var chosen = btn.getAttribute('data-theme');
            savedTheme = applyBlogThemeVars(chosen);
            try {
                localStorage.setItem('typingDostTheme', savedTheme);
            } catch (err) {}

            renderMenu(savedTheme);
            themeMenu.classList.add('hidden');
            themeTrigger.setAttribute('aria-expanded', 'false');
            themeTrigger.classList.remove('open');
        });

        document.addEventListener('click', function (e) {
            if (!themeMenu.classList.contains('hidden') && !themeMenu.contains(e.target) && !themeTrigger.contains(e.target)) {
                themeMenu.classList.add('hidden');
                themeTrigger.setAttribute('aria-expanded', 'false');
                themeTrigger.classList.remove('open');
            }
        });
    });

    window.addEventListener('storage', function (e) {
        if (e.key === 'typingDostTheme' && e.newValue) {
            savedTheme = applyBlogThemeVars(e.newValue);
        }
    });
})();
