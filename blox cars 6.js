// Blox Cars — original script 2, function declarations.

// Load in the order specified in index.html.

// ============================================================

// PLAYER SAVE DATA

// ============================================================

function bloxRaidEnsureSave() {

    if (!player) return null;

    if (!player.winterRaid) {

        player.winterRaid = {

            highestWave: 0,

            completedRaids: 0,

            bossesDefeated: 0,

            totalSnowflakes: 0,

            attempts: 0,

            fastestTime: null

        };

    }

    return player.winterRaid;

}

// ============================================================

// SNOWFLAKE REWARDS

// ============================================================

function bloxRaidStage(wave) {

    return Math.min(

        5,

        Math.floor((Math.max(1, wave) - 1) / 5)

    );

}

function bloxRaidSnowflakeReward(wave) {

    return BLOX_WINTER_RAID.rewardBase *

        Math.pow(2, bloxRaidStage(wave));

}

function bloxRaidRewardTable() {

    return Array.from({ length: 6 }, (_, index) => ({

        firstWave: index * 5 + 1,

        lastWave: index * 5 + 5,

        eachWave: 20 * Math.pow(2, index),

        fiveWaveTotal: 100 * Math.pow(2, index)

    }));

}

// ============================================================

// RAID ARENA LOCATION

// ============================================================

function bloxRaidFindArena() {

    const middle = ISLANDS.find(

        island => island.id === "middle"

    );

    if (!middle) {

        throw new Error("Middle Island was not found.");

    }

    // The arena is located on Middle Island.

    // No normal island NPCs are added.

    return {

        x: middle.x,

        y: WORLD_GROUND_LEVEL,

        z: middle.z

    };

}

// ============================================================

// RAID ENEMY DEFINITIONS

// ============================================================

function bloxRaidEnemyDefinition(wave, isBoss) {

    const stage = bloxRaidStage(wave);

    const config = BLOX_RAID_STAGES[stage];

    return {

        id: "winterRaid_" + wave + "_" +

            (isBoss ? "boss" : "enemy"),

        name: isBoss ? config.boss : config.enemy,

        level: Math.max(1, wave * 8),

        hp: isBoss

            ? Math.round(config.hp * 8)

            : Math.round(config.hp * (1 + wave * 0.08)),

        damage: isBoss

            ? Math.round(config.damage * 2.5)

            : config.damage,

        color: config.color,

        boss: isBoss,

        // Rewards are handled by the raid system.

        xp: 0,

        money: 0,

        item: null,

        island: "middle"

    };

}

// ============================================================

// BUILD WINTER RAID ARENA

// ============================================================

function bloxRaidCreateArena() {

    if (!scene) return;

    const location = bloxRaidFindArena();

    const group = new THREE.Group();

    group.position.set(

        location.x,

        location.y,

        location.z

    );

    const ground = new THREE.Mesh(

        new THREE.CylinderGeometry(

            BLOX_WINTER_RAID.arenaRadius,

            BLOX_WINTER_RAID.arenaRadius,

            2,

            64

        ),

        new THREE.MeshStandardMaterial({

            color: 0x9fe8ff,

            roughness: 0.52,

            metalness: 0.18

        })

    );

    ground.position.y = -1;

    group.add(ground);

    const ring = new THREE.Mesh(

        new THREE.TorusGeometry(

            BLOX_WINTER_RAID.arenaRadius - 4,

            1.5,

            8,

            80

        ),

        new THREE.MeshStandardMaterial({

            color: 0x61c9ff,

            emissive: 0x1378bb,

            emissiveIntensity: 0.6

        })

    );

    ring.rotation.x = Math.PI / 2;

    ring.position.y = 1;

    group.add(ring);

    for (let i = 0; i < 12; i++) {

        const angle = i * Math.PI * 2 / 12;

        const crystal = new THREE.Mesh(

            new THREE.ConeGeometry(3.2, 14, 6),

            new THREE.MeshStandardMaterial({

                color: 0xd5f8ff,

                emissive: 0x2365a6,

                emissiveIntensity: 0.4

            })

        );

        crystal.position.set(

            Math.cos(angle) * 82,

            7,

            Math.sin(angle) * 82

        );

        group.add(crystal);

    }

    scene.add(group);

    bloxRaid.arena = group;

}

// ============================================================

// SPAWN RAID ENEMIES

// ============================================================

function bloxRaidSpawnEnemy(wave, isBoss, index, count) {

    const definition = bloxRaidEnemyDefinition(

        wave,

        isBoss

    );

    const angle = index * Math.PI * 2 / count;

    const radius = isBoss

        ? 30

        : BLOX_WINTER_RAID.enemySpawnRadius;

    const position = new THREE.Vector3(

        bloxRaid.origin.x + Math.cos(angle) * radius,

        bloxRaid.origin.y,

        bloxRaid.origin.z + Math.sin(angle) * radius

    );

    const npc = spawnEnemy(definition, position);

    npc.winterRaidEnemy = true;

    npc.winterRaidWave = wave;

    npc.winterRaidBoss = isBoss;

    // Normal NPCs respawn.

    // Winter Raid enemies must NOT respawn.

    npc.respawnAt = Number.MAX_SAFE_INTEGER;

    bloxRaid.enemies.push(npc);

    return npc;

}

function bloxRaidSpawnGroup(wave, isBoss) {

    const count = isBoss

        ? 1

        : BLOX_WINTER_RAID.enemiesPerWave;

    for (let i = 0; i < count; i++) {

        bloxRaidSpawnEnemy(

            wave,

            isBoss,

            i,

            count

        );

    }

}

// ============================================================

// DELETE ONLY RAID ENEMIES

// ============================================================

function bloxRaidClearEnemies() {

    for (const npc of bloxRaid.enemies) {

        npc.alive = false;

        npc.respawnAt = Number.MAX_SAFE_INTEGER;

        if (npc.model && npc.model.parent) {

            npc.model.parent.remove(npc.model);

        }

        const mobIndex = mobs.indexOf(npc);

        if (mobIndex >= 0) {

            mobs.splice(mobIndex, 1);

        }

        const bossIndex = bosses.indexOf(npc);

        if (bossIndex >= 0) {

            bosses.splice(bossIndex, 1);

        }

    }

    bloxRaid.enemies.length = 0;

}

// ============================================================

// START RAID

// ============================================================

function bloxRaidStart() {
    return false;

    if (!gameplayActive() || !playerRig) {

        toast("Sign in and start the game first!");

        return false;

    }

    if (bloxRaid.active) {

        toast("A Winter Raid is already running!");

        return false;

    }

    if (Number(player.level || 1) <

        BLOX_WINTER_RAID.minimumLevel) {

        toast("You need a higher level!");

        return false;

    }

    const save = bloxRaidEnsureSave();

    const origin = bloxRaidFindArena();

    bloxRaid.active = true;

    bloxRaid.wave = 0;

    bloxRaid.phase = "starting";

    bloxRaid.origin = origin;

    bloxRaid.completedWaves = 0;

    bloxRaid.earnedSnowflakes = 0;

    bloxRaid.bossCount = 0;

    bloxRaid.startTime = Date.now();

    bloxRaid.previousHealth = Number(player.hp) || 0;

    bloxRaid.previousPosition =

        playerRig.root.position.clone();

    save.attempts++;

    saveGame();

    bloxRaidCreateArena();

    playerRig.root.position.set(

        origin.x,

        origin.y + 3,

        origin.z

    );

    closeMenu();

    toast("❄️ WINTER RAID STARTED!");

    bloxRaidNextWave();

    return true;

}

// ============================================================

// START NEXT WAVE

// ============================================================

function bloxRaidNextWave() {

    if (!bloxRaid.active) return;

    bloxRaidClearEnemies();

    if (bloxRaid.wave >= BLOX_WINTER_RAID.maxWaves) {

        bloxRaidFinish();

        return;

    }

    bloxRaid.wave++;

    bloxRaid.phase = "enemies";

    const stage = bloxRaidStage(bloxRaid.wave);

    const config = BLOX_RAID_STAGES[stage];

    bloxRaidSpawnGroup(bloxRaid.wave, false);

    bloxRaid.message =

        "Wave " + bloxRaid.wave +

        ": Defeat the " + config.enemy + "s!";

    toast("⚔️ " + bloxRaid.message);

}

// ============================================================

// BOSS AFTER EVERY FIVE WAVES

// ============================================================

function bloxRaidStartBoss() {

    if (!bloxRaid.active) return;

    bloxRaidClearEnemies();

    bloxRaid.phase = "boss";

    const config =

        BLOX_RAID_STAGES[bloxRaidStage(bloxRaid.wave)];

    bloxRaidSpawnGroup(bloxRaid.wave, true);

    bloxRaid.message =

        "👑 BOSS: " + config.boss;

    toast(bloxRaid.message);

}

// ============================================================

// PAY WAVE REWARDS

// ============================================================

function bloxRaidPayWave() {

    const wave = bloxRaid.wave;

    const amount = bloxRaidSnowflakeReward(wave);

    addSnowflakes(amount);

    bloxRaid.earnedSnowflakes += amount;

    bloxRaid.completedWaves++;

    const save = bloxRaidEnsureSave();

    save.highestWave = Math.max(

        save.highestWave || 0,

        wave

    );

    save.totalSnowflakes += amount;

    // Additional XP and money.

    gainXP(wave * 300);

    gainMoney(wave * 150);

    saveGame();

    updateHUD();

    toast(

        "❄️ WAVE " + wave +

        " COMPLETE! +" + amount +

        " Snowflakes"

    );

}

// ============================================================

// BOSS REWARDS

// ============================================================

function bloxRaidBossDefeated() {

    const save = bloxRaidEnsureSave();

    save.bossesDefeated++;

    bloxRaid.bossCount++;

    gainXP(bloxRaid.wave * 1000);

    gainMoney(bloxRaid.wave * 500);

    saveGame();

    bloxRaidCompleteWave();

}

// ============================================================

// COMPLETE A WAVE

// ============================================================

function bloxRaidCompleteWave() {

    if (!bloxRaid.active) return;

    bloxRaidPayWave();

    if (bloxRaid.wave >= BLOX_WINTER_RAID.maxWaves) {

        bloxRaidFinish();

        return;

    }

    bloxRaidNextWave();

}

// ============================================================

// WATCH FOR ALL ENEMIES DEFEATED

// ============================================================

function bloxRaidCheckEnemies() {

    if (!bloxRaid.active) return;

    if (

        bloxRaid.phase !== "enemies" &&

        bloxRaid.phase !== "boss"

    ) {

        return;

    }

    if (!bloxRaid.enemies.length) return;

    const alive = bloxRaid.enemies.some(

        npc => npc.alive && npc.hp > 0

    );

    if (alive) return;

    if (bloxRaid.phase === "boss") {

        bloxRaidBossDefeated();

        return;

    }

    if (

        bloxRaid.phase === "enemies" &&

        bloxRaid.wave % BLOX_WINTER_RAID.bossEvery === 0

    ) {

        bloxRaidStartBoss();

        return;

    }

    bloxRaidCompleteWave();

}

// ============================================================

// FINISH ALL 30 WAVES

// ============================================================

function bloxRaidFinish() {

    if (!bloxRaid.active) return;

    const elapsed = Date.now() - bloxRaid.startTime;

    const save = bloxRaidEnsureSave();

    save.completedRaids++;

    if (

        save.fastestTime === null ||

        elapsed < save.fastestTime

    ) {

        save.fastestTime = elapsed;

    }

    // Grant the title only if the original

    // title system supports custom raid titles.

    if (!Array.isArray(player.winterRaidTitles)) {

        player.winterRaidTitles = [];

    }

    if (!player.winterRaidTitles.includes(

        "Winter Champion"

    )) {

        player.winterRaidTitles.push(

            "Winter Champion"

        );

    }

    gainXP(100000);

    gainMoney(50000);

    saveGame();

    toast(

        "🏆 ALL 30 WAVES COMPLETED! " +

        "WINTER CHAMPION!"

    );

    bloxRaidStop(true);

}

// ============================================================

// STOP OR LEAVE RAID

// ============================================================

function bloxRaidStop(completed = false) {

    if (!bloxRaid.active) return;

    bloxRaid.active = false;

    bloxRaid.phase = "idle";

    bloxRaidClearEnemies();

    if (bloxRaid.arena) {

        if (bloxRaid.arena.parent) {

            bloxRaid.arena.parent.remove(

                bloxRaid.arena

            );

        }

        bloxRaid.arena = null;

    }

    if (

        playerRig &&

        bloxRaid.previousPosition

    ) {

        playerRig.root.position.copy(

            bloxRaid.previousPosition

        );

    }

    if (player && playerRig) {

        player.x = playerRig.root.position.x;

        player.y = playerRig.root.position.y;

        player.z = playerRig.root.position.z;

    }

    saveGame();

    if (!completed) {

        toast(

            "❄️ Winter Raid ended. " +

            "You kept your earned rewards!"

        );

    }

}

function bloxRaidEnsureHUD() {

    if (bloxRaidHUD) return bloxRaidHUD;

    bloxRaidHUD = document.createElement("div");

    bloxRaidHUD.id = "bloxWinterRaidHUD";

    bloxRaidHUD.style.cssText = `

        position:fixed;

        right:16px;

        bottom:120px;

        z-index:1500;

        width:220px;

        padding:15px;

        border-radius:15px;

        background:rgba(7,28,52,.94);

        border:2px solid #69d7ff;

        color:white;

        font-family:Arial,sans-serif;

        box-shadow:0 0 25px #38bdf844;

        pointer-events:none;

        display:none;

    `;

    document.body.appendChild(bloxRaidHUD);

    return bloxRaidHUD;

}

function bloxRaidUpdateHUD() {

    const element = bloxRaidEnsureHUD();

    if (!bloxRaid.active) {

        element.style.display = "none";

        return;

    }

    element.style.display = "block";

    const alive = bloxRaid.enemies.filter(

        npc => npc.alive && npc.hp > 0

    ).length;

    element.innerHTML = `

        <div style="font-weight:900;color:#7dd3fc">

            ❄️ WINTER RAID

        </div>

        <div style="margin-top:10px">

            ⚔️ Wave: ${bloxRaid.wave}/30

        </div>

        <div style="margin-top:6px">

            👹 Enemies Left: ${alive}

        </div>

        <div style="margin-top:6px">

            ❄️ Earned: ${bloxRaid.earnedSnowflakes}

        </div>

        <div style="margin-top:6px;color:#fde68a">

            ${bloxRaid.phase === "boss"

                ? "👑 BOSS BATTLE!"

                : "⚔️ ENEMY WAVE"}

        </div>

    `;

}

// ============================================================

// WINTER RAID MENU

// ============================================================

function bloxRaidRenderMenu() {

    if (!player) return;

    const save = bloxRaidEnsureSave();

    const rewards = bloxRaidRewardTable();

    const rows = rewards.map(row => `

        <tr>

            <td style="padding:8px">

                ${row.firstWave}–${row.lastWave}

            </td>

            <td style="padding:8px">

                ❄️ ${row.eachWave}

            </td>

            <td style="padding:8px">

                ❄️ ${row.fiveWaveTotal}

            </td>

        </tr>

    `).join("");

    const html = `

        <div style="padding:14px;color:white">

            <h2 style="text-align:center;color:#7dd3fc">

                ❄️ WINTER RAID

            </h2>

            <p style="text-align:center">

                Survive 30 waves and defeat six bosses!

            </p>

            <div style="

                padding:15px;

                background:#0c304f;

                border-radius:12px;

                margin-bottom:15px;

            ">

                🏆 Highest Wave: ${save.highestWave || 0}

                <br><br>

                👑 Bosses Defeated:

                ${save.bossesDefeated || 0}

                <br><br>

                ❄️ Total Earned:

                ${save.totalSnowflakes || 0}

                <br><br>

                ✅ Completed Raids:

                ${save.completedRaids || 0}

            </div>

            <table style="width:100%;text-align:center">

                <tr style="color:#7dd3fc">

                    <th>Waves</th>

                    <th>Each</th>

                    <th>Total</th>

                </tr>

                ${rows}

            </table>

            <p style="text-align:center;color:#fde68a">

                🏆 Complete all 30 waves:

                6,300 Snowflakes!

            </p>

            <button

                data-action="${bloxRaid.active

                    ? "bloxRaidLeave"

                    : "bloxRaidStart"}"

                style="

                    width:100%;

                    padding:15px;

                    margin-top:16px;

                    background:${bloxRaid.active

                        ? "#dc4559"

                        : "#159be6"};

                    color:white;

                    border:0;

                    border-radius:12px;

                    font-weight:bold;

                    cursor:pointer;

                "

            >

                ${bloxRaid.active

                    ? "❌ LEAVE RAID"

                    : "⚔️ START WINTER RAID"}

            </button>

        </div>

    `;

    menuContent(html, "❄️ Winter Raid");

}

// ============================================================

// 4. RANDOM NUMBER GENERATOR

// ============================================================

function winterRobotRandom(minimum, maximum) {

    const min = Math.ceil(minimum);

    const max = Math.floor(maximum);

    return Math.floor(

        Math.random() * (max - min + 1)

    ) + min;

}

// ============================================================

// 5. FIND WINTER CAR

// ============================================================

function winterRobotFindCar(id) {

    if (!id) {

        return null;

    }

    return CARS.find(car => car.id === id) ||

        (

            typeof WINTER_CARS !== "undefined"

                ? WINTER_CARS.find(car => car.id === id)

                : null

        ) ||

        null;

}

// ============================================================

// 6. FIND WINTER WEAPON

// ============================================================

function winterRobotFindWeapon(id) {

    if (!id) {

        return null;

    }

    const collections = [

        WEAPONS

    ];

    if (typeof WINTER_SWORDS !== "undefined") {

        collections.push(WINTER_SWORDS);

    }

    if (typeof WINTER_GUNS !== "undefined") {

        collections.push(WINTER_GUNS);

    }

    if (typeof WINTER_STYLES !== "undefined") {

        collections.push(WINTER_STYLES);

    }

    for (const collection of collections) {

        const found = collection.find(

            item => item.id === id

        );

        if (found) {

            return found;

        }

    }

    return null;

}

// ============================================================

// 7. CHECK WHETHER AN ITEM IS A WINTER ITEM

// ============================================================

function winterRobotIsWinterItem(id, kind) {

    if (!id) {

        return false;

    }

    const winterCollections = [

        typeof WINTER_CARS !== "undefined"

            ? WINTER_CARS

            : [],

        typeof WINTER_SWORDS !== "undefined"

            ? WINTER_SWORDS

            : [],

        typeof WINTER_GUNS !== "undefined"

            ? WINTER_GUNS

            : [],

        typeof WINTER_STYLES !== "undefined"

            ? WINTER_STYLES

            : []

    ];

    for (const collection of winterCollections) {

        const found = collection.some(

            item => item.id === id

        );

        if (found) {

            return true;

        }

    }

    const item = kind === "car"

        ? winterRobotFindCar(id)

        : winterRobotFindWeapon(id);

    if (!item) {

        return false;

    }

    if (

        item.winter === true ||

        item.winterExclusive === true ||

        item.winterFusion === true

    ) {

        return true;

    }

    return false;

}

// ============================================================

// 8. DETERMINE ITEM CATEGORY

// ============================================================

function winterRobotItemCategory(id, kind) {

    if (kind === "car") {

        return "car";

    }

    const weapon = winterRobotFindWeapon(id);

    if (!weapon) {

        return null;

    }

    if (weapon.category === "gun") {

        return "gun";

    }

    if (weapon.category === "fighting") {

        return "fighting";

    }

    return "sword";

}

// ============================================================

// 9. CHECK WHETHER ITEM WAS FUSED

// ============================================================

function winterRobotIsFusionItem(id, kind) {

    const item = kind === "car"

        ? winterRobotFindCar(id)

        : winterRobotFindWeapon(id);

    if (!item) {

        return false;

    }

    return (

        item.fusion === true ||

        item.winterFusion === true

    );

}

// ============================================================

// 10. GET REWARD RANGE

// ============================================================

function winterRobotRewardRange(id, kind) {

    if (!winterRobotIsWinterItem(id, kind)) {

        return null;

    }

    if (winterRobotIsFusionItem(id, kind)) {

        return WINTER_ROBOT_REWARDS.fusion;

    }

    const category = winterRobotItemCategory(

        id,

        kind

    );

    return WINTER_ROBOT_REWARDS[category] || null;

}

// ============================================================

// 11. GENERATE SNOWFLAKE REWARD

// ============================================================

function winterRobotGenerateReward(id, kind) {

    const range = winterRobotRewardRange(

        id,

        kind

    );

    if (!range) {

        return null;

    }

    const baseAmount = winterRobotRandom(

        range.minimum,

        range.maximum

    );

    const jackpot = Math.random() <

        WINTER_ROBOT_CONFIG.jackpotChance;

    const multiplier = jackpot

        ? WINTER_ROBOT_CONFIG.jackpotMultiplier

        : 1;

    return {

        amount: baseAmount * multiplier,

        baseAmount,

        jackpot,

        multiplier

    };

}

// ============================================================

// 12. CHECK WHETHER PLAYER OWNS ITEM

// ============================================================

function winterRobotPlayerOwns(id, kind) {

    if (!player) {

        return false;

    }

    const inventory = kind === "car"

        ? player.ownedCars

        : player.ownedWeapons;

    return (

        Array.isArray(inventory) &&

        inventory.includes(id)

    );

}

// ============================================================

// 13. PROTECT EQUIPPED ITEMS

// ============================================================

function winterRobotIsEquipped(id, kind) {

    if (!player) {

        return false;

    }

    if (kind === "car") {

        return (

            player.car === id ||

            player.equippedCar === id

        );

    }

    return (

        player.weapon === id ||

        player.equippedWeapon === id

    );

}

// ============================================================

// 14. VALIDATE WINTER ROBOT EXCHANGE

// ============================================================

function winterRobotCanExchange(id, kind) {

    if (!player) {

        return {

            success: false,

            message: "Sign in first."

        };

    }

    if (!winterRobotIsWinterItem(id, kind)) {

        return {

            success: false,

            message: "The Winter Robot only accepts winter items."

        };

    }

    if (!winterRobotPlayerOwns(id, kind)) {

        return {

            success: false,

            message: "You do not own this item."

        };

    }

    if (id === "karate") {

        return {

            success: false,

            message: "Your starting Karate cannot be exchanged."

        };

    }

    if (

        WINTER_ROBOT_CONFIG.protectEquippedItems &&

        winterRobotIsEquipped(id, kind)

    ) {

        return {

            success: false,

            message: "Unequip this item before exchanging it."

        };

    }

    return {

        success: true,

        message: "Item is ready for exchange."

    };

}

// ============================================================

// 17. CREATE ROBOT MATERIAL

// ============================================================

function winterRobotMaterial(color, options = {}) {

    return new THREE.MeshStandardMaterial({

        color: color,

        metalness: options.metalness ?? 0.5,

        roughness: options.roughness ?? 0.3,

        emissive: options.emissive ?? 0x000000,

        emissiveIntensity:

            options.emissiveIntensity ?? 0

    });

}

// ============================================================

// 18. CREATE ROBOT BOX

// ============================================================

function winterRobotBox(

    parent,

    width,

    height,

    depth,

    x,

    y,

    z,

    material

) {

    const geometry = new THREE.BoxGeometry(

        width,

        height,

        depth

    );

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

// ============================================================

// 19. CREATE ROBOT CYLINDER

// ============================================================

function winterRobotCylinder(

    parent,

    radiusTop,

    radiusBottom,

    height,

    x,

    y,

    z,

    material

) {

    const mesh = new THREE.Mesh(

        new THREE.CylinderGeometry(

            radiusTop,

            radiusBottom,

            height,

            16

        ),

        material

    );

    mesh.position.set(x, y, z);

    mesh.castShadow = true;

    parent.add(mesh);

    return mesh;

}

// ============================================================

// 20. CREATE ROBOT SPHERE

// ============================================================

function winterRobotSphere(

    parent,

    radius,

    x,

    y,

    z,

    material

) {

    const mesh = new THREE.Mesh(

        new THREE.SphereGeometry(

            radius,

            16,

            12

        ),

        material

    );

    mesh.position.set(x, y, z);

    parent.add(mesh);

    return mesh;

}

// ============================================================

// 21. CREATE FLOATING ROBOT NAME

// ============================================================

function winterRobotNameSprite() {

    const canvas = document.createElement("canvas");

    canvas.width = 512;

    canvas.height = 128;

    const context = canvas.getContext("2d");

    if (!context) {

        return null;

    }

    context.fillStyle = "rgba(5,25,48,0.85)";

    context.fillRect(

        0,

        0,

        canvas.width,

        canvas.height

    );

    context.strokeStyle = "#68e8ff";

    context.lineWidth = 8;

    context.strokeRect(

        5,

        5,

        canvas.width - 10,

        canvas.height - 10

    );

    context.textAlign = "center";

    context.textBaseline = "middle";

    context.font = "bold 52px Arial";

    context.fillStyle = "#ffffff";

    context.fillText(

        "WINTER ROBOT",

        256,

        64

    );

    const texture = new THREE.CanvasTexture(canvas);

    const material = new THREE.SpriteMaterial({

        map: texture,

        transparent: true,

        depthWrite: false

    });

    const sprite = new THREE.Sprite(material);

    sprite.scale.set(35, 9, 1);

    return sprite;

}

// ============================================================

// 22. CREATE WINTER ROBOT 3D MODEL

// ============================================================

function createWinterRobot() {
    return null;

    if (!scene) {

        return null;

    }

    if (

        winterRobotState.created &&

        winterRobotState.model

    ) {

        return winterRobotState.model;

    }

    const middle = ISLANDS.find(

        island => island.id === "middle"

    );

    if (!middle) {

        console.error(

            "Winter Robot: Middle Island not found!"

        );

        return null;

    }

    const robot = new THREE.Group();

    robot.name = "BloxCarsWinterRobotV30";

    // Position away from the Winter Fuse Machine.

    robot.position.set(

        middle.x + 105,

        WORLD_GROUND_LEVEL,

        middle.z + 75

    );

    winterRobotState.position = robot.position.clone();

    // ========================================================

    // MATERIALS

    // ========================================================

    const metal = winterRobotMaterial(

        WINTER_ROBOT_GRAPHICS.darkMetal

    );

    const bodyMaterial = winterRobotMaterial(

        WINTER_ROBOT_GRAPHICS.bodyColor

    );

    const iceMaterial = winterRobotMaterial(

        WINTER_ROBOT_GRAPHICS.lightMetal

    );

    const glowMaterial = winterRobotMaterial(

        WINTER_ROBOT_GRAPHICS.eyeColor,

        {

            emissive: 0x00ffff,

            emissiveIntensity: 1.5

        }

    );

    const goldMaterial = winterRobotMaterial(

        WINTER_ROBOT_GRAPHICS.goldColor,

        {

            metalness: 0.8,

            roughness: 0.2

        }

    );

    // ========================================================

    // PLATFORM

    // ========================================================

    winterRobotCylinder(

        robot,

        18,

        20,

        3,

        0,

        1.5,

        0,

        metal

    );

    winterRobotCylinder(

        robot,

        17,

        17,

        1,

        0,

        3.5,

        0,

        glowMaterial

    );

    winterRobotCylinder(

        robot,

        15,

        15,

        2,

        0,

        5,

        0,

        iceMaterial

    );

    // ========================================================

    // LEGS

    // ========================================================

    winterRobotBox(

        robot,

        5,

        12,

        6,

        -6,

        12,

        0,

        metal

    );

    winterRobotBox(

        robot,

        5,

        12,

        6,

        6,

        12,

        0,

        metal

    );

    // Feet.

    winterRobotBox(

        robot,

        7,

        3,

        10,

        -6,

        7,

        -2,

        bodyMaterial

    );

    winterRobotBox(

        robot,

        7,

        3,

        10,

        6,

        7,

        -2,

        bodyMaterial

    );

    // ========================================================

    // BODY

    // ========================================================

    winterRobotBox(

        robot,

        23,

        22,

        12,

        0,

        28,

        0,

        bodyMaterial

    );

    // Chest panel.

    winterRobotBox(

        robot,

        15,

        12,

        1.5,

        0,

        29,

        -6.6,

        metal

    );

    // Glowing chest core.

    winterRobotSphere(

        robot,

        4,

        0,

        29,

        -8,

        glowMaterial

    );

    // Gold chest decoration.

    winterRobotBox(

        robot,

        14,

        1,

        1,

        0,

        36,

        -7,

        goldMaterial

    );

    // ========================================================

    // HEAD

    // ========================================================

    winterRobotBox(

        robot,

        4,

        5,

        4,

        0,

        42,

        0,

        metal

    );

    winterRobotBox(

        robot,

        18,

        13,

        13,

        0,

        51,

        0,

        iceMaterial

    );

    // Face plate.

    winterRobotBox(

        robot,

        15,

        9,

        1,

        0,

        51,

        -7,

        metal

    );

    // Left eye.

    const leftEye = winterRobotBox(

        robot,

        4,

        3,

        1,

        -4.5,

        53,

        -7.8,

        glowMaterial

    );

    // Right eye.

    const rightEye = winterRobotBox(

        robot,

        4,

        3,

        1,

        4.5,

        53,

        -7.8,

        glowMaterial

    );

    winterRobotAnimation.eyes = [

        leftEye,

        rightEye

    ];

    // Robot mouth.

    winterRobotBox(

        robot,

        8,

        1,

        1,

        0,

        47.5,

        -7.8,

        goldMaterial

    );

    // Antenna.

    winterRobotCylinder(

        robot,

        0.7,

        0.7,

        7,

        0,

        61,

        0,

        metal

    );

    winterRobotSphere(

        robot,

        2,

        0,

        65,

        0,

        glowMaterial

    );

    // ========================================================

    // LEFT ARM

    // ========================================================

    const leftArm = new THREE.Group();

    leftArm.position.set(-14, 37, 0);

    robot.add(leftArm);

    winterRobotBox(

        leftArm,

        7,

        17,

        7,

        0,

        -8,

        0,

        bodyMaterial

    );

    winterRobotBox(

        leftArm,

        9,

        6,

        9,

        0,

        -18,

        0,

        metal

    );

    // ========================================================

    // RIGHT ARM

    // ========================================================

    const rightArm = new THREE.Group();

    rightArm.position.set(14, 37, 0);

    robot.add(rightArm);

    winterRobotBox(

        rightArm,

        7,

        17,

        7,

        0,

        -8,

        0,

        bodyMaterial

    );

    winterRobotBox(

        rightArm,

        9,

        6,

        9,

        0,

        -18,

        0,

        metal

    );

    winterRobotAnimation.leftArm = leftArm;

    winterRobotAnimation.rightArm = rightArm;

    // ========================================================

    // FLOATING SNOWFLAKE

    // ========================================================

    const snowflake = new THREE.Group();

    const snowflakeMaterial = glowMaterial;

    for (let i = 0; i < 6; i++) {

        const branch = winterRobotBox(

            snowflake,

            1,

            12,

            1,

            0,

            0,

            0,

            snowflakeMaterial

        );

        branch.rotation.z = (

            i * Math.PI

        ) / 6;

    }

    snowflake.position.set(

        0,

        73,

        0

    );

    robot.add(snowflake);

    winterRobotAnimation.snowflake = snowflake;

    // ========================================================

    // FLOATING NAME

    // ========================================================

    const nameSprite = winterRobotNameSprite();

    if (nameSprite) {

        nameSprite.position.set(

            0,

            88,

            0

        );

        robot.add(nameSprite);

    }

    // ========================================================

    // FINISH

    // ========================================================

    scene.add(robot);

    winterRobotState.model = robot;

    winterRobotState.created = true;

    console.log(

        "Winter Robot 3D model created on Middle Island!"

    );

    return robot;

}

// ============================================================

// 23. ANIMATE WINTER ROBOT

// ============================================================

function updateWinterRobotAnimation(dt) {

    if (

        !winterRobotState.created ||

        !winterRobotState.model

    ) {

        return;

    }

    winterRobotAnimation.time += (

        dt * WINTER_ROBOT_GRAPHICS.animationSpeed

    );

    const t = winterRobotAnimation.time;

    // Left arm waves.

    if (winterRobotAnimation.leftArm) {

        winterRobotAnimation.leftArm.rotation.z =

            Math.sin(t * 1.5) * 0.12;

    }

    // Right arm moves opposite.

    if (winterRobotAnimation.rightArm) {

        winterRobotAnimation.rightArm.rotation.z =

            -Math.sin(t * 1.5) * 0.12;

    }

    // Rotate the snowflake.

    if (winterRobotAnimation.snowflake) {

        winterRobotAnimation.snowflake.rotation.y +=

            dt * 1.5;

        winterRobotAnimation.snowflake.rotation.z +=

            dt * 0.4;

        winterRobotAnimation.snowflake.position.y =

            73 + Math.sin(t * 2) * 1.5;

    }

    // Pulsing eyes.

    const brightness =

        0.8 + Math.sin(t * 3) * 0.3;

    for (

        const eye of winterRobotAnimation.eyes

    ) {

        if (eye && eye.material) {

            eye.material.emissiveIntensity =

                brightness;

        }

    }

}

// ============================================================

// 24. GET DISTANCE FROM PLAYER TO ROBOT

// ============================================================

function winterRobotDistance() {

    if (

        !playerRig ||

        !playerRig.root ||

        !winterRobotState.position

    ) {

        return Infinity;

    }

    return playerRig.root.position.distanceTo(

        winterRobotState.position

    );

}

// ============================================================

// 25. CHECK IF PLAYER IS NEAR ROBOT

// ============================================================

function winterRobotPlayerNearby() {

    if (!gameplayActive()) {

        return false;

    }

    return (

        winterRobotDistance() <=

        WINTER_ROBOT_CONFIG.interactionDistance

    );

}

// ============================================================

// 27. GET ALL OWNED WINTER ITEMS

// ============================================================

function winterRobotOwnedItems() {

    if (!player) {

        return [];

    }

    const results = [];

    const cars = Array.isArray(player.ownedCars)

        ? player.ownedCars

        : [];

    const weapons = Array.isArray(player.ownedWeapons)

        ? player.ownedWeapons

        : [];

    for (const id of cars) {

        if (!winterRobotIsWinterItem(id, "car")) {

            continue;

        }

        const item = winterRobotFindCar(id);

        if (!item) {

            continue;

        }

        results.push({

            id: id,

            name: item.name,

            kind: "car",

            category: "car",

            fusion: winterRobotIsFusionItem(

                id,

                "car"

            ),

            equipped: winterRobotIsEquipped(

                id,

                "car"

            )

        });

    }

    for (const id of weapons) {

        if (!winterRobotIsWinterItem(id, "weapon")) {

            continue;

        }

        const item = winterRobotFindWeapon(id);

        if (!item) {

            continue;

        }

        results.push({

            id: id,

            name: item.name,

            kind: "weapon",

            category: winterRobotItemCategory(

                id,

                "weapon"

            ),

            fusion: winterRobotIsFusionItem(

                id,

                "weapon"

            ),

            equipped: winterRobotIsEquipped(

                id,

                "weapon"

            )

        });

    }

    return results;

}

// ============================================================

// 28. CATEGORY EMOJI

// ============================================================

function winterRobotCategoryEmoji(category) {

    switch (category) {

        case "car":

            return "🚗";

        case "sword":

            return "⚔️";

        case "gun":

            return "🔫";

        case "fighting":

            return "🥋";

        default:

            return "❄️";

    }

}

// ============================================================

// 29. CREATE WINTER ROBOT MENU

// ============================================================

function winterRobotCreateMenu() {

    if (winterRobotMenuOverlay) {

        return winterRobotMenuOverlay;

    }

    const overlay = document.createElement("div");

    overlay.id = "winterRobotMenuV30";

    Object.assign(overlay.style, {

        position: "fixed",

        inset: "0",

        display: "none",

        justifyContent: "center",

        alignItems: "center",

        background: "rgba(0,10,30,0.85)",

        backdropFilter: "blur(8px)",

        zIndex: "99999",

        padding: "15px",

        boxSizing: "border-box"

    });

    const panel = document.createElement("div");

    panel.id = "winterRobotPanelV30";

    Object.assign(panel.style, {

        width: "min(850px, 100%)",

        maxHeight: "90vh",

        overflowY: "auto",

        background:

            "linear-gradient(145deg,#07192e,#123c5b)",

        color: "white",

        border: "3px solid #51dfff",

        borderRadius: "22px",

        boxShadow:

            "0 0 45px rgba(0,220,255,0.35)",

        padding: "22px",

        fontFamily:

            "Arial, sans-serif",

        boxSizing: "border-box"

    });

    const header = document.createElement("div");

    Object.assign(header.style, {

        display: "flex",

        justifyContent: "space-between",

        alignItems: "center",

        gap: "15px",

        marginBottom: "15px"

    });

    const heading = document.createElement("h2");

    heading.textContent = "❄️🤖 WINTER ROBOT";

    heading.style.margin = "0";

    heading.style.fontSize = "26px";

    const closeButton = document.createElement("button");

    closeButton.type = "button";

    closeButton.textContent = "✖";

    Object.assign(closeButton.style, {

        background: "#e14b63",

        color: "white",

        border: "none",

        padding: "10px 15px",

        borderRadius: "10px",

        fontSize: "20px",

        cursor: "pointer"

    });

    closeButton.addEventListener(

        "click",

        winterRobotCloseMenu

    );

    header.append(

        heading,

        closeButton

    );

    const content = document.createElement("div");

    content.id = "winterRobotContentV30";

    panel.append(

        header,

        content

    );

    overlay.append(panel);

    document.body.append(overlay);

    winterRobotMenuOverlay = overlay;

    winterRobotMenuContent = content;

    // Close by clicking outside the panel.

    overlay.addEventListener("click", event => {

        if (event.target === overlay) {

            winterRobotCloseMenu();

        }

    });

    return overlay;

}

// ============================================================

// 30. CREATE MENU BUTTON

// ============================================================

function winterRobotButton(

    text,

    callback,

    color = "#159be6"

) {

    const button = document.createElement("button");

    button.type = "button";

    button.textContent = text;

    Object.assign(button.style, {

        background: color,

        color: "white",

        border: "none",

        borderRadius: "12px",

        padding: "12px 18px",

        fontWeight: "bold",

        fontSize: "15px",

        cursor: "pointer",

        margin: "5px"

    });

    button.addEventListener("click", callback);

    return button;

}

// ============================================================

// 31. CREATE WINTER ITEM CARD

// ============================================================

function winterRobotItemCard(item) {

    const card = document.createElement("div");

    Object.assign(card.style, {

        background: "#16344f",

        border: "1px solid #3f8eb0",

        borderRadius: "14px",

        padding: "15px",

        marginBottom: "12px"

    });

    const title = document.createElement("h3");

    title.style.margin = "0 0 8px";

    title.textContent =

        winterRobotCategoryEmoji(item.category) +

        " " +

        item.name;

    const information = document.createElement("p");

    information.style.color = "#c5eaff";

    information.style.margin = "5px 0";

    const rewardRange = winterRobotRewardRange(

        item.id,

        item.kind

    );

    if (!rewardRange) {

        return card;

    }

    information.textContent =

        "❄️ Reward: " +

        rewardRange.minimum +

        "–" +

        rewardRange.maximum +

        " Snowflakes";

    const status = document.createElement("p");

    status.style.fontSize = "13px";

    status.style.margin = "8px 0";

    if (item.equipped) {

        status.textContent =

            "🔒 EQUIPPED — Unequip before exchanging";

        status.style.color = "#ffbe7a";

    } else if (item.fusion) {

        status.textContent =

            "✨ WINTER FUSION ITEM";

        status.style.color = "#ffe66d";

    } else {

        status.textContent =

            "✅ AVAILABLE FOR EXCHANGE";

        status.style.color = "#83ffb2";

    }

    const selectButton = winterRobotButton(

        item.equipped

            ? "🔒 Equipped"

            : "❄️ SELECT ITEM",

        () => {

            winterRobotSelectItem(

                item.id,

                item.kind

            );

        },

        item.equipped

            ? "#536474"

            : "#168ee1"

    );

    selectButton.disabled = item.equipped;

    if (item.equipped) {

        selectButton.style.cursor = "not-allowed";

        selectButton.style.opacity = "0.6";

    }

    card.append(

        title,

        information,

        status,

        selectButton

    );

    return card;

}

// ============================================================

// 32. RENDER INVENTORY

// ============================================================

function winterRobotRenderInventory() {

    winterRobotCreateMenu();

    const content = winterRobotMenuContent;

    if (!content) {

        return;

    }

    content.replaceChildren();

    const description = document.createElement("p");

    description.textContent =

        "Give the Winter Robot an unwanted winter item " +

        "and receive a random amount of Snowflakes!";

    description.style.color = "#bceaff";

    content.append(description);

    const balance = document.createElement("h3");

    balance.textContent =

        "❄️ Your Snowflakes: " +

        Number(player?.snowflakes || 0).toLocaleString();

    balance.style.color = "#8beeff";

    content.append(balance);

    const warning = document.createElement("p");

    warning.textContent =

        "⚠️ Exchanged items are permanently removed. " +

        "There is a 5% chance to double your reward!";

    warning.style.color = "#ffd17a";

    content.append(warning);

    const items = winterRobotOwnedItems();

    if (items.length === 0) {

        const empty = document.createElement("div");

        empty.style.padding = "30px";

        empty.style.textAlign = "center";

        empty.style.background = "#102c47";

        empty.style.borderRadius = "15px";

        empty.textContent =

            "🎒 You don't own any eligible winter items yet!";

        content.append(empty);

        return;

    }

    // Organize items by category.

    const categories = [

        {

            id: "car",

            title: "🚗 WINTER CARS"

        },

        {

            id: "sword",

            title: "⚔️ WINTER SWORDS"

        },

        {

            id: "gun",

            title: "🔫 WINTER GUNS"

        },

        {

            id: "fighting",

            title: "🥋 WINTER FIGHTING STYLES"

        }

    ];

    for (const category of categories) {

        const matching = items.filter(

            item => item.category === category.id

        );

        if (matching.length === 0) {

            continue;

        }

        const heading = document.createElement("h3");

        heading.textContent = category.title;

        heading.style.marginTop = "25px";

        heading.style.color = "#7deaff";

        content.append(heading);

        for (const item of matching) {

            content.append(

                winterRobotItemCard(item)

            );

        }

    }

}

// ============================================================

// 33. SELECT WINTER ITEM

// ============================================================

function winterRobotSelectItem(id, kind) {

    const validation = winterRobotCanExchange(

        id,

        kind

    );

    if (!validation.success) {

        if (typeof toast === "function") {

            toast(validation.message);

        } else {

            alert(validation.message);

        }

        return;

    }

    winterRobotSelectedItem = id;

    winterRobotSelectedKind = kind;

    winterRobotState.selectedItem = id;

    winterRobotState.selectedKind = kind;

    winterRobotRenderConfirmation();

}

// ============================================================

// 34. RENDER CONFIRMATION SCREEN

// ============================================================

function winterRobotRenderConfirmation() {

    const id = winterRobotSelectedItem;

    const kind = winterRobotSelectedKind;

    if (!id || !kind) {

        winterRobotRenderInventory();

        return;

    }

    const item = kind === "car"

        ? winterRobotFindCar(id)

        : winterRobotFindWeapon(id);

    const range = winterRobotRewardRange(

        id,

        kind

    );

    if (!item || !range) {

        winterRobotRenderInventory();

        return;

    }

    const content = winterRobotMenuContent;

    content.replaceChildren();

    const title = document.createElement("h2");

    title.textContent =

        "❄️ CONFIRM WINTER EXCHANGE";

    title.style.color = "#87eaff";

    const name = document.createElement("h3");

    name.textContent =

        "Selected Item: " +

        item.name;

    const reward = document.createElement("h3");

    reward.textContent =

        "Possible Reward: " +

        range.minimum +

        "–" +

        range.maximum +

        " ❄️ Snowflakes";

    const jackpot = document.createElement("p");

    jackpot.textContent =

        "🎰 5% chance to receive DOUBLE Snowflakes!";

    jackpot.style.color = "#ffe66d";

    const warning = document.createElement("p");

    warning.textContent =

        "⚠️ WARNING: You will permanently lose this item!";

    warning.style.color = "#ff8a8a";

    warning.style.fontWeight = "bold";

    const buttons = document.createElement("div");

    buttons.style.display = "flex";

    buttons.style.flexWrap = "wrap";

    // The exchange function is added in Part 4.

    const confirmButton = winterRobotButton(

        "✅ CONFIRM EXCHANGE",

        () => {

            if (

                typeof winterRobotExchange !== "function"

            ) {

                alert(

                    "Winter Robot exchange is not ready. " +

                    "Add Part 4 first."

                );

                return;

            }

            winterRobotExchange(id, kind);

        },

        "#19a76b"

    );

    const cancelButton = winterRobotButton(

        "❌ CANCEL",

        winterRobotRenderInventory,

        "#d9485b"

    );

    buttons.append(

        confirmButton,

        cancelButton

    );

    content.append(

        title,

        name,

        reward,

        jackpot,

        warning,

        buttons

    );

}

// ============================================================

// 35. OPEN WINTER ROBOT MENU

// ============================================================

function winterRobotOpenMenu() {
    return;

    if (!player || !gameplayActive()) {

        return;

    }

    winterRobotCreateMenu();

    winterRobotSelectedItem = null;

    winterRobotSelectedKind = null;

    winterRobotMenuOpen = true;

    winterRobotMenuOverlay.style.display = "flex";

    winterRobotRenderInventory();

}

// ============================================================

// 36. CLOSE WINTER ROBOT MENU

// ============================================================

function winterRobotCloseMenu() {

    winterRobotMenuOpen = false;

    winterRobotSelectedItem = null;

    winterRobotSelectedKind = null;

    winterRobotState.selectedItem = null;

    winterRobotState.selectedKind = null;

    if (winterRobotMenuOverlay) {

        winterRobotMenuOverlay.style.display = "none";

    }

}

// ============================================================

// END OF PART 3

//

// PART 4:

// EXCHANGE ITEMS FOR SNOWFLAKES

// REMOVE SACRIFICED ITEM

// SAVE PLAYER PROGRESS

// JACKPOT REWARDS

// ============================================================

      // ============================================================

// BLOX CARS VERSION 3.0

// WINTER ROBOT

//

// PART 4 OF 6

//

// Winter item exchanges

// Snowflake rewards

// Jackpot system

// Saving progress

// Exchange history

// ============================================================

// ============================================================

// 37. WINTER ROBOT SAVE DATA

// ============================================================

function winterRobotEnsureSave() {

    if (!player) {

        return null;

    }

    if (

        !player.winterRobot ||

        typeof player.winterRobot !== "object" ||

        Array.isArray(player.winterRobot)

    ) {

        player.winterRobot = {

            exchanges: 0,

            totalSnowflakes: 0,

            jackpots: 0,

            lastExchange: null,

            history: []

        };

    }

    const data = player.winterRobot;

    data.exchanges = Math.max(

        0,

        Number(data.exchanges) || 0

    );

    data.totalSnowflakes = Math.max(

        0,

        Number(data.totalSnowflakes) || 0

    );

    data.jackpots = Math.max(

        0,

        Number(data.jackpots) || 0

    );

    if (!Array.isArray(data.history)) {

        data.history = [];

    }

    return data;

}

// ============================================================

// 38. GET EQUIPMENT INVENTORY

// ============================================================

function winterRobotInventoryFor(kind) {

    if (!player) {

        return null;

    }

    if (kind === "car") {

        return Array.isArray(player.ownedCars)

            ? player.ownedCars

            : null;

    }

    if (kind === "weapon") {

        return Array.isArray(player.ownedWeapons)

            ? player.ownedWeapons

            : null;

    }

    return null;

}

// ============================================================

// 39. GET EQUIPMENT NAME

// ============================================================

function winterRobotEquipmentName(id, kind) {

    const equipment = kind === "car"

        ? winterRobotFindCar(id)

        : winterRobotFindWeapon(id);

    return equipment

        ? equipment.name

        : String(id || "Unknown Item");

}

// ============================================================

// 40. WINTER ROBOT NOTIFICATION

// ============================================================

function winterRobotNotify(message) {

    if (typeof toast === "function") {

        toast(message);

    } else {

        console.log(message);

    }

}

// ============================================================

// 41. EXCHANGE WINTER ITEM

// ============================================================

function winterRobotExchange(id, kind) {

    if (winterRobotState.busy) {

        winterRobotNotify(

            "The Winter Robot is busy!"

        );

        return false;

    }

    if (!gameplayActive()) {

        winterRobotNotify(

            "Start the game first!"

        );

        return false;

    }

    // Recheck ownership and equipment status.

    // Never trust a previously selected menu item.

    const validation = winterRobotCanExchange(

        id,

        kind

    );

    if (!validation.success) {

        winterRobotNotify(

            validation.message

        );

        winterRobotRenderInventory();

        return false;

    }

    const inventory = winterRobotInventoryFor(kind);

    if (!inventory) {

        winterRobotNotify(

            "Inventory unavailable."

        );

        return false;

    }

    const index = inventory.indexOf(id);

    if (index === -1) {

        winterRobotNotify(

            "You no longer own this item."

        );

        winterRobotRenderInventory();

        return false;

    }

    const reward = winterRobotGenerateReward(

        id,

        kind

    );

    if (

        !reward ||

        !Number.isSafeInteger(reward.amount) ||

        reward.amount <= 0

    ) {

        winterRobotNotify(

            "Unable to generate a reward."

        );

        return false;

    }

    winterRobotState.busy = true;

    const itemName = winterRobotEquipmentName(

        id,

        kind

    );

    // Keep a backup in case saving fails.

    const oldInventory = inventory.slice();

    const oldSnowflakes =

        Number(player.snowflakes) || 0;

    const hadRobotSave = Object.prototype.hasOwnProperty.call(

        player,

        "winterRobot"

    );

    const oldRobotSave = hadRobotSave

        ? JSON.parse(JSON.stringify(player.winterRobot))

        : null;

    const oldAchievementSnowflakes =

        Number(

            player.achievements?.totalSnowflakes

        ) || 0;

    try {

        // ====================================================

        // REMOVE THE SACRIFICED ITEM

        // ====================================================

        inventory.splice(index, 1);

        // ====================================================

        // GIVE SNOWFLAKES

        // ====================================================

        const amount = addSnowflakes(

            reward.amount

        );

        if (amount !== reward.amount) {

            throw new Error(

                "Snowflake reward mismatch."

            );

        }

        // ====================================================

        // UPDATE WINTER ROBOT STATISTICS

        // ====================================================

        const stats = winterRobotEnsureSave();

        if (!stats) {

            throw new Error(

                "Winter Robot save data unavailable."

            );

        }

        stats.exchanges += 1;

        stats.totalSnowflakes += amount;

        if (reward.jackpot) {

            stats.jackpots += 1;

        }

        stats.lastExchange = Date.now();

        // ====================================================

        // SAVE EXCHANGE HISTORY

        // ====================================================

        stats.history.unshift({

            itemId: id,

            itemName: itemName,

            kind: kind,

            snowflakes: amount,

            jackpot: reward.jackpot,

            date: Date.now()

        });

        // Keep the most recent 20 exchanges.

        stats.history = stats.history.slice(

            0,

            20

        );

        // ====================================================

        // SAVE PLAYER PROGRESS

        // ====================================================

        const saved = saveGame();

        if (!saved) {

            throw new Error(

                "Could not save the Winter Robot exchange."

            );

        }

        // Update live robot statistics.

        winterRobotState.exchanges =

            stats.exchanges;

        winterRobotState.totalSnowflakesEarned =

            stats.totalSnowflakes;

        winterRobotState.jackpots =

            stats.jackpots;

        // Clear selected item.

        winterRobotSelectedItem = null;

        winterRobotSelectedKind = null;

        winterRobotState.selectedItem = null;

        winterRobotState.selectedKind = null;

        // Update HUD.

        if (typeof updateHUD === "function") {

            updateHUD();

        }

        // ====================================================

        // SHOW REWARD SCREEN

        // ====================================================

        winterRobotShowReward({

            itemName: itemName,

            amount: amount,

            baseAmount: reward.baseAmount,

            jackpot: reward.jackpot,

            multiplier: reward.multiplier

        });

        if (reward.jackpot) {

            winterRobotNotify(

                "🎰 JACKPOT! +" +

                amount +

                " Snowflakes!"

            );

        } else {

            winterRobotNotify(

                "❄️ +" +

                amount +

                " Snowflakes!"

            );

        }

        console.log(

            "Winter Robot exchange completed:",

            {

                item: itemName,

                amount: amount,

                jackpot: reward.jackpot

            }

        );

        return true;

    } catch (error) {

        console.error(

            "Winter Robot exchange failed:",

            error

        );

        // Restore the inventory and balance.

        inventory.splice(

            0,

            inventory.length,

            ...oldInventory

        );

        player.snowflakes = oldSnowflakes;

        if (hadRobotSave) {

            player.winterRobot = oldRobotSave;

        } else {

            delete player.winterRobot;

        }

        if (player.achievements) {

            player.achievements.totalSnowflakes =

                oldAchievementSnowflakes;

        }

        saveGame();

        winterRobotNotify(

            "Exchange failed. Your item was restored."

        );

        if (typeof updateHUD === "function") {

            updateHUD();

        }

        return false;

    } finally {

        winterRobotState.busy = false;

    }

}

// ============================================================

// 42. SHOW WINTER ROBOT REWARD

// ============================================================

function winterRobotShowReward(reward) {

    winterRobotCreateMenu();

    const content = winterRobotMenuContent;

    if (!content) {

        return;

    }

    content.replaceChildren();

    const container = document.createElement("div");

    Object.assign(container.style, {

        textAlign: "center",

        padding: "30px 15px",

        background:

            "linear-gradient(135deg,#103351,#175e79)",

        border: "2px solid #68e9ff",

        borderRadius: "18px"

    });

    const icon = document.createElement("div");

    icon.textContent = reward.jackpot

        ? "🎰🏆❄️"

        : "🤖❄️";

    icon.style.fontSize = "60px";

    icon.style.marginBottom = "15px";

    const title = document.createElement("h2");

    title.textContent = reward.jackpot

        ? "JACKPOT!"

        : "EXCHANGE COMPLETE!";

    title.style.color = reward.jackpot

        ? "#ffe66d"

        : "#7ceaff";

    const amount = document.createElement("h1");

    amount.textContent =

        "+" +

        Number(reward.amount).toLocaleString() +

        " ❄️";

    Object.assign(amount.style, {

        fontSize: "45px",

        color: "#ffffff",

        margin: "20px 0"

    });

    const description = document.createElement("p");

    description.textContent =

        "You exchanged " +

        reward.itemName +

        " for Snowflakes!";

    description.style.color = "#c6eaff";

    const balance = document.createElement("h3");

    balance.textContent =

        "Current Balance: " +

        Number(player.snowflakes || 0).toLocaleString() +

        " Snowflakes";

    balance.style.color = "#b0ffec";

    container.append(

        icon,

        title,

        amount,

        description,

        balance

    );

    if (reward.jackpot) {

        const bonus = document.createElement("p");

        bonus.textContent =

            "🎉 DOUBLE REWARD BONUS!";

        bonus.style.color = "#ffdf67";

        bonus.style.fontWeight = "bold";

        container.append(bonus);

    }

    const againButton = winterRobotButton(

        "❄️ EXCHANGE ANOTHER ITEM",

        winterRobotRenderInventory,

        "#169ce0"

    );

    const closeButton = winterRobotButton(

        "✅ FINISH",

        winterRobotCloseMenu,

        "#19a76b"

    );

    container.append(

        againButton,

        closeButton

    );

    content.append(container);

}

// ============================================================

// 43. GET WINTER ROBOT STATISTICS

// ============================================================

function winterRobotGetStats() {

    const save = winterRobotEnsureSave();

    if (!save) {

        return {

            exchanges: 0,

            totalSnowflakes: 0,

            jackpots: 0,

            history: []

        };

    }

    return {

        exchanges: save.exchanges,

        totalSnowflakes: save.totalSnowflakes,

        jackpots: save.jackpots,

        history: save.history.slice()

    };

}

// ============================================================

// 44. VIEW EXCHANGE HISTORY

// ============================================================

function winterRobotShowHistory() {

    winterRobotCreateMenu();

    const content = winterRobotMenuContent;

    content.replaceChildren();

    const title = document.createElement("h2");

    title.textContent = "📜 EXCHANGE HISTORY";

    title.style.color = "#79eaff";

    content.append(title);

    const stats = winterRobotGetStats();

    const summary = document.createElement("p");

    summary.textContent =

        "Total Exchanges: " +

        stats.exchanges +

        " | Total Snowflakes: " +

        stats.totalSnowflakes +

        " | Jackpots: " +

        stats.jackpots;

    content.append(summary);

    if (stats.history.length === 0) {

        const empty = document.createElement("p");

        empty.textContent =

            "You haven't exchanged any winter items yet.";

        content.append(empty);

    }

    for (const entry of stats.history) {

        const row = document.createElement("div");

        Object.assign(row.style, {

            background: "#143650",

            borderRadius: "10px",

            padding: "12px",

            marginBottom: "8px",

            border: "1px solid #357eaa"

        });

        const name = document.createElement("strong");

        name.textContent = entry.itemName;

        const details = document.createElement("p");

        details.style.margin = "5px 0";

        details.textContent =

            "❄️ +" +

            Number(entry.snowflakes).toLocaleString() +

            " Snowflakes" +

            (

                entry.jackpot

                    ? " 🎰 JACKPOT"

                    : ""

            );

        row.append(

            name,

            details

        );

        content.append(row);

    }

    content.append(

        winterRobotButton(

            "⬅️ BACK TO INVENTORY",

            winterRobotRenderInventory,

            "#168ee1"

        )

    );

}

// ============================================================

// 47. CREATE INTERACTION HINT

// ============================================================

function winterRobotCreateHint() {

    if (winterRobotInteractionState.hint) {

        return winterRobotInteractionState.hint;

    }

    const hint = document.createElement("div");

    hint.id = "winterRobotInteractionHintV30";

    hint.textContent =

        WINTER_ROBOT_INTERACTION.message;

    Object.assign(hint.style, {

        position: "fixed",

        left: "50%",

        bottom: "145px",

        transform: "translateX(-50%)",

        background: "rgba(6,30,55,0.94)",

        border: "2px solid #63dfff",

        borderRadius: "14px",

        color: "#ffffff",

        padding: "12px 20px",

        fontSize: "17px",

        fontWeight: "bold",

        fontFamily: "Arial,sans-serif",

        boxShadow: "0 0 25px #2adfff66",

        pointerEvents: "none",

        zIndex: "9990",

        display: "none",

        textAlign: "center",

        maxWidth: "90vw"

    });

    document.body.appendChild(hint);

    winterRobotInteractionState.hint = hint;

    return hint;

}

// ============================================================

// 48. SHOW / HIDE INTERACTION HINT

// ============================================================

function winterRobotSetHintVisible(visible) {

    const hint = winterRobotCreateHint();

    const shouldShow =

        Boolean(visible) &&

        !winterRobotMenuOpen;

    hint.style.display = shouldShow

        ? "block"

        : "none";

    winterRobotInteractionState.hintVisible =

        shouldShow;

}

// ============================================================

// 49. UPDATE INTERACTION HINT

// ============================================================

function winterRobotUpdateInteraction() {

    if (

        !winterRobotState.created ||

        !gameplayActive()

    ) {

        winterRobotSetHintVisible(false);

        return;

    }

    const nearby = winterRobotPlayerNearby();

    winterRobotSetHintVisible(nearby);

}

// ============================================================

// 50. HANDLE WINTER ROBOT INTERACTION

// ============================================================

function winterRobotHandleInteraction() {

    if (!gameplayActive()) {

        return false;

    }

    if (!winterRobotState.created) {

        return false;

    }

    if (!winterRobotPlayerNearby()) {

        return false;

    }

    if (winterRobotMenuOpen) {

        return true;

    }

    // Close the game's regular menu if one is open.

    if (

        typeof activeMenuName !== "undefined" &&

        activeMenuName &&

        typeof closeMenu === "function"

    ) {

        closeMenu();

    }

    winterRobotOpenMenu();

    winterRobotSetHintVisible(false);

    return true;

}

// ============================================================

// 51. WINTER ROBOT KEY HANDLER

// ============================================================

function winterRobotKeyHandler(event) {

    if (!event) {

        return;

    }

    const key = String(

        event.key || ""

    ).toLowerCase();

    // Escape closes the Winter Robot menu.

    if (

        key === "escape" &&

        winterRobotMenuOpen

    ) {

        event.preventDefault();

        event.stopImmediatePropagation();

        winterRobotCloseMenu();

        return;

    }

    if (key !== WINTER_ROBOT_INTERACTION.key) {

        return;

    }

    if (event.repeat) {

        return;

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

    if (

        !winterRobotPlayerNearby() ||

        !gameplayActive()

    ) {

        return;

    }

    // Prevent the original E handler from opening

    // an unrelated NPC menu at the same time.

    event.preventDefault();

    event.stopImmediatePropagation();

    winterRobotHandleInteraction();

}

// ============================================================

// 52. CREATE WINTER ROBOT PARTICLES

// ============================================================

function winterRobotCreateParticles() {

    if (

        !scene ||

        !winterRobotState.model

    ) {

        return;

    }

    if (

        winterRobotInteractionState.particles.length > 0

    ) {

        return;

    }

    const material = new THREE.MeshBasicMaterial({

        color: 0xb7f5ff,

        transparent: true,

        opacity: 0.85,

        depthWrite: false

    });

    const geometry = new THREE.OctahedronGeometry(

        0.9,

        0

    );

    const count =

        WINTER_ROBOT_INTERACTION.particleCount;

    for (let i = 0; i < count; i++) {

        const particle = new THREE.Mesh(

            geometry,

            material

        );

        const angle =

            (i / count) * Math.PI * 2;

        const radius =

            18 + Math.random() * 13;

        particle.position.set(

            Math.cos(angle) * radius,

            6 + Math.random() * 62,

            Math.sin(angle) * radius

        );

        winterRobotState.model.add(particle);

        winterRobotInteractionState.particles.push({

            mesh: particle,

            angle: angle,

            radius: radius,

            speed: 0.25 + Math.random() * 0.35,

            verticalSpeed:

                4 + Math.random() * 7

        });

    }

}

// ============================================================

// 53. CREATE GLOWING ROBOT RINGS

// ============================================================

function winterRobotCreateRings() {

    if (!winterRobotState.model) {

        return;

    }

    if (

        winterRobotInteractionState.rings.length > 0

    ) {

        return;

    }

    const ringMaterial =

        new THREE.MeshBasicMaterial({

            color: 0x41e5ff,

            transparent: true,

            opacity: 0.55,

            side: THREE.DoubleSide,

            depthWrite: false

        });

    for (let i = 0; i < 3; i++) {

        const ring = new THREE.Mesh(

            new THREE.TorusGeometry(

                19 + i * 3,

                0.4,

                8,

                48

            ),

            ringMaterial.clone()

        );

        ring.rotation.x = Math.PI / 2;

        ring.position.y = 5 + i * 2;

        winterRobotState.model.add(ring);

        winterRobotInteractionState.rings.push(

            ring

        );

    }

}
