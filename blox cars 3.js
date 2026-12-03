"use strict";
// Blox Cars — original script 1, function declarations.
// Load in the order specified in index.html.


// ============================================================
// 10. CHOOSE RANDOM GACHA REWARD
// ============================================================

function winterDay3ChooseReward() {

    return pickWeightedReward(

        WINTER_DAY3_GACHA_REWARDS.map(
            reward => ({

                ...reward,

                chance:reward.weight

            })
        )

    );

}


// ============================================================
// 11. SPIN WINTER DAY 3 GACHA
// ============================================================

function winterDay3SpinGacha() {
    return false;
    if (!player) {

        return false;

    }

    if (!winterDay3GachaAvailable()) {

        toast(
            "❄️ Winter Day 3 Gacha opens during the hourly event!"
        );

        return false;

    }

    if (
        player.snowflakes <
        WINTER_DAY3_GACHA_COST
    ) {

        toast(
            "❄️ You need " +
            WINTER_DAY3_GACHA_COST +
            " Snowflakes!"
        );

        return false;

    }

    const reward =
        winterDay3ChooseReward();

    if (!reward) {

        toast(
            "Winter Gacha is unavailable."
        );

        return false;

    }

    // Deduct the cost.

    player.snowflakes -=
        WINTER_DAY3_GACHA_COST;

    const result =
        winterDay3ApplyReward(reward);

    if (!result.success) {

        // Return the Snowflakes if the reward fails.

        player.snowflakes +=
            WINTER_DAY3_GACHA_COST;

        saveGame();

        return false;

    }

    const data =
        winterDay3EnsurePlayerData();

    data.gachaSpins++;

    const record = {

        rewardId:reward.id,

        rewardName:result.name,

        rarity:reward.rarity,

        claimedAt:Date.now()

    };

    data.rewards.push(
        record
    );

    if (data.rewards.length > 100) {

        data.rewards =
            data.rewards.slice(-100);

    }

    winterDay3LastReward =
        record;

    saveGame();

    if (
        typeof updateHUD === "function"
    ) {

        updateHUD();

    }

    if (
        typeof updateHotbar === "function"
    ) {

        updateHotbar();

    }

    toast(
        "🎰 WINTER GACHA! " +
        reward.rarity +
        " — " +
        result.name +
        "!"
    );

    if (
        typeof refreshMenu === "function"
    ) {

        refreshMenu();

    }

    return true;

}


// ============================================================
// 12. GACHA REWARD COLORS
// ============================================================

function winterDay3RarityColor(rarity) {

    switch (rarity) {

        case "Common":

            return "#b8c6d8";

        case "Uncommon":

            return "#62df9c";

        case "Rare":

            return "#58bfff";

        case "Epic":

            return "#b98cff";

        case "Legendary":

            return "#ffca54";

        default:

            return "#ffffff";

    }

}


// ============================================================
// 13. GACHA REWARDS DISPLAY
// ============================================================

function winterDay3GachaRewardCards() {

    return WINTER_DAY3_GACHA_REWARDS.map(
        reward => {

            const color =
                winterDay3RarityColor(
                    reward.rarity
                );

            return menuCard(`

                <h3>
                    🎁 ${escapeHTML(reward.name)}
                </h3>

                <p style="color:${color}">

                    ${escapeHTML(reward.rarity)}

                </p>

            `);

        }
    );

}


// ============================================================
// 14. WINTER DAY 3 GACHA MENU
// ============================================================

function renderWinterDay3GachaMenu() {

    if (!player) return;

    const state =
        winterDay3EventState();

    const available =
        winterDay3GachaAvailable();

    const enough =
        player.snowflakes >=
        WINTER_DAY3_GACHA_COST;

    const canSpin =
        available && enough;

    const data =
        winterDay3EnsurePlayerData();

    const lastReward =
        data.rewards.length
            ? data.rewards[
                data.rewards.length - 1
              ]
            : null;

    menuContent(

        menuHeading(
            "❄️ WINTER DAY 3 GACHA",
            "Collect Snowflakes and win random rewards!"
        ) +

        menuCard(`

            <div style="text-align:center">

                <h2>
                    ❄️ Snowflakes:
                    ${formatNumber(player.snowflakes)}
                </h2>

                <h3>
                    🎰 Cost:
                    ${WINTER_DAY3_GACHA_COST}
                    Snowflakes
                </h3>

                <h3>
                    ${
                        state.active
                            ? "✅ EVENT ACTIVE"
                            : "⏰ EVENT CLOSED"
                    }
                </h3>

                <p>
                    ${
                        state.active
                            ? "Time remaining:"
                            : "Next event in:"
                    }

                    ${formatCountdown(state.remaining)}
                </p>

                ${
                    menuButton(
                        "🎰 SPIN WINTER GACHA",
                        "winterDay3Spin",
                        "#269ddd",
                        !canSpin
                    )
                }

                <p>
                    Total Spins:
                    ${formatNumber(data.gachaSpins)}
                </p>

                ${
                    lastReward
                        ? `
                            <p>
                                🎁 Last Reward:
                                ${escapeHTML(lastReward.rewardName)}
                            </p>
                          `
                        : ""
                }

            </div>

        `) +

        menuHeading(
            "🎁 POSSIBLE REWARDS"
        ) +

        menuGrid(
            winterDay3GachaRewardCards()
        ),

        "❄️ Winter Day 3 Gacha"

    );

}


// ============================================================
// 15. WINTER GACHA STATISTICS
// ============================================================

function winterDay3GachaStatistics() {

    if (!player) {

        return null;

    }

    const data =
        winterDay3EnsurePlayerData();

    return {

        spins:data.gachaSpins,

        totalRewards:data.rewards.length,

        currentSnowflakes:
            safeInteger(player.snowflakes),

        gachaCost:
            WINTER_DAY3_GACHA_COST,

        eventActive:
            winterDay3IsActive()

    };

}


// ============================================================
// 2. WINTER DAY 3 MAIN MENU
// ============================================================

function renderWinterDay3Menu() {

    if (!player) return;

    const state = winterDay3EventState();

    const progress = winterDay3EnsurePlayerData();

    const eventText = state.active
        ? "❄️ EVENT ACTIVE!"
        : "⏰ EVENT STARTING SOON";

    const cards = [

        menuCard(`

            <h2>🌨️ SNOWFLAKE EVENT</h2>

            <h3>${eventText}</h3>

            <p>
                ${
                    state.active
                        ? "Event ends in:"
                        : "Next event starts in:"
                }
            </p>

            <h2>
                ${formatCountdown(state.remaining)}
            </h2>

            <p>
                ❄️ Collect Snowflakes from the ground
                across all 11 islands!
            </p>

            <p>
                ⏰ The event lasts five minutes
                every hour.
            </p>

        `),

        menuCard(`

            <h2>❄️ YOUR SNOWFLAKES</h2>

            <h1>
                ${formatNumber(player.snowflakes)}
            </h1>

            <p>
                Winter Day 3 Snowflakes Collected:
                ${formatNumber(progress.totalCollected)}
            </p>

            <p>
                Events Joined:
                ${formatNumber(progress.eventsJoined)}
            </p>

        `),

        menuCard(`

            <h2>🎰 WINTER DAY 3 GACHA</h2>

            <p>
                Spin for XP, money, boosts,
                cars, swords, guns and fighting styles!
            </p>

            <p>
                Cost: ${WINTER_DAY3_GACHA_COST}
                Snowflakes
            </p>

            ${
                menuButton(
                    "🎰 OPEN WINTER GACHA",
                    "menu:winterDay3Gacha",
                    "#168fcb"
                )
            }

        `),

        menuCard(`

            <h2>❄️ WINTER FUSE MACHINE</h2>

            <p>
                The Winter Fuse Machine remains
                available on Middle Island.
            </p>

            ${
                menuButton(
                    "❄️ OPEN WINTER FUSE",
                    "menu:winterFusion",
                    "#168fcb"
                )
            }

        `),

        menuCard(`

            <h2>🎁 ORIGINAL SNOWFLAKE GACHA</h2>

            <p>
                Your original Snowflake Gacha
                is still available.
            </p>

            ${
                menuButton(
                    "🎁 OPEN ORIGINAL GACHA",
                    "menu:snowflakeGacha",
                    "#168fcb"
                )
            }

        `)

    ];

    menuContent(

        menuHeading(
            "❄️ WINTER DAY 3",
            "Blox Cars Version 2.8"
        ) +

        menuGrid(cards),

        "❄️ Winter Day 3"

    );

}


// ============================================================
// 5. CREATE TOOLBAR BUTTON
// ============================================================

function winterDay3CreateToolbarButton() {
    return null;

    const menu = $("menu");

    if (!menu) return null;

    let button = document.getElementById(
        "winterDay3ToolbarButton"
    );

    if (button) {

        winterDay3ToolbarButton = button;

        return button;

    }

    button = document.createElement(
        "button"
    );

    button.id = "winterDay3ToolbarButton";

    button.type = "button";

    button.textContent = "❄️ Winter Day 3";

    Object.assign(
        button.style,
        {

            background:
                "linear-gradient(135deg,#1284cc,#72d8ff)",

            color:"#ffffff",

            fontWeight:"bold",

            fontSize:"15px",

            border:"0",

            borderRadius:"11px",

            padding:"12px 16px",

            margin:"4px",

            cursor:"pointer",

            boxShadow:
                "0 3px 12px rgba(0,0,0,0.22)"

        }
    );

    button.addEventListener(
        "click",
        () => {

            if (!player || !playing) {

                return;

            }

            openMenu(
                WINTER_DAY3_MENU_ID
            );

        }
    );

    menu.appendChild(button);

    winterDay3ToolbarButton = button;

    return button;

}


// ============================================================
// 7. WINTER DECORATION MATERIAL
// ============================================================

function winterDay3DecorationMaterial(color) {

    return new THREE.MeshStandardMaterial({

        color:color,

        roughness:0.35,

        metalness:0.1,

        emissive:color,

        emissiveIntensity:0.12

    });

}


// ============================================================
// 8. CREATE DECORATIVE ICE CRYSTAL
// ============================================================

function winterDay3CreateIceCrystal(
    parent,
    x,
    z,
    scale = 1
) {

    const group = new THREE.Group();

    group.position.set(
        x,
        2.5,
        z
    );

    parent.add(group);

    const color =
        WINTER_DAY3_COLORS[
            Math.floor(
                Math.random() *
                WINTER_DAY3_COLORS.length
            )
        ];

    const crystal = new THREE.Mesh(

        new THREE.OctahedronGeometry(
            5 * scale,
            0
        ),

        winterDay3DecorationMaterial(color)

    );

    crystal.position.y =
        6 * scale;

    crystal.scale.set(
        0.6,
        1.7,
        0.6
    );

    group.add(crystal);

    const base = new THREE.Mesh(

        new THREE.CylinderGeometry(
            4 * scale,
            5 * scale,
            2 * scale,
            8
        ),

        winterDay3DecorationMaterial(
            0x94e7ff
        )

    );

    base.position.y =
        1 * scale;

    group.add(base);

    return group;

}


// ============================================================
// 9. CREATE WINTER LANTERN
// ============================================================

function winterDay3CreateLantern(
    parent,
    x,
    z
) {

    const group = new THREE.Group();

    group.position.set(
        x,
        2.5,
        z
    );

    parent.add(group);

    makeCylinder(
        0.6,
        0.8,
        10,
        0x4b718e,
        0,
        5,
        0,
        group
    );

    makeBox(
        3.5,
        4,
        3.5,
        0xb5f2ff,
        0,
        11,
        0,
        group
    );

    makeCone(
        2.8,
        3,
        0x3b78a6,
        0,
        14.5,
        0,
        group
    );

    const light = new THREE.PointLight(
        0xb7f1ff,
        0.8,
        32
    );

    light.position.y = 11;

    group.add(light);

    return group;

}


// ============================================================
// 10. CREATE WINTER ARCH
// ============================================================

function winterDay3CreateArch(
    parent,
    x,
    z
) {

    const group = new THREE.Group();

    group.position.set(
        x,
        2.5,
        z
    );

    parent.add(group);

    makeBox(
        3,
        18,
        3,
        0xa9e8ff,
        -10,
        9,
        0,
        group
    );

    makeBox(
        3,
        18,
        3,
        0xa9e8ff,
        10,
        9,
        0,
        group
    );

    makeBox(
        23,
        3,
        3,
        0xd9f8ff,
        0,
        18,
        0,
        group
    );

    makeSphere(
        3,
        0xffffff,
        0,
        20,
        0,
        group
    );

    return group;

}


// ============================================================
// 11. CREATE ISLAND DECORATIONS
// ============================================================

function winterDay3DecorateIsland(island) {

    const parent = islandGroups.get(
        island.id
    );

    if (!parent) return;

    // Use a separate group to avoid changing
    // existing island scenery.

    const decorationGroup =
        new THREE.Group();

    decorationGroup.name =
        "WinterDay3Decorations_" +
        island.id;

    parent.add(
        decorationGroup
    );

    const random = islandRandom({
        id:island.id + "_winter_day_3"
    });

    // Ice crystals.

    for (let i = 0; i < 12; i++) {

        const spot = randomIslandSpot(
            island,
            random,
            70
        );

        winterDay3CreateIceCrystal(
            decorationGroup,
            spot.x,
            spot.z,
            0.6 + random() * 0.8
        );

    }

    // Lanterns.

    const lanternPositions = [

        [-95,-95],

        [95,-95],

        [-95,95],

        [95,95]

    ];

    for (const [x,z] of lanternPositions) {

        winterDay3CreateLantern(
            decorationGroup,
            x,
            z
        );

    }

    // Welcome arch.

    winterDay3CreateArch(
        decorationGroup,
        0,
        -165
    );

    winterDay3DecorationGroups.push(
        decorationGroup
    );

}


// ============================================================
// 12. DECORATE ALL ISLANDS
// ============================================================

function winterDay3CreateDecorations() {
    return false;

    if (!scene || !worldReady) {

        return false;

    }

    if (
        winterDay3DecorationWorld === scene
    ) {

        return true;

    }

    winterDay3DecorationWorld =
        scene;

    winterDay3DecorationGroups = [];

    for (const island of ISLANDS) {

        winterDay3DecorateIsland(
            island
        );

    }

    console.log(
        "❄️ Winter Day 3 decorations created on",
        winterDay3DecorationGroups.length,
        "islands."
    );

    return true;

}


// ============================================================
// 13. DECORATIONS REMAIN ALL DAY
// ============================================================

// Winter decorations remain visible
// whether the hourly event is active or not.

function winterDay3ShowDecorations() {

    for (const group of winterDay3DecorationGroups) {

        group.visible = true;

    }

}


// ============================================================
// 14. UPDATE WINTER DECORATIONS
// ============================================================

function winterDay3UpdateDecorations(dt) {

    if (!worldReady || !scene) {

        return;

    }

    if (
        winterDay3DecorationWorld !== scene
    ) {

        winterDay3CreateDecorations();

    }

    winterDay3DecorationTime += dt;

    for (const group of winterDay3DecorationGroups) {

        if (!group.visible) {

            group.visible = true;

        }

    }

}


// ============================================================
// 17. MENU STATUS CHECK
// ============================================================

function winterDay3MenuReady() {

    return Boolean(

        player &&

        typeof openMenu === "function" &&

        typeof refreshMenu === "function" &&

        typeof runMenuAction === "function"

    );

}


// ============================================================
// 18. VERSION 2.8 UI CHECK
// ============================================================

function winterDay3ValidateUI() {

    const problems = [];

    if (!$("menu")) {

        problems.push(
            "Main toolbar is missing."
        );

    }

    if (
        typeof renderWinterDay3Menu !== "function"
    ) {

        problems.push(
            "Winter Day 3 menu is missing."
        );

    }

    if (
        typeof renderWinterDay3GachaMenu !== "function"
    ) {

        problems.push(
            "Winter Day 3 Gacha menu is missing."
        );

    }

    if (
        typeof winterDay3SpinGacha !== "function"
    ) {

        problems.push(
            "Winter Day 3 Gacha function is missing."
        );

    }

    return problems;

}


// ============================================================
// 2. WINTER SPARKLE MATERIAL
// ============================================================

function winterDay3SparkleMaterial() {

    return new THREE.PointsMaterial({

        color:0xe6faff,

        size:1.2,

        transparent:true,

        opacity:0.8,

        depthWrite:false,

        sizeAttenuation:true

    });

}


// ============================================================
// 3. CREATE ISLAND SPARKLES
// ============================================================

function winterDay3CreateIslandSparkles(island) {

    const parent = islandGroups.get(
        island.id
    );

    if (!parent) {

        return null;

    }

    const count =
        WINTER_DAY3_GRAPHICS.maxSparklesPerIsland;

    const positions = new Float32Array(
        count * 3
    );

    const random = islandRandom({

        id:island.id + "_sparkles_28"

    });

    for (let i = 0; i < count; i++) {

        const spot = randomIslandSpot(
            island,
            random,
            40
        );

        const index = i * 3;

        positions[index] =
            spot.x;

        positions[index + 1] =
            4 + random() * 12;

        positions[index + 2] =
            spot.z;

    }

    const geometry =
        new THREE.BufferGeometry();

    geometry.setAttribute(

        "position",

        new THREE.BufferAttribute(
            positions,
            3
        )

    );

    const material =
        winterDay3SparkleMaterial();

    const particles = new THREE.Points(

        geometry,

        material

    );

    particles.name =
        "WinterDay3Sparkles_" +
        island.id;

    parent.add(particles);

    const entry = {

        island:island.id,

        islandX:island.x,

        islandZ:island.z,

        mesh:particles,

        positions:positions,

        basePositions:new Float32Array(
            positions
        ),

        offset:random() * Math.PI * 2

    };

    winterDay3SparkleGroups.push(
        entry
    );

    return entry;

}


// ============================================================
// 4. CREATE WORLD SPARKLES
// ============================================================

function winterDay3CreateWorldSparkles() {

    if (!scene || !worldReady) {

        return false;

    }

    if (
        winterDay3GraphicsScene === scene &&
        winterDay3GraphicsInitialized
    ) {

        return true;

    }

    winterDay3GraphicsScene =
        scene;

    winterDay3SparkleGroups = [];

    for (const island of ISLANDS) {

        winterDay3CreateIslandSparkles(
            island
        );

    }

    winterDay3GraphicsInitialized = true;

    console.log(
        "❄️ Winter Day 3 sparkles created."
    );

    return true;

}


// ============================================================
// 5. UPDATE SPARKLE ANIMATION
// ============================================================

function winterDay3UpdateSparkles(dt) {

    if (
        !WINTER_DAY3_GRAPHICS.sparkles ||
        !playerRig
    ) {

        return;

    }

    winterDay3VisualTime += dt;

    const playerPosition =
        playerRig.root.position;

    const eventActive =
        winterDay3IsActive();

    for (const entry of winterDay3SparkleGroups) {

        const distance = Math.hypot(

            playerPosition.x -
            entry.islandX,

            playerPosition.z -
            entry.islandZ

        );

        // Hide distant particles for performance.

        const visible =
            distance <
            ISLAND_HALF +
            WINTER_DAY3_GRAPHICS.maxActiveVisualDistance;

        entry.mesh.visible = visible;

        if (!visible) {

            continue;

        }

        const positions =
            entry.positions;

        const bases =
            entry.basePositions;

        const count =
            positions.length / 3;

        for (let i = 0; i < count; i++) {

            const index = i * 3;

            positions[index] =

                bases[index] +

                Math.sin(
                    winterDay3VisualTime * 0.8 +
                    i +
                    entry.offset
                ) * 1.5;

            positions[index + 1] =

                bases[index + 1] +

                Math.sin(
                    winterDay3VisualTime * 1.6 +
                    i
                ) * 1.8;

            positions[index + 2] =

                bases[index + 2] +

                Math.cos(
                    winterDay3VisualTime * 0.8 +
                    i
                ) * 1.5;

        }

        entry.mesh.geometry
            .attributes.position
            .needsUpdate = true;

        entry.mesh.material.opacity =
            eventActive ? 0.95 : 0.45;

        entry.mesh.material.size =
            eventActive ? 1.6 : 0.9;

    }

}


// ============================================================
// 6. COLLECTIBLE SNOWFLAKE GLOW
// ============================================================

function winterDay3UpdateCollectibleGlow(dt) {

    if (
        !WINTER_DAY3_GRAPHICS.glowingSnowflakes
    ) {

        return;

    }

    const time =
        performance.now() * 0.002;

    for (const drop of winterDay3Snowflakes) {

        if (
            !drop ||
            !drop.model ||
            drop.collected
        ) {

            continue;

        }

        const model =
            drop.model;

        const glowAmount =
            0.85 +
            Math.sin(
                time + drop.waveOffset
            ) * 0.12;

        model.scale.setScalar(
            Math.max(
                0.65,
                glowAmount
            )
        );

    }

}


// ============================================================
// 7. FIND ANIMATED ICE CRYSTALS
// ============================================================

function winterDay3RegisterCrystals() {

    winterDay3AnimatedCrystals = [];

    for (const group of winterDay3DecorationGroups) {

        group.traverse(object => {

            if (!object.isMesh) {

                return;

            }

            if (
                object.geometry?.type !==
                "OctahedronGeometry"
            ) {

                return;

            }

            winterDay3AnimatedCrystals.push(
                object
            );

        });

    }

}


// ============================================================
// 8. ANIMATE ICE CRYSTALS
// ============================================================

function winterDay3UpdateCrystals(dt) {

    if (
        !WINTER_DAY3_GRAPHICS.crystalAnimation
    ) {

        return;

    }

    const active =
        winterDay3IsActive();

    const time =
        performance.now() * 0.001;

    for (
        let i = 0;
        i < winterDay3AnimatedCrystals.length;
        i++
    ) {

        const crystal =
            winterDay3AnimatedCrystals[i];

        if (!crystal.parent) {

            continue;

        }

        crystal.rotation.y +=
            dt * 0.4;

        if (
            crystal.material &&
            "emissiveIntensity" in crystal.material
        ) {

            crystal.material.emissiveIntensity =

                active ? (

                    0.35 +

                    Math.sin(
                        time * 2 + i
                    ) * 0.15

                ) : 0.12;

        }

    }

}


// ============================================================
// 9. SPECIAL COLLECTION BURST
// ============================================================

function winterDay3SpecialCollectionEffect(
    position,
    amount
) {

    if (!scene) {

        return;

    }

    if (
        !WINTER_DAY3_GRAPHICS.collectionEffects
    ) {

        return;

    }

    const count =
        WINTER_DAY3_GRAPHICS.maxCollectionParticles;

    const color =
        WINTER_DAY3_COLORS[
            Math.floor(
                Math.random() *
                WINTER_DAY3_COLORS.length
            )
        ];

    createCombatBurst(

        position,

        color,

        count

    );

    console.log(
        "❄️ Collected",
        amount,
        "Snowflakes."
    );

}


// ============================================================
// 11. WINTER SKY ATMOSPHERE
// ============================================================

function winterDay3UpdateAtmosphere() {

    if (
        !scene ||
        !player ||
        !WINTER_DAY3_GRAPHICS.winterAtmosphere
    ) {

        return;

    }

    // Do not permanently change the island atmosphere.
    // Candy Mutation keeps its existing sky effects.

    if (candyEventActive) {

        return;

    }

    if (!winterDay3IsActive()) {

        return;

    }

    const winterColor =
        new THREE.Color(0xa8dcf8);

    if (scene.background?.isColor) {

        scene.background.lerp(
            winterColor,
            0.008
        );

    }

    if (scene.fog?.color) {

        scene.fog.color.lerp(
            winterColor,
            0.008
        );

    }

}


// ============================================================
// 12. UPDATE WINTER SNOWFALL
// ============================================================

function winterDay3UpdateSnowfallIntensity() {

    if (!snowParticles) {

        return;

    }

    if (!snowParticles.material) {

        return;

    }

    if (!WINTER_DAY3_GRAPHICS.sparkles) {

        return;

    }

    const active =
        winterDay3IsActive();

    if (active) {

        snowParticles.material.opacity =
            0.98;

        snowParticles.material.size =
            1.05;

    }

    // When inactive, the original snow system
    // controls its own particles.

}


// ============================================================
// 13. WORLD EFFECT INITIALIZATION
// ============================================================

function winterDay3InitializeGraphics() {

    if (!worldReady || !scene) {

        return false;

    }

    if (
        winterDay3GraphicsInitialized &&
        winterDay3GraphicsScene === scene
    ) {

        return true;

    }

    winterDay3CreateDecorations();

    winterDay3CreateWorldSparkles();

    winterDay3RegisterCrystals();

    console.log(
        "✅ Winter Day 3 graphics initialized."
    );

    return true;

}


// ============================================================
// 14. MAIN GRAPHICS UPDATE
// ============================================================

function winterDay3UpdateGraphics(dt) {

    if (!gameplayActive()) {

        return;

    }

    if (!winterDay3GraphicsInitialized) {

        winterDay3InitializeGraphics();

    }

    winterDay3UpdateSparkles(dt);

    winterDay3UpdateCollectibleGlow(dt);

    winterDay3UpdateCrystals(dt);

    winterDay3UpdateAtmosphere();

    winterDay3UpdateSnowfallIntensity();

}


// ============================================================
// 16. GRAPHICS OPTIONS
// ============================================================

function winterDay3SetGraphicsOption(
    option,
    enabled
) {

    if (
        !Object.prototype.hasOwnProperty.call(
            WINTER_DAY3_GRAPHICS,
            option
        )
    ) {

        return false;

    }

    if (
        typeof WINTER_DAY3_GRAPHICS[option] !==
        "boolean"
    ) {

        return false;

    }

    WINTER_DAY3_GRAPHICS[option] =
        Boolean(enabled);

    if (option === "sparkles") {

        for (const entry of winterDay3SparkleGroups) {

            entry.mesh.visible =
                Boolean(enabled);

        }

    }

    return true;

}


// ============================================================
// 17. PERFORMANCE MODE
// ============================================================

function winterDay3GraphicsPerformanceMode(enabled) {

    if (enabled) {

        WINTER_DAY3_GRAPHICS.sparkles =
            false;

        WINTER_DAY3_GRAPHICS.crystalAnimation =
            false;

        WINTER_DAY3_GRAPHICS.glowingSnowflakes =
            false;

        WINTER_DAY3_GRAPHICS.collectionEffects =
            false;

        WINTER_DAY3_GRAPHICS.winterAtmosphere =
            false;

        for (const entry of winterDay3SparkleGroups) {

            entry.mesh.visible = false;

        }

        toast(
            "⚡ Winter performance mode enabled!"
        );

    } else {

        WINTER_DAY3_GRAPHICS.sparkles =
            true;

        WINTER_DAY3_GRAPHICS.crystalAnimation =
            true;

        WINTER_DAY3_GRAPHICS.glowingSnowflakes =
            true;

        WINTER_DAY3_GRAPHICS.collectionEffects =
            true;

        WINTER_DAY3_GRAPHICS.winterAtmosphere =
            true;

        toast(
            "✨ Winter graphics enabled!"
        );

    }

}


// ============================================================
// 18. GRAPHICS STATISTICS
// ============================================================

function winterDay3GraphicsStatistics() {

    return {

        initialized:
            winterDay3GraphicsInitialized,

        islandsWithSparkles:
            winterDay3SparkleGroups.length,

        animatedCrystals:
            winterDay3AnimatedCrystals.length,

        activeSnowflakes:
            winterDay3Snowflakes.length,

        eventActive:
            winterDay3IsActive(),

        performanceSettings:
            {...WINTER_DAY3_GRAPHICS}

    };

}


// ============================================================
// 19. GRAPHICS VALIDATION
// ============================================================

function winterDay3ValidateGraphics() {

    const problems = [];

    if (
        typeof THREE === "undefined"
    ) {

        problems.push(
            "Three.js is not available."
        );

    }

    if (
        typeof winterDay3CreateSnowflakeModel !==
        "function"
    ) {

        problems.push(
            "Snowflake model function is missing."
        );

    }

    if (
        typeof winterDay3CreateWorldSparkles !==
        "function"
    ) {

        problems.push(
            "Winter sparkle system is missing."
        );

    }

    if (
        typeof winterDay3UpdateGraphics !==
        "function"
    ) {

        problems.push(
            "Winter graphics update is missing."
        );

    }

    return problems;

}


// ============================================================
// 2. ADD EVENT TRACKING FIELDS
// ============================================================

function winterDay3EnsureTracking() {

    if (!player) {

        return null;

    }

    const data =
        winterDay3EnsurePlayerData();

    data.collectedThisHour =
        safeInteger(data.collectedThisHour);

    data.bestEvent =
        safeInteger(data.bestEvent);

    data.totalEventSnowflakes =
        safeInteger(
            data.totalEventSnowflakes ??
            data.totalCollected
        );

    data.lastTrackedHour =
        String(
            data.lastTrackedHour || ""
        );

    return data;

}


// ============================================================
// 3. RESET HOURLY COLLECTION COUNTER
// ============================================================

function winterDay3CheckHourlyReset() {

    if (!player) return;

    const data =
        winterDay3EnsureTracking();

    const state =
        winterDay3EventState();

    if (
        data.lastTrackedHour ===
        state.hourKey
    ) {

        return;

    }

    // Preserve previous event record.

    data.bestEvent = Math.max(

        data.bestEvent,

        data.collectedThisHour

    );

    data.collectedThisHour = 0;

    data.lastTrackedHour =
        state.hourKey;

    winterDay3HUDSessionCollected = 0;

    saveGame();

}


// ============================================================
// 4. TRACK COLLECTED SNOWFLAKES
// ============================================================

function winterDay3TrackCollection(amount) {

    if (!player) return;

    winterDay3CheckHourlyReset();

    const data =
        winterDay3EnsureTracking();

    const collected = Math.max(

        0,

        safeInteger(amount)

    );

    data.collectedThisHour +=
        collected;

    data.bestEvent = Math.max(

        data.bestEvent,

        data.collectedThisHour

    );

    data.totalEventSnowflakes =
        data.totalCollected;

    winterDay3HUDSessionCollected +=
        collected;

    saveGame();

}


// ============================================================
// 6. CREATE WINTER HUD
// ============================================================

function winterDay3CreateHUD() {

    let hud = document.getElementById(
        "winterDay3HUD"
    );

    if (hud) {

        winterDay3HUD = hud;

        winterDay3HUDInitialized = true;

        return hud;

    }

    hud = document.createElement(
        "div"
    );

    hud.id = "winterDay3HUD";

    Object.assign(
        hud.style,
        {

            position:"fixed",

            top:"145px",

            right:"14px",

            width:"215px",

            maxWidth:"calc(100vw - 28px)",

            padding:"14px",

            background:"rgba(7,30,51,0.92)",

            border:"2px solid #69d7ff",

            borderRadius:"14px",

            color:"#ffffff",

            zIndex:"400",

            fontFamily:"Arial,sans-serif",

            fontSize:"13px",

            boxShadow:
                "0 8px 25px rgba(0,0,0,0.3)",

            pointerEvents:"none",

            display:"none",

            boxSizing:"border-box"

        }
    );

    document.body.appendChild(
        hud
    );

    winterDay3HUD = hud;

    winterDay3HUDInitialized = true;

    return hud;

}


// ============================================================
// 7. BUILD HUD CONTENT
// ============================================================

function winterDay3HUDContent() {

    if (!player) {

        return "";

    }

    const data =
        winterDay3EnsureTracking();

    const state =
        winterDay3EventState();

    return `

        <div style="text-align:center">

            <div style="
                font-size:16px;
                font-weight:bold;
                margin-bottom:9px;
                color:#9deaff;
            ">
                ❄️ WINTER DAY 3
            </div>

            <div style="
                padding:7px;
                border-radius:8px;
                background:${state.active
                    ? "#167c9d"
                    : "#264761"};
                margin-bottom:10px;
            ">
                ${
                    state.active
                        ? "🌨️ EVENT ACTIVE"
                        : "⏰ NEXT EVENT"
                }
            </div>

            <div style="margin-bottom:8px">

                ⏳ ${formatCountdown(state.remaining)}

            </div>

            <div style="margin-bottom:8px">

                ❄️ Snowflakes:
                <strong>
                    ${formatNumber(player.snowflakes)}
                </strong>

            </div>

            <div style="margin-bottom:8px">

                🏃 This Hour:
                <strong>
                    ${formatNumber(data.collectedThisHour)}
                </strong>

            </div>

            <div style="margin-bottom:8px">

                🏆 Best Event:
                <strong>
                    ${formatNumber(data.bestEvent)}
                </strong>

            </div>

            <div style="margin-bottom:8px">

                🎰 Gacha Spins:
                <strong>
                    ${formatNumber(data.gachaSpins)}
                </strong>

            </div>

        </div>

    `;

}


// ============================================================
// 8. UPDATE HUD
// ============================================================

function winterDay3UpdateHUD() {

    if (
        !player ||
        !playing ||
        !WINTER_DAY3_HUD_CONFIG.enabled
    ) {

        if (winterDay3HUD) {

            winterDay3HUD.style.display =
                "none";

        }

        return;

    }

    const hud =
        winterDay3CreateHUD();

    winterDay3CheckHourlyReset();

    hud.innerHTML =
        winterDay3HUDContent();

    hud.style.display = "block";

}


// ============================================================
// 9. UPDATE HUD ON TIMER
// ============================================================

function winterDay3TimedHUDUpdate() {

    const now =
        performance.now();

    if (
        now - winterDay3HUDLastUpdate <
        WINTER_DAY3_HUD_CONFIG.updateInterval
    ) {

        return;

    }

    winterDay3HUDLastUpdate = now;

    winterDay3UpdateHUD();

}


// ============================================================
// 10. WINTER STATISTICS
// ============================================================

function winterDay3Statistics() {

    if (!player) {

        return null;

    }

    const data =
        winterDay3EnsureTracking();

    const state =
        winterDay3EventState();

    return {

        username:player.username,

        level:player.level,

        snowflakes:
            safeInteger(player.snowflakes),

        collectedThisHour:
            data.collectedThisHour,

        bestEvent:
            data.bestEvent,

        lifetimeCollected:
            data.totalCollected,

        eventsJoined:
            data.eventsJoined,

        gachaSpins:
            data.gachaSpins,

        eventActive:
            state.active,

        remaining:
            state.remaining

    };

}


// ============================================================
// 11. RECENT GACHA REWARDS
// ============================================================

function winterDay3RecentRewards(
    limit = 5
) {

    if (!player) {

        return [];

    }

    const data =
        winterDay3EnsureTracking();

    return data.rewards
        .slice(-limit)
        .reverse();

}


// ============================================================
// 12. STATISTICS MENU
// ============================================================

function renderWinterDay3StatsMenu() {

    if (!player) return;

    const stats =
        winterDay3Statistics();

    const rewards =
        winterDay3RecentRewards(8);

    const rewardHTML = rewards.map(
        reward => `

            <div style="
                padding:10px;
                margin-bottom:7px;
                border-radius:8px;
                background:#173b55;
            ">

                🎁 ${escapeHTML(reward.rewardName)}

                <span style="
                    color:${winterDay3RarityColor(
                        reward.rarity
                    )};
                ">

                    (${escapeHTML(reward.rarity)})

                </span>

            </div>

        `
    ).join("");

    menuContent(

        menuHeading(
            "❄️ WINTER DAY 3 STATS",
            "Your Winter Event progress."
        ) +

        menuCard(`

            <h3>
                ❄️ Current Snowflakes:
                ${formatNumber(stats.snowflakes)}
            </h3>

            <p>
                🏃 Collected This Hour:
                ${formatNumber(stats.collectedThisHour)}
            </p>

            <p>
                🏆 Best Event:
                ${formatNumber(stats.bestEvent)}
            </p>

            <p>
                🌨️ Total Collected:
                ${formatNumber(stats.lifetimeCollected)}
            </p>

            <p>
                ⏰ Events Joined:
                ${formatNumber(stats.eventsJoined)}
            </p>

            <p>
                🎰 Gacha Spins:
                ${formatNumber(stats.gachaSpins)}
            </p>

        `) +

        menuCard(`

            <h3>
                🎁 RECENT GACHA REWARDS
            </h3>

            ${
                rewardHTML ||
                "<p>No rewards claimed yet.</p>"
            }

        `),

        "❄️ Winter Statistics"

    );

}


// ============================================================
// 16. HUD SETTINGS
// ============================================================

function winterDay3ToggleHUD() {

    WINTER_DAY3_HUD_CONFIG.enabled =
        !WINTER_DAY3_HUD_CONFIG.enabled;

    if (
        !WINTER_DAY3_HUD_CONFIG.enabled &&
        winterDay3HUD
    ) {

        winterDay3HUD.style.display =
            "none";

    }

    return WINTER_DAY3_HUD_CONFIG.enabled;

}


// ============================================================
// 17. WINTER EVENT REPORT
// ============================================================

function winterDay3Report() {

    const stats =
        winterDay3Statistics();

    if (!stats) {

        return "No player signed in.";

    }

    return [

        "❄️ BLOX CARS WINTER DAY 3",

        "Player: " + stats.username,

        "Level: " + stats.level,

        "Snowflakes: " + stats.snowflakes,

        "Collected This Hour: " +
            stats.collectedThisHour,

        "Best Event: " +
            stats.bestEvent,

        "Lifetime Collected: " +
            stats.lifetimeCollected,

        "Events Joined: " +
            stats.eventsJoined,

        "Gacha Spins: " +
            stats.gachaSpins

    ].join("\n");

}


// ============================================================
// 18. PART 7 VALIDATION
// ============================================================

function winterDay3ValidateTracking() {

    const problems = [];

    if (
        typeof winterDay3EnsureTracking !==
        "function"
    ) {

        problems.push(
            "Winter tracking function missing."
        );

    }

    if (
        typeof winterDay3UpdateHUD !==
        "function"
    ) {

        problems.push(
            "Winter HUD function missing."
        );

    }

    if (
        typeof winterDay3Statistics !==
        "function"
    ) {

        problems.push(
            "Winter statistics function missing."
        );

    }

    return problems;

}



// ============================================================
// 2. CHALLENGE SAVE DATA
// ============================================================

function winterDay3EnsureChallengeData() {

    if (!player) {
        return null;
    }

    winterDay3EnsurePlayerData();

    if (!player.winterDay3) {
        player.winterDay3 = {};
    }

    const data = player.winterDay3;

    if (!Array.isArray(data.claimedChallenges)) {
        data.claimedChallenges = [];
    }

    if (!Array.isArray(data.completedChallenges)) {
        data.completedChallenges = [];
    }

    if (!Array.isArray(data.challengeHistory)) {
        data.challengeHistory = [];
    }

    if (!Array.isArray(data.participatedHours)) {
        data.participatedHours = [];
    }

    if (!Number.isFinite(Number(data.challengeXP))) {
        data.challengeXP = 0;
    }

    if (!Number.isFinite(Number(data.challengeMoney))) {
        data.challengeMoney = 0;
    }

    return data;

}



// ============================================================
// 3. GET CHALLENGE PROGRESS
// ============================================================

function winterDay3ChallengeProgress(challenge) {

    const data = winterDay3EnsureChallengeData();

    if (!data || !challenge) {
        return 0;
    }

    switch (challenge.type) {

        case "snowflakes":

            return Math.max(
                0,
                Number(data.totalCollected) || 0
            );

        case "spins":

            return Math.max(
                0,
                Number(data.gachaSpins) || 0
            );

        case "events":

            return Math.max(
                Number(data.eventsJoined) || 0,
                data.participatedHours.length
            );

        default:

            return 0;

    }

}



// ============================================================
// 4. CHECK COMPLETION
// ============================================================

function winterDay3ChallengeCompleted(challenge) {

    if (!challenge) {
        return false;
    }

    return winterDay3ChallengeProgress(challenge) >=
        challenge.target;

}



// ============================================================
// 5. CHECK CLAIMED STATUS
// ============================================================

function winterDay3ChallengeClaimed(challengeId) {

    const data = winterDay3EnsureChallengeData();

    if (!data) {
        return false;
    }

    return data.claimedChallenges.includes(challengeId);

}



// ============================================================
// 6. GET CHALLENGE
// ============================================================

function winterDay3FindChallenge(challengeId) {

    return WINTER_DAY3_CHALLENGES.find(
        challenge => challenge.id === challengeId
    ) || null;

}



// ============================================================
// 7. CLAIM CHALLENGE REWARD
// ============================================================

function winterDay3ClaimChallenge(challengeId) {

    if (!player) {
        return false;
    }

    const challenge = winterDay3FindChallenge(challengeId);

    if (!challenge) {

        toast("Challenge not found!");

        return false;

    }

    const data = winterDay3EnsureChallengeData();

    if (winterDay3ChallengeClaimed(challengeId)) {

        toast("You already claimed this reward!");

        return false;

    }

    if (!winterDay3ChallengeCompleted(challenge)) {

        toast("Complete the challenge first!");

        return false;

    }

    // Mark as claimed before awarding prizes.
    // This prevents repeated claims from fast clicks.

    data.claimedChallenges.push(challengeId);

    data.challengeHistory.push({

        challengeId: challengeId,

        name: challenge.name,

        xp: challenge.xp,

        money: challenge.money,

        claimedAt: Date.now()

    });

    if (data.challengeHistory.length > 100) {

        data.challengeHistory =
            data.challengeHistory.slice(-100);

    }

    data.challengeXP += challenge.xp;

    data.challengeMoney += challenge.money;

    gainXP(challenge.xp);

    gainMoney(challenge.money);

    savePlayer();

    toast(
        "🏆 " + challenge.name +
        " COMPLETE! +" +
        challenge.xp.toLocaleString() +
        " XP and $" +
        challenge.money.toLocaleString()
    );

    if (typeof refreshMenu === "function") {
        refreshMenu();
    }

    return true;

}



// ============================================================
// 8. COMPLETED CHALLENGES
// ============================================================

function winterDay3CompletedChallenges() {

    return WINTER_DAY3_CHALLENGES.filter(
        challenge => winterDay3ChallengeCompleted(challenge)
    );

}



// ============================================================
// 9. AVAILABLE REWARDS
// ============================================================

function winterDay3ClaimableChallenges() {

    return WINTER_DAY3_CHALLENGES.filter(
        challenge =>
            winterDay3ChallengeCompleted(challenge) &&
            !winterDay3ChallengeClaimed(challenge.id)
    );

}



// ============================================================
// 10. CHALLENGE COUNTS
// ============================================================

function winterDay3ChallengeCounts() {

    const data = winterDay3EnsureChallengeData();

    if (!data) {

        return {
            total: WINTER_DAY3_CHALLENGES.length,
            completed: 0,
            claimed: 0,
            available: 0
        };

    }

    return {

        total: WINTER_DAY3_CHALLENGES.length,

        completed: winterDay3CompletedChallenges().length,

        claimed: data.claimedChallenges.length,

        available: winterDay3ClaimableChallenges().length

    };

}



// ============================================================
// 11. CHALLENGE PROGRESS BAR
// ============================================================

function winterDay3ChallengeProgressBar(challenge) {

    const progress = winterDay3ChallengeProgress(challenge);

    const percentage = Math.min(
        100,
        Math.max(0, progress / challenge.target * 100)
    );

    return `

        <div style="
            background:#14293e;
            border-radius:12px;
            height:13px;
            overflow:hidden;
            margin-top:10px;
        ">

            <div style="
                width:${percentage}%;
                height:100%;
                background:linear-gradient(
                    90deg,
                    #38bdf8,
                    #93c5fd,
                    #dbeafe
                );
                transition:width .3s;
            "></div>

        </div>

        <p style="
            color:#a5dff7;
            margin:6px 0;
            font-size:13px;
        ">

            ${Math.min(progress, challenge.target).toLocaleString()}
            /
            ${challenge.target.toLocaleString()}

        </p>

    `;

}



// ============================================================
// 12. CHALLENGE CARD
// ============================================================

function winterDay3ChallengeCard(challenge) {

    const completed =
        winterDay3ChallengeCompleted(challenge);

    const claimed =
        winterDay3ChallengeClaimed(challenge.id);

    let status = "🔒 IN PROGRESS";

    let button = "";

    if (claimed) {

        status = "✅ CLAIMED";

        button = `

            <button
                disabled
                style="
                    padding:12px;
                    border-radius:10px;
                    background:#164e63;
                    color:white;
                    opacity:.7;
                "
            >
                ✅ Reward Claimed
            </button>

        `;

    } else if (completed) {

        status = "🎁 REWARD READY";

        button = `

            <button
                data-action="winterDay3Claim:${challenge.id}"
                style="
                    padding:12px;
                    border-radius:10px;
                    background:#22c55e;
                    color:#052e16;
                    font-weight:bold;
                "
            >
                🎁 CLAIM REWARD
            </button>

        `;

    } else {

        button = `

            <button
                disabled
                style="
                    padding:12px;
                    border-radius:10px;
                    background:#334155;
                    color:#cbd5e1;
                "
            >
                🔒 Not Completed
            </button>

        `;

    }

    return `

        <div style="
            background:linear-gradient(
                145deg,
                #10283f,
                #0b1b2e
            );
            border:1px solid #285277;
            border-radius:16px;
            padding:18px;
            margin-bottom:14px;
        ">

            <h3 style="
                margin-top:0;
                color:#e0f2fe;
            ">
                ${challenge.name}
            </h3>

            <p style="color:#a3cce6;">
                ${challenge.description}
            </p>

            <p style="color:#facc15;">

                ⭐ ${challenge.xp.toLocaleString()} XP

                <br>

                💰 $${challenge.money.toLocaleString()}

            </p>

            ${winterDay3ChallengeProgressBar(challenge)}

            <p style="
                font-weight:bold;
                color:${claimed ? "#4ade80" :
                    completed ? "#facc15" : "#94a3b8"};
            ">
                ${status}
            </p>

            ${button}

        </div>

    `;

}



// ============================================================
// 13. RENDER WINTER CHALLENGES MENU
// ============================================================

function renderWinterDay3ChallengesMenu() {

    const counts = winterDay3ChallengeCounts();

    const cards = WINTER_DAY3_CHALLENGES.map(
        winterDay3ChallengeCard
    ).join("");

    const html = `

        <div style="padding:12px;">

            <h2 style="
                text-align:center;
                color:#7dd3fc;
                font-size:28px;
            ">
                ❄️ WINTER CHALLENGES
            </h2>

            <p style="
                text-align:center;
                color:#cbd5e1;
            ">
                Complete challenges and claim rewards!
            </p>

            <div style="
                background:#12314b;
                border:1px solid #25648e;
                padding:16px;
                border-radius:14px;
                margin-bottom:20px;
                text-align:center;
            ">

                <h3>🏆 Challenge Progress</h3>

                <p>
                    Completed:
                    ${counts.completed}/${counts.total}
                </p>

                <p>
                    Claimed:
                    ${counts.claimed}
                </p>

                <p style="color:#facc15;">
                    🎁 Rewards Ready:
                    ${counts.available}
                </p>

            </div>

            ${cards}

            <button
                data-action="menu:winterDay3"
                style="
                    width:100%;
                    padding:13px;
                    border-radius:12px;
                    background:#0284c7;
                    color:white;
                    font-weight:bold;
                "
            >
                ❄️ BACK TO WINTER DAY 3
            </button>

        </div>

    `;

    menuContent(html, "❄️ Winter Challenges");

}



// ============================================================
// 17. HOURLY PARTICIPATION TRACKING
// ============================================================

function winterDay3RegisterChallengeEvent() {

    if (!player) {
        return;
    }

    const data = winterDay3EnsureChallengeData();

    const state = winterDay3EventState();

    if (!state || !state.active) {
        return;
    }

    const hourKey = String(state.hourKey || "");

    if (!hourKey) {
        return;
    }

    if (data.participatedHours.includes(hourKey)) {
        return;
    }

    data.participatedHours.push(hourKey);

    if (data.participatedHours.length > 1000) {

        data.participatedHours =
            data.participatedHours.slice(-1000);

    }

    data.eventsJoined = Math.max(
        Number(data.eventsJoined) || 0,
        data.participatedHours.length
    );

    savePlayer();

}



// ============================================================
// 20. GIVE COLLECTION MILESTONE BONUSES
// ============================================================

function winterDay3CheckCollectionBonuses() {

    if (!player) {
        return;
    }

    const data = winterDay3EnsureChallengeData();

    const total = Math.max(
        0,
        Number(data.totalCollected) || 0
    );

    const reachedMilestones = Math.floor(
        total / WINTER_DAY3_COLLECTION_BONUS.everySnowflakes
    );

    if (!Number.isFinite(Number(data.claimedMilestones))) {

        data.claimedMilestones = 0;

    }

    let bonusesGiven = 0;

    while (
        data.claimedMilestones < reachedMilestones &&
        bonusesGiven < 50
    ) {

        data.claimedMilestones++;

        bonusesGiven++;

    }

    if (bonusesGiven === 0) {
        return;
    }

    const xpReward =
        bonusesGiven *
        WINTER_DAY3_COLLECTION_BONUS.bonusXP;

    const moneyReward =
        bonusesGiven *
        WINTER_DAY3_COLLECTION_BONUS.bonusMoney;

    // Save milestone progress before awarding bonuses.

    savePlayer();

    gainXP(xpReward);

    gainMoney(moneyReward);

    savePlayer();

    toast(
        "❄️ COLLECTION BONUS! +" +
        xpReward.toLocaleString() +
        " XP and $" +
        moneyReward.toLocaleString()
    );

}



// ============================================================
// 22. CHALLENGE REWARD HISTORY
// ============================================================

function winterDay3ChallengeHistory(limit = 10) {

    const data = winterDay3EnsureChallengeData();

    if (!data) {
        return [];
    }

    const count = Math.max(
        1,
        Math.min(100, Number(limit) || 10)
    );

    return data.challengeHistory.slice(-count).reverse();

}



// ============================================================
// 23. TOTAL BONUS REWARDS
// ============================================================

function winterDay3ChallengeRewardTotals() {

    const data = winterDay3EnsureChallengeData();

    if (!data) {

        return {
            xp: 0,
            money: 0
        };

    }

    const milestoneCount = Math.max(
        0,
        Number(data.claimedMilestones) || 0
    );

    return {

        xp:
            (Number(data.challengeXP) || 0) +
            milestoneCount *
            WINTER_DAY3_COLLECTION_BONUS.bonusXP,

        money:
            (Number(data.challengeMoney) || 0) +
            milestoneCount *
            WINTER_DAY3_COLLECTION_BONUS.bonusMoney

    };

}



// ============================================================
// 24. WINTER ACHIEVEMENT TITLE
// ============================================================

function winterDay3AchievementTitle() {

    const data = winterDay3EnsureChallengeData();

    if (!data) {
        return "❄️ Winter Beginner";
    }

    const collected = Number(data.totalCollected) || 0;

    if (collected >= 1000) {

        return "👑 Winter Legend";

    }

    if (collected >= 500) {

        return "💎 Snowflake Champion";

    }

    if (collected >= 300) {

        return "🧊 Frozen Adventurer";

    }

    if (collected >= 150) {

        return "🌨️ Snowflake Explorer";

    }

    if (collected >= 50) {

        return "❄️ Snowflake Collector";

    }

    return "❄️ Winter Beginner";

}



// ============================================================
// 25. WINTER DAY 3 CHALLENGE REPORT
// ============================================================

function winterDay3ChallengeReport() {

    if (!player) {

        return {
            error: "No active player"
        };

    }

    const data = winterDay3EnsureChallengeData();

    const counts = winterDay3ChallengeCounts();

    const rewards = winterDay3ChallengeRewardTotals();

    return {

        version: WINTER_DAY3_VERSION,

        event: "Winter Day 3",

        title: winterDay3AchievementTitle(),

        snowflakesCollected:
            Number(data.totalCollected) || 0,

        gachaSpins:
            Number(data.gachaSpins) || 0,

        eventsJoined:
            Number(data.eventsJoined) || 0,

        challenges: counts,

        totalBonusXP: rewards.xp,

        totalBonusMoney: rewards.money,

        recentClaims:
            winterDay3ChallengeHistory(5)

    };

}



// ============================================================
// 26. VALIDATE CHALLENGE SYSTEM
// ============================================================

function winterDay3ValidateChallenges() {

    const ids = new Set();

    const errors = [];

    for (const challenge of WINTER_DAY3_CHALLENGES) {

        if (ids.has(challenge.id)) {

            errors.push(
                "Duplicate challenge ID: " + challenge.id
            );

        }

        ids.add(challenge.id);

        if (challenge.target <= 0) {

            errors.push(
                "Invalid target: " + challenge.id
            );

        }

        if (challenge.xp < 0 || challenge.money < 0) {

            errors.push(
                "Invalid reward: " + challenge.id
            );

        }

    }

    return {

        valid: errors.length === 0,

        totalChallenges:
            WINTER_DAY3_CHALLENGES.length,

        errors: errors

    };

}



// ============================================================
// 3. SAFE CLOCK
// ============================================================

function winterDay3PerformanceNow() {

    return performance.now();

}



// ============================================================
// 4. SAFE PLAYER POSITION
// ============================================================

function winterDay3SafePlayerPosition() {

    if (!playerRig || !playerRig.root) {
        return null;
    }

    if (!playerRig.root.position) {
        return null;
    }

    return playerRig.root.position;

}



// ============================================================
// 5. CHECK IF PLAYER IS AVAILABLE
// ============================================================

function winterDay3PerformancePlayerReady() {

    return Boolean(
        player &&
        playerRig &&
        playerRig.root &&
        typeof gameplayActive === "function" &&
        gameplayActive()
    );

}



// ============================================================
// 6. MEASURE FRAME RATE
// ============================================================

function winterDay3MeasureFPS(dt) {

    if (!Number.isFinite(dt) || dt <= 0) {
        return winterDay3PerformanceAverageFPS;
    }

    const fps = Math.min(
        240,
        Math.max(1, 1 / dt)
    );

    winterDay3PerformanceFrameSamples.push(fps);

    if (winterDay3PerformanceFrameSamples.length > 60) {

        winterDay3PerformanceFrameSamples.shift();

    }

    let total = 0;

    for (const sample of winterDay3PerformanceFrameSamples) {

        total += sample;

    }

    winterDay3PerformanceAverageFPS =
        total /
        winterDay3PerformanceFrameSamples.length;

    return winterDay3PerformanceAverageFPS;

}



// ============================================================
// 7. SET PERFORMANCE MODE
// ============================================================

function winterDay3SetPerformanceMode(mode) {

    const validModes = [
        "normal",
        "balanced",
        "low"
    ];

    if (!validModes.includes(mode)) {
        return false;
    }

    if (winterDay3PerformanceMode === mode) {
        return true;
    }

    winterDay3PerformanceMode = mode;

    if (mode === "normal") {

        winterDay3PerformanceSpawnMultiplier = 1;

    }

    if (mode === "balanced") {

        winterDay3PerformanceSpawnMultiplier = 0.7;

    }

    if (mode === "low") {

        winterDay3PerformanceSpawnMultiplier = 0.45;

    }

    return true;

}



// ============================================================
// 8. AUTOMATIC GRAPHICS QUALITY
// ============================================================

function winterDay3UpdateAdaptivePerformance() {

    if (!WINTER_DAY3_PERFORMANCE.adaptiveGraphics) {
        return;
    }

    const fps = winterDay3PerformanceAverageFPS;

    if (
        fps <
        WINTER_DAY3_PERFORMANCE.lowPerformanceThreshold
    ) {

        winterDay3PerformanceLowFPSCount++;

        winterDay3PerformanceRecoveryCount = 0;

    } else if (
        fps >=
        WINTER_DAY3_PERFORMANCE.recoveryFrameRate
    ) {

        winterDay3PerformanceRecoveryCount++;

        winterDay3PerformanceLowFPSCount = 0;

    } else {

        winterDay3PerformanceLowFPSCount = 0;

        winterDay3PerformanceRecoveryCount = 0;

    }

    if (winterDay3PerformanceLowFPSCount >= 5) {

        if (winterDay3PerformanceMode === "normal") {

            winterDay3SetPerformanceMode("balanced");

        } else {

            winterDay3SetPerformanceMode("low");

        }

        winterDay3PerformanceLowFPSCount = 0;

    }

    if (winterDay3PerformanceRecoveryCount >= 10) {

        if (winterDay3PerformanceMode === "low") {

            winterDay3SetPerformanceMode("balanced");

        } else {

            winterDay3SetPerformanceMode("normal");

        }

        winterDay3PerformanceRecoveryCount = 0;

    }

}



// ============================================================
// 9. PERFORMANCE SPAWN LIMIT
// ============================================================

function winterDay3PerformanceSpawnLimit() {

    const maximum =
        WINTER_DAY3_PERFORMANCE.maximumWorldSnowflakes;

    if (winterDay3PerformanceMode === "low") {

        return Math.floor(maximum * 0.45);

    }

    if (winterDay3PerformanceMode === "balanced") {

        return Math.floor(maximum * 0.7);

    }

    return maximum;

}



// ============================================================
// 10. SAFE DROP POSITION
// ============================================================

function winterDay3DropPosition(drop) {

    if (!drop) {
        return null;
    }

    if (drop.group && drop.group.position) {

        return drop.group.position;

    }

    if (drop.mesh && drop.mesh.position) {

        return drop.mesh.position;

    }

    if (drop.object && drop.object.position) {

        return drop.object.position;

    }

    if (drop.model && drop.model.position) {

        return drop.model.position;

    }

    if (drop.position) {

        return drop.position;

    }

    return null;

}



// ============================================================
// 11. DISTANCE TO DROP
// ============================================================

function winterDay3PerformanceDropDistance(drop) {

    const playerPosition =
        winterDay3SafePlayerPosition();

    const dropPosition =
        winterDay3DropPosition(drop);

    if (!playerPosition || !dropPosition) {

        return Infinity;

    }

    return Math.hypot(
        playerPosition.x - dropPosition.x,
        playerPosition.z - dropPosition.z
    );

}



// ============================================================
// 12. FIND DROP VISUAL
// ============================================================

function winterDay3DropVisual(drop) {

    if (!drop) {
        return null;
    }

    return (
        drop.group ||
        drop.mesh ||
        drop.object ||
        drop.model ||
        null
    );

}



// ============================================================
// 13. DISTANCE-BASED VISIBILITY
// ============================================================

function winterDay3UpdateDropVisibility() {

    if (!winterDay3PerformancePlayerReady()) {
        return;
    }

    if (!WINTER_DAY3_PERFORMANCE.hideDistantSnowflakes) {
        return;
    }

    for (const drop of winterDay3Snowflakes) {

        const visual = winterDay3DropVisual(drop);

        if (!visual) {
            continue;
        }

        const distance =
            winterDay3PerformanceDropDistance(drop);

        visual.visible =
            distance <
            WINTER_DAY3_PERFORMANCE.farDistance;

    }

}



// ============================================================
// 14. COUNT NEARBY SNOWFLAKES
// ============================================================

function winterDay3CountNearbySnowflakes() {

    let count = 0;

    for (const drop of winterDay3Snowflakes) {

        if (
            winterDay3PerformanceDropDistance(drop) <
            WINTER_DAY3_PERFORMANCE.nearbyDistance
        ) {

            count++;

        }

    }

    return count;

}



// ============================================================
// 15. SAFE DROP REMOVAL
// ============================================================

function winterDay3PerformanceRemoveDrop(drop) {

    if (!drop) {
        return false;
    }

    if (!winterDay3Snowflakes.includes(drop)) {
        return false;
    }

    winterDay3RemoveSnowflake(drop);

    winterDay3PerformanceRemovedDrops++;

    return true;

}



// ============================================================
// 16. FIND EXPIRED DROPS
// ============================================================

function winterDay3DropExpired(drop) {

    if (!drop) {
        return true;
    }

    if (drop.collected || drop.removed) {
        return true;
    }

    const createdAt = Number(
        drop.createdAt ??
        drop.spawnedAt ??
        drop.birthTime ??
        NaN
    );

    if (!Number.isFinite(createdAt)) {

        return false;

    }

    // Support timestamps stored in either milliseconds
    // since page load or milliseconds since epoch.

    const currentTime =
        createdAt > 1000000000000
            ? Date.now()
            : performance.now();

    const age = currentTime - createdAt;

    return age >
        WINTER_DAY3_SNOWFLAKE_LIFETIME;

}



// ============================================================
// 17. REMOVE EXPIRED DROPS
// ============================================================

function winterDay3CleanupExpiredDrops() {

    if (!WINTER_DAY3_PERFORMANCE.removeExpiredSnowflakes) {
        return 0;
    }

    let removed = 0;

    for (const drop of [...winterDay3Snowflakes]) {

        if (!winterDay3DropExpired(drop)) {
            continue;
        }

        if (winterDay3PerformanceRemoveDrop(drop)) {

            removed++;

        }

    }

    return removed;

}



// ============================================================
// 18. ENFORCE SNOWFLAKE LIMIT
// ============================================================

function winterDay3EnforceSnowflakeLimit() {

    const maximum =
        winterDay3PerformanceSpawnLimit();

    if (winterDay3Snowflakes.length <= maximum) {

        return 0;

    }

    const excess =
        winterDay3Snowflakes.length - maximum;

    const candidates = [...winterDay3Snowflakes];

    // Remove distant drops first, retaining nearby ones.

    candidates.sort((a, b) => {

        return (
            winterDay3PerformanceDropDistance(b) -
            winterDay3PerformanceDropDistance(a)
        );

    });

    let removed = 0;

    for (let i = 0; i < excess; i++) {

        if (
            winterDay3PerformanceRemoveDrop(
                candidates[i]
            )
        ) {

            removed++;

        }

    }

    return removed;

}



// ============================================================
// 19. PERIODIC WORLD CLEANUP
// ============================================================

function winterDay3PerformanceCleanup() {

    const now = winterDay3PerformanceNow();

    if (
        now - winterDay3PerformanceLastCleanup <
        WINTER_DAY3_PERFORMANCE.cleanupInterval
    ) {

        return;

    }

    winterDay3PerformanceLastCleanup = now;

    winterDay3CleanupExpiredDrops();

    winterDay3EnforceSnowflakeLimit();

    winterDay3UpdateDropVisibility();

}



// ============================================================
// 20. SPAWN CAPACITY
// ============================================================

function winterDay3SpawnCapacity() {

    return Math.max(
        0,
        winterDay3PerformanceSpawnLimit() -
        winterDay3Snowflakes.length
    );

}



// ============================================================
// 21. BALANCED SPAWN COUNT
// ============================================================

function winterDay3BalancedSpawnCount(requested) {

    const requestedCount = Math.max(
        0,
        Math.floor(Number(requested) || 0)
    );

    if (!WINTER_DAY3_PERFORMANCE.adaptiveSpawning) {

        return Math.min(
            requestedCount,
            winterDay3SpawnCapacity()
        );

    }

    const scaledCount = Math.max(
        1,
        Math.round(
            requestedCount *
            winterDay3PerformanceSpawnMultiplier
        )
    );

    return Math.min(
        scaledCount,
        winterDay3SpawnCapacity()
    );

}



// ============================================================
// 24. LIMIT COLLECTION CHECK FREQUENCY
// ============================================================

function winterDay3ShouldCheckCollection() {

    const now = winterDay3PerformanceNow();

    if (
        now -
        winterDay3PerformanceLastCollectionCheck <
        WINTER_DAY3_PERFORMANCE.collectionCheckInterval
    ) {

        return false;

    }

    winterDay3PerformanceLastCollectionCheck = now;

    return true;

}



// ============================================================
// 25. SAFE FRAME UPDATE
// ============================================================

function winterDay3PerformanceUpdate(dt) {

    if (!WINTER_DAY3_PERFORMANCE.enabled) {
        return;
    }

    const safeDelta = Math.max(
        0,
        Math.min(
            Number(dt) || 0,
            WINTER_DAY3_PERFORMANCE.maximumDeltaTime
        )
    );

    winterDay3MeasureFPS(safeDelta);

    const now = winterDay3PerformanceNow();

    if (
        now - winterDay3PerformanceLastCheck >=
        WINTER_DAY3_PERFORMANCE.statusCheckInterval
    ) {

        winterDay3PerformanceLastCheck = now;

        winterDay3UpdateAdaptivePerformance();

    }

    winterDay3PerformanceCleanup();

}



// ============================================================
// 27. EVENT START SAFETY
// ============================================================

function winterDay3PerformanceStartCheck() {

    if (!winterDay3PerformancePlayerReady()) {

        return false;

    }

    const state = winterDay3EventState();

    if (!state || !state.active) {

        return false;

    }

    if (!winterDay3WorldInitialized) {

        return false;

    }

    return true;

}



// ============================================================
// 28. RESTORE NORMAL GRAPHICS WHEN EVENT ENDS
// ============================================================

function winterDay3PerformanceReset() {

    winterDay3PerformanceFrameSamples.length = 0;

    winterDay3PerformanceAverageFPS = 60;

    winterDay3PerformanceLowFPSCount = 0;

    winterDay3PerformanceRecoveryCount = 0;

    winterDay3SetPerformanceMode("normal");

}



// ============================================================
// 30. PERFORMANCE STATISTICS
// ============================================================

function winterDay3PerformanceStatistics() {

    return {

        version: WINTER_DAY3_VERSION,

        enabled:
            WINTER_DAY3_PERFORMANCE.enabled,

        mode:
            winterDay3PerformanceMode,

        averageFPS:
            Math.round(
                winterDay3PerformanceAverageFPS
            ),

        activeSnowflakes:
            winterDay3Snowflakes.length,

        nearbySnowflakes:
            winterDay3CountNearbySnowflakes(),

        maximumSnowflakes:
            winterDay3PerformanceSpawnLimit(),

        spawnCapacity:
            winterDay3SpawnCapacity(),

        removedDrops:
            winterDay3PerformanceRemovedDrops,

        spawnMultiplier:
            winterDay3PerformanceSpawnMultiplier

    };

}



// ============================================================
// 31. MANUAL PERFORMANCE OPTIONS
// ============================================================

function winterDay3EnableLowGraphics() {

    winterDay3SetPerformanceMode("low");

    toast("❄️ Winter performance mode: LOW");

}



function winterDay3EnableBalancedGraphics() {

    winterDay3SetPerformanceMode("balanced");

    toast("❄️ Winter performance mode: BALANCED");

}



function winterDay3EnableNormalGraphics() {

    winterDay3SetPerformanceMode("normal");

    toast("❄️ Winter performance mode: NORMAL");

}



// ============================================================
// 32. PERFORMANCE VALIDATION
// ============================================================

function winterDay3ValidatePerformance() {

    const errors = [];

    if (
        WINTER_DAY3_PERFORMANCE.maximumWorldSnowflakes <= 0
    ) {

        errors.push(
            "Maximum world snowflakes must be positive."
        );

    }

    if (
        WINTER_DAY3_PERFORMANCE.cleanupInterval <= 0
    ) {

        errors.push(
            "Cleanup interval must be positive."
        );

    }

    if (
        !Array.isArray(winterDay3Snowflakes)
    ) {

        errors.push(
            "Snowflake collection is not an array."
        );

    }

    return {

        valid: errors.length === 0,

        errors: errors,

        statistics:
            winterDay3PerformanceStatistics()

    };

}



// ============================================================
// 33. PERFORMANCE DEBUG REPORT
// ============================================================

function winterDay3PerformanceReport() {

    const report =
        winterDay3PerformanceStatistics();

    console.table(report);

    return report;

}



// ============================================================
// 3. CHECK REQUIRED GAME OBJECTS
// ============================================================

function winterDay3FinalGameReady() {

    return (
        typeof THREE !== "undefined" &&
        typeof ISLANDS !== "undefined" &&
        Array.isArray(ISLANDS) &&
        typeof scene !== "undefined" &&
        scene !== null &&
        typeof playerRig !== "undefined" &&
        playerRig !== null &&
        playerRig.root !== null
    );

}



// ============================================================
// 4. CHECK PLAYER ACCOUNT
// ============================================================

function winterDay3FinalPlayerReady() {

    if (typeof player === "undefined") {
        return false;
    }

    if (!player) {
        return false;
    }

    return true;

}



// ============================================================
// 5. MAKE SURE WINTER DATA EXISTS
// ============================================================

function winterDay3FinalEnsureData() {

    if (!winterDay3FinalPlayerReady()) {
        return null;
    }

    if (typeof winterDay3EnsurePlayerData === "function") {

        winterDay3EnsurePlayerData();

    }

    if (!player.winterDay3) {

        player.winterDay3 = {};

    }

    const data = player.winterDay3;

    const numericFields = [

        "totalCollected",

        "eventsJoined",

        "gachaSpins",

        "collectedThisHour",

        "bestEvent",

        "totalEventSnowflakes",

        "claimedMilestones",

        "challengeXP",

        "challengeMoney"

    ];

    for (const field of numericFields) {

        const value = Number(data[field]);

        if (!Number.isFinite(value) || value < 0) {

            data[field] = 0;

        }

    }

    const arrayFields = [

        "rewards",

        "claimedChallenges",

        "completedChallenges",

        "challengeHistory",

        "participatedHours"

    ];

    for (const field of arrayFields) {

        if (!Array.isArray(data[field])) {

            data[field] = [];

        }

    }

    return data;

}



// ============================================================
// 6. SAFE SAVE FUNCTION
// ============================================================

function winterDay3FinalSave() {

    if (!winterDay3FinalPlayerReady()) {
        return false;
    }

    try {

        if (typeof savePlayer === "function") {

            savePlayer();

            winterDay3FinalLastSave = Date.now();

            return true;

        }

    } catch (error) {

        console.error(
            "Winter Day 3 save error:",
            error
        );

        winterDay3FinalLastError = String(error);

    }

    return false;

}



// ============================================================
// 7. EVENT STATE NORMALIZATION
// ============================================================

function winterDay3FinalEventState() {

    const now = new Date();

    const hourStart = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate(),
        now.getHours(),
        0,
        0,
        0
    );

    const elapsed = Date.now() - hourStart.getTime();

    const duration =
        WINTER_DAY3_FINAL_CONFIG.eventDurationMinutes *
        60 *
        1000;

    const active = elapsed < duration;

    const hourKey = [

        now.getFullYear(),

        String(now.getMonth() + 1).padStart(2, "0"),

        String(now.getDate()).padStart(2, "0"),

        String(now.getHours()).padStart(2, "0")

    ].join("-");

    const remaining = active
        ? duration - elapsed
        : 60 * 60 * 1000 - elapsed;

    return {

        active: active,

        hourKey: hourKey,

        elapsed: elapsed,

        remaining: Math.max(0, remaining),

        nextEventIn: active
            ? 0
            : Math.max(0, 60 * 60 * 1000 - elapsed)

    };

}



// ============================================================
// 8. FORMAT COUNTDOWN
// ============================================================

function winterDay3FinalFormatCountdown(ms) {

    const totalSeconds = Math.max(
        0,
        Math.ceil(ms / 1000)
    );

    const hours = Math.floor(
        totalSeconds / 3600
    );

    const minutes = Math.floor(
        (totalSeconds % 3600) / 60
    );

    const seconds = totalSeconds % 60;

    if (hours > 0) {

        return (
            hours + "h " +
            minutes + "m " +
            seconds + "s"
        );

    }

    return (
        String(minutes).padStart(2, "0") +
        ":" +
        String(seconds).padStart(2, "0")
    );

}



// ============================================================
// 9. EVENT TIME INFORMATION
// ============================================================

function winterDay3FinalEventTime() {

    const state = winterDay3FinalEventState();

    if (state.active) {

        return {

            active: true,

            message: "❄️ Snowflake Rain ACTIVE!",

            countdown:
                winterDay3FinalFormatCountdown(
                    state.remaining
                )

        };

    }

    return {

        active: false,

        message: "⏳ Next Snowflake Rain",

        countdown:
            winterDay3FinalFormatCountdown(
                state.nextEventIn
            )

    };

}



// ============================================================
// 10. CHECK EXISTING WINTER FUNCTIONS
// ============================================================

function winterDay3FinalCheckFunctions() {

    const required = [

        "winterDay3EventState",

        "winterDay3SpawnSnowflake",

        "winterDay3SpawnWave",

        "winterDay3CollectSnowflake",

        "winterDay3Update",

        "winterDay3InitializeManager",

        "winterDay3SpinGacha",

        "renderWinterDay3Menu",

        "renderWinterDay3GachaMenu",

        "winterDay3CreateDecorations",

        "winterDay3EnsureChallengeData",

        "winterDay3ClaimChallenge",

        "renderWinterDay3ChallengesMenu"

    ];

    const missing = [];

    for (const name of required) {

        if (typeof window[name] !== "function") {

            missing.push(name);

        }

    }

    return {

        valid: missing.length === 0,

        missing: missing,

        checked: required.length

    };

}



// ============================================================
// 11. FIND THE EXISTING MENU CONTAINER
// ============================================================

function winterDay3FinalMenuContainer() {

    const possibleIds = [

        "bloxV26MenuContent",

        "bloxMenuContent",

        "menuContent",

        "menu-body",

        "menuBody"

    ];

    for (const id of possibleIds) {

        const element = document.getElementById(id);

        if (element) {
            return element;
        }

    }

    return null;

}



// ============================================================
// 12. SAFE MENU HTML
// ============================================================

function winterDay3FinalSetMenu(html, title) {

    if (
        typeof menuContent === "function"
    ) {

        try {

            menuContent(html, title);

            return true;

        } catch (error) {

            console.warn(
                "Winter menu helper unavailable:",
                error
            );

        }

    }

    const container =
        winterDay3FinalMenuContainer();

    if (!container) {
        return false;
    }

    container.innerHTML = html;

    const titleElement =
        document.getElementById(
            "bloxV26MenuTitle"
        );

    if (titleElement) {

        titleElement.textContent = title;

    }

    return true;

}



// ============================================================
// 13. FIX WINTER CHALLENGE MENU RENDERING
// ============================================================

function winterDay3FinalRenderChallenges() {

    if (!winterDay3FinalPlayerReady()) {
        return;
    }

    const counts = winterDay3ChallengeCounts();

    const cards = WINTER_DAY3_CHALLENGES
        .map(winterDay3ChallengeCard)
        .join("");

    const html = `

        <div style="
            padding:16px;
            color:white;
        ">

            <h2 style="
                color:#7dd3fc;
                text-align:center;
                margin-top:0;
            ">
                ❄️ WINTER CHALLENGES
            </h2>

            <p style="
                text-align:center;
                color:#cbd5e1;
            ">
                Collect snowflakes and complete
                challenges to earn rewards!
            </p>

            <div style="
                background:#12314b;
                padding:15px;
                border-radius:15px;
                margin-bottom:20px;
                border:1px solid #25648e;
            ">

                <h3>🏆 Your Progress</h3>

                <p>
                    ✅ Completed:
                    ${counts.completed}
                    /
                    ${counts.total}
                </p>

                <p>
                    🎁 Available Rewards:
                    ${counts.available}
                </p>

                <p>
                    ⭐ Claimed:
                    ${counts.claimed}
                </p>

            </div>

            ${cards}

            <button
                data-action="menu:winterDay3"
                style="
                    padding:14px;
                    width:100%;
                    background:#0284c7;
                    color:white;
                    border:0;
                    border-radius:12px;
                    cursor:pointer;
                    font-weight:bold;
                "
            >
                ❄️ BACK TO WINTER DAY 3
            </button>

        </div>

    `;

    winterDay3FinalSetMenu(
        html,
        "❄️ Winter Challenges"
    );

}



// ============================================================
// 15. REPAIR WINTER MENU BUTTON
// ============================================================

function winterDay3FinalAddChallengeButton() {

    const container =
        winterDay3FinalMenuContainer();

    if (!container) {
        return false;
    }

    if (
        container.querySelector(
            '[data-action="menu:winterDay3Challenges"]'
        )
    ) {

        return true;

    }

    const button = document.createElement("button");

    button.textContent =
        "🏆 WINTER DAY 3 CHALLENGES";

    button.dataset.action =
        "menu:winterDay3Challenges";

    button.style.cssText = `
        display:block;
        width:100%;
        padding:14px;
        margin-top:14px;
        background:linear-gradient(
            90deg,
            #0284c7,
            #2563eb
        );
        border:0;
        border-radius:12px;
        color:white;
        font-weight:bold;
        cursor:pointer;
    `;

    container.appendChild(button);

    return true;

}



// ============================================================
// 17. FIX EVENT PARTICIPATION HOUR KEY
// ============================================================

function winterDay3FinalTrackEventHour() {

    if (!winterDay3FinalPlayerReady()) {
        return false;
    }

    const state = winterDay3FinalEventState();

    if (!state.active) {
        return false;
    }

    const data = winterDay3FinalEnsureData();

    if (!data) {
        return false;
    }

    const key = state.hourKey;

    if (data.participatedHours.includes(key)) {
        return false;
    }

    data.participatedHours.push(key);

    data.eventsJoined = Math.max(
        Number(data.eventsJoined) || 0,
        data.participatedHours.length
    );

    data.lastEventHour = key;

    winterDay3FinalSave();

    return true;

}



// ============================================================
// 19. SAFE WINTER GACHA STATUS
// ============================================================

function winterDay3FinalGachaStatus() {

    if (!winterDay3FinalPlayerReady()) {

        return {
            available: false,
            reason: "Sign in first."
        };

    }

    const state = winterDay3FinalEventState();

    if (!state.active) {

        return {
            available: false,
            reason: "Wait for the next hourly event."
        };

    }

    const snowflakes = Number(
        player.snowflakes
    ) || 0;

    if (
        snowflakes <
        WINTER_DAY3_FINAL_CONFIG.gachaCost
    ) {

        return {

            available: false,

            reason:
                "You need " +
                WINTER_DAY3_FINAL_CONFIG.gachaCost +
                " snowflakes."

        };

    }

    return {

        available: true,

        reason: "Ready to spin!"

    };

}



// ============================================================
// 20. WINTER DAY 3 STATUS CARD
// ============================================================

function winterDay3FinalStatusCard() {

    const state = winterDay3FinalEventState();

    const title = state.active
        ? "❄️ SNOWFLAKE RAIN ACTIVE"
        : "⏳ NEXT SNOWFLAKE RAIN";

    const countdown = winterDay3FinalFormatCountdown(
        state.active
            ? state.remaining
            : state.nextEventIn
    );

    const color = state.active
        ? "#22c55e"
        : "#38bdf8";

    return `

        <div style="
            border:2px solid ${color};
            background:#0b243a;
            border-radius:16px;
            padding:17px;
            text-align:center;
            margin:12px 0;
            color:white;
        ">

            <h3 style="
                margin:0 0 12px;
                color:${color};
            ">
                ${title}
            </h3>

            <div style="
                font-size:30px;
                font-weight:900;
                letter-spacing:2px;
            ">
                ${countdown}
            </div>

            <p style="
                margin-bottom:0;
                color:#cbd5e1;
            ">

                Every hour, snowflakes appear
                for 5 minutes!

            </p>

        </div>

    `;

}



// ============================================================
// 22. PREVENT DUPLICATE INITIALIZATION
// ============================================================

function winterDay3FinalAlreadyInitialized() {

    return winterDay3FinalInitialized === true;

}



// ============================================================
// 23. SAFE DECORATION INITIALIZATION
// ============================================================

function winterDay3FinalInitializeDecorations() {

    if (!winterDay3FinalGameReady()) {
        return false;
    }

    try {

        if (
            typeof winterDay3CreateDecorations ===
            "function"
        ) {

            winterDay3CreateDecorations();

        }

        if (
            typeof winterDay3InitializeGraphics ===
            "function"
        ) {

            winterDay3InitializeGraphics();

        }

        return true;

    } catch (error) {

        console.error(
            "Winter decoration error:",
            error
        );

        return false;

    }

}



// ============================================================
// 24. SAFE MANAGER INITIALIZATION
// ============================================================

function winterDay3FinalInitializeManager() {

    if (
        typeof winterDay3InitializeManager !==
        "function"
    ) {

        return false;

    }

    try {

        winterDay3InitializeManager();

        return true;

    } catch (error) {

        winterDay3FinalLastError = String(error);

        console.error(
            "Winter Day 3 manager failed:",
            error
        );

        return false;

    }

}



// ============================================================
// 25. START WINTER DAY 3
// ============================================================

function winterDay3FinalInitialize() {

    if (winterDay3FinalAlreadyInitialized()) {

        return true;

    }

    if (!winterDay3FinalGameReady()) {

        return false;

    }

    if (!winterDay3FinalPlayerReady()) {

        return false;

    }

    winterDay3FinalEnsureData();

    const managerReady =
        winterDay3FinalInitializeManager();

    if (!managerReady) {

        return false;

    }

    winterDay3FinalInitializeDecorations();

    if (
        typeof winterDay3CreateHUD === "function"
    ) {

        winterDay3CreateHUD();

    }

    if (
        typeof winterDay3CreateToolbarButton ===
        "function"
    ) {

        winterDay3CreateToolbarButton();

    }

    winterDay3FinalTrackEventHour();

    winterDay3FinalInitialized = true;

    winterDay3FinalChecksPassed = true;

    if (!winterDay3FinalReadyMessageShown) {

        console.log(
            "❄️ Blox Cars Version 2.8 Winter Day 3 initialized!"
        );

        winterDay3FinalReadyMessageShown = true;

    }

    return true;

}



// ============================================================
// 26. AUTOMATIC STARTUP RETRY
// ============================================================

function winterDay3FinalTryStartup() {

    if (winterDay3FinalInitialized) {
        return true;
    }

    if (
        winterDay3FinalStartupAttempts >=
        WINTER_DAY3_FINAL_CONFIG.maximumStartupAttempts
    ) {

        return false;

    }

    winterDay3FinalStartupAttempts++;

    return winterDay3FinalInitialize();

}



// ============================================================
// 28. RESET WHEN LOGGING OUT
// ============================================================

function winterDay3FinalResetSession() {

    winterDay3FinalInitialized = false;

    winterDay3FinalStartupAttempts = 0;

    winterDay3FinalLastHour = "";

    winterDay3FinalLastCollection = 0;

    winterDay3FinalReadyMessageShown = false;

    if (
        typeof winterDay3HUD !== "undefined" &&
        winterDay3HUD
    ) {

        winterDay3HUD.style.display = "none";

    }

}



// ============================================================
// 30. FINAL COLLECTION CHECK
// ============================================================

function winterDay3FinalCheckNearbyDrops() {

    if (!WINTER_DAY3_FINAL_CONFIG.enableCollectionChecks) {
        return 0;
    }

    if (!winterDay3FinalPlayerReady()) {
        return 0;
    }

    if (!winterDay3FinalGameReady()) {
        return 0;
    }

    const now = performance.now();

    if (
        now - winterDay3FinalLastCollection < 150
    ) {

        return 0;

    }

    winterDay3FinalLastCollection = now;

    if (!Array.isArray(winterDay3Snowflakes)) {
        return 0;
    }

    let collected = 0;

    for (const drop of [...winterDay3Snowflakes]) {

        if (!drop) {
            continue;
        }

        if (drop.collected || drop.removed) {
            continue;
        }

        const position =
            winterDay3DropPosition(drop);

        if (!position) {
            continue;
        }

        const playerPosition =
            playerRig.root.position;

        const distance = Math.hypot(
            position.x - playerPosition.x,
            position.z - playerPosition.z
        );

        const verticalDistance = Math.abs(
            position.y - playerPosition.y
        );

        if (
            distance <=
            WINTER_DAY3_COLLECT_DISTANCE &&
            verticalDistance <= 12
        ) {

            winterDay3CollectSnowflake(drop);

            collected++;

        }

    }

    return collected;

}



// ============================================================
// 32. SAFE GACHA BUTTON
// ============================================================

function winterDay3FinalOpenGacha() {

    if (!winterDay3FinalPlayerReady()) {

        toast("Sign in first!");

        return;

    }

    if (typeof openMenu === "function") {

        openMenu("winterDay3Gacha");

        return;

    }

    if (typeof renderWinterDay3GachaMenu === "function") {

        renderWinterDay3GachaMenu();

    }

}



// ============================================================
// 33. EVENT INFORMATION
// ============================================================

function winterDay3FinalInformation() {

    const state = winterDay3FinalEventState();

    const playerData =
        winterDay3FinalEnsureData();

    return {

        game: "Blox Cars",

        version: "2.8",

        event: "Winter Day 3",

        active: state.active,

        countdown:
            winterDay3FinalFormatCountdown(
                state.remaining
            ),

        islandCount:
            Array.isArray(ISLANDS)
                ? ISLANDS.length
                : 0,

        collectibleCount:
            Array.isArray(winterDay3Snowflakes)
                ? winterDay3Snowflakes.length
                : 0,

        collected:
            playerData
                ? playerData.totalCollected
                : 0,

        gachaSpins:
            playerData
                ? playerData.gachaSpins
                : 0,

        challenges:
            typeof winterDay3ChallengeCounts ===
            "function"
                ? winterDay3ChallengeCounts()
                : null

    };

}



// ============================================================
// 34. CHECK GAME PERFORMANCE
// ============================================================

function winterDay3FinalPerformanceReport() {

    if (
        typeof winterDay3PerformanceStatistics !==
        "function"
    ) {

        return {
            error: "Performance system unavailable."
        };

    }

    return winterDay3PerformanceStatistics();

}



// ============================================================
// 35. CHECK CHALLENGE SYSTEM
// ============================================================

function winterDay3FinalChallengeReport() {

    if (
        typeof winterDay3ValidateChallenges !==
        "function"
    ) {

        return {
            valid: false,
            error: "Challenge system unavailable."
        };

    }

    return winterDay3ValidateChallenges();

}



// ============================================================
// 36. CHECK GACHA SYSTEM
// ============================================================

function winterDay3FinalGachaReport() {

    return {

        available:
            typeof winterDay3SpinGacha === "function",

        menuAvailable:
            typeof renderWinterDay3GachaMenu ===
            "function",

        cost:
            WINTER_DAY3_GACHA_COST,

        rewardTypes:
            Array.isArray(WINTER_DAY3_GACHA_REWARDS)
                ? WINTER_DAY3_GACHA_REWARDS.length
                : 0

    };

}



// ============================================================
// 37. CHECK WINTER FUSE REMAINS
// ============================================================

function winterDay3FinalFuseReport() {

    return {

        checked: true,

        winterFusePresent:
            typeof renderWinterFusionMenu ===
                "function" ||
            typeof renderWinterFuseMenu ===
                "function",

        note:
            "Winter Fuse is preserved by this additive update."

    };

}



// ============================================================
// 38. CHECK PLAYER PROGRESSION
// ============================================================

function winterDay3FinalProgressionReport() {

    if (!winterDay3FinalPlayerReady()) {

        return {
            error: "No signed-in player."
        };

    }

    return {

        level:
            Number(player.level) || 1,

        money:
            Number(player.money) || 0,

        snowflakes:
            Number(player.snowflakes) || 0,

        rebirths:
            Number(player.rebirths) || 0,

        inventoryPresent:
            Boolean(player.inventory),

        statsPresent:
            Boolean(player.stats)

    };

}



// ============================================================
// 39. COMPLETE VALIDATION REPORT
// ============================================================

function winterDay3FinalValidateEverything() {

    const functions =
        winterDay3FinalCheckFunctions();

    const performance =
        winterDay3FinalPerformanceReport();

    const challenges =
        winterDay3FinalChallengeReport();

    const gacha =
        winterDay3FinalGachaReport();

    const fuse =
        winterDay3FinalFuseReport();

    const progression =
        winterDay3FinalProgressionReport();

    const report = {

        version: "2.8",

        gameReady:
            winterDay3FinalGameReady(),

        playerReady:
            winterDay3FinalPlayerReady(),

        initialized:
            winterDay3FinalInitialized,

        functions: functions,

        performance: performance,

        challenges: challenges,

        gacha: gacha,

        fuse: fuse,

        progression: progression

    };

    console.log(
        "❄️ WINTER DAY 3 VALIDATION",
        report
    );

    return report;

}



// ============================================================
// 41. FINAL GAME VERSION LABEL
// ============================================================

function winterDay3FinalVersionLabel() {

    const possibleElements = [

        "gameVersion",

        "versionLabel",

        "bloxVersion",

        "version"

    ];

    for (const id of possibleElements) {

        const element =
            document.getElementById(id);

        if (!element) {
            continue;
        }

        element.textContent =
            "Blox Cars Version 2.8";

    }

    document.title =
        "Blox Cars 2.8 | Blox Studios";

}
