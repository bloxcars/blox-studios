// Blox Cars — original script 2, configuration and initialization.

// Load in the order specified in index.html.

/* ====================================================

   BLOX CARS 2.8 — AUTH BUTTON FIX

   Uses the REAL button IDs from your HTML

==================================================== */

(function () {

    "use strict";

    function initializeAuthFix() {

        const authSubmit =

            document.getElementById("authSubmit");

        const authToggle =

            document.getElementById("authToggle");

        const signupFields =

            document.getElementById("signupFields");

        const username =

            document.getElementById("username");

        const password =

            document.getElementById("password");

        const authError =

            document.getElementById("authError");

        if (

            !authSubmit ||

            !authToggle ||

            !signupFields ||

            !username ||

            !password

        ) {

            console.warn("Blox Cars: Auth elements missing.");

            return;

        }

        let signingUp = true;

        function updateAuthScreen() {

            signupFields.style.display =

                signingUp ? "" : "none";

            authSubmit.textContent =

                signingUp ? "Create Account" : "Sign In";

            authToggle.textContent =

                signingUp

                    ? "Already have an account? Sign In"

                    : "Don't have an account? Sign Up";

            password.autocomplete =

                signingUp

                    ? "new-password"

                    : "current-password";

            if (authError) {

                authError.textContent = "";

            }

        }

        authToggle.addEventListener("click", function (event) {

            event.preventDefault();

            signingUp = !signingUp;

            updateAuthScreen();

        });

        // Keep your existing account submission listener.

        // This diagnostic verifies whether it runs.

        authSubmit.addEventListener("click", function () {

            console.log(

                "Blox Cars auth button clicked:",

                signingUp ? "Create Account" : "Sign In"

            );

        });

        updateAuthScreen();

        console.log("✅ Blox Cars auth screen fix loaded!");

    }

    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            initializeAuthFix,

            { once: true }

        );

    } else {

        initializeAuthFix();

    }

})();

      // ============================================================

// BLOX CARS — WINTER RAID

// VERSION 2.9 EVENT ADD-ON

// 30 WAVES • SIX BOSSES • DOUBLING SNOWFLAKES

//

// KEEP ALL PREVIOUS GAME CODE

// ============================================================

const BLOX_WINTER_RAID = {

    maxWaves: 30,

    enemiesPerWave: 5,

    rewardBase: 20,

    bossEvery: 5,

    arenaRadius: 95,

    enemySpawnRadius: 50,

    minimumLevel: 1

};

const BLOX_RAID_STAGES = [

    {

        enemy: "Snow Soldier",

        boss: "Frost King",

        color: 0xd4f3ff,

        hp: 110,

        damage: 8

    },

    {

        enemy: "Ice Warrior",

        boss: "Frozen King",

        color: 0x65cfff,

        hp: 220,

        damage: 13

    },

    {

        enemy: "Blizzard Knight",

        boss: "Blizzard Emperor",

        color: 0x659aff,

        hp: 440,

        damage: 21

    },

    {

        enemy: "Frost Guardian",

        boss: "Crystal Titan",

        color: 0x94f5ed,

        hp: 850,

        damage: 32

    },

    {

        enemy: "Ice Destroyer",

        boss: "Eternal Winter King",

        color: 0x937bff,

        hp: 1600,

        damage: 46

    },

    {

        enemy: "Arctic Legend",

        boss: "Frost Dragon",

        color: 0xe4baff,

        hp: 3000,

        damage: 65

    }

];

const bloxRaid = {

    active: false,

    wave: 0,

    phase: "idle",

    enemies: [],

    origin: null,

    previousPosition: null,

    completedWaves: 0,

    earnedSnowflakes: 0,

    startTime: 0,

    bossCount: 0,

    arena: null,

    message: "",

    previousHealth: 0

};

// ============================================================

// RAID HUD

// ============================================================

let bloxRaidHUD = null;

// ============================================================

// ADD RAID TO GAME UPDATE LOOP

// ============================================================

(function connectBloxWinterRaid() {

    if (window.__bloxWinterRaidConnected) return;

    window.__bloxWinterRaidConnected = true;

    const previousUpdateNPCs = updateNPCs;

    updateNPCs = function (dt, ...args) {

        const result = previousUpdateNPCs.call(

            this,

            dt,

            ...args

        );

        if (bloxRaid.active) {

            bloxRaidCheckEnemies();

            bloxRaidUpdateHUD();

            // Players lose the raid if their health

            // is reduced to zero and they respawn.

            if (

                player &&

                (Number(player.hp) || 0) <= 0

            ) {

                bloxRaidStop(false);

            }

        }

        return result;

    };

    const previousDefeatNPC = defeatNPC;

    defeatNPC = function (npc, ...args) {

        if (npc && npc.winterRaidEnemy) {

            if (!npc.alive) return;

            npc.alive = false;

            npc.hp = 0;

            npc.respawnAt = Number.MAX_SAFE_INTEGER;

            if (npc.model) {

                npc.model.visible = false;

            }

            createCombatBurst(

                npc.model.position,

                npc.def.color,

                npc.winterRaidBoss ? 18 : 8

            );

            bloxRaidCheckEnemies();

            return;

        }

        return previousDefeatNPC.call(

            this,

            npc,

            ...args

        );

    };

})();

// ============================================================

// CONNECT RAID MENU

// ============================================================

(function connectBloxRaidMenu() {

    if (window.__bloxRaidMenuConnected) return;

    window.__bloxRaidMenuConnected = true;

    const oldRefreshMenu = refreshMenu;

    refreshMenu = function (...args) {

        if (activeMenuName === "winterRaid") {

            bloxRaidRenderMenu();

            return;

        }

        return oldRefreshMenu.apply(this, args);

    };

    const oldRunMenuAction = runMenuAction;

    runMenuAction = function (action, ...args) {

        if (action === "bloxRaidStart") {

            bloxRaidStart();

            return;

        }

        if (action === "bloxRaidLeave") {

            bloxRaidStop(false);

            refreshMenu();

            return;

        }

        return oldRunMenuAction.call(

            this,

            action,

            ...args

        );

    };

})();

// ============================================================

// ADD WINTER RAID BUTTON

// ============================================================

(function addBloxRaidButton() {

    if (document.getElementById(

        "bloxWinterRaidButton"

    )) return;

    const button = document.createElement("button");

    button.id = "bloxWinterRaidButton";

    button.textContent = "❄️ Winter Raid";

    button.style.cssText = `

        position:fixed;

        right:16px;

        bottom:18px;

        z-index:1200;

        background:#147ebc;

        color:white;

        border:0;

        border-radius:12px;

        padding:12px 16px;

        font-weight:900;

        cursor:pointer;

        box-shadow:0 5px 20px #0006;

        display:none;

    `;

    button.addEventListener("click", () => {

        if (!gameplayActive()) return;

        openMenu("winterRaid");

    });

    document.body.appendChild(button);

    const updateButton = () => {

        button.style.display =

            gameplayActive() ? "block" : "none";

    };

    setInterval(updateButton, 1500);

    updateButton();

})();

// ============================================================

// RAID STATUS FOR DEBUGGING

// ============================================================

window.bloxWinterRaidStatus = function () {

    return {

        active: bloxRaid.active,

        wave: bloxRaid.wave,

        phase: bloxRaid.phase,

        enemiesRemaining: bloxRaid.enemies.filter(

            npc => npc.alive

        ).length,

        earnedSnowflakes: bloxRaid.earnedSnowflakes,

        rewards: bloxRaidRewardTable()

    };

};

// ============================================================

// END OF BLOX CARS WINTER RAID ADD-ON

// ============================================================

      // ============================================================

// BLOX CARS VERSION 3.0

// WINTER ROBOT

//

// PART 1 OF 6

//

// Winter item detection

// Snowflake rewards

// Robot settings

// Inventory protection

// ============================================================

// ============================================================

// 1. WINTER ROBOT CONFIGURATION

// ============================================================

const WINTER_ROBOT_VERSION = "3.0";

const WINTER_ROBOT_CONFIG = {

    name: "Winter Robot",

    island: "middle",

    interactionDistance: 40,

    jackpotChance: 0.05,

    jackpotMultiplier: 2,

    minimumLevel: 1,

    confirmBeforeExchange: true,

    protectEquippedItems: true,

    protectStartingItems: true,

    saveImmediately: true

};

// ============================================================

// 2. SNOWFLAKE REWARD SETTINGS

// ============================================================

const WINTER_ROBOT_REWARDS = {

    sword: {

        minimum: 20,

        maximum: 60

    },

    gun: {

        minimum: 30,

        maximum: 80

    },

    fighting: {

        minimum: 40,

        maximum: 100

    },

    car: {

        minimum: 50,

        maximum: 150

    },

    fusion: {

        minimum: 100,

        maximum: 250

    }

};

// ============================================================

// 3. WINTER ROBOT STATE

// ============================================================

const winterRobotState = {

    created: false,

    model: null,

    position: null,

    selectedItem: null,

    selectedKind: null,

    busy: false,

    exchanges: 0,

    totalSnowflakesEarned: 0,

    jackpots: 0

};

// ============================================================

// END OF PART 1

//

// NEXT:

// PART 2 — WINTER ROBOT 3D MODEL

// ============================================================

      // ============================================================

// BLOX CARS VERSION 3.0

// WINTER ROBOT

//

// PART 2 OF 6

//

// Giant 3D Winter Robot

// Robot platform

// Glowing eyes

// Animated arms

// Rotating snowflake

// Floating name sign

// ============================================================

// ============================================================

// 15. ROBOT GRAPHICS SETTINGS

// ============================================================

const WINTER_ROBOT_GRAPHICS = {

    bodyColor: 0x83dfff,

    darkMetal: 0x183654,

    lightMetal: 0xbcefff,

    iceColor: 0x35cfff,

    eyeColor: 0x00ffff,

    goldColor: 0xffd447,

    robotScale: 1,

    animationSpeed: 1.5

};

// ============================================================

// 16. ROBOT ANIMATION OBJECTS

// ============================================================

const winterRobotAnimation = {

    leftArm: null,

    rightArm: null,

    snowflake: null,

    eyes: [],

    lights: [],

    time: 0

};

// ============================================================

// END OF PART 2

//

// PART 3:

// WINTER ROBOT INVENTORY MENU

//

// NOTE:

// The robot will be activated in Part 6.

// ============================================================

      // ============================================================

// BLOX CARS VERSION 3.0

// WINTER ROBOT

//

// PART 3 OF 6

//

// Winter Robot inventory menu

// Item selection

// Reward previews

// Confirmation screen

// ============================================================

// ============================================================

// 26. WINTER ROBOT MENU VARIABLES

// ============================================================

let winterRobotMenuOverlay = null;

let winterRobotMenuContent = null;

let winterRobotSelectedItem = null;

let winterRobotSelectedKind = null;

let winterRobotMenuOpen = false;

// ============================================================

// END OF PART 4

//

// NEXT:

// PART 5 — ROBOT INTERACTION AND EFFECTS

// ============================================================

      // ============================================================

// BLOX CARS VERSION 3.0

// WINTER ROBOT

//

// PART 5 OF 6

//

// E key interaction

// Interaction indicator

// Winter particle effects

// Robot glow animation

// ============================================================

// ============================================================

// 45. WINTER ROBOT INTERACTION SETTINGS

// ============================================================

const WINTER_ROBOT_INTERACTION = {

    key: "e",

    distance: WINTER_ROBOT_CONFIG.interactionDistance,

    message: "❄️ Press E — Winter Robot",

    hintColor: "#7deaff",

    particleCount: 24

};

// ============================================================

// 46. INTERACTION STATE

// ============================================================

const winterRobotInteractionState = {

    hint: null,

    hintVisible: false,

    particles: [],

    rings: [],

    initialized: false,

    elapsed: 0

};

// ============================================================

// END OF PART 5

//

// PART 6:

// CONNECT EVERYTHING TO BLOX CARS

// AUTO-CREATE THE ROBOT

// ENABLE PRESS E

// ENABLE ANIMATION LOOP

// FINAL TESTS

// ============================================================

      // ============================================================

// BLOX CARS VERSION 3.0

// WINTER ROBOT

//

// PART 6 OF 6

//

// FINAL ACTIVATION

// GAME INTEGRATION

// MENU BUTTON

// INPUT CONNECTION

// WORLD UPDATES

// SAVE RESTORATION

// ============================================================

// ============================================================

// 57. WINTER ROBOT ACTIVATION STATE

// ============================================================

const winterRobotActivation = {

    enabled: true,

    initialized: false,

    controlsInstalled: false,

    lastUpdate: 0,

    updateInterval: 16

};

// ============================================================

// 63. CONNECT TO EXISTING WINTER WORLD UPDATE

// ============================================================

// Keep the complete original updateWinterWorld function.

// This wrapper adds the Winter Robot after it runs.

const winterRobotOriginalWorldUpdate =

    updateWinterWorld;

updateWinterWorld = function(dt) {

    const result =

        winterRobotOriginalWorldUpdate.call(

            this,

            dt

        );

    try {

        winterRobotGameUpdate(dt);

    } catch (error) {

        console.error(

            "Winter Robot update error:",

            error

        );

    }

    return result;

};

// ============================================================

// 64. CONNECT TO EXISTING START GAME FUNCTION

// ============================================================

// Keep all original sign-in and game-start behavior.

const winterRobotOriginalStartGame = startGame;

startGame = function(...args) {

    const result =

        winterRobotOriginalStartGame.apply(

            this,

            args

        );

    winterRobotRestoreProgress();

    winterRobotUpdateVersionDisplay();

    winterRobotInstallControls();

    if (scene && worldReady) {

        winterRobotInitialize();

    }

    return result;

};

// ============================================================

// 65. CONNECT TO EXISTING LOGOUT FUNCTION

// ============================================================

const winterRobotOriginalLogout = logout;

logout = function(...args) {

    winterRobotCloseMenu();

    winterRobotSetHintVisible(false);

    // Prevent statistics from carrying over visually

    // when a different player signs in.

    winterRobotState.exchanges = 0;

    winterRobotState.totalSnowflakesEarned = 0;

    winterRobotState.jackpots = 0;

    return winterRobotOriginalLogout.apply(

        this,

        args

    );

};

// ============================================================

// 66. ADD WINTER ROBOT HISTORY BUTTON

// ============================================================

// Preserve the inventory renderer from Part 3.

const winterRobotOriginalRenderInventory =

    winterRobotRenderInventory;

winterRobotRenderInventory = function() {

    winterRobotOriginalRenderInventory();

    const content = winterRobotMenuContent;

    if (!content) {

        return;

    }

    const historyButton = winterRobotButton(

        "📜 EXCHANGE HISTORY",

        winterRobotShowHistory,

        "#6848c9"

    );

    historyButton.style.marginTop = "15px";

    content.append(historyButton);

};

// ============================================================

// 69. CONNECT QUICK BUTTON TO ROBOT UPDATE

// ============================================================

const winterRobotOriginalGameUpdate =

    winterRobotGameUpdate;

winterRobotGameUpdate = function(dt) {

    winterRobotOriginalGameUpdate(dt);

    winterRobotUpdateQuickButton();

};

// ============================================================

// 73. START WINTER ROBOT SYSTEM

// ============================================================

if (document.readyState === "loading") {

    document.addEventListener(

        "DOMContentLoaded",

        winterRobotPageReady,

        {

            once: true

        }

    );

} else {

    winterRobotPageReady();

}

// ============================================================

// BLOX CARS VERSION 3.0

// WINTER ROBOT — ALL 6 PARTS COMPLETE

// ============================================================

console.log(

    "❄️🤖 BLOX CARS VERSION 3.0 LOADED!"

);

console.log(

    "Winter Robot: Middle Island"

);

console.log(

    "Exchange winter items for Snowflakes!"

);

// ============================================================

// END OF VERSION 3.0 WINTER ROBOT ADD-ON

// ============================================================

      // ============================================================

// BLOX CARS VERSION 3.1

// THE GREAT EXPANSION

//

// PART 1 OF 10

//

// Maximum level 750

// Five new islands

// Island travel integration

// World expansion

// Progression settings

// ============================================================

// ============================================================

// 1. VERSION 3.1 CONFIGURATION

// ============================================================

const BLOX_V31_CONFIG = {

    version: "3.1",

    updateName: "The Great Expansion",

    maximumLevel: 750,

    maximumRebirths: 25,

    totalIslands: 16,

    newIslandCount: 5,

    newCarCount: 9,

    newSwordCount: 8,

    newGunCount: 7,

    newFightingStyleCount: 6,

    newFusionCount: 18,

    newShopEquipmentCount: 12,

    bountyEnabled: true,

    bountyLeaderboardEnabled: true

};

// ============================================================

// 2. SHADOW KINGDOM

// ============================================================

const V31_SHADOW_KINGDOM = {

    id: "shadowKingdom",

    name: "Shadow Kingdom",

    x: 9900,

    z: 0,

    level: 500,

    color: 0x35234f,

    environment: "shadow",

    peaceful: false,

    expansion: "3.1",

    description:

        "A mysterious kingdom covered in purple darkness.",

    skyColor: 0x25153f,

    fogColor: 0x382654,

    decorationColor: 0x9c55ff

};

// ============================================================

// 3. DRAGON ISLAND

// ============================================================

const V31_DRAGON_ISLAND = {

    id: "dragonIsland",

    name: "Dragon Island",

    x: 11000,

    z: 0,

    level: 550,

    color: 0xa84726,

    environment: "dragon",

    peaceful: false,

    expansion: "3.1",

    description:

        "An ancient island filled with dragon temples.",

    skyColor: 0x9c4425,

    fogColor: 0xb75e35,

    decorationColor: 0xff762c

};

// ============================================================

// 4. TOXIC WASTELAND

// ============================================================

const V31_TOXIC_WASTELAND = {

    id: "toxicWasteland",

    name: "Toxic Wasteland",

    x: 12100,

    z: 0,

    level: 600,

    color: 0x486e32,

    environment: "toxic",

    peaceful: false,

    expansion: "3.1",

    description:

        "A strange green kingdom with glowing crystals.",

    skyColor: 0x42632a,

    fogColor: 0x709b39,

    decorationColor: 0x8dff32

};

// ============================================================

// 5. SPACE KINGDOM

// ============================================================

const V31_SPACE_KINGDOM = {

    id: "spaceKingdom",

    name: "Space Kingdom",

    x: 13200,

    z: 0,

    level: 650,

    color: 0x344986,

    environment: "space",

    peaceful: false,

    expansion: "3.1",

    description:

        "A futuristic kingdom surrounded by cosmic energy.",

    skyColor: 0x141b48,

    fogColor: 0x343d86,

    decorationColor: 0x65b8ff

};

// ============================================================

// 6. IMMORTAL KINGDOM

// ============================================================

const V31_IMMORTAL_KINGDOM = {

    id: "immortalKingdom",

    name: "Immortal Kingdom",

    x: 14300,

    z: 0,

    level: 700,

    color: 0xd9bd67,

    environment: "immortal",

    peaceful: false,

    expansion: "3.1",

    description:

        "The final kingdom of the Version 3.1 expansion.",

    skyColor: 0xffe8af,

    fogColor: 0xe8d4a5,

    decorationColor: 0xffdc4d

};

// ============================================================

// 7. COLLECTION OF NEW ISLANDS

// ============================================================

const BLOX_V31_ISLANDS = [

    V31_SHADOW_KINGDOM,

    V31_DRAGON_ISLAND,

    V31_TOXIC_WASTELAND,

    V31_SPACE_KINGDOM,

    V31_IMMORTAL_KINGDOM

];

// ============================================================

// 9. REGISTER ISLANDS IMMEDIATELY

// ============================================================

bloxV31RegisterIslands();

// ============================================================

// 15. EXPANSION WORLD STATE

// ============================================================

const bloxV31WorldState = {

    sceneReference: null,

    initialized: false,

    createdIslands: new Set(),

    decorationGroups: new Map(),

    lastError: null

};

// ============================================================

// 27. ACTIVATE PART 1

// ============================================================

bloxV31ValidateIslands();

bloxV31Part1Update();

const bloxV31Part1Timer = setInterval(

    bloxV31Part1Update,

    1000

);

// ============================================================

// 28. PART 1 COMPLETE

// ============================================================

console.log(

    "========================================"

);

console.log(

    "BLOX CARS VERSION 3.1"

);

console.log(

    "PART 1 OF 10 LOADED"

);

console.log(

    "MAXIMUM LEVEL: 750"

);

console.log(

    "TOTAL ISLANDS: " + ISLANDS.length

);

console.log(

    "FIVE NEW ISLANDS REGISTERED"

);

console.log(

    "========================================"

);

// ============================================================

// END OF VERSION 3.1 PART 1

//

// NEXT:

//

// PART 2 OF 10

//

// 10 NEW REGULAR NPCS

// 5 NEW BOSSES

// 15 NEW REPEATABLE QUESTS

// NEW ITEM DROPS

// ============================================================

      // ============================================================

// BLOX CARS VERSION 3.1

// THE GREAT EXPANSION

//

// PART 2 OF 10

//

// 10 regular NPCs

// 5 powerful bosses

// 15 repeatable quests

// 15 new item drops

// Bounty reward preparation

// ============================================================

// ============================================================

// 29. SHADOW KINGDOM NPCS

// ============================================================

const V31_SHADOW_MOBS = [

    {

        id: "shadowSoldier",

        name: "Shadow Soldier",

        island: "shadowKingdom",

        level: 500,

        hp: 180000,

        damage: 650,

        money: 180000,

        xp: 300000,

        item: "Shadow Fragment",

        color: 0x47316d,

        bountyReward: 2000

    },

    {

        id: "shadowGuardian",

        name: "Shadow Guardian",

        island: "shadowKingdom",

        level: 520,

        hp: 230000,

        damage: 750,

        money: 220000,

        xp: 380000,

        item: "Dark Crystal",

        color: 0x7048a8,

        bountyReward: 2000

    },

    {

        id: "shadowEmperor",

        name: "Shadow Emperor",

        island: "shadowKingdom",

        level: 540,

        hp: 450000,

        damage: 1000,

        money: 500000,

        xp: 800000,

        item: "Shadow Crown",

        color: 0xa96cff,

        boss: true,

        bountyReward: 10000

    }

];

// ============================================================

// 30. DRAGON ISLAND NPCS

// ============================================================

const V31_DRAGON_MOBS = [

    {

        id: "dragonWarrior",

        name: "Dragon Warrior",

        island: "dragonIsland",

        level: 550,

        hp: 280000,

        damage: 850,

        money: 260000,

        xp: 450000,

        item: "Dragon Scale",

        color: 0xff7842,

        bountyReward: 2000

    },

    {

        id: "dragonGuardian",

        name: "Dragon Guardian",

        island: "dragonIsland",

        level: 570,

        hp: 350000,

        damage: 1000,

        money: 320000,

        xp: 550000,

        item: "Dragon Crystal",

        color: 0xc42e19,

        bountyReward: 2000

    },

    {

        id: "dragonEmperor",

        name: "Dragon Emperor",

        island: "dragonIsland",

        level: 590,

        hp: 700000,

        damage: 1400,

        money: 750000,

        xp: 1200000,

        item: "Dragon Heart",

        color: 0xffbd35,

        boss: true,

        bountyReward: 10000

    }

];

// ============================================================

// 31. TOXIC WASTELAND NPCS

// ============================================================

const V31_TOXIC_MOBS = [

    {

        id: "toxicMutant",

        name: "Toxic Mutant",

        island: "toxicWasteland",

        level: 600,

        hp: 420000,

        damage: 1200,

        money: 380000,

        xp: 650000,

        item: "Toxic Ooze",

        color: 0x75d929,

        bountyReward: 3000

    },

    {

        id: "nuclearGuardian",

        name: "Nuclear Guardian",

        island: "toxicWasteland",

        level: 620,

        hp: 550000,

        damage: 1450,

        money: 450000,

        xp: 800000,

        item: "Nuclear Crystal",

        color: 0xafff32,

        bountyReward: 3000

    },

    {

        id: "toxicEmperor",

        name: "Toxic Emperor",

        island: "toxicWasteland",

        level: 640,

        hp: 1100000,

        damage: 2000,

        money: 1100000,

        xp: 1800000,

        item: "Toxic Crown",

        color: 0x39ff14,

        boss: true,

        bountyReward: 15000

    }

];

// ============================================================

// 32. SPACE KINGDOM NPCS

// ============================================================

const V31_SPACE_MOBS = [

    {

        id: "spaceWarrior",

        name: "Space Warrior",

        island: "spaceKingdom",

        level: 650,

        hp: 650000,

        damage: 1700,

        money: 550000,

        xp: 950000,

        item: "Space Fragment",

        color: 0x507dff,

        bountyReward: 3000

    },

    {

        id: "spaceGuardian",

        name: "Space Guardian",

        island: "spaceKingdom",

        level: 670,

        hp: 850000,

        damage: 2100,

        money: 700000,

        xp: 1250000,

        item: "Universal Crystal",

        color: 0xa27bff,

        bountyReward: 3000

    },

    {

        id: "spaceEmperor",

        name: "Space Emperor",

        island: "spaceKingdom",

        level: 690,

        hp: 1800000,

        damage: 2900,

        money: 1800000,

        xp: 2800000,

        item: "Universe Crown",

        color: 0x69dfff,

        boss: true,

        bountyReward: 15000

    }

];

// ============================================================

// 33. IMMORTAL KINGDOM NPCS

// ============================================================

const V31_IMMORTAL_MOBS = [

    {

        id: "immortalWarrior",

        name: "Immortal Warrior",

        island: "immortalKingdom",

        level: 700,

        hp: 1100000,

        damage: 2600,

        money: 900000,

        xp: 1600000,

        item: "Immortal Fragment",

        color: 0xffdb67,

        bountyReward: 5000

    },

    {

        id: "infinityGuardian",

        name: "Infinity Guardian",

        island: "immortalKingdom",

        level: 725,

        hp: 1600000,

        damage: 3500,

        money: 1300000,

        xp: 2200000,

        item: "Infinity Crystal",

        color: 0xfff0ad,

        bountyReward: 5000

    },

    {

        id: "immortalEmperor",

        name: "Immortal Emperor",

        island: "immortalKingdom",

        level: 745,

        hp: 5000000,

        damage: 5000,

        money: 5000000,

        xp: 7500000,

        item: "Immortal Crown",

        color: 0xffdf00,

        boss: true,

        bountyReward: 25000

    }

];

// ============================================================

// 34. ALL VERSION 3.1 NPCS

// ============================================================

const BLOX_V31_MOBS = [

    ...V31_SHADOW_MOBS,

    ...V31_DRAGON_MOBS,

    ...V31_TOXIC_MOBS,

    ...V31_SPACE_MOBS,

    ...V31_IMMORTAL_MOBS

];

// ============================================================

// 35. NPC SETTINGS

// ============================================================

const BLOX_V31_NPC_CONFIG = {

    regularNPCs: 10,

    bosses: 5,

    totalNPCs: 15,

    regularQuestKills: 5,

    bossQuestKills: 1,

    questMoneyMultiplier: 3,

    repeatableQuests: true,

    itemDropsEnabled: true

};

// ============================================================

// 49. ACTIVATE PART 2

// ============================================================

bloxV31InitializePart2();

// ============================================================

// 51. PART 2 COMPLETE

// ============================================================

console.log(

    "========================================"

);

console.log(

    "BLOX CARS VERSION 3.1"

);

console.log(

    "PART 2 OF 10 LOADED"

);

console.log(

    "10 NEW REGULAR NPCS"

);

console.log(

    "5 NEW BOSSES"

);

console.log(

    "15 NEW QUESTS"

);

console.log(

    "15 NEW ITEM DROPS"

);

console.log(

    "BOUNTY REWARDS PREPARED"

);

console.log(

    "========================================"

);

// ============================================================

// END OF VERSION 3.1 PART 2

//

// NEXT:

//

// PART 3 OF 10

//

// 9 NEW CARS

// 4 SHOP CARS

// 5 WINTER FUSION CARS

// NEW SPEEDS

// NEW PRICES

// NEW ABILITIES

// ================================// ============================================================

// BLOX CARS VERSION 3.1

// THE GREAT EXPANSION

//

// PART 3 OF 10

//

// 9 NEW CARS

// 4 SHOP CARS

// 5 WINTER FUSION CARS

// CAR COLORS

// CAR SPEEDS

// CAR ABILITIES

// ============================================================

// ============================================================

// 52. SHADOW RACER

// ============================================================

const V31_SHADOW_RACER = {

    id: "shadowRacer",

    name: "Shadow Racer",

    level: 500,

    price: 500000,

    speed: 125,

    color: 0x38205c,

    secondaryColor: 0xa348ff,

    ability: "Shadow Dash",

    abilityDamage: 2500,

    abilityCooldown: 8,

    flying: false,

    fusion: false,

    winter: false,

    expansion: "3.1",

    obtainMethod: "shop",

    rarity: "Legendary",

    description:

        "A powerful dark racer with glowing purple energy."

};

// ============================================================

// 53. DARK LAMBORGHINI

// ============================================================

const V31_DARK_LAMBORGHINI = {

    id: "darkLamborghini",

    name: "Dark Lamborghini",

    level: 525,

    price: 0,

    speed: 135,

    color: 0x14121e,

    secondaryColor: 0x8955ff,

    ability: "Frozen Shadow Nitro",

    abilityDamage: 3500,

    abilityCooldown: 8,

    flying: false,

    fusion: true,

    winter: true,

    expansion: "3.1",

    obtainMethod: "winterFusion",

    rarity: "Mythical",

    description:

        "A frozen Lamborghini powered by shadow energy."

};

// ============================================================

// 54. DRAGON TRUCK

// ============================================================

const V31_DRAGON_TRUCK = {

    id: "dragonTruck",

    name: "Dragon Truck",

    level: 550,

    price: 1500000,

    speed: 145,

    color: 0xb82a18,

    secondaryColor: 0xffb52e,

    ability: "Dragon Rush",

    abilityDamage: 4500,

    abilityCooldown: 9,

    flying: false,

    fusion: false,

    winter: false,

    expansion: "3.1",

    obtainMethod: "shop",

    rarity: "Legendary",

    description:

        "A powerful truck decorated with dragon armor."

};

// ============================================================

// 55. DRAGON JET

// ============================================================

const V31_DRAGON_JET = {

    id: "dragonJet",

    name: "Dragon Jet",

    level: 575,

    price: 0,

    speed: 155,

    color: 0x287fc9,

    secondaryColor: 0xff652b,

    ability: "Frozen Dragon Flight",

    abilityDamage: 6000,

    abilityCooldown: 9,

    flying: true,

    fusion: true,

    winter: true,

    expansion: "3.1",

    obtainMethod: "winterFusion",

    rarity: "Mythical",

    description:

        "A flying dragon vehicle combining fire and ice."

};

// ============================================================

// 56. TOXIC TANK

// ============================================================

const V31_TOXIC_TANK = {

    id: "toxicTank",

    name: "Toxic Tank",

    level: 600,

    price: 3000000,

    speed: 165,

    color: 0x436d23,

    secondaryColor: 0xaaff29,

    ability: "Toxic Energy Wave",

    abilityDamage: 7500,

    abilityCooldown: 10,

    flying: false,

    fusion: false,

    winter: false,

    expansion: "3.1",

    obtainMethod: "shop",

    rarity: "Legendary",

    description:

        "An armored vehicle powered by green energy."

};

// ============================================================

// 57. NUCLEAR RACER

// ============================================================

const V31_NUCLEAR_RACER = {

    id: "nuclearRacer",

    name: "Nuclear Racer",

    level: 625,

    price: 0,

    speed: 175,

    color: 0x7aff24,

    secondaryColor: 0x4beaff,

    ability: "Frozen Energy Burst",

    abilityDamage: 9500,

    abilityCooldown: 10,

    flying: false,

    fusion: true,

    winter: true,

    expansion: "3.1",

    obtainMethod: "winterFusion",

    rarity: "Mythical",

    description:

        "An advanced racer containing frozen green energy."

};

// ============================================================

// 58. SPACE CRUISER

// ============================================================

const V31_SPACE_CRUISER = {

    id: "spaceCruiser",

    name: "Space Cruiser",

    level: 650,

    price: 6000000,

    speed: 185,

    color: 0x263a91,

    secondaryColor: 0x73dbff,

    ability: "Cosmic Acceleration",

    abilityDamage: 12000,

    abilityCooldown: 11,

    flying: true,

    fusion: false,

    winter: false,

    expansion: "3.1",

    obtainMethod: "shop",

    rarity: "Mythical",

    description:

        "A futuristic flying vehicle from Space Kingdom."

};

// ============================================================

// 59. GALAXY HYPERCAR

// ============================================================

const V31_GALAXY_HYPERCAR = {

    id: "galaxyHypercar",

    name: "Galaxy Hypercar",

    level: 700,

    price: 0,

    speed: 210,

    color: 0x6536ba,

    secondaryColor: 0x88eaff,

    ability: "Frozen Galaxy Storm",

    abilityDamage: 18000,

    abilityCooldown: 12,

    flying: true,

    fusion: true,

    winter: true,

    expansion: "3.1",

    obtainMethod: "winterFusion",

    rarity: "Divine",

    description:

        "A winter hypercar powered by frozen cosmic energy."

};

// ============================================================

// 60. IMMORTAL RACER

// ============================================================

const V31_IMMORTAL_RACER = {

    id: "immortalRacer",

    name: "Immortal Racer",

    level: 750,

    price: 0,

    speed: 250,

    color: 0xffd447,

    secondaryColor: 0xb9f5ff,

    ability: "Immortal Blizzard",

    abilityDamage: 30000,

    abilityCooldown: 15,

    flying: true,

    fusion: true,

    winter: true,

    expansion: "3.1",

    obtainMethod: "winterFusion",

    rarity: "Immortal",

    description:

        "The ultimate car of the Version 3.1 expansion."

};

// ============================================================

// 61. SHOP CAR COLLECTION

// ============================================================

const BLOX_V31_SHOP_CARS = [

    V31_SHADOW_RACER,

    V31_DRAGON_TRUCK,

    V31_TOXIC_TANK,

    V31_SPACE_CRUISER

];

// ============================================================

// 62. WINTER FUSION CAR COLLECTION

// ============================================================

const BLOX_V31_FUSION_CARS = [

    V31_DARK_LAMBORGHINI,

    V31_DRAGON_JET,

    V31_NUCLEAR_RACER,

    V31_GALAXY_HYPERCAR,

    V31_IMMORTAL_RACER

];

// ============================================================

// 63. ALL EXPANSION CARS

// ============================================================

const BLOX_V31_CARS = [

    ...BLOX_V31_SHOP_CARS,

    ...BLOX_V31_FUSION_CARS

];

// ============================================================

// 70. FILTER EXPANSION SHOP CARS

// ============================================================

const bloxV31OriginalShopItems =

    getShopItemsByCategory;

getShopItemsByCategory = function(category) {

    const originalItems =

        bloxV31OriginalShopItems.apply(

            this,

            arguments

        );

    if (

        category !== "car" ||

        !Array.isArray(originalItems)

    ) {

        return originalItems;

    }

    const items = originalItems.filter(

        item => !bloxV31IsFusionCar(item.id)

    );

    for (const car of BLOX_V31_SHOP_CARS) {

        if (!items.some(

            item => item.id === car.id

        )) {

            items.push(car);

        }

    }

    return items;

};

// ============================================================

// 77. RARITY COLORS

// ============================================================

const BLOX_V31_RARITY_COLORS = {

    Legendary: "#ffaa33",

    Mythical: "#bd65ff",

    Divine: "#5ceaff",

    Immortal: "#ffdf47"

};

// ============================================================

// 82. START PART 3

// ============================================================

bloxV31InitializePart3();

// ============================================================

// 83. PART 3 COMPLETE

// ============================================================

console.log(

    "========================================"

);

console.log(

    "BLOX CARS VERSION 3.1"

);

console.log(

    "PART 3 OF 10 LOADED"

);

console.log(

    "9 NEW CARS REGISTERED"

);

console.log(

    "4 SHOP CARS"

);

console.log(

    "5 WINTER FUSION CARS"

);

console.log(

    "FASTEST NEW CAR: IMMORTAL RACER"

);

console.log(

    "MAXIMUM NEW CAR SPEED: 250"

);

console.log(

    "========================================"

);

// ============================================================

// END OF VERSION 3.1 PART 3

//

// NEXT:

//

// PART 4 OF 10

//

// 8 NEW SWORDS

// 3 SHOP SWORDS

// 5 WINTER FUSION SWORDS

// NEW SWORD DAMAGE

// NEW SWORD ABILITIES

// ========================================================================================

      // ============================================================

// BLOX CARS VERSION 3.1

// THE GREAT EXPANSION

//

// PART 4 OF 10

//

// 8 NEW SWORDS

// 3 SHOP SWORDS

// 5 WINTER FUSION SWORDS

// SWORD DAMAGE

// SWORD COLORS

// SWORD ABILITIES

// ============================================================

// ============================================================

// 84. SHADOW KATANA

// ============================================================

const V31_SHADOW_KATANA = {

    id: "shadowKatana",

    name: "Shadow Katana",

    level: 500,

    price: 750000,

    damage: 1500,

    range: 28,

    type: "melee",

    category: "sword",

    color: 0x392059,

    secondaryColor: 0xa855ff,

    ability: "Shadow Slash",

    abilityDamage: 3500,

    abilityCooldown: 7,

    fusion: false,

    winter: false,

    expansion: "3.1",

    obtainMethod: "shop",

    rarity: "Legendary",

    description:

        "A mysterious katana powered by shadow energy."

};

// ============================================================

// 85. DARK SCYTHE

// ============================================================

const V31_DARK_SCYTHE = {

    id: "darkScythe",

    name: "Dark Scythe",

    level: 530,

    price: 0,

    damage: 2000,

    range: 32,

    type: "melee",

    category: "sword",

    color: 0x21152e,

    secondaryColor: 0x9563ff,

    ability: "Frozen Shadow Wave",

    abilityDamage: 5000,

    abilityCooldown: 8,

    fusion: true,

    winter: true,

    expansion: "3.1",

    obtainMethod: "winterFusion",

    rarity: "Mythical",

    description:

        "A winter scythe filled with frozen shadow energy."

};

// ============================================================

// 86. DRAGON BLADE

// ============================================================

const V31_DRAGON_BLADE = {

    id: "dragonBlade",

    name: "Dragon Blade",

    level: 560,

    price: 2000000,

    damage: 2500,

    range: 34,

    type: "melee",

    category: "sword",

    color: 0xff482c,

    secondaryColor: 0xffbc39,

    ability: "Dragon Flame",

    abilityDamage: 6500,

    abilityCooldown: 8,

    fusion: false,

    winter: false,

    expansion: "3.1",

    obtainMethod: "shop",

    rarity: "Legendary",

    description:

        "A blade containing the energy of Dragon Island."

};

// ============================================================

// 87. VENOM SWORD

// ============================================================

const V31_VENOM_SWORD = {

    id: "venomSword",

    name: "Venom Sword",

    level: 590,

    price: 0,

    damage: 3200,

    range: 36,

    type: "melee",

    category: "sword",

    color: 0x39752a,

    secondaryColor: 0xa2ff45,

    ability: "Frozen Venom Wave",

    abilityDamage: 8500,

    abilityCooldown: 9,

    fusion: true,

    winter: true,

    expansion: "3.1",

    obtainMethod: "winterFusion",

    rarity: "Mythical",

    description:

        "A magical winter sword with glowing green energy."

};

// ============================================================

// 88. NUCLEAR KATANA

// ============================================================

const V31_NUCLEAR_KATANA = {

    id: "nuclearKatana",

    name: "Nuclear Katana",

    level: 620,

    price: 0,

    damage: 4000,

    range: 40,

    type: "melee",

    category: "sword",

    color: 0x7bff28,

    secondaryColor: 0x56eaff,

    ability: "Frozen Energy Storm",

    abilityDamage: 12000,

    abilityCooldown: 10,

    fusion: true,

    winter: true,

    expansion: "3.1",

    obtainMethod: "winterFusion",

    rarity: "Mythical",

    description:

        "A futuristic katana powered by magical ice crystals."

};

// ============================================================

// 89. COSMIC BLADE

// ============================================================

const V31_COSMIC_BLADE = {

    id: "cosmicBlade",

    name: "Cosmic Blade",

    level: 660,

    price: 7000000,

    damage: 5000,

    range: 45,

    type: "melee",

    category: "sword",

    color: 0x3e51c9,

    secondaryColor: 0xbd68ff,

    ability: "Cosmic Wave",

    abilityDamage: 15000,

    abilityCooldown: 11,

    fusion: false,

    winter: false,

    expansion: "3.1",

    obtainMethod: "shop",

    rarity: "Divine",

    description:

        "A powerful blade containing energy from Space Kingdom."

};

// ============================================================

// 90. IMMORTAL SCYTHE

// ============================================================

const V31_IMMORTAL_SCYTHE = {

    id: "immortalScythe",

    name: "Immortal Scythe",

    level: 710,

    price: 0,

    damage: 7500,

    range: 52,

    type: "melee",

    category: "sword",

    color: 0xffd447,

    secondaryColor: 0x8deaff,

    ability: "Immortal Blizzard",

    abilityDamage: 22500,

    abilityCooldown: 12,

    fusion: true,

    winter: true,

    expansion: "3.1",

    obtainMethod: "winterFusion",

    rarity: "Divine",

    description:

        "A golden winter scythe from Immortal Kingdom."

};

// ============================================================

// 91. INFINITY SWORD

// ============================================================

const V31_INFINITY_SWORD = {

    id: "infinitySword",

    name: "Infinity Sword",

    level: 750,

    price: 0,

    damage: 10000,

    range: 60,

    type: "melee",

    category: "sword",

    color: 0xeafaff,

    secondaryColor: 0xffdf47,

    ability: "Infinity Snowstorm",

    abilityDamage: 35000,

    abilityCooldown: 15,

    fusion: true,

    winter: true,

    expansion: "3.1",

    obtainMethod: "winterFusion",

    rarity: "Immortal",

    description:

        "The strongest sword introduced in Version 3.1."

};

// ============================================================

// 92. SHOP SWORD COLLECTION

// ============================================================

const BLOX_V31_SHOP_SWORDS = [

    V31_SHADOW_KATANA,

    V31_DRAGON_BLADE,

    V31_COSMIC_BLADE

];

// ============================================================

// 93. WINTER FUSION SWORD COLLECTION

// ============================================================

const BLOX_V31_FUSION_SWORDS = [

    V31_DARK_SCYTHE,

    V31_VENOM_SWORD,

    V31_NUCLEAR_KATANA,

    V31_IMMORTAL_SCYTHE,

    V31_INFINITY_SWORD

];

// ============================================================

// 94. ALL VERSION 3.1 SWORDS

// ============================================================

const BLOX_V31_SWORDS = [

    ...BLOX_V31_SHOP_SWORDS,

    ...BLOX_V31_FUSION_SWORDS

];

// ============================================================

// 101. FILTER SHOP SWORDS

//

// Keep the Part 3 car shop integration.

// ============================================================

const bloxV31Part4OriginalShopItems =

    getShopItemsByCategory;

getShopItemsByCategory = function(category) {

    const originalItems =

        bloxV31Part4OriginalShopItems.apply(

            this,

            arguments

        );

    if (

        category !== "sword" ||

        !Array.isArray(originalItems)

    ) {

        return originalItems;

    }

    const items = originalItems.filter(

        item => !bloxV31IsFusionSword(item.id)

    );

    for (const sword of BLOX_V31_SHOP_SWORDS) {

        if (!items.some(

            item => item.id === sword.id

        )) {

            items.push(sword);

        }

    }

    return items;

};

// ============================================================

// 108. SWORD MODEL SETTINGS

// ============================================================

const BLOX_V31_SWORD_MODELS = {

    shadowKatana: {

        shape: "katana",

        bladeLength: 9,

        bladeWidth: 0.65,

        glow: true

    },

    darkScythe: {

        shape: "scythe",

        bladeLength: 11,

        bladeWidth: 1.1,

        glow: true

    },

    dragonBlade: {

        shape: "greatsword",

        bladeLength: 12,

        bladeWidth: 1.4,

        glow: true

    },

    venomSword: {

        shape: "sword",

        bladeLength: 10,

        bladeWidth: 0.9,

        glow: true

    },

    nuclearKatana: {

        shape: "katana",

        bladeLength: 13,

        bladeWidth: 0.8,

        glow: true

    },

    cosmicBlade: {

        shape: "greatsword",

        bladeLength: 14,

        bladeWidth: 1.6,

        glow: true

    },

    immortalScythe: {

        shape: "scythe",

        bladeLength: 15,

        bladeWidth: 1.7,

        glow: true

    },

    infinitySword: {

        shape: "greatsword",

        bladeLength: 16,

        bladeWidth: 2,

        glow: true

    }

};

// ============================================================

// 114. ACTIVATE PART 4

// ============================================================

bloxV31InitializePart4();

// ============================================================

// 115. PART 4 COMPLETE

// ============================================================

console.log(

    "========================================"

);

console.log(

    "BLOX CARS VERSION 3.1"

);

console.log(

    "PART 4 OF 10 LOADED"

);

console.log(

    "8 NEW SWORDS REGISTERED"

);

console.log(

    "3 SHOP SWORDS"

);

console.log(

    "5 WINTER FUSION SWORDS"

);

console.log(

    "STRONGEST NEW SWORD: INFINITY SWORD"

);

console.log(

    "MAXIMUM NEW SWORD DAMAGE: 10000"

);

console.log(

    "========================================"

);

// ============================================================

// END OF VERSION 3.1 PART 4

//

// NEXT:

//

// PART 5 OF 10

//

// 7 NEW GUNS

// 3 SHOP GUNS

// 4 WINTER FUSION GUNS

// NEW ABILITIES

// ============================================================

      // ============================================================

// BLOX CARS VERSION 3.1

// THE GREAT EXPANSION

//

// PART 5 OF 10

//

// 7 NEW GUNS

// 3 SHOP GUNS

// 4 WINTER FUSION GUNS

// FANTASY COMBAT STATISTICS

// SPECIAL ABILITY CONFIGURATION

// ============================================================

// ============================================================

// 116. SHADOW PISTOL

// ============================================================

const V31_SHADOW_PISTOL = {

    id: "shadowPistol",

    name: "Shadow Pistol",

    level: 500,

    price: 900000,

    damage: 1800,

    range: 220,

    type: "gun",

    category: "gun",

    color: 0x302045,

    secondaryColor: 0xa855ff,

    ability: "Shadow Energy",

    abilityDamage: 4500,

    abilityCooldown: 8,

    fusion: false,

    winter: false,

    expansion: "3.1",

    obtainMethod: "shop",

    rarity: "Legendary",

    description:

        "A fantasy blaster powered by shadow crystals."

};

// ============================================================

// 117. DRAGON BLASTER

// ============================================================

const V31_DRAGON_BLASTER = {

    id: "dragonBlaster",

    name: "Dragon Blaster",

    level: 550,

    price: 1800000,

    damage: 2800,

    range: 240,

    type: "gun",

    category: "gun",

    color: 0xe34225,

    secondaryColor: 0xffbb45,

    ability: "Dragon Energy",

    abilityDamage: 7500,

    abilityCooldown: 9,

    fusion: false,

    winter: false,

    expansion: "3.1",

    obtainMethod: "shop",

    rarity: "Legendary",

    description:

        "A magical blaster from Dragon Island."

};

// ============================================================

// 118. VENOM RIFLE

// ============================================================

const V31_VENOM_RIFLE = {

    id: "venomRifle",

    name: "Venom Rifle",

    level: 580,

    price: 0,

    damage: 3500,

    range: 260,

    type: "gun",

    category: "gun",

    color: 0x326e24,

    secondaryColor: 0xa8ff42,

    ability: "Frozen Green Energy",

    abilityDamage: 10000,

    abilityCooldown: 10,

    fusion: true,

    winter: true,

    expansion: "3.1",

    obtainMethod: "winterFusion",

    rarity: "Mythical",

    description:

        "A fantasy winter blaster containing glowing crystals."

};

// ============================================================

// 119. NUCLEAR LAUNCHER

// ============================================================

const V31_NUCLEAR_LAUNCHER = {

    id: "nuclearLauncher",

    name: "Nuclear Launcher",

    level: 620,

    price: 0,

    damage: 4800,

    range: 280,

    type: "gun",

    category: "gun",

    color: 0x76ff29,

    secondaryColor: 0x55eaff,

    ability: "Frozen Energy Orb",

    abilityDamage: 14500,

    abilityCooldown: 11,

    fusion: true,

    winter: true,

    expansion: "3.1",

    obtainMethod: "winterFusion",

    rarity: "Mythical",

    description:

        "A fictional energy launcher powered by magical ice."

};
