/**
 * 西舞鶴サウンドマップ - メインアプリケーション（Leaflet版）
 * Aptos-inspired Modern Design
 */

// ========================================
// 定数
// ========================================

// 西舞鶴の中心座標
const MAIZURU_CENTER = [35.4725, 135.3250];
const DEFAULT_ZOOM = 14;
const MIN_ZOOM = 12;
const MAX_ZOOM = 18;

// スクランブル用文字
const SCRAMBLE_CHARS = '!<>-_\\/[]{}—=+*^?#アイウエオカキクケコサシスセソ';

// ========================================
// スポットデータ（実際の座標）
// ========================================

const spotData = {
    'asashiro': {
        name: '朝代神社',
        type: 'shrine',
        icon: '⛩️',
        coordinates: [35.444059903446615, 135.3245409462399],
        description: {
            spring: {
                morning: '春の朝、朝代神社では鳥のさえずりと共に清々しい空気が流れます。参拝者の足音と鈴の音が響きます。',
                noon: '春の昼下がり、境内には穏やかな風が吹き、桜の花びらが舞い落ちる音が聞こえます。',
                evening: '春の夕暮れ、神社の鐘の音が西舞鶴の街に響き渡ります。'
            },
            summer: {
                morning: '夏の早朝、蝉の声が響き始める前の静寂な時間。涼しい風が木々を揺らします。',
                noon: '夏の盛り、蝉しぐれの中で参拝者が手を合わせる音が聞こえます。',
                evening: '夏の夕涼み、ヒグラシの声と共に一日が終わりを告げます。'
            },
            autumn: {
                morning: '秋の朝、落ち葉を踏む音と共に清らかな空気が漂います。',
                noon: '秋晴れの境内、紅葉の中を散策する人々の声が聞こえます。',
                evening: '秋の夕暮れ、虫の音と共に静かな時間が流れます。'
            },
            winter: {
                morning: '冬の朝、霜柱を踏む音と冷たい空気の中での参拝。',
                noon: '冬の澄んだ空気の中、絵馬が風に揺れる音が響きます。',
                evening: '冬の夕暮れ、早い日没と共に神社は静けさに包まれます。'
            }
        }
    },
    'keirinji': {
        name: '桂林寺',
        type: 'temple',
        icon: '🏛️',
        coordinates: [35.44688813962744, 135.3229343831112],
        description: {
            spring: {
                morning: '春の朝、桂林寺の鐘の音が街に響きます。鳥のさえずりと読経の声。',
                noon: '春の昼、穏やかな風と共に線香の香りが漂う境内。',
                evening: '春の夕暮れ、夕勤の鐘と共に一日が終わります。'
            },
            summer: {
                morning: '夏の早朝勤行、涼しい本堂での読経の声。',
                noon: '夏の境内、蝉の声の中で参拝者が静かに祈りを捧げます。',
                evening: '夏の夕涼み、風鈴の音と虫の声が響きます。'
            },
            autumn: {
                morning: '秋の朝勤、澄んだ空気の中での読経。',
                noon: '秋の境内、紅葉と共に静かな時間が流れます。',
                evening: '秋の夕暮れ、鐘の音が紅葉の中に響きます。'
            },
            winter: {
                morning: '冬の厳しい朝、凛とした空気の中での読経。',
                noon: '冬の日差しの中、参拝者の祈りの声。',
                evening: '冬の早い夕暮れ、鐘の音が冷たい空気に響きます。'
            }
        }
    },
    'enryuji': {
        name: '円隆寺',
        type: 'temple',
        icon: '🏛️',
        coordinates: [35.4433547328836, 135.3240489040285],
        description: {
            spring: {
                morning: '春の朝、円隆寺の境内に鳥のさえずりが響きます。',
                noon: '春の昼下がり、花の香りと共に穏やかな時間。',
                evening: '春の夕暮れ、夕陽に照らされた本堂と鐘の音。'
            },
            summer: {
                morning: '夏の早朝、涼しい境内での静かな祈りの時間。',
                noon: '夏の盛り、木陰で涼を取る参拝者の声。',
                evening: '夏の夕涼み、境内に響く虫の声。'
            },
            autumn: {
                morning: '秋の朝露、静かな境内での祈りの時間。',
                noon: '秋晴れの境内、紅葉狩りを楽しむ人々。',
                evening: '秋の夕暮れ、落ち葉の上を歩く足音。'
            },
            winter: {
                morning: '冬の朝、雪化粧した境内の静寂。',
                noon: '冬の日差しの中、参拝者の祈りの声。',
                evening: '冬の夕暮れ、鐘の音が雪に吸い込まれていきます。'
            }
        }
    },
    'daini-futo': {
        name: '第二埠頭',
        type: 'port',
        icon: '⚓',
        coordinates: [35.45481481907271, 135.32198170152412],
        description: {
            spring: {
                morning: '春の朝、漁船が出港する音と海鳥の鳴き声。',
                noon: '春の昼、賑やかな港の活気と波の音。',
                evening: '春の夕暮れ、帰港する船と夕陽の中の港。'
            },
            summer: {
                morning: '夏の早朝、涼しい海風と共に漁船が出港。',
                noon: '夏の港、観光客の声と波しぶきの音。',
                evening: '夏の夕涼み、港に吹く潮風と船の汽笛。'
            },
            autumn: {
                morning: '秋の朝、澄んだ空気の中での港の営み。',
                noon: '秋晴れの港、穏やかな波の音。',
                evening: '秋の夕暮れ、夕陽に染まる港の風景と音。'
            },
            winter: {
                morning: '冬の朝、厳しい寒さの中での漁師たちの声。',
                noon: '冬の港、静かな波の音と海鳥の声。',
                evening: '冬の夕暮れ、早い日没と共に静まる港。'
            }
        }
    },
    'kokusai-futo': {
        name: '国際埠頭',
        type: 'port',
        icon: '🚢',
        coordinates: [35.47163144709993, 135.3317138179421],
        description: {
            spring: {
                morning: '春の朝、国際埠頭に停泊する大型船と港の活気。',
                noon: '春の昼、荷役作業の音と海からの風。',
                evening: '春の夕暮れ、出港する船の汽笛が響きます。'
            },
            summer: {
                morning: '夏の早朝、大型船の入港と港湾作業の音。',
                noon: '夏の港、フェリーの汽笛と乗客の声。',
                evening: '夏の夕暮れ、ライトアップされた埠頭の雰囲気。'
            },
            autumn: {
                morning: '秋の朝、澄んだ空気の中での港の風景と音。',
                noon: '秋の国際埠頭、穏やかな海と船の音。',
                evening: '秋の夕暮れ、夕陽に照らされた大型船。'
            },
            winter: {
                morning: '冬の朝、冷たい海風と共に港が動き出します。',
                noon: '冬の港、静かな波と船の音。',
                evening: '冬の夕暮れ、イルミネーションと船の灯り。'
            }
        }
    },
    'tango-railway': {
        name: '西舞鶴駅（京都丹後鉄道）',
        type: 'railway',
        icon: '🚃',
        coordinates: [35.44199968498469, 135.33074777507557],
        description: {
            spring: {
                morning: '春の朝、通勤通学の乗客で賑わう西舞鶴駅。',
                noon: '春の昼、のどかな列車の走行音と踏切の音。',
                evening: '春の夕暮れ、帰宅ラッシュの駅のアナウンス。'
            },
            summer: {
                morning: '夏の早朝、観光客で賑わう丹後鉄道。',
                noon: '夏の昼、冷房の効いた車内と車窓からの海の眺め。',
                evening: '夏の夕暮れ、夕陽を背に走る列車の音。'
            },
            autumn: {
                morning: '秋の朝、紅葉シーズンの観光列車。',
                noon: '秋晴れの中を走る列車、車窓からの絶景。',
                evening: '秋の夕暮れ、紅葉の中を走る列車の音。'
            },
            winter: {
                morning: '冬の朝、雪景色の中を走る列車。',
                noon: '冬の昼、暖かい車内から見る雪景色。',
                evening: '冬の夕暮れ、早い日没の中を走る列車の灯り。'
            }
        }
    }
};

const seasonNames = {
    spring: '春',
    summer: '夏',
    autumn: '秋',
    winter: '冬'
};

const timeNames = {
    morning: '朝',
    noon: '昼',
    evening: '晩'
};

// ========================================
// アプリケーション状態
// ========================================

const state = {
    currentSeason: 'spring',
    currentTime: 'morning',
    currentSpot: null,
    isPlaying: false,
    audio: null,
    audioContext: null,
    analyser: null,
    animationId: null,
    map: null,
    markers: {}
};

// ========================================
// DOM要素
// ========================================

let elements = {};

// ========================================
// 初期化
// ========================================

function init() {
    elements = {
        seasonButtons: document.querySelectorAll('[data-season]'),
        timeButtons: document.querySelectorAll('[data-time]'),
        audioPanel: document.getElementById('audioPanel'),
        spotName: document.getElementById('spotName'),
        spotMeta: document.getElementById('spotMeta'),
        closePanel: document.getElementById('closePanel'),
        playBtn: document.getElementById('playBtn'),
        progress: document.getElementById('progress'),
        currentTime: document.getElementById('currentTime'),
        duration: document.getElementById('duration'),
        volumeSlider: document.getElementById('volumeSlider'),
        visualizer: document.getElementById('visualizer'),
        audioDescription: document.getElementById('audioDescription'),
        zoomIn: document.getElementById('zoomIn'),
        zoomOut: document.getElementById('zoomOut'),
        zoomReset: document.getElementById('zoomReset'),
        filterCode: document.getElementById('filterCode'),
        title: document.querySelector('[data-scramble]')
    };

    initMap();
    setupEventListeners();
    updateSeasonTheme();
    updateFilterCode();
    initAudioContext();

    // タイトルスクランブルエフェクト
    if (elements.title) {
        setTimeout(() => {
            scrambleText(elements.title, elements.title.textContent);
        }, 500);
    }
}

// ========================================
// Leafletマップ初期化
// ========================================

function initMap() {
    // マップを作成
    state.map = L.map('map', {
        center: MAIZURU_CENTER,
        zoom: DEFAULT_ZOOM,
        minZoom: MIN_ZOOM,
        maxZoom: MAX_ZOOM,
        zoomControl: false,
        attributionControl: true
    });

    // OpenStreetMapタイル（地形図風）
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(state.map);

    // マーカーを追加
    addMarkers();
}

// ========================================
// カスタムマーカー追加
// ========================================

function addMarkers() {
    Object.entries(spotData).forEach(([spotId, spot]) => {
        // カスタムアイコンを作成
        const iconHtml = `
            <div class="custom-marker">
                <div class="marker-pulse"></div>
                <div class="marker-icon-wrapper ${spot.type}">
                    ${spot.icon}
                </div>
            </div>
        `;

        const customIcon = L.divIcon({
            html: iconHtml,
            className: 'custom-marker-container',
            iconSize: [50, 60],
            iconAnchor: [25, 60],
            popupAnchor: [0, -60]
        });

        // マーカーを作成
        const marker = L.marker(spot.coordinates, { icon: customIcon })
            .addTo(state.map);

        // ポップアップを設定
        marker.on('click', () => {
            openSpotPopup(spotId, spot, marker);
        });

        state.markers[spotId] = marker;
    });
}

// ========================================
// ポップアップ表示
// ========================================

function openSpotPopup(spotId, spot, marker) {
    const description = spot.description[state.currentSeason]?.[state.currentTime] || 'この組み合わせの音源は準備中です。';

    const popupContent = `
        <div class="popup-content">
            <div class="popup-header">
                <span class="popup-icon">${spot.icon}</span>
                <span class="popup-title">${spot.name}</span>
            </div>
            <div class="popup-meta">${seasonNames[state.currentSeason]} / ${timeNames[state.currentTime]}</div>
            <div class="popup-description">${description}</div>
            <button class="popup-play-btn" onclick="selectSpot('${spotId}')">
                ▶ 音を聴く
            </button>
        </div>
    `;

    marker.bindPopup(popupContent, {
        maxWidth: 280,
        minWidth: 220
    }).openPopup();
}

// ========================================
// イベントリスナー
// ========================================

function setupEventListeners() {
    // 季節フィルター
    elements.seasonButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            elements.seasonButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.currentSeason = btn.dataset.season;
            updateSeasonTheme();
            updateFilterCode();
            updateCurrentSpot();
        });
    });

    // 時間帯フィルター
    elements.timeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            elements.timeButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.currentTime = btn.dataset.time;
            updateFilterCode();
            updateCurrentSpot();
        });
    });

    // パネル閉じる
    elements.closePanel.addEventListener('click', closeAudioPanel);

    // 再生ボタン
    elements.playBtn.addEventListener('click', togglePlay);

    // ボリューム
    elements.volumeSlider.addEventListener('input', updateVolume);

    // プログレスバークリック
    document.querySelector('.progress-bar').addEventListener('click', seekAudio);

    // カスタムズームコントロール
    elements.zoomIn.addEventListener('click', () => {
        state.map.zoomIn();
    });

    elements.zoomOut.addEventListener('click', () => {
        state.map.zoomOut();
    });

    elements.zoomReset.addEventListener('click', () => {
        state.map.setView(MAIZURU_CENTER, DEFAULT_ZOOM);
    });
}

// ========================================
// 季節テーマ
// ========================================

function updateSeasonTheme() {
    document.body.className = state.currentSeason;
}

// ========================================
// フィルターコード表示
// ========================================

function updateFilterCode() {
    if (elements.filterCode) {
        const newValue = `${state.currentSeason}.${state.currentTime}`;
        scrambleText(elements.filterCode, newValue, 8);
    }
}

// ========================================
// テキストスクランブルエフェクト
// ========================================

function scrambleText(element, finalText, iterations = 15) {
    let iteration = 0;
    const originalText = finalText;

    const interval = setInterval(() => {
        element.textContent = originalText
            .split('')
            .map((char, index) => {
                if (index < iteration) {
                    return originalText[index];
                }
                if (char === ' ' || char === '.' || char === '/') {
                    return char;
                }
                return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
            })
            .join('');

        if (iteration >= originalText.length) {
            clearInterval(interval);
        }

        iteration += 1 / 3;
    }, 30);
}

// ========================================
// スポット選択
// ========================================

function selectSpot(spotId) {
    const spot = spotData[spotId];
    if (!spot) return;

    // ポップアップを閉じる
    state.map.closePopup();

    state.currentSpot = spotId;
    updateAudioPanel(spot);
    showAudioPanel();

    // マーカーの位置にパン
    state.map.panTo(spot.coordinates);
}

// グローバル関数として公開
window.selectSpot = selectSpot;

function updateCurrentSpot() {
    if (state.currentSpot) {
        const spot = spotData[state.currentSpot];
        if (spot) {
            updateAudioPanel(spot);
        }
    }
}

// ========================================
// オーディオパネル
// ========================================

function updateAudioPanel(spot) {
    elements.spotName.textContent = spot.name;
    elements.spotMeta.textContent = `${seasonNames[state.currentSeason]} / ${timeNames[state.currentTime]}`;

    const description = spot.description[state.currentSeason]?.[state.currentTime];
    elements.audioDescription.textContent = description || 'この組み合わせの音源は準備中です。';

    // 再生中の場合は停止
    if (state.isPlaying) {
        stopAudio();
    }

    // プログレスをリセット
    elements.progress.style.width = '0%';
    elements.currentTime.textContent = '0:00';
    elements.duration.textContent = '0:00';
}

function showAudioPanel() {
    elements.audioPanel.classList.remove('hidden');
}

function closeAudioPanel() {
    elements.audioPanel.classList.add('hidden');
    stopAudio();
    state.currentSpot = null;
}

// ========================================
// オーディオ制御
// ========================================

function initAudioContext() {
    try {
        state.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        state.analyser = state.audioContext.createAnalyser();
        state.analyser.fftSize = 256;
    } catch (e) {
        console.log('Web Audio API is not supported');
    }
}

function togglePlay() {
    if (state.isPlaying) {
        pauseAudio();
    } else {
        playAudio();
    }
}

function playAudio() {
    // デモ用：実際の音源がない場合はデモモードで動作
    if (!state.audio) {
        startDemoVisualization();
        state.isPlaying = true;
        elements.playBtn.classList.add('playing');
        simulateProgress();
        return;
    }

    if (state.audioContext.state === 'suspended') {
        state.audioContext.resume();
    }

    state.audio.play();
    state.isPlaying = true;
    elements.playBtn.classList.add('playing');
    startVisualization();
}

function pauseAudio() {
    if (state.audio) {
        state.audio.pause();
    }
    state.isPlaying = false;
    elements.playBtn.classList.remove('playing');
    stopVisualization();
}

function stopAudio() {
    if (state.audio) {
        state.audio.pause();
        state.audio.currentTime = 0;
    }
    state.isPlaying = false;
    elements.playBtn.classList.remove('playing');
    stopVisualization();

    if (state.demoInterval) {
        clearInterval(state.demoInterval);
        state.demoInterval = null;
    }
}

function updateVolume() {
    const volume = elements.volumeSlider.value / 100;
    if (state.audio) {
        state.audio.volume = volume;
    }
}

function seekAudio(e) {
    const bar = e.currentTarget;
    const clickX = e.offsetX;
    const width = bar.offsetWidth;
    const percent = clickX / width;

    if (state.audio) {
        state.audio.currentTime = percent * state.audio.duration;
    }
}

// ========================================
// デモ用プログレス
// ========================================

function simulateProgress() {
    let progress = 0;
    const duration = 120; // 2分のデモ

    elements.duration.textContent = formatTime(duration);

    state.demoInterval = setInterval(() => {
        if (!state.isPlaying) return;

        progress += 0.5;
        if (progress >= duration) {
            progress = 0;
            stopAudio();
            return;
        }

        const percent = (progress / duration) * 100;
        elements.progress.style.width = `${percent}%`;
        elements.currentTime.textContent = formatTime(progress);
    }, 500);
}

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// ========================================
// ビジュアライザー
// ========================================

function startVisualization() {
    const canvas = elements.visualizer;
    const ctx = canvas.getContext('2d');
    const bufferLength = state.analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    canvas.width = canvas.offsetWidth * 2;
    canvas.height = canvas.offsetHeight * 2;

    function draw() {
        state.animationId = requestAnimationFrame(draw);
        state.analyser.getByteFrequencyData(dataArray);

        ctx.fillStyle = 'rgba(10, 10, 10, 0.4)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const barWidth = (canvas.width / bufferLength) * 2.5;
        let x = 0;

        for (let i = 0; i < bufferLength; i++) {
            const barHeight = (dataArray[i] / 255) * canvas.height;

            const gradient = ctx.createLinearGradient(0, canvas.height - barHeight, 0, canvas.height);
            gradient.addColorStop(0, getAccentColor());
            gradient.addColorStop(1, '#7c3aed');

            ctx.fillStyle = gradient;
            ctx.fillRect(x, canvas.height - barHeight, barWidth, barHeight);

            x += barWidth + 1;
        }
    }

    draw();
}

function startDemoVisualization() {
    const canvas = elements.visualizer;
    const ctx = canvas.getContext('2d');

    canvas.width = canvas.offsetWidth * 2;
    canvas.height = canvas.offsetHeight * 2;

    const bars = 64;
    const barWidth = canvas.width / bars;

    function draw() {
        if (!state.isPlaying) return;

        state.animationId = requestAnimationFrame(draw);

        ctx.fillStyle = 'rgba(10, 10, 10, 0.3)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        for (let i = 0; i < bars; i++) {
            const baseHeight = Math.sin(Date.now() / 500 + i / 5) * 30 + 50;
            const randomFactor = Math.random() * 30;
            const barHeight = (baseHeight + randomFactor) * (canvas.height / 150);

            const gradient = ctx.createLinearGradient(0, canvas.height - barHeight, 0, canvas.height);
            gradient.addColorStop(0, getAccentColor());
            gradient.addColorStop(1, '#7c3aed');

            ctx.fillStyle = gradient;
            ctx.fillRect(i * barWidth, canvas.height - barHeight, barWidth - 2, barHeight);
        }
    }

    draw();
}

// 季節に応じたアクセントカラーを取得
function getAccentColor() {
    const colors = {
        spring: '#f472b6',
        summer: '#22d3ee',
        autumn: '#fb923c',
        winter: '#94a3b8'
    };
    return colors[state.currentSeason] || '#00d4aa';
}

function stopVisualization() {
    if (state.animationId) {
        cancelAnimationFrame(state.animationId);
        state.animationId = null;
    }

    const canvas = elements.visualizer;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

// ========================================
// 起動
// ========================================

document.addEventListener('DOMContentLoaded', init);
