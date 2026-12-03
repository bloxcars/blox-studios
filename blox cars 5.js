"use strict";

// Blox Cars — original script 1, configuration and initialization.

// Load in the order specified in index.html.

// ============================================================

// 29. GRAPHICS SETTINGS

// ============================================================

const GRAPHICS_SETTINGS = {

    shadows:true,

    snowfall:true,

    particles:true,

    damageNumbers:true,

    cameraSmoothing:true,

    winterDecorations:true,

    candyDecorations:true,

    maxPixelRatio:2

};

// ============================================================

// END OF PART 9 OF 10

//

// NEXT: FINAL PART!

// CONNECT ALL SYSTEMS,

// FIX REMAINING INTEGRATION ISSUES,

// REGISTER BUTTONS,

// INITIALIZE THE COMPLETE GAME,

// CLOSE SCRIPT/BODY/HTML.

//

// KEEP SCRIPT OPEN UNTIL PART 10.

// ============================================================

        // ============================================================

// BLOX CARS VERSION 2.9

// PART 10 OF 10 — FINAL PART

// INTEGRATION, COMPATIBILITY AND GAME STARTUP

// ============================================================

// ============================================================

// 1. FIX WINTER FUSE MACHINE LOCATION

// ============================================================

// Middle Island is located at x=550, z=1100.

// The Winter Fuse Machine must use those same coordinates.

const winterMiddleIsland = findIsland("middle");

if (winterMiddleIsland) {

    WINTER_MACHINE_POSITION.x =

        winterMiddleIsland.x;

    WINTER_MACHINE_POSITION.y =

        WORLD_GROUND_LEVEL;

    WINTER_MACHINE_POSITION.z =

        winterMiddleIsland.z;

}

// ============================================================

// 2. PRESERVE LEGACY BLOODROT COINS

// ============================================================

// Bloodrot Mutation no longer spawns coins.

// Previously collected Bloodrot Coins remain in player saves.

//

// Rebirth resets gameplay progression, but the retired

// currency is preserved so players do not permanently

// lose a collectible that can no longer be obtained.

const originalPerformRebirthV27 = performRebirth;

performRebirth = function() {

    if (!player) return false;

    const savedBloodrotCoins =

        nonNegative(player.bloodrotCoins);

    const savedTotalBloodrot =

        nonNegative(

            player.achievements?.totalBloodrot

        );

    const completed =

        originalPerformRebirthV27();

    if (!completed || !player) {

        return false;

    }

    player.bloodrotCoins =

        savedBloodrotCoins;

    ensureAchievements(player);

    player.achievements.totalBloodrot =

        Math.max(

            savedTotalBloodrot,

            savedBloodrotCoins

        );

    saveGame();

    updateHUD();

    return true;

};

// ============================================================

// 3. FIX QUEST MASTER INTERACTION

// ============================================================

// Quest menus can be viewed anywhere.

// Accepting a quest requires standing near the correct

// island's Quest Master.

const originalStartQuestV27 = startQuest;

startQuest = function(questId) {

    if (!player) {

        return false;

    }

    const quest = findQuest(

        questId

    );

    if (!quest) {

        toast("Quest not found.");

        return false;

    }

    if (player.level < quest.level) {

        toast(

            "⭐ Level " +

            quest.level +

            " required!"

        );

        return false;

    }

    const master = nearestQuestMaster();

    if (!master) {

        toast(

            "📜 Stand near a Quest Master and press E!"

        );

        return false;

    }

    if (master.island !== quest.island) {

        toast(

            "📜 Visit the Quest Master on " +

            (findIsland(quest.island)?.name || "that island") +

            "!"

        );

        return false;

    }

    const started = originalStartQuestV27(

        questId

    );

    if (started) {

        questSelectionIsland =

            quest.island;

        updateQuestDisplay();

    }

    return started;

};

// ============================================================

// 4. CORRECT QUEST MENU ISLAND SELECTION

// ============================================================

const originalOpenQuestSelectionV27 =

    openQuestSelection;

openQuestSelection = function(islandId) {

    questSelectionIsland = islandId;

    originalOpenQuestSelectionV27(

        islandId

    );

};

// ============================================================

// 5. CONNECT VISUALS TO GAME LOOP

// ============================================================

// Part 4 runs movePlayer(dt) every frame.

// Attach the additional visual systems here.

const originalMovePlayerV27 = movePlayer;

movePlayer = function(dt) {

    originalMovePlayerV27(dt);

    if (!gameplayActive()) {

        return;

    }

    updateVisualSystems(dt);

};

// ============================================================

// 6. CONNECT ATTACK VISUAL EFFECTS

// ============================================================

const originalAttackV27 = attack;

attack = function() {

    if (!gameplayActive()) {

        return;

    }

    const previousAttackTime = lastAttack;

    originalAttackV27();

    // Create an extra flash only when an attack happened.

    if (

        lastAttack !== previousAttackTime

    ) {

        createWeaponFlash();

    }

};

// ============================================================

// 7. CONNECT SIGN-IN TO SAVE REPAIRS

// ============================================================

const originalStartGameV27 = startGame;

startGame = function() {

    if (!player) {

        throw new Error(

            "A player must sign in before starting."

        );

    }

    normalizePlayer();

    repairPlayerVersion27();

    finishReadyFusions();

    originalStartGameV27();

    if (!worldReady) {

        console.warn(

            "Blox Cars world has not finished initializing."

        );

        return;

    }

    initializeNPCWorld();

    initializeVisualSystems();

    createWinterFusionMachine();

    optimizeGraphicsForDevice();

    updateHUD();

    updateHotbar();

    updateQuestDisplay();

    updateMiniMap();

};

// ============================================================

// 8. ENSURE PLAYER CAN REJOIN SAFELY

// ============================================================

const originalLogoutV27 = logout;

logout = function() {

    if (player) {

        repairPlayerVersion27();

        saveGame();

    }

    keys = {};

    mouseDown = false;

    mouseDragged = false;

    playerFlying = false;

    flying = false;

    dashRemaining = 0;

    originalLogoutV27();

};

// ============================================================

// 10. CORRECT SAVE POSITION HANDLING

// ============================================================

// Save the real player position whenever a player saves.

const originalSaveGameV27 = saveGame;

saveGame = function() {

    if (!player || !currentUsername) {

        return false;

    }

    if (

        playerRig &&

        gameplayActive()

    ) {

        player.x =

            playerRig.root.position.x;

        player.y =

            playerRig.root.position.y;

        player.z =

            playerRig.root.position.z;

    }

    return originalSaveGameV27();

};

// ============================================================

// 21. CONNECT ADDITIONAL KEYBOARD SHORTCUTS

// ============================================================

window.addEventListener(

    "keydown",

    event => {

        const target = event.target;

        if (

            target &&

            (

                target.tagName === "INPUT" ||

                target.tagName === "TEXTAREA" ||

                target.tagName === "SELECT" ||

                target.isContentEditable

            )

        ) {

            return;

        }

        if (!gameplayActive()) {

            return;

        }

        if (event.repeat) {

            return;

        }

        const key = event.key.toLowerCase();

        if (key === "m") {

            openMenu("travel");

        }

        if (key === "i") {

            openMenu("items");

        }

        if (key === "p") {

            openMenu("stats");

        }

    }

);

// ============================================================

// 28. START THE GAME APPLICATION

// ============================================================

try {

    bootBloxCars27();

} catch (error) {

    handleBloxCarsError(error);

}

// ============================================================

// 29. SAVE BEFORE LEAVING

// ============================================================

window.addEventListener(

    "pagehide",

    () => {

        if (player) {

            saveGame();

        }

    }

);

// ============================================================

// 30. SAVE WHEN TAB BECOMES HIDDEN

// ============================================================

document.addEventListener(

    "visibilitychange",

    () => {

        if (

            document.hidden &&

            player

        ) {

            saveGame();

        }

    }

);

// ============================================================

// 31. DEBUG INFORMATION

// ============================================================

window.BloxCarsDebug = {

    version:GAME_VERSION,

    getPlayer() {

        return player

            ? cloneData(player)

            : null;

    },

    getIslandCount() {

        return ISLANDS.length;

    },

    getNPCCount() {

        return mobs.length;

    },

    getBossCount() {

        return bosses.length;

    },

    getCarCount() {

        return CARS.length;

    },

    getWeaponCount() {

        return WEAPONS.length;

    },

    validate() {

        return runVersion27Validation();

    },

    validateWorld() {

        return runWorldValidation();

    }

};

// RUN THE FIX

repairAuthenticationButtons();

// ============================================================

// BLOX CARS VERSION 2.9

// END OF PART 10 OF 10

//

// BLOX STUDIOS

// ============================================================

// ============================================================

// BLOX CARS VERSION 2.8

// WINTER DAY 3

// PART 1 OF 10

//

// SNOWFLAKE EVENT FOUNDATION

//

// ADDITIVE UPDATE:

// PRESERVE ALL VERSION 2.7 FEATURES

// ============================================================

// ============================================================

// 1. WINTER DAY 3 CONFIGURATION

// ============================================================

const WINTER_DAY3_VERSION = "2.8";

const WINTER_DAY3_EVENT_INTERVAL =

    60 * 60 * 1000;

const WINTER_DAY3_EVENT_DURATION =

    5 * 60 * 1000;

const WINTER_DAY3_SPAWN_INTERVAL = 2500;

const WINTER_DAY3_MAX_SNOWFLAKES = 150;

const WINTER_DAY3_COLLECT_DISTANCE = 9;

const WINTER_DAY3_FALL_SPEED = 18;

const WINTER_DAY3_SPAWN_HEIGHT = 55;

const WINTER_DAY3_GROUND_HEIGHT = 5;

const WINTER_DAY3_SNOWFLAKE_LIFETIME =

    90 * 1000;

const WINTER_DAY3_MIN_REWARD = 2;

const WINTER_DAY3_MAX_REWARD = 8;

// Existing Snowflake Gacha remains.

// Winter Day 3 will also have its own reward wheel.

const WINTER_DAY3_GACHA_COST = 100;

// ============================================================

// 2. WINTER DAY 3 COLORS

// ============================================================

const WINTER_DAY3_COLORS = [

    0xffffff,

    0xc9f7ff,

    0x84e8ff,

    0x64caff,

    0xb5e3ff,

    0xd5c5ff

];

// ============================================================

// 3. WINTER DAY 3 STATE

// ============================================================

let winterDay3Active = false;

let winterDay3LastSpawn = 0;

let winterDay3LastHour = "";

let winterDay3AnnouncedHour = "";

let winterDay3World = null;

let winterDay3Snowflakes = [];

let winterDay3Decorations = [];

let winterDay3LastReward = null;

let winterDay3TotalSpawned = 0;

let winterDay3TotalCollected = 0;

let winterDay3WorldInitialized = false;

// ============================================================

// 18. PART 1 INITIALIZATION

// ============================================================

winterDay3ValidateConfig();

console.log(

    "❄️ Blox Cars Version 2.8 — Winter Day 3 foundation loaded."

);

// ============================================================

// END OF PART 2 OF 10

//

// NEXT:

// AUTOMATIC HOURLY EVENT START AND END

// SNOWFLAKE SPAWN WAVES

// EVENT COUNTDOWN

// EVENT NOTIFICATIONS

// CONNECTING THE EVENT TO THE GAME LOOP

//

// KEEP THE ORIGINAL SCRIPT OPEN.

// ============================================================

               // ============================================================

// BLOX CARS VERSION 2.8

// WINTER DAY 3

// PART 3 OF 10

// AUTOMATIC HOURLY EVENT SYSTEM

// ============================================================

// ============================================================

// 1. EVENT MANAGER STATE

// ============================================================

let winterDay3ManagerStarted = false;

let winterDay3ManagerScene = null;

let winterDay3PreviousActive = false;

let winterDay3PreviousHour = "";

let winterDay3LastUpdate = 0;

let winterDay3LastBannerUpdate = 0;

let winterDay3EventBanner = null;

let winterDay3EventStartTime = 0;

let winterDay3EventEndTime = 0;

// ============================================================

// 12. INTEGRATE WITH THE GAME LOOP

// ============================================================

// The existing game calls movePlayer(dt) every frame.

// Wrap it once to update Winter Day 3 alongside movement.

if (

    typeof movePlayer === "function" &&

    !window.__bloxWinterDay3MovementConnected

) {

    window.__bloxWinterDay3MovementConnected =

        true;

    const previousMovePlayer28 =

        movePlayer;

    movePlayer = function(dt) {

        previousMovePlayer28(dt);

        if (gameplayActive()) {

            winterDay3Update(dt);

        }

    };

}

// ============================================================

// 13. INTEGRATE WITH GAME START

// ============================================================

// Start the event manager after the existing login

// and world initialization complete.

if (

    typeof startGame === "function" &&

    !window.__bloxWinterDay3StartConnected

) {

    window.__bloxWinterDay3StartConnected =

        true;

    const previousStartGame28 =

        startGame;

    startGame = function() {

        previousStartGame28();

        if (player && worldReady) {

            winterDay3EnsurePlayerData();

            winterDay3InitializeManager();

            winterDay3UpdateBanner();

        }

    };

}

// ============================================================

// 14. INTEGRATE WITH LOGOUT

// ============================================================

// Hide event UI on logout.

// Existing player currency and progress are preserved.

if (

    typeof logout === "function" &&

    !window.__bloxWinterDay3LogoutConnected

) {

    window.__bloxWinterDay3LogoutConnected =

        true;

    const previousLogout28 =

        logout;

    logout = function() {

        winterDay3ClearSnowflakes();

        winterDay3Active = false;

        winterDay3PreviousActive = false;

        if (winterDay3EventBanner) {

            winterDay3EventBanner.style.display =

                "none";

        }

        previousLogout28();

    };

}

// ============================================================

// END OF PART 3 OF 10

//

// NEXT:

// WINTER DAY 3 GACHA

// RANDOM REWARDS

// XP, MONEY, BOOSTS

// CARS, SWORDS, GUNS AND FIGHTING STYLES

//

// KEEP EXISTING GAME FEATURES.

// ============================================================

           // ============================================================

// BLOX CARS VERSION 2.8

// WINTER DAY 3

// PART 4 OF 10

// SPECIAL WINTER GACHA AND RANDOM REWARDS

// ============================================================

// ============================================================

// 1. WINTER DAY 3 GACHA CONFIGURATION

// ============================================================

const WINTER_DAY3_GACHA_REWARDS = [

    {

        id:"winter28XP5000",

        name:"5,000 XP",

        type:"xp",

        amount:5000,

        weight:25,

        rarity:"Common"

    },

    {

        id:"winter28XP15000",

        name:"15,000 XP",

        type:"xp",

        amount:15000,

        weight:18,

        rarity:"Uncommon"

    },

    {

        id:"winter28XP50000",

        name:"50,000 XP",

        type:"xp",

        amount:50000,

        weight:8,

        rarity:"Rare"

    },

    {

        id:"winter28Money5000",

        name:"$5,000",

        type:"money",

        amount:5000,

        weight:17,

        rarity:"Common"

    },

    {

        id:"winter28Money25000",

        name:"$25,000",

        type:"money",

        amount:25000,

        weight:10,

        rarity:"Rare"

    },

    {

        id:"winter28Money75000",

        name:"$75,000",

        type:"money",

        amount:75000,

        weight:3,

        rarity:"Legendary"

    },

    {

        id:"winter28Speed",

        name:"30-Minute Speed Boost",

        type:"speedBoost",

        duration:30 * 60 * 1000,

        weight:6,

        rarity:"Rare"

    },

    {

        id:"winter28Damage",

        name:"30-Minute Damage Boost",

        type:"damageBoost",

        duration:30 * 60 * 1000,

        weight:5,

        rarity:"Rare"

    },

    {

        id:"winter28Car",

        name:"Random Car",

        type:"car",

        weight:3,

        rarity:"Epic"

    },

    {

        id:"winter28Sword",

        name:"Random Sword",

        type:"sword",

        weight:2,

        rarity:"Epic"

    },

    {

        id:"winter28Gun",

        name:"Random Gun",

        type:"gun",

        weight:2,

        rarity:"Epic"

    },

    {

        id:"winter28Style",

        name:"Random Fighting Style",

        type:"fighting",

        weight:1,

        rarity:"Legendary"

    }

];

// ============================================================

// END OF PART 4 OF 10

//

// NEXT:

// WINTER DAY 3 GACHA BUTTON CONNECTION

// EVENT MENU

// WINTER EFFECTS AND DECORATIONS

//

// KEEP ALL EXISTING VERSION 2.7 CODE.

// ============================================================

           // ============================================================

// BLOX CARS VERSION 2.8

// WINTER DAY 3

// PART 5 OF 10

// MENU INTEGRATION, GACHA BUTTONS AND DECORATIONS

// ============================================================

// ============================================================

// 1. WINTER DAY 3 MENU SETTINGS

// ============================================================

const WINTER_DAY3_MENU_ID = "winterDay3";

const WINTER_DAY3_GACHA_MENU_ID = "winterDay3Gacha";

let winterDay3MenuConnected = false;

let winterDay3ToolbarButton = null;

let winterDay3DecorationWorld = null;

let winterDay3DecorationGroups = [];

let winterDay3DecorationTime = 0;

// ============================================================

// 3. CONNECT THE NEW MENUS

// ============================================================

// Preserve all original menu functionality.

if (

    typeof refreshMenu === "function" &&

    !window.__winterDay3RefreshConnected

) {

    window.__winterDay3RefreshConnected = true;

    const previousRefreshMenu28 = refreshMenu;

    refreshMenu = function() {

        if (

            activeMenuName ===

            WINTER_DAY3_MENU_ID

        ) {

            renderWinterDay3Menu();

            return;

        }

        if (

            activeMenuName ===

            WINTER_DAY3_GACHA_MENU_ID

        ) {

            renderWinterDay3GachaMenu();

            return;

        }

        previousRefreshMenu28();

    };

}

// ============================================================

// 4. CONNECT GACHA BUTTON ACTIONS

// ============================================================

if (

    typeof runMenuAction === "function" &&

    !window.__winterDay3ActionsConnected

) {

    window.__winterDay3ActionsConnected = true;

    const previousRunMenuAction28 = runMenuAction;

    runMenuAction = function(action) {

        if (action === "winterDay3Spin") {

            winterDay3SpinGacha();

            return;

        }

        previousRunMenuAction28(action);

    };

}

// ============================================================

// 6. CONNECT THE TOOLBAR AFTER LOGIN

// ============================================================

if (

    typeof startGame === "function" &&

    !window.__winterDay3ToolbarConnected

) {

    window.__winterDay3ToolbarConnected = true;

    const previousStartGame28Toolbar =

        startGame;

    startGame = function() {

        previousStartGame28Toolbar();

        winterDay3CreateToolbarButton();

    };

}

// ============================================================

// 15. CONNECT DECORATIONS TO EVENT UPDATE

// ============================================================

if (

    typeof winterDay3Update === "function" &&

    !window.__winterDay3DecorationsConnected

) {

    window.__winterDay3DecorationsConnected =

        true;

    const previousWinterDay3Update28 =

        winterDay3Update;

    winterDay3Update = function(dt) {

        previousWinterDay3Update28(dt);

        winterDay3UpdateDecorations(dt);

    };

}

// ============================================================

// 16. ENSURE INITIAL DECORATIONS

// ============================================================

if (

    typeof startGame === "function" &&

    !window.__winterDay3DecorationStartConnected

) {

    window.__winterDay3DecorationStartConnected =

        true;

    const previousWinterDay3StartDecorations =

        startGame;

    startGame = function() {

        previousWinterDay3StartDecorations();

        if (worldReady) {

            winterDay3CreateDecorations();

        }

    };

}

// ============================================================

// END OF PART 5 OF 10

//

// NEXT:

// EXTRA WINTER WORLD EFFECTS// ============================================================

// BLOX CARS VERSION 2.8

// WINTER DAY 3

// PART 6 OF 10

// GRAPHICS, PARTICLES AND WINTER EFFECTS

// ============================================================

// ============================================================

// 1. WINTER GRAPHICS SETTINGS

// ============================================================

const WINTER_DAY3_GRAPHICS = {

    sparkles:true,

    glowingSnowflakes:true,

    crystalAnimation:true,

    collectionEffects:true,

    winterAtmosphere:true,

    maxSparklesPerIsland:35,

    maxCollectionParticles:18,

    maxActiveVisualDistance:500

};

let winterDay3GraphicsInitialized = false;

let winterDay3GraphicsScene = null;

let winterDay3SparkleGroups = [];

let winterDay3AnimatedCrystals = [];

let winterDay3VisualTime = 0;

let winterDay3LastGraphicsUpdate = 0;

// ============================================================

// 10. CONNECT COLLECTION EFFECT

// ============================================================

if (

    typeof winterDay3CollectionEffect === "function" &&

    !window.__winterDay3EffectsConnected

) {

    window.__winterDay3EffectsConnected =

        true;

    const previousWinterDay3CollectionEffect =

        winterDay3CollectionEffect;

    winterDay3CollectionEffect = function(

        position,

        amount

    ) {

        previousWinterDay3CollectionEffect(

            position,

            amount

        );

        winterDay3SpecialCollectionEffect(

            position,

            amount

        );

    };

}

// ============================================================

// 15. CONNECT GRAPHICS TO EVENT LOOP

// ============================================================

if (

    typeof winterDay3Update === "function" &&

    !window.__winterDay3GraphicsConnected

) {

    window.__winterDay3GraphicsConnected =

        true;

    const previousWinterDay3UpdateGraphics =

        winterDay3Update;

    winterDay3Update = function(dt) {

        previousWinterDay3UpdateGraphics(dt);

        winterDay3UpdateGraphics(dt);

    };

}

// ============================================================

// END OF PART 6 OF 10

//

// NEXT:

// WINTER DAY 3 HUD

// COLLECTION COUNTERS

// SPECIAL REWARDS DISPLAY

// EVENT PROGRESS AND PLAYER STATISTICS

//

// ALL EXISTING FEATURES REMAIN.

// ============================================================

           // ============================================================

// BLOX CARS VERSION 2.8

// WINTER DAY 3

// PART 7 OF 10

// EVENT HUD, PROGRESS TRACKER AND STATISTICS

// ============================================================

// ============================================================

// 1. HUD CONFIGURATION

// ============================================================

const WINTER_DAY3_HUD_CONFIG = {

    enabled:true,

    showCountdown:true,

    showCollected:true,

    showGachaSpins:true,

    showEventStatus:true,

    updateInterval:500

};

let winterDay3HUD = null;

let winterDay3HUDLastUpdate = 0;

let winterDay3HUDInitialized = false;

let winterDay3HUDCurrentHour = "";

let winterDay3HUDSessionCollected = 0;

// ============================================================

// 5. CONNECT COLLECTION TRACKING

// ============================================================

if (

    typeof winterDay3GiveSnowflakes === "function" &&

    !window.__winterDay3TrackingConnected

) {

    window.__winterDay3TrackingConnected =

        true;

    const previousWinterDay3GiveSnowflakes =

        winterDay3GiveSnowflakes;

    winterDay3GiveSnowflakes = function(amount) {

        const awarded =

            previousWinterDay3GiveSnowflakes(amount);

        if (awarded > 0) {

            winterDay3TrackCollection(

                awarded

            );

        }

        return awarded;

    };

}

// ============================================================

// 13. CONNECT STATISTICS MENU

// ============================================================

if (

    typeof refreshMenu === "function" &&

    !window.__winterDay3StatsMenuConnected

) {

    window.__winterDay3StatsMenuConnected =

        true;

    const previousWinterDay3RefreshStats =

        refreshMenu;

    refreshMenu = function() {

        if (

            activeMenuName ===

            "winterDay3Stats"

        ) {

            renderWinterDay3StatsMenu();

            return;

        }

        previousWinterDay3RefreshStats();

    };

}

// ============================================================

// 14. CONNECT HUD TO EVENT LOOP

// ============================================================

if (

    typeof winterDay3Update === "function" &&

    !window.__winterDay3HUDConnected

) {

    window.__winterDay3HUDConnected =

        true;

    const previousWinterDay3UpdateHUDLoop =

        winterDay3Update;

    winterDay3Update = function(dt) {

        previousWinterDay3UpdateHUDLoop(dt);

        winterDay3TimedHUDUpdate();

    };

}

// ============================================================

// 15. HIDE HUD ON LOGOUT

// ============================================================

if (

    typeof logout === "function" &&

    !window.__winterDay3HUDLogoutConnected

) {

    window.__winterDay3HUDLogoutConnected =

        true;

    const previousWinterDay3LogoutHUD =

        logout;

    logout = function() {

        if (winterDay3HUD) {

            winterDay3HUD.style.display =

                "none";

        }

        previousWinterDay3LogoutHUD();

    };

}

// ============================================================

// END OF PART 7 OF 10

//

// NEXT:

// EVENT REWARDS

// EXTRA COLLECTION BONUSES

// WINTER PROGRESS CHALLENGES

// PERFORMANCE AND COMPATIBILITY

//

// NOTHING FROM VERSION 2.7 REMOVED.

// ============================================================

           // ============================================================

// BLOX CARS VERSION 2.8

// WINTER DAY 3

// PART 8 OF 10

//

// SNOWFLAKE CHALLENGES

// COLLECTION MILESTONES

// BONUS XP AND MONEY

// WINTER ACHIEVEMENTS

// CHALLENGE MENU

//

// ADDITIVE UPDATE — KEEP ALL PREVIOUS CODE

// ============================================================

// ============================================================

// 1. WINTER CHALLENGE CONFIGURATION

// ============================================================

const WINTER_DAY3_CHALLENGES = [

    {

        id: "snowCollector50",

        name: "❄️ Snowflake Beginner",

        description: "Collect 50 snowflakes during Winter Day 3.",

        type: "snowflakes",

        target: 50,

        xp: 2500,

        money: 1000

    },

    {

        id: "snowCollector150",

        name: "🌨️ Snowflake Explorer",

        description: "Collect 150 snowflakes during Winter Day 3.",

        type: "snowflakes",

        target: 150,

        xp: 7500,

        money: 3000

    },

    {

        id: "snowCollector300",

        name: "🧊 Frozen Adventurer",

        description: "Collect 300 snowflakes during Winter Day 3.",

        type: "snowflakes",

        target: 300,

        xp: 15000,

        money: 6500

    },

    {

        id: "snowCollector500",

        name: "👑 Snowflake Champion",

        description: "Collect 500 snowflakes during Winter Day 3.",

        type: "snowflakes",

        target: 500,

        xp: 30000,

        money: 12000

    },

    {

        id: "snowCollector1000",

        name: "💎 Winter Legend",

        description: "Collect 1000 snowflakes during Winter Day 3.",

        type: "snowflakes",

        target: 1000,

        xp: 60000,

        money: 25000

    },

    {

        id: "winterSpin1",

        name: "🎰 Lucky Beginner",

        description: "Spin the Winter Day 3 Gacha once.",

        type: "spins",

        target: 1,

        xp: 3000,

        money: 1000

    },

    {

        id: "winterSpin5",

        name: "🎁 Winter Gambler",

        description: "Spin the Winter Day 3 Gacha 5 times.",

        type: "spins",

        target: 5,

        xp: 10000,

        money: 4000

    },

    {

        id: "winterSpin10",

        name: "🏆 Winter Prize Master",

        description: "Spin the Winter Day 3 Gacha 10 times.",

        type: "spins",

        target: 10,

        xp: 25000,

        money: 10000

    },

    {

        id: "winterEvents3",

        name: "⏰ Winter Explorer",

        description: "Join 3 different hourly snowflake events.",

        type: "events",

        target: 3,

        xp: 10000,

        money: 5000

    },

    {

        id: "winterEvents5",

        name: "🌟 Winter Event Champion",

        description: "Join 5 different hourly snowflake events.",

        type: "events",

        target: 5,

        xp: 20000,

        money: 10000

    }

];

// ============================================================

// 14. ADD CHALLENGES TO MENU SYSTEM

// ============================================================

(function connectWinterDay3ChallengeMenu() {

    if (window.__winterDay3ChallengeMenuConnected) {

        return;

    }

    window.__winterDay3ChallengeMenuConnected = true;

    const previousRefresh = refreshMenu;

    refreshMenu = function (...args) {

        if (activeMenuName === "winterDay3Challenges") {

            renderWinterDay3ChallengesMenu();

            return;

        }

        return previousRefresh.apply(this, args);

    };

})();

// ============================================================

// 15. CONNECT CHALLENGE CLAIM BUTTONS

// ============================================================

(function connectWinterDay3ChallengeActions() {

    if (window.__winterDay3ChallengeActionsConnected) {

        return;

    }

    window.__winterDay3ChallengeActionsConnected = true;

    const previousAction = runMenuAction;

    runMenuAction = function (action, ...args) {

        if (

            typeof action === "string" &&

            action.startsWith("winterDay3Claim:")

        ) {

            const challengeId = action.substring(

                "winterDay3Claim:".length

            );

            winterDay3ClaimChallenge(challengeId);

            return;

        }

        return previousAction.call(this, action, ...args);

    };

})();

// ============================================================

// 16. ADD CHALLENGE BUTTON TO WINTER MENU

// ============================================================

(function connectWinterDay3ChallengeButton() {

    if (window.__winterDay3ChallengeButtonConnected) {

        return;

    }

    window.__winterDay3ChallengeButtonConnected = true;

    const previousRenderWinterMenu =

        renderWinterDay3Menu;

    renderWinterDay3Menu = function (...args) {

        const result = previousRenderWinterMenu.apply(

            this,

            args

        );

        const container = document.getElementById(

            "bloxV26MenuContent"

        );

        if (

            container &&

            !container.querySelector(

                '[data-action="menu:winterDay3Challenges"]'

            )

        ) {

            const button = document.createElement("button");

            button.textContent = "🏆 WINTER CHALLENGES";

            button.dataset.action =

                "menu:winterDay3Challenges";

            button.style.cssText = `

                width:100%;

                padding:14px;

                margin-top:12px;

                border-radius:12px;

                background:linear-gradient(

                    90deg,

                    #0284c7,

                    #2563eb

                );

                color:white;

                font-weight:bold;

                cursor:pointer;

                border:0;

            `;

            container.appendChild(button);

            // The existing menu event handler handles

            // this button through its data-action value.

        }

        return result;

    };

})();

// ============================================================

// 18. TRACK EVENT PARTICIPATION AUTOMATICALLY

// ============================================================

(function connectWinterDay3ChallengeParticipation() {

    if (window.__winterDay3ChallengeParticipationConnected) {

        return;

    }

    window.__winterDay3ChallengeParticipationConnected = true;

    const previousRegister =

        winterDay3RegisterParticipation;

    winterDay3RegisterParticipation = function (...args) {

        const result = previousRegister.apply(this, args);

        winterDay3RegisterChallengeEvent();

        return result;

    };

})();

// ============================================================

// 19. MILESTONE BONUS CONFIGURATION

// ============================================================

const WINTER_DAY3_COLLECTION_BONUS = {

    everySnowflakes: 50,

    bonusXP: 500,

    bonusMoney: 250

};

// ============================================================

// 21. CONNECT COLLECTION MILESTONES

// ============================================================

(function connectWinterDay3Milestones() {

    if (window.__winterDay3MilestonesConnected) {

        return;

    }

    window.__winterDay3MilestonesConnected = true;

    const previousTracker = winterDay3TrackCollection;

    winterDay3TrackCollection = function (amount, ...args) {

        const result = previousTracker.call(

            this,

            amount,

            ...args

        );

        winterDay3CheckCollectionBonuses();

        return result;

    };

})();

// ============================================================

// END OF PART 8 OF 10

//

// ADDED:

// - 10 Winter Day 3 challenges

// - Snowflake collection challenges

// - Gacha spin challenges

// - Hourly event participation challenges

// - Claimable XP rewards

// - Claimable money rewards

// - Every 50 snowflakes: bonus XP and money

// - Winter achievement ranks

// - Challenge progress bars

// - Winter challenge menu

// - Saved challenge progress

// - Duplicate reward prevention

//

// PART 9:

// PERFORMANCE IMPROVEMENTS

// SNOWFLAKE SPAWN BALANCING

// EVENT STABILITY

// ============================================================

           // ============================================================

// BLOX CARS VERSION 2.8

// WINTER DAY 3

// PART 9 OF 10

//

// PERFORMANCE OPTIMIZATION

// SNOWFLAKE SPAWN BALANCING

// EVENT STABILITY

// WORLD CLEANUP

// MOBILE PERFORMANCE

// SAFETY CHECKS

//

// KEEP ALL PREVIOUS PARTS

// ============================================================

// ============================================================

// 1. PERFORMANCE SETTINGS

// ============================================================

const WINTER_DAY3_PERFORMANCE = {

    enabled: true,

    maximumWorldSnowflakes: 120,

    maximumNearbySnowflakes: 35,

    nearbyDistance: 180,

    farDistance: 600,

    collectionCheckInterval: 100,

    cleanupInterval: 3000,

    statusCheckInterval: 1000,

    maximumDeltaTime: 0.05,

    minimumFrameRate: 25,

    targetFrameRate: 60,

    lowPerformanceThreshold: 35,

    recoveryFrameRate: 48,

    adaptiveGraphics: true,

    adaptiveSpawning: true,

    hideDistantSnowflakes: true,

    removeExpiredSnowflakes: true,

    debugMessages: false

};

// ============================================================

// 2. PERFORMANCE STATE

// ============================================================

let winterDay3PerformanceMode = "normal";

let winterDay3PerformanceLastCleanup = 0;

let winterDay3PerformanceLastCheck = 0;

let winterDay3PerformanceLastCollectionCheck = 0;

let winterDay3PerformanceFrameSamples = [];

let winterDay3PerformanceAverageFPS = 60;

let winterDay3PerformanceLowFPSCount = 0;

let winterDay3PerformanceRecoveryCount = 0;

let winterDay3PerformanceRemovedDrops = 0;

let winterDay3PerformanceSpawnMultiplier = 1;

// ============================================================

// 22. CONNECT BALANCED SPAWNING

// ============================================================

(function connectWinterDay3BalancedSpawning() {

    if (window.__winterDay3BalancedSpawningConnected) {

        return;

    }

    window.__winterDay3BalancedSpawningConnected = true;

    const originalSpawnWave = winterDay3SpawnWave;

    winterDay3SpawnWave = function (

        amount = 12,

        ...args

    ) {

        const allowed =

            winterDay3BalancedSpawnCount(amount);

        if (allowed <= 0) {

            return;

        }

        return originalSpawnWave.call(

            this,

            allowed,

            ...args

        );

    };

})();

// ============================================================

// 23. PREVENT SINGLE-DROP OVERSPAWNING

// ============================================================

(function connectWinterDay3SpawnProtection() {

    if (window.__winterDay3SpawnProtectionConnected) {

        return;

    }

    window.__winterDay3SpawnProtectionConnected = true;

    const originalSpawn = winterDay3SpawnSnowflake;

    winterDay3SpawnSnowflake = function (...args) {

        if (winterDay3SpawnCapacity() <= 0) {

            return null;

        }

        return originalSpawn.apply(this, args);

    };

})();

// ============================================================

// 26. CONNECT TO EXISTING WINTER UPDATE

// ============================================================

(function connectWinterDay3PerformanceUpdate() {

    if (window.__winterDay3PerformanceUpdateConnected) {

        return;

    }

    window.__winterDay3PerformanceUpdateConnected = true;

    const originalUpdate = winterDay3Update;

    winterDay3Update = function (dt, ...args) {

        const result = originalUpdate.call(

            this,

            dt,

            ...args

        );

        winterDay3PerformanceUpdate(dt);

        return result;

    };

})();

// ============================================================

// 29. SAFE EVENT END CLEANUP

// ============================================================

(function connectWinterDay3EndCleanup() {

    if (window.__winterDay3EndCleanupConnected) {

        return;

    }

    window.__winterDay3EndCleanupConnected = true;

    const originalStopEvent =

        winterDay3StopEvent;

    winterDay3StopEvent = function (...args) {

        const result = originalStopEvent.apply(

            this,

            args

        );

        winterDay3PerformanceReset();

        return result;

    };

})();

// ============================================================

// END OF PART 9 OF 10

//

// ADDED:

//

// - Automatic FPS monitoring

// - Adaptive performance mode

// - Balanced snowflake spawning

// - Maximum collectible limit

// - Expired snowflake cleanup

// - Distant snowflake visibility optimization

// - Spawn overflow protection

// - Event cleanup

// - Performance statistics

// - Performance validation

//

// NO EXISTING ITEMS REMOVED

// NO EXISTING ISLANDS REMOVED

// NO EXISTING MACHINES REMOVED

// NO EXISTING CURRENCIES REMOVED

//

// NEXT: PART 10 OF 10 — FINAL INTEGRATION

// ============================================================

           // ============================================================

// 🚗 BLOX CARS VERSION 2.8

// ❄️ WINTER DAY 3

// 🏁 PART 10 OF 10 — FINAL INTEGRATION

//

// EVENT STARTUP

// PLAYER DATA COMPATIBILITY

// CHALLENGE MENU REPAIRS

// SNOWFLAKE COLLECTION CHECKS

// GACHA BUTTON CONNECTION

// EVENT COUNTDOWN

// SAVE PROTECTION

// DEBUG AND VALIDATION

//

// KEEP ALL PREVIOUS CODE

// ============================================================

// ============================================================

// 1. FINAL SETTINGS

// ============================================================

const WINTER_DAY3_FINAL_CONFIG = {

    version: "2.8",

    eventName: "Winter Day 3",

    eventDurationMinutes: 5,

    eventIntervalMinutes: 60,

    gachaCost: 100,

    enableAutomaticStartup: true,

    enableChallengeMenu: true,

    enableEventNotifications: true,

    enableSaveProtection: true,

    enableCollectionChecks: true,

    enableCompatibilityChecks: true,

    maximumCatchUpFrames: 2,

    startupRetryInterval: 1000,

    maximumStartupAttempts: 30

};

// ============================================================

// 2. FINAL SYSTEM STATE

// ============================================================

let winterDay3FinalInitialized = false;

let winterDay3FinalStartupAttempts = 0;

let winterDay3FinalLastError = "";

let winterDay3FinalLastSave = 0;

let winterDay3FinalLastHour = "";

let winterDay3FinalLastCollection = 0;

let winterDay3FinalChecksPassed = false;

let winterDay3FinalReadyMessageShown = false;

// ============================================================

// 14. REPAIR CHALLENGE MENU NAVIGATION

// ============================================================

(function winterDay3FinalConnectMenus() {

    if (window.__winterDay3FinalMenusConnected) {

        return;

    }

    window.__winterDay3FinalMenusConnected = true;

    if (typeof refreshMenu !== "function") {

        return;

    }

    const previousRefresh = refreshMenu;

    refreshMenu = function (...args) {

        if (

            typeof activeMenuName !== "undefined" &&

            activeMenuName === "winterDay3Challenges"

        ) {

            winterDay3FinalRenderChallenges();

            return;

        }

        return previousRefresh.apply(this, args);

    };

})();

// ============================================================

// 16. CONNECT WINTER MENU BUTTON

// ============================================================

(function winterDay3FinalConnectChallengeButton() {

    if (

        window.__winterDay3FinalChallengeButtonConnected

    ) {

        return;

    }

    window.__winterDay3FinalChallengeButtonConnected = true;

    const originalRender = renderWinterDay3Menu;

    renderWinterDay3Menu = function (...args) {

        const result = originalRender.apply(

            this,

            args

        );

        winterDay3FinalAddChallengeButton();

        return result;

    };

})();

// ============================================================

// 18. CORRECT HOURLY TRACKING

// ============================================================

(function winterDay3FinalConnectHourlyTracking() {

    if (

        window.__winterDay3FinalHourlyTrackingConnected

    ) {

        return;

    }

    window.__winterDay3FinalHourlyTrackingConnected = true;

    const originalRegister =

        winterDay3RegisterParticipation;

    winterDay3RegisterParticipation =

        function (...args) {

            const result = originalRegister.apply(

                this,

                args

            );

            winterDay3FinalTrackEventHour();

            return result;

        };

})();

// ============================================================

// 21. ADD EVENT STATUS TO WINTER MENU

// ============================================================

(function winterDay3FinalConnectStatusCard() {

    if (

        window.__winterDay3FinalStatusCardConnected

    ) {

        return;

    }

    window.__winterDay3FinalStatusCardConnected = true;

    const originalRender = renderWinterDay3Menu;

    renderWinterDay3Menu = function (...args) {

        const result = originalRender.apply(

            this,

            args

        );

        const container =

            winterDay3FinalMenuContainer();

        if (!container) {

            return result;

        }

        if (

            container.querySelector(

                "#winterDay3FinalEventStatus"

            )

        ) {

            return result;

        }

        const wrapper = document.createElement("div");

        wrapper.id =

            "winterDay3FinalEventStatus";

        wrapper.innerHTML =

            winterDay3FinalStatusCard();

        container.prepend(wrapper);

        return result;

    };

})();

// ============================================================

// 27. CONNECT TO START GAME

// ============================================================

(function winterDay3FinalConnectStartGame() {

    if (

        window.__winterDay3FinalStartConnected

    ) {

        return;

    }

    window.__winterDay3FinalStartConnected = true;

    if (typeof startGame !== "function") {

        return;

    }

    const originalStartGame = startGame;

    startGame = function (...args) {

        const result = originalStartGame.apply(

            this,

            args

        );

        winterDay3FinalStartupAttempts = 0;

        winterDay3FinalInitialized = false;

        const initializeAfterStart = () => {

            if (winterDay3FinalTryStartup()) {

                return;

            }

            if (

                winterDay3FinalStartupAttempts <

                WINTER_DAY3_FINAL_CONFIG.maximumStartupAttempts

            ) {

                setTimeout(

                    initializeAfterStart,

                    WINTER_DAY3_FINAL_CONFIG.startupRetryInterval

                );

            }

        };

        setTimeout(initializeAfterStart, 100);

        return result;

    };

})();

// ============================================================

// 29. CONNECT LOGOUT

// ============================================================

(function winterDay3FinalConnectLogout() {

    if (

        window.__winterDay3FinalLogoutConnected

    ) {

        return;

    }

    window.__winterDay3FinalLogoutConnected = true;

    if (typeof logout !== "function") {

        return;

    }

    const originalLogout = logout;

    logout = function (...args) {

        winterDay3FinalResetSession();

        return originalLogout.apply(

            this,

            args

        );

    };

})();

// ============================================================

// 31. CONNECT COLLECTION CHECK

// ============================================================

(function winterDay3FinalConnectCollection() {

    if (

        window.__winterDay3FinalCollectionConnected

    ) {

        return;

    }

    window.__winterDay3FinalCollectionConnected = true;

    const originalUpdate = winterDay3Update;

    winterDay3Update = function (dt, ...args) {

        const result = originalUpdate.call(

            this,

            dt,

            ...args

        );

        if (winterDay3IsActive()) {

            winterDay3FinalCheckNearbyDrops();

        }

        return result;

    };

})();

// ============================================================

// 40. DEBUG COMMANDS

// ============================================================

window.bloxWinterDay3 = {

    version: "2.8",

    status() {

        return winterDay3FinalInformation();

    },

    validate() {

        return winterDay3FinalValidateEverything();

    },

    performance() {

        return winterDay3FinalPerformanceReport();

    },

    challenges() {

        return winterDay3FinalChallengeReport();

    },

    gacha() {

        return winterDay3FinalGachaReport();

    },

    initialize() {

        return winterDay3FinalInitialize();

    }

};

// ============================================================

// 42. UPDATE VERSION AFTER PAGE LOAD

// ============================================================

(function winterDay3FinalConnectVersion() {

    if (

        document.readyState === "loading"

    ) {

        document.addEventListener(

            "DOMContentLoaded",

            winterDay3FinalVersionLabel,

            { once: true }

        );

    } else {

        winterDay3FinalVersionLabel();

    }

})();

// ============================================================

// 43. FINAL STARTUP MESSAGE

// ============================================================

console.log(

    "========================================"

);

console.log(

    "🚗 BLOX CARS VERSION 2.8"

);

console.log(

    "❄️ WINTER DAY 3"

);

console.log(

    "🌨️ Hourly Snowflake Rain"

);

console.log(

    "⏰ 5-Minute Collection Events"

);

console.log(

    "🎰 Winter Day 3 Gacha"

);

console.log(

    "🏆 Winter Challenges"

);

console.log(

    "🎁 Snowflake Collection Bonuses"

);

console.log(

    "⚡ Adaptive Performance"

);

console.log(

    "🧊 Winter Decorations"

);

console.log(

    "========================================"

);

// ============================================================

// 44. FINAL INITIALIZATION

// ============================================================

if (

    WINTER_DAY3_FINAL_CONFIG.enableAutomaticStartup

) {

    if (

        typeof gameplayActive === "function" &&

        gameplayActive()

    ) {

        setTimeout(

            winterDay3FinalTryStartup,

            100

        );

    }

}

// ============================================================

// 🏁 END OF PART 10 OF 10

//

// BLOX CARS VERSION 2.8 — WINTER DAY 3

//

// ALL TEN PARTS PROVIDED.

//

// Remember:

// - Keep the original game code.

// - Keep the original closing script tag.

// - Paste Parts 1–10 in order.

// - Do not add extra script tags between parts.

// - Save the HTML file on GitHub.

// - Test sign-in, movement, event collection,

//   gacha, challenges, and saving.

//

// © BLOX STUDIOS

// ============================================================

               

// EVENT VISUAL POLISH

// SNOWFLAKE EFFECTS

// PERFORMANCE IMPROVEMENTS

//

// NOTHING FROM VERSION 2.7 REMOVED.

// ============================================================

       // ===================================================

     //BLOX CARS 2.8 — ACCOUNT BUTTON FIX

     //ADD BEFORE THE EXISTING CLOSING BODY TAG

     //DO NOT DELETE YOUR OLD CODE

// ===================================================

(function () {

    "use strict";

    console.log("🔧 Blox Cars 2.8 Account Button Fix Loaded");

    function findButton(words) {

        return [...document.querySelectorAll(

            "button, a, [role='button']"

        )].find(element => {

            const text = (element.textContent || "")

                .toLowerCase()

                .replace(/\s+/g, " ")

                .trim();

            return words.some(word => text.includes(word));

        });

    }

    function findElement(ids) {

        for (const id of ids) {

            const element = document.getElementById(id);

            if (element) return element;

        }

        return null;

    }

    function showScreen(screen) {

        const signup = findElement([

            "signupScreen",

            "registerScreen",

            "signupPage",

            "registerPage",

            "signupForm",

            "registerForm"

        ]);

        const signin = findElement([

            "signinScreen",

            "loginScreen",

            "signinPage",

            "loginPage",

            "signinForm",

            "loginForm"

        ]);

        if (!signup || !signin) {

            console.warn(

                "Blox Cars: Could not identify both account screens."

            );

            return false;

        }

        const show = element => {

            element.hidden = false;

            element.style.display = "";

            element.classList.remove("hidden");

        };

        const hide = element => {

            element.hidden = true;

            element.style.display = "none";

            element.classList.add("hidden");

        };

        if (screen === "signup") {

            hide(signin);

            show(signup);

        } else {

            hide(signup);

            show(signin);

        }

        return true;

    }

    function callExistingFunction(names) {

        for (const name of names) {

            if (typeof window[name] === "function") {

                window[name]();

                return true;

            }

        }

        return false;

    }

    function openSignIn() {

        if (callExistingFunction([

            "showLogin",

            "showSignIn",

            "openLogin",

            "openSignIn",

            "showLoginScreen"

        ])) return;

        showScreen("signin");

    }

    function openSignUp() {

        if (callExistingFunction([

            "showSignup",

            "showSignUp",

            "openSignup",

            "openSignUp",

            "showRegister",

            "showRegisterScreen"

        ])) return;

        showScreen("signup");

    }

    function fixAccountButtons() {

        const signInButton = findButton([

            "already have an account",

            "already have account"

        ]);

        const signUpButton = findButton([

            "don't have an account",

            "dont have an account",

            "create an account instead"

        ]);

        if (signInButton && !signInButton.dataset.bloxFixed) {

            signInButton.dataset.bloxFixed = "true";

            signInButton.addEventListener("click", event => {

                event.preventDefault();

                openSignIn();

            });

        }

        if (signUpButton && !signUpButton.dataset.bloxFixed) {

            signUpButton.dataset.bloxFixed = "true";

            signUpButton.addEventListener("click", event => {

                event.preventDefault();

                openSignUp();

            });

        }

        console.log("✅ Blox Cars account navigation checked");

    }

    // Run after the page loads.

    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            fixAccountButtons

        );

    } else {

        fixAccountButtons();

    }

    // Also check buttons added dynamically.

    let scheduled = false;

    const observer = new MutationObserver(() => {

        if (scheduled) return;

        scheduled = true;

        setTimeout(() => {

            scheduled = false;

            fixAccountButtons();

        }, 200);

    });

    observer.observe(document.body, {

        childList: true,

        subtree: true

    });

})();

