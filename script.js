// CSS 3D Vortex generator (replaces canvas particle vortex)
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
let showFavorites = false;
let gameInterval;
let bars = [];
let score = 0;
let currentQuery = '';
const tracks = [
    { title: "Я в таблетках я в таблетках", artist: "GGGmramor" },
    { title: "Рехаб", artist: "GGGmramor" },
    { title: "Moron - Scarface", artist: "Moron" },
    { title: "это я красивый", artist: "uglystephan" },
    { title: "GLO (Bonus Track)", artist: "uglystephan" },
    { title: "Caramel", artist: "Scally Milano" },
    { title: "В меру/Я лучше", artist: "PHARAOH" },
    { title: "Раковая выхухоль - Страшный сон", artist: "Раковая Выхухоль" },
    { title: "Nn", artist: "Radik" },
    { title: "ФРЭНК - Саня (Speed Up)", artist: "ФРЭНК" },
    { title: "ink street 101 - ууу ууу", artist: "ink street 101" },
    { title: "Various types of ads X AlohaDance", artist: "Various Artists" },
    { title: "alex g - sometimes (intro looped slowed)", artist: "Alex G" },
    { title: "Bugs And Humans (slowed)", artist: "King Gizzard & The Lizard Wizard" },
    { title: "Various Types Of Ads", artist: "Loli in early 20s" },
    { title: "ink street 101 - без тебя", artist: "ink street 101" },
    { title: "dota freestyle (prod. shadowraze)", artist: "Various Artists" },
    { title: "Саня", artist: "ФРЭНК" },
    { title: "Раковая Выхухоль - Научи меня курить", artist: "Раковая Выхухоль" },
    { title: "НФС", artist: "Раковая Выхухоль & Куда пропала Элис?" },
    { title: "на полу", artist: "ink street 101" },
    { title: "Характер", artist: "Radik" },
    { title: "молчу", artist: "murasame" },
    { title: "Антарктика", artist: "Radik" },
    { title: "Страшный сон 2", artist: "Radik" },
    { title: "мило материшься", artist: "volhey" },
    { title: "I Am Cute", artist: "LIL MORTY" },
    { title: "apathy", artist: "mapt0v" },
    { title: "okay okay (prod yungstxxzy) НА ВСЕХ ПЛОЩАДКАХ", artist: "mapt0v #ублюдки" },
    { title: "фенибут 2.0 speed up", artist: "mapt0v" },
    { title: "Я лучше буду так", artist: "mapt0v" },
    { title: "(Krasavitsa (Remix)) ANGUISH, влад пиво, ЯРЧЕ СОЛНЦА, ily - Krasavitsa (Remix)", artist: "Ramzes" },
    { title: "KRISTIEE ft mapt0v - Suka (prod. junoes)", artist: "KRISTIEE" },
    { title: "и я дрочу в 4 30", artist: "krisisisi" },
    { title: "Yung Trappa - I039m Different freestyle", artist: "heads" },
    { title: "ЯПАПИН 2", artist: "kwencyyy" },
    { title: "Shadowraze - Mode Alohadance", artist: "Ghost" },
    { title: "Сайт", artist: "Radik" },
    { title: "Сайт - Sped Up", artist: "Radik" },
    { title: "Понимаю", artist: "Radik" },
    { title: "Тело", artist: "Radik" },
    { title: "Молчу", artist: "Radik" },
    { title: "Друг", artist: "Radik" },
    { title: "Всё нормально", artist: "Radik" },
    { title: "Я не хочу", artist: "Radik" },
    { title: "На краю", artist: "Radik" },
    { title: "Пустота", artist: "Radik" },
    { title: "Один", artist: "Radik" },
    { title: "Тень", artist: "Radik" },
    { title: "Сон", artist: "Radik" },
    { title: "Город", artist: "Radik" },
    { title: "AQUAKEY - Feet & Latex", artist: "AQUAKEY" },
    { title: "Rae Sremmurd - Black Beatles (feat. Gucci Mane)", artist: "Rae Sremmurd" },
    { title: "фенибут", artist: "mapt0v" },
    { title: "let me know (I wonder why freestyle) [prod. nick mira]", artist: "Juice WRLD" },
    { title: "Мои глаза сияют", artist: "Locked23" },
    { title: "FOREVER YOUNG x XXXTENTACION (mashup)", artist: "Various Artists" },
    { title: "чёрный шёлк", artist: "3umph & dope17" },
    { title: "radik - грусть&радость (normal speed)", artist: "Radik" },
    { title: "толпы", artist: "madk1d" },
    { title: "With My Hoe Remix - Katozaii", artist: "swords" },
    { title: "Кузнецкий сквад - Сквад", artist: "Влад Остапов" },
    { title: "Кузнецкий сквад - Люблю", artist: "Влад Остапов" },
    { title: "Наскар", artist: "Kuznetsky Squad/Fedorer" },
    { title: "Я тебя не знаю", artist: "Kuznetsky Squad" },
    { title: "high off a pill", artist: "aj" },
    { title: "radik - swag (feat. marierose)", artist: "Radik" },
    { title: "Zavtra", artist: "Radik" },
    { title: "Cup&Glock (feat. Lil Morty)", artist: "Radik" },
    { title: "Viola", artist: "Radik" },
    { title: "Boolymon (feat. Lil Flash$)", artist: "Radik" },
    { title: "AMIRI (Speed Up)", artist: "Radik" },
    { title: "AMIRI (prod. sebxtc)", artist: "Radik" },
    { title: "кузнецкий движ федорер шин", artist: "Леря Пуффыстик" },
    { title: "fleurnothappy - hermaeus mora prod @cl6udly", artist: "fleurnothappy" },
    { title: "naz", artist: "kyuuriq" },
    { title: "Инкассатор vanished by canwe5uck.mp3", artist: "painwyou" },
    { title: "стиль это я + vanished", artist: "santana kant" },
    { title: "BUSHIDO ZHO x SODA LUV - Коми (Komi)", artist: "trappinalldayrussia" },
    { title: "yung trappa - dope (remix) (Timmitheboy + Ganjavvs300 + Ppk2kkk)", artist: "bladexxd" },
    { title: "Кузнецкий Сквад - Ты знаешь", artist: "uncoil" },
    { title: "mirrors demo", artist: "overtonight throwaways, overtonight" },
    { title: "виски с молоком", artist: "соня абрикосова" },
    { title: "BOYS DON'T CRY", artist: "GONE.Fludd" },
    { title: "CHILL", artist: "GONE.Fludd" },
    { title: "OVERHEAVEN", artist: "GONE.Fludd" },
    { title: "Nope your too late i already died", artist: "wifieskeleton" },
    { title: "Пожалуйста, только не домой", artist: "Автоспорт" },
    { title: "Alex G- Race", artist: "Alex G" },
    { title: "《Мне нравиться то как ты пытаешься...Красавица мёртвая красавица..》|Ярче солнца- красавица HARDSTYLE", artist: "nerI" },
    { title: "i hate you", artist: "h4rtbrkr" },
    { title: "Blessed (p. teen leno)", artist: "tora" },
    { title: "MAYOT - 4(Speed Up)", artist: "@piercing" },
    { title: "FACE-ненавижу всех людей", artist: "astralovv" },
    { title: "ЯПАПИН - by ecpo", artist: "Ecpo" },
    { title: "Секс Деньги Наркотики", artist: "SCALLY MILANO" },
    { title: "Дофамин (feat. 163ONMYNECK)", artist: "SCALLY MILANO" },
    { title: "Недоволен", artist: "SCALLY MILANO" },
    { title: "MORTY MORT & PHARAOH - BAPE (Prod. by SOUTHGARDEN)", artist: "LIL MORTY" },
    { title: "темный принц - трон", artist: "komeeyuke" },
    { title: "заебало", artist: "dabbackwood & volhey" },
    { title: "rustholic", artist: "dailykey" },
    { title: "Miraidempa - さよならクロステック (slowed)", artist: "valkxdd" },
    { title: "Кузнецкий сквад - Первый", artist: "Влад Остапов" },
    { title: "face burger tripp wxwx21 mixxx", artist: "tripp" },
    { title: "Workin Everyday (prod. n1ckr0)", artist: "radik" },
    { title: "uglystephan-Карты", artist: "Outside" },
    { title: "Легенды Зельды (feat. Big Baby Tape)", artist: "OG Buda" },
    { title: "Terapevt (prod. djcodeinwar)", artist: "radik" },
    { title: "dabbackwood - марафеты speed up", artist: "dabbackwood" },
    { title: "upset", artist: "dabbackwood" },
    { title: "Закрытый Профиль", artist: "verss" },
    { title: "Круиз", artist: "TOKIOSTAR" },
    { title: "TAY-K - The Race 🏁 (Prod: S.Diesel) [@DJPHATTT Exclusive] *VIDEO IN DESCRIPTION*", artist: "TAY-K" },
    { title: "Chillout Freestyle (feat. Dimebag Plugg)", artist: "SH!N" },
    { title: "саня богданов (mashup)", artist: "selfsawing" },
    { title: "КУБИК ЛЬДА", artist: "GONE.Fludd" },
    { title: "КАЖДЫЙ ДЕНЬ", artist: "Pepel Nahudi" },
    { title: "TRAXXXMANIA", artist: "GONE.Fludd" },
    { title: "ЗЕЛЕНЬ", artist: "GONE.Fludd" },
    { title: "ВКЛУБЕ", artist: "тёмный принц" },
    { title: "madk1d, greyrock, tewiq — Martine Rose", artist: "фанат кот10" },
    { title: "Plan", artist: "radik" },
    { title: "0", artist: "dependent" },
    { title: "Hit #2 125 Rue, Montmartre (Sped UpNightcore) (Thank you for 300 Subs!!).mp3", artist: "Nate" },
    { title: "Black Siemens", artist: "PHARAOH" },
    { title: "スクリーミキサーFt.1C7X- Flown(Slowed)(Санта Клаус)", artist: "スクリーミキサー" },
    { title: "товарищ лейтинант (записано в кпз) prod. blesshomeboy", artist: "@elflexiko" },
    { title: "я лег в рехаб (speed up)", artist: "weightlessness" },
    { title: "milk cassette x.mp3", artist: "analog_mannequin" },
    { title: "east coast - alex g", artist: "Alex G" },
    { title: "НАХУЙ СЕКС (feat. Smikels)", artist: "sqwiij" },
    { title: "summer", artist: "auratoshi" },
    { title: "burn m3(deko mode-_-)", artist: "law3kk" },
    { title: "lil morty choppa on me speed up", artist: "ABSOLUTE" },
    { title: "украинский хасл", artist: "linxiaax, ogxenox, Galager" },
    { title: "Брэнди (feat. MATEY, fedorer & SH!N)", artist: "Kuznetsky Squad" },
    { title: "Not Anywhere (Alex G)", artist: "Alex G" },
    { title: "Broken Flow (feat. Marteen Goyard, danulkohol)", artist: "Получай Бабло Рекордс" },
    { title: "Клановая жизнь (Remastered)", artist: "ForestDUMP" },
    { title: "FACE - Rock Star (prod. By Myrror)", artist: "FACE" },
    { title: "фенибут 2.0", artist: "mapt0v" },
    { title: "Деготь (Speed Up)", artist: "Full Smena" },
    { title: "Hit #2 125, Rue Montmartre", artist: "jaw" },
    { title: "Демоны", artist: "Три дня дождя" },
    { title: "SH!N x MATE¥ - САНЯ БОГДАНОВ", artist: "ifasqwoifsqowisoqiswosifwqffiiwq" },
    { title: "HMU x deko", artist: "akisedd" },
    { title: "depression", artist: "z1cohu" },
    { title: "(Full Smena) - Деготь х deko", artist: "Zhk" },
    { title: "Витамины", artist: "Kuznetsky Squad" },
    { title: "Марикопа", artist: "Kuznetsky Squad/Fedorer" },
    { title: "Никсель", artist: "Kuznetsky Squad" },
    { title: "2x2", artist: "Kuznetsky Squad/Fedorer" },
    { title: "Back To My Fucking Day Job Cover", artist: "dmtuser" },
    { title: "Джереми Скотт мои шузы они стоят до###", artist: "💳🦣" },
    { title: "sh!n - the race freestyle (speed up)", artist: "Prombl" },
    { title: "FACE - Forever Young", artist: "Artem Br" },
    { title: "Face - бля фейс вот ты флексишь", artist: "Vlada" },
    { title: "deko mode", artist: "feastofsouls" },
    { title: "All I Wanted Was U Hoodtrap + rinoplastika full TikTok version. by Quasarg", artist: "Quasarg" },
    { title: "DekoMode x hit 2 125 Rue Montmarte", artist: "ShortyL" },
    { title: "Рич Форевер 2", artist: "Kuznetsky Squad" },
    { title: "Истории", artist: "Kuznetsky Squad" },
    { title: "Клубника", artist: "Kuznetsky Squad" },
    // Additional rapper songs
    { title: "Директор", artist: "Big Baby Tape" },
    { title: "Gimme The Loot", artist: "Big Baby Tape" },
    { title: "Мультибрендовый", artist: "Boulevard Depo" },
    { title: "Горы по колено", artist: "Boulevard Depo" },
    { title: "Виски", artist: "FACE" },
    { title: "Rock Star", artist: "FACE" },
    { title: "Май", artist: "LIL MORTY" },
    { title: "Choppa on Me", artist: "LIL MORTY" },
    { title: "Тело", artist: "MORGENSHTERN" },
    { title: "Пососи", artist: "MORGENSHTERN" },
    { title: "Ламбада", artist: "PHARAOH" },
    { title: "Марабу", artist: "PHARAOH" },
    { title: "Малиновый", artist: "SCALLY MILANO" },
    { title: "Секс Деньги Наркотики", artist: "SCALLY MILANO" },
    { title: "Карты", artist: "UGLYSTEPHAN" },
    { title: "Урод", artist: "UGLYSTEPHAN" },
    { title: "Город под подошвой", artist: "Oxxxymiron" },
    { title: "HPL", artist: "Oxxxymiron" },
    { title: "Сансара", artist: "Basta" },
    { title: "Мама, я люблю тебя", artist: "Basta" },
    { title: "Босс", artist: "Kizaru" },
    { title: "Майами", artist: "Kizaru" },
    { title: "Вечерний", artist: "Radik" },
    { title: "Мой город", artist: "Radik" },
    { title: "Мой город", artist: "Gone Fludd" },
    { title: "Деньги", artist: "Gone Fludd" },
    { title: "Лейла", artist: "Slava Marlow" },
    { title: "Молодой", artist: "Slava Marlow" },
    { title: "Малиновый", artist: "HammAli & Navai" },
    { title: "Пустота", artist: "HammAli & Navai" },
    { title: "I Got Love", artist: "Miyagi & Andy Panda" },
    { title: "Minor", artist: "Miyagi & Andy Panda" },
    // Radik songs
    { title: "Delulu", artist: "Radik" },
    { title: "Bentley", artist: "Radik" },
    { title: "Amiri", artist: "Radik" },
    { title: "Struggle", artist: "Radik" },
    { title: "В меру/Я лучше", artist: "Radik" },
    { title: "Italy", artist: "Radik" },
    { title: "TOUR Llif3", artist: "Radik" },
    { title: "Apple Store", artist: "Radik" },
    { title: "Amiri - Speed up", artist: "Radik" },
    { title: "BOP", artist: "Radik" },
    // Gone Fludd songs
    { title: "Плохая Сука", artist: "Gone Fludd" },
    { title: "СУПЕРЧУИТС", artist: "Gone Fludd" },
    { title: "СЕТИ", artist: "Gone Fludd" },
    { title: "Одиночная Психическая Атака", artist: "Gone Fludd" },
    { title: "DIGITAL FANTAZY", artist: "Gone Fludd" },
    { title: "ПАЦАНЫ II", artist: "Gone Fludd" },
    { title: "МАМБЛ", artist: "Gone Fludd" },
    { title: "BOYS DON'T CRY", artist: "Gone Fludd" },
    { title: "Рапсодия конца света", artist: "Gone Fludd" },
    // Slava Marlow songs
    { title: "Снова я напиваюсь", artist: "Slava Marlow" },
    { title: "Tik Tok Челлендж", artist: "Slava Marlow" },
    { title: "По глазам", artist: "Slava Marlow" },
    { title: "Быстро", artist: "Slava Marlow" },
    { title: "Злой", artist: "Slava Marlow" },
    { title: "Нет проблем", artist: "Slava Marlow" },
    { title: "Ты горишь как огонь", artist: "Slava Marlow" },
    { title: "Кому это надо?", artist: "Slava Marlow" },
    { title: "Camry 3.5", artist: "Slava Marlow" },
    { title: "Бриллианты VVS", artist: "Slava Marlow" },
    // HammAli & Navai songs
    { title: "Пустите меня на танцпол", artist: "HammAli & Navai" },
    { title: "Хочешь, я к тебе приеду", artist: "HammAli & Navai" },
    { title: "Девочка — война", artist: "HammAli & Navai" },
    { title: "Без тебя я не я", artist: "HammAli & Navai" },
    { title: "А если это любовь?", artist: "HammAli & Navai" },
    { title: "Птичка", artist: "HammAli & Navai" },
    { title: "У окна", artist: "HammAli & Navai" },
    { title: "Последний поцелуй", artist: "HammAli & Navai" },
    { title: "Бриллианты VVS", artist: "HammAli & Navai" },
    { title: "Боже как завидую", artist: "HammAli & Navai" },
    // Miyagi & Andy Panda songs
    { title: "Kosandra", artist: "Miyagi & Andy Panda" },
    { title: "Мало нам", artist: "Miyagi & Andy Panda" },
    { title: "Yamakasi", artist: "Miyagi & Andy Panda" },
    { title: "Brooklyn", artist: "Miyagi & Andy Panda" },
    { title: "Samurai", artist: "Miyagi & Andy Panda" },
    { title: "Trenchtown", artist: "Miyagi & Andy Panda" },
    { title: "Rude Mantras", artist: "Miyagi & Andy Panda" },
    { title: "Freeman", artist: "Miyagi & Andy Panda" },
    { title: "Замёрз", artist: "Miyagi & Andy Panda" },
    { title: "Sicko Mode", artist: "Travis Scott" },
    { title: "Goosebumps", artist: "Travis Scott" },
    { title: "God's Plan", artist: "Drake" },
    { title: "Hotline Bling", artist: "Drake" },
    { title: "Famous", artist: "Kanye West" },
    { title: "Fade", artist: "Kanye West" },
    { title: "Blinding Lights", artist: "The Weeknd" },
    { title: "Starboy", artist: "The Weeknd" },
    { title: "Levitating", artist: "Dua Lipa" },
    { title: "Don't Start Now", artist: "Dua Lipa" },
    { title: "Bad Guy", artist: "Billie Eilish" },
    { title: "Ocean Eyes", artist: "Billie Eilish" },
    { title: "Shape of You", artist: "Ed Sheeran" },
    { title: "Perfect", artist: "Ed Sheeran" },
    { title: "Uptown Funk", artist: "Mark Ronson ft. Bruno Mars" },
    { title: "24K Magic", artist: "Bruno Mars" }
];

function createVortex(numElements = 48, numSub = 12) {
    let vortex = document.getElementById('vortex');
    if (!vortex) {
        vortex = document.createElement('div');
        vortex.className = 'vortex';
        vortex.id = 'vortex';
        document.body.insertBefore(vortex, document.querySelector('.container'));
    }

    vortex.style.setProperty('--_num-elements', numElements);
    vortex.style.setProperty('--_num-sub-elements', numSub);

    // wrapper structure
    const wrapper = document.createElement('div');
    wrapper.className = 'vortex-wrapper';

    const rotY = document.createElement('div'); rotY.className = 'vortex-wrapper-rotation-y';
    const rotX = document.createElement('div'); rotX.className = 'vortex-wrapper-rotation-x';

    // generate elements and sub-elements
    for (let i = 1; i <= numElements; i++) {
        const elem = document.createElement('div');
        elem.className = 'vortex-element';
        elem.style.setProperty('--_i', i);
        // angle per sub-el will be computed in CSS using --_j, we set an inline var for convenience
        for (let j = 1; j <= numSub; j++) {
            const sub = document.createElement('div');
            sub.className = 'vortex-sub-element';
            sub.style.setProperty('--_j', j);
            // compute a CSS variable angle used by the simplified CSS above
            const stepAngle = 12.85; // deg used in original snippet
            const angle = (j - (numSub - 1) * 0.4) * stepAngle;
            sub.style.setProperty('--angle', angle + 'deg');

            const innerA = document.createElement('div');
            const innerB = document.createElement('div');
            innerB.innerHTML = 'VORTEX&nbsp;VORTEX';
            innerA.appendChild(innerB);
            sub.appendChild(innerA);
            elem.appendChild(sub);
        }

        rotX.appendChild(elem);
    }

    rotY.appendChild(rotX);
    wrapper.appendChild(rotY);
    // controls grid (9x9 = 81) used by CSS :has rules for hover interaction
    const controls = document.createElement('div');
    controls.className = 'vortex-controls-wrapper';
    for (let k = 0; k < 81; k++) {
        const cell = document.createElement('div');
        controls.appendChild(cell);
    }

    // clear existing children and append
    vortex.innerHTML = '';
    vortex.appendChild(wrapper);
    vortex.appendChild(controls);
    // ensure background doesn't intercept pointer events except controls area
    controls.style.pointerEvents = 'auto';
}

// Audio & Playlist Variables
let currentTrackIndex = 0;
let isPlaying = false;
let playlist = [];
let allTracks = [];
const audio = document.getElementById('audioPlayer');

// JSONP helper for Deezer (avoids CORS issues by loading JSONP response)
function jsonpFetchDeezer(query, limit = 25, timeout = 10000) {
    return new Promise((resolve, reject) => {
        const cbName = 'dz_cb_' + Math.random().toString(36).slice(2);
        const url = `https://api.deezer.com/search?q=${encodeURIComponent(query)}&limit=${limit}&output=jsonp&callback=${cbName}`;

        const timer = setTimeout(() => {
            cleanup();
            reject(new Error('JSONP timeout'));
        }, timeout);

        function cleanup() {
            clearTimeout(timer);
            try { delete window[cbName]; } catch (e) {}
            const s = document.getElementById(cbName);
            if (s) s.remove();
        }

        window[cbName] = function(data) {
            cleanup();
            resolve(data);
        };

        const script = document.createElement('script');
        script.id = cbName;
        script.src = url;
        script.onerror = function(err) {
            cleanup();
            reject(new Error('JSONP script error'));
        };
        document.body.appendChild(script);
    });
}

// DOM Elements
const trackGrid = document.getElementById('trackGrid');
const playBtn = document.getElementById('playBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const progressSlider = document.getElementById('progressSlider');
const progressFill = document.getElementById('progressFill');
const currentTimeEl = document.getElementById('currentTime');
const durationEl = document.getElementById('duration');
const volumeSlider = document.getElementById('volumeSlider');
const searchInput = document.getElementById('searchInput');
const trackTitle = document.getElementById('trackTitle');
const trackArtist = document.getElementById('trackArtist');
const albumArt = document.getElementById('albumArt');
const importBtn = document.getElementById('importBtn');

// Particle class for vortex
class Particle {
    constructor(canvas) {
        this.canvas = canvas;
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 2;
        this.speedY = (Math.random() - 0.5) * 2;
        this.angle = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.02;
    }

    update(centerX, centerY) {
        const dx = centerX - this.x;
        const dy = centerY - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const maxDistance = 400;

        if (distance < maxDistance) {
            const force = (maxDistance - distance) / maxDistance;
            this.speedX += (dx / distance) * force * 0.1;
            this.speedY += (dy / distance) * force * 0.1;
        }

        this.x += this.speedX;
        this.y += this.speedY;
        this.angle += this.rotationSpeed;

        // Friction
        this.speedX *= 0.99;
        this.speedY *= 0.99;

        // Bounce off edges
        if (this.x < 0) { this.x = this.canvas.width; this.speedX *= -1; }
        if (this.x > this.canvas.width) { this.x = 0; this.speedX *= -1; }
        if (this.y < 0) { this.y = this.canvas.height; this.speedY *= -1; }
        if (this.y > this.canvas.height) { this.y = 0; this.speedY *= -1; }
    }

    draw(ctx) {
        ctx.fillStyle = `rgba(102, 126, 234, 0.5)`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initVortex() {
    vortexCanvas = document.getElementById('vortexCanvas');
    vortexCtx = vortexCanvas.getContext('2d');
    vortexCanvas.width = window.innerWidth;
    vortexCanvas.height = window.innerHeight;

    particles = [];
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle(vortexCanvas));
    }

    animateVortex();
}

function animateVortex() {
    const centerX = vortexCanvas.width / 2;
    const centerY = vortexCanvas.height / 2;

    vortexCtx.clearRect(0, 0, vortexCanvas.width, vortexCanvas.height);

    particles.forEach(particle => {
        particle.update(centerX, centerY);
        particle.draw(vortexCtx);
    });

    requestAnimationFrame(animateVortex);
}

window.addEventListener('resize', () => {
    if (vortexCanvas) {
        vortexCanvas.width = window.innerWidth;
        vortexCanvas.height = window.innerHeight;
    }
});

document.addEventListener('DOMContentLoaded', () => {
    // create CSS-based vortex matching the requested markup
    createVortex(48, 12);
    loadTracks();
    setupEventListeners();
    setupAudioListeners();
    setupNavigation();
    volumeSlider.value = 70;
    audio.volume = 0.7;
});

async function loadTracks() {
    trackGrid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: #fff;">Loading 500+ tracks...</div>';
    
    try {
        // Curated trending artists list for better quality tracks
        const queries = [
            'Taylor Swift', 'Drake', 'Bad Bunny', 'The Weeknd', 'Dua Lipa',
            'Olivia Rodrigo', 'Billie Eilish', 'Doja Cat', 'Kendrick Lamar', 'Kanye West',
            'Khalid', 'SZA', 'Dua Lipa', 'Ariana Grande', 'Post Malone',
            'Harry Styles', 'Adele', 'Travis Scott', 'Drake', 'J Balvin', 'The Kid LAROI',
            'Jack Harlow', 'Beyonce', 'Imagine Dragons', 'Rihanna', 'Shawn Mendes',
            'Bruno Mars', 'Calvin Harris', 'David Guetta', 'The Chainsmokers', 'Avicii'
        ];
        
        allTracks = [];
        
        for (let query of queries) {
                try {
                    // use JSONP to avoid CORS blocking
                    const data = await jsonpFetchDeezer(query, 25).catch(err => { console.log('jsonp error', err); return null; });
                    if (data && data.data) {
                        data.data.forEach(track => {
                            if (track.preview && track.preview.length > 0) {
                                allTracks.push({
                                    id: track.id,
                                    title: track.title,
                                    artist: track.artist.name,
                                    duration: track.duration,
                                    preview: track.preview,
                                    image: track.album && track.album.cover_medium ? track.album.cover_medium : '',
                                    album: track.album && track.album.title ? track.album.title : ''
                                });
                            }
                        });
                    }
                } catch (e) {
                    console.log(`Error loading ${query}:`, e);
                }
        }
    } catch (error) {
        console.log('API Error:', error);
    }

    if (allTracks.length === 0) {
        generateFallbackTracks();
    }

    // Remove duplicates by ID
    const uniqueTracks = Array.from(new Map(allTracks.map(t => [t.id, t])).values());
    allTracks = uniqueTracks;
    
    playlist = [...allTracks];
    renderTracks(playlist);
}

function generateFallbackTracks() {
    allTracks = [
        { id: 1, title: 'Summer Hit', artist: 'Cool Musicians', duration: 240, preview: '', image: '', album: 'Summer Album' },
        { id: 2, title: 'Night Drive', artist: 'Night Cruisers', duration: 200, preview: '', image: '', album: 'Highway' },
        { id: 3, title: 'Energy Boost', artist: 'DJ Mix', duration: 210, preview: '', image: '', album: 'Energy' }
    ];
}

function renderTracks(tracks) {
    trackGrid.innerHTML = '';
    
    if (tracks.length === 0) {
        trackGrid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 2rem; color: rgba(255,255,255,0.6);">No tracks found</div>';
        return;
    }

    tracks.forEach((track, index) => {
        const card = document.createElement('div');
        card.className = 'track-card';
        
        const hasPreview = track.preview ? '▶️' : '🎵';
        const imageStyle = track.image ? `background-image: url('${track.image}'); background-size: cover;` : '';
        
        card.innerHTML = `
            <div class="track-card-image" style="${imageStyle}">${hasPreview}</div>
            <div class="track-card-title" title="${track.title}">${track.title}</div>
            <div class="track-card-artist" title="${track.artist}">${track.artist}</div>
            <div class="track-card-duration">${formatTime(track.duration)}</div>
        `;
        
        card.addEventListener('click', () => {
            currentTrackIndex = playlist.indexOf(track);
            if (track.preview && track.preview.length > 0) {
                playTrack();
            } else if (track.externalUrl) {
                window.open(track.externalUrl, '_blank');
            } else {
                alert('Preview not available for this track');
            }
        });
        
        trackGrid.appendChild(card);
    });
}

function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
}

function playTrack() {
    if (playlist.length === 0) return;
    
    const track = playlist[currentTrackIndex];
    
    if (!track.preview) {
        alert('Preview not available for this track');
        return;
    }

    audio.src = track.preview;
    audio.play();
    isPlaying = true;
    updateUI();
}

function updateUI() {
    if (playlist.length === 0) return;
    
    const track = playlist[currentTrackIndex];
    trackTitle.textContent = track.title;
    trackArtist.textContent = track.artist;
    durationEl.textContent = formatTime(track.duration);
    albumArt.textContent = '🎵';
    
    playBtn.textContent = isPlaying ? '⏸️' : '▶️';
}

function togglePlayPause() {
    if (playlist.length === 0) return;
    
    if (audio.src === '') {
        playTrack();
    } else if (isPlaying) {
        audio.pause();
        isPlaying = false;
    } else {
        audio.play();
        isPlaying = true;
    }
    updateUI();
}

function playNextTrack() {
    if (playlist.length === 0) return;
    currentTrackIndex = (currentTrackIndex + 1) % playlist.length;
    playTrack();
}

function playPreviousTrack() {
    if (playlist.length === 0) return;
    currentTrackIndex = (currentTrackIndex - 1 + playlist.length) % playlist.length;
    playTrack();
}

function setupEventListeners() {
    playBtn.addEventListener('click', togglePlayPause);
    nextBtn.addEventListener('click', playNextTrack);
    prevBtn.addEventListener('click', playPreviousTrack);
    
    volumeSlider.addEventListener('input', (e) => {
        audio.volume = e.target.value / 100;
    });

    progressSlider.addEventListener('input', (e) => {
        const time = (e.target.value / 100) * audio.duration;
        audio.currentTime = time;
    });

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        playlist = allTracks.filter(track => 
            track.title.toLowerCase().includes(query) || 
            track.artist.toLowerCase().includes(query)
        );
        currentTrackIndex = 0;
        renderTracks(playlist);
    });

    document.addEventListener('keydown', (e) => {
        if (e.code === 'Space') {
            e.preventDefault();
            togglePlayPause();
        }
        if (e.code === 'ArrowRight') playNextTrack();
        if (e.code === 'ArrowLeft') playPreviousTrack();
    });
    if (importBtn) {
        importBtn.addEventListener('click', showImportModal);
    }
}

// --- SoundCloud Likes Import flow ---
function showImportModal() {
    // create modal overlay
    const overlay = document.createElement('div');
    overlay.id = 'sc-import-overlay';
    overlay.style.position = 'fixed';
    overlay.style.left = 0;
    overlay.style.top = 0;
    overlay.style.right = 0;
    overlay.style.bottom = 0;
    overlay.style.background = 'rgba(0,0,0,0.7)';
    overlay.style.zIndex = 9999;
    overlay.style.display = 'flex';
    overlay.style.alignItems = 'center';
    overlay.style.justifyContent = 'center';

    const modal = document.createElement('div');
    modal.style.width = '720px';
    modal.style.maxWidth = '95%';
    modal.style.background = '#0f1720';
    modal.style.border = '1px solid rgba(255,255,255,0.06)';
    modal.style.padding = '16px';
    modal.style.borderRadius = '8px';
    modal.style.color = '#fff';
    modal.style.boxShadow = '0 10px 40px rgba(0,0,0,0.6)';

    modal.innerHTML = `
        <h3 style="margin:0 0 8px 0">Import SoundCloud Likes</h3>
        <p style="margin:0 0 12px 0; color:rgba(255,255,255,0.7)">Paste SoundCloud track URLs (one per line). Example: https://soundcloud.com/artist/track-name</p>
    `;

    const textarea = document.createElement('textarea');
    textarea.placeholder = 'Paste SoundCloud track URLs here...';
    textarea.style.width = '100%';
    textarea.style.height = '180px';
    textarea.style.background = '#071025';
    textarea.style.color = '#fff';
    textarea.style.border = '1px solid rgba(255,255,255,0.04)';
    textarea.style.padding = '8px';
    textarea.style.borderRadius = '4px';
    textarea.style.marginBottom = '10px';

    const hint = document.createElement('div');
    hint.style.fontSize = '12px';
    hint.style.color = 'rgba(255,255,255,0.6)';
    hint.style.marginBottom = '10px';
    hint.textContent = 'If you prefer, you can also copy the list of liked track URLs from your SoundCloud likes page and paste them here.';

    const actions = document.createElement('div');
    actions.style.display = 'flex';
    actions.style.justifyContent = 'flex-end';
    actions.style.gap = '8px';

    const cancelBtn = document.createElement('button');
    cancelBtn.textContent = 'Cancel';
    cancelBtn.style.padding = '8px 12px';
    cancelBtn.style.background = 'transparent';
    cancelBtn.style.color = '#fff';
    cancelBtn.style.border = '1px solid rgba(255,255,255,0.06)';
    cancelBtn.style.borderRadius = '4px';

    const importBtnModal = document.createElement('button');
    importBtnModal.textContent = 'Import';
    importBtnModal.style.padding = '8px 12px';
    importBtnModal.style.background = '#2563eb';
    importBtnModal.style.color = '#fff';
    importBtnModal.style.border = 'none';
    importBtnModal.style.borderRadius = '4px';

    actions.appendChild(cancelBtn);
    actions.appendChild(importBtnModal);

    modal.appendChild(textarea);
    modal.appendChild(hint);
    modal.appendChild(actions);
    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    cancelBtn.addEventListener('click', () => closeImportModal(overlay));
    overlay.addEventListener('click', (e) => { if (e.target === overlay) closeImportModal(overlay); });

    importBtnModal.addEventListener('click', async () => {
        const raw = textarea.value.trim();
        if (!raw) {
            alert('Please paste one or more SoundCloud track URLs (one per line).');
            return;
        }
        importBtnModal.disabled = true;
        importBtnModal.textContent = 'Importing...';
        try {
            const urls = raw.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
            await importSoundCloudUrls(urls);
            alert('Import finished. Tracks added to the library where possible.');
            closeImportModal(overlay);
        } catch (err) {
            console.error('Import error', err);
            alert('Import failed — check console for details.');
            importBtnModal.disabled = false;
            importBtnModal.textContent = 'Import';
        }
    });
}

function closeImportModal(overlay) {
    try { overlay.remove(); } catch (e) { overlay.style.display = 'none'; }
}

async function fetchSoundCloudOEmbed(trackUrl) {
    const oembedUrl = `https://soundcloud.com/oembed?format=json&url=${encodeURIComponent(trackUrl)}`;
    try {
        const res = await fetch(oembedUrl);
        if (!res.ok) throw new Error('oEmbed fetch failed');
        const data = await res.json();
        // data contains: title, author_name, thumbnail_url
        return {
            title: data.title || '',
            author: data.author_name || '',
            thumbnail: data.thumbnail_url || ''
        };
    } catch (e) {
        console.warn('oEmbed failed for', trackUrl, e);
        return null;
    }
}

async function importSoundCloudUrls(urls = []) {
    let added = 0;
    for (const url of urls) {
        try {
            const o = await fetchSoundCloudOEmbed(url);
            if (!o) {
                // Could not get metadata — add a placeholder entry linking to URL
                allTracks.unshift({ id: 'sc-' + url, title: url.split('/').pop() || url, artist: '', duration: 0, preview: '', image: '', externalUrl: url });
                continue;
            }

            // Try to resolve a playable preview via Deezer using title + author
            const query = `${o.title} ${o.author}`.trim();
            let found = null;
            try {
                const deezerRes = await jsonpFetchDeezer(query, 6).catch(err => { console.warn('Deezer jsonp failed', err); return null; });
                if (deezerRes && deezerRes.data && deezerRes.data.length > 0) {
                    // pick first track that has preview
                    found = deezerRes.data.find(t => t.preview && t.preview.length > 0) || deezerRes.data[0];
                }
            } catch (e) {
                console.warn('Deezer search error', e);
            }

            if (found && found.preview) {
                const trackObj = {
                    id: found.id,
                    title: found.title || o.title,
                    artist: found.artist && found.artist.name ? found.artist.name : o.author,
                    duration: found.duration || 0,
                    preview: found.preview,
                    image: (found.album && found.album.cover_medium) || o.thumbnail || '',
                    album: (found.album && found.album.title) || ''
                };
                // add to the front so user sees recently imported items
                allTracks.unshift(trackObj);
                added++;
            } else {
                // add as non-playable fallback with thumbnail
                allTracks.unshift({ id: 'sc-' + url, title: o.title || url, artist: o.author || '', duration: 0, preview: '', image: o.thumbnail || '', externalUrl: url });
            }
            // be polite and wait a short moment to avoid hitting rate limits
            await new Promise(r => setTimeout(r, 250));
        } catch (e) {
            console.error('Failed to import', url, e);
        }
    }

    // dedupe and render updated list
    const unique = Array.from(new Map(allTracks.map(t => [t.id, t])).values());
    allTracks = unique;
    playlist = [...allTracks];
    currentTrackIndex = 0;
    renderTracks(playlist);
    console.log(`Imported ${added} playable tracks from provided SoundCloud URLs.`);
}

function setupAudioListeners() {
    audio.addEventListener('timeupdate', () => {
        if (audio.duration) {
            const progress = (audio.currentTime / audio.duration) * 100;
            progressFill.style.width = progress + '%';
            currentTimeEl.textContent = formatTime(audio.currentTime);
        }
    });

    audio.addEventListener('ended', () => {
        playNextTrack();
    });

    audio.addEventListener('loadedmetadata', () => {
        durationEl.textContent = formatTime(audio.duration);
    });
}

function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            navItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            
            filterByCategory(index);
        });
    });
}

function filterByCategory(categoryIndex) {
    let filtered = [];
    
    switch(categoryIndex) {
        case 0:
            filtered = [...allTracks];
            break;
        case 1:
            filtered = allTracks.slice(0, Math.min(20, allTracks.length));
            break;
        case 2:
            filtered = allTracks;
            break;
        case 3:
            filtered = allTracks.slice(0, 15);
            break;
        case 4:
            filtered = allTracks.slice(0, 10);
            break;
        default:
            filtered = [...allTracks];
    }
    
    playlist = filtered;
    currentTrackIndex = 0;
    renderTracks(playlist);
}

// Search functionality
document.getElementById('searchInput').addEventListener('input', function() {
    const query = this.value.toLowerCase();
    const trackCards = document.querySelectorAll('.track-card');
    
    trackCards.forEach(card => {
        const title = card.querySelector('.track-title').textContent.toLowerCase();
        const artist = card.querySelector('.track-artist').textContent.toLowerCase();
        
        if (title.includes(query) || artist.includes(query)) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
});

// Game functions
function updateScore() {
    document.getElementById('score').textContent = 'Score: ' + score;
}

function createBar() {
    const bar = document.createElement('div');
    bar.className = 'bar';
    bar.style.left = '390px';
    document.getElementById('gameArea').appendChild(bar);
    bars.push(bar);
}

function moveBars() {
    bars.forEach((bar, index) => {
        const left = parseInt(bar.style.left);
        bar.style.left = (left - 5) + 'px';
        if (left < 0) {
            bar.remove();
            bars.splice(index, 1);
        }
    });
}

function checkTap() {
    bars.forEach((bar, index) => {
        const left = parseInt(bar.style.left);
        if (left >= 180 && left <= 210) {
            score++;
            updateScore();
            bar.remove();
            bars.splice(index, 1);
        }
    });
}

// Render tracks dynamically
function renderTracks() {
    const trackGrid = document.getElementById('trackGrid');
    trackGrid.innerHTML = ''; // Clear existing
    let filteredTracks = tracks.filter(track => 
        !track.artist.toLowerCase().includes('chainsmokers') && 
        !track.artist.toLowerCase().includes('taylor swift') &&
        !track.title.toLowerCase().includes('chainsmokers') &&
        !track.title.toLowerCase().includes('taylor swift')
    );
    let displayTracks = filteredTracks;
    if (showFavorites) {
        displayTracks = filteredTracks.filter(track => favorites.includes(track.title));
    }
    
    // Group tracks by artist
    const grouped = {};
    displayTracks.forEach(track => {
        const artist = track.artist;
        if (!grouped[artist]) grouped[artist] = [];
        grouped[artist].push(track);
    });
    
    // Sort artists alphabetically
    const sortedArtists = Object.keys(grouped).sort();
    
    sortedArtists.forEach(artist => {
        const artistSection = document.createElement('div');
        artistSection.className = 'artist-section';
        artistSection.innerHTML = `<h3 class="artist-name">${artist}</h3>`;
        
        const artistTrackGrid = document.createElement('div');
        artistTrackGrid.className = 'artist-track-grid';
        
        grouped[artist].forEach(track => {
            const card = document.createElement('div');
            card.className = 'track-card';
            const isFavorite = favorites.includes(track.title);
            card.innerHTML = `
                <div class="track-image"></div>
                <div class="track-info">
                    <div class="track-title">${track.title}</div>
                    <div class="track-artist">${track.artist}</div>
                </div>
                <button class="play-btn">▶️</button>
                <div class="waveform">
                    ${Array(10).fill('<div class="wave-bar"></div>').join('')}
                </div>
                <button class="favorite-btn" data-title="${track.title}">${isFavorite ? '❤️' : '🤍'}</button>
            `;
            artistTrackGrid.appendChild(card);
        });
        
        artistSection.appendChild(artistTrackGrid);
        trackGrid.appendChild(artistSection);
    });
    
    // Apply search filter
    if (currentQuery) {
        const artistSections = document.querySelectorAll('.artist-section');
        artistSections.forEach(section => {
            const artistName = section.querySelector('.artist-name').textContent.toLowerCase();
            const trackCards = section.querySelectorAll('.track-card');
            let hasVisibleTrack = false;
            trackCards.forEach(card => {
                const title = card.querySelector('.track-title').textContent.toLowerCase();
                const artist = card.querySelector('.track-artist').textContent.toLowerCase();
                if (title.includes(currentQuery) || artist.includes(currentQuery) || artistName.includes(currentQuery)) {
                    card.style.display = 'flex';
                    hasVisibleTrack = true;
                } else {
                    card.style.display = 'none';
                }
            });
            section.style.display = hasVisibleTrack ? 'block' : 'none';
        });
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderTracks();
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', (e) => {
        currentQuery = e.target.value.toLowerCase();
        renderTracks();
    });
    // Nav items
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            if (item.textContent === 'Likes') {
                showFavorites = !showFavorites;
                renderTracks();
                document.getElementById('gameContainer').style.display = 'none';
            } else if (item.textContent === 'Games') {
                document.getElementById('gameContainer').style.display = 'flex';
            } else {
                showFavorites = false;
                renderTracks();
                document.getElementById('gameContainer').style.display = 'none';
            }
        });
    });
    // Favorite buttons
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('favorite-btn')) {
            const title = e.target.dataset.title;
            if (favorites.includes(title)) {
                favorites = favorites.filter(t => t !== title);
                e.target.textContent = '🤍';
            } else {
                favorites.push(title);
                e.target.textContent = '❤️';
            }
            localStorage.setItem('favorites', JSON.stringify(favorites));
        }
    });
    // Game events
    document.getElementById('startGame').addEventListener('click', () => {
        clearInterval(gameInterval);
        bars.forEach(bar => bar.remove());
        bars = [];
        score = 0;
        updateScore();
        gameInterval = setInterval(() => {
            createBar();
            moveBars();
        }, 100);
    });
    document.getElementById('closeGame').addEventListener('click', () => {
        clearInterval(gameInterval);
        document.getElementById('gameContainer').style.display = 'none';
    });
    document.getElementById('gameArea').addEventListener('click', checkTap);
    // Play button
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('play-btn')) {
            const card = e.target.closest('.track-card');
            const title = card.querySelector('.track-title').textContent;
            const artist = card.querySelector('.track-artist').textContent;
            
            // Find the track in the tracks array
            const track = tracks.find(t => t.title === title && t.artist === artist);
            if (track) {
                currentTrackIndex = tracks.indexOf(track);
                playTrack();
            }
        }
    });
});

console.log('MusicStream loaded successfully!');
