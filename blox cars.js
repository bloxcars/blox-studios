"use strict";
// Blox Cars — original script 1, function declarations.
// Load in the order specified in index.html.


// ============================================================
// 5. QUEST SETTINGS
// ============================================================

function questKillsFor(id) {

    const mob = MOBS.find(m => m.id === id);

    if (!mob) return 5;

    return mob.boss ? 1 : 5;

}


function questBaseXPFor(mob) {

    if (!mob) return 0;

    return Math.floor(mob.xp * QUEST_XP_MULTIPLIER);

}


function questLevelFor(id) {

    const mob = MOBS.find(m => m.id === id);

    return mob ? mob.level : MAX_LEVEL + 1;

}


// ============================================================
// 16. REGISTER ALL EQUIPMENT
// ============================================================

// Only register each item once.

function registerUniqueItems(destination, additions) {

    const existingIds = new Set(
        destination.map(item => item.id)
    );

    for (const item of additions) {

        if (existingIds.has(item.id)) {
            continue;
        }

        destination.push(item);

        existingIds.add(item.id);

    }

}


// ============================================================
// 19. FUSION VALIDATION
// ============================================================

function findFusionRecipe(id) {

    return WINTER_FUSIONS.find(recipe => recipe.id === id)
        || null;

}


function findEquipmentById(id) {

    return CARS.find(item => item.id === id)
        || WEAPONS.find(item => item.id === id)
        || null;

}


function isWinterFusionItem(id) {

    return WINTER_FUSIONS.some(recipe => recipe.id === id);

}


function validateWinterFusionRecipes() {

    const problems = [];

    const seen = new Set();

    for (const recipe of WINTER_FUSIONS) {

        if (seen.has(recipe.id)) {

            problems.push(
                "Duplicate winter fusion: " + recipe.id
            );

        }

        seen.add(recipe.id);

        if (!findEquipmentById(recipe.id)) {

            problems.push(
                "Missing fusion reward: " + recipe.id
            );

        }

        if (!Array.isArray(recipe.parts) ||
            recipe.parts.length !== 2) {

            problems.push(
                "Invalid ingredients: " + recipe.id
            );

            continue;

        }

        for (const part of recipe.parts) {

            if (!findEquipmentById(part)) {

                problems.push(
                    "Missing ingredient " +
                    part +
                    " for " +
                    recipe.id
                );

            }

        }

        if (!Number.isFinite(recipe.snowflakes) ||
            recipe.snowflakes < 0) {

            problems.push(
                "Invalid snowflake cost: " + recipe.id
            );

        }

    }

    return problems;

}


// ============================================================
// 26. GAME DATA LOOKUP HELPERS
// ============================================================

function findIsland(id) {

    return ISLANDS.find(island => island.id === id)
        || null;

}


function findMob(id) {

    return MOBS.find(mob => mob.id === id)
        || null;

}


function findCar(id) {

    return CARS.find(car => car.id === id)
        || null;

}


function findWeapon(id) {

    return WEAPONS.find(weapon => weapon.id === id)
        || null;

}


function findQuest(id) {

    return QUESTS.find(quest => quest.id === id)
        || null;

}


function getAvailableQuests(level) {

    const currentLevel = Number(level) || 1;

    return QUESTS.filter(quest => {

        return currentLevel >= quest.level;

    });

}


function getIslandQuests(islandId) {

    return QUESTS.filter(quest => {

        return quest.island === islandId;

    });

}


function getShopCars() {

    return CARS.filter(car => {

        return !car.fusion;

    });

}


function getShopWeapons() {

    return WEAPONS.filter(weapon => {

        return !weapon.fusion;

    });

}


function getShopItemsByCategory(category) {

    if (category === "car") {

        return getShopCars();

    }

    return getShopWeapons().filter(weapon => {

        return weapon.category === category;

    });

}


function getWinterFusionRecipes() {

    return WINTER_FUSIONS.slice();

}


// ============================================================
// 27. VALIDATE GAME CONFIGURATION
// ============================================================

function validateGameData() {

    const errors = [];

    const islandIds = new Set();

    const mobIds = new Set();

    const carIds = new Set();

    const weaponIds = new Set();

    for (const island of ISLANDS) {

        if (islandIds.has(island.id)) {

            errors.push(
                "Duplicate island: " + island.id
            );

        }

        islandIds.add(island.id);

    }

    for (const mob of MOBS) {

        if (mobIds.has(mob.id)) {

            errors.push(
                "Duplicate NPC: " + mob.id
            );

        }

        mobIds.add(mob.id);

        if (!islandIds.has(mob.island)) {

            errors.push(
                "NPC has unknown island: " + mob.id
            );

        }

    }

    for (const car of CARS) {

        if (carIds.has(car.id)) {

            errors.push(
                "Duplicate car: " + car.id
            );

        }

        carIds.add(car.id);

    }

    for (const weapon of WEAPONS) {

        if (weaponIds.has(weapon.id)) {

            errors.push(
                "Duplicate weapon: " + weapon.id
            );

        }

        weaponIds.add(weapon.id);

    }

    errors.push(...validateWinterFusionRecipes());

    if (REBIRTHS.length !== MAX_REBIRTHS) {

        errors.push(
            "Rebirth count does not match MAX_REBIRTHS."
        );

    }

    if (MOBS.some(mob => mob.island === "middle")) {

        errors.push(
            "Middle Island must have no enemies."
        );

    }

    if (!findWeapon("karate")) {

        errors.push(
            "Starting fighting style is missing."
        );

    }

    return errors;

}


// ============================================================
// 2. SAFE UTILITIES
// ============================================================

function safeParse(text, fallback) {

    try {

        const result = JSON.parse(text);

        return result === null || result === undefined
            ? fallback
            : result;

    } catch (error) {

        return fallback;

    }

}


function cloneData(value) {

    return JSON.parse(JSON.stringify(value));

}


function safeNumber(value, fallback = 0) {

    const number = Number(value);

    return Number.isFinite(number)
        ? number
        : fallback;

}


function nonNegative(value, fallback = 0) {

    return Math.max(0, safeNumber(value, fallback));

}


function safeInteger(value, fallback = 0) {

    return Math.floor(nonNegative(value, fallback));

}


function clampNumber(value, minimum, maximum) {

    return Math.min(
        maximum,
        Math.max(minimum, safeNumber(value, minimum))
    );

}


function escapeHTML(value) {

    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");

}


function randomBetween(minimum, maximum) {

    return minimum + Math.floor(
        Math.random() * (maximum - minimum + 1)
    );

}


function distance(a, b) {

    return Math.hypot(
        a.x - b.x,
        a.z - b.z
    );

}


function formatNumber(value) {

    return Math.floor(safeNumber(value)).toLocaleString();

}


function toast(message) {

    const notice = $("notice");

    if (!notice) {
        console.log(message);
        return;
    }

    notice.textContent = String(message);

    notice.style.opacity = "1";

    notice.classList.remove("hidden");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        notice.style.opacity = "0";

    }, 3000);

}


// ============================================================
// 3. CREATE NEW PLAYER
// ============================================================

function newPlayer(username, country, religion) {

    return {

        username: username,

        country: country || "Other",

        religion: religion || "Other",

        saveVersion: GAME_VERSION,

        level: 1,

        xp: 0,

        money: 0,

        snowflakes: 0,

        bloodrotCoins: 0,

        candyCoins: 0,

        rebirths: 0,

        statPoints: 0,

        stats: {

            melee: 0,

            defense: 0,

            sword: 0,

            gun: 0,

            cars: 0

        },

        health: 100,

        energy: 100,

        x: PLAYER_START_X,

        y: PLAYER_START_HEIGHT,

        z: PLAYER_START_Z,

        mapVersion: 2,

        weapon: "karate",

        car: null,

        ownedWeapons: ["karate"],

        ownedCars: [],

        pendingFusions: {},

        items: {},

        quest: null,

        boosts: {

            damage: 0,

            speed: 0,

            health: 0,

            xp: 0,

            money: 0,

            luck: 0

        },

        bossKills: {},

        winterCalendar: {

            lastClaim: 0,

            totalClaims: 0,

            history: []

        },

        achievements: {

            npcKills: 0,

            totalBloodrot: 0,

            totalSnowflakes: 0,

            totalCandy: 0,

            fusionsEver: [],

            unlockedTitles: [],

            equippedTitle: null

        },

        redeemedCodes: [],

        candyWheelSpins: 0,

        lastIsland: "jungle"

    };

}


// ============================================================
// 4. WINTER CALENDAR SAVE COMPATIBILITY
// ============================================================

function ensureWinterCalendar(p) {

    if (!p.winterCalendar ||
        typeof p.winterCalendar !== "object" ||
        Array.isArray(p.winterCalendar)) {

        p.winterCalendar = {};

    }

    const calendar = p.winterCalendar;

    calendar.lastClaim =
        safeInteger(calendar.lastClaim);

    calendar.totalClaims =
        safeInteger(calendar.totalClaims);

    if (!Array.isArray(calendar.history)) {

        calendar.history = [];

    }

    return calendar;

}


// ============================================================
// 5. ACHIEVEMENT SAVE COMPATIBILITY
// ============================================================

function ensureAchievements(p) {

    const old =
        p.achievements &&
        typeof p.achievements === "object"
            ? p.achievements
            : {};

    p.achievements = {

        npcKills: safeInteger(old.npcKills),

        totalBloodrot: safeInteger(old.totalBloodrot),

        totalSnowflakes: safeInteger(old.totalSnowflakes),

        totalCandy: safeInteger(old.totalCandy),

        fusionsEver:
            Array.isArray(old.fusionsEver)
                ? [...new Set(old.fusionsEver)]
                : [],

        unlockedTitles:
            Array.isArray(old.unlockedTitles)
                ? [...new Set(old.unlockedTitles)]
                : [],

        equippedTitle:
            typeof old.equippedTitle === "string"
                ? old.equippedTitle
                : null

    };

    return p.achievements;

}


// ============================================================
// 6. NORMALIZE OLD AND NEW PLAYER DATA
// ============================================================

function normalizePlayer() {

    if (!player) return;

    const defaults = newPlayer(
        player.username || currentUsername || "Player",
        player.country || "Other",
        player.religion || "Other"
    );

    // Preserve old progress.

    player.username =
        String(player.username || currentUsername || "Player");

    player.country =
        String(player.country || defaults.country);

    player.religion =
        String(player.religion || defaults.religion);

    player.level = Math.floor(
        clampNumber(player.level, 1, MAX_LEVEL)
    );

    player.xp = nonNegative(player.xp);

    player.money = nonNegative(player.money);

    player.snowflakes =
        nonNegative(player.snowflakes);

    // NEVER delete old Bloodrot Coins.

    player.bloodrotCoins =
        nonNegative(player.bloodrotCoins);

    // Add Candy Coins to old accounts.

    player.candyCoins =
        nonNegative(player.candyCoins);

    player.rebirths = Math.floor(
        clampNumber(player.rebirths, 0, MAX_REBIRTHS)
    );

    player.statPoints =
        safeInteger(player.statPoints);

    // Old saves use "cars" for the car stat.

    const oldStats =
        player.stats &&
        typeof player.stats === "object"
            ? player.stats
            : {};

    player.stats = {

        melee: safeInteger(oldStats.melee),

        defense: safeInteger(oldStats.defense),

        sword: safeInteger(oldStats.sword),

        gun: safeInteger(oldStats.gun),

        cars: safeInteger(
            oldStats.cars !== undefined
                ? oldStats.cars
                : oldStats.car
        )

    };

    // Keep the original weapon/car save fields.

    const savedWeapon =
        player.weapon || player.equippedWeapon;

    const savedCar =
        player.car || player.equippedCar;

    player.weapon =
        findWeapon(savedWeapon)
            ? savedWeapon
            : "karate";

    player.car =
        savedCar && findCar(savedCar)
            ? savedCar
            : null;

    // Restore inventories.

    player.ownedWeapons =
        Array.isArray(player.ownedWeapons)
            ? [...new Set(player.ownedWeapons)]
            : ["karate"];

    if (!player.ownedWeapons.includes("karate")) {

        player.ownedWeapons.unshift("karate");

    }

    player.ownedCars =
        Array.isArray(player.ownedCars)
            ? [...new Set(player.ownedCars)]
            : [];

    // Preserve equipped items.

    if (!player.ownedWeapons.includes(player.weapon)) {

        player.ownedWeapons.push(player.weapon);

    }

    if (player.car &&
        !player.ownedCars.includes(player.car)) {

        player.ownedCars.push(player.car);

    }

    // Preserve old collected mob drops.

    if (!player.items ||
        typeof player.items !== "object" ||
        Array.isArray(player.items)) {

        player.items = {};

    }

    // Preserve existing pending fusions.

    if (!player.pendingFusions ||
        typeof player.pendingFusions !== "object") {

        player.pendingFusions = {};

    }

    // Preserve boosts.

    const oldBoosts =
        player.boosts &&
        typeof player.boosts === "object"
            ? player.boosts
            : {};

    player.boosts = {

        damage: safeInteger(oldBoosts.damage),

        speed: safeInteger(oldBoosts.speed),

        health: safeInteger(oldBoosts.health),

        xp: safeInteger(oldBoosts.xp),

        money: safeInteger(oldBoosts.money),

        luck: safeInteger(oldBoosts.luck)

    };

    if (!player.bossKills ||
        typeof player.bossKills !== "object") {

        player.bossKills = {};

    }

    ensureWinterCalendar(player);

    ensureAchievements(player);

    // Compatible with version 2.6 quest objects.

    if (!player.quest ||
        typeof player.quest !== "object") {

        player.quest = null;

    }

    if (player.quest) {

        const questId =
            player.quest.mobId ||
            player.quest.id ||
            player.quest.mob;

        if (!findQuest(questId)) {

            player.quest = null;

        }

    }

    // New redeem-code history.

    if (!Array.isArray(player.redeemedCodes)) {

        player.redeemedCodes = [];

    }

    player.redeemedCodes = [
        ...new Set(
            player.redeemedCodes.map(
                code => String(code).toUpperCase()
            )
        )
    ];

    player.candyWheelSpins =
        safeInteger(player.candyWheelSpins);

    // Repair missing or invalid positions.

    player.x = Number.isFinite(Number(player.x))
        ? Number(player.x)
        : PLAYER_START_X;

    player.z = Number.isFinite(Number(player.z))
        ? Number(player.z)
        : PLAYER_START_Z;

    player.y = Number.isFinite(Number(player.y))
        ? Number(player.y)
        : PLAYER_START_HEIGHT;

    player.mapVersion = 2;

    const nearest = nearestIslandForPoint(
        player.x,
        player.z
    );

    // Old save locations remain valid when they are on an island.

    if (!nearest ||
        nearest.distance > ISLAND_SIZE * 0.8) {

        player.x = PLAYER_START_X;

        player.z = PLAYER_START_Z;

        player.y = PLAYER_START_HEIGHT;

    }

    const island = nearestIslandForPoint(
        player.x,
        player.z
    );

    player.lastIsland =
        island ? island.island.id : "jungle";

    // Preserve health and energy.

    player.health = clampNumber(
        player.health,
        1,
        maxHealth()
    );

    player.energy = clampNumber(
        player.energy,
        0,
        maxEnergy()
    );

    player.saveVersion = GAME_VERSION;

}


// ============================================================
// 7. ACCOUNT STORAGE
// ============================================================

function loadAccounts() {

    try {

        const saved = safeParse(
            localStorage.getItem(ACCOUNT_KEY),
            {}
        );

        accounts =
            saved &&
            typeof saved === "object" &&
            !Array.isArray(saved)
                ? saved
                : {};

    } catch (error) {

        console.warn("Unable to load accounts:", error);

        accounts = {};

    }

}


function saveAccounts() {

    try {

        localStorage.setItem(
            ACCOUNT_KEY,
            JSON.stringify(accounts)
        );

        return true;

    } catch (error) {

        console.warn("Unable to save accounts:", error);

        return false;

    }

}


function saveGame() {

    if (!player || !currentUsername) {

        return false;

    }

    const account = accounts[currentUsername];

    if (!account) {

        return false;

    }

    account.save = cloneData(player);

    return saveAccounts();

}


// ============================================================
// 8. PASSWORD HELPERS
// ============================================================

// Accounts are stored locally in this browser.
// This is not server-backed online authentication.

function randomHex() {

    const bytes = new Uint8Array(16);

    crypto.getRandomValues(bytes);

    return Array.from(
        bytes,
        value => value.toString(16).padStart(2, "0")
    ).join("");

}


async function hashPassword(password, salt) {

    if (!crypto.subtle) {

        throw new Error(
            "Secure password support is unavailable. " +
            "Open the game using HTTPS."
        );

    }

    const encoder = new TextEncoder();

    const key = await crypto.subtle.importKey(

        "raw",

        encoder.encode(password),

        "PBKDF2",

        false,

        ["deriveBits"]

    );

    const bits = await crypto.subtle.deriveBits(

        {
            name: "PBKDF2",

            salt: encoder.encode(salt),

            iterations: 120000,

            hash: "SHA-256"
        },

        key,

        256

    );

    return Array.from(
        new Uint8Array(bits),
        value => value.toString(16).padStart(2, "0")
    ).join("");

}


// ============================================================
// 9. AUTHENTICATION DISPLAY
// ============================================================

function showAuthError(message) {

    const element = $("authError");

    if (element) {

        element.textContent = message;

    }

}


function toggleAuth() {

    if (authBusy) return;

    signInMode = !signInMode;

    const fields = $("signupFields");

    if (fields) {

        fields.classList.toggle(
            "hidden",
            signInMode
        );

    }

    const submit = $("authSubmit");

    if (submit) {

        submit.textContent =
            signInMode
                ? "Sign In"
                : "Create Account";

    }

    const toggle = $("authToggle");

    if (toggle) {

        toggle.textContent =
            signInMode
                ? "Need an account? Sign Up"
                : "Already have an account? Sign In";

    }

    showAuthError("");

}


// ============================================================
// 10. START AFTER LOGIN
// ============================================================

function startGame() {

    if (!player) {

        throw new Error(
            "Cannot start without a player."
        );

    }

    normalizePlayer();

    playing = true;

    const auth = $("auth");

    if (auth) {

        auth.classList.add("hidden");

    }

    const visibleIds = [

        "hud",

        "menu",

        "questBox",

        "controls",

        "hotbar",

        "attackButton",

        "miniMap",

        "crosshair"

    ];

    for (const id of visibleIds) {

        const element = $(id);

        if (element) {

            element.classList.remove("hidden");

        }

    }

    // World creation and rendering are implemented later.
    // This call is safe because function declarations are hoisted.

    if (typeof initializeGameWorld === "function") {

        initializeGameWorld();

    }

    if (typeof updateHUD === "function") {

        updateHUD();

    }

    if (typeof updateHotbar === "function") {

        updateHotbar();

    }

    if (typeof updateMiniMap === "function") {

        updateMiniMap();

    }

    saveGame();

    toast(
        "Welcome to Blox Cars 2.7, " +
        player.username +
        "!"
    );

}


// ============================================================
// 11. SIGN UP / SIGN IN
// ============================================================

async function submitAuth() {

    if (authBusy) return;

    const usernameInput = $("username");

    const passwordInput = $("password");

    if (!usernameInput || !passwordInput) {

        console.error("Authentication inputs are missing.");

        return;

    }

    const username = usernameInput.value.trim();

    const password = passwordInput.value;

    if (!/^[A-Za-z0-9_]{3,24}$/.test(username)) {

        showAuthError(
            "Username must contain 3–24 letters, numbers or underscores."
        );

        return;

    }

    if (password.length < 6) {

        showAuthError(
            "Password must contain at least 6 characters."
        );

        return;

    }

    authBusy = true;

    const submitButton = $("authSubmit");

    if (submitButton) {

        submitButton.disabled = true;

    }

    showAuthError("");

    try {

        if (signInMode) {

            // EXISTING PLAYER LOGIN

            const account = accounts[username];

            if (!account) {

                throw new Error(
                    "Account not found."
                );

            }

            const hash = await hashPassword(
                password,
                account.salt
            );

            if (hash !== account.passwordHash) {

                throw new Error(
                    "Incorrect password."
                );

            }

            if (!account.save) {

                throw new Error(
                    "This account has no saved game."
                );

            }

            player = cloneData(account.save);

        } else {

            // NEW PLAYER REGISTRATION

            if (accounts[username]) {

                throw new Error(
                    "Username already exists."
                );

            }

            const salt = randomHex();

            const passwordHash = await hashPassword(
                password,
                salt
            );

            const countryInput = $("country");

            const religionInput = $("religion");

            const country =
                countryInput
                    ? countryInput.value
                    : "Other";

            const religion =
                religionInput
                    ? religionInput.value
                    : "Other";

            const newAccount = newPlayer(
                username,
                country,
                religion
            );

            accounts[username] = {

                salt: salt,

                passwordHash: passwordHash,

                save: cloneData(newAccount)

            };

            if (!saveAccounts()) {

                delete accounts[username];

                throw new Error(
                    "Browser storage is unavailable. " +
                    "Enable storage before creating an account."
                );

            }

            player = newAccount;

        }

        currentUsername = username;

        try {

            localStorage.setItem(
                SESSION_KEY,
                username
            );

        } catch (error) {

            console.warn(
                "Unable to save current session:",
                error
            );

        }

        startGame();

    } catch (error) {

        console.error(
            "Authentication error:",
            error
        );

        showAuthError(
            error.message || "Unable to sign in."
        );

        playing = false;

        player = null;

        currentUsername = null;

    } finally {

        authBusy = false;

        if (submitButton) {

            submitButton.disabled = false;

        }

    }

}


// ============================================================
// 12. LOG OUT
// ============================================================

function logout() {

    saveGame();

    playing = false;

    player = null;

    currentUsername = null;

    try {

        localStorage.removeItem(SESSION_KEY);

    } catch (error) {

        console.warn(error);

    }

    const auth = $("auth");

    if (auth) {

        auth.classList.remove("hidden");

    }

    for (const id of [

        "hud",

        "menu",

        "questBox",

        "controls",

        "hotbar",

        "attackButton",

        "miniMap",

        "crosshair",

        "candyBanner"

    ]) {

        const element = $(id);

        if (element) {

            element.classList.add("hidden");

        }

    }

    if (typeof closeMenu === "function") {

        closeMenu();

    }

    toast("You have signed out.");

}


// ============================================================
// 13. PLAYER HEALTH AND ENERGY
// ============================================================

function maxHealth() {

    if (!player) return 100;

    const defense = safeInteger(
        player.stats?.defense
    );

    const rebirths = safeInteger(
        player.rebirths
    );

    const base = 100 + defense * 10;

    const rebirthBonus = 1 + rebirths * 0.10;

    const boostBonus =
        boosted("health") ? 200 : 0;

    return Math.round(
        base * rebirthBonus + boostBonus
    );

}


function maxEnergy() {

    if (!player) return 100;

    return Math.round(
        100 +
        player.level * 0.5 +
        player.rebirths * 15
    );

}


function boosted(type) {

    if (!player || !player.boosts) {

        return false;

    }

    return (
        safeNumber(player.boosts[type]) >
        Date.now()
    );

}


function damageMultiplier() {

    if (!player) return 1;

    let multiplier =
        1 + player.rebirths * 0.10;

    if (boosted("damage")) {

        multiplier *= 1.5;

    }

    return multiplier;

}


// ============================================================
// 14. XP REQUIREMENTS
// ============================================================

function xpNeeded() {

    if (!player) return 150;

    return Math.floor(

        150 +

        player.level * 85 +

        player.level * player.level * 2

    );

}


// ============================================================
// 15. ADD XP AND LEVEL UP
// ============================================================

function gainXP(amount) {

    if (!player) return 0;

    if (player.level >= MAX_LEVEL) {

        player.xp = 0;

        return 0;

    }

    let earned = Math.floor(
        nonNegative(amount)
    );

    if (boosted("xp")) {

        earned = Math.floor(earned * 1.5);

    }

    player.xp += earned;

    let levelsGained = 0;

    while (
        player.level < MAX_LEVEL &&
        player.xp >= xpNeeded()
    ) {

        const required = xpNeeded();

        player.xp -= required;

        player.level++;

        player.statPoints += STAT_POINTS_PER_LEVEL;

        levelsGained++;

    }

    if (player.level >= MAX_LEVEL) {

        player.level = MAX_LEVEL;

        player.xp = 0;

    }

    if (levelsGained > 0) {

        player.health = maxHealth();

        player.energy = maxEnergy();

        toast(
            "⭐ LEVEL UP! Level " +
            player.level +
            " | +" +
            levelsGained * STAT_POINTS_PER_LEVEL +
            " Stat Points!"
        );

    }

    saveGame();

    if (typeof updateHUD === "function") {

        updateHUD();

    }

    return earned;

}


// ============================================================
// 16. ADD MONEY
// ============================================================

function gainMoney(amount) {

    if (!player) return 0;

    let earned = Math.floor(
        nonNegative(amount)
    );

    if (boosted("money")) {

        earned = Math.floor(earned * 1.5);

    }

    player.money += earned;

    saveGame();

    if (typeof updateHUD === "function") {

        updateHUD();

    }

    return earned;

}


// ============================================================
// 17. SNOWFLAKES
// ============================================================

function addSnowflakes(amount) {

    if (!player) return 0;

    const earned = Math.floor(
        nonNegative(amount)
    );

    player.snowflakes += earned;

    ensureAchievements(player);

    player.achievements.totalSnowflakes += earned;

    checkTitles();

    saveGame();

    return earned;

}


// ============================================================
// 18. CANDY COINS
// ============================================================

function addCandyCoins(amount) {

    if (!player) return 0;

    const earned = Math.floor(
        nonNegative(amount)
    );

    player.candyCoins += earned;

    ensureAchievements(player);

    player.achievements.totalCandy += earned;

    checkTitles();

    saveGame();

    if (typeof updateHUD === "function") {

        updateHUD();

    }

    return earned;

}


// ============================================================
// 19. LEGACY BLOODROT COINS
// ============================================================

// Bloodrot mutation events are retired.
// Existing Bloodrot Coins stay in every player's save.

function getBloodrotCoins() {

    if (!player) return 0;

    return nonNegative(player.bloodrotCoins);

}


function addStat(statName, amount = 1) {

    if (!player) return false;

    if (!Object.prototype.hasOwnProperty.call(
        player.stats,
        statName
    )) {

        toast("Unknown stat.");

        return false;

    }

    const points = Math.floor(
        safeNumber(amount)
    );

    if (points < 1) {

        return false;

    }

    if (player.statPoints < points) {

        toast("Not enough stat points!");

        return false;

    }

    player.statPoints -= points;

    player.stats[statName] += points;

    if (statName === "defense") {

        player.health = Math.min(
            maxHealth(),
            player.health + points * 10
        );

    }

    saveGame();

    toast(
        "+" + points +
        " " + statName +
        " stat!"
    );

    if (typeof updateHUD === "function") {

        updateHUD();

    }

    return true;

}


// ============================================================
// 21. INVENTORY HELPERS
// ============================================================

function ownsWeapon(id) {

    return Boolean(
        player &&
        Array.isArray(player.ownedWeapons) &&
        player.ownedWeapons.includes(id)
    );

}


function ownsCar(id) {

    return Boolean(
        player &&
        Array.isArray(player.ownedCars) &&
        player.ownedCars.includes(id)
    );

}


function ownsItem(id, kind) {

    if (kind === "car") {

        return ownsCar(id);

    }

    return ownsWeapon(id);

}


function giveEquipment(id, kind) {

    if (!player) return false;

    const equipment =
        kind === "car"
            ? findCar(id)
            : findWeapon(id);

    if (!equipment) {

        console.warn(
            "Unknown equipment:",
            id
        );

        return false;

    }

    const inventory =
        kind === "car"
            ? player.ownedCars
            : player.ownedWeapons;

    if (inventory.includes(id)) {

        return false;

    }

    inventory.push(id);

    saveGame();

    return true;

}


function removeEquipment(id, kind) {

    if (!player) return false;

    // Never remove the player's starting Karate.

    if (id === "karate") {

        return false;

    }

    const inventory =
        kind === "car"
            ? player.ownedCars
            : player.ownedWeapons;

    const index = inventory.indexOf(id);

    if (index === -1) {

        return false;

    }

    inventory.splice(index, 1);

    if (kind === "car" && player.car === id) {

        player.car = null;

    }

    if (kind !== "car" && player.weapon === id) {

        player.weapon = "karate";

    }

    saveGame();

    return true;

}


// ============================================================
// 22. EQUIP WEAPONS
// ============================================================

function equipWeapon(id) {

    if (!player) return false;

    const weapon = findWeapon(id);

    if (!weapon) {

        toast("Weapon not found.");

        return false;

    }

    if (!ownsWeapon(id)) {

        toast("You do not own this weapon.");

        return false;

    }

    if (player.level < weapon.level) {

        toast(
            "Level " +
            weapon.level +
            " required!"
        );

        return false;

    }

    player.weapon = id;

    saveGame();

    if (typeof refreshPlayerAppearance === "function") {

        refreshPlayerAppearance();

    }

    toast("Equipped " + weapon.name);

    return true;

}


// ============================================================
// 23. EQUIP CARS
// ============================================================

function equipCar(id) {

    if (!player) return false;

    if (id === null) {

        player.car = null;

        flying = false;

        saveGame();

        if (typeof refreshPlayerAppearance === "function") {

            refreshPlayerAppearance();

        }

        return true;

    }

    const car = findCar(id);

    if (!car) {

        toast("Car not found.");

        return false;

    }

    if (!ownsCar(id)) {

        toast("You do not own this car.");

        return false;

    }

    if (player.level < car.level) {

        toast(
            "Level " +
            car.level +
            " required!"
        );

        return false;

    }

    player.car = id;

    flying = false;

    saveGame();

    if (typeof refreshPlayerAppearance === "function") {

        refreshPlayerAppearance();

    }

    toast("Equipped " + car.name);

    return true;

}


// ============================================================
// 24. SHOP PURCHASES
// ============================================================

function buyEquipment(id, kind) {

    if (!player) return false;

    const item =
        kind === "car"
            ? findCar(id)
            : findWeapon(id);

    if (!item) {

        toast("Item not found.");

        return false;

    }

    if (item.fusion) {

        toast(
            "This item must be obtained through fusion."
        );

        return false;

    }

    if (ownsItem(id, kind)) {

        toast("You already own this item.");

        return false;

    }

    if (player.level < item.level) {

        toast(
            "You need Level " +
            item.level +
            "!"
        );

        return false;

    }

    const price = safeInteger(item.price);

    if (player.money < price) {

        toast(
            "Not enough money! Need $" +
            formatNumber(price)
        );

        return false;

    }

    player.money -= price;

    giveEquipment(id, kind);

    saveGame();

    toast(
        "Purchased " +
        item.name +
        "!"
    );

    if (typeof updateHUD === "function") {

        updateHUD();

    }

    return true;

}


// ============================================================
// 25. QUEST PROGRESS
// ============================================================

function activeQuestId() {

    if (!player || !player.quest) {

        return null;

    }

    return (
        player.quest.mobId ||
        player.quest.id ||
        player.quest.mob ||
        null
    );

}


function startQuest(questId) {

    if (!player) return false;

    const quest = findQuest(questId);

    if (!quest) {

        toast("Quest not found.");

        return false;

    }

    if (player.level < quest.level) {

        toast(
            "You need Level " +
            quest.level +
            " for this quest!"
        );

        return false;

    }

    player.quest = {

        id: quest.id,

        mobId: quest.mobId,

        kills: 0,

        required: quest.requiredKills,

        startedAt: Date.now()

    };

    saveGame();

    selectedQuestId = questId;

    toast(
        "Quest started: " +
        quest.name
    );

    if (typeof updateQuestDisplay === "function") {

        updateQuestDisplay();

    }

    return true;

}


function abandonQuest() {

    if (!player) return;

    player.quest = null;

    selectedQuestId = null;

    saveGame();

    toast("Quest abandoned.");

    if (typeof updateQuestDisplay === "function") {

        updateQuestDisplay();

    }

}


// ============================================================
// 26. COMPLETE QUEST
// ============================================================

function completeQuest() {

    if (!player || !player.quest) {

        return false;

    }

    const id = activeQuestId();

    const quest = findQuest(id);

    if (!quest) {

        player.quest = null;

        saveGame();

        return false;

    }

    const kills = safeInteger(
        player.quest.kills
    );

    if (kills < quest.requiredKills) {

        return false;

    }

    const xpReward = quest.xp;

    const moneyReward = quest.money;

    player.quest = null;

    selectedQuestId = null;

    gainXP(xpReward);

    gainMoney(moneyReward);

    toast(
        "QUEST COMPLETE! +" +
        formatNumber(xpReward) +
        " XP | +$" +
        formatNumber(moneyReward)
    );

    saveGame();

    if (typeof updateQuestDisplay === "function") {

        updateQuestDisplay();

    }

    return true;

}


// ============================================================
// 27. RECORD NPC DEFEAT
// ============================================================

function recordNPCDefeat(mobId) {

    if (!player) return;

    const mob = findMob(mobId);

    if (!mob) return;

    ensureAchievements(player);

    player.achievements.npcKills++;

    if (mob.boss) {

        player.bossKills[mob.id] =
            safeInteger(player.bossKills[mob.id]) + 1;

    }

    // Quest progress only counts the selected NPC.

    if (activeQuestId() === mob.id) {

        player.quest.kills =
            safeInteger(player.quest.kills) + 1;

        const quest = findQuest(mob.id);

        if (quest) {

            if (player.quest.kills >= quest.requiredKills) {

                completeQuest();

            } else {

                toast(
                    "Quest progress: " +
                    player.quest.kills +
                    "/" +
                    quest.requiredKills
                );

            }

        }

    }

    checkTitles();

    saveGame();

}


// ============================================================
// 28. REBIRTH REQUIREMENTS
// ============================================================

function nextRebirthRequirement() {

    if (!player) return null;

    const index = safeInteger(player.rebirths);

    if (index >= MAX_REBIRTHS) {

        return null;

    }

    return REBIRTHS[index] || null;

}


function canRebirth() {

    if (!player) return false;

    const requirement = nextRebirthRequirement();

    if (!requirement) {

        return false;

    }

    return (
        player.level >= requirement.level &&
        player.money >= requirement.money
    );

}


// ============================================================
// 29. REBIRTH
// ============================================================

function performRebirth() {

    if (!player) return false;

    const requirement = nextRebirthRequirement();

    if (!requirement) {

        toast("Maximum rebirth reached!");

        return false;

    }

    if (player.level < requirement.level) {

        toast(
            "You need Level " +
            requirement.level +
            " to rebirth!"
        );

        return false;

    }

    if (player.money < requirement.money) {

        toast(
            "You need $" +
            formatNumber(requirement.money) +
            " to rebirth!"
        );

        return false;

    }

    const confirmed = confirm(
        "REBIRTH " +
        (player.rebirths + 1) +
        "\n\n" +
        "Required Level: " +
        requirement.level +
        "\n" +
        "Required Money: $" +
        formatNumber(requirement.money) +
        "\n\n" +
        "This resets your level, money, stats, " +
        "equipment, inventory, quests, and currencies.\n" +
        "Your rebirth bonuses and title progress stay.\n\n" +
        "Continue?"
    );

    if (!confirmed) {

        return false;

    }

    const username = player.username;

    const country = player.country;

    const religion = player.religion;

    const newRebirthCount =
        player.rebirths + 1;

    // Preserve permanent achievements.

    const oldAchievements =
        cloneData(player.achievements);

    const oldBossKills =
        cloneData(player.bossKills);

    const oldRedeemedCodes =
        [...player.redeemedCodes];

    // Reset gameplay progress.

    const reset = newPlayer(
        username,
        country,
        religion
    );

    reset.rebirths = newRebirthCount;

    reset.achievements = oldAchievements;

    reset.bossKills = oldBossKills;

    reset.redeemedCodes = oldRedeemedCodes;

    // Rebirth resets currencies, including old Bloodrot Coins,
    // as part of the player's confirmed full reset.

    player = reset;

    player.health = maxHealth();

    player.energy = maxEnergy();

    flying = false;

    checkTitles();

    saveGame();

    if (typeof teleportPlayerToIsland === "function") {

        teleportPlayerToIsland("jungle");

    }

    if (typeof refreshPlayerAppearance === "function") {

        refreshPlayerAppearance();

    }

    if (typeof updateHUD === "function") {

        updateHUD();

    }

    toast(
        "REBIRTH " +
        newRebirthCount +
        " COMPLETE!"
    );

    return true;

}


// ============================================================
// 30. TITLE UNLOCKING
// ============================================================

function hasTitle(titleId) {

    if (!player) return false;

    ensureAchievements(player);

    return player.achievements.unlockedTitles.includes(
        titleId
    );

}


function checkTitles() {

    if (!player) return;

    ensureAchievements(player);

    const achievements = player.achievements;

    for (const title of TITLES) {

        if (hasTitle(title.id)) {

            continue;

        }

        let unlocked = false;

        if (title.boss) {

            unlocked =
                safeInteger(player.bossKills[title.boss]) > 0;

        } else if (title.stat === "rebirths") {

            unlocked =
                player.rebirths >= title.goal;

        } else if (title.stat === "level") {

            unlocked =
                player.level >= title.goal;

        } else if (
            title.stat &&
            Object.prototype.hasOwnProperty.call(
                achievements,
                title.stat
            )
        ) {

            unlocked =
                safeNumber(achievements[title.stat]) >=
                safeNumber(title.goal);

        } else if (title.id === "fusion") {

            unlocked = FUSIONS.every(
                recipe =>
                    achievements.fusionsEver.includes(
                        recipe.id
                    )
            );

        }

        if (unlocked) {

            achievements.unlockedTitles.push(
                title.id
            );

            toast(
                "🏅 TITLE UNLOCKED: " +
                title.name
            );

        }

    }

}


function equipTitle(titleId) {

    if (!player) return false;

    if (titleId === null) {

        player.achievements.equippedTitle = null;

        saveGame();

        return true;

    }

    const title = TITLES.find(
        item => item.id === titleId
    );

    if (!title) {

        return false;

    }

    if (!hasTitle(titleId)) {

        toast("Title not unlocked.");

        return false;

    }

    player.achievements.equippedTitle = titleId;

    saveGame();

    toast(
        "Equipped title: " +
        title.name
    );

    return true;

}


// ============================================================
// 31. REDEEM CODES
// ============================================================

function redeemCode(input) {

    if (!player) {

        return {
            success:false,
            message:"Sign in first."
        };

    }

    const code = String(input || "")
        .trim()
        .toUpperCase();

    if (!code) {

        return {
            success:false,
            message:"Enter a code."
        };

    }

    const reward = REDEEM_CODES[code];

    if (!reward) {

        return {
            success:false,
            message:"Invalid code."
        };

    }

    if (player.redeemedCodes.includes(code)) {

        return {
            success:false,
            message:"You already redeemed this code."
        };

    }

    // Mark the code as redeemed only after validation.

    switch (reward.type) {

        case "snowflakes":

            addSnowflakes(reward.amount);

            break;

        case "candyCoins":

            addCandyCoins(reward.amount);

            break;

        case "money":

            gainMoney(reward.amount);

            break;

        case "xp":

            gainXP(reward.amount);

            break;

        case "speedBoost":

            player.boosts.speed = Math.max(
                Date.now(),
                safeNumber(player.boosts.speed)
            ) + reward.duration;

            break;

        default:

            return {
                success:false,
                message:"Unsupported code reward."
            };

    }

    player.redeemedCodes.push(code);

    saveGame();

    toast(reward.message);

    if (typeof updateHUD === "function") {

        updateHUD();

    }

    return {

        success:true,

        message:reward.message

    };

}


// ============================================================
// 32. NEAREST ISLAND
// ============================================================

function nearestIslandForPoint(x, z) {

    let nearest = null;

    let nearestDistance = Infinity;

    for (const island of ISLANDS) {

        const dx = x - island.x;

        const dz = z - island.z;

        const d = Math.hypot(dx, dz);

        if (d < nearestDistance) {

            nearestDistance = d;

            nearest = island;

        }

    }

    if (!nearest) {

        return null;

    }

    return {

        island: nearest,

        distance: nearestDistance

    };

}


function currentIsland() {

    if (!player) {

        return ISLANDS[0];

    }

    const result = nearestIslandForPoint(
        player.x,
        player.z
    );

    return result
        ? result.island
        : ISLANDS[0];

}


// ============================================================
// 2. THREE.JS CHECK
// ============================================================

function checkThreeJS() {

    if (typeof THREE === "undefined") {

        const message =
            "Three.js could not load. Check the Three.js script in Part 1.";

        console.error(message);

        const errorBox = $("error");

        if (errorBox) {

            errorBox.classList.remove("hidden");

        }

        const errorText = $("errorText");

        if (errorText) {

            errorText.textContent = message;

        }

        return false;

    }

    return true;

}


// ============================================================
// 3. MATERIAL HELPERS
// ============================================================

function worldMaterial(color, options = {}) {

    return new THREE.MeshStandardMaterial({

        color: color,

        roughness: options.roughness ?? 0.78,

        metalness: options.metalness ?? 0,

        emissive: options.emissive ?? 0x000000,

        emissiveIntensity:
            options.emissiveIntensity ?? 0,

        transparent:
            options.transparent ?? false,

        opacity: options.opacity ?? 1,

        flatShading:
            options.flatShading ?? false

    });

}


function makeBox(
    width,
    height,
    depth,
    color,
    x = 0,
    y = 0,
    z = 0,
    parent = scene
) {

    const geometry = new THREE.BoxGeometry(
        width,
        height,
        depth
    );

    const material = worldMaterial(color);

    const mesh = new THREE.Mesh(
        geometry,
        material
    );

    mesh.position.set(x, y, z);

    mesh.castShadow = true;
    mesh.receiveShadow = true;

    parent.add(mesh);

    return mesh;

}


function makeSphere(
    radius,
    color,
    x = 0,
    y = 0,
    z = 0,
    parent = scene,
    widthSegments = 16,
    heightSegments = 12
) {

    const mesh = new THREE.Mesh(

        new THREE.SphereGeometry(
            radius,
            widthSegments,
            heightSegments
        ),

        worldMaterial(color)

    );

    mesh.position.set(x, y, z);

    mesh.castShadow = true;

    parent.add(mesh);

    return mesh;

}


function makeCylinder(
    radiusTop,
    radiusBottom,
    height,
    color,
    x = 0,
    y = 0,
    z = 0,
    parent = scene,
    sides = 12
) {

    const mesh = new THREE.Mesh(

        new THREE.CylinderGeometry(
            radiusTop,
            radiusBottom,
            height,
            sides
        ),

        worldMaterial(color)

    );

    mesh.position.set(x, y, z);

    mesh.castShadow = true;

    parent.add(mesh);

    return mesh;

}


function makeCone(
    radius,
    height,
    color,
    x,
    y,
    z,
    parent = scene,
    sides = 8
) {

    const mesh = new THREE.Mesh(

        new THREE.ConeGeometry(
            radius,
            height,
            sides
        ),

        worldMaterial(color)

    );

    mesh.position.set(x, y, z);

    mesh.castShadow = true;

    parent.add(mesh);

    return mesh;

}


// ============================================================
// 4. RANDOM SCENERY HELPERS
// ============================================================

function seededRandom(seed) {

    let value = seed >>> 0;

    return function() {

        value += 0x6D2B79F5;

        let t = value;

        t = Math.imul(
            t ^ (t >>> 15),
            t | 1
        );

        t ^= t + Math.imul(
            t ^ (t >>> 7),
            t | 61
        );

        return (
            (t ^ (t >>> 14)) >>> 0
        ) / 4294967296;

    };

}


function islandRandom(island) {

    let seed = 2166136261;

    for (const char of island.id) {

        seed ^= char.charCodeAt(0);

        seed = Math.imul(
            seed,
            16777619
        );

    }

    return seededRandom(seed);

}


function randomIslandSpot(island, random, margin = 45) {

    const half = ISLAND_HALF - margin;

    return {

        x: (random() * 2 - 1) * half,

        z: (random() * 2 - 1) * half

    };

}


// ============================================================
// 5. LIGHTING AND SKY
// ============================================================

function createWorldLighting() {

    const ambient = new THREE.HemisphereLight(
        0xd4f3ff,
        0x344c48,
        2.1
    );

    scene.add(ambient);

    const sunlight = new THREE.DirectionalLight(
        0xfff4dc,
        2.5
    );

    sunlight.position.set(
        -250,
        500,
        170
    );

    sunlight.castShadow = true;

    sunlight.shadow.mapSize.set(
        2048,
        2048
    );

    sunlight.shadow.camera.left = -650;
    sunlight.shadow.camera.right = 650;
    sunlight.shadow.camera.top = 650;
    sunlight.shadow.camera.bottom = -650;

    sunlight.shadow.normalBias = 0.04;

    scene.add(sunlight);

    decorativeLights.push(sunlight);

}


// ============================================================
// 6. OCEAN
// ============================================================

function createOcean() {

    const geometry = new THREE.PlaneGeometry(
        14000,
        6000,
        1,
        1
    );

    const material = new THREE.MeshStandardMaterial({

        color: 0x148bcb,

        roughness: 0.32,

        metalness: 0.12,

        transparent: true,

        opacity: 0.91

    });

    oceanMesh = new THREE.Mesh(
        geometry,
        material
    );

    oceanMesh.rotation.x = -Math.PI / 2;

    oceanMesh.position.set(
        3800,
        WORLD_WATER_LEVEL,
        0
    );

    oceanMesh.receiveShadow = true;

    scene.add(oceanMesh);

    // Ocean depth beneath the visible surface.

    makeBox(
        14000,
        8,
        6000,
        0x09618f,
        3800,
        -5,
        0
    );

}


// ============================================================
// 7. ISLAND BASES
// ============================================================

function createIslandBase(island) {

    const group = new THREE.Group();

    group.name = "Island_" + island.id;

    group.position.set(
        island.x,
        0,
        island.z
    );

    scene.add(group);

    islandGroups.set(
        island.id,
        group
    );

    // Rock underside.

    makeBox(
        ISLAND_SIZE + 30,
        17,
        ISLAND_SIZE + 30,
        0x665e50,
        0,
        -7,
        0,
        group
    );

    // Main island ground.

    makeBox(
        ISLAND_SIZE,
        5,
        ISLAND_SIZE,
        island.color,
        0,
        0,
        0,
        group
    );

    // Beach edges.

    const sandColor =
        island.environment === "snow"
            ? 0xeaf9ff
            : 0xe3c98a;

    const borderThickness = 16;

    makeBox(
        ISLAND_SIZE + 18,
        1.2,
        borderThickness,
        sandColor,
        0,
        2,
        -ISLAND_HALF,
        group
    );

    makeBox(
        ISLAND_SIZE + 18,
        1.2,
        borderThickness,
        sandColor,
        0,
        2,
        ISLAND_HALF,
        group
    );

    makeBox(
        borderThickness,
        1.2,
        ISLAND_SIZE,
        sandColor,
        -ISLAND_HALF,
        2,
        0,
        group
    );

    makeBox(
        borderThickness,
        1.2,
        ISLAND_SIZE,
        sandColor,
        ISLAND_HALF,
        2,
        0,
        group
    );

    return group;

}


// ============================================================
// 8. JUNGLE TREES
// ============================================================

function createJungleTree(
    parent,
    x,
    z,
    scale = 1
) {

    const trunkHeight = 12 * scale;

    makeCylinder(
        1.3 * scale,
        1.8 * scale,
        trunkHeight,
        0x79502d,
        x,
        2.5 + trunkHeight / 2,
        z,
        parent
    );

    makeSphere(
        7 * scale,
        0x268a36,
        x,
        trunkHeight + 3,
        z,
        parent
    );

    makeSphere(
        5 * scale,
        0x3ca748,
        x - 3 * scale,
        trunkHeight + 5,
        z,
        parent
    );

    makeSphere(
        5 * scale,
        0x259e3e,
        x + 3 * scale,
        trunkHeight + 4,
        z,
        parent
    );

}


// ============================================================
// 9. BENCHES AND CHILLING AREAS
// ============================================================

function createBench(parent, x, z, rotation = 0) {

    const group = new THREE.Group();

    group.position.set(x, 2.5, z);

    group.rotation.y = rotation;

    parent.add(group);

    makeBox(
        8,
        0.8,
        2.5,
        0x8a572c,
        0,
        3,
        0,
        group
    );

    makeBox(
        8,
        3.4,
        0.7,
        0x8a572c,
        0,
        5,
        1.3,
        group
    );

    makeBox(
        0.7,
        3,
        0.7,
        0x464646,
        -3,
        1.5,
        0,
        group
    );

    makeBox(
        0.7,
        3,
        0.7,
        0x464646,
        3,
        1.5,
        0,
        group
    );

    return group;

}


// ============================================================
// 10. SNOW TREES
// ============================================================

function createSnowTree(
    parent,
    x,
    z,
    scale = 1
) {

    makeCylinder(
        1.5 * scale,
        2 * scale,
        9 * scale,
        0x6c5143,
        x,
        7 * scale,
        z,
        parent
    );

    makeCone(
        7 * scale,
        13 * scale,
        0xc4f4ff,
        x,
        14 * scale,
        z,
        parent
    );

    makeCone(
        5.5 * scale,
        11 * scale,
        0xeafaff,
        x,
        19 * scale,
        z,
        parent
    );

    makeCone(
        4 * scale,
        9 * scale,
        0xffffff,
        x,
        24 * scale,
        z,
        parent
    );

}


// ============================================================
// 11. PALM TREES
// ============================================================

function createPalmTree(
    parent,
    x,
    z,
    scale = 1
) {

    makeCylinder(
        1.3 * scale,
        1.9 * scale,
        15 * scale,
        0x947044,
        x,
        10 * scale,
        z,
        parent
    );

    for (let i = 0; i < 6; i++) {

        const angle = i / 6 * Math.PI * 2;

        const leaf = makeBox(
            12 * scale,
            0.5 * scale,
            3 * scale,
            0x289d50,
            x + Math.cos(angle) * 5 * scale,
            18 * scale,
            z + Math.sin(angle) * 5 * scale,
            parent
        );

        leaf.rotation.y = -angle;

        leaf.rotation.z =
            Math.sin(angle) * 0.16;

    }

}


// ============================================================
// 12. SNOWMAN DECORATION
// ============================================================

function createDecorativeSnowman(
    parent,
    x,
    z
) {

    makeSphere(
        5,
        0xf5ffff,
        x,
        7,
        z,
        parent
    );

    makeSphere(
        3.4,
        0xffffff,
        x,
        14,
        z,
        parent
    );

    makeSphere(
        0.45,
        0x111111,
        x - 1.2,
        14.8,
        z - 3,
        parent
    );

    makeSphere(
        0.45,
        0x111111,
        x + 1.2,
        14.8,
        z - 3,
        parent
    );

    const nose = makeCone(
        0.7,
        3.5,
        0xff8b22,
        x,
        14,
        z - 3.8,
        parent
    );

    nose.rotation.x = -Math.PI / 2;

    makeCylinder(
        2.5,
        2.5,
        1,
        0x171717,
        x,
        18.1,
        z,
        parent
    );

    makeCylinder(
        1.7,
        1.7,
        3.8,
        0x171717,
        x,
        20.3,
        z,
        parent
    );

}


// ============================================================
// 13. WINTER PRESENTS
// ============================================================

function createWinterPresent(
    parent,
    x,
    z,
    color = 0xf33d5c,
    size = 5
) {

    makeBox(
        size,
        size,
        size,
        color,
        x,
        2.5 + size / 2,
        z,
        parent
    );

    makeBox(
        size + 0.1,
        size + 0.1,
        size * 0.18,
        0xffe18b,
        x,
        2.5 + size / 2,
        z,
        parent
    );

    makeBox(
        size * 0.18,
        size + 0.1,
        size + 0.1,
        0xffe18b,
        x,
        2.5 + size / 2,
        z,
        parent
    );

}


// ============================================================
// 14. WINTER DECORATIONS
// ============================================================

function decorateWinterIsland(
    parent,
    island,
    random
) {

    // Winter decorations remain visible
    // even when no event is active.

    for (let i = 0; i < 16; i++) {

        const spot = randomIslandSpot(
            island,
            random,
            70
        );

        createSnowTree(
            parent,
            spot.x,
            spot.z,
            0.7 + random() * 0.7
        );

    }

    for (let i = 0; i < 8; i++) {

        const spot = randomIslandSpot(
            island,
            random,
            75
        );

        createWinterPresent(
            parent,
            spot.x,
            spot.z,
            [
                0xf04466,
                0x37b7ff,
                0x8b5eff,
                0x34c878
            ][i % 4],
            4 + random() * 3
        );

    }

    createDecorativeSnowman(
        parent,
        -34,
        -30
    );

    createDecorativeSnowman(
        parent,
        39,
        -35
    );

}


// ============================================================
// 15. VOLCANOES
// ============================================================

function createVolcano(
    parent,
    x,
    z,
    scale = 1
) {

    const mountain = makeCone(
        35 * scale,
        65 * scale,
        0x493b35,
        x,
        35 * scale,
        z,
        parent,
        10
    );

    mountain.rotation.y = 0.2;

    makeCylinder(
        7 * scale,
        7 * scale,
        1.5 * scale,
        0xff4c10,
        x,
        68 * scale,
        z,
        parent
    );

    const glow = new THREE.PointLight(
        0xff4b16,
        2,
        90
    );

    glow.position.set(
        x,
        72 * scale,
        z
    );

    parent.add(glow);

}


// ============================================================
// 16. CYBER BUILDINGS
// ============================================================

function createCyberBuilding(
    parent,
    x,
    z,
    height,
    color
) {

    const width = 18;

    const depth = 18;

    makeBox(
        width,
        height,
        depth,
        color,
        x,
        2.5 + height / 2,
        z,
        parent
    );

    const floorCount = Math.max(
        2,
        Math.floor(height / 9)
    );

    for (let floor = 0; floor < floorCount; floor++) {

        const y = 7 + floor * 9;

        for (let column = -1; column <= 1; column++) {

            makeBox(
                3,
                4,
                0.3,
                0x66eaff,
                x + column * 5,
                y,
                z - depth / 2 - 0.2,
                parent
            );

        }

    }

    makeBox(
        width + 1,
        1,
        depth + 1,
        0x3deaff,
        x,
        2.5 + height,
        z,
        parent
    );

}


// ============================================================
// 17. ANCIENT PYRAMIDS
// ============================================================

function createPyramid(
    parent,
    x,
    z,
    scale = 1
) {

    const pyramid = makeCone(
        32 * scale,
        42 * scale,
        0xe3bc75,
        x,
        2.5 + 21 * scale,
        z,
        parent,
        4
    );

    pyramid.rotation.y = Math.PI / 4;

    makeBox(
        34 * scale,
        3 * scale,
        34 * scale,
        0xae7b43,
        x,
        2.5,
        z,
        parent
    );

}


// ============================================================
// 18. CELESTIAL BUILDINGS
// ============================================================

function createCelestialTower(
    parent,
    x,
    z,
    height = 55
) {

    makeCylinder(
        8,
        11,
        height,
        0xe8e3ff,
        x,
        2.5 + height / 2,
        z,
        parent,
        12
    );

    makeCone(
        14,
        22,
        0xb7a5ff,
        x,
        height + 13,
        z,
        parent,
        12
    );

    const light = new THREE.PointLight(
        0xd4b9ff,
        1.5,
        65
    );

    light.position.set(
        x,
        height + 18,
        z
    );

    parent.add(light);

}


// ============================================================
// 19. OCEAN CORAL
// ============================================================

function createCoral(
    parent,
    x,
    z,
    color
) {

    makeCylinder(
        1.8,
        2.2,
        9,
        color,
        x,
        7,
        z,
        parent,
        7
    );

    for (let i = 0; i < 4; i++) {

        const angle = i * Math.PI / 2;

        const branch = makeCylinder(
            0.8,
            1.1,
            6,
            color,
            x + Math.cos(angle) * 3,
            11,
            z + Math.sin(angle) * 3,
            parent,
            6
        );

        branch.rotation.z =
            Math.cos(angle) * 0.65;

        branch.rotation.x =
            Math.sin(angle) * 0.65;

    }

}


// ============================================================
// 20. ISLAND SCENERY
// ============================================================

function decorateIsland(island) {

    const parent = islandGroups.get(
        island.id
    );

    if (!parent) return;

    const random = islandRandom(island);

    if (island.id === "jungle") {

        for (let i = 0; i < 25; i++) {

            const spot = randomIslandSpot(
                island,
                random,
                35
            );

            createJungleTree(
                parent,
                spot.x,
                spot.z,
                0.8 + random() * 0.8
            );

        }

    }

    if (island.id === "benge") {

        for (let i = 0; i < 20; i++) {

            const spot = randomIslandSpot(
                island,
                random,
                50
            );

            createPalmTree(
                parent,
                spot.x,
                spot.z,
                0.8 + random() * 0.6
            );

        }

    }

    if (island.id === "ice") {

        decorateWinterIsland(
            parent,
            island,
            random
        );

    }

    if (island.id === "volcano") {

        createVolcano(
            parent,
            -160,
            -140,
            1.1
        );

        createVolcano(
            parent,
            155,
            110,
            0.8
        );

        for (let i = 0; i < 15; i++) {

            const spot = randomIslandSpot(
                island,
                random
            );

            makeBox(
                6,
                1,
                6,
                0xff5219,
                spot.x,
                3,
                spot.z,
                parent
            );

        }

    }

    if (island.id === "sky") {

        for (let i = 0; i < 14; i++) {

            const spot = randomIslandSpot(
                island,
                random
            );

            makeSphere(
                5 + random() * 7,
                0xe8fbff,
                spot.x,
                10 + random() * 25,
                spot.z,
                parent
            );

        }

    }

    if (island.id === "galaxy") {

        for (let i = 0; i < 22; i++) {

            const spot = randomIslandSpot(
                island,
                random
            );

            const crystal = makeCone(
                3 + random() * 4,
                10 + random() * 15,
                i % 2 === 0
                    ? 0xa56dff
                    : 0x59dcff,
                spot.x,
                9,
                spot.z,
                parent,
                6
            );

            crystal.rotation.z =
                random() * 0.35;

        }

    }

    if (island.id === "middle") {

        // Peaceful winter hub.
        // No NPC enemies spawn here.

        decorateWinterIsland(
            parent,
            island,
            random
        );

        for (let i = 0; i < 10; i++) {

            createBench(
                parent,
                -160 + (i % 5) * 80,
                -150 + Math.floor(i / 5) * 280,
                i < 5 ? 0 : Math.PI
            );

        }

        makeCylinder(
            25,
            27,
            2,
            0xbff8ff,
            0,
            3,
            0,
            parent
        );

        makeCylinder(
            17,
            17,
            1.5,
            0x3cbfff,
            0,
            5,
            0,
            parent
        );

        makeSphere(
            8,
            0xc6f8ff,
            0,
            15,
            0,
            parent
        );

    }

    if (island.id === "ocean") {

        for (let i = 0; i < 30; i++) {

            const spot = randomIslandSpot(
                island,
                random
            );

            createCoral(
                parent,
                spot.x,
                spot.z,
                [
                    0xff6f98,
                    0x37d6d1,
                    0xa75dff
                ][i % 3]
            );

        }

        for (let i = 0; i < 8; i++) {

            const spot = randomIslandSpot(
                island,
                random,
                60
            );

            makeSphere(
                3 + random() * 3,
                0xbefaff,
                spot.x,
                8 + random() * 12,
                spot.z,
                parent
            );

        }

    }

    if (island.id === "ancientDesert") {

        createPyramid(
            parent,
            -150,
            -120,
            1.2
        );

        createPyramid(
            parent,
            170,
            140,
            0.9
        );

        for (let i = 0; i < 15; i++) {

            const spot = randomIslandSpot(
                island,
                random,
                50
            );

            makeCylinder(
                3,
                5,
                7 + random() * 10,
                0xcba16a,
                spot.x,
                7,
                spot.z,
                parent,
                8
            );

        }

    }

    if (island.id === "cyber") {

        for (let i = 0; i < 20; i++) {

            const spot = randomIslandSpot(
                island,
                random,
                60
            );

            createCyberBuilding(
                parent,
                spot.x,
                spot.z,
                25 + random() * 65,
                [
                    0x273763,
                    0x394b87,
                    0x4b3988
                ][i % 3]
            );

        }

    }

    if (island.id === "celestial") {

        for (let i = 0; i < 12; i++) {

            const spot = randomIslandSpot(
                island,
                random,
                55
            );

            createCelestialTower(
                parent,
                spot.x,
                spot.z,
                35 + random() * 45
            );

        }

        for (let i = 0; i < 15; i++) {

            const spot = randomIslandSpot(
                island,
                random
            );

            makeSphere(
                4 + random() * 4,
                0xf3eaff,
                spot.x,
                15 + random() * 20,
                spot.z,
                parent
            );

        }

    }

}


// ============================================================
// 21. WINTER DECORATIONS ON ALL ISLANDS
// ============================================================

function addWorldwideWinterDecorations() {

    for (const island of ISLANDS) {

        if (island.id === "ice" ||
            island.id === "middle") {

            continue;

        }

        const parent = islandGroups.get(
            island.id
        );

        if (!parent) continue;

        const random = islandRandom({
            id: island.id + "_winter"
        });

        for (let i = 0; i < 5; i++) {

            const spot = randomIslandSpot(
                island,
                random,
                80
            );

            createWinterPresent(
                parent,
                spot.x,
                spot.z,
                [
                    0xf4475f,
                    0x369bff,
                    0x32bd83
                ][i % 3],
                4
            );

        }

        createSnowTree(
            parent,
            -270,
            -270,
            1
        );

        createSnowTree(
            parent,
            270,
            270,
            1
        );

    }

}


// ============================================================
// 22. CREATE ALL ISLANDS
// ============================================================

function createAllIslands() {

    for (const island of ISLANDS) {

        createIslandBase(island);

    }

    for (const island of ISLANDS) {

        decorateIsland(island);

    }

    addWorldwideWinterDecorations();

}


// ============================================================
// 23. PLAYER AVATAR
// ============================================================

function createPlayerAvatar() {

    const root = new THREE.Group();

    root.name = "PlayerRoot";

    root.position.set(
        player ? player.x : PLAYER_START_X,
        player ? player.y : PLAYER_START_HEIGHT,
        player ? player.z : PLAYER_START_Z
    );

    scene.add(root);

    const bodyGroup = new THREE.Group();

    root.add(bodyGroup);

    // Torso.

    const body = makeBox(
        3.4,
        4,
        1.8,
        0x1680d6,
        0,
        4.9,
        0,
        bodyGroup
    );

    // Head.

    const head = makeSphere(
        1.45,
        0xe9bf96,
        0,
        8.6,
        0,
        bodyGroup
    );

    // Hair.

    const hair = makeSphere(
        1.5,
        0x30251f,
        0,
        9.2,
        0.1,
        bodyGroup
    );

    hair.scale.set(
        1,
        0.45,
        1
    );

    // Face points forward in local -Z.

    makeSphere(
        0.14,
        0x171717,
        -0.48,
        8.65,
        -1.31,
        bodyGroup,
        8,
        6
    );

    makeSphere(
        0.14,
        0x171717,
        0.48,
        8.65,
        -1.31,
        bodyGroup,
        8,
        6
    );

    // Moving arms.

    const leftArmPivot = new THREE.Group();

    leftArmPivot.position.set(
        -2.3,
        6.5,
        0
    );

    bodyGroup.add(leftArmPivot);

    const leftArm = makeBox(
        1.15,
        3.6,
        1.35,
        0x1680d6,
        0,
        -1.8,
        0,
        leftArmPivot
    );

    const rightArmPivot = new THREE.Group();

    rightArmPivot.position.set(
        2.3,
        6.5,
        0
    );

    bodyGroup.add(rightArmPivot);

    const rightArm = makeBox(
        1.15,
        3.6,
        1.35,
        0x1680d6,
        0,
        -1.8,
        0,
        rightArmPivot
    );

    // Legs are below the torso.
    // The torso will not cover the legs.

    const leftLegPivot = new THREE.Group();

    leftLegPivot.position.set(
        -0.85,
        3.1,
        0
    );

    bodyGroup.add(leftLegPivot);

    const leftLeg = makeBox(
        1.45,
        3,
        1.5,
        0x253d79,
        0,
        -1.5,
        0,
        leftLegPivot
    );

    const rightLegPivot = new THREE.Group();

    rightLegPivot.position.set(
        0.85,
        3.1,
        0
    );

    bodyGroup.add(rightLegPivot);

    const rightLeg = makeBox(
        1.45,
        3,
        1.5,
        0x253d79,
        0,
        -1.5,
        0,
        rightLegPivot
    );

    // Shoes.

    makeBox(
        1.55,
        0.6,
        2.2,
        0x202329,
        0,
        -2.8,
        -0.3,
        leftLegPivot
    );

    makeBox(
        1.55,
        0.6,
        2.2,
        0x202329,
        0,
        -2.8,
        -0.3,
        rightLegPivot
    );

    const carGroup = new THREE.Group();

    carGroup.visible = false;

    root.add(carGroup);

    playerRig = {

        root,

        bodyGroup,

        body,

        head,

        hair,

        leftArm,

        rightArm,

        leftArmPivot,

        rightArmPivot,

        leftLegPivot,

        rightLegPivot,

        leftLeg,

        rightLeg,

        carGroup

    };

    playerModel = root;

    refreshPlayerAppearance();

    return root;

}


// ============================================================
// 24. 3D CAR MODELS
// ============================================================

function buildCarModel(car) {

    const group = new THREE.Group();

    const color =
        car.color !== undefined
            ? car.color
            : 0x248de1;

    const name = car.id.toLowerCase();

    const isBus =
        name.includes("rus") ||
        name.includes("bus");

    const isTruck =
        name.includes("truck") ||
        name.includes("slap") ||
        name.includes("fire");

    const isAirplane =
        Boolean(car.flying) ||
        name.includes("flyer") ||
        name.includes("jet");

    const bodyLength =
        isBus ? 14 :
        isTruck ? 11 :
        9;

    const bodyHeight =
        isBus ? 5 :
        isTruck ? 3.5 :
        2.4;

    makeBox(
        5.5,
        bodyHeight,
        bodyLength,
        color,
        0,
        3.1,
        0,
        group
    );

    // Windscreen.

    makeBox(
        4.5,
        1.7,
        0.2,
        0x8fe9ff,
        0,
        4.5,
        -bodyLength / 2 - 0.1,
        group
    );

    // Windows.

    for (const side of [-1, 1]) {

        const window = makeBox(
            0.15,
            1.3,
            bodyLength * 0.5,
            0x9fd9ff,
            side * 2.83,
            4.5,
            0,
            group
        );

        window.material = worldMaterial(
            0x9fd9ff,
            {
                metalness:0.2,
                roughness:0.1
            }
        );

    }

    if (isAirplane) {

        // Wide airplane wings.

        makeBox(
            19,
            0.5,
            3.5,
            color,
            0,
            3,
            0,
            group
        );

        // Tail wing.

        makeBox(
            8,
            0.5,
            1.5,
            color,
            0,
            4,
            bodyLength / 2 - 1,
            group
        );

        // Vertical fin.

        makeBox(
            0.6,
            4,
            2.5,
            color,
            0,
            5.7,
            bodyLength / 2 - 1,
            group
        );

    } else {

        // Wheels.

        for (const side of [-1, 1]) {

            for (const end of [-1, 1]) {

                const wheel = makeCylinder(
                    1.5,
                    1.5,
                    0.8,
                    0x191b21,
                    side * 3,
                    1.6,
                    end * (bodyLength * 0.3),
                    group,
                    12
                );

                wheel.rotation.z = Math.PI / 2;

                const hub = makeCylinder(
                    0.8,
                    0.8,
                    0.85,
                    0xadb5be,
                    side * 3,
                    1.6,
                    end * (bodyLength * 0.3),
                    group,
                    12
                );

                hub.rotation.z = Math.PI / 2;

            }

        }

    }

    // Front headlights.

    makeBox(
        1,
        0.7,
        0.2,
        0xffffcf,
        -1.8,
        2.5,
        -bodyLength / 2 - 0.2,
        group
    );

    makeBox(
        1,
        0.7,
        0.2,
        0xffffcf,
        1.8,
        2.5,
        -bodyLength / 2 - 0.2,
        group
    );

    return group;

}


// ============================================================
// 25. PLAYER APPEARANCE
// ============================================================

function refreshPlayerAppearance() {

    if (!playerRig || !player) return;

    const car = findCar(player.car);

    const hasCar = Boolean(car);

    playerRig.bodyGroup.visible = !hasCar;

    playerRig.carGroup.visible = hasCar;

    // Remove the previous car geometry.

    while (playerRig.carGroup.children.length > 0) {

        const previous = playerRig.carGroup.children[0];

        playerRig.carGroup.remove(previous);

        previous.traverse(object => {

            if (object.geometry) {

                object.geometry.dispose();

            }

            if (object.material) {

                if (Array.isArray(object.material)) {

                    object.material.forEach(
                        material => material.dispose()
                    );

                } else {

                    object.material.dispose();

                }

            }

        });

    }

    if (hasCar) {

        const model = buildCarModel(car);

        playerRig.carGroup.add(model);

    }

}


// ============================================================
// 26. GAMEPLAY ACTIVE
// ============================================================

function gameplayActive() {

    return Boolean(
        playing &&
        player &&
        playerRig &&
        worldReady
    );

}


// ============================================================
// 27. KEYBOARD DETECTION
// ============================================================

function pressed(...names) {

    for (const name of names) {

        if (keys[String(name).toLowerCase()]) {

            return true;

        }

    }

    return false;

}


// ============================================================
// 28. MOVEMENT DIRECTION
// ============================================================

function movementDirection() {

    const direction = new THREE.Vector3();

    let forward = 0;
    let sideways = 0;

    // W = forward
    // S = backward
    // A = left
    // D = right

    if (pressed("w", "arrowup")) {

        forward += 1;

    }

    if (pressed("s", "arrowdown")) {

        forward -= 1;

    }

    if (pressed("a", "arrowleft")) {

        sideways -= 1;

    }

    if (pressed("d", "arrowright")) {

        sideways += 1;

    }

    if (!forward && !sideways) {

        return direction;

    }

    const forwardVector = new THREE.Vector3(

        -Math.sin(cameraYaw),

        0,

        -Math.cos(cameraYaw)

    );

    const rightVector = new THREE.Vector3(

        Math.cos(cameraYaw),

        0,

        -Math.sin(cameraYaw)

    );

    direction.addScaledVector(
        forwardVector,
        forward
    );

    direction.addScaledVector(
        rightVector,
        sideways
    );

    direction.normalize();

    return direction;

}


// ============================================================
// 29. PLAYER SPEED
// ============================================================

function activeCar() {

    if (!player) return null;

    return findCar(player.car);

}


function playerSpeed() {

    const car = activeCar();

    let speed = PLAYER_WALK_SPEED;

    if (car) {

        speed = safeNumber(
            car.speed,
            PLAYER_RUN_SPEED
        );

    }

    if (pressed("shift")) {

        speed *= 1.35;

    }

    if (player?.stats) {

        speed *= (
            1 +
            safeNumber(player.stats.cars) * 0.004
        );

    }

    if (boosted("speed")) {

        speed *= 1.5;

    }

    return Math.min(
        speed,
        PLAYER_MAX_SPEED
    );

}


// ============================================================
// 30. FLYING
// ============================================================

function canFly() {

    const car = activeCar();

    if (!car) return false;

    const flyingCars = [

        "flyer",

        "flytruck",

        "frostFlyer",

        "blizzardJet",

        "frostDragonCar",

        "frozenGalaxyRacer",

        "frostDragonRider"

    ];

    return Boolean(
        car.flying ||
        flyingCars.includes(car.id)
    );

}


function toggleFlying() {

    if (!gameplayActive()) return;

    if (!canFly()) {

        toast("Equip a flying car first!");

        return;

    }

    playerFlying = !playerFlying;

    flying = playerFlying;

    if (playerFlying) {

        playerVelocityY = 0;

        toast("✈️ Flying enabled!");

    } else {

        toast("🛬 Flying disabled!");

    }

}


// ============================================================
// 31. JUMP
// ============================================================

function jumpPlayer() {

    if (!gameplayActive()) return;

    if (!playerGrounded || playerFlying) {

        return;

    }

    playerVelocityY = PLAYER_JUMP_POWER;

    playerGrounded = false;

}


// ============================================================
// 32. DASH
// ============================================================

function performDash() {

    if (!gameplayActive()) return;

    const now = performance.now() / 1000;

    if (now - lastDashTime <
        PLAYER_DASH_COOLDOWN) {

        return;

    }

    lastDashTime = now;

    dashDirection.copy(
        movementDirection()
    );

    if (dashDirection.lengthSq() < 0.01) {

        dashDirection.set(

            -Math.sin(cameraYaw),

            0,

            -Math.cos(cameraYaw)

        );

    }

    dashRemaining = PLAYER_DASH_DURATION;

    if (typeof makeDashEffect === "function") {

        makeDashEffect();

    }

}


// ============================================================
// 33. GROUND CHECK
// ============================================================

function playerOnLand() {

    if (!playerRig) return false;

    const position = playerRig.root.position;

    const result = nearestIslandForPoint(
        position.x,
        position.z
    );

    if (!result) return false;

    const dx = Math.abs(
        position.x - result.island.x
    );

    const dz = Math.abs(
        position.z - result.island.z
    );

    return (
        dx < ISLAND_HALF - 5 &&
        dz < ISLAND_HALF - 5
    );

}


// ============================================================
// 34. PLAYER MOVEMENT
// ============================================================

function movePlayer(dt) {

    if (!gameplayActive()) return;

    dt = Math.min(dt, 0.05);

    const position = playerRig.root.position;

    const direction = movementDirection();

    playerMoving =
        direction.lengthSq() > 0.01;

    playerRunning =
        playerMoving && pressed("shift");

    const movement = direction.clone();

    if (dashRemaining > 0) {

        movement.copy(dashDirection);

        position.addScaledVector(

            movement,

            PLAYER_DASH_SPEED * dt

        );

        dashRemaining = Math.max(
            0,
            dashRemaining - dt
        );

    } else if (playerMoving) {

        position.addScaledVector(

            movement,

            playerSpeed() * dt

        );

    }

    // VERTICAL MOVEMENT

    if (playerFlying) {

        let vertical = 0;

        if (pressed(" ", "space")) {

            vertical += 1;

        }

        if (
            pressed(
                "control",
                "controlleft",
                "controlright"
            )
        ) {

            vertical -= 1;

        }

        position.y += vertical * 35 * dt;

        position.y = Math.max(
            PLAYER_START_HEIGHT,
            position.y
        );

    } else {

        playerVelocityY -= PLAYER_GRAVITY * dt;

        position.y += playerVelocityY * dt;

        const floorY = playerOnLand()
            ? WORLD_GROUND_LEVEL
            : 1.3;

        if (position.y <= floorY) {

            position.y = floorY;

            playerVelocityY = 0;

            playerGrounded = true;

        } else {

            playerGrounded = false;

        }

    }

    // FACE THE DIRECTION OF MOVEMENT.

    if (
        playerMoving &&
        dashRemaining <= 0
    ) {

        const targetRotation = Math.atan2(

            -direction.x,

            -direction.z

        );

        const currentRotation =
            playerRig.root.rotation.y;

        const delta = Math.atan2(

            Math.sin(
                targetRotation - currentRotation
            ),

            Math.cos(
                targetRotation - currentRotation
            )

        );

        playerRig.root.rotation.y +=
            delta * Math.min(1, dt * 12);

    }

    // WORLD LIMITS

    position.x = THREE.MathUtils.clamp(

        position.x,

        WORLD_MIN_X,

        WORLD_MAX_X

    );

    position.z = THREE.MathUtils.clamp(

        position.z,

        WORLD_MIN_Z,

        WORLD_MAX_Z

    );

    player.x = position.x;

    player.y = position.y;

    player.z = position.z;

    const islandResult = nearestIslandForPoint(
        player.x,
        player.z
    );

    if (
        islandResult &&
        islandResult.distance < ISLAND_HALF
    ) {

        player.lastIsland =
            islandResult.island.id;

    }

    animatePlayerMovement(dt);

}


// ============================================================
// 35. WALKING ANIMATION
// ============================================================

function animatePlayerMovement(dt) {

    if (!playerRig) return;

    const hasCar = Boolean(
        activeCar()
    );

    const speed = playerRunning
        ? 13
        : 8;

    if (playerMoving) {

        walkingAnimationTime += dt * speed;

    }

    const swing = playerMoving
        ? Math.sin(walkingAnimationTime) * 0.65
        : 0;

    if (!hasCar) {

        playerRig.leftLegPivot.rotation.x =
            swing;

        playerRig.rightLegPivot.rotation.x =
            -swing;

        playerRig.leftArmPivot.rotation.x =
            -swing * 0.8;

        playerRig.rightArmPivot.rotation.x =
            swing * 0.8;

        // Small body bounce.
        // Body stays above both legs.

        playerRig.bodyGroup.position.y =
            playerMoving
                ? Math.abs(
                    Math.sin(walkingAnimationTime)
                ) * 0.12
                : 0;

    } else {

        playerRig.bodyGroup.position.y = 0;

    }

    // ATTACK ANIMATION

    if (attackAnimationRemaining > 0) {

        attackAnimationRemaining = Math.max(

            0,

            attackAnimationRemaining - dt

        );

        if (!hasCar) {

            const progress =
                attackAnimationRemaining / 0.35;

            playerRig.rightArmPivot.rotation.x =
                -2.1 * Math.sin(
                    (1 - progress) * Math.PI
                );

        }

    }

}


// ============================================================
// 36. ATTACK ANIMATION TRIGGER
// ============================================================

function playAttackAnimation() {

    attackAnimationRemaining = 0.35;

}


// ============================================================
// 37. CAMERA MOVEMENT
// ============================================================

function updateCamera(dt) {

    if (!camera || !playerRig) {

        return;

    }

    const target = playerRig.root.position;

    const horizontalDistance =
        Math.cos(cameraPitch) * cameraDistance;

    const offsetX =
        Math.sin(cameraYaw) * horizontalDistance;

    const offsetZ =
        Math.cos(cameraYaw) * horizontalDistance;

    const offsetY =
        Math.sin(cameraPitch) * cameraDistance;

    const desired = new THREE.Vector3(

        target.x + offsetX,

        target.y + 7 + offsetY,

        target.z + offsetZ

    );

    const smoothing = 1 - Math.exp(
        -8 * Math.min(dt, 0.05)
    );

    camera.position.lerp(
        desired,
        smoothing
    );

    camera.lookAt(

        target.x,

        target.y + 5,

        target.z

    );

}


// ============================================================
// 38. MOUSE LOOK
// ============================================================

function onGameMouseMove(event) {

    if (!gameplayActive()) return;

    if (!mouseDown) return;

    const movementX = event.movementX || 0;

    const movementY = event.movementY || 0;

    if (
        Math.abs(movementX) > 0 ||
        Math.abs(movementY) > 0
    ) {

        mouseDragged = true;

    }

    cameraYaw -=
        movementX * CAMERA_MOUSE_SENSITIVITY;

    cameraPitch +=
        movementY * CAMERA_MOUSE_SENSITIVITY;

    cameraPitch = THREE.MathUtils.clamp(

        cameraPitch,

        -0.35,

        1.1

    );

}


// ============================================================
// 39. CAMERA ZOOM
// ============================================================

function onGameWheel(event) {

    if (!gameplayActive()) return;

    event.preventDefault();

    cameraDistance +=
        Math.sign(event.deltaY) * 2;

    cameraDistance = THREE.MathUtils.clamp(

        cameraDistance,

        CAMERA_MIN_DISTANCE,

        CAMERA_MAX_DISTANCE

    );

}


// ============================================================
// 40. KEYBOARD CONTROLS
// ============================================================

function onGameKeyDown(event) {

    const key = event.key.toLowerCase();

    if (
        ["arrowup","arrowdown","arrowleft","arrowright"," "]
            .includes(key) &&
        gameplayActive()
    ) {

        event.preventDefault();

    }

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

    keys[key] = true;

    if (!gameplayActive()) {

        return;

    }

    if (event.repeat) {

        return;

    }

    if (key === "q") {

        performDash();

    }

    if (key === "g") {

        toggleFlying();

    }

    if (key === " ") {

        jumpPlayer();

    }

    if (key === "f") {

        if (typeof attack === "function") {

            attack();

        }

    }

    if (key === "e") {

        if (
            typeof interactWithNearestNPC === "function"
        ) {

            interactWithNearestNPC();

        }

    }

    if (key === "escape") {

        if (typeof closeMenu === "function") {

            closeMenu();

        }

    }

    // Quick equipment slots.

    if (
        /^[1-9]$/.test(key) &&
        typeof equipHotbarSlot === "function"
    ) {

        equipHotbarSlot(
            Number(key) - 1
        );

    }

}


function onGameKeyUp(event) {

    keys[event.key.toLowerCase()] = false;

}


function installGameInputs() {

    if (inputListenersInstalled) {

        return;

    }

    inputListenersInstalled = true;

    window.addEventListener(
        "keydown",
        onGameKeyDown
    );

    window.addEventListener(
        "keyup",
        onGameKeyUp
    );

    window.addEventListener(
        "blur",
        () => {

            keys = {};

            mouseDown = false;

        }
    );

    window.addEventListener(
        "mousemove",
        onGameMouseMove
    );

    window.addEventListener(
        "mouseup",
        () => {

            mouseDown = false;

        }
    );

    const canvas = renderer.domElement;

    canvas.addEventListener(
        "mousedown",
        event => {

            if (!gameplayActive()) {

                return;

            }

            if (event.button !== 0) {

                return;

            }

            mouseDown = true;

            mouseDragged = false;

        }
    );

    canvas.addEventListener(
        "mouseup",
        event => {

            if (
                event.button === 0 &&
                !mouseDragged &&
                gameplayActive()
            ) {

                if (typeof attack === "function") {

                    attack();

                }

            }

            mouseDown = false;

        }
    );

    canvas.addEventListener(
        "wheel",
        onGameWheel,
        {passive:false}
    );

    window.addEventListener(
        "resize",
        resizeGame
    );

}


// ============================================================
// 42. RESIZE
// ============================================================

function resizeGame() {

    if (!camera || !renderer) return;

    const width = window.innerWidth;

    const height = window.innerHeight;

    camera.aspect = width / height;

    camera.updateProjectionMatrix();

    renderer.setSize(
        width,
        height
    );

}


// ============================================================
// 43. TELEPORT BETWEEN ISLANDS
// ============================================================

function teleportPlayerToIsland(islandId) {

    if (!player) return false;

    const island = findIsland(islandId);

    if (!island) {

        toast("Island not found!");

        return false;

    }

    if (player.level < island.level) {

        toast(
            "Level " +
            island.level +
            " required!"
        );

        return false;

    }

    player.x = island.x;

    player.y = PLAYER_START_HEIGHT;

    player.z = island.z;

    player.lastIsland = island.id;

    playerVelocityY = 0;

    playerFlying = false;

    flying = false;

    if (playerRig) {

        playerRig.root.position.set(

            player.x,

            player.y,

            player.z

        );

    }

    saveGame();

    toast(
        "Arrived at " +
        island.name
    );

    return true;

}


// ============================================================
// 44. WORLD INITIALIZATION
// ============================================================

function initializeGameWorld() {

    if (!checkThreeJS()) {

        return;

    }

    if (gameWorldInitialized) {

        if (playerRig && player) {

            playerRig.root.position.set(

                player.x,

                player.y,

                player.z

            );

            refreshPlayerAppearance();

        }

        return;

    }

    const container = $("game");

    if (!container) {

        console.error(
            "Missing #game container in Part 1."
        );

        return;

    }

    scene = new THREE.Scene();

    scene.background = new THREE.Color(
        0x9ad8f7
    );

    scene.fog = new THREE.FogExp2(
        0x9ad8f7,
        0.00013
    );

    camera = new THREE.PerspectiveCamera(

        70,

        window.innerWidth /
            window.innerHeight,

        0.1,

        20000

    );

    renderer = new THREE.WebGLRenderer({

        antialias:true,

        alpha:false,

        powerPreference:"high-performance"

    });

    renderer.setPixelRatio(
        Math.min(
            window.devicePixelRatio || 1,
            2
        )
    );

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );

    renderer.shadowMap.enabled = true;

    renderer.shadowMap.type =
        THREE.PCFSoftShadowMap;

    renderer.outputColorSpace =
        THREE.SRGBColorSpace;

    renderer.toneMapping =
        THREE.ACESFilmicToneMapping;

    renderer.toneMappingExposure = 1.1;

    container.appendChild(
        renderer.domElement
    );

    clock = new THREE.Clock();

    dashDirection = new THREE.Vector3();

    createWorldLighting();

    createOcean();

    createAllIslands();

    createPlayerAvatar();

    installGameInputs();

   worldReady = true;

if (window.bloxCraft32) {
    window.bloxCraft32.createMachine();
} else {
    console.warn("Version 3.2 script not loaded.");
}
    gameWorldInitialized = true;

    startAnimationLoop();

}


// ============================================================
// 45. GAME ANIMATION LOOP
// ============================================================

function startAnimationLoop() {

    if (gameAnimationStarted) {

        return;

    }

    gameAnimationStarted = true;

    lastFrameTime = performance.now();

    function frame(now) {

        animationFrameId =
            requestAnimationFrame(frame);

        const dt = Math.min(
            (now - lastFrameTime) / 1000,
            0.05
        );

        lastFrameTime = now;

        if (!renderer || !scene || !camera) {

            return;

        }

        if (gameplayActive()) {

            movePlayer(dt);

            updateCamera(dt);

            // Additional game systems from Parts 5–10.

            if (typeof updateNPCs === "function") {

                updateNPCs(dt);

            }

            if (typeof updateEffects === "function") {

                updateEffects(dt);

            }

            if (typeof updateCandyEvent === "function") {

                updateCandyEvent(dt);

            }

            if (typeof updateWinterWorld === "function") {

                updateWinterWorld(dt);

            }

            if (
                typeof updateMiniMap === "function"
            ) {

                updateMiniMap();

            }

            if (
                typeof updateHUD === "function"
            ) {

                updateHUD();

            }

            if (now - lastSave > 15000) {

                saveGame();

                lastSave = now;

            }

        }

        renderer.render(
            scene,
            camera
        );

    }

    requestAnimationFrame(frame);

}


// ============================================================
// 2. NPC MODEL HELPERS
// ============================================================

function createNPCModel(mob) {

    const group = new THREE.Group();

    const color = mob.color || 0xffffff;

    const boss = Boolean(mob.boss);

    const scale = boss ? 1.55 : 1;

    const torso = makeBox(
        3.4 * scale,
        4 * scale,
        1.9 * scale,
        color,
        0,
        4.8 * scale,
        0,
        group
    );

    const head = makeSphere(
        1.5 * scale,
        boss ? 0xf4d6a2 : 0xe7c39e,
        0,
        8.4 * scale,
        0,
        group
    );

    const leftArmPivot = new THREE.Group();

    leftArmPivot.position.set(
        -2.25 * scale,
        6.3 * scale,
        0
    );

    group.add(leftArmPivot);

    makeBox(
        1.15 * scale,
        3.4 * scale,
        1.3 * scale,
        color,
        0,
        -1.7 * scale,
        0,
        leftArmPivot
    );

    const rightArmPivot = new THREE.Group();

    rightArmPivot.position.set(
        2.25 * scale,
        6.3 * scale,
        0
    );

    group.add(rightArmPivot);

    makeBox(
        1.15 * scale,
        3.4 * scale,
        1.3 * scale,
        color,
        0,
        -1.7 * scale,
        0,
        rightArmPivot
    );

    const leftLegPivot = new THREE.Group();

    leftLegPivot.position.set(
        -0.85 * scale,
        3 * scale,
        0
    );

    group.add(leftLegPivot);

    makeBox(
        1.45 * scale,
        3 * scale,
        1.4 * scale,
        0x293951,
        0,
        -1.5 * scale,
        0,
        leftLegPivot
    );

    const rightLegPivot = new THREE.Group();

    rightLegPivot.position.set(
        0.85 * scale,
        3 * scale,
        0
    );

    group.add(rightLegPivot);

    makeBox(
        1.45 * scale,
        3 * scale,
        1.4 * scale,
        0x293951,
        0,
        -1.5 * scale,
        0,
        rightLegPivot
    );

    // Eyes face local -Z.

    makeSphere(
        0.15 * scale,
        0x111111,
        -0.5 * scale,
        8.6 * scale,
        -1.35 * scale,
        group,
        8,
        6
    );

    makeSphere(
        0.15 * scale,
        0x111111,
        0.5 * scale,
        8.6 * scale,
        -1.35 * scale,
        group,
        8,
        6
    );

    if (boss) {

        makeCone(
            2.3 * scale,
            2.6 * scale,
            0xffd04a,
            0,
            11 * scale,
            0,
            group,
            6
        );

    }

    group.userData = {

        mobId: mob.id,

        isEnemy: true,

        isBoss: boss,

        leftArmPivot,

        rightArmPivot,

        leftLegPivot,

        rightLegPivot

    };

    return group;

}
