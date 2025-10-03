// 색상 테마 데이터
const colorThemes = {
    '따뜻한 가을': ['#D2691E', '#CD853F', '#DEB887', '#F4A460', '#BC8F8F'],
    '시원한 바다': ['#4682B4', '#5F9EA0', '#87CEEB', '#B0E0E6', '#E0F6FF'],
    '고급스러운': ['#2F4F4F', '#708090', '#C0C0C0', '#B8860B', '#8B4513'],
    '활기찬 여름': ['#FF6347', '#FF8C00', '#FFD700', '#ADFF2F', '#00CED1'],
    '차분한 명상': ['#E6E6FA', '#D8BFD8', '#DDA0DD', '#9370DB', '#8A2BE2'],
    '미래적인': ['#000080', '#4169E1', '#00BFFF', '#1E90FF', '#87CEFA'],
    '자연 숲': ['#228B22', '#32CD32', '#90EE90', '#98FB98', '#F0FFF0'],
    '따뜻한 석양': ['#FF4500', '#FF6347', '#FFA500', '#FFD700', '#FFFFE0'],
    '로맨틱': ['#FF69B4', '#FFB6C1', '#FFC0CB', '#FFCCCB', '#FFF0F5'],
    '모던 그레이': ['#2F2F2F', '#696969', '#A9A9A9', '#D3D3D3', '#F5F5F5']
};

// 제안 태그 데이터
const suggestions = [
    { emoji: '🍂', text: '따뜻한 가을 분위기' },
    { emoji: '🌊', text: '시원한 바다' },
    { emoji: '💎', text: '고급스러운 브랜드' },
    { emoji: '☀️', text: '활기찬 여름' },
    { emoji: '🧘', text: '차분한 명상' },
    { emoji: '🚀', text: '미래적인 기술' }
];

// DOM 요소
const promptInput = document.getElementById('promptInput');
const generateBtn = document.getElementById('generateBtn');
const paletteContainer = document.getElementById('paletteContainer');
const paletteTitle = document.getElementById('paletteTitle');
const palette = document.getElementById('palette');
const toast = document.getElementById('toast');
const suggestionsContainer = document.getElementById('suggestions');
const copyAllBtn = document.getElementById('copyAllBtn');
const saveBtn = document.getElementById('saveBtn');
const regenerateBtn = document.getElementById('regenerateBtn');

// 초기화
function init() {
    renderSuggestions();
    setupEventListeners();
    showWelcomeMessage();
}

// 제안 태그 렌더링
function renderSuggestions() {
    suggestionsContainer.innerHTML = suggestions.map(s => 
        `<div class="suggestion-tag" onclick="setPrompt('${s.text}')">${s.emoji} ${s.text.split(' ')[0]}</div>`
    ).join('');
}

// 이벤트 리스너 설정
function setupEventListeners() {
    generateBtn.addEventListener('click', generatePalette);
    copyAllBtn.addEventListener('click', copyAllColors);
    saveBtn.addEventListener('click', savePalette);
    regenerateBtn.addEventListener('click', generatePalette);
    
    promptInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') generatePalette();
    });
}

// 프롬프트 설정
function setPrompt(text) {
    promptInput.value = text;
}

// 팔레트 생성
function generatePalette() {
    const prompt = promptInput.value.trim();
    
    if (!prompt) {
        showToast('프롬프트를 입력해주세요! 🎨', 'error');
        return;
    }

    generateBtn.disabled = true;
    generateBtn.innerHTML = '🤖 생성 중...';

    // AI 생성 시뮬레이션
    setTimeout(() => {
        const colors = generateAIColors(prompt);
        displayPalette(colors, prompt);
        generateBtn.disabled = false;
        generateBtn.innerHTML = '✨ 생성하기';
        
        savePaletteToHistory(prompt, colors);
    }, 1500);
}

// AI 색상 생성
function generateAIColors(prompt) {
    const keywords = prompt.toLowerCase();
    let baseColors = [];
    
    if (keywords.includes('가을') || keywords.includes('따뜻')) {
        baseColors = colorThemes['따뜻한 가을'];
    } else if (keywords.includes('바다') || keywords.includes('시원') || keywords.includes('파랑')) {
        baseColors = colorThemes['시원한 바다'];
    } else if (keywords.includes('고급') || keywords.includes('럭셔리') || keywords.includes('브랜드')) {
        baseColors = colorThemes['고급스러운'];
    } else if (keywords.includes('여름') || keywords.includes('활기') || keywords.includes('밝은')) {
        baseColors = colorThemes['활기찬 여름'];
    } else if (keywords.includes('명상') || keywords.includes('차분') || keywords.includes('보라')) {
        baseColors = colorThemes['차분한 명상'];
    } else if (keywords.includes('미래') || keywords.includes('기술') || keywords.includes('SF')) {
        baseColors = colorThemes['미래적인'];
    } else if (keywords.includes('자연') || keywords.includes('숲') || keywords.includes('초록')) {
        baseColors = colorThemes['자연 숲'];
    } else if (keywords.includes('석양') || keywords.includes('노을')) {
        baseColors = colorThemes['따뜻한 석양'];
    } else if (keywords.includes('로맨틱') || keywords.includes('분홍') || keywords.includes('사랑')) {
        baseColors = colorThemes['로맨틱'];
    } else if (keywords.includes('모던') || keywords.includes('그레이') || keywords.includes('심플')) {
        baseColors = colorThemes['모던 그레이'];
    } else {
        baseColors = generateRandomColors();
    }

    return baseColors.map(color => adjustColor(color));
}

// 랜덤 색상 생성
function generateRandomColors() {
    const colors = [];
    const hue = Math.random() * 360;
    
    for (let i = 0; i < 5; i++) {
        const h = (hue + (i * 30)) % 360;
        const s = 60 + Math.random() * 40;
        const l = 40 + Math.random() * 40;
        colors.push(hslToHex(h, s, l));
    }
    return colors;
}

// 색상 조정
function adjustColor(hexColor) {
    const rgb = hexToRgb(hexColor);
    const adjustment = () => Math.floor((Math.random() - 0.5) * 30);
    
    const newRgb = {
        r: Math.max(0, Math.min(255, rgb.r + adjustment())),
        g: Math.max(0, Math.min(255, rgb.g + adjustment())),
        b: Math.max(0, Math.min(255, rgb.b + adjustment()))
    };
    
    return rgbToHex(newRgb.r, newRgb.g, newRgb.b);
}

// 팔레트 표시
function displayPalette(colors, prompt) {
    paletteTitle.textContent = `"${prompt}" 테마 색상 팔레트`;
    palette.innerHTML = '';

    colors.forEach(color => {
        const colorCard = document.createElement('div');
        colorCard.className = 'color-card';
        colorCard.style.backgroundColor = color;
        colorCard.onclick = () => copyColor(color);

        const colorInfo = document.createElement('div');
        colorInfo.className = 'color-info';
        colorInfo.textContent = color.toUpperCase();

        colorCard.appendChild(colorInfo);
        palette.appendChild(colorCard);
    });

    paletteContainer.style.display = 'block';
}

// 색상 복사
function copyColor(color) {
    navigator.clipboard.writeText(color);
    showToast(`${color.toUpperCase()} 복사됨! 📋`);
}

// 전체 색상 복사
function copyAllColors() {
    const colors = Array.from(document.querySelectorAll('.color-card')).map(card => 
        rgbToHex(...card.style.backgroundColor.match(/\d+/g).map(Number))
    );
    const colorString = colors.join(', ');
    navigator.clipboard.writeText(colorString);
    showToast('모든 색상이 복사되었어요! 🎨');
}

// 팔레트 저장
function savePalette() {
    const colors = Array.from(document.querySelectorAll('.color-card')).map(card => 
        rgbToHex(...card.style.backgroundColor.match(/\d+/g).map(Number))
    );
    const prompt = promptInput.value;
    
    const paletteData = {
        prompt: prompt,
        colors: colors,
        timestamp: new Date().toISOString()
    };

    const saved = JSON.parse(localStorage.getItem('savedPalettes') || '[]');
    saved.unshift(paletteData);
    localStorage.setItem('savedPalettes', JSON.stringify(saved.slice(0, 10)));
    
    showToast('팔레트가 저장되었어요! 💾');
}

// 히스토리 저장
function savePaletteToHistory(prompt, colors) {
    const history = JSON.parse(localStorage.getItem('paletteHistory') || '[]');
    history.unshift({ prompt, colors, timestamp: Date.now() });
    localStorage.setItem('paletteHistory', JSON.stringify(history.slice(0, 20)));
}

// 토스트 메시지
function showToast(message, type = 'success') {
    toast.textContent = message;
    toast.className = `toast show ${type}`;
    
    setTimeout(() => {
        toast.className = 'toast';
    }, 3000);
}

// 환영 메시지
function showWelcomeMessage() {
    setTimeout(() => {
        showToast('색상 팔레트 생성기에 오신 걸 환영해요! 🎨✨');
    }, 1000);
}

// 유틸리티 함수들
function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : null;
}

function rgbToHex(r, g, b) {
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

function hslToHex(h, s, l) {
    s /= 100;
    l /= 100;
    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs((h / 60) % 2 - 1));
    const m = l - c/2;
    let r = 0, g = 0, b = 0;

    if (0 <= h && h < 60) {
        r = c; g = x; b = 0;
    } else if (60 <= h && h < 120) {
        r = x; g = c; b = 0;
    } else if (120 <= h && h < 180) {
        r = 0; g = c; b = x;
    } else if (180 <= h && h < 240) {
        r = 0; g = x; b = c;
    } else if (240 <= h && h < 300) {
        r = x; g = 0; b = c;
    } else if (300 <= h && h < 360) {
        r = c; g = 0; b = x;
    }
    r = Math.round((r + m) * 255);
    g = Math.round((g + m) * 255);
    b = Math.round((b + m) * 255);

    return rgbToHex(r, g, b);
}

// 앱 초기화
init();
