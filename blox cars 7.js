// Blox Cars — original script 2, function declarations.

// Load in the order specified in index.html.

// ============================================================

// 54. UPDATE WINTER PARTICLES

// ============================================================

function winterRobotUpdateParticles(dt) {

    if (

        !winterRobotState.created ||

        !winterRobotState.model

    ) {

        return;

    }

    const delta = Math.min(

        Math.max(Number(dt) || 0, 0),

        0.05

    );

    winterRobotInteractionState.elapsed += delta;

    const elapsed =

        winterRobotInteractionState.elapsed;

    // Animate particles around the robot.

    for (

        const particle of

        winterRobotInteractionState.particles

    ) {

        const mesh = particle.mesh;

        particle.angle +=

            particle.speed * delta;

        mesh.position.x =

            Math.cos(particle.angle) *

            particle.radius;

        mesh.position.z =

            Math.sin(particle.angle) *

            particle.radius;

        mesh.position.y +=

            particle.verticalSpeed * delta;

        if (mesh.position.y > 78) {

            mesh.position.y = 5;

        }

        mesh.rotation.y += delta * 2;

        mesh.rotation.z += delta;

    }

    // Animate the glowing rings.

    for (

        let i = 0;

        i < winterRobotInteractionState.rings.length;

        i++

    ) {

        const ring =

            winterRobotInteractionState.rings[i];

        ring.rotation.z +=

            delta * (0.25 + i * 0.12);

        ring.material.opacity =

            0.35 +

            Math.sin(elapsed * 2 + i) * 0.15;

        const pulse =

            1 +

            Math.sin(elapsed * 1.7 + i) * 0.05;

        ring.scale.set(

            pulse,

            pulse,

            pulse

        );

    }

}

// ============================================================

// 55. INITIALIZE WINTER ROBOT EFFECTS

// ============================================================

function winterRobotInitializeEffects() {

    if (

        winterRobotInteractionState.initialized

    ) {

        return;

    }

    if (!winterRobotState.model) {

        return;

    }

    winterRobotCreateHint();

    winterRobotCreateParticles();

    winterRobotCreateRings();

    winterRobotInteractionState.initialized = true;

    console.log(

        "Winter Robot effects initialized!"

    );

}

// ============================================================

// 56. UPDATE ALL WINTER ROBOT EFFECTS

// ============================================================

function winterRobotUpdateEffects(dt) {

    if (!winterRobotState.created) {

        return;

    }

    winterRobotUpdateInteraction();

    updateWinterRobotAnimation(dt);

    winterRobotUpdateParticles(dt);

}

// ============================================================

// 58. RESTORE PLAYER WINTER ROBOT PROGRESS

// ============================================================

function winterRobotRestoreProgress() {

    if (!player) {

        return;

    }

    const stats = winterRobotEnsureSave();

    if (!stats) {

        return;

    }

    winterRobotState.exchanges =

        stats.exchanges;

    winterRobotState.totalSnowflakesEarned =

        stats.totalSnowflakes;

    winterRobotState.jackpots =

        stats.jackpots;

}

// ============================================================

// 59. UPDATE VERSION DISPLAY

// ============================================================

function winterRobotUpdateVersionDisplay() {

    // Update the authentication version label.

    const authVersion = document.querySelector(

        ".authVersion"

    );

    if (authVersion) {

        authVersion.textContent =

            "VERSION 3.0 — WINTER ROBOT ❄️🤖";

    }

    // Update the browser tab title.

    document.title =

        "Blox Cars 3.0 | Winter Robot";

    // Update an existing visible version label,

    // if one is present.

    const versionElement =

        document.getElementById("gameVersion");

    if (versionElement) {

        versionElement.textContent =

            "BLOX CARS VERSION 3.0";

    }

}

// ============================================================

// 60. INSTALL WINTER ROBOT CONTROLS

// ============================================================

function winterRobotInstallControls() {

    if (

        winterRobotActivation.controlsInstalled

    ) {

        return;

    }

    // Capture E before the regular NPC interaction

    // listener receives it.

    window.addEventListener(

        "keydown",

        winterRobotKeyHandler,

        true

    );

    winterRobotActivation.controlsInstalled = true;

}

// ============================================================

// 61. INITIALIZE WINTER ROBOT

// ============================================================

function winterRobotInitialize() {
    return false;
    if (!winterRobotActivation.enabled) {

        return false;

    }

    if (

        !scene ||

        !worldReady ||

        typeof THREE === "undefined"

    ) {

        return false;

    }

    winterRobotRestoreProgress();

    winterRobotInstallControls();

    winterRobotCreateHint();

    // Create the actual 3D robot.

    const robot = createWinterRobot();

    if (!robot) {

        console.warn(

            "Winter Robot could not be created."

        );

        return false;

    }

    // Add particles and glowing rings.

    winterRobotInitializeEffects();

    winterRobotActivation.initialized = true;

    winterRobotUpdateVersionDisplay();

    console.log(

        "✅ BLOX CARS 3.0 WINTER ROBOT READY!"

    );

    return true;

}

// ============================================================

// 62. UPDATE WINTER ROBOT DURING GAMEPLAY

// ============================================================

function winterRobotGameUpdate(dt) {
    return;
    if (!winterRobotActivation.enabled) {

        return;

    }

    if (!scene || !worldReady) {

        return;

    }

    if (!winterRobotState.created) {

        winterRobotInitialize();

    }

    if (!winterRobotState.created) {

        return;

    }

    const delta = Math.min(

        Math.max(Number(dt) || 0, 0),

        0.05

    );

    winterRobotUpdateEffects(delta);

}

// ============================================================

// 67. CREATE OPTIONAL WINTER ROBOT MENU BUTTON

// ============================================================

function winterRobotCreateMenuButton() {
    return;
    if (

        document.getElementById(

            "winterRobotQuickButtonV30"

        )

    ) {

        return;

    }

    const button = document.createElement("button");

    button.id = "winterRobotQuickButtonV30";

    button.type = "button";

    button.textContent = "❄️🤖 Winter Robot";

    Object.assign(button.style, {

        position: "fixed",

        right: "15px",

        bottom: "125px",

        background:

            "linear-gradient(135deg,#1588bd,#47dfff)",

        color: "white",

        border: "2px solid #b7f5ff",

        borderRadius: "12px",

        padding: "10px 14px",

        fontSize: "14px",

        fontWeight: "bold",

        cursor: "pointer",

        zIndex: "1200",

        boxShadow: "0 0 18px #30cfff55",

        display: "none"

    });

    button.addEventListener("click", () => {

        if (!gameplayActive()) {

            return;

        }

        if (!winterRobotPlayerNearby()) {

            winterRobotNotify(

                "Travel to the Winter Robot on Middle Island!"

            );

            return;

        }

        winterRobotHandleInteraction();

    });

    document.body.append(button);

}

// ============================================================

// 68. UPDATE WINTER ROBOT QUICK BUTTON

// ============================================================

function winterRobotUpdateQuickButton() {

    const button = document.getElementById(

        "winterRobotQuickButtonV30"

    );

    if (!button) {

        return;

    }

    const visible =

        gameplayActive() &&

        winterRobotState.created &&

        winterRobotPlayerNearby() &&

        !winterRobotMenuOpen;

    button.style.display = visible

        ? "block"

        : "none";

}

// ============================================================

// 70. WINTER ROBOT STATUS CHECK

// ============================================================

function winterRobotStatus() {

    return {

        version: WINTER_ROBOT_VERSION,

        enabled: winterRobotActivation.enabled,

        initialized:

            winterRobotActivation.initialized,

        modelCreated:

            winterRobotState.created,

        effectsInitialized:

            winterRobotInteractionState.initialized,

        controlsInstalled:

            winterRobotActivation.controlsInstalled,

        playerNearby:

            winterRobotPlayerNearby(),

        totalExchanges:

            player?.winterRobot?.exchanges || 0,

        snowflakesEarned:

            player?.winterRobot?.totalSnowflakes || 0,

        jackpots:

            player?.winterRobot?.jackpots || 0

    };

}

// ============================================================

// 71. WINTER ROBOT DIAGNOSTICS

// ============================================================

function winterRobotRunDiagnostics() {

    const checks = {

        threeJS:

            typeof THREE !== "undefined",

        scene:

            Boolean(scene),

        player:

            Boolean(player),

        middleIsland:

            ISLANDS.some(

                island => island.id === "middle"

            ),

        winterCars:

            typeof WINTER_CARS !== "undefined",

        winterSwords:

            typeof WINTER_SWORDS !== "undefined",

        winterGuns:

            typeof WINTER_GUNS !== "undefined",

        winterStyles:

            typeof WINTER_STYLES !== "undefined",

        snowflakeFunction:

            typeof addSnowflakes === "function",

        saveFunction:

            typeof saveGame === "function",

        exchangeFunction:

            typeof winterRobotExchange === "function",

        menuFunction:

            typeof winterRobotOpenMenu === "function"

    };

    console.table(checks);

    const failed = Object.entries(checks)

        .filter(([, passed]) => !passed)

        .map(([name]) => name);

    return {

        success: failed.length === 0,

        failed: failed,

        checks: checks

    };

}

// ============================================================

// 72. SAFE INITIALIZATION AFTER PAGE LOAD

// ============================================================

function winterRobotPageReady() {
    return;
    winterRobotUpdateVersionDisplay();

    winterRobotInstallControls();

    winterRobotCreateMenuButton();

    // The Three.js world might not exist until sign-in.

    // If it already exists, initialize immediately.

    if (scene && worldReady) {

        winterRobotInitialize();

    }

}

// ============================================================

// 8. REGISTER NEW ISLANDS

// ============================================================

function bloxV31RegisterIslands() {

    let added = 0;

    for (const island of BLOX_V31_ISLANDS) {

        const exists = ISLANDS.some(

            existing => existing.id === island.id

        );

        if (exists) {

            continue;

        }

        ISLANDS.push(island);

        added++;

    }

    console.log(

        "Version 3.1 islands registered:",

        added

    );

    console.log(

        "Total islands:",

        ISLANDS.length

    );

    return added;

}

// ============================================================

// 10. ISLAND LOOKUP

// ============================================================

function bloxV31FindIsland(id) {

    return BLOX_V31_ISLANDS.find(

        island => island.id === id

    ) || null;

}

// ============================================================

// 11. CHECK EXPANSION ISLAND

// ============================================================

function bloxV31IsExpansionIsland(id) {

    return Boolean(

        bloxV31FindIsland(id)

    );

}

// ============================================================

// 12. CHECK ISLAND UNLOCK REQUIREMENT

// ============================================================

function bloxV31IslandUnlocked(id) {

    if (typeof player === "undefined" || !player) {

        return false;

    }

    const island = ISLANDS.find(

        entry => entry.id === id

    );

    if (!island) {

        return false;

    }

    return Number(player.level) >= island.level;

}

// ============================================================

// 13. GET UNLOCKED EXPANSION ISLANDS

// ============================================================

function bloxV31UnlockedIslands() {

    if (typeof player === "undefined" || !player) {

        return [];

    }

    return BLOX_V31_ISLANDS.filter(

        island => player.level >= island.level

    );

}

// ============================================================

// 14. GET NEXT ISLAND

// ============================================================

function bloxV31NextIsland() {

    if (typeof player === "undefined" || !player) {

        return null;

    }

    return BLOX_V31_ISLANDS.find(

        island => island.level > player.level

    ) || null;

}

// ============================================================

// 16. ISLAND DECORATION MATERIAL

// ============================================================

function bloxV31CrystalMaterial(color) {

    return new THREE.MeshStandardMaterial({

        color: color,

        emissive: color,

        emissiveIntensity: 0.35,

        metalness: 0.45,

        roughness: 0.25

    });

}

// ============================================================

// 17. CREATE ISLAND CRYSTAL

// ============================================================

function bloxV31CreateCrystal(

    parent,

    x,

    z,

    height,

    color

) {

    const geometry = new THREE.CylinderGeometry(

        0,

        height * 0.22,

        height,

        6

    );

    const material =

        bloxV31CrystalMaterial(color);

    const crystal = new THREE.Mesh(

        geometry,

        material

    );

    crystal.position.set(

        x,

        WORLD_GROUND_LEVEL + height / 2,

        z

    );

    crystal.castShadow = true;

    parent.add(crystal);

    return crystal;

}

// ============================================================

// 18. CREATE EXPANSION ISLAND TOWER

// ============================================================

function bloxV31CreateTower(

    parent,

    x,

    z,

    height,

    color

) {

    const tower = new THREE.Mesh(

        new THREE.BoxGeometry(

            15,

            height,

            15

        ),

        new THREE.MeshStandardMaterial({

            color: color,

            roughness: 0.6,

            metalness: 0.25

        })

    );

    tower.position.set(

        x,

        WORLD_GROUND_LEVEL + height / 2,

        z

    );

    tower.castShadow = true;

    tower.receiveShadow = true;

    parent.add(tower);

    const roof = new THREE.Mesh(

        new THREE.ConeGeometry(

            13,

            15,

            4

        ),

        bloxV31CrystalMaterial(color)

    );

    roof.position.set(

        x,

        WORLD_GROUND_LEVEL + height + 7.5,

        z

    );

    roof.rotation.y = Math.PI / 4;

    parent.add(roof);

    return tower;

}

// ============================================================

// 19. CREATE ISLAND NAME SIGN

// ============================================================

function bloxV31CreateIslandSign(island, parent) {

    const canvas = document.createElement("canvas");

    canvas.width = 1024;

    canvas.height = 256;

    const ctx = canvas.getContext("2d");

    if (!ctx) {

        return;

    }

    ctx.fillStyle = "#07162e";

    ctx.fillRect(

        0,

        0,

        canvas.width,

        canvas.height

    );

    ctx.strokeStyle = "#" +

        island.decorationColor.toString(16).padStart(6, "0");

    ctx.lineWidth = 14;

    ctx.strokeRect(

        7,

        7,

        canvas.width - 14,

        canvas.height - 14

    );

    ctx.fillStyle = "#ffffff";

    ctx.textAlign = "center";

    ctx.textBaseline = "middle";

    ctx.font = "bold 62px Arial";

    ctx.fillText(

        island.name.toUpperCase(),

        512,

        90

    );

    ctx.font = "bold 42px Arial";

    ctx.fillStyle = "#ffdf75";

    ctx.fillText(

        "LEVEL " + island.level + "+",

        512,

        185

    );

    const texture = new THREE.CanvasTexture(

        canvas

    );

    const material = new THREE.SpriteMaterial({

        map: texture,

        transparent: true

    });

    const sprite = new THREE.Sprite(

        material

    );

    sprite.scale.set(

        100,

        25,

        1

    );

    sprite.position.set(

        0,

        WORLD_GROUND_LEVEL + 110,

        0

    );

    parent.add(sprite);

}

// ============================================================

// 20. DECORATE EXPANSION ISLAND

// ============================================================

function bloxV31DecorateIsland(island) {

    if (!scene) {

        return false;

    }

    const name =

        "BloxV31Decorations_" + island.id;

    if (scene.getObjectByName(name)) {

        return true;

    }

    const group = new THREE.Group();

    group.name = name;

    group.position.set(

        island.x,

        0,

        island.z

    );

    const color = island.decorationColor;

    // Keep the central spawning area clear.

    const towerPositions = [

        [-190, -190],

        [190, -190],

        [-190, 190],

        [190, 190]

    ];

    for (const position of towerPositions) {

        bloxV31CreateTower(

            group,

            position[0],

            position[1],

            45,

            color

        );

    }

    // Add crystals around the island.

    for (let i = 0; i < 12; i++) {

        const angle =

            (i / 12) * Math.PI * 2;

        const radius = 245;

        const x =

            Math.cos(angle) * radius;

        const z =

            Math.sin(angle) * radius;

        const height =

            12 + (i % 4) * 5;

        bloxV31CreateCrystal(

            group,

            x,

            z,

            height,

            color

        );

    }

    bloxV31CreateIslandSign(

        island,

        group

    );

    scene.add(group);

    bloxV31WorldState.decorationGroups.set(

        island.id,

        group

    );

    return true;

}

// ============================================================

// 21. CREATE NEW ISLANDS IN EXISTING WORLD

// ============================================================

function bloxV31CreateExpansionWorld() {

    if (typeof THREE === "undefined") {

        return false;

    }

    if (typeof scene === "undefined" || !scene) {

        return false;

    }

    if (typeof worldReady === "undefined" || !worldReady) {

        return false;

    }

    // Reset references if the world is rebuilt.

    if (bloxV31WorldState.sceneReference !== scene) {

        bloxV31WorldState.sceneReference = scene;

        bloxV31WorldState.createdIslands.clear();

        bloxV31WorldState.decorationGroups.clear();

        bloxV31WorldState.initialized = false;

    }

    for (const island of BLOX_V31_ISLANDS) {

        if (

            bloxV31WorldState.createdIslands.has(

                island.id

            )

        ) {

            continue;

        }

        const existing = scene.getObjectByName(

            "Island_" + island.id

        );

        // Use the game's original island builder.

        if (!existing) {

            createIslandBase(island);

        }

        bloxV31DecorateIsland(island);

        bloxV31WorldState.createdIslands.add(

            island.id

        );

    }

    bloxV31WorldState.initialized = true;

    return true;

}

// ============================================================

// 22. UPDATE LEVEL DISPLAY

// ============================================================

function bloxV31UpdateLevelDisplay() {

    const hudLevel =

        document.getElementById("hudLevel");

    const levelElement =

        document.getElementById("level");

    if (!hudLevel || !levelElement) {

        return;

    }

    for (const node of hudLevel.childNodes) {

        if (node.nodeType !== Node.TEXT_NODE) {

            continue;

        }

        if (node.textContent.includes("/ 500")) {

            node.textContent = node.textContent.replace(

                "/ 500",

                "/ 750"

            );

        }

    }

}

// ============================================================

// 23. VERSION DISPLAY

// ============================================================

function bloxV31UpdateVersionDisplay() {

    document.title =

        "Blox Cars 3.1 | The Great Expansion";

    const authVersion =

        document.querySelector(".authVersion");

    if (authVersion) {

        authVersion.textContent =

            "VERSION 3.1 — THE GREAT EXPANSION";

    }

    const versionElement =

        document.getElementById("gameVersion");

    if (versionElement) {

        versionElement.textContent =

            "BLOX CARS VERSION 3.1";

    }

}

// ============================================================

// 24. EXPANSION DIAGNOSTICS

// ============================================================

function bloxV31Part1Diagnostics() {

    const result = {

        maximumLevel: MAX_LEVEL,

        correctLevelCap: MAX_LEVEL === 750,

        totalIslands: ISLANDS.length,

        correctIslandCount: ISLANDS.length === 16,

        newIslands: BLOX_V31_ISLANDS.length,

        worldCreated:

            bloxV31WorldState.initialized,

        createdIslands:

            bloxV31WorldState.createdIslands.size

    };

    console.table(result);

    return result;

}

// ============================================================

// 25. VERIFY NEW ISLANDS

// ============================================================

function bloxV31ValidateIslands() {

    const ids = new Set();

    for (const island of ISLANDS) {

        if (ids.has(island.id)) {

            console.error(

                "Duplicate island:",

                island.id

            );

            return false;

        }

        ids.add(island.id);

        if (island.level > MAX_LEVEL) {

            console.error(

                "Island exceeds maximum level:",

                island.name

            );

            return false;

        }

    }

    console.log(

        "Version 3.1 island validation passed."

    );

    return true;

}

// ============================================================

// 26. PART 1 AUTOMATIC WORLD CONNECTION

// ============================================================

function bloxV31Part1Update() {

    try {

        bloxV31CreateExpansionWorld();

        bloxV31UpdateLevelDisplay();

        bloxV31UpdateVersionDisplay();

    } catch (error) {

        const message = String(error.message || error);

        if (bloxV31WorldState.lastError !== message) {

            console.error(

                "Version 3.1 world error:",

                error

            );

            bloxV31WorldState.lastError = message;

        }

    }

}

// ============================================================

// 36. REGISTER NEW NPCS

// ============================================================

function bloxV31RegisterMobs() {

    let added = 0;

    for (const mob of BLOX_V31_MOBS) {

        const exists = MOBS.some(

            existing => existing.id === mob.id

        );

        if (exists) {

            continue;

        }

        const islandExists = ISLANDS.some(

            island => island.id === mob.island

        );

        if (!islandExists) {

            console.error(

                "Cannot register NPC. Island missing:",

                mob.island

            );

            continue;

        }

        MOBS.push(mob);

        added++;

    }

    console.log(

        "Version 3.1 NPCs registered:",

        added

    );

    return added;

}

// ============================================================

// 37. CREATE QUEST FROM NPC

// ============================================================

function bloxV31CreateQuest(mob) {

    const requiredKills = mob.boss

        ? BLOX_V31_NPC_CONFIG.bossQuestKills

        : BLOX_V31_NPC_CONFIG.regularQuestKills;

    return {

        id: mob.id,

        mobId: mob.id,

        name: "Defeat " + mob.name,

        island: mob.island,

        level: mob.level,

        requiredKills: requiredKills,

        xp: questBaseXPFor(mob),

        money: Math.floor(

            mob.money *

            BLOX_V31_NPC_CONFIG.questMoneyMultiplier

        ),

        boss: Boolean(mob.boss),

        repeatable: true,

        expansion: "3.1"

    };

}

// ============================================================

// 38. REGISTER ALL NEW QUESTS

// ============================================================

function bloxV31RegisterQuests() {

    let added = 0;

    for (const mob of BLOX_V31_MOBS) {

        const exists = QUESTS.some(

            quest => quest.id === mob.id

        );

        if (exists) {

            continue;

        }

        QUESTS.push(

            bloxV31CreateQuest(mob)

        );

        added++;

    }

    console.log(

        "Version 3.1 quests registered:",

        added

    );

    return added;

}

// ============================================================

// 39. FIND VERSION 3.1 NPC

// ============================================================

function bloxV31FindMob(id) {

    return BLOX_V31_MOBS.find(

        mob => mob.id === id

    ) || null;

}

// ============================================================

// 40. FIND ALL NPCS ON EXPANSION ISLAND

// ============================================================

function bloxV31IslandMobs(islandId) {

    return BLOX_V31_MOBS.filter(

        mob => mob.island === islandId

    );

}

// ============================================================

// 41. FIND BOSS ON EXPANSION ISLAND

// ============================================================

function bloxV31IslandBoss(islandId) {

    return BLOX_V31_MOBS.find(

        mob =>

            mob.island === islandId &&

            mob.boss === true

    ) || null;

}

// ============================================================

// 42. GET NEW ITEM DROPS

// ============================================================

function bloxV31ItemDrops() {

    return BLOX_V31_MOBS.map(mob => ({

        name: mob.item,

        source: mob.name,

        sourceId: mob.id,

        island: mob.island,

        level: mob.level,

        boss: Boolean(mob.boss)

    }));

}

// ============================================================

// 43. FIND ITEM DROP SOURCE

// ============================================================

function bloxV31FindItemSource(itemName) {

    return BLOX_V31_MOBS.find(

        mob => mob.item === itemName

    ) || null;

}

// ============================================================

// 44. GET EXPANSION QUESTS

// ============================================================

function bloxV31IslandQuests(islandId) {

    return QUESTS.filter(

        quest =>

            quest.island === islandId &&

            quest.expansion === "3.1"

    );

}

// ============================================================

// 45. BOUNTY REWARD PREPARATION

//

// Actual bounty will be activated in Part 9.

// ============================================================

function bloxV31MobBountyReward(mob) {

    if (!mob) {

        return 0;

    }

    if (

        Number.isFinite(mob.bountyReward) &&

        mob.bountyReward > 0

    ) {

        return Math.floor(mob.bountyReward);

    }

    const level = Number(mob.level) || 1;

    let reward = 100;

    if (level >= 700) {

        reward = 5000;

    } else if (level >= 600) {

        reward = 3000;

    } else if (level >= 500) {

        reward = 2000;

    } else if (level >= 400) {

        reward = 1000;

    } else if (level >= 300) {

        reward = 750;

    } else if (level >= 200) {

        reward = 500;

    } else if (level >= 100) {

        reward = 250;

    }

    if (mob.boss) {

        reward *= 5;

    }

    return reward;

}

// ============================================================

// 46. EXPANSION NPC STATISTICS

// ============================================================

function bloxV31NPCStatistics() {

    const regularNPCs = BLOX_V31_MOBS.filter(

        mob => !mob.boss

    );

    const bosses = BLOX_V31_MOBS.filter(

        mob => mob.boss

    );

    return {

        regularNPCs: regularNPCs.length,

        bosses: bosses.length,

        totalNewNPCs: BLOX_V31_MOBS.length,

        totalGameNPCs: MOBS.length,

        newItemDrops: BLOX_V31_MOBS.length,

        newQuests: QUESTS.filter(

            quest => quest.expansion === "3.1"

        ).length,

        totalGameQuests: QUESTS.length

    };

}

// ============================================================

// 47. VALIDATE EXPANSION NPCS

// ============================================================

function bloxV31ValidateNPCs() {

    const errors = [];

    const ids = new Set();

    for (const mob of MOBS) {

        if (ids.has(mob.id)) {

            errors.push(

                "Duplicate NPC: " + mob.id

            );

        }

        ids.add(mob.id);

        if (!ISLANDS.some(

            island => island.id === mob.island

        )) {

            errors.push(

                "Missing island: " + mob.island

            );

        }

        if (mob.level > MAX_LEVEL) {

            errors.push(

                "NPC exceeds maximum level: " +

                mob.name

            );

        }

        if (mob.hp <= 0) {

            errors.push(

                "Invalid NPC health: " +

                mob.name

            );

        }

    }

    const stats = bloxV31NPCStatistics();

    if (stats.totalNewNPCs !== 15) {

        errors.push(

            "Version 3.1 must contain 15 new NPCs."

        );

    }

    if (stats.bosses !== 5) {

        errors.push(

            "Version 3.1 must contain 5 new bosses."

        );

    }

    if (stats.newQuests !== 15) {

        errors.push(

            "Version 3.1 must contain 15 new quests."

        );

    }

    if (errors.length > 0) {

        console.error(

            "Version 3.1 NPC validation failed:",

            errors

        );

        return false;

    }

    console.log(

        "Version 3.1 NPC validation passed."

    );

    return true;

}

// ============================================================

// 48. REGISTER EXPANSION CONTENT

// ============================================================

function bloxV31InitializePart2() {

    // Register islands first.

    bloxV31RegisterIslands();

    // Register the new enemies.

    bloxV31RegisterMobs();

    // Register their repeatable quests.

    bloxV31RegisterQuests();

    // Check all definitions.

    bloxV31ValidateNPCs();

    const stats = bloxV31NPCStatistics();

    console.table(stats);

    return stats;

}

// ============================================================

// 50. EXPANSION NPC DIAGNOSTICS

// ============================================================

function bloxV31Part2Diagnostics() {

    const stats = bloxV31NPCStatistics();

    const checks = {

        correctMaximumLevel:

            MAX_LEVEL === 750,

        correctIslandCount:

            ISLANDS.length === 16,

        correctNewNPCCount:

            stats.totalNewNPCs === 15,

        correctBossCount:

            stats.bosses === 5,

        correctNewQuestCount:

            stats.newQuests === 15,

        correctItemDropCount:

            stats.newItemDrops === 15,

        questXPFunction:

            typeof questBaseXPFor === "function",

        enemySpawnFunction:

            typeof spawnEnemy === "function"

    };

    console.table(checks);

    return {

        success:

            Object.values(checks).every(Boolean),

        checks: checks,

        stats: stats

    };

}

// ============================================================

// 64. REGISTER NEW CARS

// ============================================================

function bloxV31RegisterCars() {

    let added = 0;

    for (const car of BLOX_V31_CARS) {

        if (!CARS.some(

            existing => existing.id === car.id

        )) {

            CARS.push(car);

            added++;

        }

        if (

            car.winter &&

            typeof WINTER_CARS !== "undefined" &&

            !WINTER_CARS.some(

                existing => existing.id === car.id

            )

        ) {

            WINTER_CARS.push(car);

        }

    }

    console.log(

        "Version 3.1 cars registered:",

        added

    );

    return added;

}

// ============================================================

// 65. FIND EXPANSION CAR

// ============================================================

function bloxV31FindCar(id) {

    return BLOX_V31_CARS.find(

        car => car.id === id

    ) || null;

}

// ============================================================

// 66. CHECK EXPANSION CAR

// ============================================================

function bloxV31IsExpansionCar(id) {

    return Boolean(

        bloxV31FindCar(id)

    );

}

// ============================================================

// 67. CHECK WINTER FUSION CAR

// ============================================================

function bloxV31IsFusionCar(id) {

    return BLOX_V31_FUSION_CARS.some(

        car => car.id === id

    );

}

// ============================================================

// 68. GET CAR PRICE

// ============================================================

function bloxV31CarPrice(id) {

    const car = bloxV31FindCar(id);

    if (!car) {

        return null;

    }

    if (car.fusion) {

        return null;

    }

    return car.price;

}

// ============================================================

// 69. CHECK CAR PURCHASE REQUIREMENTS

// ============================================================

function bloxV31CanPurchaseCar(id) {

    if (typeof player === "undefined" || !player) {

        return {

            success: false,

            message: "Sign in first."

        };

    }

    const car = bloxV31FindCar(id);

    if (!car) {

        return {

            success: false,

            message: "Car not found."

        };

    }

    if (car.fusion) {

        return {

            success: false,

            message:

                "Obtain this car from the Winter Fuse Machine."

        };

    }

    if (

        Array.isArray(player.ownedCars) &&

        player.ownedCars.includes(id)

    ) {

        return {

            success: false,

            message: "You already own this car."

        };

    }

    if (player.level < car.level) {

        return {

            success: false,

            message:

                "Required level: " + car.level

        };

    }

    if (

        !Number.isFinite(Number(player.money)) ||

        Number(player.money) < car.price

    ) {

        return {

            success: false,

            message:

                "Required money: $" +

                car.price.toLocaleString()

        };

    }

    return {

        success: true,

        message: "Car available for purchase."

    };

}

// ============================================================

// 71. CAR PURCHASE INFORMATION

// ============================================================

function bloxV31CarPurchaseInfo(id) {

    const car = bloxV31FindCar(id);

    if (!car) {

        return null;

    }

    return {

        name: car.name,

        level: car.level,

        price: car.fusion ? null : car.price,

        speed: car.speed,

        ability: car.ability,

        flying: Boolean(car.flying),

        rarity: car.rarity,

        obtainMethod: car.obtainMethod

    };

}

// ============================================================

// 72. CAR SPEED LOOKUP

// ============================================================

function bloxV31CarSpeed(id) {

    const car = bloxV31FindCar(id);

    return car

        ? car.speed

        : null;

}

// ============================================================

// 73. CAR ABILITY LOOKUP

// ============================================================

function bloxV31CarAbility(id) {

    const car = bloxV31FindCar(id);

    if (!car) {

        return null;

    }

    return {

        name: car.ability,

        damage: car.abilityDamage,

        cooldown: car.abilityCooldown,

        color: car.secondaryColor,

        flying: car.flying

    };

}

// ============================================================

// 74. CAR COLOR LOOKUP

// ============================================================

function bloxV31CarColors(id) {

    const car = bloxV31FindCar(id);

    if (!car) {

        return null;

    }

    return {

        primary: car.color,

        secondary: car.secondaryColor

    };

}

// ============================================================

// 75. GET OWNED EXPANSION CARS

// ============================================================

function bloxV31OwnedCars() {

    if (

        typeof player === "undefined" ||

        !player ||

        !Array.isArray(player.ownedCars)

    ) {

        return [];

    }

    return BLOX_V31_CARS.filter(

        car => player.ownedCars.includes(car.id)

    );

}

// ============================================================

// 76. GET AVAILABLE SHOP CARS

// ============================================================

function bloxV31AvailableShopCars() {

    return BLOX_V31_SHOP_CARS.filter(

        car => bloxV31CanPurchaseCar(car.id).success

    );

}

function bloxV31RarityColor(rarity) {

    return BLOX_V31_RARITY_COLORS[rarity]

        || "#ffffff";

}

// ============================================================

// 78. CAR STATISTICS

// ============================================================

function bloxV31CarStatistics() {

    return {

        newCars: BLOX_V31_CARS.length,

        shopCars: BLOX_V31_SHOP_CARS.length,

        fusionCars: BLOX_V31_FUSION_CARS.length,

        flyingCars: BLOX_V31_CARS.filter(

            car => car.flying

        ).length,

        fastestCar: "Immortal Racer",

        maximumNewCarSpeed: Math.max(

            ...BLOX_V31_CARS.map(car => car.speed)

        ),

        totalGameCars: CARS.length

    };

}

// ============================================================

// 79. VALIDATE NEW CARS

// ============================================================

function bloxV31ValidateCars() {

    const errors = [];

    const ids = new Set();

    for (const car of CARS) {

        if (ids.has(car.id)) {

            errors.push(

                "Duplicate car: " + car.id

            );

        }

        ids.add(car.id);

    }

    for (const car of BLOX_V31_CARS) {

        if (car.level > MAX_LEVEL) {

            errors.push(

                "Car level exceeds maximum: " +

                car.name

            );

        }

        if (car.speed <= 0) {

            errors.push(

                "Invalid car speed: " + car.name

            );

        }

        if (!car.fusion && car.price <= 0) {

            errors.push(

                "Shop car has no price: " + car.name

            );

        }

        if (car.fusion && !car.winter) {

            errors.push(

                "Fusion car missing winter status: " +

                car.name

            );

        }

    }

    if (BLOX_V31_CARS.length !== 9) {

        errors.push(

            "Expected 9 new cars."

        );

    }

    if (BLOX_V31_SHOP_CARS.length !== 4) {

        errors.push(

            "Expected 4 new shop cars."

        );

    }

    if (BLOX_V31_FUSION_CARS.length !== 5) {

        errors.push(

            "Expected 5 new winter fusion cars."

        );

    }

    if (errors.length > 0) {

        console.error(

            "Version 3.1 car validation failed:",

            errors

        );

        return false;

    }

    console.log(

        "Version 3.1 car validation passed."

    );

    return true;

}

// ============================================================

// 80. REGISTER AND ACTIVATE PART 3

// ============================================================

function bloxV31InitializePart3() {

    bloxV31RegisterCars();

    bloxV31ValidateCars();

    console.table(

        bloxV31CarStatistics()

    );

}

// ============================================================

// 81. CAR DIAGNOSTICS

// ============================================================

function bloxV31Part3Diagnostics() {

    const checks = {

        correctCarCount:

            BLOX_V31_CARS.length === 9,

        correctShopCarCount:

            BLOX_V31_SHOP_CARS.length === 4,

        correctFusionCarCount:

            BLOX_V31_FUSION_CARS.length === 5,

        allCarsRegistered:

            BLOX_V31_CARS.every(

                car => CARS.some(

                    item => item.id === car.id

                )

            ),

        allShopCarsHavePrices:

            BLOX_V31_SHOP_CARS.every(

                car => car.price > 0

            ),

        allFusionCarsAreWinter:

            BLOX_V31_FUSION_CARS.every(

                car => car.winter && car.fusion

            )

    };

    console.table(checks);

    return {

        success:

            Object.values(checks).every(Boolean),

        checks: checks

    };

}

// ============================================================

// 95. REGISTER ALL NEW SWORDS

// ============================================================

function bloxV31RegisterSwords() {

    let added = 0;

    for (const sword of BLOX_V31_SWORDS) {

        if (!WEAPONS.some(

            existing => existing.id === sword.id

        )) {

            WEAPONS.push(sword);

            added++;

        }

        if (

            sword.winter &&

            typeof WINTER_SWORDS !== "undefined" &&

            !WINTER_SWORDS.some(

                existing => existing.id === sword.id

            )

        ) {

            WINTER_SWORDS.push(sword);

        }

    }

    console.log(

        "Version 3.1 swords registered:",

        added

    );

    return added;

}

// ============================================================

// 96. FIND EXPANSION SWORD

// ============================================================

function bloxV31FindSword(id) {

    return BLOX_V31_SWORDS.find(

        sword => sword.id === id

    ) || null;

}

// ============================================================

// 97. CHECK EXPANSION SWORD

// ============================================================

function bloxV31IsExpansionSword(id) {

    return Boolean(

        bloxV31FindSword(id)

    );

}

// ============================================================

// 98. CHECK WINTER FUSION SWORD

// ============================================================

function bloxV31IsFusionSword(id) {

    return BLOX_V31_FUSION_SWORDS.some(

        sword => sword.id === id

    );

}

// ============================================================

// 99. GET SWORD PRICE

// ============================================================

function bloxV31SwordPrice(id) {

    const sword = bloxV31FindSword(id);

    if (!sword || sword.fusion) {

        return null;

    }

    return sword.price;

}

// ============================================================

// 100. CHECK SWORD PURCHASE REQUIREMENTS

// ============================================================

function bloxV31CanPurchaseSword(id) {

    if (typeof player === "undefined" || !player) {

        return {

            success: false,

            message: "Sign in first."

        };

    }

    const sword = bloxV31FindSword(id);

    if (!sword) {

        return {

            success: false,

            message: "Sword not found."

        };

    }

    if (sword.fusion) {

        return {

            success: false,

            message:

                "Obtain this sword from the Winter Fuse Machine."

        };

    }

    if (

        Array.isArray(player.ownedWeapons) &&

        player.ownedWeapons.includes(id)

    ) {

        return {

            success: false,

            message: "You already own this sword."

        };

    }

    if (player.level < sword.level) {

        return {

            success: false,

            message:

                "Required level: " + sword.level

        };

    }

    if (

        !Number.isFinite(Number(player.money)) ||

        Number(player.money) < sword.price

    ) {

        return {

            success: false,

            message:

                "Required money: $" +

                sword.price.toLocaleString()

        };

    }

    return {

        success: true,

        message: "Sword available for purchase."

    };

}

// ============================================================

// 102. SWORD INFORMATION

// ============================================================

function bloxV31SwordInformation(id) {

    const sword = bloxV31FindSword(id);

    if (!sword) {

        return null;

    }

    return {

        id: sword.id,

        name: sword.name,

        level: sword.level,

        price: sword.fusion ? null : sword.price,

        damage: sword.damage,

        range: sword.range,

        ability: sword.ability,

        rarity: sword.rarity,

        obtainMethod: sword.obtainMethod,

        description: sword.description

    };

}

// ============================================================

// 103. GET SWORD DAMAGE

// ============================================================

function bloxV31SwordDamage(id) {

    const sword = bloxV31FindSword(id);

    return sword

        ? sword.damage

        : null;

}

// ============================================================

// 104. GET SWORD ABILITY

// ============================================================

function bloxV31SwordAbility(id) {

    const sword = bloxV31FindSword(id);

    if (!sword) {

        return null;

    }

    return {

        name: sword.ability,

        damage: sword.abilityDamage,

        cooldown: sword.abilityCooldown,

        color: sword.secondaryColor,

        range: sword.range

    };

}

// ============================================================

// 105. GET SWORD COLORS

// ============================================================

function bloxV31SwordColors(id) {

    const sword = bloxV31FindSword(id);

    if (!sword) {

        return null;

    }

    return {

        primary: sword.color,

        secondary: sword.secondaryColor

    };

}

// ============================================================

// 106. GET OWNED EXPANSION SWORDS

// ============================================================

function bloxV31OwnedSwords() {

    if (

        typeof player === "undefined" ||

        !player ||

        !Array.isArray(player.ownedWeapons)

    ) {

        return [];

    }

    return BLOX_V31_SWORDS.filter(

        sword => player.ownedWeapons.includes(sword.id)

    );

}

// ============================================================

// 107. GET AVAILABLE SHOP SWORDS

// ============================================================

function bloxV31AvailableShopSwords() {

    return BLOX_V31_SHOP_SWORDS.filter(

        sword =>

            bloxV31CanPurchaseSword(sword.id).success

    );

}

// ============================================================

// 109. GET SWORD MODEL CONFIGURATION

// ============================================================

function bloxV31SwordModelConfig(id) {

    return BLOX_V31_SWORD_MODELS[id] || null;

}

// ============================================================

// 110. SWORD STATISTICS

// ============================================================

function bloxV31SwordStatistics() {

    return {

        newSwords: BLOX_V31_SWORDS.length,

        shopSwords: BLOX_V31_SHOP_SWORDS.length,

        fusionSwords: BLOX_V31_FUSION_SWORDS.length,

        strongestSword: "Infinity Sword",

        maximumSwordDamage: Math.max(

            ...BLOX_V31_SWORDS.map(

                sword => sword.damage

            )

        ),

        totalGameSwords: WEAPONS.filter(

            weapon => weapon.category === "sword"

        ).length

    };

}

// ============================================================

// 111. VALIDATE NEW SWORDS

// ============================================================

function bloxV31ValidateSwords() {

    const errors = [];

    const ids = new Set();

    for (const weapon of WEAPONS) {

        if (ids.has(weapon.id)) {

            errors.push(

                "Duplicate equipment: " + weapon.id

            );

        }

        ids.add(weapon.id);

    }

    for (const sword of BLOX_V31_SWORDS) {

        if (sword.level > MAX_LEVEL) {

            errors.push(

                "Sword exceeds maximum level: " +

                sword.name

            );

        }

        if (sword.damage <= 0) {

            errors.push(

                "Invalid sword damage: " +

                sword.name

            );

        }

        if (!sword.fusion && sword.price <= 0) {

            errors.push(

                "Shop sword missing price: " +

                sword.name

            );

        }

        if (sword.fusion && !sword.winter) {

            errors.push(

                "Fusion sword missing winter status: " +

                sword.name

            );

        }

        if (sword.category !== "sword") {

            errors.push(

                "Invalid sword category: " +

                sword.name

            );

        }

    }

    if (BLOX_V31_SWORDS.length !== 8) {

        errors.push(

            "Expected 8 new swords."

        );

    }

    if (BLOX_V31_SHOP_SWORDS.length !== 3) {

        errors.push(

            "Expected 3 new shop swords."

        );

    }

    if (BLOX_V31_FUSION_SWORDS.length !== 5) {

        errors.push(

            "Expected 5 winter fusion swords."

        );

    }

    if (errors.length > 0) {

        console.error(

            "Version 3.1 sword validation failed:",

            errors

        );

        return false;

    }

    console.log(

        "Version 3.1 sword validation passed."

    );

    return true;

}

// ============================================================

// 112. INITIALIZE PART 4

// ============================================================

function bloxV31InitializePart4() {

    bloxV31RegisterSwords();

    bloxV31ValidateSwords();

    console.table(

        bloxV31SwordStatistics()

    );

}

// ============================================================

// 113. PART 4 DIAGNOSTICS

// ============================================================

function bloxV31Part4Diagnostics() {

    const checks = {

        correctSwordCount:

            BLOX_V31_SWORDS.length === 8,

        correctShopSwordCount:

            BLOX_V31_SHOP_SWORDS.length === 3,

        correctFusionSwordCount:

            BLOX_V31_FUSION_SWORDS.length === 5,

        allSwordsRegistered:

            BLOX_V31_SWORDS.every(

                sword => WEAPONS.some(

                    item => item.id === sword.id

                )

            ),

        allShopSwordsHavePrices:

            BLOX_V31_SHOP_SWORDS.every(

                sword => sword.price > 0

            ),

        allFusionSwordsAreWinter:

            BLOX_V31_FUSION_SWORDS.every(

                sword => sword.winter && sword.fusion

            )

    };

    console.table(checks);

    return {

        success:

            Object.values(checks).every(Boolean),

        checks: checks

    };

}

// ============================================================

// 126. REGISTER NEW GUNS

// ============================================================

function bloxV31RegisterGuns() {

    let added = 0;

    for (const gun of BLOX_V31_GUNS) {

        if (!WEAPONS.some(

            existing => existing.id === gun.id

        )) {

            WEAPONS.push(gun);

            added++;

        }

        if (

            gun.winter &&

            typeof WINTER_GUNS !== "undefined" &&

            !WINTER_GUNS.some(

                existing => existing.id === gun.id

            )

        ) {

            WINTER_GUNS.push(gun);

        }

    }

    console.log(

        "Version 3.1 guns registered:",

        added

    );

    return added;

}

// ============================================================

// 127. FIND EXPANSION GUN

// ============================================================

function bloxV31FindGun(id) {

    return BLOX_V31_GUNS.find(

        gun => gun.id === id

    ) || null;

}

// ============================================================

// 128. CHECK EXPANSION GUN

// ============================================================

function bloxV31IsExpansionGun(id) {

    return Boolean(

        bloxV31FindGun(id)

    );

}

// ============================================================

// 129. CHECK WINTER FUSION GUN

// ============================================================

function bloxV31IsFusionGun(id) {

    return BLOX_V31_FUSION_GUNS.some(

        gun => gun.id === id

    );

}

// ============================================================

// 130. GET SHOP PRICE

// ============================================================

function bloxV31GunPrice(id) {

    const gun = bloxV31FindGun(id);

    if (!gun || gun.fusion) {

        return null;

    }

    return gun.price;

}

// ============================================================

// 131. CHECK PURCHASE REQUIREMENTS

// ============================================================

function bloxV31CanPurchaseGun(id) {

    if (typeof player === "undefined" || !player) {

        return {

            success: false,

            message: "Sign in first."

        };

    }

    const gun = bloxV31FindGun(id);

    if (!gun) {

        return {

            success: false,

            message: "Item not found."

        };

    }

    if (gun.fusion) {

        return {

            success: false,

            message:

                "Obtain this item from the Winter Fuse Machine."

        };

    }

    if (

        Array.isArray(player.ownedWeapons) &&

        player.ownedWeapons.includes(id)

    ) {

        return {

            success: false,

            message: "You already own this item."

        };

    }

    if (player.level < gun.level) {

        return {

            success: false,

            message:

                "Required level: " + gun.level

        };

    }

    if (

        !Number.isFinite(Number(player.money)) ||

        Number(player.money) < gun.price

    ) {

        return {

            success: false,

            message:

                "Required money: $" +

                gun.price.toLocaleString()

        };

    }

    return {

        success: true,

        message: "Item available for purchase."

    };

}

// ============================================================

// 133. EQUIPMENT INFORMATION

// ============================================================

function bloxV31GunInformation(id) {

    const gun = bloxV31FindGun(id);

    if (!gun) {

        return null;

    }

    return {

        id: gun.id,

        name: gun.name,

        level: gun.level,

        price: gun.fusion ? null : gun.price,

        damage: gun.damage,

        range: gun.range,

        ability: gun.ability,

        rarity: gun.rarity,

        obtainMethod: gun.obtainMethod,

        description: gun.description

    };

}

// ============================================================

// 134. GET GAME DAMAGE STATISTIC

// ============================================================

function bloxV31GunDamage(id) {

    const gun = bloxV31FindGun(id);

    return gun

        ? gun.damage

        : null;

}

// ============================================================

// 135. GET SPECIAL ABILITY

// ============================================================

function bloxV31GunAbility(id) {

    const gun = bloxV31FindGun(id);

    if (!gun) {

        return null;

    }

    return {

        name: gun.ability,

        damage: gun.abilityDamage,

        cooldown: gun.abilityCooldown,

        color: gun.secondaryColor,

        range: gun.range

    };

}

// ============================================================

// 136. GET EQUIPMENT COLORS

// ============================================================

function bloxV31GunColors(id) {

    const gun = bloxV31FindGun(id);

    if (!gun) {

        return null;

    }

    return {

        primary: gun.color,

        secondary: gun.secondaryColor

    };

}

// ============================================================

// 138. GET MODEL CONFIGURATION

// ============================================================

function bloxV31GunModelConfig(id) {

    return BLOX_V31_GUN_MODELS[id] || null;

}

// ============================================================

// 139. GET OWNED EXPANSION GUNS

// ============================================================

function bloxV31OwnedGuns() {

    if (

        typeof player === "undefined" ||

        !player ||

        !Array.isArray(player.ownedWeapons)

    ) {

        return [];

    }

    return BLOX_V31_GUNS.filter(

        gun => player.ownedWeapons.includes(gun.id)

    );

}

// ============================================================

// 140. GET AVAILABLE SHOP GUNS

// ============================================================

function bloxV31AvailableShopGuns() {

    return BLOX_V31_SHOP_GUNS.filter(

        gun =>

            bloxV31CanPurchaseGun(gun.id).success

    );

}

// ============================================================

// 141. EQUIPMENT STATISTICS

// ============================================================

function bloxV31GunStatistics() {

    return {

        newGuns: BLOX_V31_GUNS.length,

        shopGuns: BLOX_V31_SHOP_GUNS.length,

        fusionGuns: BLOX_V31_FUSION_GUNS.length,

        strongestGun: "Infinity Cannon",

        maximumGunDamage: Math.max(

            ...BLOX_V31_GUNS.map(

                gun => gun.damage

            )

        ),

        totalGameGuns: WEAPONS.filter(

            weapon => weapon.category === "gun"

        ).length

    };

}

// ============================================================

// 142. VALIDATE NEW EQUIPMENT

// ============================================================

function bloxV31ValidateGuns() {

    const errors = [];

    const ids = new Set();

    for (const weapon of WEAPONS) {

        if (ids.has(weapon.id)) {

            errors.push(

                "Duplicate equipment: " + weapon.id

            );

        }

        ids.add(weapon.id);

    }

    for (const gun of BLOX_V31_GUNS) {

        if (gun.level > MAX_LEVEL) {

            errors.push(

                "Item exceeds maximum level: " +

                gun.name

            );

        }

        if (gun.damage <= 0) {

            errors.push(

                "Invalid damage: " + gun.name

            );

        }

        if (!gun.fusion && gun.price <= 0) {

            errors.push(

                "Shop item missing price: " +

                gun.name

            );

        }

        if (gun.fusion && !gun.winter) {

            errors.push(

                "Fusion item missing winter status: " +

                gun.name

            );

        }

        if (gun.category !== "gun") {

            errors.push(

                "Invalid equipment category: " +

                gun.name

            );

        }

    }

    if (BLOX_V31_GUNS.length !== 7) {

        errors.push(

            "Expected 7 new guns."

        );

    }

    if (BLOX_V31_SHOP_GUNS.length !== 3) {

        errors.push(

            "Expected 3 new shop guns."

        );

    }

    if (BLOX_V31_FUSION_GUNS.length !== 4) {

        errors.push(

            "Expected 4 new winter fusion guns."

        );

    }

    if (errors.length > 0) {

        console.error(

            "Version 3.1 gun validation failed:",

            errors

        );

        return false;

    }

    console.log(

        "Version 3.1 gun validation passed."

    );

    return true;

}

// ============================================================

// 143. INITIALIZE PART 5

// ============================================================

function bloxV31InitializePart5() {

    bloxV31RegisterGuns();

    bloxV31ValidateGuns();

    console.table(

        bloxV31GunStatistics()

    );

}

// ============================================================

// 144. PART 5 DIAGNOSTICS

// ============================================================

function bloxV31Part5Diagnostics() {

    const checks = {

        correctGunCount:

            BLOX_V31_GUNS.length === 7,

        correctShopGunCount:

            BLOX_V31_SHOP_GUNS.length === 3,

        correctFusionGunCount:

            BLOX_V31_FUSION_GUNS.length === 4,

        allGunsRegistered:

            BLOX_V31_GUNS.every(

                gun => WEAPONS.some(

                    item => item.id === gun.id

                )

            ),

        allShopGunsHavePrices:

            BLOX_V31_SHOP_GUNS.every(

                gun => gun.price > 0

            ),

        allFusionGunsAreWinter:

            BLOX_V31_FUSION_GUNS.every(

                gun => gun.winter && gun.fusion

            )

    };

    console.table(checks);

    return {

        success:

            Object.values(checks).every(Boolean),

        checks: checks

    };

}

// ============================================================

// 146. TOTAL EXPANSION EQUIPMENT PROGRESS

// ============================================================

function bloxV31EquipmentProgress() {

    return {

        cars:

            BLOX_V31_CARS.length,

        swords:

            BLOX_V31_SWORDS.length,

        guns:

            BLOX_V31_GUNS.length,

        shopEquipment:

            BLOX_V31_SHOP_CARS.length +

            BLOX_V31_SHOP_SWORDS.length +

            BLOX_V31_SHOP_GUNS.length,

        fusionEquipment:

            BLOX_V31_FUSION_CARS.length +

            BLOX_V31_FUSION_SWORDS.length +

            BLOX_V31_FUSION_GUNS.length,

        totalNewEquipment:

            BLOX_V31_CARS.length +

            BLOX_V31_SWORDS.length +

            BLOX_V31_GUNS.length

    };

}

// ============================================================

// 157. REGISTER NEW FIGHTING STYLES

// ============================================================

function bloxV31RegisterStyles() {

    let added = 0;

    for (const style of BLOX_V31_STYLES) {

        if (!WEAPONS.some(

            existing => existing.id === style.id

        )) {

            WEAPONS.push(style);

            added++;

        }

        if (

            style.winter &&

            typeof WINTER_STYLES !== "undefined" &&

            !WINTER_STYLES.some(

                existing => existing.id === style.id

            )

        ) {

            WINTER_STYLES.push(style);

        }

    }

    console.log(

        "Version 3.1 fighting styles registered:",

        added

    );

    return added;

}

// ============================================================

// 158. FIND EXPANSION FIGHTING STYLE

// ============================================================

function bloxV31FindStyle(id) {

    return BLOX_V31_STYLES.find(

        style => style.id === id

    ) || null;

}

// ============================================================

// 159. CHECK EXPANSION FIGHTING STYLE

// ============================================================

function bloxV31IsExpansionStyle(id) {

    return Boolean(

        bloxV31FindStyle(id)

    );

}

// ============================================================

// 160. CHECK WINTER FUSION STYLE

// ============================================================

function bloxV31IsFusionStyle(id) {

    return BLOX_V31_FUSION_STYLES.some(

        style => style.id === id

    );

}

// ============================================================

// 161. GET FIGHTING STYLE PRICE

// ============================================================

function bloxV31StylePrice(id) {

    const style = bloxV31FindStyle(id);

    if (!style || style.fusion) {

        return null;

    }

    return style.price;

}

// ============================================================

// 162. CHECK PURCHASE REQUIREMENTS

// ============================================================

function bloxV31CanPurchaseStyle(id) {

    if (typeof player === "undefined" || !player) {

        return {

            success: false,

            message: "Sign in first."

        };

    }

    const style = bloxV31FindStyle(id);

    if (!style) {

        return {

            success: false,

            message: "Fighting style not found."

        };

    }

    if (style.fusion) {

        return {

            success: false,

            message:

                "Obtain this style from the Winter Fuse Machine."

        };

    }

    if (

        Array.isArray(player.ownedWeapons) &&

        player.ownedWeapons.includes(id)

    ) {

        return {

            success: false,

            message:

                "You already own this fighting style."

        };

    }

    if (player.level < style.level) {

        return {

            success: false,

            message:

                "Required level: " + style.level

        };

    }

    if (

        !Number.isFinite(Number(player.money)) ||

        Number(player.money) < style.price

    ) {

        return {

            success: false,

            message:

                "Required money: $" +

                style.price.toLocaleString()

        };

    }

    return {

        success: true,

        message:

            "Fighting style available for purchase."

    };

}

// ============================================================

// 164. GET FIGHTING STYLE INFORMATION

// ============================================================

function bloxV31StyleInformation(id) {

    const style = bloxV31FindStyle(id);

    if (!style) {

        return null;

    }

    return {

        id: style.id,

        name: style.name,

        level: style.level,

        price: style.fusion ? null : style.price,

        damage: style.damage,

        range: style.range,

        ability: style.ability,

        rarity: style.rarity,

        obtainMethod: style.obtainMethod,

        description: style.description

    };

}

// ============================================================

// 165. GET STYLE DAMAGE

// ============================================================

function bloxV31StyleDamage(id) {

    const style = bloxV31FindStyle(id);

    return style

        ? style.damage

        : null;

}

// ============================================================

// 166. GET SPECIAL ABILITY

// ============================================================

function bloxV31StyleAbility(id) {

    const style = bloxV31FindStyle(id);

    if (!style) {

        return null;

    }

    return {

        name: style.ability,

        damage: style.abilityDamage,

        cooldown: style.abilityCooldown,

        color: style.secondaryColor,

        range: style.range

    };

}

// ============================================================

// 167. GET STYLE COLORS

// ============================================================

function bloxV31StyleColors(id) {

    const style = bloxV31FindStyle(id);

    if (!style) {

        return null;

    }

    return {

        primary: style.color,

        secondary: style.secondaryColor

    };

}

// ============================================================

// 169. GET EFFECT CONFIGURATION

// ============================================================

function bloxV31StyleEffectConfig(id) {

    return BLOX_V31_STYLE_EFFECTS[id] || null;

}

// ============================================================

// 170. GET OWNED EXPANSION STYLES

// ============================================================

function bloxV31OwnedStyles() {

    if (

        typeof player === "undefined" ||

        !player ||

        !Array.isArray(player.ownedWeapons)

    ) {

        return [];

    }

    return BLOX_V31_STYLES.filter(

        style => player.ownedWeapons.includes(style.id)

    );

}

// ============================================================

// 171. GET AVAILABLE SHOP STYLES

// ============================================================

function bloxV31AvailableShopStyles() {

    return BLOX_V31_SHOP_STYLES.filter(

        style =>

            bloxV31CanPurchaseStyle(style.id).success

    );

}

// ============================================================

// 172. FIGHTING STYLE STATISTICS

// ============================================================

function bloxV31StyleStatistics() {

    return {

        newStyles: BLOX_V31_STYLES.length,

        shopStyles: BLOX_V31_SHOP_STYLES.length,

        fusionStyles: BLOX_V31_FUSION_STYLES.length,

        strongestStyle: "Infinity Combat",

        maximumStyleDamage: Math.max(

            ...BLOX_V31_STYLES.map(

                style => style.damage

            )

        ),

        totalGameStyles: WEAPONS.filter(

            weapon => weapon.category === "fighting"

        ).length

    };

}

// ============================================================

// 173. VALIDATE FIGHTING STYLES

// ============================================================

function bloxV31ValidateStyles() {

    const errors = [];

    const ids = new Set();

    for (const weapon of WEAPONS) {

        if (ids.has(weapon.id)) {

            errors.push(

                "Duplicate equipment: " + weapon.id

            );

        }

        ids.add(weapon.id);

    }

    for (const style of BLOX_V31_STYLES) {

        if (style.level > MAX_LEVEL) {

            errors.push(

                "Style exceeds maximum level: " +

                style.name

            );

        }

        if (style.damage <= 0) {

            errors.push(

                "Invalid damage: " + style.name

            );

        }

        if (!style.fusion && style.price <= 0) {

            errors.push(

                "Shop style missing price: " +

                style.name

            );

        }

        if (style.fusion && !style.winter) {

            errors.push(

                "Fusion style missing winter status: " +

                style.name

            );

        }

        if (style.category !== "fighting") {

            errors.push(

                "Invalid category: " + style.name

            );

        }

    }

    if (BLOX_V31_STYLES.length !== 6) {

        errors.push(

            "Expected 6 new fighting styles."

        );

    }

    if (BLOX_V31_SHOP_STYLES.length !== 2) {

        errors.push(

            "Expected 2 new shop fighting styles."

        );

    }

    if (BLOX_V31_FUSION_STYLES.length !== 4) {

        errors.push(

            "Expected 4 winter fusion fighting styles."

        );

    }

    if (errors.length > 0) {

        console.error(

            "Version 3.1 style validation failed:",

            errors

        );

        return false;

    }

    console.log(

        "Version 3.1 style validation passed."

    );

    return true;

}

// ============================================================

// 174. REGISTER ALL FIGHTING STYLES

// ============================================================

function bloxV31InitializePart6() {

    bloxV31RegisterStyles();

    bloxV31ValidateStyles();

    console.table(

        bloxV31StyleStatistics()

    );

}
