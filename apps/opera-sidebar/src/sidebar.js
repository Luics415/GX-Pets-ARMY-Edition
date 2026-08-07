'use strict';

(() => {
    const GX = globalThis.GxPetsEngineLib;
    if (!GX) throw new Error('GX Pets engine bundle was not loaded.');

    const STORE_KEY = 'gxPetsPrototypeStateV1';
    const LAST_ACTIVITY_KEY = 'gxPetsLastTabActivity';
    const DIAGNOSTICS_KEY = 'gxPetsDiagnosticsV1';
    const RELEASE_CHANNEL = 'stable';
    const RELEASE_VERSION = '2.0.0';
    const isExtension = Boolean(globalThis.chrome?.runtime?.id);
    const queryParameters = new URLSearchParams(location.search);
    const debugMode = queryParameters.has('debug') || !isExtension;
    const visualPreview = Object.freeze({
        scene: queryParameters.get('previewScene'),
        season: queryParameters.get('previewSeason'),
        dayPhase: queryParameters.get('previewDay'),
        weather: queryParameters.get('previewWeather')
    });

    const elements = {
        scene: document.querySelector('#scene'),
        target: document.querySelector('#target'),
        targetIcon: document.querySelector('#targetIcon'),
        targetLabel: document.querySelector('#targetLabel'),
        cursorMarker: document.querySelector('#cursorMarker'),
        toyBall: document.querySelector('#toyBall'),
        particleLayer: document.querySelector('#particleLayer'),
        toast: document.querySelector('#toast'),
        tabStatus: document.querySelector('#tabStatus'),
        petCount: document.querySelector('#petCount'),
        coinCount: document.querySelector('#coinCount'),
        missionCount: document.querySelector('#missionCount'),
        connectionStatus: document.querySelector('#connectionStatus'),
        engineStatus: document.querySelector('#engineStatus'),
        diagnosticsText: document.querySelector('#diagnosticsText'),
        recoverEngineButton: document.querySelector('#recoverEngineButton'),
        copyDiagnosticsButton: document.querySelector('#copyDiagnosticsButton'),
        settingsPanel: document.querySelector('#settingsPanel'),
        settingsButton: document.querySelector('#settingsButton'),
        closeSettingsButton: document.querySelector('#closeSettingsButton'),
        careButton: document.querySelector('#careButton'),
        ballButton: document.querySelector('#ballButton'),
        notificationButton: document.querySelector('#notificationButton'),
        shopButton: document.querySelector('#shopButton'),
        coinButton: document.querySelector('#coinButton'),
        missionButton: document.querySelector('#missionButton'),
        petSelect: document.querySelector('#petSelect'),
        petNameInput: document.querySelector('#petNameInput'),
        renamePetButton: document.querySelector('#renamePetButton'),
        randomNameButton: document.querySelector('#randomNameButton'),
        removePetButton: document.querySelector('#removePetButton'),
        personalitySelect: document.querySelector('#personalitySelect'),
        personalityDescription: document.querySelector('#personalityDescription'),
        friendshipBadge: document.querySelector('#friendshipBadge'),
        statDays: document.querySelector('#statDays'),
        statHellos: document.querySelector('#statHellos'),
        statBalls: document.querySelector('#statBalls'),
        statSocial: document.querySelector('#statSocial'),
        statFavoriteToy: document.querySelector('#statFavoriteToy'),
        statBestFriend: document.querySelector('#statBestFriend'),
        speciesSelect: document.querySelector('#speciesSelect'),
        colorSelect: document.querySelector('#colorSelect'),
        speciesNote: document.querySelector('#speciesNote'),
        sizeSelect: document.querySelector('#sizeSelect'),
        tabReactionsToggle: document.querySelector('#tabReactionsToggle'),
        cursorToggle: document.querySelector('#cursorToggle'),
        socialInteractionsToggle: document.querySelector('#socialInteractionsToggle'),
        richTabsButton: document.querySelector('#richTabsButton'),
        permissionNote: document.querySelector('#permissionNote'),
        addPetButton: document.querySelector('#addPetButton'),
        resetButton: document.querySelector('#resetButton'),
        panelTabs: [...document.querySelectorAll('[data-panel-tab]')],
        panels: [...document.querySelectorAll('[data-panel]')],
        carePetSelect: document.querySelector('#carePetSelect'),
        carePetEmoji: document.querySelector('#carePetEmoji'),
        carePetName: document.querySelector('#carePetName'),
        careMoodLabel: document.querySelector('#careMoodLabel'),
        happinessValue: document.querySelector('#happinessValue'),
        happinessBar: document.querySelector('#happinessBar'),
        energyValue: document.querySelector('#energyValue'),
        energyBar: document.querySelector('#energyBar'),
        affectionValue: document.querySelector('#affectionValue'),
        affectionBar: document.querySelector('#affectionBar'),
        careActionButtons: [...document.querySelectorAll('[data-care-action]')],
        feedCooldown: document.querySelector('#feedCooldown'),
        petCooldown: document.querySelector('#petCooldown'),
        restCooldown: document.querySelector('#restCooldown'),
        shopCoinCount: document.querySelector('#shopCoinCount'),
        shopPetField: document.querySelector('#shopPetField'),
        shopPetSelect: document.querySelector('#shopPetSelect'),
        shopTabs: [...document.querySelectorAll('[data-shop-tab]')],
        shopGrid: document.querySelector('#shopGrid'),
        removeHatButton: document.querySelector('#removeHatButton'),
        shopNote: document.querySelector('#shopNote'),
        collectionSummary: document.querySelector('#collectionSummary'),
        collectionPercent: document.querySelector('#collectionPercent'),
        collectionOwnedLabel: document.querySelector('#collectionOwnedLabel'),
        collectionCategories: document.querySelector('#collectionCategories'),
        collectionGrid: document.querySelector('#collectionGrid'),
        inventoryTabs: [...document.querySelectorAll('[data-inventory-tab]')],
        inventoryPetField: document.querySelector('#inventoryPetField'),
        inventoryPetSelect: document.querySelector('#inventoryPetSelect'),
        dailyMissionList: document.querySelector('#dailyMissionList'),
        dailyMissionSummary: document.querySelector('#dailyMissionSummary'),
        missionDateLabel: document.querySelector('#missionDateLabel'),
        claimMissionsButton: document.querySelector('#claimMissionsButton'),
        dailyBonusCard: document.querySelector('#dailyBonusCard'),
        dailyBonusStatus: document.querySelector('#dailyBonusStatus'),
        achievementList: document.querySelector('#achievementList'),
        achievementSummary: document.querySelector('#achievementSummary'),
        communityEventLayer: document.querySelector('#communityEventLayer'),
        communityEventSceneIcon: document.querySelector('#communityEventSceneIcon'),
        communityEventSceneTitle: document.querySelector('#communityEventSceneTitle'),
        communityEventHero: document.querySelector('#communityEventHero'),
        communityEventCountdown: document.querySelector('#communityEventCountdown'),
        communityEventIcon: document.querySelector('#communityEventIcon'),
        communityEventTitle: document.querySelector('#communityEventTitle'),
        communityEventScene: document.querySelector('#communityEventScene'),
        communityEventDescription: document.querySelector('#communityEventDescription'),
        communityEventReward: document.querySelector('#communityEventReward'),
        communityEventJoinButton: document.querySelector('#communityEventJoinButton'),
        communityEventUpcoming: document.querySelector('#communityEventUpcoming'),
        communityEventCycle: document.querySelector('#communityEventCycle'),
        dayPhaseSelect: document.querySelector('#dayPhaseSelect'),
        seasonSelect: document.querySelector('#seasonSelect'),
        weatherSelect: document.querySelector('#weatherSelect'),
        ambientIntensitySelect: document.querySelector('#ambientIntensitySelect'),
        reducedMotionToggle: document.querySelector('#reducedMotionToggle'),
        musicAudio: document.querySelector('#musicAudio'),
        musicPlayer: document.querySelector('#musicPlayer'),
        musicToggleButton: document.querySelector('#musicToggleButton'),
        musicNowDisc: document.querySelector('#musicNowDisc'),
        musicTrackTitle: document.querySelector('#musicTrackTitle'),
        musicTrackStatus: document.querySelector('#musicTrackStatus'),
        musicVolumeRange: document.querySelector('#musicVolumeRange'),
        musicLibrary: document.querySelector('#musicLibrary'),
        musicLibraryCount: document.querySelector('#musicLibraryCount'),
        privateMusicInput: document.querySelector('#privateMusicInput'),
        importPrivateMusicButton: document.querySelector('#importPrivateMusicButton'),
        clearPrivateMusicButton: document.querySelector('#clearPrivateMusicButton'),
        privateMusicVaultCount: document.querySelector('#privateMusicVaultCount'),
        privateMusicVaultStatus: document.querySelector('#privateMusicVaultStatus'),
        sceneProfileCard: document.querySelector('#sceneProfileCard'),
        sceneProfileBadge: document.querySelector('#sceneProfileBadge'),
        sceneProfileTitle: document.querySelector('#sceneProfileTitle'),
        sceneProfileDescription: document.querySelector('#sceneProfileDescription'),
        realWeatherCard: document.querySelector('#realWeatherCard'),
        weatherCityInput: document.querySelector('#weatherCityInput'),
        connectWeatherButton: document.querySelector('#connectWeatherButton'),
        realWeatherBadge: document.querySelector('#realWeatherBadge'),
        realWeatherStatus: document.querySelector('#realWeatherStatus'),
        reopenOnboardingButton: document.querySelector('#reopenOnboardingButton'),
        onboarding: document.querySelector('#onboarding'),
        onboardingCloseButton: document.querySelector('#onboardingCloseButton'),
        onboardingSpeciesSelect: document.querySelector('#onboardingSpeciesSelect'),
        onboardingColorSelect: document.querySelector('#onboardingColorSelect'),
        onboardingNameInput: document.querySelector('#onboardingNameInput'),
        onboardingRandomNameButton: document.querySelector('#onboardingRandomNameButton'),
        onboardingSizeSelect: document.querySelector('#onboardingSizeSelect'),
        onboardingPerformanceSelect: document.querySelector('#onboardingPerformanceSelect'),
        onboardingCursorToggle: document.querySelector('#onboardingCursorToggle'),
        onboardingPreviewEmoji: document.querySelector('#onboardingPreviewEmoji'),
        onboardingPreviewName: document.querySelector('#onboardingPreviewName'),
        onboardingPreviewMeta: document.querySelector('#onboardingPreviewMeta'),
        onboardingStartButton: document.querySelector('#onboardingStartButton'),
        appShell: document.querySelector('#appShell'),
        uiScaleSelect: document.querySelector('#uiScaleSelect'),
        highContrastToggle: document.querySelector('#highContrastToggle'),
        pauseWhenHiddenToggle: document.querySelector('#pauseWhenHiddenToggle'),
        adaptivePerformanceToggle: document.querySelector('#adaptivePerformanceToggle'),
        runtimePerformanceBadge: document.querySelector('#runtimePerformanceBadge'),
        runtimePerformanceDetail: document.querySelector('#runtimePerformanceDetail'),
        storageStatus: document.querySelector('#storageStatus'),
        storageStatusDetail: document.querySelector('#storageStatusDetail'),
        openDiagnosticsButton: document.querySelector('#openDiagnosticsButton'),
        saveNowButton: document.querySelector('#saveNowButton'),
        runHealthCheckButton: document.querySelector('#runHealthCheckButton'),
        releaseHealthBadge: document.querySelector('#releaseHealthBadge'),
        releaseHealthDetail: document.querySelector('#releaseHealthDetail'),
        assetHealthBadge: document.querySelector('#assetHealthBadge'),
        assetHealthDetail: document.querySelector('#assetHealthDetail')
    };

    const VISUAL_SPECIES = Object.freeze(['dog', 'clippy', 'cockatiel', 'crab', 'mod', 'rocky', 'rubber-duck', 'snake', 'zappy']);
    const HAT_COMPATIBLE_SPECIES = Object.freeze(['dog', 'crab']);
    const HAND_ACCESSORY_KEYS = new Set(['violet-beacon-v1', 'prism-beacon-v2', 'dual-orbit-v3', 'aurora-orbit-v4']);
    const SPECIES_LABELS = Object.freeze({
        dog: 'Perro', clippy: 'Clippy', cockatiel: 'Ninfa', crab: 'Cangrejo',
        mod: 'Mod', rocky: 'Rocky', 'rubber-duck': 'Patito de goma', snake: 'Serpiente', zappy: 'Zappy'
    });
    const COLOR_LABELS = Object.freeze({
        akita: 'Akita', black: 'Negro', blue: 'Azul', brown: 'Café', green: 'Verde', gray: 'Gris', lightbrown: 'Café claro',
        mint: 'Menta', orange: 'Naranja', pink: 'Rosa', purple: 'Morado', red: 'Rojo', white: 'Blanco', yellow: 'Amarillo'
    });
    const TOY_LABELS = Object.freeze({
        tennis: { icon: '🎾', name: 'Pelota clásica' },
        yarn: { icon: '🧶', name: 'Ovillo de lana' },
        star: { icon: '⭐', name: 'Estrella saltarina' },
        'gx-orb': { icon: '🔮', name: 'Orbe GX' }
    });
    const SCENE_LABELS = Object.freeze({
        park: { icon: '🌳', name: 'Parque vivo' },
        rooftop: { icon: '🏙️', name: 'Azotea nocturna' },
        forest: { icon: '🌲', name: 'Bosque encantado' },
        cozy: { icon: '🛋️', name: 'Habitación acogedora' },
        'purple-room': { icon: '💜', name: 'Habitación violeta' },
        'army-stadium': { icon: '🏟️', name: 'Estadio ARMY' },
        'gx-city': { icon: '🌆', name: 'Ciudad GX' }
    });
    const SCENE_PROFILES = Object.freeze({
        park: { id: 'outdoor', badge: 'Exterior completo', description: 'Lluvia, nieve, niebla y tormentas recorren todo el parque.' },
        rooftop: { id: 'elevated', badge: 'Exterior elevado', description: 'Ciudad en profundidad, azotea protegida por barandal y superficies que reaccionan a lluvia o nieve.' },
        forest: { id: 'outdoor', badge: 'Exterior completo', description: 'El clima atraviesa dos profundidades de bosque y modifica vegetación, luz y suelo.' },
        cozy: { id: 'interior', badge: 'Interior protegido', description: 'La lluvia, nieve y niebla permanecen fuera, visibles a través de la ventana.' },
        'purple-room': { id: 'interior', badge: 'Interior luminoso', description: 'Una habitación violeta con colección musical, luces ambientales y clima visible desde la ventana.' },
        'army-stadium': { id: 'venue', badge: 'Recinto de concierto', description: 'Un estadio cubierto con graderías luminosas, escenario vivo y un mar de luces de la comunidad.' },
        'gx-city': { id: 'outdoor', badge: 'Exterior urbano', description: 'El clima afecta edificios, neones, calle y reflejos de Ciudad GX.' }
    });
    const EFFECT_LABELS = Object.freeze({
        none: { icon: '○', name: 'Sin efecto' },
        paws: { icon: '🐾', name: 'Rastro de huellas' },
        sparkles: { icon: '✨', name: 'Destellos' },
        hearts: { icon: '💗', name: 'Corazones' },
        neon: { icon: '⚡', name: 'Aura neón' }
    });
    const MUSIC_LABELS = Object.freeze({
        'park-live': { icon: '♧', name: 'Brisa del parque', kind: 'ambient' },
        'violet-moon': { icon: '☾', name: 'Luna violeta', kind: 'ambient' },
        'pink-dawn': { icon: '◒', name: 'Amanecer rosa', kind: 'ambient' },
        starlight: { icon: '✦', name: 'Luz de estrellas', kind: 'ambient' },
        'spring-leaf': { icon: '❧', name: 'Primavera suave', kind: 'ambient' },
        'violet-city': { icon: '▥', name: 'Ciudad violeta', kind: 'ambient' },
        'pearl-aurora': { icon: '◇', name: 'Aurora perlada', kind: 'ambient' },
        anpanman: { icon: '★', name: 'Anpanman', kind: 'song' },
        '21st-century-girl': { icon: '☄', name: '21st Century Girl', kind: 'song' },
        coffee: { icon: '☕', name: 'Coffee', kind: 'song' },
        home: { icon: '⌂', name: 'HOME', kind: 'song' },
        wings: { icon: '✧', name: 'Wings', kind: 'song' },
        mikrokosmos: { icon: '✺', name: 'Mikrokosmos', kind: 'song' },
        'make-it-right': { icon: '♡', name: 'Make It Right', kind: 'song' },
        'two-three': { icon: '∴', name: '2! 3!', kind: 'song' },
        'house-of-cards': { icon: '◈', name: 'House of Cards', kind: 'song' },
        hooligan: { icon: '⚡', name: 'Hooligan', kind: 'song' },
        'personal-eleven': { icon: '✦', name: 'Pista personal 11', kind: 'song' }
    });
    const SCENE_MUSIC_MAP = Object.freeze({
        park: 'park-live',
        rooftop: 'violet-city',
        forest: 'spring-leaf',
        cozy: 'pink-dawn',
        'purple-room': 'violet-moon',
        'army-stadium': 'starlight',
        'gx-city': 'pearl-aurora'
    });
    const PERSONAL_MUSIC_KEY = 'personal-eleven';
    const PRIVATE_MUSIC_CAPACITY = 11;
    const SONG_DISC_KEYS = new Set([
        'anpanman', '21st-century-girl', 'coffee', 'home', 'wings',
        'mikrokosmos', 'make-it-right', 'two-three', 'house-of-cards', 'hooligan', PERSONAL_MUSIC_KEY
    ]);
    const SONG_TRACK_FILES = Object.freeze({
        anpanman: 'unlockable/anpanman.mp3',
        '21st-century-girl': 'unlockable/21st-century-girl.mp3',
        coffee: 'unlockable/coffee.mp3',
        home: 'unlockable/home.mp3',
        wings: 'unlockable/wings.mp3',
        mikrokosmos: 'unlockable/mikrokosmos.mp3',
        'make-it-right': 'unlockable/make-it-right.mp3',
        'two-three': 'unlockable/two-three.mp3',
        'house-of-cards': 'unlockable/house-of-cards.mp3',
        hooligan: 'unlockable/hooligan.mp3'
    });
    const MUSIC_VAULT_DB = 'gx-pets-army-private-music';
    const MUSIC_VAULT_STORE = 'tracks';
    const MUSIC_VAULT_VERSION = 1;
    const MUSIC_TRACKS = Object.freeze({
        'park-live': { file: 'ambient-park.wav', credit: 'Pista ambiental original · Parque vivo · 1:04' },
        'violet-city': { file: 'ambient-rooftop.wav', credit: 'Pista ambiental original · Azotea nocturna · 1:04' },
        'spring-leaf': { file: 'ambient-forest.wav', credit: 'Pista ambiental original · Bosque encantado · 1:04' },
        'pink-dawn': { file: 'ambient-cozy.wav', credit: 'Pista ambiental original · Habitación acogedora · 1:04' },
        'violet-moon': { file: 'violet-moon.wav', credit: 'Pista ambiental original · Habitación violeta · 1:04' },
        starlight: { file: 'ambient-stadium.wav', credit: 'Pista ambiental original · Estadio vivo · 1:04' },
        'pearl-aurora': { file: 'ambient-gx-city.wav', credit: 'Pista ambiental original · Ciudad GX · 1:04' }
    });
    const COMMUNITY_EVENTS = Object.freeze([
        { id: 'violet-pulse-night', icon: '🎆', name: 'Noche del pulso violeta', description: 'El estadio enciende sus reflectores para una celebración nocturna con confeti y un mar de luces.', scene: 'army-stadium', phase: 'night', weather: 'clear', theme: 'concert', rewardCoins: 16 },
        { id: 'lantern-festival', icon: '🏮', name: 'Festival de faroles', description: 'Faroles cálidos recorren el parque mientras las mascotas se reúnen para recibir la noche.', scene: 'park', phase: 'dusk', weather: 'clear', theme: 'lantern', rewardCoins: 10 },
        { id: 'gx-meteor-shower', icon: '🌠', name: 'Lluvia de estrellas GX', description: 'La azotea se convierte en el mejor mirador para pedir deseos bajo una lluvia de estrellas.', scene: 'rooftop', phase: 'night', weather: 'clear', theme: 'meteor', rewardCoins: 12 },
        { id: 'firefly-meetup', icon: '✨', name: 'Encuentro de luciérnagas', description: 'El bosque se ilumina suavemente para una caminata comunitaria entre destellos verdes.', scene: 'forest', phase: 'night', weather: 'clear', theme: 'firefly', rewardCoins: 11 },
        { id: 'cozy-coffee-evening', icon: '☕', name: 'Tarde de café y mascotas', description: 'Una pausa tranquila en la habitación acogedora para descansar, escuchar música y compartir historias.', scene: 'cozy', phase: 'dusk', weather: 'rain', theme: 'cozy', rewardCoins: 9 },
        { id: 'violet-record-club', icon: '💿', name: 'Club del disco violeta', description: 'La colección musical toma protagonismo en una reunión dedicada a descubrir nuevos discos.', scene: 'purple-room', phase: 'night', weather: 'clear', theme: 'concert', rewardCoins: 12 },
        { id: 'gx-neon-parade', icon: '🌈', name: 'Desfile de neón GX', description: 'Ciudad GX celebra una ruta de colores, señales brillantes y reflejos que atraviesan sus calles.', scene: 'gx-city', phase: 'night', weather: 'clear', theme: 'neon', rewardCoins: 14 },
        { id: 'dawn-picnic', icon: '🌅', name: 'Picnic del amanecer', description: 'La comunidad comienza el día en el parque con una reunión luminosa y juegos para las mascotas.', scene: 'park', phase: 'dawn', weather: 'clear', theme: 'lantern', rewardCoins: 8 },
        { id: 'prismatic-concert', icon: '🔮', name: 'Concierto prismático', description: 'Una noche de concierto transforma el escenario del estadio en un espectáculo de luz cambiante.', scene: 'army-stadium', phase: 'night', weather: 'clear', theme: 'neon', rewardCoins: 18 },
        { id: 'moon-wishes', icon: '🌙', name: 'Deseos bajo la luna', description: 'El bosque abre un claro especial para dejar mensajes, contemplar la luna y acompañar a los pets.', scene: 'forest', phase: 'night', weather: 'fog', theme: 'firefly', rewardCoins: 11 },
        { id: 'stadium-light-wave', icon: '💡', name: 'Ola de luces del estadio', description: 'Las gradas coordinan una ola luminosa que recorre todo el estadio de un extremo al otro.', scene: 'army-stadium', phase: 'night', weather: 'clear', theme: 'concert', rewardCoins: 15 },
        { id: 'rooftop-aurora', icon: '🌌', name: 'Aurora sobre la azotea', description: 'Una aurora inesperada colorea el cielo urbano para una sesión comunitaria de fotografías.', scene: 'rooftop', phase: 'night', weather: 'clear', theme: 'meteor', rewardCoins: 13 },
        { id: 'pet-friendship-day', icon: '💗', name: 'Día de la amistad pet', description: 'Todos los compañeros celebran sus vínculos con juegos, saludos y pequeños corazones en el parque.', scene: 'park', phase: 'day', weather: 'clear', theme: 'hearts', rewardCoins: 10 },
        { id: 'urban-rainbeat', icon: '🌧️', name: 'Ritmo de lluvia urbana', description: 'La lluvia convierte las calles de Ciudad GX en un escenario de reflejos y ritmo ambiental.', scene: 'gx-city', phase: 'night', weather: 'rain', theme: 'neon', rewardCoins: 13 }
    ]);
    const WEATHER_ORIGINS = Object.freeze([
        'https://geocoding-api.open-meteo.com/*',
        'https://api.open-meteo.com/*'
    ]);

    const PERSONALITY_LABELS = Object.freeze({
        playful: { name: 'Juguetón', description: 'Busca más momentos de juego y celebra los juguetes.' },
        sleepy: { name: 'Dormilón', description: 'Prefiere pausas tranquilas y siestas con sus amigos.' },
        curious: { name: 'Curioso', description: 'Se interesa especialmente por pestañas y notificaciones.' },
        affectionate: { name: 'Cariñoso', description: 'Disfruta saludos, caricias e interacciones cercanas.' },
        independent: { name: 'Independiente', description: 'Socializa menos, pero sus vínculos crecen con fuerza.' },
        energetic: { name: 'Enérgico', description: 'Reacciona con entusiasmo a carreras y juguetes.' }
    });
    const SOCIAL_LABELS = Object.freeze({
        greet: { icon: '👋', message: 'se saludaron' },
        play: { icon: '🎾', message: 'jugaron juntos' },
        walk: { icon: '🐾', message: 'pasearon juntos' },
        nap: { icon: '💤', message: 'descansaron juntos' }
    });
    const DAILY_COMPLETION_BONUS = 12;

    const defaultSettings = {
        speciesId: 'dog',
        color: 'akita',
        size: 'medium',
        tabReactions: true,
        cursorFollow: true,
        richTabs: false,
        selectedPetId: undefined,
        selectedToy: 'tennis',
        selectedDisc: 'park-live',
        musicMode: 'ambient',
        musicEnabled: true,
        musicVolume: 0.32,
        dayPhase: 'auto',
        season: 'auto',
        weather: 'auto',
        ambientIntensity: 'normal',
        reducedMotion: false,
        socialInteractions: true,
        activeScene: 'park',
        activeEffect: 'none',
        activeCommunityEvent: '',
        communityEventVisits: {},
        weatherCity: '',
        weatherLocation: undefined,
        realWeather: undefined,
        realWeatherUpdatedAt: 0,
        onboardingComplete: false,
        onboardingVersion: 1,
        uiScale: 'normal',
        highContrast: false,
        pauseWhenHidden: true,
        adaptivePerformance: true
    };
    let settings = { ...defaultSettings };
    let profile = new GX.PlayerProfile();
    let careSystem = new GX.PetCareSystem();
    let petProfiles = new GX.PetProfileSystem();
    let socialSystem = new GX.PetSocialSystem();
    const DAILY_MISSIONS = Object.freeze([
        { id: 'daily-hello', name: 'Buenos días', description: 'Saluda 3 veces a tus mascotas.', event: 'hello', target: 3, rewardCoins: 8, icon: '👋' },
        { id: 'daily-ball', name: 'Hora de jugar', description: 'Atrapa 3 juguetes.', event: 'ball', target: 3, rewardCoins: 10, icon: '🎾' },
        { id: 'daily-target', name: 'En movimiento', description: 'Atrapa 4 pestañas o notificaciones.', event: 'target', target: 4, rewardCoins: 12, icon: '🗂️' },
        { id: 'daily-care', name: 'Compañero atento', description: 'Realiza 3 cuidados.', event: 'care', target: 3, rewardCoins: 9, icon: '💗' },
        { id: 'daily-friend', name: 'Día de amistad', description: 'Forma una nueva amistad.', event: 'friend', target: 1, rewardCoins: 14, icon: '❤️' },
        { id: 'daily-social', name: 'Vida en compañía', description: 'Presencia 2 interacciones sociales.', event: 'social', target: 2, rewardCoins: 11, icon: '🐾' },
        { id: 'daily-rest', name: 'Una buena siesta', description: 'Ayuda a una mascota a descansar.', event: 'rest', target: 1, rewardCoins: 7, icon: '💤' },
        { id: 'daily-toy', name: 'Caja variada', description: 'Lanza 2 juguetes durante el día.', event: 'toy', target: 2, rewardCoins: 9, icon: '🧸' },
        { id: 'daily-accessory', name: 'Cambio de estilo', description: 'Equipa un accesorio.', event: 'accessory', target: 1, rewardCoins: 8, icon: '🎩' }
    ]);
    let missionTracker = new GX.DailyMissionTracker(DAILY_MISSIONS, localDateKey());
    const achievementCatalog = new GX.AchievementCatalog([
        { id: 'first-hello', name: 'Hola, mascota', description: 'Haz que una mascota te salude.', target: 1, rewardCoins: 5, icon: '👋' },
        { id: 'ball-player', name: 'Buen lanzamiento', description: 'Atrapa 5 juguetes.', target: 5, rewardCoins: 10, icon: '🎾' },
        { id: 'tab-scout', name: 'Explorador de pestañas', description: 'Atrapa 10 cambios de pestaña.', target: 10, rewardCoins: 15, icon: '🗂️' },
        { id: 'notification-hunter', name: 'Cazador de alertas', description: 'Atrapa 5 notificaciones.', target: 5, rewardCoins: 15, icon: '🔔' },
        { id: 'first-friend', name: 'Mejores amigos', description: 'Consigue que dos mascotas se hagan amigas.', target: 1, rewardCoins: 10, icon: '❤️' },
        { id: 'caregiver', name: 'Cuidador GX', description: 'Realiza 20 cuidados.', target: 20, rewardCoins: 25, icon: '💗' },
        { id: 'toy-collector', name: 'Caja de juguetes', description: 'Desbloquea los tres juguetes especiales.', target: 3, rewardCoins: 30, icon: '🧸' },
        { id: 'scene-collector', name: 'Viajero GX', description: 'Desbloquea tres fondos adicionales.', target: 3, rewardCoins: 30, icon: '🌆' },
        { id: 'effect-collector', name: 'Brillo propio', description: 'Desbloquea tres efectos visuales.', target: 3, rewardCoins: 25, icon: '✨' },
        { id: 'coin-collector', name: 'Ahorrador GX', description: 'Reúne 100 monedas mediante actividades.', target: 100, rewardCoins: 20, icon: '🪙' }
    ]);
    const shopCatalog = new GX.ShopCatalog([
        { id: 'hat-party', name: 'Gorro de fiesta', price: 15, slot: 'hat', speciesIds: [...HAT_COMPATIBLE_SPECIES], assetKey: 'party' },
        { id: 'hat-crown', name: 'Corona GX', price: 40, slot: 'hat', speciesIds: [...HAT_COMPATIBLE_SPECIES], assetKey: 'crown' },
        { id: 'hat-wizard', name: 'Sombrero mágico', price: 65, slot: 'hat', speciesIds: [...HAT_COMPATIBLE_SPECIES], assetKey: 'wizard' },
        { id: 'hat-cap', name: 'Gorra GX', price: 35, slot: 'hat', speciesIds: [...HAT_COMPATIBLE_SPECIES], assetKey: 'cap' },
        { id: 'hat-headphones', name: 'Auriculares GX', price: 55, slot: 'hat', speciesIds: [...HAT_COMPATIBLE_SPECIES], assetKey: 'headphones' },
        { id: 'hat-violet-beacon-v1', name: 'Faro violeta I', price: 30, slot: 'hand', speciesIds: [...HAT_COMPATIBLE_SPECIES], assetKey: 'violet-beacon-v1' },
        { id: 'hat-prism-beacon-v2', name: 'Prisma violeta II', price: 45, slot: 'hand', speciesIds: [...HAT_COMPATIBLE_SPECIES], assetKey: 'prism-beacon-v2' },
        { id: 'hat-dual-orbit-v3', name: 'Órbita doble III', price: 60, slot: 'hand', speciesIds: [...HAT_COMPATIBLE_SPECIES], assetKey: 'dual-orbit-v3' },
        { id: 'hat-aurora-orbit-v4', name: 'Aurora orbital IV', price: 80, slot: 'hand', speciesIds: [...HAT_COMPATIBLE_SPECIES], assetKey: 'aurora-orbit-v4' },
        { id: 'toy-tennis', name: 'Pelota clásica', price: 0, slot: 'toy', assetKey: 'tennis' },
        { id: 'toy-yarn', name: 'Ovillo de lana', price: 20, slot: 'toy', assetKey: 'yarn' },
        { id: 'toy-star', name: 'Estrella saltarina', price: 35, slot: 'toy', assetKey: 'star' },
        { id: 'toy-gx-orb', name: 'Orbe GX', price: 60, slot: 'toy', assetKey: 'gx-orb' },
        { id: 'scene-park', name: 'Parque vivo', price: 0, slot: 'scene', assetKey: 'park' },
        { id: 'scene-rooftop', name: 'Azotea nocturna', price: 45, slot: 'scene', assetKey: 'rooftop' },
        { id: 'scene-forest', name: 'Bosque encantado', price: 55, slot: 'scene', assetKey: 'forest' },
        { id: 'scene-cozy', name: 'Habitación acogedora', price: 65, slot: 'scene', assetKey: 'cozy' },
        { id: 'scene-purple-room', name: 'Habitación violeta', price: 95, slot: 'scene', assetKey: 'purple-room' },
        { id: 'scene-army-stadium', name: 'Estadio ARMY', price: 140, slot: 'scene', assetKey: 'army-stadium' },
        { id: 'scene-gx-city', name: 'Ciudad GX', price: 85, slot: 'scene', assetKey: 'gx-city' },
        { id: 'effect-none', name: 'Sin efecto', price: 0, slot: 'effect', assetKey: 'none' },
        { id: 'effect-paws', name: 'Rastro de huellas', price: 25, slot: 'effect', assetKey: 'paws' },
        { id: 'effect-sparkles', name: 'Destellos', price: 35, slot: 'effect', assetKey: 'sparkles' },
        { id: 'effect-hearts', name: 'Corazones', price: 45, slot: 'effect', assetKey: 'hearts' },
        { id: 'effect-neon', name: 'Aura neón', price: 70, slot: 'effect', assetKey: 'neon' },
        { id: 'music-anpanman', name: 'Anpanman', price: 30, slot: 'music', assetKey: 'anpanman' },
        { id: 'music-21st-century-girl', name: '21st Century Girl', price: 35, slot: 'music', assetKey: '21st-century-girl' },
        { id: 'music-coffee', name: 'Coffee', price: 40, slot: 'music', assetKey: 'coffee' },
        { id: 'music-home', name: 'HOME', price: 45, slot: 'music', assetKey: 'home' },
        { id: 'music-wings', name: 'Wings', price: 50, slot: 'music', assetKey: 'wings' },
        { id: 'music-mikrokosmos', name: 'Mikrokosmos', price: 55, slot: 'music', assetKey: 'mikrokosmos' },
        { id: 'music-make-it-right', name: 'Make It Right', price: 60, slot: 'music', assetKey: 'make-it-right' },
        { id: 'music-two-three', name: '2! 3!', price: 65, slot: 'music', assetKey: 'two-three' },
        { id: 'music-house-of-cards', name: 'House of Cards', price: 75, slot: 'music', assetKey: 'house-of-cards' },
        { id: 'music-hooligan', name: 'Hooligan', price: 85, slot: 'music', assetKey: 'hooligan' }
    ]);
    const collectionCatalog = new GX.CollectionCatalog(shopCatalog.list().map((item) => ({
        id: item.id,
        name: item.name,
        category: item.slot,
        icon: item.slot === 'toy'
            ? TOY_LABELS[item.assetKey]?.icon
            : item.slot === 'hand'
                ? '🔦'
            : item.slot === 'scene'
                ? SCENE_LABELS[item.assetKey]?.icon
                : item.slot === 'effect'
                    ? EFFECT_LABELS[item.assetKey]?.icon
                    : item.slot === 'music'
                        ? MUSIC_LABELS[item.assetKey]?.icon
                        : '🎩'
    })));
    const weatherProvider = new GX.OpenMeteoWeatherProvider({ language: 'es' });
    let currentShopTab = 'hats';
    let currentInventoryTab = 'all';
    let saveTimer;
    let toastTimer;
    let careRefreshTimer;
    let socialTimer;
    let lastEnvironmentVisualKey = '';
    let onboardingRequired = false;
    let migratedRemovedPets = 0;
    let lastEffectParticleAt = 0;
    let weatherRequest;
    let frameCount = 0;
    let lastFrameAt = performance.now();
    let consecutiveFrameErrors = 0;
    let lastRecoveryAt = 0;
    let lastEngineError;
    const diagnosticEntries = [];
    let activitySequence = 0;
    let lastActivityFingerprint = '';
    let currentTargetKind;
    let currentCatchMessage = '¡Atrapada!';
    let cursorQueued = false;
    let latestCursorPoint;
    let ballDirection = 1;
    let saveDirty = true;
    let saveInFlight = Promise.resolve();
    let lastSavedAt = 0;
    const unavailableMusicTracks = new Set();
    const privateMusicUrls = new Map();
    const privateMusicRecords = new Map();
    let privateMusicDatabase;
    let runtimePerformance = 'balanced';
    let averageFrameMs = 16.7;
    let slowFrameScore = 0;
    let fastFrameScore = 0;
    let lastPerformanceUiAt = 0;
    let pausedByVisibility = false;
    const sessionId = `panel-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
    const sessionStartedAt = Date.now();
    let sessionPauseCount = 0;
    let sessionResumeCount = 0;
    let sessionRecoveryCount = 0;
    let sessionStallCount = 0;
    let sessionSlowFrameCount = 0;
    let sessionWorstFrameMs = 0;
    let sessionPeakMemoryBytes = 0;
    let sessionSaveCount = 0;
    let sessionSaveFailureCount = 0;
    let lastHealthCheck;
    let settingsFocusReturn;
    let onboardingFocusReturn;
    const BALL_RADIUS = 7;
    const BALL_GRAVITY = 720;
    const memoryStorage = new Map();

    const sceneSize = () => ({
        width: Math.max(180, Math.floor(elements.scene.clientWidth || innerWidth || 320)),
        height: Math.max(120, Math.floor(elements.scene.clientHeight || (innerHeight - 77) || 480)),
        floor: 18
    });
    const initial = sceneSize();
    const assetBase = isExtension
        ? chrome.runtime.getURL('assets/pets')
        : './assets/pets';
    const hatsBase = isExtension
        ? chrome.runtime.getURL('assets/hats')
        : './assets/hats';
    const handsBase = isExtension
        ? chrome.runtime.getURL('assets/hand-accessories')
        : './assets/hand-accessories';
    const audioBase = isExtension
        ? chrome.runtime.getURL('assets/audio')
        : './assets/audio';
    const world = new GX.World(initial.width, initial.height, initial.floor, new Date().getHours(), {
        hemisphere: 'north',
        weather: { kind: 'clear', source: 'manual' }
    });
    const renderer = new GX.DomGifRenderer(
        elements.scene,
        new GX.LayeredLegacyGifAssetResolver({ baseUri: assetBase, hatsUri: hatsBase, handsUri: handsBase }),
        { pixelated: true, scaleMode: 'constant-pixel-density' }
    );
    const engine = new GX.GxPetsEngine({
        world,
        renderer,
        species: GX.createBuiltInSpeciesCatalog()
    });
    const loop = new GX.GameLoop(new GX.BrowserFrameScheduler(), (deltaMs) => {
        frameCount += 1;
        lastFrameAt = performance.now();
        sampleRuntimePerformance(deltaMs);
        updateBall(deltaMs);
        engine.update(deltaMs);
        renderActiveEffect();
        applyEnvironmentVisuals();
        renderBall();
        consecutiveFrameErrors = 0;
        updateEngineStatus();
    }, {
        onError(error) {
            consecutiveFrameErrors += 1;
            lastEngineError = serializeError(error);
            recordDiagnostic('frame-error', lastEngineError);
            updateEngineStatus('error recuperado');
            if (consecutiveFrameErrors <= 2) recoverRuntime('frame-error');
        }
    });

    function sampleRuntimePerformance(deltaMs) {
        if (!Number.isFinite(deltaMs) || deltaMs <= 0 || deltaMs > 250) return;
        sessionWorstFrameMs = Math.max(sessionWorstFrameMs, deltaMs);
        if (deltaMs > 50) sessionSlowFrameCount += 1;
        const usedHeap = Number(globalThis.performance?.memory?.usedJSHeapSize);
        if (Number.isFinite(usedHeap)) sessionPeakMemoryBytes = Math.max(sessionPeakMemoryBytes, usedHeap);
        averageFrameMs = averageFrameMs * 0.97 + deltaMs * 0.03;
        if (!settings.adaptivePerformance || settings.reducedMotion) {
            setRuntimePerformance(settings.reducedMotion ? 'reduced' : 'balanced');
            slowFrameScore = 0;
            fastFrameScore = 0;
            return;
        }
        if (averageFrameMs > 29) {
            slowFrameScore += 1;
            fastFrameScore = Math.max(0, fastFrameScore - 2);
        } else if (averageFrameMs < 21) {
            fastFrameScore += 1;
            slowFrameScore = Math.max(0, slowFrameScore - 1);
        } else {
            slowFrameScore = Math.max(0, slowFrameScore - 1);
            fastFrameScore = Math.max(0, fastFrameScore - 1);
        }
        if (runtimePerformance !== 'constrained' && slowFrameScore >= 180) {
            setRuntimePerformance('constrained');
            slowFrameScore = 0;
            recordDiagnostic('adaptive-performance', { mode: 'constrained', averageFrameMs: Math.round(averageFrameMs) });
        } else if (runtimePerformance === 'constrained' && fastFrameScore >= 600) {
            setRuntimePerformance('balanced');
            fastFrameScore = 0;
            recordDiagnostic('adaptive-performance', { mode: 'balanced', averageFrameMs: Math.round(averageFrameMs) });
        }
        if (performance.now() - lastPerformanceUiAt > 1800) renderSystemStatus();
    }

    function setRuntimePerformance(mode) {
        const normalized = ['balanced', 'constrained', 'reduced'].includes(mode) ? mode : 'balanced';
        if (runtimePerformance === normalized && elements.scene.dataset.runtimePerformance === normalized) return;
        runtimePerformance = normalized;
        elements.scene.dataset.runtimePerformance = normalized;
        renderSystemStatus();
    }

    function applySystemPreferences() {
        document.body.dataset.uiScale = settings.uiScale;
        document.body.dataset.highContrast = settings.highContrast ? 'true' : 'false';
        if (!settings.adaptivePerformance && runtimePerformance === 'constrained') setRuntimePerformance('balanced');
        if (settings.reducedMotion) setRuntimePerformance('reduced');
        else if (runtimePerformance === 'reduced') setRuntimePerformance('balanced');
        if (elements.musicPlayer) elements.musicPlayer.dataset.reducedMotion = settings.reducedMotion ? 'true' : 'false';
    }

    function selectedMusicTrack() {
        if (MUSIC_TRACKS[settings.selectedDisc]) return MUSIC_TRACKS[settings.selectedDisc];
        const privateUrl = privateMusicUrls.get(settings.selectedDisc);
        if (privateUrl) return { url: privateUrl, credit: 'Bóveda privada · guardada únicamente en este dispositivo' };
        if (unavailableMusicTracks.has(settings.selectedDisc)) return undefined;
        const file = SONG_TRACK_FILES[settings.selectedDisc];
        return file ? { file, credit: 'Canci\u00F3n desbloqueable \u00B7 archivo local' } : undefined;
    }

    function openPrivateMusicVault() {
        if (privateMusicDatabase) return Promise.resolve(privateMusicDatabase);
        if (!globalThis.indexedDB) return Promise.reject(new Error('IndexedDB no está disponible'));
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(MUSIC_VAULT_DB, MUSIC_VAULT_VERSION);
            request.onupgradeneeded = () => {
                const database = request.result;
                if (!database.objectStoreNames.contains(MUSIC_VAULT_STORE)) {
                    database.createObjectStore(MUSIC_VAULT_STORE, { keyPath: 'key' });
                }
            };
            request.onsuccess = () => {
                privateMusicDatabase = request.result;
                privateMusicDatabase.onversionchange = () => privateMusicDatabase.close();
                resolve(privateMusicDatabase);
            };
            request.onerror = () => reject(request.error || new Error('No se pudo abrir la bóveda musical'));
        });
    }

    function musicVaultRequest(mode, operation) {
        return openPrivateMusicVault().then((database) => new Promise((resolve, reject) => {
            const transaction = database.transaction(MUSIC_VAULT_STORE, mode);
            const store = transaction.objectStore(MUSIC_VAULT_STORE);
            let request;
            try {
                request = operation(store);
            } catch (error) {
                reject(error);
                return;
            }
            transaction.oncomplete = () => resolve(request?.result);
            transaction.onerror = () => reject(transaction.error || request?.error || new Error('Falló el almacenamiento local'));
            transaction.onabort = () => reject(transaction.error || new Error('Se canceló el almacenamiento local'));
        }));
    }

    function updatePrivateMusicUrl(record) {
        const previous = privateMusicUrls.get(record.key);
        if (previous) URL.revokeObjectURL(previous);
        privateMusicRecords.set(record.key, record);
        privateMusicUrls.set(record.key, URL.createObjectURL(record.blob));
        unavailableMusicTracks.delete(record.key);
    }

    function renderPrivateMusicVault(message = '', tone = '') {
        const count = privateMusicRecords.size;
        if (elements.privateMusicVaultCount) elements.privateMusicVaultCount.textContent = `${count}/${PRIVATE_MUSIC_CAPACITY} guardadas`;
        if (elements.clearPrivateMusicButton) elements.clearPrivateMusicButton.disabled = count === 0;
        if (elements.privateMusicVaultStatus) {
            elements.privateMusicVaultStatus.textContent = message || (count
                ? 'La música está disponible sin conexión en este dispositivo.'
                : `Puedes seleccionar las ${PRIVATE_MUSIC_CAPACITY} canciones a la vez.`);
            elements.privateMusicVaultStatus.className = `private-music-vault__status${tone ? ` is-${tone}` : ''}`;
        }
    }

    async function initializePrivateMusicVault() {
        try {
            const records = await musicVaultRequest('readonly', (store) => store.getAll());
            for (const record of records || []) {
                if (SONG_DISC_KEYS.has(record?.key) && record.blob instanceof Blob) updatePrivateMusicUrl(record);
            }
            if (navigator.storage?.persist) void navigator.storage.persist().catch(() => false);
            renderPrivateMusicVault();
        } catch (error) {
            renderPrivateMusicVault('Este navegador no permite guardar música privada.', 'error');
            recordDiagnostic('private-music-vault-error', serializeError(error));
        }
    }

    function normalizePrivateMusicName(filename) {
        return filename
            .replace(/\.[^.]+$/, '')
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '');
    }

    function privateMusicKeyForFile(file) {
        const normalized = normalizePrivateMusicName(file.name);
        const aliases = {
            anpanman: 'anpanman',
            'anpanman-bts': 'anpanman',
            '21st-century-girl': '21st-century-girl',
            '21st-century-girl-bts': '21st-century-girl',
            coffee: 'coffee', 'coffee-bts': 'coffee',
            home: 'home', 'home-bts': 'home',
            wings: 'wings', 'wings-bts': 'wings',
            mikrokosmos: 'mikrokosmos', 'mikrokosmos-bts': 'mikrokosmos',
            'make-it-right': 'make-it-right', 'make-it-right-bts': 'make-it-right',
            'two-three': 'two-three', '2-3': 'two-three', '2-3-bts': 'two-three',
            'house-of-cards': 'house-of-cards', 'house-of-cards-bts': 'house-of-cards',
            hooligan: 'hooligan', 'hooligan-bts': 'hooligan'
        };
        return aliases[normalized] || PERSONAL_MUSIC_KEY;
    }

    async function importPrivateMusic(files) {
        const accepted = [];
        const skipped = [];
        for (const file of files) {
            const key = privateMusicKeyForFile(file);
            if (!key) {
                skipped.push(file.name);
                continue;
            }
            const record = {
                key,
                name: file.name,
                type: file.type || 'audio/mpeg',
                size: file.size,
                updatedAt: Date.now(),
                blob: file
            };
            await musicVaultRequest('readwrite', (store) => store.put(record));
            updatePrivateMusicUrl(record);
            if (!accepted.includes(key)) accepted.push(key);
        }
        renderMusicPlayer();
        if (accepted.length) {
            renderPrivateMusicVault(`${accepted.length} ${accepted.length === 1 ? 'canción guardada' : 'canciones guardadas'}${skipped.length ? ` · ${skipped.length} sin nombre reconocido` : ''}.`, 'success');
            showToast(`${accepted.length} pista${accepted.length === 1 ? '' : 's'} guardada${accepted.length === 1 ? '' : 's'} en este dispositivo`);
        } else {
            renderPrivateMusicVault('No reconocí los nombres. Consulta la guía de música para usar los nombres esperados.', 'error');
        }
    }

    async function clearPrivateMusicVault() {
        await musicVaultRequest('readwrite', (store) => store.clear());
        for (const url of privateMusicUrls.values()) URL.revokeObjectURL(url);
        privateMusicUrls.clear();
        privateMusicRecords.clear();
        if (SONG_DISC_KEYS.has(settings.selectedDisc)) {
            elements.musicAudio?.pause();
            elements.musicAudio?.removeAttribute('src');
            if (elements.musicAudio) elements.musicAudio.dataset.track = '';
        }
        if (settings.selectedDisc === PERSONAL_MUSIC_KEY) {
            settings.musicMode = 'ambient';
            settings.selectedDisc = ambientDiscForScene();
        }
        renderPrivateMusicVault('Bóveda vacía. No se borraron tus discos ni tu progreso.');
        renderMusicPlayer();
    }

    function registerWebApp() {
        if (isExtension || !('serviceWorker' in navigator)) return;
        const secureContext = location.protocol === 'https:' || ['localhost', '127.0.0.1'].includes(location.hostname);
        if (!secureContext) return;
        navigator.serviceWorker.register('./service-worker.js', { updateViaCache: 'none' }).catch((error) => {
            recordDiagnostic('service-worker-error', serializeError(error));
        });
    }

    function ambientDiscForScene(sceneId = settings.activeScene) {
        return SCENE_MUSIC_MAP[sceneId] || SCENE_MUSIC_MAP.park;
    }

    function syncMusicToScene({ autoplay = false } = {}) {
        settings.musicMode = 'ambient';
        settings.selectedDisc = ambientDiscForScene();
        applyMusicSelection({ autoplay });
    }

    function renderMusicLibrary() {
        if (!elements.musicLibrary) return;
        elements.musicLibrary.textContent = '';
        const ambientKey = ambientDiscForScene();
        const entries = [
            { key: ambientKey, available: true, ambient: true },
            ...[...SONG_DISC_KEYS].filter((key) => key !== PERSONAL_MUSIC_KEY || privateMusicRecords.has(key)).map((key) => ({
                key,
                available: key === PERSONAL_MUSIC_KEY ? privateMusicRecords.has(key) : profile.owns(`music-${key}`),
                ambient: false
            }))
        ];
        const availableCount = entries.filter((entry) => entry.available).length;
        if (elements.musicLibraryCount) {
            elements.musicLibraryCount.textContent = `${availableCount} ${availableCount === 1 ? 'disponible' : 'disponibles'}`;
        }
        for (const entry of entries) {
            const label = MUSIC_LABELS[entry.key];
            if (!label) continue;
            const selected = settings.selectedDisc === entry.key
                && (entry.ambient ? settings.musicMode !== 'song' : settings.musicMode === 'song');
            const card = document.createElement('article');
            card.className = `music-library-card${selected ? ' is-selected' : ''}${entry.available ? '' : ' is-locked'}`;
            card.setAttribute('role', 'listitem');

            const disc = document.createElement('i');
            disc.className = 'music-disc music-library-card__disc';
            disc.dataset.disc = entry.key;
            disc.setAttribute('aria-hidden', 'true');

            const title = document.createElement('strong');
            title.textContent = entry.key === PERSONAL_MUSIC_KEY && privateMusicRecords.get(entry.key)?.name
                ? privateMusicRecords.get(entry.key).name.replace(/\.[^.]+$/, '')
                : label.name;

            const meta = document.createElement('small');
            meta.textContent = entry.ambient
                ? `Pista de ${SCENE_LABELS[settings.activeScene]?.name || 'este fondo'}`
                : privateMusicRecords.has(entry.key)
                    ? 'Guardada en este dispositivo'
                    : entry.available ? 'Disco desbloqueado · audio por importar' : 'Disponible en la tienda';

            const button = document.createElement('button');
            button.className = 'music-library-card__action';
            button.type = 'button';
            button.dataset.musicKey = entry.key;
            button.dataset.musicKind = entry.ambient ? 'ambient' : 'song';
            button.disabled = selected || !entry.available;
            button.textContent = selected ? 'Seleccionado' : entry.available ? 'Seleccionar disco' : 'Bloqueado';
            button.setAttribute('aria-label', selected
                ? `${label.name}, disco seleccionado`
                : entry.available ? `Seleccionar ${label.name}` : `${label.name}, disco bloqueado`);

            card.append(disc, title, meta, button);
            elements.musicLibrary.append(card);
        }
    }

    function renderMusicPlayer(statusMessage = '') {
        if (!elements.musicPlayer || !elements.musicAudio) return;
        const track = selectedMusicTrack();
        const label = MUSIC_LABELS[settings.selectedDisc] || MUSIC_LABELS['park-live'];
        const privateTitle = settings.selectedDisc === PERSONAL_MUSIC_KEY && privateMusicRecords.get(settings.selectedDisc)?.name
            ? privateMusicRecords.get(settings.selectedDisc).name.replace(/\.[^.]+$/, '')
            : label.name;
        const isPlaying = Boolean(track) && !elements.musicAudio.paused;
        elements.musicNowDisc.dataset.disc = settings.selectedDisc;
        elements.musicTrackTitle.textContent = privateTitle;
        elements.musicVolumeRange.value = String(Math.round(settings.musicVolume * 100));
        elements.musicPlayer.dataset.reducedMotion = settings.reducedMotion ? 'true' : 'false';
        elements.musicPlayer.dataset.state = track ? (isPlaying ? 'playing' : 'paused') : 'pending';
        elements.musicToggleButton.disabled = !track;
        elements.musicToggleButton.textContent = isPlaying ? '\u275A\u275A' : '\u25B6';
        elements.musicToggleButton.setAttribute('aria-label', track
            ? (isPlaying ? 'Pausar m\u00FAsica' : 'Reproducir m\u00FAsica')
            : 'Pista local pendiente');
        elements.musicTrackStatus.textContent = statusMessage || (!track
            ? 'Pista local pendiente'
            : isPlaying
                ? track.credit
                : settings.musicEnabled
                    ? 'Lista para reproducir en bucle'
                    : 'M\u00FAsica desactivada');
        renderMusicLibrary();
    }

    function loadSelectedMusicTrack() {
        if (!elements.musicAudio) return false;
        const track = selectedMusicTrack();
        elements.musicAudio.volume = settings.musicVolume;
        elements.musicAudio.loop = true;
        if (!track) {
            elements.musicAudio.pause();
            elements.musicAudio.removeAttribute('src');
            elements.musicAudio.dataset.track = '';
            elements.musicAudio.load();
            renderMusicPlayer();
            return false;
        }
        if (elements.musicAudio.dataset.track !== settings.selectedDisc) {
            elements.musicAudio.src = track.url || `${audioBase}/${track.file}`;
            elements.musicAudio.dataset.track = settings.selectedDisc;
            elements.musicAudio.load();
        }
        renderMusicPlayer();
        return true;
    }

    async function startMusicPlayback({ quiet = false } = {}) {
        if (!settings.musicEnabled || !loadSelectedMusicTrack()) return false;
        try {
            await elements.musicAudio.play();
            renderMusicPlayer();
            return true;
        } catch (error) {
            renderMusicPlayer(selectedMusicTrack()
                ? (quiet ? 'Lista para iniciar con tu primera interacci\u00F3n' : 'Opera requiere pulsar reproducir')
                : 'Pista local pendiente');
            return false;
        }
    }

    function pauseMusicPlayback() {
        elements.musicAudio?.pause();
        renderMusicPlayer();
    }

    function applyMusicSelection({ autoplay = false } = {}) {
        if (!loadSelectedMusicTrack()) return;
        if (autoplay && settings.musicEnabled) void startMusicPlayback({ quiet: true });
    }

    function relativeSaveLabel(timestamp) {
        if (!Number.isFinite(timestamp) || timestamp <= 0) return 'Aún no guardado';
        const seconds = Math.max(0, Math.round((Date.now() - timestamp) / 1000));
        if (seconds < 2) return 'Guardado ahora';
        if (seconds < 60) return `Guardado hace ${seconds} s`;
        return `Guardado hace ${Math.round(seconds / 60)} min`;
    }

    function renderSystemStatus() {
        lastPerformanceUiAt = performance.now();
        const performanceNames = { balanced: 'Equilibrado', constrained: 'Modo ligero', reduced: 'Movimiento reducido' };
        if (elements.runtimePerformanceBadge) elements.runtimePerformanceBadge.textContent = performanceNames[runtimePerformance] || 'Equilibrado';
        if (elements.runtimePerformanceDetail) elements.runtimePerformanceDetail.textContent = `${Math.round(averageFrameMs * 10) / 10} ms promedio${settings.adaptivePerformance ? ' · automático' : ' · fijo'}`;
        if (elements.storageStatus) elements.storageStatus.textContent = saveDirty ? 'Cambios pendientes' : relativeSaveLabel(lastSavedAt);
        if (elements.storageStatusDetail) elements.storageStatusDetail.textContent = pausedByVisibility ? 'Panel pausado al ocultarse' : 'Almacenamiento local de Opera';
        const rendererHealth = renderer.getDiagnostics?.() || { failedSpriteCount: 0, failedDimensionCount: 0 };
        const assetFailures = rendererHealth.failedSpriteCount + rendererHealth.failedDimensionCount;
        const healthIssues = sessionStallCount + sessionSaveFailureCount + assetFailures;
        if (elements.releaseHealthBadge) elements.releaseHealthBadge.textContent = healthIssues ? 'Revisar' : 'Estable';
        if (elements.releaseHealthDetail) elements.releaseHealthDetail.textContent = `${Math.max(0, Math.round((Date.now() - sessionStartedAt) / 60000))} min · ${sessionStallCount} bloqueos · ${sessionRecoveryCount} recuperaciones`;
        if (elements.assetHealthBadge) elements.assetHealthBadge.textContent = assetFailures ? `${assetFailures} fallo${assetFailures === 1 ? '' : 's'}` : 'Correctos';
        if (elements.assetHealthDetail) elements.assetHealthDetail.textContent = `${rendererHealth.mountedPets ?? engine.pets.length} pets montados · ${rendererHealth.failedSpriteCount ?? 0} sprites · ${rendererHealth.failedDimensionCount ?? 0} medidas`;
    }

    function focusableElements(container) {
        if (!container) return [];
        return [...container.querySelectorAll('button:not([disabled]), select:not([disabled]), input:not([disabled]), a[href], summary, [tabindex]:not([tabindex="-1"])')]
            .filter((element) => !element.hidden && element.getClientRects().length > 0);
    }

    function trapFocus(event, container) {
        if (event.key !== 'Tab') return;
        const focusable = focusableElements(container);
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    }

    function serializeError(error) {
        if (error instanceof Error) {
            return { name: error.name, message: error.message, stack: error.stack || '' };
        }
        try { return { name: 'UnknownError', message: JSON.stringify(error), stack: '' }; }
        catch (_) { return { name: 'UnknownError', message: String(error), stack: '' }; }
    }

    function sendRuntimeMessage(message) {
        if (!isExtension) return Promise.resolve({ ok: false, local: true });
        return new Promise((resolve) => {
            try {
                chrome.runtime.sendMessage(message, (response) => {
                    if (chrome.runtime.lastError) resolve({ ok: false, error: chrome.runtime.lastError.message });
                    else resolve(response ?? { ok: false });
                });
            } catch (error) {
                resolve({ ok: false, error: String(error) });
            }
        });
    }

    function sessionSnapshot() {
        const rendererHealth = renderer.getDiagnostics?.() || {};
        return {
            sessionId,
            startedAt: sessionStartedAt,
            uptimeMs: Math.max(0, Date.now() - sessionStartedAt),
            pauseCount: sessionPauseCount,
            resumeCount: sessionResumeCount,
            recoveryCount: sessionRecoveryCount,
            stallCount: sessionStallCount,
            slowFrameCount: sessionSlowFrameCount,
            worstFrameMs: Math.round(sessionWorstFrameMs * 10) / 10,
            currentMemoryBytes: Number.isFinite(Number(globalThis.performance?.memory?.usedJSHeapSize)) ? Number(globalThis.performance.memory.usedJSHeapSize) : null,
            peakMemoryBytes: sessionPeakMemoryBytes || null,
            saveCount: sessionSaveCount,
            saveFailureCount: sessionSaveFailureCount,
            assetFailures: (rendererHealth.failedSpriteCount || 0) + (rendererHealth.failedDimensionCount || 0),
        };
    }

    async function runReleaseHealthCheck(showResult = true) {
        const rendererHealth = renderer.getDiagnostics?.() || {};
        const localChecks = {
            petsPresent: engine.pets.length > 0,
            petIdsUnique: new Set(engine.pets.map((pet) => pet.id)).size === engine.pets.length,
            finitePositions: engine.pets.every((pet) => Number.isFinite(pet.x) && Number.isFinite(pet.bottom)),
            noFrameError: consecutiveFrameErrors === 0,
            noAssetFailure: !(rendererHealth.failedSpriteCount || rendererHealth.failedDimensionCount),
            saveQueueHealthy: sessionSaveFailureCount === 0,
        };
        const external = await sendRuntimeMessage({ type: 'GX_RUN_RC1_HEALTH_CHECK', session: sessionSnapshot(), localChecks });
        const passed = Object.values(localChecks).every(Boolean) && (external.ok !== false);
        lastHealthCheck = { at: Date.now(), passed, localChecks, external };
        recordDiagnostic('rc1-health-check', lastHealthCheck);
        renderSystemStatus();
        if (showResult) showToast(passed ? 'Revisión 1.0 completada sin incidencias' : 'La revisión 1.0 encontró detalles para revisar');
        return lastHealthCheck;
    }

    function publishExternalDiagnostic(eventType, detail = {}) {
        if (!isExtension) return;
        try {
            chrome.runtime.sendMessage({ type: 'GX_DIAGNOSTIC_EVENT', eventType, detail }, () => {
                void chrome.runtime.lastError;
            });
        } catch (_) {}
    }

    function publishHeartbeat() {
        if (!isExtension) return;
        const telemetry = {
            sentAt: Date.now(),
            release: { version: RELEASE_VERSION, channel: RELEASE_CHANNEL },
            session: sessionSnapshot(),
            renderer: renderer.getDiagnostics?.() || null,
            visibility: document.visibilityState,
            frameCount,
            lastFrameAgeMs: Math.round(performance.now() - lastFrameAt),
            consecutiveFrameErrors,
            lastEngineError,
            performance: {
                mode: runtimePerformance,
                averageFrameMs: Math.round(averageFrameMs * 10) / 10,
                adaptive: settings.adaptivePerformance,
                pausedByVisibility
            },
            persistence: {
                dirty: saveDirty,
                lastSavedAt
            },
            currentTargetKind: currentTargetKind ?? null,
            ball: world.ball ? {
                visible: world.ball.visible,
                paused: world.ball.paused,
                x: Math.round(world.ball.x),
                bottom: Math.round(world.ball.bottom)
            } : null,
            settings: {
                speciesId: settings.speciesId,
                color: settings.color,
                size: settings.size,
                selectedPetId: settings.selectedPetId ?? null
            },
            pets: engine.pets.map((pet) => ({
                id: pet.id,
                name: pet.name,
                state: pet.state,
                x: Math.round(pet.x),
                bottom: Math.round(pet.bottom),
                color: pet.color,
                size: pet.size,
                hatId: pet.save().hatId ?? null,
                handId: pet.save().handId ?? null
            }))
        };
        try {
            chrome.runtime.sendMessage({ type: 'GX_DIAGNOSTIC_HEARTBEAT', telemetry }, () => {
                void chrome.runtime.lastError;
            });
        } catch (_) {}
    }

    function recordDiagnostic(type, detail = {}) {
        diagnosticEntries.push({
            at: new Date().toISOString(),
            type,
            detail
        });
        if (diagnosticEntries.length > 80) diagnosticEntries.splice(0, diagnosticEntries.length - 80);
        renderDiagnostics();
        if (type.includes('error') || type.includes('stall')) {
            void storageSet({ [DIAGNOSTICS_KEY]: buildDiagnostics() });
            publishExternalDiagnostic(type, detail);
        }
    }

    function buildDiagnostics() {
        return {
            version: RELEASE_VERSION,
            releaseChannel: RELEASE_CHANNEL,
            session: sessionSnapshot(),
            renderer: renderer.getDiagnostics?.() || null,
            lastHealthCheck,
            generatedAt: new Date().toISOString(),
            userAgent: navigator.userAgent,
            visibility: document.visibilityState,
            frameCount,
            lastFrameAgeMs: Math.round(performance.now() - lastFrameAt),
            consecutiveFrameErrors,
            lastEngineError,
            performance: {
                mode: runtimePerformance,
                averageFrameMs: Math.round(averageFrameMs * 10) / 10,
                adaptive: settings.adaptivePerformance,
                pausedByVisibility
            },
            persistence: { dirty: saveDirty, lastSavedAt },
            world: {
                width: world.width,
                height: world.height,
                floor: world.floor,
                ball: world.ball ? { ...world.ball, toy: settings.selectedToy } : null,
                targets: {
                    cursor: world.getTarget('cursor') ? { ...world.getTarget('cursor') } : null,
                    tab: world.getTarget('tab') ? { ...world.getTarget('tab') } : null,
                    notification: world.getTarget('notification') ? { ...world.getTarget('notification') } : null
                }
            },
            settings: { ...settings },
            care: careSystem.snapshot(),
            petProfiles: petProfiles.snapshot(),
            social: socialSystem.snapshot(),
            missions: missionTracker.snapshot(),
            pets: engine.pets.map((pet) => ({
                id: pet.id, name: pet.name, speciesId: pet.species.id, state: pet.state,
                x: pet.x, bottom: pet.bottom, color: pet.color, size: pet.size, friendId: pet.friend?.id
            })),
            recent: diagnosticEntries.slice(-40)
        };
    }

    function renderDiagnostics() {
        if (!elements.diagnosticsText) return;
        const status = lastEngineError
            ? `${lastEngineError.name}: ${lastEngineError.message}`
            : 'Sin errores registrados.';
        const pets = engine.pets.map((pet) => `${pet.name}: ${pet.state}`).join('\n') || 'Sin mascotas';
        elements.diagnosticsText.textContent = [
            `Estado: ${status}`,
            `Frames: ${frameCount}`,
            `Último frame: ${Math.round(performance.now() - lastFrameAt)} ms`,
            '',
            pets
        ].join('\n');
    }

    function updateEngineStatus(label) {
        if (!elements.engineStatus) return;
        const age = performance.now() - lastFrameAt;
        const healthy = age < 2500 && consecutiveFrameErrors === 0;
        elements.engineStatus.textContent = label || (healthy ? 'motor activo' : 'revisando motor');
        elements.engineStatus.classList.toggle('is-error', !healthy || Boolean(label));
    }

    function recoverRuntime(reason = 'manual') {
        const now = performance.now();
        if (reason !== 'manual' && now - lastRecoveryAt < 1200) return;
        lastRecoveryAt = now;
        try {
            world.consumeTarget('cursor');
            world.consumeTarget('tab');
            world.consumeTarget('notification');
            if (world.ball) {
                world.ball.visible = false;
                world.ball.paused = true;
            }
            elements.target.hidden = true;
            elements.cursorMarker.hidden = true;
            elements.toyBall.hidden = true;
            currentTargetKind = undefined;
            for (const pet of engine.pets) {
                pet.recoverState(pet.species.legacyBehavior.startingState, world);
            }
            if (reason !== 'frame-error') loop.restart();
            consecutiveFrameErrors = 0;
            lastFrameAt = performance.now();
            sessionRecoveryCount += 1;
            recordDiagnostic('runtime-recovery', { reason });
            updateEngineStatus('motor reanudado');
            if (reason === 'manual') showToast('Motor reanudado sin borrar tu progreso');
        } catch (error) {
            lastEngineError = serializeError(error);
            recordDiagnostic('recovery-error', lastEngineError);
            updateEngineStatus('recuperación fallida');
        }
    }

    async function copyDiagnostics() {
        const text = JSON.stringify(buildDiagnostics(), null, 2);
        try {
            await navigator.clipboard.writeText(text);
        } catch (_) {
            const area = document.createElement('textarea');
            area.value = text;
            area.style.position = 'fixed';
            area.style.opacity = '0';
            document.body.appendChild(area);
            area.select();
            document.execCommand('copy');
            area.remove();
        }
        showToast('Diagnóstico copiado');
    }

    function storageGet(keys) {
        if (!isExtension) {
            const result = {};
            for (const key of Array.isArray(keys) ? keys : [keys]) {
                let value;
                try { value = localStorage.getItem(key); } catch (_) { value = memoryStorage.get(key); }
                if (value) {
                    try { result[key] = JSON.parse(value); } catch (_) {}
                }
            }
            return Promise.resolve(result);
        }
        return new Promise((resolve) => chrome.storage.local.get(keys, resolve));
    }

    function storageSet(values) {
        if (!isExtension) {
            for (const [key, value] of Object.entries(values)) {
                const serialized = JSON.stringify(value);
                try { localStorage.setItem(key, serialized); } catch (_) { memoryStorage.set(key, serialized); }
            }
            return Promise.resolve();
        }
        return new Promise((resolve) => chrome.storage.local.set(values, resolve));
    }

    function showToast(message) {
        elements.toast.textContent = message;
        elements.toast.classList.add('is-visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => elements.toast.classList.remove('is-visible'), 1800);
    }

    function updateHud() {
        const count = engine.pets.length;
        elements.petCount.textContent = `${count} ${count === 1 ? 'mascota' : 'mascotas'}`;
        elements.coinCount.textContent = String(profile.coins);
        elements.shopCoinCount.textContent = String(profile.coins);
        const missions = missionTracker.list();
        const completed = missions.filter(({ progress }) => Boolean(progress.completedAt)).length;
        elements.missionCount.textContent = `${completed}/${missions.length}`;
        elements.connectionStatus.textContent = isExtension ? 'conectado a Opera' : 'simulador local';
        updateEngineStatus();
        renderDiagnostics();
    }

    function speciesLabel(speciesId) {
        const definition = engine.species.get(speciesId);
        return `${definition.emoji} ${SPECIES_LABELS[speciesId] || speciesId}`;
    }

    function colorLabel(color) {
        return COLOR_LABELS[color] || color.replaceAll('-', ' ');
    }

    function localDateKey(date = new Date()) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    function communityEventDayNumber(date = new Date()) {
        return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000);
    }

    function communityEventForDate(date = new Date()) {
        const index = ((communityEventDayNumber(date) % COMMUNITY_EVENTS.length) + COMMUNITY_EVENTS.length) % COMMUNITY_EVENTS.length;
        return COMMUNITY_EVENTS[index];
    }

    function communityEventDate(offset = 0) {
        const date = new Date();
        date.setHours(12, 0, 0, 0);
        date.setDate(date.getDate() + offset);
        return date;
    }

    function communityEventCountdownLabel(date = new Date()) {
        const midnight = new Date(date);
        midnight.setHours(24, 0, 0, 0);
        const minutes = Math.max(0, Math.ceil((midnight.getTime() - date.getTime()) / 60_000));
        const hours = Math.floor(minutes / 60);
        const remainder = minutes % 60;
        return hours > 0 ? `Cambia en ${hours} h ${remainder} min` : `Cambia en ${remainder} min`;
    }

    function communityEventVisited(event = communityEventForDate(), date = new Date()) {
        return settings.communityEventVisits?.[localDateKey(date)] === event.id;
    }

    function hasCommunityEventSceneAccess(sceneId = settings.activeScene) {
        const event = communityEventForDate();
        return settings.activeCommunityEvent === event.id
            && communityEventVisited(event)
            && event.scene === sceneId;
    }

    function applyCommunityEventLayer() {
        if (!elements.communityEventLayer) return;
        const event = communityEventForDate();
        const active = settings.activeCommunityEvent === event.id
            && communityEventVisited(event)
            && settings.activeScene === event.scene;
        elements.communityEventLayer.hidden = !active;
        elements.scene.dataset.communityEvent = active ? event.id : 'none';
        elements.scene.dataset.communityTheme = active ? event.theme : 'none';
        if (!active) return;
        elements.communityEventLayer.dataset.theme = event.theme;
        elements.communityEventSceneIcon.textContent = event.icon;
        elements.communityEventSceneTitle.textContent = event.name;
    }

    function renderCommunityEvents() {
        if (!elements.communityEventHero) return;
        const event = communityEventForDate();
        const visited = communityEventVisited(event);
        const eventActive = settings.activeCommunityEvent === event.id && settings.activeScene === event.scene;
        elements.communityEventHero.dataset.theme = event.theme;
        elements.communityEventCountdown.textContent = communityEventCountdownLabel();
        elements.communityEventIcon.textContent = event.icon;
        elements.communityEventTitle.textContent = event.name;
        elements.communityEventScene.textContent = `${SCENE_LABELS[event.scene]?.name || 'Escenario'} · ${event.phase === 'night' ? 'Noche' : event.phase === 'dusk' ? 'Atardecer' : event.phase === 'dawn' ? 'Amanecer' : 'Día'}`;
        elements.communityEventDescription.textContent = event.description;
        elements.communityEventReward.textContent = visited ? 'Reclamada ✓' : `+${event.rewardCoins} monedas GX`;
        elements.communityEventJoinButton.textContent = eventActive ? 'Evento activo' : visited ? 'Volver al evento' : 'Entrar al evento';
        elements.communityEventJoinButton.classList.toggle('is-complete', visited);
        elements.communityEventJoinButton.disabled = eventActive;

        elements.communityEventUpcoming.replaceChildren();
        for (let offset = 1; offset <= 3; offset += 1) {
            const date = communityEventDate(offset);
            const upcoming = communityEventForDate(date);
            const item = document.createElement('article');
            item.className = 'community-event-upcoming__item';
            const icon = document.createElement('span');
            icon.textContent = upcoming.icon;
            const copy = document.createElement('div');
            const title = document.createElement('strong');
            title.textContent = upcoming.name;
            const scene = document.createElement('small');
            scene.textContent = SCENE_LABELS[upcoming.scene]?.name || 'Escenario';
            copy.append(title, scene);
            const time = document.createElement('time');
            time.dateTime = localDateKey(date);
            time.textContent = offset === 1 ? 'Mañana' : new Intl.DateTimeFormat('es-MX', { weekday: 'short', day: 'numeric' }).format(date);
            item.append(icon, copy, time);
            elements.communityEventUpcoming.appendChild(item);
        }

        elements.communityEventCycle.replaceChildren();
        for (const candidate of COMMUNITY_EVENTS) {
            const item = document.createElement('div');
            item.className = `community-event-cycle__item${candidate.id === event.id ? ' is-today' : ''}`;
            const icon = document.createElement('span');
            icon.textContent = candidate.icon;
            const title = document.createElement('strong');
            title.textContent = candidate.name;
            item.append(icon, title);
            elements.communityEventCycle.appendChild(item);
        }
        applyCommunityEventLayer();
    }

    function joinCommunityEvent() {
        const event = communityEventForDate();
        const dateKey = localDateKey();
        const firstVisit = !communityEventVisited(event);
        settings.communityEventVisits = { ...settings.communityEventVisits, [dateKey]: event.id };
        settings.activeCommunityEvent = event.id;
        settings.activeScene = event.scene;
        settings.dayPhase = event.phase;
        settings.weather = event.weather;
        settings.ambientIntensity = 'high';
        applyEnvironmentVisuals(true);
        if (settings.musicMode !== 'song') syncMusicToScene({ autoplay: settings.musicEnabled });
        if (firstVisit) profile.earn(event.rewardCoins);
        updateHud();
        syncControls();
        renderShop();
        renderCollection();
        renderCommunityEvents();
        emitParticles(getSelectedPet(), event.icon, 8);
        scheduleSave(0);
        showToast(firstVisit
            ? `${event.icon} ${event.name} · +${event.rewardCoins} monedas GX`
            : `${event.icon} Regresaste a ${event.name}`);
    }

    function syncCommunityEventRotation() {
        const event = communityEventForDate();
        if (settings.activeCommunityEvent && settings.activeCommunityEvent !== event.id) {
            settings.activeCommunityEvent = '';
            if (!profile.owns(`scene-${settings.activeScene}`)) settings.activeScene = 'park';
            applyEnvironmentVisuals(true);
            if (settings.musicMode !== 'song') syncMusicToScene({ autoplay: settings.musicEnabled });
            scheduleSave();
        }
        renderCommunityEvents();
    }

    function automaticLocalWeather(season, phase, date = new Date()) {
        const seed = (date.getFullYear() * 372 + (date.getMonth() + 1) * 31 + date.getDate() + Math.floor(date.getHours() / 4) * 17) % 20;
        if (season === 'winter' && seed < 6) return 'snow';
        if (season === 'spring' && seed < 5) return 'rain';
        if (season === 'autumn' && seed < 4) return 'fog';
        if (season === 'summer' && seed === 0 && phase !== 'night') return 'storm';
        if (seed < 7) return 'cloudy';
        if (seed === 7 || seed === 8) return 'rain';
        return 'clear';
    }

    function weatherAgeLabel(timestamp) {
        if (!Number.isFinite(timestamp) || timestamp <= 0) return 'sin actualizar';
        const minutes = Math.max(0, Math.round((Date.now() - timestamp) / 60_000));
        if (minutes <= 0) return 'actualizado ahora';
        if (minutes === 1) return 'hace 1 minuto';
        return `hace ${minutes} minutos`;
    }

    function renderRealWeatherStatus(state = {}) {
        if (!elements.realWeatherStatus) return;
        const location = settings.weatherLocation;
        const weather = settings.realWeather;
        const connected = Boolean(location && weather);
        elements.realWeatherBadge.classList.toggle('is-connected', connected);
        elements.realWeatherBadge.textContent = state.loading
            ? 'Consultando…'
            : connected ? 'Conectado' : 'Desconectado';
        elements.connectWeatherButton.disabled = Boolean(state.loading);
        elements.connectWeatherButton.textContent = connected ? 'Actualizar' : 'Conectar';
        elements.realWeatherStatus.classList.toggle('is-error', Boolean(state.error));
        elements.realWeatherStatus.classList.toggle('is-loading', Boolean(state.loading));
        if (state.error) {
            elements.realWeatherStatus.textContent = state.error;
            return;
        }
        if (state.loading) {
            elements.realWeatherStatus.textContent = 'Buscando la ciudad y consultando el clima actual…';
            return;
        }
        if (!connected) {
            elements.realWeatherStatus.textContent = 'El modo local continúa disponible sin conexión.';
            return;
        }
        const place = [location.name, location.admin1, location.country].filter(Boolean).join(', ');
        const temperature = Number.isFinite(weather.temperatureC) ? ` · ${Math.round(weather.temperatureC)} °C` : '';
        elements.realWeatherStatus.textContent = `${place} · ${weather.description || weather.kind}${temperature} · ${weatherAgeLabel(settings.realWeatherUpdatedAt)}`;
    }

    function requestWeatherPermission() {
        if (!isExtension || !chrome.permissions) return Promise.resolve(true);
        return new Promise((resolve) => {
            chrome.permissions.request({ origins: [...WEATHER_ORIGINS] }, (granted) => {
                if (chrome.runtime.lastError) {
                    resolve(false);
                    return;
                }
                resolve(Boolean(granted));
            });
        });
    }

    async function refreshRealWeather(force = false) {
        if (!settings.weatherLocation) return false;
        if (!force && Date.now() - settings.realWeatherUpdatedAt < 20 * 60_000) return true;
        weatherRequest?.abort();
        weatherRequest = new AbortController();
        renderRealWeatherStatus({ loading: true });
        try {
            const snapshot = await weatherProvider.getCurrent(settings.weatherLocation, weatherRequest.signal);
            settings.realWeather = snapshot;
            settings.realWeatherUpdatedAt = Date.now();
            settings.weather = 'real';
            elements.weatherSelect.value = 'real';
            applyEnvironmentVisuals(true);
            renderRealWeatherStatus();
            scheduleSave();
            showToast(`${snapshot.description || 'Clima real'}${Number.isFinite(snapshot.temperatureC) ? ` · ${Math.round(snapshot.temperatureC)} °C` : ''}`);
            return true;
        } catch (error) {
            if (error?.name === 'AbortError') return false;
            recordDiagnostic('weather-provider-error', serializeError(error));
            renderRealWeatherStatus({ error: settings.realWeather
                ? 'No se pudo actualizar; se conserva el último clima guardado.'
                : 'No se pudo consultar el clima. El modo local sigue disponible.' });
            return false;
        }
    }

    async function connectWeatherCity() {
        const city = elements.weatherCityInput.value.trim();
        if (city.length < 2) {
            renderRealWeatherStatus({ error: 'Escribe una ciudad válida.' });
            return;
        }
        const allowed = await requestWeatherPermission();
        if (!allowed) {
            renderRealWeatherStatus({ error: 'No se concedió permiso para consultar Open-Meteo.' });
            return;
        }
        weatherRequest?.abort();
        weatherRequest = new AbortController();
        renderRealWeatherStatus({ loading: true });
        try {
            const locations = await weatherProvider.searchCity(city, weatherRequest.signal);
            const location = locations[0];
            if (!location) throw new Error('No se encontró esa ciudad. Prueba con ciudad y país.');
            settings.weatherCity = city;
            settings.weatherLocation = { ...location };
            settings.weather = 'real';
            settings.realWeatherUpdatedAt = 0;
            await refreshRealWeather(true);
        } catch (error) {
            if (error?.name === 'AbortError') return;
            recordDiagnostic('weather-geocoding-error', serializeError(error));
            renderRealWeatherStatus({ error: error?.message || 'No se encontró la ciudad.' });
        }
    }

    function emitParticles(pet, symbol = '✨', count = 6) {
        if (!elements.particleLayer || settings.reducedMotion) return;
        const left = Math.max(12, Math.min(world.width - 12, pet.x + pet.width / 2));
        const bottom = Math.max(world.floor + 18, pet.bottom + pet.width * 0.65);
        for (let index = 0; index < count; index += 1) {
            const particle = document.createElement('span');
            particle.textContent = symbol;
            particle.style.left = `${left + (Math.random() - .5) * 34}px`;
            particle.style.bottom = `${bottom + Math.random() * 18}px`;
            particle.style.setProperty('--drift', `${(Math.random() - .5) * 54}px`);
            particle.style.animationDelay = `${index * 35}ms`;
            elements.particleLayer.appendChild(particle);
            setTimeout(() => particle.remove(), 1300);
        }
    }

    function renderActiveEffect(now = performance.now()) {
        if (settings.reducedMotion || settings.activeEffect === 'none' || now - lastEffectParticleAt < 320) return;
        const moving = engine.pets.filter((pet) => ['walk', 'walk_fast', 'run', 'chase', 'chase_ball'].some((state) => pet.state.includes(state)));
        if (moving.length === 0) return;
        lastEffectParticleAt = now;
        const symbol = { paws: '🐾', sparkles: '✦', hearts: '♥', neon: '·' }[settings.activeEffect] || '✦';
        for (const pet of moving) {
            const particle = document.createElement('span');
            particle.className = 'is-trail';
            particle.dataset.effect = settings.activeEffect;
            particle.textContent = symbol;
            particle.style.left = `${Math.max(8, Math.min(world.width - 8, pet.x + pet.width * .42))}px`;
            particle.style.bottom = `${Math.max(world.floor + 2, pet.bottom + 2)}px`;
            elements.particleLayer.appendChild(particle);
            setTimeout(() => particle.remove(), 900);
        }
    }

    function advanceDailyMission(event, amount = 1) {
        missionTracker.ensureDate(localDateKey());
        const updates = missionTracker.advance(event, amount);
        for (const update of updates) {
            if (update.completed) setTimeout(() => showToast(`${update.definition.icon || '📋'} Misión completada: ${update.definition.name}`), 320);
        }
        renderDailyMissions();
        updateHud();
        scheduleSave();
    }

    function moodLabel(entry) {
        const average = (entry.happiness + entry.energy + entry.affection) / 3;
        if (average >= 85) return 'Está radiante';
        if (average >= 65) return 'Se siente muy bien';
        if (average >= 42) return 'Está tranquilo';
        if (average >= 20) return 'Quiere un poco de atención';
        return 'Necesita descansar y recibir cariño';
    }

    function formatCooldown(timestamp) {
        const remaining = Math.max(0, timestamp - Date.now());
        if (remaining <= 0) return 'Listo';
        return `${Math.ceil(remaining / 1000)} s`;
    }

    function renderPetProfile() {
        const pet = getSelectedPet();
        if (!pet || !elements.personalitySelect) return;
        const profileEntry = petProfiles.get(pet.id);
        const personality = PERSONALITY_LABELS[profileEntry.personality] || PERSONALITY_LABELS.curious;
        elements.personalitySelect.value = profileEntry.personality;
        elements.personalityDescription.textContent = personality.description;
        elements.friendshipBadge.textContent = `Amistad ${profileEntry.friendshipLevel}/10`;
        elements.statDays.textContent = String(profileEntry.daysTogether);
        elements.statHellos.textContent = String(profileEntry.statistics.hellos);
        elements.statBalls.textContent = String(profileEntry.statistics.ballsCaught);
        elements.statSocial.textContent = String(profileEntry.statistics.socialInteractions);
        elements.statFavoriteToy.textContent = profileEntry.favoriteToy
            ? (TOY_LABELS[profileEntry.favoriteToy]?.name || profileEntry.favoriteToy)
            : '—';
        const strongestBond = socialSystem.strongestFor(pet.id);
        const friendId = strongestBond
            ? (strongestBond.firstPetId === pet.id ? strongestBond.secondPetId : strongestBond.firstPetId)
            : undefined;
        elements.statBestFriend.textContent = engine.pets.find((candidate) => candidate.id === friendId)?.name || '—';
    }

    function renderCare() {
        if (!elements.carePetSelect) return;
        const pet = getSelectedPet();
        if (!pet) return;
        const entry = careSystem.get(pet.id);
        elements.carePetEmoji.textContent = pet.species.emoji;
        elements.carePetName.textContent = pet.name;
        elements.careMoodLabel.textContent = moodLabel(entry);
        const meters = [
            [elements.happinessValue, elements.happinessBar, entry.happiness],
            [elements.energyValue, elements.energyBar, entry.energy],
            [elements.affectionValue, elements.affectionBar, entry.affection]
        ];
        for (const [value, bar, amount] of meters) {
            value.textContent = String(Math.round(amount));
            bar.style.width = `${Math.round(amount)}%`;
        }
        const cooldownLabels = { feed: elements.feedCooldown, pet: elements.petCooldown, rest: elements.restCooldown };
        for (const button of elements.careActionButtons) {
            const action = button.dataset.careAction;
            const availableAt = entry.cooldowns[action] || 0;
            button.disabled = Date.now() < availableAt;
            cooldownLabels[action].textContent = formatCooldown(availableAt);
        }
    }

    function performCare(action) {
        const pet = getSelectedPet();
        if (!pet) return;
        const result = careSystem.perform(pet.id, action);
        if (!result.applied) {
            showToast(`Disponible en ${formatCooldown(result.availableAt)}`);
            renderCare();
            return;
        }
        const feedback = {
            feed: { speech: '¡Ñam!', symbol: '🍪', message: `${pet.name} disfrutó su premio` },
            pet: { speech: '💗', symbol: '💗', message: `${pet.name} recibió cariño` },
            rest: { speech: '💤', symbol: '✨', message: `${pet.name} está descansando` }
        }[action];
        pet.say(feedback.speech, 1800, engine.events);
        emitParticles(pet, feedback.symbol, 7);
        petProfiles.record(pet.id, action === 'rest' ? 'rest' : 'care');
        advanceAchievement('caregiver', 1);
        advanceDailyMission('care', 1);
        if (action === 'rest') advanceDailyMission('rest', 1);
        showToast(feedback.message);
        renderCare();
        renderPetProfile();
        scheduleSave();
    }

    function socialTypeFor(firstProfile, secondProfile) {
        const personalities = [firstProfile.personality, secondProfile.personality];
        if (personalities.includes('sleepy')) return 'nap';
        if (personalities.includes('playful') || personalities.includes('energetic')) return 'play';
        if (personalities.includes('affectionate')) return 'greet';
        if (personalities.includes('curious')) return 'walk';
        return Math.random() < 0.5 ? 'greet' : 'walk';
    }

    function attemptSocialMoment() {
        if (!settings.socialInteractions || document.visibilityState !== 'visible' || world.ball?.visible) return;
        const available = engine.pets.filter((pet) =>
            !pet.isBusyWithInteraction &&
            pet.bottom <= world.floor + 1 &&
            !GX.isStateAboveGround(pet.state),
        );
        if (available.length < 2) return;
        const pairs = [];
        for (let firstIndex = 0; firstIndex < available.length; firstIndex += 1) {
            for (let secondIndex = firstIndex + 1; secondIndex < available.length; secondIndex += 1) {
                const first = available[firstIndex];
                const second = available[secondIndex];
                const distance = Math.abs((first.x + first.width / 2) - (second.x + second.width / 2));
                if (distance <= 190 && socialSystem.canInteract(first.id, second.id)) pairs.push({ first, second, distance });
            }
        }
        const pair = pairs.sort((a, b) => a.distance - b.distance)[0];
        if (!pair) return;
        const firstProfile = petProfiles.get(pair.first.id);
        const secondProfile = petProfiles.get(pair.second.id);
        const personalities = [firstProfile.personality, secondProfile.personality];
        const chance = personalities.includes('independent')
            ? 0.32
            : personalities.includes('affectionate') ? 0.82 : 0.62;
        if (Math.random() > chance) return;
        const type = socialTypeFor(firstProfile, secondProfile);
        const result = socialSystem.interact(pair.first.id, pair.second.id, type);
        if (!result) return;
        const label = SOCIAL_LABELS[type];
        if (!pair.first.hasFriend && !pair.second.hasFriend) {
            pair.first.makeFriendsWith(pair.second);
            pair.second.makeFriendsWith(pair.first);
        }
        if (type === 'greet') {
            pair.first.swipe(world, engine.events);
            pair.second.swipe(world, engine.events);
        } else if (type === 'nap') {
            pair.first.startSocialRest(world);
            pair.second.startSocialRest(world);
            pair.first.say(label.icon, 1700, engine.events);
            pair.second.say(label.icon, 1700, engine.events);
        } else {
            const moveRight = (pair.first.x + pair.second.x) / 2 < world.width / 2;
            pair.first.startSocialWalk(world, moveRight);
            pair.second.chaseFriend();
            pair.first.say(label.icon, 1700, engine.events);
            pair.second.say(label.icon, 1700, engine.events);
        }
        petProfiles.record(pair.first.id, 'social');
        petProfiles.record(pair.second.id, 'social');
        emitParticles(pair.first, label.icon, 4);
        emitParticles(pair.second, label.icon, 4);
        advanceDailyMission('social', 1);
        showToast(`${pair.first.name} y ${pair.second.name} ${label.message}`);
        recordDiagnostic('social-interaction', {
            first: pair.first.id,
            second: pair.second.id,
            type,
            bondLevel: result.level,
        });
        renderPetProfile();
        scheduleSave();
    }

    function createGxCoinAmount(amount, options = {}) {
        const numericAmount = Math.max(0, Number(amount) || 0);
        const prefix = options.prefix || '';
        const wrapper = document.createElement('span');
        wrapper.className = `gx-coin-amount${options.compact ? ' is-compact' : ''}`;
        wrapper.setAttribute('aria-label', options.label || `${prefix}${numericAmount} monedas GX`);
        if (prefix) {
            const prefixNode = document.createElement('span');
            prefixNode.className = 'gx-coin-amount__prefix';
            prefixNode.setAttribute('aria-hidden', 'true');
            prefixNode.textContent = prefix;
            wrapper.appendChild(prefixNode);
        }
        const coin = document.createElement('span');
        coin.className = 'gx-coin gx-coin--inline';
        coin.setAttribute('aria-hidden', 'true');
        coin.appendChild(document.createElement('i'));
        const value = document.createElement('span');
        value.className = 'gx-coin-amount__value';
        value.setAttribute('aria-hidden', 'true');
        value.textContent = String(numericAmount);
        wrapper.append(coin, value);
        return wrapper;
    }

    function setGxCoinAmount(element, amount, options = {}) {
        if (!element) return;
        element.replaceChildren(createGxCoinAmount(amount, options));
    }

    function renderDailyMissions() {
        if (!elements.dailyMissionList) return;
        missionTracker.ensureDate(localDateKey());
        const missions = missionTracker.list();
        elements.dailyMissionList.replaceChildren();
        let completed = 0;
        let unclaimed = 0;
        for (const { definition, progress } of missions) {
            const isComplete = Boolean(progress.completedAt);
            const isClaimed = Boolean(progress.claimedAt);
            if (isComplete) completed += 1;
            if (isComplete && !isClaimed) unclaimed += 1;
            const card = document.createElement('article');
            card.className = `achievement-card${isComplete ? ' is-unlocked' : ''}`;
            const icon = document.createElement('div');
            icon.className = 'achievement-card__icon';
            icon.textContent = definition.icon || '📋';
            const body = document.createElement('div');
            body.className = 'achievement-card__body';
            const title = document.createElement('div');
            title.className = 'achievement-card__title';
            const label = document.createElement('strong');
            label.textContent = definition.name;
            const reward = document.createElement('span');
            if (isClaimed) reward.textContent = '✓';
            else reward.appendChild(createGxCoinAmount(definition.rewardCoins, { prefix: '+', compact: true }));
            title.append(label, reward);
            const description = document.createElement('div');
            description.className = 'achievement-card__description';
            description.textContent = `${definition.description} ${progress.current}/${definition.target}`;
            const bar = document.createElement('div');
            bar.className = 'achievement-progress';
            const fill = document.createElement('span');
            fill.style.width = `${Math.round(progress.current / definition.target * 100)}%`;
            bar.appendChild(fill);
            body.append(title, description, bar);
            card.append(icon, body);
            elements.dailyMissionList.appendChild(card);
        }
        elements.dailyMissionSummary.textContent = `${completed}/${missions.length}`;
        elements.missionDateLabel.textContent = `Día ${localDateKey()} · se renuevan a medianoche.`;
        const bonusReady = missionTracker.isDailySetComplete() && !missionTracker.isBonusClaimed();
        elements.dailyBonusCard?.classList.toggle('is-ready', bonusReady);
        elements.dailyBonusCard?.classList.toggle('is-claimed', missionTracker.isBonusClaimed());
        if (elements.dailyBonusStatus) {
            if (missionTracker.isBonusClaimed()) elements.dailyBonusStatus.textContent = 'Reclamada ✓';
            else {
                elements.dailyBonusStatus.replaceChildren();
                if (bonusReady) elements.dailyBonusStatus.append('Lista ');
                elements.dailyBonusStatus.appendChild(createGxCoinAmount(DAILY_COMPLETION_BONUS, { prefix: '+', compact: true }));
            }
        }
        elements.claimMissionsButton.disabled = unclaimed === 0 && !bonusReady;
        elements.claimMissionsButton.textContent = unclaimed || bonusReady
            ? `Reclamar recompensas${bonusReady ? ' + bonus' : ''}`
            : 'Sin recompensas pendientes';
    }

    function claimDailyMissions() {
        const missionReward = missionTracker.claimAll();
        const bonusReward = missionTracker.claimCompletionBonus(DAILY_COMPLETION_BONUS);
        const reward = missionReward + bonusReward;
        if (reward <= 0) {
            showToast('No hay recompensas pendientes');
            return;
        }
        profile.earn(reward);
        advanceAchievement('coin-collector', reward);
        emitParticles(getSelectedPet(), bonusReward ? '⭐' : '🪙', 8);
        showToast(bonusReward
            ? `Misiones completas +${reward} monedas GX (incluye bonus)`
            : `Misiones reclamadas +${reward} monedas GX`);
        refreshProductUi();
        scheduleSave();
    }

    function renameSelectedPet() {
        const pet = getSelectedPet();
        if (!pet) return;
        try {
            engine.renamePet(pet.id, elements.petNameInput.value);
            showToast(`Ahora se llama ${pet.name}`);
            refreshProductUi();
            scheduleSave();
        } catch (_) {
            showToast('Escribe un nombre válido');
        }
    }

    function randomizeSelectedPetName() {
        const pet = getSelectedPet();
        if (!pet) return;
        const name = engine.randomizePetName(pet.id);
        if (!name) {
            showToast('Esta especie no tiene nombres disponibles');
            return;
        }
        elements.petNameInput.value = name;
        emitParticles(pet, '✨', 5);
        showToast(`Nuevo nombre: ${name}`);
        refreshProductUi();
        scheduleSave();
    }

    function removeSelectedPet() {
        const pet = getSelectedPet();
        if (!pet || engine.pets.length <= 1) {
            showToast('Debe quedar al menos una mascota');
            return;
        }
        if (!confirm(`¿Eliminar a ${pet.name}? Las monedas e inventario se conservarán.`)) return;
        engine.remove(pet.id);
        careSystem.remove(pet.id);
        petProfiles.remove(pet.id);
        socialSystem.removePet(pet.id);
        settings.selectedPetId = engine.pets[0]?.id;
        syncCustomizerFromSelectedPet();
        refreshProductUi();
        scheduleSave();
        showToast(`${pet.name} fue retirado del escenario`);
    }

    function migrateRemovedSpeciesPet(saved) {
        if (!saved || saved.speciesId !== 'cat') return saved;
        migratedRemovedPets += 1;
        const colorMap = { black: 'black', brown: 'brown', gray: 'black', lightbrown: 'akita', orange: 'red', white: 'white' };
        const dog = engine.species.get('dog');
        return {
            ...saved,
            speciesId: 'dog',
            color: colorMap[saved.color] || 'akita',
            state: dog.legacyBehavior.startingState,
            hatId: undefined,
            handId: undefined,
            skinId: undefined,
            bottom: world.floor
        };
    }

    function migrateHandAccessory(saved) {
        if (!saved || !HAND_ACCESSORY_KEYS.has(saved.hatId)) return saved;
        return { ...saved, handId: saved.handId || saved.hatId, hatId: undefined };
    }

    function randomNameForSpecies(speciesId, currentName = '') {
        const definition = engine.species.get(speciesId);
        const activeNames = new Set(engine.pets.map((pet) => pet.name.trim().toLocaleLowerCase()).filter(Boolean));
        activeNames.delete(currentName.trim().toLocaleLowerCase());
        const uniqueNames = [...new Set(definition.names.map((name) => String(name).trim()).filter(Boolean))];
        const preferred = uniqueNames.filter((name) => name.toLocaleLowerCase() !== currentName.trim().toLocaleLowerCase() && !activeNames.has(name.toLocaleLowerCase()));
        const candidates = preferred.length > 0 ? preferred : uniqueNames.filter((name) => name !== currentName);
        return candidates[Math.floor(Math.random() * candidates.length)] || SPECIES_LABELS[speciesId] || 'Mascota';
    }

    function populateOnboardingSpecies() {
        elements.onboardingSpeciesSelect.replaceChildren();
        for (const speciesId of VISUAL_SPECIES) {
            const option = document.createElement('option');
            option.value = speciesId;
            option.textContent = speciesLabel(speciesId);
            elements.onboardingSpeciesSelect.appendChild(option);
        }
    }

    function populateOnboardingColors() {
        const speciesId = VISUAL_SPECIES.includes(elements.onboardingSpeciesSelect.value)
            ? elements.onboardingSpeciesSelect.value
            : 'dog';
        const definition = engine.species.get(speciesId);
        const previous = elements.onboardingColorSelect.value;
        elements.onboardingColorSelect.replaceChildren();
        for (const color of definition.colors) {
            const option = document.createElement('option');
            option.value = color;
            option.textContent = colorLabel(color);
            elements.onboardingColorSelect.appendChild(option);
        }
        elements.onboardingColorSelect.value = definition.colors.includes(previous) ? previous : definition.colors[0];
    }

    function updateOnboardingPreview() {
        const speciesId = VISUAL_SPECIES.includes(elements.onboardingSpeciesSelect.value)
            ? elements.onboardingSpeciesSelect.value
            : 'dog';
        const definition = engine.species.get(speciesId);
        const sizeLabels = { small: 'Pequeño', medium: 'Mediano', large: 'Grande' };
        const name = elements.onboardingNameInput.value.trim() || SPECIES_LABELS[speciesId] || 'Mascota';
        elements.onboardingPreviewEmoji.textContent = definition.emoji;
        elements.onboardingPreviewName.textContent = name;
        elements.onboardingPreviewMeta.textContent = `${SPECIES_LABELS[speciesId] || speciesId} · ${sizeLabels[elements.onboardingSizeSelect.value] || 'Mediano'}`;
    }

    function performancePresetFromSettings() {
        if (settings.reducedMotion || settings.ambientIntensity === 'low') return 'calm';
        if (settings.ambientIntensity === 'high') return 'quality';
        return 'balanced';
    }

    function openOnboarding(required = false) {
        onboardingFocusReturn = document.activeElement instanceof HTMLElement ? document.activeElement : undefined;
        onboardingRequired = required;
        const pet = getSelectedPet();
        const speciesId = VISUAL_SPECIES.includes(pet?.species.id)
            ? pet.species.id
            : VISUAL_SPECIES.includes(settings.speciesId) ? settings.speciesId : 'dog';
        populateOnboardingSpecies();
        elements.onboardingSpeciesSelect.value = speciesId;
        populateOnboardingColors();
        elements.onboardingColorSelect.value = pet?.species.id === speciesId && engine.species.get(speciesId).colors.includes(pet.color)
            ? pet.color
            : engine.species.get(speciesId).colors[0];
        elements.onboardingNameInput.value = pet?.name || randomNameForSpecies(speciesId);
        elements.onboardingSizeSelect.value = ['small', 'medium', 'large'].includes(pet?.size) ? pet.size : settings.size;
        elements.onboardingPerformanceSelect.value = performancePresetFromSettings();
        elements.onboardingCursorToggle.checked = settings.cursorFollow !== false;
        elements.onboarding.dataset.required = required ? 'true' : 'false';
        elements.onboarding.classList.add('is-open');
        elements.onboarding.setAttribute('aria-hidden', 'false');
        document.body.classList.add('onboarding-open');
        updateOnboardingPreview();
        requestAnimationFrame(() => elements.onboardingNameInput.focus());
    }

    function closeOnboarding(force = false) {
        if (onboardingRequired && !force) return;
        elements.onboarding.classList.remove('is-open');
        elements.onboarding.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('onboarding-open');
        onboardingRequired = false;
        onboardingFocusReturn?.focus?.();
        onboardingFocusReturn = undefined;
    }

    function applyOnboardingSelection() {
        const speciesId = VISUAL_SPECIES.includes(elements.onboardingSpeciesSelect.value)
            ? elements.onboardingSpeciesSelect.value
            : 'dog';
        const definition = engine.species.get(speciesId);
        const color = definition.colors.includes(elements.onboardingColorSelect.value)
            ? elements.onboardingColorSelect.value
            : definition.colors[0];
        const size = ['small', 'medium', 'large'].includes(elements.onboardingSizeSelect.value)
            ? elements.onboardingSizeSelect.value
            : 'medium';
        const selected = getSelectedPet();
        const name = elements.onboardingNameInput.value.trim() || randomNameForSpecies(speciesId, selected?.name || '');
        const preset = elements.onboardingPerformanceSelect.value;

        settings.speciesId = speciesId;
        settings.color = color;
        settings.size = size;
        settings.cursorFollow = elements.onboardingCursorToggle.checked;
        settings.ambientIntensity = preset === 'quality' ? 'high' : preset === 'calm' ? 'low' : 'normal';
        settings.reducedMotion = preset === 'calm';
        settings.onboardingComplete = true;
        settings.onboardingVersion = 1;

        if (selected) {
            const pets = engine.save().pets.map((saved) => saved.id === selected.id ? {
                ...saved,
                name,
                speciesId,
                color,
                size,
                bottom: world.floor,
                state: definition.legacyBehavior.startingState,
                hatId: HAT_COMPATIBLE_SPECIES.includes(speciesId) ? saved.hatId : undefined,
                handId: HAT_COMPATIBLE_SPECIES.includes(speciesId) ? saved.handId : undefined,
                skinId: undefined
            } : saved);
            engine.restore({ version: 1, pets });
            settings.selectedPetId = selected.id;
        } else {
            const pet = spawnConfiguredPet();
            pet.rename(name);
            settings.selectedPetId = pet.id;
        }

        for (const pet of engine.pets) {
            careSystem.get(pet.id);
            petProfiles.ensure(pet.id, `${pet.species.id}:${pet.id}`);
        }
        syncCustomizerFromSelectedPet();
        syncControls();
        applyEnvironmentVisuals(true);
        refreshProductUi();
        applyMusicSelection({ autoplay: settings.musicEnabled });
        closeOnboarding(true);
        scheduleSave(0);
        showToast(`¡Bienvenido, ${name}!`);
    }

    function normalizeCustomizerSettings() {
        if (!VISUAL_SPECIES.includes(settings.speciesId)) settings.speciesId = 'dog';
        const definition = engine.species.get(settings.speciesId);
        if (!definition.colors.includes(settings.color)) settings.color = definition.colors[0];
        if (!['small', 'medium', 'large'].includes(settings.size)) settings.size = 'medium';
        if (!['auto', 'dawn', 'day', 'dusk', 'night'].includes(settings.dayPhase)) settings.dayPhase = 'auto';
        if (!['auto', 'spring', 'summer', 'autumn', 'winter'].includes(settings.season)) settings.season = 'auto';
        if (!['auto', 'real', 'clear', 'cloudy', 'rain', 'storm', 'snow', 'fog'].includes(settings.weather)) settings.weather = 'auto';
        if (!['low', 'normal', 'high'].includes(settings.ambientIntensity)) settings.ambientIntensity = 'normal';
        if (!Object.hasOwn(TOY_LABELS, settings.selectedToy)) settings.selectedToy = 'tennis';
        if (!Object.hasOwn(MUSIC_LABELS, settings.selectedDisc)) settings.selectedDisc = 'park-live';
        if (!['ambient', 'song'].includes(settings.musicMode)) settings.musicMode = 'ambient';
        settings.musicEnabled = settings.musicEnabled !== false;
        settings.musicVolume = Number.isFinite(settings.musicVolume)
            ? Math.max(0, Math.min(1, settings.musicVolume))
            : defaultSettings.musicVolume;
        settings.reducedMotion = Boolean(settings.reducedMotion);
        settings.socialInteractions = settings.socialInteractions !== false;
        if (!Object.hasOwn(SCENE_LABELS, settings.activeScene)) settings.activeScene = 'park';
        if (settings.musicMode === 'ambient') settings.selectedDisc = ambientDiscForScene(settings.activeScene);
        else if (!SONG_DISC_KEYS.has(settings.selectedDisc)) settings.musicMode = 'ambient';
        if (settings.musicMode === 'ambient') settings.selectedDisc = ambientDiscForScene(settings.activeScene);
        if (!Object.hasOwn(EFFECT_LABELS, settings.activeEffect)) settings.activeEffect = 'none';
        if (!settings.communityEventVisits || typeof settings.communityEventVisits !== 'object' || Array.isArray(settings.communityEventVisits)) {
            settings.communityEventVisits = {};
        } else {
            settings.communityEventVisits = Object.fromEntries(Object.entries(settings.communityEventVisits)
                .filter(([date, eventId]) => /^\d{4}-\d{2}-\d{2}$/.test(date) && COMMUNITY_EVENTS.some((event) => event.id === eventId))
                .slice(-45));
        }
        if (!COMMUNITY_EVENTS.some((event) => event.id === settings.activeCommunityEvent)) settings.activeCommunityEvent = '';
        if (settings.activeCommunityEvent && settings.activeCommunityEvent !== communityEventForDate().id) settings.activeCommunityEvent = '';
        if (typeof settings.weatherCity !== 'string') settings.weatherCity = '';
        if (!Number.isFinite(settings.realWeatherUpdatedAt)) settings.realWeatherUpdatedAt = 0;
        if (settings.weatherLocation && (!Number.isFinite(settings.weatherLocation.latitude) || !Number.isFinite(settings.weatherLocation.longitude))) settings.weatherLocation = undefined;
        if (settings.realWeather && !['clear', 'cloudy', 'rain', 'storm', 'snow', 'fog'].includes(settings.realWeather.kind)) settings.realWeather = undefined;
        settings.onboardingComplete = settings.onboardingComplete === true;
        if (!Number.isFinite(settings.onboardingVersion)) settings.onboardingVersion = 1;
        if (!['compact', 'normal', 'large'].includes(settings.uiScale)) settings.uiScale = 'normal';
        settings.highContrast = settings.highContrast === true;
        settings.pauseWhenHidden = settings.pauseWhenHidden !== false;
        settings.adaptivePerformance = settings.adaptivePerformance !== false;
    }

    function populateSpeciesSelect() {
        elements.speciesSelect.replaceChildren();
        for (const speciesId of VISUAL_SPECIES) {
            const option = document.createElement('option');
            option.value = speciesId;
            option.textContent = speciesLabel(speciesId);
            elements.speciesSelect.appendChild(option);
        }
        elements.speciesSelect.value = settings.speciesId;
    }

    function populateColorSelect() {
        const definition = engine.species.get(settings.speciesId);
        if (!definition.colors.includes(settings.color)) settings.color = definition.colors[0];
        elements.colorSelect.replaceChildren();
        for (const color of definition.colors) {
            const option = document.createElement('option');
            option.value = color;
            option.textContent = colorLabel(color);
            elements.colorSelect.appendChild(option);
        }
        elements.colorSelect.value = settings.color;
        if (HAT_COMPATIBLE_SPECIES.includes(settings.speciesId)) {
            elements.speciesNote.textContent = settings.speciesId === 'crab'
                ? 'Los cambios se aplican a la mascota seleccionada. El cangrejo ahora comparte sombreros y variantes de color propias.'
                : 'Los cambios se aplican a la mascota seleccionada. Los sombreros actuales son compatibles con perro y cangrejo.';
        } else {
            elements.speciesNote.textContent = 'Los cambios se aplican a la mascota seleccionada. Esta especie conserva sus GIF y comportamiento originales.';
        }
    }

    function syncCustomizerFromSelectedPet() {
        const pet = getSelectedPet();
        if (!pet) return;
        settings.speciesId = VISUAL_SPECIES.includes(pet.species.id) ? pet.species.id : 'dog';
        settings.color = pet.species.id === settings.speciesId && pet.species.colors.includes(pet.color)
            ? pet.color
            : engine.species.get(settings.speciesId).colors[0];
        settings.size = pet.size;
    }

    function syncControls() {
        normalizeCustomizerSettings();
        populateSpeciesSelect();
        populateColorSelect();
        elements.sizeSelect.value = settings.size;
        elements.petNameInput.value = getSelectedPet()?.name || '';
        elements.tabReactionsToggle.checked = settings.tabReactions;
        elements.cursorToggle.checked = settings.cursorFollow;
        elements.socialInteractionsToggle.checked = settings.socialInteractions;
        elements.dayPhaseSelect.value = settings.dayPhase;
        elements.seasonSelect.value = settings.season;
        elements.weatherSelect.value = settings.weather;
        elements.ambientIntensitySelect.value = settings.ambientIntensity;
        elements.reducedMotionToggle.checked = settings.reducedMotion;
        if (elements.uiScaleSelect) elements.uiScaleSelect.value = settings.uiScale;
        if (elements.highContrastToggle) elements.highContrastToggle.checked = settings.highContrast;
        if (elements.pauseWhenHiddenToggle) elements.pauseWhenHiddenToggle.checked = settings.pauseWhenHidden;
        if (elements.adaptivePerformanceToggle) elements.adaptivePerformanceToggle.checked = settings.adaptivePerformance;
        applySystemPreferences();
        renderMusicPlayer();
        renderSystemStatus();
        elements.weatherCityInput.value = settings.weatherCity || '';
        elements.richTabsButton.classList.toggle('is-enabled', settings.richTabs);
        elements.richTabsButton.textContent = settings.richTabs ? 'Desactivar nombres de sitios' : 'Activar nombres de sitios';
        elements.permissionNote.textContent = settings.richTabs
            ? 'Opera puede compartir el título y dominio de la pestaña activa con GX Pets.'
            : 'Opcional: permite leer título, URL y favicon de la pestaña activa para reacciones específicas.';
        elements.removePetButton.disabled = engine.pets.length <= 1;
        elements.toyBall.dataset.toy = settings.selectedToy;
        elements.ballButton.textContent = TOY_LABELS[settings.selectedToy]?.icon || '🎾';
        renderRealWeatherStatus();
    }

    function renderSceneProfile(profile = SCENE_PROFILES[settings.activeScene] || SCENE_PROFILES.park) {
        if (!elements.sceneProfileCard) return;
        elements.sceneProfileCard.dataset.profile = profile.id;
        elements.sceneProfileBadge.textContent = profile.badge;
        elements.sceneProfileTitle.textContent = SCENE_LABELS[settings.activeScene]?.name || 'Escenario';
        elements.sceneProfileDescription.textContent = profile.description;
    }

    function applyEnvironmentVisuals(force = false) {
        const automatic = world.environment.snapshot;
        const previewScene = debugMode && Object.hasOwn(SCENE_LABELS, visualPreview.scene) ? visualPreview.scene : undefined;
        const previewSeason = debugMode && ['spring', 'summer', 'autumn', 'winter'].includes(visualPreview.season) ? visualPreview.season : undefined;
        const previewDay = debugMode && ['dawn', 'day', 'dusk', 'night'].includes(visualPreview.dayPhase) ? visualPreview.dayPhase : undefined;
        const previewWeather = debugMode && ['clear', 'cloudy', 'rain', 'storm', 'snow', 'fog'].includes(visualPreview.weather) ? visualPreview.weather : undefined;
        const sceneId = previewScene || settings.activeScene;
        const phase = previewDay || (settings.dayPhase === 'auto' ? automatic.dayPhase : settings.dayPhase);
        const season = previewSeason || (settings.season === 'auto' ? automatic.season : settings.season);
        const weather = previewWeather || (settings.weather === 'real'
            ? (settings.realWeather?.kind || automaticLocalWeather(season, phase))
            : settings.weather === 'auto'
                ? automaticLocalWeather(season, phase)
                : settings.weather);
        const hourByPhase = { dawn: 6.5, day: 12, dusk: 19, night: 23 };
        const resolvedHour = previewDay ? (hourByPhase[phase] ?? 12) : settings.dayPhase === 'auto' ? new Date().getHours() : (hourByPhase[phase] ?? 12);
        const sceneProfile = SCENE_PROFILES[sceneId] || SCENE_PROFILES.park;
        const visualKey = [phase, season, weather, settings.ambientIntensity, settings.reducedMotion, resolvedHour, sceneId, sceneProfile.id, settings.activeEffect].join('|');

        elements.scene.dataset.dayPhase = phase;
        elements.scene.dataset.season = season;
        elements.scene.dataset.weather = weather;
        elements.scene.dataset.intensity = settings.ambientIntensity;
        elements.scene.dataset.reducedMotion = settings.reducedMotion ? 'true' : 'false';
        elements.scene.dataset.scene = sceneId;
        elements.scene.dataset.sceneProfile = sceneProfile.id;
        elements.scene.dataset.effect = settings.activeEffect;
        applyCommunityEventLayer();
        renderSceneProfile(sceneProfile);

        if (!force && visualKey === lastEnvironmentVisualKey) return;
        lastEnvironmentVisualKey = visualKey;
        if (settings.weather === 'real' && settings.weatherLocation) {
            world.environment.setHemisphere(settings.weatherLocation.latitude < 0 ? 'south' : 'north');
        }
        world.environment.setWeather(settings.weather === 'real' && settings.realWeather
            ? { ...settings.realWeather, source: 'provider' }
            : { kind: weather, source: settings.weather === 'auto' ? 'manual' : 'manual' });
        world.setHour(resolvedHour);
    }

    function scheduleSave(delay = 250) {
        saveDirty = true;
        renderSystemStatus();
        clearTimeout(saveTimer);
        saveTimer = setTimeout(() => void saveNow(), delay);
    }

    function productStateSnapshot() {
        return {
            version: 7,
            settings,
            profile: profile.snapshot(),
            care: careSystem.snapshot(),
            missions: missionTracker.snapshot(),
            petProfiles: petProfiles.snapshot(),
            social: socialSystem.snapshot(),
            snapshot: engine.save(),
            savedAt: Date.now()
        };
    }

    function saveNow(force = false) {
        if (!force && !saveDirty) return saveInFlight;
        const productState = productStateSnapshot();
        saveDirty = false;
        renderSystemStatus();
        saveInFlight = saveInFlight
            .catch(() => undefined)
            .then(() => storageSet({ [STORE_KEY]: productState }))
            .then(() => {
                sessionSaveCount += 1;
                lastSavedAt = productState.savedAt;
                renderSystemStatus();
            })
            .catch((error) => {
                sessionSaveFailureCount += 1;
                saveDirty = true;
                lastEngineError = serializeError(error);
                recordDiagnostic('storage-save-error', lastEngineError);
                renderSystemStatus();
            });
        return saveInFlight;
    }

    function spawnConfiguredPet(cosmetics) {
        normalizeCustomizerSettings();
        const compatibleCosmetics = HAT_COMPATIBLE_SPECIES.includes(settings.speciesId) ? cosmetics : undefined;
        const pet = engine.spawn({
            speciesId: settings.speciesId,
            color: settings.color,
            size: settings.size,
            ...(compatibleCosmetics ? { cosmetics: compatibleCosmetics } : {})
        });
        careSystem.get(pet.id);
        petProfiles.ensure(pet.id, `${pet.species.id}:${pet.id}`);
        settings.selectedPetId = settings.selectedPetId || pet.id;
        return pet;
    }

    function replaceSelectedPet() {
        const selected = getSelectedPet();
        if (!selected) return;
        normalizeCustomizerSettings();
        const definition = engine.species.get(settings.speciesId);
        const snapshot = engine.save();
        const pets = snapshot.pets.map((saved) => {
            if (saved.id !== selected.id) return saved;
            return {
                ...saved,
                speciesId: settings.speciesId,
                color: settings.color,
                size: settings.size,
                bottom: world.floor,
                state: definition.legacyBehavior.startingState,
                ...(HAT_COMPATIBLE_SPECIES.includes(settings.speciesId) && saved.hatId ? { hatId: saved.hatId } : { hatId: undefined }),
                ...(HAT_COMPATIBLE_SPECIES.includes(settings.speciesId) && saved.handId ? { handId: saved.handId } : { handId: undefined }),
                skinId: undefined
            };
        });
        engine.restore({ version: 1, pets });
        settings.selectedPetId = selected.id;
        refreshProductUi();
        syncControls();
        scheduleSave();
        showToast(`${speciesLabel(settings.speciesId)} actualizado`);
    }

    function getSelectedPet() {
        return engine.pets.find((pet) => pet.id === settings.selectedPetId) ?? engine.pets[0];
    }

    function setPanelTab(tab, focus = false) {
        for (const button of elements.panelTabs) {
            const active = button.dataset.panelTab === tab;
            button.classList.toggle('is-active', active);
            button.setAttribute('aria-selected', active ? 'true' : 'false');
            button.tabIndex = active ? 0 : -1;
            if (active && focus) button.focus();
        }
        for (const panel of elements.panels) {
            const active = panel.dataset.panel === tab;
            panel.classList.toggle('is-active', active);
            panel.setAttribute('aria-hidden', active ? 'false' : 'true');
        }
        if (tab === 'care') renderCare();
        if (tab === 'shop') renderShop();
        if (tab === 'collection') renderCollection();
        if (tab === 'missions') renderDailyMissions();
        if (tab === 'achievements') renderAchievements();
        if (tab === 'events') renderCommunityEvents();
        if (tab === 'system') renderSystemStatus();
    }

    function openPanel(tab = 'pet') {
        settingsFocusReturn = document.activeElement instanceof HTMLElement ? document.activeElement : undefined;
        setPanelTab(tab);
        elements.settingsPanel.classList.add('is-open');
        elements.settingsPanel.setAttribute('aria-hidden', 'false');
        requestAnimationFrame(() => elements.closeSettingsButton.focus());
    }

    function closePanel() {
        elements.settingsPanel.classList.remove('is-open');
        elements.settingsPanel.setAttribute('aria-hidden', 'true');
        settingsFocusReturn?.focus?.();
        settingsFocusReturn = undefined;
    }

    function advanceAchievement(id, amount = 1) {
        const result = achievementCatalog.advance(profile, id, amount);
        if (result.unlocked) {
            setTimeout(() => showToast(`${result.definition.icon || '🏆'} Logro: ${result.definition.name} +${result.rewardCoins} 🪙`), 500);
        }
        renderAchievements();
        updateHud();
        return result;
    }

    function earnCoins(amount, achievementId) {
        profile.earn(amount);
        advanceAchievement('coin-collector', amount);
        if (achievementId) advanceAchievement(achievementId, 1);
        updateHud();
        renderShop();
    }

    function renderPetSelect() {
        const pets = [...engine.pets];
        for (const select of [elements.petSelect, elements.shopPetSelect, elements.inventoryPetSelect, elements.carePetSelect]) select.replaceChildren();
        for (const pet of pets) {
            const label = `${pet.species.emoji} ${pet.name} · ${colorLabel(pet.color)}`;
            for (const select of [elements.petSelect, elements.shopPetSelect, elements.inventoryPetSelect, elements.carePetSelect]) {
                const option = document.createElement('option');
                option.value = pet.id;
                option.textContent = label;
                select.appendChild(option);
            }
        }
        if (!pets.some((pet) => pet.id === settings.selectedPetId)) settings.selectedPetId = pets[0]?.id;
        if (settings.selectedPetId) {
            elements.petSelect.value = settings.selectedPetId;
            elements.shopPetSelect.value = settings.selectedPetId;
            elements.inventoryPetSelect.value = settings.selectedPetId;
            elements.carePetSelect.value = settings.selectedPetId;
        }
        elements.petNameInput.value = getSelectedPet()?.name || '';
        elements.removePetButton.disabled = pets.length <= 1;
    }

    function renderShop() {
        if (!elements.shopGrid) return;
        elements.shopCoinCount.textContent = String(profile.coins);
        for (const tab of elements.shopTabs) tab.classList.toggle('is-active', tab.dataset.shopTab === currentShopTab);
        const pet = getSelectedPet();
        const equippedHat = pet?.save().hatId;
        const equippedHand = pet?.save().handId;
        const slotByTab = { hats: 'hat', accessories: 'hand', toys: 'toy', scenes: 'scene', effects: 'effect', discs: 'music' };
        const activeSlot = slotByTab[currentShopTab] || 'hat';
        const items = shopCatalog.list().filter((item) => item.slot === activeSlot);
        const compatibleItems = (activeSlot === 'hat' || activeSlot === 'hand') && pet
            ? items.filter((item) => !item.speciesIds || item.speciesIds.includes(pet.species.id))
            : items;
        elements.shopGrid.replaceChildren();
        elements.shopPetField.hidden = activeSlot !== 'hat' && activeSlot !== 'hand';
        elements.removeHatButton.hidden = activeSlot !== 'hat' && activeSlot !== 'hand';
        elements.removeHatButton.textContent = activeSlot === 'hand' ? 'Quitar accesorio' : 'Quitar sombrero';
        if (compatibleItems.length === 0) {
            const empty = document.createElement('div');
            empty.className = 'shop-empty';
            empty.textContent = 'La mascota seleccionada aún no comparte este sistema. Perro y cangrejo ya cuentan con accesorios dedicados.';
            elements.shopGrid.appendChild(empty);
        }
        for (const item of compatibleItems) {
            const owned = item.price === 0 || profile.owns(item.id);
            const temporaryEventAccess = item.slot === 'scene' && !owned && hasCommunityEventSceneAccess(item.assetKey);
            const equipped = item.slot === 'hat'
                ? equippedHat === item.assetKey
                : item.slot === 'hand'
                    ? equippedHand === item.assetKey
                : item.slot === 'toy'
                    ? settings.selectedToy === item.assetKey
                    : item.slot === 'scene'
                        ? settings.activeScene === item.assetKey && !temporaryEventAccess
                        : item.slot === 'effect'
                            ? settings.activeEffect === item.assetKey
                            : settings.musicMode === 'song' && settings.selectedDisc === item.assetKey;
            const card = document.createElement('article');
            card.className = `shop-card${equipped ? ' is-equipped' : ''}`;
            const preview = document.createElement('div');
            preview.className = `shop-card__preview shop-card__preview--${item.slot}`;
            if (item.slot === 'hat') {
                const image = document.createElement('img');
                image.src = `${hatsBase}/${item.assetKey}/${pet.species.id}_idle.png`;
                image.alt = item.name;
                preview.appendChild(image);
            } else if (item.slot === 'hand') {
                const image = document.createElement('img');
                image.src = `${handsBase}/${item.assetKey}.png`;
                image.alt = item.name;
                preview.appendChild(image);
            } else if (item.slot === 'toy') {
                preview.classList.add('shop-card__preview--toy');
                preview.textContent = TOY_LABELS[item.assetKey]?.icon || '🧸';
                preview.dataset.toy = item.assetKey;
            } else if (item.slot === 'scene') {
                const swatch = document.createElement('div');
                swatch.className = 'scene-swatch';
                swatch.dataset.scene = item.assetKey;
                preview.appendChild(swatch);
            } else if (item.slot === 'music') {
                preview.classList.add('shop-card__preview--music');
                const disc = document.createElement('i');
                disc.className = 'music-disc';
                disc.dataset.disc = item.assetKey;
                preview.appendChild(disc);
            } else {
                const swatch = document.createElement('div');
                swatch.className = 'effect-swatch';
                swatch.textContent = EFFECT_LABELS[item.assetKey]?.icon || '✨';
                preview.appendChild(swatch);
            }
            const copy = document.createElement('div');
            copy.className = 'shop-card__copy';
            const name = document.createElement('strong');
            name.textContent = item.name;
            const detail = document.createElement('small');
            if (temporaryEventAccess) detail.textContent = 'Acceso temporal por el evento de hoy';
            else if (owned) detail.textContent = 'Disponible en tu colección';
            else detail.append('Precio ', createGxCoinAmount(item.price, { compact: true }));
            if (owned && item.slot === 'music' && !MUSIC_TRACKS[item.assetKey]) {
                detail.textContent = 'Disco coleccionado \u00B7 pista local pendiente';
            }
            copy.append(name, detail);
            const action = document.createElement('button');
            action.type = 'button';
            action.className = 'shop-card__action';
            if (equipped) action.textContent = item.slot === 'music' ? 'Seleccionado' : 'Equipado';
            else if (owned) action.textContent = item.slot === 'music' ? 'Seleccionar' : 'Equipar';
            else action.appendChild(createGxCoinAmount(item.price, { compact: true, label: `Comprar por ${item.price} monedas GX` }));
            action.disabled = equipped;
            action.addEventListener('click', () => {
                const alreadyOwned = item.price === 0 || profile.owns(item.id);
                if (!alreadyOwned && !shopCatalog.purchase(profile, item.id)) {
                    showToast('No tienes suficientes monedas');
                    return;
                }
                if (item.slot === 'hat') {
                    const selected = getSelectedPet();
                    if (!selected) return;
                    engine.equipCosmetic(selected.id, 'hat', item.assetKey);
                    petProfiles.record(selected.id, 'cosmetic', item.assetKey);
                    advanceDailyMission('accessory', 1);
                } else if (item.slot === 'hand') {
                    const selected = getSelectedPet();
                    if (!selected) return;
                    engine.equipCosmetic(selected.id, 'hand', item.assetKey);
                    petProfiles.record(selected.id, 'cosmetic', item.assetKey);
                    advanceDailyMission('accessory', 1);
                } else if (item.slot === 'toy') {
                    settings.selectedToy = item.assetKey;
                    if (!alreadyOwned) advanceAchievement('toy-collector', 1);
                } else if (item.slot === 'scene') {
                    settings.activeScene = item.assetKey;
                    if (!alreadyOwned && item.price > 0) advanceAchievement('scene-collector', 1);
                    applyEnvironmentVisuals(true);
                    syncMusicToScene({ autoplay: settings.musicEnabled });
                } else if (item.slot === 'music') {
                    settings.musicMode = 'song';
                    settings.selectedDisc = item.assetKey;
                    applyMusicSelection({ autoplay: settings.musicEnabled });
                } else {
                    settings.activeEffect = item.assetKey;
                    if (!alreadyOwned && item.price > 0) advanceAchievement('effect-collector', 1);
                    applyEnvironmentVisuals(true);
                }
                showToast(`${item.name} ${alreadyOwned ? (item.slot === 'music' ? 'seleccionado' : 'equipado') : 'comprado'}`);
                refreshProductUi();
                scheduleSave();
            });
            card.append(preview, copy, action);
            elements.shopGrid.appendChild(card);
        }
        elements.removeHatButton.disabled = activeSlot === 'hand' ? !equippedHand : !equippedHat;
        elements.shopNote.textContent = activeSlot === 'hat'
            ? 'Los sombreros se renderizan como una capa independiente con anclajes por especie.'
            : activeSlot === 'hand'
                ? 'El accesorio luminoso acompaña la mano del pet y cambia de lado al seguir sus movimientos.'
            : activeSlot === 'toy'
                ? `Juguete activo: ${TOY_LABELS[settings.selectedToy]?.name || 'Pelota clásica'}. Todos comparten la misma física.`
                : activeSlot === 'scene'
                    ? `Fondo activo: ${SCENE_LABELS[settings.activeScene]?.name}. ${SCENE_PROFILES[settings.activeScene]?.description || 'El ambiente permanece activo.'}`
                    : activeSlot === 'effect'
                        ? `Efecto activo: ${EFFECT_LABELS[settings.activeEffect]?.name}. Se reduce automáticamente al activar movimiento reducido.`
                        : `Disco preparado: ${MUSIC_LABELS[settings.selectedDisc]?.name}. La reproducción se activará al agregar su pista acústica local.`;
        if (activeSlot === 'music') {
            elements.shopNote.textContent = 'Diez canciones usan discos desbloqueables y la pista personal 11 se agrega directamente desde la bóveda privada.';
        }
    }

    function renderCollectionLegacy() {
        if (!elements.collectionGrid) return;
        const progress = collectionCatalog.progress(profile);
        elements.collectionSummary.textContent = `${progress.owned}/${progress.total}`;
        elements.collectionPercent.textContent = `${Math.round(progress.completion * 100)}%`;
        elements.collectionOwnedLabel.textContent = `${progress.owned} ${progress.owned === 1 ? 'objeto encontrado' : 'objetos encontrados'}`;
        const categoryLabels = {
            hat: ['🎩', 'Sombreros'], hand: ['🔦', 'Accesorios'], toy: ['🧸', 'Juguetes'], scene: ['🌄', 'Fondos'], effect: ['✨', 'Efectos'], music: ['◉', 'Discos']
        };
        elements.collectionCategories.replaceChildren();
        for (const category of progress.categories) {
            const card = document.createElement('div');
            card.className = 'collection-category';
            const heading = document.createElement('div');
            const label = document.createElement('strong');
            label.textContent = `${categoryLabels[category.category][0]} ${categoryLabels[category.category][1]}`;
            const count = document.createElement('small');
            count.textContent = `${category.owned}/${category.total}`;
            heading.append(label, count);
            const bar = document.createElement('div');
            bar.className = 'collection-mini-progress';
            const fill = document.createElement('i');
            fill.style.width = `${Math.round(category.completion * 100)}%`;
            bar.appendChild(fill);
            card.append(heading, bar);
            elements.collectionCategories.appendChild(card);
        }
        elements.collectionGrid.replaceChildren();
        for (const definition of collectionCatalog.list()) {
            const owned = profile.owns(definition.id);
            const item = document.createElement('div');
            item.className = `collection-item${owned ? '' : ' is-locked'}`;
            const icon = document.createElement('span');
            icon.className = 'collection-item__icon';
            icon.textContent = owned ? (definition.icon || '◆') : '🔒';
            const name = document.createElement('strong');
            name.textContent = definition.name;
            item.append(icon, name);
            elements.collectionGrid.appendChild(item);
        }
    }

    function inventoryItemIsEquipped(item, pet = getSelectedPet()) {
        if (item.slot === 'hat') return pet?.save().hatId === item.assetKey;
        if (item.slot === 'hand') return pet?.save().handId === item.assetKey;
        if (item.slot === 'toy') return settings.selectedToy === item.assetKey;
        if (item.slot === 'scene') return settings.activeScene === item.assetKey;
        if (item.slot === 'effect') return settings.activeEffect === item.assetKey;
        return settings.musicMode === 'song' && settings.selectedDisc === item.assetKey;
    }

    function createInventoryPreview(item, pet) {
        const preview = document.createElement('div');
        preview.className = `inventory-card__preview shop-card__preview--${item.slot}`;
        if (item.slot === 'hat') {
            const image = document.createElement('img');
            image.src = `${hatsBase}/${item.assetKey}/${pet.species.id}_idle.png`;
            image.alt = '';
            preview.appendChild(image);
        } else if (item.slot === 'hand') {
            const image = document.createElement('img');
            image.src = `${handsBase}/${item.assetKey}.png`;
            image.alt = '';
            preview.appendChild(image);
        } else if (item.slot === 'toy') {
            preview.classList.add('shop-card__preview--toy');
            preview.dataset.toy = item.assetKey;
            preview.textContent = TOY_LABELS[item.assetKey]?.icon || '🧸';
        } else if (item.slot === 'scene') {
            const swatch = document.createElement('div');
            swatch.className = 'scene-swatch';
            swatch.dataset.scene = item.assetKey;
            preview.appendChild(swatch);
        } else if (item.slot === 'effect') {
            const swatch = document.createElement('div');
            swatch.className = 'effect-swatch';
            swatch.textContent = EFFECT_LABELS[item.assetKey]?.icon || '✨';
            preview.appendChild(swatch);
        } else {
            preview.classList.add('shop-card__preview--music');
            const disc = document.createElement('i');
            disc.className = 'music-disc';
            disc.dataset.disc = item.assetKey;
            preview.appendChild(disc);
        }
        return preview;
    }

    function equipInventoryItem(item) {
        const pet = getSelectedPet();
        const equipped = inventoryItemIsEquipped(item, pet);
        if ((item.slot === 'hat' || item.slot === 'hand') && pet) {
            engine.equipCosmetic(pet.id, item.slot, equipped ? undefined : item.assetKey);
            if (!equipped) {
                petProfiles.record(pet.id, 'cosmetic', item.assetKey);
                advanceDailyMission('accessory', 1);
            }
        } else if (item.slot === 'toy') settings.selectedToy = item.assetKey;
        else if (item.slot === 'scene') {
            settings.activeScene = item.assetKey;
            applyEnvironmentVisuals(true);
            syncMusicToScene({ autoplay: settings.musicEnabled });
        } else if (item.slot === 'effect') {
            settings.activeEffect = item.assetKey;
            applyEnvironmentVisuals(true);
        } else if (item.slot === 'music') {
            settings.musicMode = 'song';
            settings.selectedDisc = item.assetKey;
            applyMusicSelection({ autoplay: settings.musicEnabled });
        }
        showToast((item.slot === 'hat' || item.slot === 'hand') && equipped
            ? `${item.name} retirado`
            : `${item.name} seleccionado`);
        refreshProductUi();
        scheduleSave();
    }

    function renderCollection() {
        if (!elements.collectionGrid) return;
        const allItems = shopCatalog.list();
        const ownedItems = allItems.filter((item) => item.price === 0 || profile.owns(item.id));
        const slotByTab = { hats: 'hat', accessories: 'hand', toys: 'toy', scenes: 'scene', effects: 'effect', discs: 'music' };
        const activeSlot = slotByTab[currentInventoryTab];
        const pet = getSelectedPet();
        const categoryLabels = {
            hat: ['🎩', 'Sombreros'], hand: ['🔦', 'Accesorios'], toy: ['🧸', 'Juguetes'],
            scene: ['🌄', 'Fondos'], effect: ['✨', 'Efectos'], music: ['◉', 'Canciones']
        };

        elements.collectionSummary.textContent = String(ownedItems.length);
        elements.collectionPercent.textContent = String(ownedItems.length);
        elements.collectionOwnedLabel.textContent = `${ownedItems.length} ${ownedItems.length === 1 ? 'objeto disponible' : 'objetos disponibles'}`;
        for (const tab of elements.inventoryTabs) tab.classList.toggle('is-active', tab.dataset.inventoryTab === currentInventoryTab);
        elements.inventoryPetField.hidden = !['all', 'hats', 'accessories'].includes(currentInventoryTab);

        elements.collectionCategories.replaceChildren();
        for (const [slot, [icon, label]] of Object.entries(categoryLabels)) {
            const count = ownedItems.filter((item) => item.slot === slot).length;
            const card = document.createElement('button');
            card.type = 'button';
            card.className = 'collection-category inventory-category';
            card.dataset.slot = slot;
            card.innerHTML = `<span>${icon} ${label}</span><strong>${count}</strong>`;
            card.addEventListener('click', () => {
                currentInventoryTab = Object.entries(slotByTab).find(([, value]) => value === slot)?.[0] || 'all';
                renderCollection();
            });
            elements.collectionCategories.appendChild(card);
        }

        const visibleItems = ownedItems.filter((item) => !activeSlot || item.slot === activeSlot);
        elements.collectionGrid.replaceChildren();
        if (!visibleItems.length) {
            const empty = document.createElement('div');
            empty.className = 'inventory-empty';
            empty.textContent = 'Todav\u00EDa no tienes objetos de esta categor\u00EDa.';
            elements.collectionGrid.appendChild(empty);
            return;
        }
        for (const item of visibleItems) {
            const compatible = !['hat', 'hand'].includes(item.slot)
                || !item.speciesIds
                || item.speciesIds.includes(pet.species.id);
            const equipped = inventoryItemIsEquipped(item, pet);
            const card = document.createElement('article');
            card.className = `inventory-card${equipped ? ' is-equipped' : ''}`;
            const preview = createInventoryPreview(item, pet);
            const copy = document.createElement('div');
            copy.className = 'inventory-card__copy';
            const name = document.createElement('strong');
            name.textContent = item.name;
            const detail = document.createElement('small');
            detail.textContent = item.slot === 'music'
                ? `Pendiente: ${SONG_TRACK_FILES[item.assetKey]}`
                : categoryLabels[item.slot]?.[1] || 'Objeto GX';
            copy.append(name, detail);
            const action = document.createElement('button');
            action.type = 'button';
            action.className = 'inventory-card__action';
            action.disabled = !compatible || (equipped && !['hat', 'hand'].includes(item.slot));
            action.textContent = !compatible
                ? 'No compatible'
                : equipped
                    ? (['hat', 'hand'].includes(item.slot) ? 'Quitar' : 'Activo')
                    : item.slot === 'music'
                        ? 'Preparar'
                        : 'Equipar';
            action.addEventListener('click', () => equipInventoryItem(item));
            card.append(preview, copy, action);
            elements.collectionGrid.appendChild(card);
        }
    }

    function renderAchievements() {
        if (!elements.achievementList) return;
        const progressById = new Map(profile.snapshot().achievements.map((entry) => [entry.id, entry]));
        elements.achievementList.replaceChildren();
        let unlocked = 0;
        for (const definition of achievementCatalog.list()) {
            const progress = progressById.get(definition.id);
            const current = Math.min(definition.target, progress?.current ?? 0);
            const isUnlocked = Boolean(progress?.unlockedAt);
            if (isUnlocked) unlocked += 1;
            const card = document.createElement('article');
            card.className = `achievement-card${isUnlocked ? ' is-unlocked' : ''}`;
            const icon = document.createElement('div');
            icon.className = 'achievement-card__icon';
            icon.textContent = definition.icon || '🏆';
            const body = document.createElement('div');
            body.className = 'achievement-card__body';
            const title = document.createElement('div');
            title.className = 'achievement-card__title';
            const label = document.createElement('strong');
            label.textContent = definition.name;
            const reward = document.createElement('span');
            if (isUnlocked) reward.textContent = '✓';
            else reward.appendChild(createGxCoinAmount(definition.rewardCoins, { prefix: '+', compact: true }));
            title.append(label, reward);
            const description = document.createElement('div');
            description.className = 'achievement-card__description';
            description.textContent = `${definition.description} ${current}/${definition.target}`;
            const bar = document.createElement('div');
            bar.className = 'achievement-progress';
            const fill = document.createElement('span');
            fill.style.width = `${Math.round(current / definition.target * 100)}%`;
            bar.appendChild(fill);
            body.append(title, description, bar);
            card.append(icon, body);
            elements.achievementList.appendChild(card);
        }
        elements.achievementSummary.textContent = `${unlocked}/${achievementCatalog.list().length}`;
    }

    function refreshProductUi() {
        updateHud();
        renderPetSelect();
        renderCare();
        renderPetProfile();
        renderShop();
        renderCollection();
        renderDailyMissions();
        renderAchievements();
        renderCommunityEvents();
        syncControls();
    }

    function resizeWorld() {
        const next = sceneSize();
        engine.resize(next.width, next.height, next.floor);
    }

    function renderBall() {
        const ball = world.ball;
        if (!ball?.visible) {
            elements.toyBall.hidden = true;
            return;
        }
        elements.toyBall.dataset.toy = settings.selectedToy;
        elements.toyBall.hidden = false;
        elements.toyBall.style.left = `${Math.round(ball.x)}px`;
        elements.toyBall.style.bottom = `${Math.round(ball.bottom)}px`;
    }

    function updateBall(deltaMs) {
        const ball = world.ball;
        if (!ball?.visible || ball.paused) return;
        const dt = Math.min(0.05, Math.max(0, deltaMs / 1000));
        if ((ball.catchableAfterMs ?? 0) > 0) {
            ball.catchableAfterMs = Math.max(0, ball.catchableAfterMs - deltaMs);
        }
        ball.velocityY -= BALL_GRAVITY * dt;
        ball.x += ball.velocityX * dt;
        ball.bottom += ball.velocityY * dt;

        const maxX = Math.max(0, world.width - ball.radius * 2);
        if (ball.x <= 0 || ball.x >= maxX) {
            ball.x = Math.max(0, Math.min(maxX, ball.x));
            ball.velocityX *= -0.78;
        }
        if (ball.bottom <= world.floor) {
            ball.bottom = world.floor;
            if (Math.abs(ball.velocityY) > 34) ball.velocityY *= -0.62;
            else ball.velocityY = 0;
            ball.velocityX *= 0.985;
            if (Math.abs(ball.velocityX) < 7) ball.velocityX = 0;
        }
    }

    function throwBall() {
        const pets = [...engine.pets];
        if (pets.length === 0) return;
        ballDirection *= -1;
        const launchDirection = ballDirection;
        const diameter = BALL_RADIUS * 2;
        const startX = launchDirection > 0 ? 8 : Math.max(8, world.width - diameter - 8);
        const launchHeight = Math.min(
            world.height - diameter - 24,
            Math.max(world.floor + 72, world.height * 0.42),
        );
        world.ball = {
            x: startX,
            bottom: launchHeight,
            radius: BALL_RADIUS,
            velocityX: launchDirection * (190 + Math.random() * 65),
            velocityY: 155 + Math.random() * 70,
            paused: false,
            visible: true,
            catchableAfterMs: 700
        };
        renderBall();
        let chasers = 0;
        for (const pet of pets) {
            if (pet.chaseBall(world)) chasers += 1;
        }
        for (const pet of pets) petProfiles.record(pet.id, 'toy', settings.selectedToy);
        advanceDailyMission('toy', 1);
        renderPetProfile();
        recordDiagnostic('ball-thrown', { startX, launchHeight, chasers, toy: settings.selectedToy });
        showToast(chasers > 1 ? `¡Juguete lanzado! ${chasers} mascotas van tras él` : '¡Juguete lanzado!');
    }

    function classifyTab(activity) {
        const url = activity?.url || '';
        const title = activity?.title || '';
        let host = '';
        try { host = url ? new URL(url).hostname.replace(/^www\./, '') : ''; } catch (_) {}
        const haystack = `${host} ${title}`.toLowerCase();
        if (haystack.includes('github')) return { icon: '💻', label: title || 'GitHub', catchMessage: '¡Código encontrado!' };
        if (haystack.includes('youtube')) return { icon: '🍿', label: title || 'YouTube', catchMessage: '¡Hora del video!' };
        if (haystack.includes('spotify')) return { icon: '🎧', label: title || 'Spotify', catchMessage: '¡Música!' };
        if (haystack.includes('chatgpt') || haystack.includes('openai')) return { icon: '⌨️', label: title || 'ChatGPT', catchMessage: '¡A escribir!' };
        if (haystack.includes('reddit')) return { icon: '☕', label: title || 'Reddit', catchMessage: '¡Pausa atrapada!' };
        return {
            icon: '🗂️',
            label: settings.richTabs ? (title || host || 'Pestaña activa') : 'Nueva pestaña',
            catchMessage: '¡Pestaña atrapada!'
        };
    }

    function positionActivityTarget(x, descriptor) {
        elements.targetIcon.textContent = descriptor.icon;
        elements.targetLabel.textContent = descriptor.label;
        elements.target.dataset.variant = descriptor.variant || '';
        elements.target.hidden = false;
        const width = Math.min(142, Math.max(72, elements.target.offsetWidth || 100));
        const left = Math.max(6, Math.min(world.width - width - 6, x - width / 2));
        elements.target.style.left = `${Math.round(left)}px`;
    }

    function armTarget(target, attempts = 12, allPets = false) {
        const started = allPets
            ? engine.setVirtualTargetForAll(target) > 0
            : engine.setVirtualTarget(target);
        if (started || attempts <= 0) return;
        setTimeout(() => {
            if (world.getTarget(target.kind)?.active) armTarget(target, attempts - 1, allPets);
        }, 240);
    }

    function reactToTab(activity) {
        if (!settings.tabReactions || !activity) return;
        const fingerprint = `${activity.id ?? ''}|${activity.title ?? ''}|${activity.url ?? ''}|${activity.reason ?? ''}`;
        if (fingerprint === lastActivityFingerprint && Date.now() - (activity.occurredAt || 0) < 1000) return;
        lastActivityFingerprint = fingerprint;
        const descriptor = classifyTab(activity);
        const fromRight = activitySequence++ % 2 === 0;
        const x = fromRight ? Math.max(42, world.width - 42) : 42;
        currentTargetKind = 'tab';
        currentCatchMessage = descriptor.catchMessage;
        positionActivityTarget(x, descriptor);
        elements.tabStatus.textContent = descriptor.label;
        armTarget({
            kind: 'tab',
            id: String(activity.id ?? activity.occurredAt ?? Date.now()),
            label: descriptor.label,
            x,
            bottom: world.floor,
            active: true,
            metadata: activity.url ? { url: activity.url } : undefined
        });
    }

    function triggerNotification() {
        const x = activitySequence++ % 2 ? 46 : Math.max(46, world.width - 46);
        const descriptor = { icon: '✦', label: 'Ticket', catchMessage: '¡Ticket atrapado!', variant: 'ticket' };
        currentTargetKind = 'notification';
        currentCatchMessage = descriptor.catchMessage;
        positionActivityTarget(x, descriptor);
        armTarget({
            kind: 'notification',
            id: `notification-${Date.now()}`,
            label: descriptor.label,
            x,
            bottom: world.floor,
            active: true
        }, 12, true);
    }

    function handleCursorMove(event) {
        if (!settings.cursorFollow || elements.settingsPanel.classList.contains('is-open')) return;
        const rect = elements.scene.getBoundingClientRect();
        latestCursorPoint = {
            x: Math.max(0, Math.min(world.width, event.clientX - rect.left)),
            y: Math.max(0, Math.min(world.height, event.clientY - rect.top))
        };
        if (cursorQueued) return;
        cursorQueued = true;
        requestAnimationFrame(() => {
            cursorQueued = false;
            if (!latestCursorPoint) return;
            elements.cursorMarker.hidden = false;
            elements.cursorMarker.style.left = `${Math.round(latestCursorPoint.x)}px`;
            elements.cursorMarker.style.top = `${Math.round(latestCursorPoint.y)}px`;
            armTarget({
                kind: 'cursor',
                x: latestCursorPoint.x,
                bottom: Math.max(world.floor, world.height - latestCursorPoint.y),
                active: true
            }, 2, true);
        });
    }

    function toggleRichTabPermission() {
        if (!isExtension || !chrome.permissions) {
            settings.richTabs = true;
            syncControls();
            showToast('Modo demostración activado');
            return;
        }
        if (settings.richTabs) {
            chrome.permissions.remove({ permissions: ['tabs'] }, (removed) => {
                settings.richTabs = removed ? false : settings.richTabs;
                syncControls();
                scheduleSave();
                showToast(removed ? 'Nombres de sitios desactivados' : 'No se pudo retirar el permiso');
            });
            return;
        }
        chrome.permissions.request({ permissions: ['tabs'] }, (granted) => {
            settings.richTabs = Boolean(granted);
            syncControls();
            scheduleSave();
            showToast(granted ? 'Reacciones por sitio activadas' : 'Permiso no concedido');
            requestCurrentTab();
        });
    }

    function refreshPermissionState() {
        if (!isExtension || !chrome.permissions) return Promise.resolve();
        return new Promise((resolve) => {
            chrome.permissions.contains({ permissions: ['tabs'] }, (granted) => {
                settings.richTabs = Boolean(granted);
                syncControls();
                resolve();
            });
        });
    }

    function requestCurrentTab() {
        if (!isExtension) {
            if (debugMode) setTimeout(() => reactToTab({
                id: 101,
                title: 'GX Pets · GitHub',
                url: 'https://github.com/tonybaloney/vscode-pets',
                reason: 'debug',
                occurredAt: Date.now()
            }), 900);
            return;
        }
        chrome.runtime.sendMessage({ type: 'GX_GET_ACTIVE_TAB' }, (response) => {
            if (chrome.runtime.lastError || !response?.ok) return;
            reactToTab(response.activity);
        });
    }

    async function initialize() {
        void sendRuntimeMessage({ type: 'GX_PANEL_SESSION_START', sessionId, startedAt: sessionStartedAt });
        publishExternalDiagnostic('bootstrap', { phase: 'storage-read-start' });
        const [stored] = await Promise.all([
            storageGet([STORE_KEY, LAST_ACTIVITY_KEY]),
            initializePrivateMusicVault()
        ]);
        publishExternalDiagnostic('bootstrap', { phase: 'storage-read-complete' });
        let productState = stored[STORE_KEY];
        const storedStateLooksValid = productState
            && [1, 2, 3, 4, 5, 6, 7].includes(productState.version)
            && Array.isArray(productState.snapshot?.pets)
            && productState.snapshot.pets.length >= 1
            && productState.snapshot.pets.length <= 12
            && productState.snapshot.pets.every((pet) => pet && typeof pet.id === 'string' && typeof pet.speciesId === 'string');
        if (productState && !storedStateLooksValid) {
            const recovery = await sendRuntimeMessage({ type: 'GX_RECOVER_INVALID_PRODUCT_STATE' });
            if (recovery?.ok && recovery.productState) {
                productState = recovery.productState;
                recordDiagnostic('startup-safety-backup-restored', { version: productState.version });
            } else {
                recordDiagnostic('startup-state-invalid', { recovered: false });
            }
        }
        const hasStoredProductState = [1, 2, 3, 4, 5, 6, 7].includes(productState?.version);
        if (hasStoredProductState && Number.isFinite(productState.savedAt)) lastSavedAt = productState.savedAt;
        if (hasStoredProductState) {
            settings = { ...defaultSettings, ...(productState.settings || {}) };
            if (typeof productState.settings?.onboardingComplete !== 'boolean') settings.onboardingComplete = true;
            profile = productState.version >= 2 && productState.profile
                ? new GX.PlayerProfile(productState.profile)
                : new GX.PlayerProfile({
                    version: 1,
                    coins: Math.max(0, Number(productState.settings?.coins) || 0),
                    ownedItems: [],
                    achievements: []
                });
            careSystem = productState.version >= 4 && productState.care
                ? new GX.PetCareSystem(productState.care)
                : new GX.PetCareSystem();
            petProfiles = productState.version >= 5 && productState.petProfiles
                ? new GX.PetProfileSystem(productState.petProfiles)
                : new GX.PetProfileSystem();
            socialSystem = productState.version >= 5 && productState.social
                ? new GX.PetSocialSystem(productState.social)
                : new GX.PetSocialSystem();
            missionTracker = new GX.DailyMissionTracker(
                DAILY_MISSIONS,
                localDateKey(),
                productState.version >= 4 ? productState.missions : undefined
            );
            try {
                if (productState.snapshot?.pets?.length) {
                    publishExternalDiagnostic('bootstrap', {
                        phase: 'restore-start',
                        petCount: productState.snapshot.pets.length,
                        states: productState.snapshot.pets.map((pet) => pet.state)
                    });
                    const migratedPets = productState.snapshot.pets.map(migrateRemovedSpeciesPet).map(migrateHandAccessory);
                    const compatiblePets = migratedPets.filter((saved) => VISUAL_SPECIES.includes(saved.speciesId));
                    engine.restore({ version: 1, pets: compatiblePets });
                    for (const pet of engine.pets) {
                        careSystem.get(pet.id);
                        petProfiles.ensure(pet.id, `${pet.species.id}:${pet.id}`);
                        if (!HAT_COMPATIBLE_SPECIES.includes(pet.species.id) && pet.save().hatId) engine.equipCosmetic(pet.id, 'hat', undefined);
                        if (!HAT_COMPATIBLE_SPECIES.includes(pet.species.id) && pet.save().handId) engine.equipCosmetic(pet.id, 'hand', undefined);
                    }
                    publishExternalDiagnostic('bootstrap', { phase: 'restore-complete' });
                }
            } catch (error) {
                console.warn('Could not restore GX Pets state:', error);
            }
        }
        profile.grantItem('toy-tennis');
        profile.grantItem('scene-park');
        profile.grantItem('effect-none');
        if (settings.selectedToy !== 'tennis' && !profile.owns(`toy-${settings.selectedToy}`)) settings.selectedToy = 'tennis';
        if (!profile.owns(`scene-${settings.activeScene}`) && !hasCommunityEventSceneAccess()) settings.activeScene = 'park';
        if (!profile.owns(`effect-${settings.activeEffect}`)) settings.activeEffect = 'none';
        if (settings.musicMode === 'song' && settings.selectedDisc !== PERSONAL_MUSIC_KEY && !profile.owns(`music-${settings.selectedDisc}`)) settings.musicMode = 'ambient';
        if (settings.musicMode === 'ambient') settings.selectedDisc = ambientDiscForScene(settings.activeScene);
        if (engine.pets.length === 0) spawnConfiguredPet();
        if (!engine.pets.some((pet) => pet.id === settings.selectedPetId)) settings.selectedPetId = engine.pets[0]?.id;
        syncCustomizerFromSelectedPet();
        await refreshPermissionState();
        normalizeCustomizerSettings();
        applySystemPreferences();
        resizeWorld();
        applyEnvironmentVisuals();
        refreshProductUi();
        applyMusicSelection({ autoplay: settings.musicEnabled });
        if (settings.weather === 'real' && settings.weatherLocation) void refreshRealWeather(false);
        loop.start();
        if (!settings.onboardingComplete) openOnboarding(true);
        else if (migratedRemovedPets > 0) showToast(`${migratedRemovedPets} mascota${migratedRemovedPets === 1 ? '' : 's'} convertida${migratedRemovedPets === 1 ? '' : 's'} a perro`);
        publishHeartbeat();
        recordDiagnostic('initialized', { restoredPets: engine.pets.length, productVersion: 7 });
        scheduleSave(0);
        setInterval(() => {
            world.environment.tick(new Date());
            const dateChanged = missionTracker.ensureDate(localDateKey());
            if (dateChanged) {
                renderDailyMissions();
                scheduleSave();
                showToast('Nuevas misiones diarias disponibles');
            }
            syncCommunityEventRotation();
            applyEnvironmentVisuals();
            if (settings.weather === 'real' && settings.weatherLocation) void refreshRealWeather(false);
        }, 60_000);
        setInterval(saveNow, 3_000);
        careRefreshTimer = setInterval(() => { if (document.visibilityState === 'visible' || !settings.pauseWhenHidden) { renderCare(); renderPetProfile(); } }, 1_000);
        socialTimer = setInterval(attemptSocialMoment, 11_000);
        setInterval(() => {
            renderDiagnostics();
            const age = performance.now() - lastFrameAt;
            if (document.visibilityState === 'visible' && age > 4500) {
                sessionStallCount += 1;
                recordDiagnostic('frame-stall', { ageMs: Math.round(age) });
                recoverRuntime('frame-stall');
            } else updateEngineStatus();
        }, 2_000);
        setInterval(publishHeartbeat, 1_500);
        requestCurrentTab();
        if (stored[LAST_ACTIVITY_KEY] && !debugMode) reactToTab(stored[LAST_ACTIVITY_KEY]);
    }

    engine.events.on('virtualTargetCaught', ({ pet, kind }) => {
        recordDiagnostic('target-caught', { petId: pet.id, kind });
        if (kind === currentTargetKind) {
            elements.target.hidden = true;
            currentTargetKind = undefined;
        }
        if (kind === 'cursor') {
            // The cursor is a persistent control target, not a collectible.
            // It remains visible until the pointer leaves the scene.
            return;
        }
        const reward = kind === 'notification' ? 5 : 3;
        earnCoins(reward, kind === 'notification' ? 'notification-hunter' : 'tab-scout');
        petProfiles.record(pet.id, 'target');
        advanceDailyMission('target', 1);
        pet.say(currentCatchMessage, 1700, engine.events);
        emitParticles(pet, kind === 'notification' ? '🎟️' : '✨', 5);
        showToast(`${currentCatchMessage} +${reward} monedas GX`);
        renderPetProfile();
        scheduleSave();
    });

    engine.events.on('ballCaught', ({ pet }) => {
        recordDiagnostic('ball-caught', { petId: pet.id });
        elements.toyBall.hidden = true;
        earnCoins(2, 'ball-player');
        petProfiles.record(pet.id, 'ball', settings.selectedToy);
        advanceDailyMission('ball', 1);
        const toy = TOY_LABELS[settings.selectedToy] || TOY_LABELS.tennis;
        pet.say(`¡${toy.icon}!`, 1500, engine.events);
        emitParticles(pet, toy.icon, 6);
        showToast(`${toy.name} atrapado +2 monedas GX`);
        renderPetProfile();
        scheduleSave();
    });

    engine.events.on('petsBecameFriends', ({ first, second }) => {
        recordDiagnostic('friends', { first: first.id, second: second.id });
        advanceAchievement('first-friend', 1);
        advanceDailyMission('friend', 1);
        petProfiles.record(first.id, 'social');
        petProfiles.record(second.id, 'social');
        socialSystem.interact(first.id, second.id, 'greet');
        emitParticles(first, '❤️', 6);
        emitParticles(second, '❤️', 6);
        showToast('¡Las mascotas se hicieron amigas! ❤️');
        renderPetProfile();
        scheduleSave();
    });

    elements.recoverEngineButton?.addEventListener('click', () => recoverRuntime('manual'));
    elements.copyDiagnosticsButton?.addEventListener('click', copyDiagnostics);
    elements.settingsButton.addEventListener('click', () => openPanel('pet'));
    elements.careButton.addEventListener('click', () => openPanel('care'));
    elements.shopButton.addEventListener('click', () => openPanel('shop'));
    elements.coinButton.addEventListener('click', () => openPanel('shop'));
    elements.missionButton.addEventListener('click', () => openPanel('missions'));
    elements.communityEventJoinButton?.addEventListener('click', joinCommunityEvent);
    for (const tab of elements.panelTabs) {
        tab.addEventListener('click', () => setPanelTab(tab.dataset.panelTab));
    }
    elements.closeSettingsButton.addEventListener('click', closePanel);
    elements.ballButton.addEventListener('click', throwBall);
    elements.notificationButton.addEventListener('click', triggerNotification);
    elements.richTabsButton.addEventListener('click', toggleRichTabPermission);
    elements.uiScaleSelect?.addEventListener('change', () => {
        settings.uiScale = elements.uiScaleSelect.value;
        applySystemPreferences();
        scheduleSave();
    });
    elements.highContrastToggle?.addEventListener('change', () => {
        settings.highContrast = elements.highContrastToggle.checked;
        applySystemPreferences();
        scheduleSave();
    });
    elements.pauseWhenHiddenToggle?.addEventListener('change', () => {
        settings.pauseWhenHidden = elements.pauseWhenHiddenToggle.checked;
        if (!settings.pauseWhenHidden && document.visibilityState === 'visible') loop.start();
        scheduleSave();
        renderSystemStatus();
    });
    elements.adaptivePerformanceToggle?.addEventListener('change', () => {
        settings.adaptivePerformance = elements.adaptivePerformanceToggle.checked;
        if (!settings.adaptivePerformance) setRuntimePerformance(settings.reducedMotion ? 'reduced' : 'balanced');
        scheduleSave();
    });
    elements.openDiagnosticsButton?.addEventListener('click', () => {
        if (isExtension && chrome.runtime.openOptionsPage) chrome.runtime.openOptionsPage();
        else window.open('diagnostics.html', '_blank', 'noopener');
    });
    elements.runHealthCheckButton?.addEventListener('click', () => void runReleaseHealthCheck(true));
    elements.saveNowButton?.addEventListener('click', async () => {
        saveDirty = true;
        await saveNow(true);
        showToast('Progreso guardado');
    });
    elements.connectWeatherButton.addEventListener('click', () => void connectWeatherCity());
    elements.weatherCityInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') void connectWeatherCity();
    });
    function selectPet(petId) {
        settings.selectedPetId = petId;
        syncCustomizerFromSelectedPet();
        renderPetSelect();
        syncControls();
        renderCare();
        renderPetProfile();
        renderShop();
        renderCollection();
        scheduleSave();
    }

    elements.petSelect.addEventListener('change', () => selectPet(elements.petSelect.value));
    elements.shopPetSelect.addEventListener('change', () => selectPet(elements.shopPetSelect.value));
    elements.inventoryPetSelect.addEventListener('change', () => selectPet(elements.inventoryPetSelect.value));
    elements.carePetSelect.addEventListener('change', () => selectPet(elements.carePetSelect.value));
    elements.renamePetButton.addEventListener('click', renameSelectedPet);
    elements.randomNameButton.addEventListener('click', randomizeSelectedPetName);
    elements.personalitySelect.addEventListener('change', () => {
        const pet = getSelectedPet();
        if (!pet) return;
        petProfiles.setPersonality(pet.id, elements.personalitySelect.value);
        renderPetProfile();
        scheduleSave();
        showToast(`${pet.name} ahora es ${PERSONALITY_LABELS[elements.personalitySelect.value]?.name.toLowerCase() || 'único'}`);
    });
    elements.removePetButton.addEventListener('click', removeSelectedPet);
    elements.petNameInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') renameSelectedPet();
    });
    for (const button of elements.careActionButtons) button.addEventListener('click', () => performCare(button.dataset.careAction));
    elements.claimMissionsButton.addEventListener('click', claimDailyMissions);
    for (const tab of elements.shopTabs) {
        tab.addEventListener('click', () => {
            currentShopTab = tab.dataset.shopTab;
            renderShop();
        });
    }
    for (const tab of elements.inventoryTabs) {
        tab.addEventListener('click', () => {
            currentInventoryTab = tab.dataset.inventoryTab;
            renderCollection();
        });
    }
    elements.removeHatButton.addEventListener('click', () => {
        const pet = getSelectedPet();
        if (!pet) return;
        const removingHand = currentShopTab === 'accessories';
        engine.equipCosmetic(pet.id, removingHand ? 'hand' : 'hat', undefined);
        showToast(removingHand ? 'Accesorio retirado' : 'Sombrero retirado');
        refreshProductUi();
        scheduleSave();
    });
    elements.speciesSelect.addEventListener('change', () => {
        settings.speciesId = elements.speciesSelect.value;
        settings.color = engine.species.get(settings.speciesId).colors[0];
        populateColorSelect();
        replaceSelectedPet();
    });
    elements.colorSelect.addEventListener('change', () => {
        settings.color = elements.colorSelect.value;
        replaceSelectedPet();
    });
    elements.sizeSelect.addEventListener('change', () => {
        settings.size = elements.sizeSelect.value;
        replaceSelectedPet();
    });
    elements.tabReactionsToggle.addEventListener('change', () => {
        settings.tabReactions = elements.tabReactionsToggle.checked;
        scheduleSave();
    });
    elements.cursorToggle.addEventListener('change', () => {
        settings.cursorFollow = elements.cursorToggle.checked;
        if (!settings.cursorFollow) {
            engine.clearVirtualTarget('cursor');
            elements.cursorMarker.hidden = true;
        }
        scheduleSave();
    });
    elements.socialInteractionsToggle.addEventListener('change', () => {
        settings.socialInteractions = elements.socialInteractionsToggle.checked;
        scheduleSave();
        showToast(settings.socialInteractions ? 'Interacciones sociales activadas' : 'Interacciones sociales pausadas');
    });
    elements.dayPhaseSelect.addEventListener('change', () => {
        settings.dayPhase = elements.dayPhaseSelect.value;
        applyEnvironmentVisuals();
        scheduleSave();
    });
    elements.seasonSelect.addEventListener('change', () => {
        settings.season = elements.seasonSelect.value;
        applyEnvironmentVisuals();
        scheduleSave();
    });
    elements.weatherSelect.addEventListener('change', () => {
        settings.weather = elements.weatherSelect.value;
        if (settings.weather === 'real') {
            if (settings.weatherLocation) void refreshRealWeather(false);
            else renderRealWeatherStatus({ error: 'Escribe una ciudad y pulsa Conectar.' });
        } else renderRealWeatherStatus();
        applyEnvironmentVisuals(true);
        scheduleSave();
    });
    elements.ambientIntensitySelect.addEventListener('change', () => {
        settings.ambientIntensity = elements.ambientIntensitySelect.value;
        applyEnvironmentVisuals();
        scheduleSave();
    });
    elements.reducedMotionToggle.addEventListener('change', () => {
        settings.reducedMotion = elements.reducedMotionToggle.checked;
        applyEnvironmentVisuals();
        renderMusicPlayer();
        scheduleSave();
    });
    elements.musicToggleButton?.addEventListener('click', () => {
        if (!selectedMusicTrack()) return;
        if (!elements.musicAudio.paused) {
            settings.musicEnabled = false;
            pauseMusicPlayback();
            showToast('M\u00FAsica desactivada');
        } else {
            settings.musicEnabled = true;
            void startMusicPlayback();
            showToast('M\u00FAsica activada');
        }
        scheduleSave();
    });
    elements.musicVolumeRange?.addEventListener('input', () => {
        settings.musicVolume = Math.max(0, Math.min(1, Number(elements.musicVolumeRange.value) / 100));
        elements.musicAudio.volume = settings.musicVolume;
        renderMusicPlayer();
        scheduleSave();
    });
    elements.importPrivateMusicButton?.addEventListener('click', () => elements.privateMusicInput?.click());
    elements.privateMusicInput?.addEventListener('change', async () => {
        const files = [...(elements.privateMusicInput.files || [])];
        if (!files.length) return;
        elements.importPrivateMusicButton.disabled = true;
        renderPrivateMusicVault('Guardando canciones en este dispositivo…');
        try {
            await importPrivateMusic(files);
        } catch (error) {
            renderPrivateMusicVault(error?.name === 'QuotaExceededError'
                ? 'No hay espacio suficiente en el dispositivo para guardar estas canciones.'
                : 'No se pudieron guardar las canciones seleccionadas.', 'error');
            recordDiagnostic('private-music-import-error', serializeError(error));
        } finally {
            elements.privateMusicInput.value = '';
            elements.importPrivateMusicButton.disabled = false;
        }
    });
    elements.clearPrivateMusicButton?.addEventListener('click', async () => {
        if (!confirm('¿Vaciar la música privada guardada en este dispositivo?')) return;
        try {
            await clearPrivateMusicVault();
            showToast('Bóveda musical vaciada');
        } catch (error) {
            renderPrivateMusicVault('No se pudo vaciar la bóveda musical.', 'error');
            recordDiagnostic('private-music-clear-error', serializeError(error));
        }
    });
    elements.musicLibrary?.addEventListener('click', (event) => {
        const button = event.target instanceof Element ? event.target.closest('[data-music-key]') : null;
        if (!(button instanceof HTMLButtonElement) || button.disabled) return;
        const key = button.dataset.musicKey;
        if (!key) return;
        if (button.dataset.musicKind === 'ambient') {
            syncMusicToScene({ autoplay: settings.musicEnabled });
            showToast(`Pista de ${SCENE_LABELS[settings.activeScene]?.name || 'fondo'} activada`);
        } else if (SONG_DISC_KEYS.has(key) && (key === PERSONAL_MUSIC_KEY ? privateMusicRecords.has(key) : profile.owns(`music-${key}`))) {
            unavailableMusicTracks.delete(key);
            settings.musicMode = 'song';
            settings.selectedDisc = key;
            applyMusicSelection({ autoplay: settings.musicEnabled });
            showToast(`${MUSIC_LABELS[key]?.name || 'Disco'} seleccionado`);
        }
        renderCollection();
        scheduleSave();
    });
    elements.musicAudio?.addEventListener('play', () => renderMusicPlayer());
    elements.musicAudio?.addEventListener('pause', () => renderMusicPlayer());
    elements.musicAudio?.addEventListener('error', () => {
        const trackKey = elements.musicAudio.dataset.track;
        if (SONG_DISC_KEYS.has(trackKey)) unavailableMusicTracks.add(trackKey);
        renderMusicPlayer(SONG_DISC_KEYS.has(trackKey) ? 'Pista local pendiente' : 'No se encontr\u00F3 la pista local');
    });
    document.addEventListener('pointerdown', (event) => {
        if (event.target instanceof Element && event.target.closest('#musicToggleButton')) return;
        if (settings.musicEnabled && elements.musicAudio?.paused && selectedMusicTrack()) {
            void startMusicPlayback({ quiet: true });
        }
    }, { once: true, capture: true });
    elements.addPetButton.addEventListener('click', () => {
        if (engine.pets.length >= 4) {
            showToast('El prototipo admite hasta 4 mascotas');
            return;
        }
        const pet = spawnConfiguredPet();
        settings.selectedPetId = pet.id;
        refreshProductUi();
        scheduleSave();
    });
    elements.resetButton.addEventListener('click', () => {
        settings = { ...defaultSettings, richTabs: settings.richTabs };
        profile = new GX.PlayerProfile();
        profile.grantItem('toy-tennis');
        profile.grantItem('scene-park');
        profile.grantItem('effect-none');
        careSystem = new GX.PetCareSystem();
        petProfiles = new GX.PetProfileSystem();
        socialSystem = new GX.PetSocialSystem();
        missionTracker = new GX.DailyMissionTracker(DAILY_MISSIONS, localDateKey());
        engine.clear();
        const pet = spawnConfiguredPet();
        settings.selectedPetId = pet.id;
        syncControls();
        refreshProductUi();
        applyMusicSelection({ autoplay: settings.musicEnabled });
        scheduleSave(0);
        openOnboarding(true);
        showToast('GX Pets reiniciado');
    });

    elements.reopenOnboardingButton.addEventListener('click', () => {
        closePanel();
        openOnboarding(false);
    });
    elements.onboardingCloseButton.addEventListener('click', () => closeOnboarding(false));
    elements.onboardingStartButton.addEventListener('click', applyOnboardingSelection);
    elements.onboardingRandomNameButton.addEventListener('click', () => {
        elements.onboardingNameInput.value = randomNameForSpecies(elements.onboardingSpeciesSelect.value, elements.onboardingNameInput.value);
        updateOnboardingPreview();
    });
    elements.onboardingSpeciesSelect.addEventListener('change', () => {
        populateOnboardingColors();
        elements.onboardingNameInput.value = randomNameForSpecies(elements.onboardingSpeciesSelect.value, elements.onboardingNameInput.value);
        updateOnboardingPreview();
    });
    elements.onboardingColorSelect.addEventListener('change', updateOnboardingPreview);
    elements.onboardingSizeSelect.addEventListener('change', updateOnboardingPreview);
    elements.onboardingNameInput.addEventListener('input', updateOnboardingPreview);
    elements.onboardingNameInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') applyOnboardingSelection();
    });
    document.addEventListener('keydown', (event) => {
        const onboardingOpen = elements.onboarding.classList.contains('is-open');
        const settingsOpen = elements.settingsPanel.classList.contains('is-open');
        if (event.key === 'Escape' && onboardingOpen) {
            closeOnboarding(false);
            return;
        }
        if (event.key === 'Escape' && settingsOpen) {
            closePanel();
            return;
        }
        if (onboardingOpen) trapFocus(event, elements.onboarding);
        else if (settingsOpen) trapFocus(event, elements.settingsPanel);
    });

    for (const group of [elements.panelTabs, elements.shopTabs]) {
        for (const tab of group) {
            tab.addEventListener('keydown', (event) => {
                if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
                event.preventDefault();
                const current = group.indexOf(tab);
                const next = event.key === 'Home' ? 0
                    : event.key === 'End' ? group.length - 1
                        : (current + (event.key === 'ArrowRight' ? 1 : -1) + group.length) % group.length;
                const nextTab = group[next];
                if (group === elements.panelTabs) setPanelTab(nextTab.dataset.panelTab, true);
                else nextTab.click();
            });
        }
    }

    elements.scene.addEventListener('pointermove', handleCursorMove, { passive: true });
    elements.scene.addEventListener('pointerleave', () => {
        elements.cursorMarker.hidden = true;
        engine.clearVirtualTarget('cursor');
    });
    elements.scene.addEventListener('click', (event) => {
        const petElement = event.target instanceof Element ? event.target.closest('.gx-pet') : null;
        let selected = petElement?.dataset.petId
            ? engine.pets.find((pet) => pet.id === petElement.dataset.petId)
            : undefined;
        if (!selected) {
            const rect = elements.scene.getBoundingClientRect();
            const x = event.clientX - rect.left;
            selected = [...engine.pets].sort((a, b) =>
                Math.abs((a.x + a.width / 2) - x) - Math.abs((b.x + b.width / 2) - x),
            )[0];
        }
        if (selected?.swipe(world, engine.events)) {
            advanceAchievement('first-hello', 1);
            petProfiles.record(selected.id, 'hello');
            advanceDailyMission('hello', 1);
            emitParticles(selected, '👋', 4);
            renderPetProfile();
        }
        scheduleSave();
    });
    addEventListener('resize', resizeWorld);
    addEventListener('pagehide', () => {
        void saveNow(true);
        void sendRuntimeMessage({ type: 'GX_PANEL_SESSION_END', sessionId, endedAt: Date.now(), session: sessionSnapshot() });
    });
    addEventListener('beforeunload', () => {
        loop.stop();
        clearInterval(careRefreshTimer);
        clearInterval(socialTimer);
        void saveNow(true);
    });

    addEventListener('error', (event) => {
        lastEngineError = serializeError(event.error || new Error(event.message));
        recordDiagnostic('window-error', lastEngineError);
        updateEngineStatus('error detectado');
    });
    addEventListener('unhandledrejection', (event) => {
        lastEngineError = serializeError(event.reason);
        recordDiagnostic('promise-error', lastEngineError);
        updateEngineStatus('error detectado');
    });
    addEventListener('visibilitychange', () => {
        recordDiagnostic('visibility', { state: document.visibilityState });
        if (document.visibilityState === 'hidden' && settings.pauseWhenHidden) {
            loop.stop();
            pausedByVisibility = true;
            sessionPauseCount += 1;
            void sendRuntimeMessage({ type: 'GX_PANEL_SESSION_EVENT', sessionId, event: 'paused', session: sessionSnapshot() });
            renderSystemStatus();
            void saveNow();
            return;
        }
        if (document.visibilityState === 'visible') {
            pausedByVisibility = false;
            sessionResumeCount += 1;
            void sendRuntimeMessage({ type: 'GX_PANEL_SESSION_EVENT', sessionId, event: 'resumed', session: sessionSnapshot() });
            lastFrameAt = performance.now();
            loop.start();
            renderSystemStatus();
        }
    });

    if (isExtension) {
        chrome.runtime.onMessage.addListener((message) => {
            if (message?.type === 'GX_TAB_ACTIVITY') reactToTab(message.activity);
        });
    }

    registerWebApp();
    initialize().catch((error) => {
        lastEngineError = serializeError(error);
        recordDiagnostic('initialize-error', lastEngineError);
        console.error(error);
        showToast('No se pudo iniciar GX Pets');
    });
})();
