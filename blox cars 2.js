"use strict";
// Blox Cars — original script 1, function declarations.
// Load in the order specified in index.html.


function updateHotbar() {

    if (!player) return;

    const container = $("hotbar");

    if (!container) return;

    hotbarSlots = buildHotbarSlots();

    container.innerHTML = "";

    hotbarSlots.forEach(
        (slot,index) => {

            const button = document.createElement(
                "button"
            );

            button.type = "button";

            const equipped =
                slot.kind === "car"
                    ? player.car === slot.id
                    : player.weapon === slot.id;

            button.textContent =
                (index + 1) +
                " · " +
                slot.name;

            Object.assign(
                button.style,
                {
                    padding:"9px 12px",
                    margin:"3px",
                    borderRadius:"10px",
                    border:equipped
                        ? "2px solid #5cf0b0"
                        : "1px solid #3b6685",
                    color:"white",
                    background:equipped
                        ? "#157a69"
                        : "#18354f",
                    cursor:"pointer",
                    fontSize:"13px"
                }
            );

            button.addEventListener(
                "click",
                () => {

                    equipHotbarSlot(index);

                }
            );

            container.appendChild(
                button
            );

        }
    );

}


// ============================================================
// 26. EQUIP HOTBAR SLOT
// ============================================================

function equipHotbarSlot(index) {

    const slot = hotbarSlots[index];

    if (!slot) return false;

    let success = false;

    if (slot.kind === "car") {

        success = equipCar(
            slot.id
        );

    } else {

        success = equipWeapon(
            slot.id
        );

    }

    if (success) {

        updateHotbar();

        updateHUD();

    }

    return success;

}


// ============================================================
// 27. QUEST HUD
// ============================================================

function updateQuestDisplay() {

    const container = $("questBox");

    if (!container) return;

    if (!player?.quest) {

        container.innerHTML = `

            <div>
                📜 No active quest
            </div>

            <small>
                Find a Quest Master and press E.
            </small>

        `;

        return;

    }

    const quest = findQuest(
        activeQuestId()
    );

    if (!quest) {

        container.textContent =
            "📜 No active quest";

        return;

    }

    const kills = safeInteger(
        player.quest.kills
    );

    container.innerHTML = `

        <div style="font-weight:bold">
            📜 ${escapeHTML(quest.name)}
        </div>

        <div>
            🎯 ${kills}
            /${quest.requiredKills}
        </div>

        <div>
            ✨ ${formatNumber(quest.xp)} XP
        </div>

        <div>
            💰 $${formatNumber(quest.money)}
        </div>

    `;

}


function ensureMiniMapCanvas() {

    const container = $("miniMap");

    if (!container) return null;

    if (
        miniMapCanvas &&
        miniMapCanvas.isConnected
    ) {

        return miniMapCanvas;

    }

    miniMapCanvas = document.createElement(
        "canvas"
    );

    miniMapCanvas.width = 220;

    miniMapCanvas.height = 160;

    miniMapCanvas.style.width = "220px";

    miniMapCanvas.style.height = "160px";

    miniMapCanvas.style.maxWidth = "100%";

    miniMapCanvas.style.borderRadius = "12px";

    miniMapCanvas.style.background = "#102941";

    container.innerHTML = "";

    container.appendChild(
        miniMapCanvas
    );

    miniMapContext = miniMapCanvas.getContext(
        "2d"
    );

    return miniMapCanvas;

}


// ============================================================
// 29. DRAW MINIMAP
// ============================================================

function updateMiniMap() {

    if (!player || !playing) return;

    const canvas = ensureMiniMapCanvas();

    if (!canvas || !miniMapContext) {

        return;

    }

    const ctx = miniMapContext;

    const width = canvas.width;

    const height = canvas.height;

    ctx.clearRect(
        0,
        0,
        width,
        height
    );

    ctx.fillStyle = "#073658";

    ctx.fillRect(
        0,
        0,
        width,
        height
    );

    const minX = WORLD_MIN_X;

    const maxX = WORLD_MAX_X;

    const minZ = WORLD_MIN_Z;

    const maxZ = WORLD_MAX_Z;

    function mapX(x) {

        return (
            (x - minX) /
            (maxX - minX)
        ) * (width - 12) + 6;

    }

    function mapY(z) {

        return (
            (z - minZ) /
            (maxZ - minZ)
        ) * (height - 12) + 6;

    }

    // Islands.

    for (const island of ISLANDS) {

        const x = mapX(island.x);

        const y = mapY(island.z);

        const islandWidth =
            ISLAND_SIZE /
            (maxX - minX) *
            (width - 12);

        const islandHeight =
            ISLAND_SIZE /
            (maxZ - minZ) *
            (height - 12);

        ctx.fillStyle =
            "#" +
            island.color
                .toString(16)
                .padStart(6,"0");

        ctx.fillRect(
            x - islandWidth / 2,
            y - islandHeight / 2,
            Math.max(5,islandWidth),
            Math.max(5,islandHeight)
        );

    }

    // Player location.

    const px = mapX(player.x);

    const py = mapY(player.z);

    ctx.fillStyle = "#ffffff";

    ctx.beginPath();

    ctx.arc(
        px,
        py,
        4.5,
        0,
        Math.PI * 2
    );

    ctx.fill();

    ctx.strokeStyle = "#ffdc50";

    ctx.lineWidth = 2;

    ctx.stroke();

    // Header.

    ctx.fillStyle = "#ffffff";

    ctx.font = "bold 12px Arial";

    ctx.fillText(
        "🗺️ " + (currentIsland()?.name || "Ocean"),
        8,
        14
    );

}


// ============================================================
// 30. UPDATE MENU ON FIRST OPEN
// ============================================================

function openMainMenu() {

    openMenu("main");

}


// ============================================================
// 2. CANDY EVENT TIME
// ============================================================

function getCandyEventState() {

    const now = new Date();

    const currentHour =
        now.getFullYear() + "-" +
        String(now.getMonth() + 1).padStart(2,"0") + "-" +
        String(now.getDate()).padStart(2,"0") + "-" +
        String(now.getHours()).padStart(2,"0");

    const minutes = now.getMinutes();

    const seconds = now.getSeconds();

    const elapsed =
        minutes * 60000 +
        seconds * 1000 +
        now.getMilliseconds();

    const active =
        elapsed < CANDY_EVENT_DURATION_MS;

    const remaining = active
        ? CANDY_EVENT_DURATION_MS - elapsed
        : CANDY_EVENT_INTERVAL_MS - elapsed;

    return {

        active,

        currentHour,

        elapsed,

        remaining,

        nextEventAt:
            Date.now() + remaining

    };

}


// ============================================================
// 3. CANDY EVENT STATUS
// ============================================================

function candyEventIsActive() {

    return getCandyEventState().active;

}


function candyEventTimeRemaining() {

    return getCandyEventState().remaining;

}


// ============================================================
// 4. CREATE CANDY COIN MODEL
// ============================================================

function createCandyCoinModel() {

    const group = new THREE.Group();

    const color =
        CANDY_EVENT_COLORS[
            Math.floor(
                Math.random() *
                CANDY_EVENT_COLORS.length
            )
        ];

    const coin = new THREE.Mesh(

        new THREE.CylinderGeometry(
            2.5,
            2.5,
            0.65,
            16
        ),

        new THREE.MeshStandardMaterial({

            color,

            metalness:0.4,

            roughness:0.2,

            emissive:color,

            emissiveIntensity:0.25

        })

    );

    coin.rotation.z = Math.PI / 2;

    group.add(coin);

    const stripe = makeBox(
        0.85,
        4.6,
        0.8,
        0xffffff,
        0,
        0,
        0,
        group
    );

    stripe.rotation.z = Math.PI / 2;

    const glow = new THREE.PointLight(
        color,
        0.7,
        20
    );

    glow.position.y = 1;

    group.add(glow);

    return group;

}


// ============================================================
// 5. SELECT RANDOM CANDY ISLAND
// ============================================================

function randomCandyIsland() {

    const available = ISLANDS.filter(
        island => !island.peaceful
    );

    if (available.length === 0) {

        return null;

    }

    const index = Math.floor(
        Math.random() * available.length
    );

    return available[index];

}


// ============================================================
// 6. SPAWN CANDY COIN
// ============================================================

function spawnCandyCoin() {

    if (!scene || !worldReady) {

        return null;

    }

    if (
        candyDrops.length >=
        CANDY_COIN_MAX_WORLD
    ) {

        return null;

    }

    const island = randomCandyIsland();

    if (!island) return null;

    const margin = 50;

    const spread =
        ISLAND_HALF - margin;

    const x =
        island.x +
        (Math.random() * 2 - 1) * spread;

    const z =
        island.z +
        (Math.random() * 2 - 1) * spread;

    const model = createCandyCoinModel();

    model.position.set(

        x,

        CANDY_COIN_SPAWN_HEIGHT,

        z

    );

    scene.add(model);

    const reward = randomBetween(

        CANDY_COIN_MIN_REWARD,

        CANDY_COIN_MAX_REWARD

    );

    const drop = {

        id:
            "candy_" +
            Date.now() +
            "_" +
            Math.random(),

        model,

        island:island.id,

        reward,

        collected:false,

        spawnedAt:Date.now(),

        rotationSpeed:
            1 + Math.random() * 2,

        bounceOffset:
            Math.random() * Math.PI * 2

    };

    candyDrops.push(drop);

    return drop;

}


// ============================================================
// 7. REMOVE CANDY COIN
// ============================================================

function removeCandyCoin(drop) {

    if (!drop) return;

    const index = candyDrops.indexOf(
        drop
    );

    if (index >= 0) {

        candyDrops.splice(index, 1);

    }

    if (!drop.model) {

        return;

    }

    scene.remove(
        drop.model
    );

    drop.model.traverse(object => {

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


// ============================================================
// 8. COLLECT CANDY COIN
// ============================================================

function collectCandyCoin(drop) {

    if (!player || !drop) {

        return false;

    }

    if (drop.collected) {

        return false;

    }

    drop.collected = true;

    const amount = drop.reward;

    addCandyCoins(amount);

    createCombatBurst(

        drop.model.position,

        0xff73c1,

        12

    );

    removeCandyCoin(drop);

    toast(
        "🍬 +" +
        amount +
        " Candy Coins!"
    );

    return true;

}


// ============================================================
// 9. UPDATE CANDY COIN PHYSICS
// ============================================================

function updateCandyDrops(dt) {

    if (!scene || !playerRig) {

        return;

    }

    const now = Date.now();

    for (let i = candyDrops.length - 1; i >= 0; i--) {

        const drop = candyDrops[i];

        if (!drop || !drop.model) {

            candyDrops.splice(i, 1);

            continue;

        }

        if (drop.collected) {

            continue;

        }

        const model = drop.model;

        // Falling from the sky.

        if (
            model.position.y >
            CANDY_COIN_GROUND_HEIGHT
        ) {

            model.position.y = Math.max(

                CANDY_COIN_GROUND_HEIGHT,

                model.position.y -
                CANDY_COIN_FALL_SPEED * dt

            );

        } else {

            // Floating animation.

            model.position.y =
                CANDY_COIN_GROUND_HEIGHT +
                Math.sin(
                    now * 0.003 +
                    drop.bounceOffset
                ) * 0.6;

        }

        model.rotation.y +=
            dt * drop.rotationSpeed;

        model.rotation.z +=
            dt * 0.5;

        // Collection radius.

        const playerPosition =
            playerRig.root.position;

        const horizontalDistance = Math.hypot(

            playerPosition.x -
            model.position.x,

            playerPosition.z -
            model.position.z

        );

        const verticalDistance = Math.abs(

            playerPosition.y -
            model.position.y

        );

        if (
            horizontalDistance <=
            CANDY_COIN_COLLECT_DISTANCE &&
            verticalDistance <= 12
        ) {

            collectCandyCoin(drop);

            continue;

        }

        // Automatically remove old coins.

        if (
            now - drop.spawnedAt >
            CANDY_COIN_LIFETIME_MS
        ) {

            removeCandyCoin(drop);

        }

    }

}


// ============================================================
// 10. CANDY EVENT DECORATIONS
// ============================================================

function createCandyEventDecoration(
    island,
    index
) {

    const parent = islandGroups.get(
        island.id
    );

    if (!parent) return null;

    const angle =
        index / 8 * Math.PI * 2;

    const radius = 90;

    const x =
        Math.cos(angle) * radius;

    const z =
        Math.sin(angle) * radius;

    const group = new THREE.Group();

    group.position.set(
        x,
        0,
        z
    );

    parent.add(group);

    const color =
        CANDY_EVENT_COLORS[
            index % CANDY_EVENT_COLORS.length
        ];

    makeCylinder(
        1.8,
        1.8,
        13,
        0xffffff,
        0,
        8,
        0,
        group
    );

    makeSphere(
        5,
        color,
        0,
        17,
        0,
        group
    );

    makeBox(
        8,
        0.6,
        3,
        0xffffff,
        0,
        18,
        0,
        group
    );

    group.visible = false;

    candyEventDecorations.push(
        group
    );

    return group;

}


// ============================================================
// 11. CREATE ALL CANDY DECORATIONS
// ============================================================

function createCandyDecorations() {

    if (!scene) return;

    if (candyEventWorld === scene) {

        return;

    }

    candyEventWorld = scene;

    candyEventDecorations = [];

    for (const island of ISLANDS) {

        if (island.peaceful) {

            continue;

        }

        for (let i = 0; i < 8; i++) {

            createCandyEventDecoration(
                island,
                i
            );

        }

    }

}


// ============================================================
// 12. SHOW OR HIDE DECORATIONS
// ============================================================

function setCandyDecorationsVisible(visible) {

    for (const decoration of candyEventDecorations) {

        decoration.visible = Boolean(
            visible
        );

    }

}


// ============================================================
// 13. START CANDY EVENT
// ============================================================

function startCandyEvent() {

    if (candyEventActive) {

        return;

    }

    candyEventActive = true;

    candyWasActive = true;

    createCandyDecorations();

    setCandyDecorationsVisible(true);

    if (scene) {

        scene.fog.color.setHex(
            0xf0adcf
        );

        scene.background.setHex(
            0xf0adcf
        );

    }

    const state = getCandyEventState();

    if (
        candyEventAnnouncementHour !==
        state.currentHour
    ) {

        candyEventAnnouncementHour =
            state.currentHour;

        toast(
            "🍬 CANDY MUTATION STARTED! Collect Candy Coins!"
        );

    }

    // Spawn the first wave.

    for (let i = 0; i < 12; i++) {

        spawnCandyCoin();

    }

}


// ============================================================
// 14. END CANDY EVENT
// ============================================================

function endCandyEvent() {

    if (!candyEventActive) {

        return;

    }

    candyEventActive = false;

    candyWasActive = false;

    setCandyDecorationsVisible(false);

    // Remove remaining event coins.

    for (const drop of [...candyDrops]) {

        removeCandyCoin(drop);

    }

    if (scene) {

        scene.fog.color.setHex(
            0x9ad8f7
        );

        scene.background.setHex(
            0x9ad8f7
        );

    }

    toast(
        "🍬 Candy Mutation ended! The next event starts in an hour."
    );

}


// ============================================================
// 15. UPDATE CANDY EVENT
// ============================================================

function updateCandyEvent(dt) {

    if (!gameplayActive()) {

        return;

    }

    const state = getCandyEventState();

    if (!candyEventWorld) {

        createCandyDecorations();

    }

    if (state.active) {

        if (!candyEventActive) {

            startCandyEvent();

        }

        const now = performance.now();

        if (
            now - candyEventLastSpawn >=
            CANDY_COIN_SPAWN_INTERVAL_MS
        ) {

            candyEventLastSpawn = now;

            for (let i = 0; i < 3; i++) {

                spawnCandyCoin();

            }

        }

    } else if (candyEventActive) {

        endCandyEvent();

    }

    updateCandyDrops(dt);

    updateCandyEventBanner(state);

}


// ============================================================
// 16. CANDY EVENT BANNER
// ============================================================

function updateCandyEventBanner(state) {

    const banner = $("candyBanner");

    if (!banner) return;

    banner.classList.remove("hidden");

    banner.style.display = "block";

    if (state.active) {

        banner.textContent =
            "🍬 CANDY MUTATION ACTIVE! " +
            formatCountdown(state.remaining);

        banner.style.background =
            "linear-gradient(90deg,#f04d9b,#a14dff)";

    } else {

        banner.textContent =
            "🍬 Next Candy Mutation: " +
            formatCountdown(state.remaining);

        banner.style.background =
            "linear-gradient(90deg,#8d4eb5,#345d9c)";

    }

}


// ============================================================
// 17. CANDY WHEEL REWARD SELECTION
// ============================================================

function chooseCandyWheelReward() {

    if (!Array.isArray(CANDY_WHEEL_REWARDS)) {

        return null;

    }

    return pickWeightedReward(
        CANDY_WHEEL_REWARDS.map(
            reward => ({

                ...reward,

                chance:reward.weight

            })
        )
    );

}


// ============================================================
// 18. APPLY CANDY WHEEL REWARD
// ============================================================

function applyCandyWheelReward(reward) {

    if (!player || !reward) {

        return false;

    }

    switch (reward.type) {

        case "xp":

            gainXP(reward.amount);

            return true;

        case "money":

            gainMoney(reward.amount);

            return true;

        case "snowflakes":

            addSnowflakes(reward.amount);

            return true;

        case "speedBoost":

            player.boosts.speed = Math.max(
                Date.now(),
                safeNumber(player.boosts.speed)
            ) + reward.duration;

            return true;

        case "damageBoost":

            player.boosts.damage = Math.max(
                Date.now(),
                safeNumber(player.boosts.damage)
            ) + reward.duration;

            return true;

        default:

            return false;

    }

}


// ============================================================
// 19. SPIN CANDY WHEEL
// ============================================================

function rollCandyWheel() {

    if (!player) {

        return false;

    }

    if (
        player.candyCoins <
        CANDY_WHEEL_PRICE
    ) {

        toast(
            "🍬 You need " +
            CANDY_WHEEL_PRICE +
            " Candy Coins!"
        );

        return false;

    }

    const reward = chooseCandyWheelReward();

    if (!reward) {

        toast(
            "Candy Wheel is unavailable."
        );

        return false;

    }

    player.candyCoins -=
        CANDY_WHEEL_PRICE;

    if (!applyCandyWheelReward(reward)) {

        player.candyCoins +=
            CANDY_WHEEL_PRICE;

        return false;

    }

    player.candyWheelSpins =
        safeInteger(
            player.candyWheelSpins
        ) + 1;

    candyWheelLastReward = reward;

    saveGame();

    toast(
        "🎡 CANDY WHEEL: " +
        reward.name +
        "!"
    );

    if (
        typeof updateHUD === "function"
    ) {

        updateHUD();

    }

    if (
        typeof refreshMenu === "function"
    ) {

        refreshMenu();

    }

    return true;

}


// ============================================================
// 20. CANDY WHEEL REWARD CARDS
// ============================================================

function candyWheelRewardCards() {

    return CANDY_WHEEL_REWARDS.map(
        reward => {

            return menuCard(`

                <h3>
                    🎁 ${escapeHTML(reward.name)}
                </h3>

                <p>
                    Possible Candy Wheel Reward
                </p>

            `);

        }
    );

}


// ============================================================
// 21. CANDY MENU
// ============================================================

function renderCandyMenu() {

    if (!player) return;

    const state = getCandyEventState();

    const canSpin =
        player.candyCoins >=
        CANDY_WHEEL_PRICE;

    const status = state.active

        ? `
            <h2 style="color:#ff8cd0">
                🍬 EVENT ACTIVE!
            </h2>

            <p>
                Ends in:
                ${formatCountdown(state.remaining)}
            </p>
          `

        : `
            <h2 style="color:#9acaff">
                ⏰ NEXT EVENT
            </h2>

            <p>
                Starts in:
                ${formatCountdown(state.remaining)}
            </p>
          `;

    const lastReward = candyWheelLastReward

        ? `
            <p>
                🎁 Last Reward:
                ${escapeHTML(candyWheelLastReward.name)}
            </p>
          `

        : "";

    menuContent(

        menuHeading(
            "🍬 CANDY MUTATION",
            "Collect Candy Coins and spin the Candy Wheel!"
        ) +

        menuCard(`

            <div style="text-align:center">

                ${status}

                <h2>
                    🍬 Candy Coins:
                    ${formatNumber(player.candyCoins)}
                </h2>

                <p>
                    Candy Coins fall from the sky
                    for five minutes every hour.
                </p>

                <p>
                    Run close to the coins to collect them.
                </p>

            </div>

        `) +

        menuCard(`

            <div style="text-align:center">

                <h2>
                    🎡 CANDY WHEEL
                </h2>

                <h3>
                    Cost:
                    ${CANDY_WHEEL_PRICE}
                    Candy Coins
                </h3>

                ${
                    menuButton(
                        "🍬 SPIN THE WHEEL",
                        "rollCandyWheel",
                        "#ed4da4",
                        !canSpin
                    )
                }

                ${lastReward}

                <p>
                    Total Spins:
                    ${formatNumber(
                        player.candyWheelSpins
                    )}
                </p>

            </div>

        `) +

        menuHeading(
            "🎁 POSSIBLE REWARDS"
        ) +

        menuGrid(
            candyWheelRewardCards()
        ) +

        menuCard(`

            <h3>
                🩸 Legacy Bloodrot Coins
            </h3>

            <p>
                You still own
                ${formatNumber(player.bloodrotCoins)}
                Bloodrot Coins.
            </p>

            <p>
                The Bloodrot event has retired,
                but your collected coins remain saved.
            </p>

        `),

        "🍬 Candy Mutation"

    );

}


// ============================================================
// 22. CANDY EVENT CLEANUP
// ============================================================

function clearCandyEventWorld() {

    for (const drop of [...candyDrops]) {

        removeCandyCoin(drop);

    }

    for (const decoration of candyEventDecorations) {

        if (decoration.parent) {

            decoration.parent.remove(
                decoration
            );

        }

        decoration.traverse(object => {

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

    candyEventDecorations = [];

    candyEventWorld = null;

    candyEventActive = false;

}


// ============================================================
// 23. CANDY EVENT STATISTICS
// ============================================================

function getCandyStatistics() {

    if (!player) {

        return null;

    }

    ensureAchievements(player);

    return {

        currentCoins:
            safeInteger(player.candyCoins),

        totalCollected:
            safeInteger(
                player.achievements.totalCandy
            ),

        totalWheelSpins:
            safeInteger(player.candyWheelSpins),

        eventActive:
            candyEventIsActive(),

        eventTimeRemaining:
            candyEventTimeRemaining()

    };

}


// ============================================================
// 24. CHECK LEGACY BLOODROT DATA
// ============================================================

function preserveLegacyBloodrotData() {

    if (!player) {

        return;

    }

    player.bloodrotCoins =
        nonNegative(player.bloodrotCoins);

    ensureAchievements(player);

    player.achievements.totalBloodrot =
        Math.max(
            safeInteger(
                player.achievements.totalBloodrot
            ),
            safeInteger(player.bloodrotCoins)
        );

}


// ============================================================
// 2. EQUIPMENT COLORS
// ============================================================

function weaponVisualColor(weapon) {

    if (!weapon) {

        return 0xffffff;

    }

    if (weapon.color !== undefined) {

        return weapon.color;

    }

    const id = weapon.id.toLowerCase();

    if (
        id.includes("ice") ||
        id.includes("frost") ||
        id.includes("snow") ||
        id.includes("blizzard") ||
        id.includes("frozen")
    ) {

        return 0x8fe9ff;

    }

    if (
        id.includes("shadow")
    ) {

        return 0x8257df;

    }

    if (
        id.includes("thunder")
    ) {

        return 0x6bd5ff;

    }

    if (
        id.includes("inferno")
    ) {

        return 0xff6b25;

    }

    if (
        id.includes("cosmic") ||
        id.includes("galaxy") ||
        id.includes("celestial")
    ) {

        return 0xb88aff;

    }

    return 0xdfe7f2;

}


// ============================================================
// 3. WEAPON MODEL HELPERS
// ============================================================

function createBladeMesh(
    parent,
    length,
    width,
    color,
    curved = false
) {

    const blade = makeBox(

        width,

        length,

        0.38,

        color,

        0,

        length / 2,

        0,

        parent

    );

    if (curved) {

        blade.rotation.z = -0.12;

    }

    const edge = makeBox(

        Math.max(0.08, width * 0.13),

        length,

        0.42,

        0xffffff,

        -width * 0.4,

        length / 2,

        -0.02,

        parent

    );

    if (curved) {

        edge.rotation.z = -0.12;

    }

    return blade;

}


// ============================================================
// 4. KNIFE MODEL
// ============================================================

function createKnifeModel(color) {

    const group = new THREE.Group();

    // Handle.

    makeCylinder(
        0.18,
        0.22,
        1.5,
        0x242424,
        0,
        0,
        0,
        group
    );

    // Blade.

    createBladeMesh(
        group,
        2.8,
        0.48,
        color
    );

    group.rotation.z = -0.1;

    return group;

}


// ============================================================
// 5. KATANA MODEL
// ============================================================

function createKatanaModel(color) {

    const group = new THREE.Group();

    makeCylinder(
        0.22,
        0.22,
        2.5,
        0x222532,
        0,
        -1.1,
        0,
        group
    );

    // Guard.

    makeBox(
        1.6,
        0.22,
        0.65,
        0xe6c66b,
        0,
        0.1,
        0,
        group
    );

    // Long slightly curved blade.

    createBladeMesh(
        group,
        6.8,
        0.52,
        color,
        true
    );

    return group;

}


// ============================================================
// 6. SCYTHE MODEL
// ============================================================

function createScytheModel(color) {

    const group = new THREE.Group();

    makeCylinder(
        0.22,
        0.28,
        8,
        0x292b32,
        0,
        3.7,
        0,
        group
    );

    const blade = makeBox(
        5.2,
        0.6,
        0.4,
        color,
        2.4,
        7.8,
        0,
        group
    );

    blade.rotation.z = -0.28;

    const tip = makeCone(
        0.6,
        3.2,
        color,
        5.4,
        7.2,
        0,
        group,
        3
    );

    tip.rotation.z = -Math.PI / 2;

    return group;

}


// ============================================================
// 7. TRIDENT MODEL
// ============================================================

function createTridentModel(color) {

    const group = new THREE.Group();

    makeCylinder(
        0.24,
        0.28,
        8,
        0x365d76,
        0,
        3.8,
        0,
        group
    );

    for (const x of [-1.1, 0, 1.1]) {

        makeBox(
            0.3,
            x === 0 ? 3.5 : 2.5,
            0.3,
            color,
            x,
            x === 0 ? 9.2 : 8.7,
            0,
            group
        );

        makeCone(
            0.38,
            1.1,
            color,
            x,
            x === 0 ? 11.3 : 10.2,
            0,
            group,
            4
        );

    }

    makeBox(
        2.6,
        0.3,
        0.4,
        color,
        0,
        7.6,
        0,
        group
    );

    return group;

}


// ============================================================
// 8. GUN MODEL
// ============================================================

function createGunModel(weapon) {

    const group = new THREE.Group();

    const color = weaponVisualColor(
        weapon
    );

    const id = weapon.id.toLowerCase();

    const sniper =
        id.includes("sniper");

    const rifle =
        id.includes("rifle") ||
        id.includes("cannon") ||
        id.includes("blaster");

    const shotgun =
        id.includes("shotgun");

    const length =
        sniper ? 8.5 :
        rifle ? 6.5 :
        shotgun ? 5.4 :
        3.5;

    // Main body.

    makeBox(
        1.2,
        1.3,
        length * 0.48,
        0x30343f,
        0,
        0,
        -length * 0.15,
        group
    );

    // Barrel.

    const barrel = makeCylinder(
        sniper ? 0.16 : 0.22,
        sniper ? 0.16 : 0.22,
        length,
        color,
        0,
        0.15,
        -length * 0.45,
        group
    );

    barrel.rotation.x = Math.PI / 2;

    // Grip.

    const grip = makeBox(
        0.65,
        1.8,
        0.9,
        0x20252f,
        0,
        -1.2,
        0.5,
        group
    );

    grip.rotation.x = -0.22;

    // Scope for long-range guns.

    if (sniper || rifle) {

        const scope = makeCylinder(
            0.38,
            0.38,
            2.5,
            0x111b2d,
            0,
            1.15,
            -1,
            group
        );

        scope.rotation.x = Math.PI / 2;

        makeCylinder(
            0.42,
            0.42,
            0.15,
            0x57dfff,
            0,
            1.15,
            -2.3,
            group
        ).rotation.x = Math.PI / 2;

    }

    // Revolver cylinder.

    if (id.includes("revolver")) {

        const cylinder = makeCylinder(
            0.8,
            0.8,
            1,
            0x606775,
            0,
            0.15,
            -0.4,
            group,
            8
        );

        cylinder.rotation.x = Math.PI / 2;

    }

    return group;

}


// ============================================================
// 9. FIGHTING STYLE VISUAL
// ============================================================

function createFightingStyleVisual(weapon) {

    const group = new THREE.Group();

    const color = weaponVisualColor(
        weapon
    );

    const left = makeSphere(
        0.7,
        color,
        -0.7,
        0,
        0,
        group
    );

    const right = makeSphere(
        0.7,
        color,
        0.7,
        0,
        0,
        group
    );

    left.material = worldMaterial(
        color,
        {
            emissive:color,
            emissiveIntensity:0.45
        }
    );

    right.material = worldMaterial(
        color,
        {
            emissive:color,
            emissiveIntensity:0.45
        }
    );

    return group;

}


// ============================================================
// 10. WEAPON MODEL FACTORY
// ============================================================

function createWeaponModel(weapon) {

    if (!weapon) {

        return null;

    }

    const id = weapon.id.toLowerCase();

    const color = weaponVisualColor(
        weapon
    );

    if (weapon.type === "gun") {

        return createGunModel(weapon);

    }

    if (
        weapon.category === "fighting"
    ) {

        return createFightingStyleVisual(
            weapon
        );

    }

    if (
        id.includes("scythe") ||
        id.includes("reaper")
    ) {

        return createScytheModel(color);

    }

    if (
        id.includes("trident")
    ) {

        return createTridentModel(color);

    }

    if (
        id.includes("knife") ||
        id.includes("dagger")
    ) {

        return createKnifeModel(color);

    }

    return createKatanaModel(color);

}


// ============================================================
// 11. REMOVE OLD WEAPON MODEL
// ============================================================

function removeEquippedWeaponVisual() {

    if (!equippedWeaponVisual) {

        return;

    }

    if (equippedWeaponVisual.parent) {

        equippedWeaponVisual.parent.remove(
            equippedWeaponVisual
        );

    }

    equippedWeaponVisual.traverse(object => {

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

    equippedWeaponVisual = null;

    equippedWeaponVisualId = null;

}


// ============================================================
// 12. EQUIP WEAPON VISUAL
// ============================================================

function updateEquippedWeaponVisual() {

    if (!playerRig || !player) {

        return;

    }

    const currentWeaponId =
        player.weapon || "karate";

    if (
        equippedWeaponVisualId ===
        currentWeaponId
    ) {

        return;

    }

    removeEquippedWeaponVisual();

    const weapon = findWeapon(
        currentWeaponId
    );

    if (!weapon) return;

    const visual = createWeaponModel(
        weapon
    );

    if (!visual) return;

    // Attach to the right arm.
    // The model follows walking and attacking animations.

    const hand = playerRig.rightArmPivot;

    hand.add(visual);

    if (weapon.type === "gun") {

        visual.position.set(
            0,
            -3.2,
            -0.7
        );

        visual.rotation.set(
            -0.3,
            0,
            0
        );

        visual.scale.setScalar(0.8);

    } else if (
        weapon.category === "fighting"
    ) {

        visual.position.set(
            0,
            -3.1,
            0
        );

        visual.scale.setScalar(0.8);

    } else {

        visual.position.set(
            0,
            -3.3,
            -0.6
        );

        visual.rotation.set(
            -0.3,
            0,
            0
        );

        visual.scale.setScalar(0.8);

    }

    equippedWeaponVisual = visual;

    equippedWeaponVisualId =
        currentWeaponId;

}


// ============================================================
// 13. PLAYER EQUIPMENT VISUAL UPDATE
// ============================================================

function updateEquipmentVisuals() {

    if (!playerRig || !player) {

        return;

    }

    updateEquippedWeaponVisual();

    if (
        equippedWeaponVisual
    ) {

        equippedWeaponVisual.visible =
            !Boolean(activeCar());

    }

}


// ============================================================
// 14. SNOWFALL PARTICLES
// ============================================================

function createSnowfallParticles() {

    if (!scene) return;

    if (
        snowParticles &&
        snowParticleWorld === scene
    ) {

        return;

    }

    const geometry =
        new THREE.BufferGeometry();

    const positions =
        new Float32Array(
            MAX_SNOW_PARTICLES * 3
        );

    for (let i = 0; i < MAX_SNOW_PARTICLES; i++) {

        positions[i * 3] =
            (Math.random() - 0.5) *
            SNOW_AREA_RADIUS * 2;

        positions[i * 3 + 1] =
            Math.random() * 65 + 5;

        positions[i * 3 + 2] =
            (Math.random() - 0.5) *
            SNOW_AREA_RADIUS * 2;

    }

    geometry.setAttribute(

        "position",

        new THREE.BufferAttribute(
            positions,
            3
        )

    );

    const material = new THREE.PointsMaterial({

        color:0xffffff,

        size:0.7,

        transparent:true,

        opacity:0.85,

        depthWrite:false

    });

    snowParticles = new THREE.Points(
        geometry,
        material
    );

    snowParticles.frustumCulled = false;

    scene.add(snowParticles);

    snowParticlePositions = positions;

    snowParticleWorld = scene;

}


// ============================================================
// 15. UPDATE SNOWFALL
// ============================================================

function updateSnowfall(dt) {

    if (
        !snowParticles ||
        !playerRig
    ) {

        return;

    }

    const position =
        playerRig.root.position;

    // Follow the player.

    snowParticles.position.x =
        position.x;

    snowParticles.position.z =
        position.z;

    const current =
        currentIsland();

    // Strong snowfall on ice and Middle Island.
    // Light snowfall elsewhere.

    const snowy =
        current?.id === "ice" ||
        current?.id === "middle";

    snowParticles.material.opacity =
        snowy ? 0.95 : 0.3;

    for (let i = 0; i < MAX_SNOW_PARTICLES; i++) {

        const index = i * 3;

        snowParticlePositions[index + 1] -=
            SNOW_FALL_SPEED *
            (0.7 + i % 4 * 0.15) *
            dt;

        snowParticlePositions[index] +=
            Math.sin(
                performance.now() * 0.001 + i
            ) * dt * 0.5;

        if (
            snowParticlePositions[index + 1] <
            1
        ) {

            snowParticlePositions[index + 1] =
                50 + Math.random() * 20;

            snowParticlePositions[index] =
                (Math.random() - 0.5) *
                SNOW_AREA_RADIUS * 2;

            snowParticlePositions[index + 2] =
                (Math.random() - 0.5) *
                SNOW_AREA_RADIUS * 2;

        }

    }

    snowParticles.geometry.attributes.position
        .needsUpdate = true;

}


// ============================================================
// 16. ISLAND ATMOSPHERE
// ============================================================

function updateIslandAtmosphere() {

    if (!scene || !player) {

        return;

    }

    // Candy Mutation controls the atmosphere
    // while the event is active.

    if (candyEventActive) {

        return;

    }

    const island = currentIsland();

    if (!island) {

        return;

    }

    let skyColor = 0x9ad8f7;

    switch (island.environment) {

        case "snow":

        case "winterHub":

            skyColor = 0xb8eaff;

            break;

        case "volcano":

            skyColor = 0xffba91;

            break;

        case "sky":

            skyColor = 0xc8f5ff;

            break;

        case "galaxy":

            skyColor = 0x423475;

            break;

        case "ocean":

            skyColor = 0x82dff5;

            break;

        case "ancientDesert":

            skyColor = 0xf1d79a;

            break;

        case "cyber":

            skyColor = 0x6d80b5;

            break;

        case "celestial":

            skyColor = 0xd6c9ff;

            break;

    }

    const target = new THREE.Color(
        skyColor
    );

    scene.background.lerp(
        target,
        0.025
    );

    if (scene.fog) {

        scene.fog.color.lerp(
            target,
            0.025
        );

    }

}


// ============================================================
// 17. ATTACK FLASH EFFECT
// ============================================================

function createWeaponFlash() {

    if (!gameplayActive()) return;

    const weapon = findWeapon(
        player.weapon
    );

    if (!weapon) return;

    const position =
        playerRig.root.position.clone();

    const forward =
        new THREE.Vector3(

            -Math.sin(
                playerRig.root.rotation.y
            ),

            0,

            -Math.cos(
                playerRig.root.rotation.y
            )

        );

    position.addScaledVector(
        forward,
        6
    );

    position.y += 5;

    let color = weaponVisualColor(
        weapon
    );

    if (weapon.type === "gun") {

        color = 0xffdd77;

    }

    const flash = makeSphere(

        weapon.type === "gun"
            ? 2.2
            : 3.5,

        color,

        position.x,

        position.y,

        position.z

    );

    flash.material = new THREE.MeshBasicMaterial({

        color:color,

        transparent:true,

        opacity:0.85

    });

    effects.push({

        mesh:flash,

        velocity:new THREE.Vector3(
            0,
            0,
            0
        ),

        lifetime:EXTRA_ATTACK_EFFECT_DURATION,

        age:0

    });

}


// ============================================================
// 18. ENERGY REGENERATION
// ============================================================

function regeneratePlayerEnergy(dt) {

    if (!player) return;

    const maximum = maxEnergy();

    if (player.energy >= maximum) {

        return;

    }

    player.energy = Math.min(

        maximum,

        player.energy +
        ENERGY_REGEN_PER_SECOND * dt

    );

}


// ============================================================
// 19. QUEST MASTER PROXIMITY
// ============================================================

function playerNearQuestMaster() {

    return Boolean(
        nearestQuestMaster()
    );

}


function canAcceptQuestAtMaster(questId) {

    if (!player) return false;

    const quest = findQuest(
        questId
    );

    if (!quest) {

        return false;

    }

    if (
        player.level <
        quest.level
    ) {

        return false;

    }

    // A player who is physically near a Quest Master
    // can accept quests on that master's island.

    const master = nearestQuestMaster();

    if (!master) {

        return false;

    }

    return (
        master.island ===
        quest.island
    );

}


// ============================================================
// 20. QUEST SYSTEM COMPATIBILITY
// ============================================================

function repairQuestProgress() {

    if (!player?.quest) {

        return;

    }

    const id = activeQuestId();

    const quest = findQuest(
        id
    );

    if (!quest) {

        player.quest = null;

        return;

    }

    player.quest.id = quest.id;

    player.quest.mobId = quest.mobId;

    player.quest.kills = Math.min(

        quest.requiredKills,

        safeInteger(
            player.quest.kills
        )

    );

    player.quest.required =
        quest.requiredKills;

}


// ============================================================
// 21. SAVE INVENTORY COMPATIBILITY
// ============================================================

function repairInventory() {

    if (!player) return;

    player.ownedWeapons =
        Array.isArray(player.ownedWeapons)
            ? [...new Set(player.ownedWeapons)]
            : ["karate"];

    player.ownedCars =
        Array.isArray(player.ownedCars)
            ? [...new Set(player.ownedCars)]
            : [];

    if (
        !player.ownedWeapons.includes(
            "karate"
        )
    ) {

        player.ownedWeapons.unshift(
            "karate"
        );

    }

    if (
        !findWeapon(player.weapon)
    ) {

        player.weapon = "karate";

    }

    if (
        player.car &&
        !findCar(player.car)
    ) {

        player.car = null;

    }

}


// ============================================================
// 22. BOOST COMPATIBILITY
// ============================================================

function repairBoostData() {

    if (!player) return;

    if (!player.boosts) {

        player.boosts = {};

    }

    // Older game versions sometimes used speedUntil.
    // Support both formats.

    const fields = [

        "damage",

        "speed",

        "health",

        "xp",

        "money",

        "luck"

    ];

    for (const field of fields) {

        const legacyField =
            field + "Until";

        const oldValue =
            safeInteger(
                player.boosts[legacyField]
            );

        const currentValue =
            safeInteger(
                player.boosts[field]
            );

        player.boosts[field] = Math.max(
            oldValue,
            currentValue
        );

    }

}


// ============================================================
// 23. REPAIR PLAYER DATA ON LOGIN
// ============================================================

function repairPlayerVersion27() {

    if (!player) return;

    repairInventory();

    repairQuestProgress();

    repairBoostData();

    ensurePendingFusions();

    ensureWinterCalendar(player);

    ensureAchievements(player);

    preserveLegacyBloodrotData();

    player.candyCoins =
        nonNegative(
            player.candyCoins
        );

    if (!Array.isArray(
        player.redeemedCodes
    )) {

        player.redeemedCodes = [];

    }

    player.level = Math.floor(
        clampNumber(
            player.level,
            1,
            MAX_LEVEL
        )
    );

    player.rebirths = Math.floor(
        clampNumber(
            player.rebirths,
            0,
            MAX_REBIRTHS
        )
    );

    player.saveVersion =
        GAME_VERSION;

}


// ============================================================
// 24. CHECK WINTER FUSION RECIPES
// ============================================================

function checkWinterFusionConfiguration() {

    const problems =
        validateWinterFusionRecipes();

    if (problems.length > 0) {

        console.warn(
            "Winter Fusion configuration problems:",
            problems
        );

        return false;

    }

    return true;

}


// ============================================================
// 25. INITIALIZE VISUAL SYSTEMS
// ============================================================

function initializeVisualSystems() {

    if (!worldReady || !scene) {

        return;

    }

    if (
        visualWorldInitialized &&
        visualWorldScene === scene
    ) {

        return;

    }

    visualWorldScene = scene;

    createSnowfallParticles();

    updateEquippedWeaponVisual();

    checkWinterFusionConfiguration();

    visualWorldInitialized = true;

}


// ============================================================
// 26. UPDATE VISUAL SYSTEMS
// ============================================================

function updateVisualSystems(dt) {

    if (!gameplayActive()) {

        return;

    }

    if (!visualWorldInitialized) {

        initializeVisualSystems();

    }

    updateEquipmentVisuals();

    updateSnowfall(dt);

    updateIslandAtmosphere();

    regeneratePlayerEnergy(dt);

    if (
        performance.now() -
        lastQuestHUDUpdate > 400
    ) {

        updateQuestDisplay();

        lastQuestHUDUpdate =
            performance.now();

    }

}


// ============================================================
// 27. ADD VISUALS TO THE MAIN GAME LOOP
// ============================================================

// The main game loop in Part 4 already calls several
// update functions. Part 10 connects this additional
// visual update to the complete game loop.

// ============================================================
// 28. EQUIPMENT SUMMARY
// ============================================================

function getPlayerEquipmentSummary() {

    if (!player) {

        return null;

    }

    return {

        equippedWeapon:
            findWeapon(player.weapon),

        equippedCar:
            findCar(player.car),

        ownedWeapons:
            player.ownedWeapons.length,

        ownedCars:
            player.ownedCars.length,

        collectedDrops:
            Object.values(
                player.items || {}
            ).reduce(
                (sum,count) =>
                    sum + safeInteger(count),
                0
            )

    };

}


// ============================================================
// 30. APPLY GRAPHICS SETTINGS
// ============================================================

function applyGraphicsSettings() {

    if (!renderer) {

        return;

    }

    renderer.shadowMap.enabled =
        GRAPHICS_SETTINGS.shadows;

    renderer.setPixelRatio(
        Math.min(
            window.devicePixelRatio || 1,
            GRAPHICS_SETTINGS.maxPixelRatio
        )
    );

    if (snowParticles) {

        snowParticles.visible =
            GRAPHICS_SETTINGS.snowfall;

    }

}


// ============================================================
// 31. GRAPHICS PERFORMANCE HELPER
// ============================================================

function optimizeGraphicsForDevice() {

    if (!renderer) return;

    const cores =
        navigator.hardwareConcurrency || 4;

    if (cores <= 2) {

        GRAPHICS_SETTINGS.maxPixelRatio = 1;

    } else if (cores <= 4) {

        GRAPHICS_SETTINGS.maxPixelRatio = 1.5;

    } else {

        GRAPHICS_SETTINGS.maxPixelRatio = 2;

    }

    applyGraphicsSettings();

}


// ============================================================
// 32. FINAL PART 9 VALIDATION
// ============================================================

function validateVersion27Visuals() {

    const problems = [];

    if (!scene) {

        problems.push(
            "3D scene is not initialized."
        );

    }

    if (!camera) {

        problems.push(
            "Camera is missing."
        );

    }

    if (!renderer) {

        problems.push(
            "Renderer is missing."
        );

    }

    if (!playerRig) {

        problems.push(
            "Player avatar is missing."
        );

    }

    if (
        islandGroups.size !==
        ISLANDS.length
    ) {

        problems.push(
            "Some islands are missing."
        );

    }

    return problems;

}


// ============================================================
// 9. REBIRTH POSITION REPAIR
// ============================================================

function ensurePlayerSpawnLocation() {

    if (!player) {

        return;

    }

    const result = nearestIslandForPoint(
        player.x,
        player.z
    );

    if (!result) {

        player.x = PLAYER_START_X;

        player.y = PLAYER_START_HEIGHT;

        player.z = PLAYER_START_Z;

        return;

    }

    const dx = Math.abs(
        player.x - result.island.x
    );

    const dz = Math.abs(
        player.z - result.island.z
    );

    if (
        dx > ISLAND_HALF ||
        dz > ISLAND_HALF
    ) {

        // Keep players in valid world locations,
        // but do not reset them just because they are
        // traveling over the ocean.

        if (
            player.x < WORLD_MIN_X ||
            player.x > WORLD_MAX_X ||
            player.z < WORLD_MIN_Z ||
            player.z > WORLD_MAX_Z
        ) {

            player.x = PLAYER_START_X;

            player.y = PLAYER_START_HEIGHT;

            player.z = PLAYER_START_Z;

        }

    }

}


// ============================================================
// 11. COMPLETE PLAYER RESPAWN
// ============================================================

function restorePlayerAfterDeath() {

    if (!player) return;

    player.health = maxHealth();

    player.energy = maxEnergy();

    playerVelocityY = 0;

    playerGrounded = true;

    playerFlying = false;

    flying = false;

    teleportPlayerToIsland(
        "jungle"
    );

    updateHUD();

}


// ============================================================
// 12. ENSURE ONE BOSS PER TYPE
// ============================================================

function validateBossSpawns() {

    const counts = new Map();

    for (const boss of bosses) {

        const id = boss.def.id;

        counts.set(
            id,
            (counts.get(id) || 0) + 1
        );

    }

    const issues = [];

    for (const mob of MOBS) {

        if (!mob.boss) {

            continue;

        }

        const count = counts.get(
            mob.id
        ) || 0;

        if (count !== 1) {

            issues.push(
                mob.name +
                ": expected one boss, found " +
                count
            );

        }

    }

    return issues;

}


// ============================================================
// 13. CHECK MIDDLE ISLAND
// ============================================================

function validateMiddleIsland() {

    const middle = findIsland(
        "middle"
    );

    if (!middle) {

        return [
            "Middle Island is missing."
        ];

    }

    const problems = [];

    if (!middle.peaceful) {

        problems.push(
            "Middle Island should be peaceful."
        );

    }

    if (
        MOBS.some(
            mob => mob.island === "middle"
        )
    ) {

        problems.push(
            "Middle Island contains enemy definitions."
        );

    }

    if (
        WINTER_MACHINE_POSITION.x !== middle.x ||
        WINTER_MACHINE_POSITION.z !== middle.z
    ) {

        problems.push(
            "Winter Fuse Machine location is incorrect."
        );

    }

    return problems;

}


// ============================================================
// 14. CHECK EQUIPMENT DATA
// ============================================================

function validateEquipmentData() {

    const problems = [];

    for (const car of CARS) {

        if (
            !car.id ||
            !car.name ||
            !Number.isFinite(car.speed)
        ) {

            problems.push(
                "Invalid car: " +
                (car.id || "unknown")
            );

        }

        if (car.level > MAX_LEVEL) {

            problems.push(
                "Car exceeds max level: " +
                car.id
            );

        }

    }

    for (const weapon of WEAPONS) {

        if (
            !weapon.id ||
            !weapon.name ||
            !Number.isFinite(weapon.damage)
        ) {

            problems.push(
                "Invalid weapon: " +
                (weapon.id || "unknown")
            );

        }

        if (weapon.level > MAX_LEVEL) {

            problems.push(
                "Weapon exceeds max level: " +
                weapon.id
            );

        }

    }

    return problems;

}


// ============================================================
// 15. CHECK LEVELS AND REBIRTHS
// ============================================================

function validateProgression() {

    const problems = [];

    if (MAX_LEVEL !== 750) {

        problems.push(
            "Maximum level must be 750."
        );

    }

    if (MAX_REBIRTHS !== 25) {

        problems.push(
            "Maximum rebirths must be 25."
        );

    }

    if (REBIRTHS.length !== 25) {

        problems.push(
            "Exactly 25 rebirth requirements are needed."
        );

    }

    if (
        STAT_POINTS_PER_LEVEL !== 3
    ) {

        problems.push(
            "Players should earn three stat points per level."
        );

    }

    return problems;

}


// ============================================================
// 16. CHECK ALL NEW ISLANDS
// ============================================================

function validateNewIslands() {

    const requiredIslands = [

        "ocean",

        "ancientDesert",

        "cyber",

        "celestial"

    ];

    const problems = [];

    for (const id of requiredIslands) {

        if (!findIsland(id)) {

            problems.push(
                "Missing new island: " + id
            );

        }

    }

    if (ISLANDS.length !== 11) {

        problems.push(
            "Expected 11 islands, found " +
            ISLANDS.length
        );

    }

    return problems;

}


// ============================================================
// 17. CHECK VERSION 2.7 NEW ITEMS
// ============================================================

function validateNewItems() {

    const problems = [];

    const expected = [

        ...NEW_CARS_27,

        ...NEW_SWORDS_27,

        ...NEW_GUNS_27,

        ...NEW_STYLES_27

    ];

    for (const item of expected) {

        if (!findEquipmentById(item.id)) {

            problems.push(
                "Missing item: " +
                item.id
            );

        }

    }

    if (expected.length !== 22) {

        problems.push(
            "Version 2.7 should add 22 equipment items."
        );

    }

    return problems;

}


// ============================================================
// 18. CHECK REDEEM CODES
// ============================================================

function validateCodes() {

    const expectedCodes = [

        "GIVE_100",

        "CANDY27",

        "BLOXCARS27",

        "RELEASE27",

        "SPEEDBOOST",

        "WINTERDAY2",

        "THANKYOU"

    ];

    const problems = [];

    for (const code of expectedCodes) {

        if (!REDEEM_CODES[code]) {

            problems.push(
                "Missing redeem code: " +
                code
            );

        }

    }

    return problems;

}


// ============================================================
// 19. FULL DATA VALIDATION
// ============================================================

function runVersion27Validation() {

    const problems = [

        ...validateGameData(),

        ...validateMiddleIsland(),

        ...validateEquipmentData(),

        ...validateProgression(),

        ...validateNewIslands(),

        ...validateNewItems(),

        ...validateCodes()

    ];

    if (problems.length === 0) {

        console.log(
            "✅ BLOX CARS 2.7 DATA VALIDATION PASSED"
        );

    } else {

        console.error(
            "❌ BLOX CARS 2.7 DATA PROBLEMS:",
            problems
        );

    }

    return problems;

}


// ============================================================
// 20. GAME WORLD VALIDATION
// ============================================================

function runWorldValidation() {

    if (!worldReady) {

        return [
            "World is not initialized."
        ];

    }

    const problems = [

        ...validateVersion27Visuals(),

        ...validateBossSpawns()

    ];

    if (problems.length === 0) {

        console.log(
            "✅ BLOX CARS 2.7 WORLD VALIDATION PASSED"
        );

    } else {

        console.warn(
            "World validation issues:",
            problems
        );

    }

    return problems;

}


// ============================================================
// 22. ATTACK BUTTON
// ============================================================

function connectAttackButton() {

    const button = $("attackButton");

    if (!button) {

        return;

    }

    if (button.dataset.connected === "true") {

        return;

    }

    button.dataset.connected = "true";

    // Remove inline onclick to prevent a double attack.

    button.removeAttribute("onclick");

    button.addEventListener(
        "click",
        event => {

            event.preventDefault();

            attack();

        }
    );

}


// ============================================================
// 23. GAME MENU BUTTON CONNECTIONS
// ============================================================

function connectMainMenuButtons() {

    const menu = $("menu");

    if (!menu) {

        return;

    }

    const buttons = menu.querySelectorAll(
        "button"
    );

    for (const button of buttons) {

        const inlineAction =
            button.getAttribute("onclick");

        if (inlineAction) {

            // Existing Part 1 buttons already use onclick.
            // Do not install duplicate listeners.

            continue;

        }

        const action =
            button.dataset.menu;

        if (!action) {

            continue;

        }

        if (
            button.dataset.connected === "true"
        ) {

            continue;

        }

        button.dataset.connected = "true";

        button.addEventListener(
            "click",
            () => {

                openMenu(action);

            }
        );

    }

}


// ============================================================
// 24. CHECK LOCAL SAVE ACCESS
// ============================================================

function storageAvailable() {

    try {

        const testKey =
            "blox_cars_storage_test";

        localStorage.setItem(
            testKey,
            "1"
        );

        localStorage.removeItem(
            testKey
        );

        return true;

    } catch (error) {

        return false;

    }

}


// ============================================================
// 25. INITIAL SCREEN
// ============================================================

function showInitialScreen() {

    playing = false;

    const auth = $("auth");

    if (auth) {

        auth.classList.remove(
            "hidden"
        );

    }

    const hiddenIds = [

        "hud",

        "menu",

        "questBox",

        "controls",

        "hotbar",

        "attackButton",

        "miniMap",

        "crosshair",

        "candyBanner"

    ];

    for (const id of hiddenIds) {

        const element = $(id);

        if (element) {

            element.classList.add(
                "hidden"
            );

        }

    }

    if (!storageAvailable()) {

        showAuthError(
            "⚠️ Browser storage is disabled. " +
            "Your progress may not save."
        );

    }

}


// ============================================================
// 26. FINAL STARTUP FUNCTION
// ============================================================

function bootBloxCars27() {

    console.log(
        "================================"
    );

    console.log(
        "🚗 BLOX CARS VERSION 2.9"
    );

    console.log(
        "🍬 CANDY MUTATION UPDATE"
    );

    console.log(
        "❄️ WINTER FUSION"
    );

    console.log(
        "🏝️ 11 ISLANDS"
    );

    console.log(
        "⭐ MAX LEVEL 500"
    );

    console.log(
        "🔄 15 REBIRTHS"
    );

    console.log(
        "================================"
    );

    // Validate configuration.

    const problems =
        runVersion27Validation();

    // Load existing account saves.

    loadAccounts();

    // Display authentication screen.

    showInitialScreen();

    // Connect controls.

    connectAttackButton();

    connectMainMenuButtons();

    // Show configuration errors in the console.
    // Keep the sign-in page accessible for debugging.

    if (problems.length > 0) {

        console.warn(
            "Blox Cars loaded with configuration warnings."
        );

    }

    console.log(
        "✅ Blox Cars 2.7 startup completed."
    );

    console.log(
        "Sign in or create an account to play."
    );

}


// ============================================================
// 27. STARTUP ERROR HANDLING
// ============================================================

function handleBloxCarsError(error) {

    console.error(
        "Blox Cars error:",
        error
    );

    const errorBox = $("error");

    const errorText = $("errorText");

    if (errorBox) {

        errorBox.classList.remove(
            "hidden"
        );

    }

    if (errorText) {

        errorText.textContent =
            error?.message ||
            String(error);

    }

}

// ============================================================
// BLOX CARS VERSION 2.9
// AUTHENTICATION BUTTON REPAIR
// ============================================================

function repairAuthenticationButtons() {

    const auth = document.getElementById("auth");

    const username = document.getElementById("username");

    const password = document.getElementById("password");

    const submit = document.getElementById("authSubmit");

    const toggle = document.getElementById("authToggle");

    const signupFields = document.getElementById("signupFields");

    const authError = document.getElementById("authError");

    if (
        !auth ||
        !username ||
        !password ||
        !submit ||
        !toggle
    ) {

        console.error(
            "Blox Cars authentication elements are missing."
        );

        return;
    }

    // Remove old event listeners by replacing the buttons.

    const newSubmit = submit.cloneNode(true);

    const newToggle = toggle.cloneNode(true);

    submit.replaceWith(newSubmit);

    toggle.replaceWith(newToggle);

    // Prevent buttons from submitting an HTML form
    // and accidentally refreshing the page.

    newSubmit.type = "button";

    newToggle.type = "button";

    newSubmit.removeAttribute("onclick");

    newToggle.removeAttribute("onclick");

    // SIGN IN / SIGN UP TOGGLE

    newToggle.addEventListener("click", event => {

        event.preventDefault();

        signInMode = !signInMode;

        if (signupFields) {

            signupFields.classList.toggle(
                "hidden",
                signInMode
            );

        }

        newSubmit.textContent = signInMode
            ? "Sign In"
            : "Create Account";

        newToggle.textContent = signInMode
            ? "Need an account? Sign Up"
            : "Already have an account? Sign In";

        if (authError) {

            authError.textContent = "";

        }

    });

    // CREATE ACCOUNT / SIGN IN

    newSubmit.addEventListener("click", async event => {

        event.preventDefault();

        if (typeof submitAuth !== "function") {

            console.error(
                "submitAuth function is missing."
            );

            if (authError) {

                authError.textContent =
                    "Game authentication is not loaded.";

            }

            return;

        }

        await submitAuth();

    });

    // ENTER KEY

    password.addEventListener("keydown", event => {

        if (event.key === "Enter") {

            event.preventDefault();

            newSubmit.click();

        }

    });

    // PREVENT FORM RELOAD

    const form = newSubmit.closest("form");

    if (form) {

        form.addEventListener("submit", event => {

            event.preventDefault();

        });

    }

    console.log(
        "✅ Blox Cars authentication buttons repaired!"
    );

}


// ============================================================
// 4. EVENT CLOCK
// ============================================================

// An event starts at the beginning of every hour.
//
// Examples:
// 10:00–10:05
// 11:00–11:05
// 12:00–12:05
//
// Uses the device's local time.

function winterDay3EventState() {

    const now = new Date();

    const hourKey = [

        now.getFullYear(),

        String(
            now.getMonth() + 1
        ).padStart(2, "0"),

        String(
            now.getDate()
        ).padStart(2, "0"),

        String(
            now.getHours()
        ).padStart(2, "0")

    ].join("-");

    const elapsed = (

        now.getMinutes() * 60 * 1000 +

        now.getSeconds() * 1000 +

        now.getMilliseconds()

    );

    const active =
        elapsed < WINTER_DAY3_EVENT_DURATION;

    const remaining = active

        ? WINTER_DAY3_EVENT_DURATION - elapsed

        : WINTER_DAY3_EVENT_INTERVAL - elapsed;

    return {

        active: active,

        hourKey: hourKey,

        elapsed: elapsed,

        remaining: Math.max(
            0,
            remaining
        ),

        endsAt: active
            ? Date.now() + remaining
            : null,

        nextEventAt: active
            ? Date.now() +
              WINTER_DAY3_EVENT_INTERVAL -
              elapsed
            : Date.now() + remaining

    };

}


// ============================================================
// 5. CHECK IF THE EVENT IS ACTIVE
// ============================================================

function winterDay3IsActive() {
    return false;

    return winterDay3EventState().active;

}


// ============================================================
// 6. EVENT COUNTDOWN
// ============================================================

function winterDay3Countdown() {

    const state =
        winterDay3EventState();

    return formatCountdown(
        state.remaining
    );

}


// ============================================================
// 7. EVENT ISLANDS
// ============================================================

// Snowflakes can appear on every island.
//
// Middle Island remains peaceful.
// Snowflakes are collectibles, not enemies.

function winterDay3AvailableIslands() {

    return ISLANDS.filter(
        island => {

            return (
                Number.isFinite(island.x) &&
                Number.isFinite(island.z)
            );

        }
    );

}


// ============================================================
// 8. RANDOM EVENT ISLAND
// ============================================================

function winterDay3RandomIsland() {

    const islands =
        winterDay3AvailableIslands();

    if (islands.length === 0) {

        return null;

    }

    const index = Math.floor(

        Math.random() * islands.length

    );

    return islands[index];

}


// ============================================================
// 9. RANDOM SNOWFLAKE POSITION
// ============================================================

function winterDay3RandomPosition(island) {

    if (!island) {

        return null;

    }

    const margin = 50;

    const area =
        ISLAND_HALF - margin;

    return {

        x:
            island.x +
            (Math.random() * 2 - 1) * area,

        y:
            WINTER_DAY3_SPAWN_HEIGHT,

        z:
            island.z +
            (Math.random() * 2 - 1) * area

    };

}


// ============================================================
// 10. SNOWFLAKE REWARD AMOUNT
// ============================================================

function winterDay3RandomReward() {

    return randomBetween(

        WINTER_DAY3_MIN_REWARD,

        WINTER_DAY3_MAX_REWARD

    );

}


// ============================================================
// 11. SNOWFLAKE SAVE COMPATIBILITY
// ============================================================

// Existing accounts already contain snowflakes.
//
// We keep the same currency and inventory fields.
// No progress is reset.

function winterDay3EnsurePlayerData() {

    if (!player) {

        return null;

    }

    player.snowflakes =
        nonNegative(player.snowflakes);

    if (
        !player.winterDay3 ||
        typeof player.winterDay3 !== "object" ||
        Array.isArray(player.winterDay3)
    ) {

        player.winterDay3 = {

            totalCollected: 0,

            eventsJoined: 0,

            gachaSpins: 0,

            lastEventHour: "",

            rewards: []

        };

    }

    const data =
        player.winterDay3;

    data.totalCollected =
        safeInteger(data.totalCollected);

    data.eventsJoined =
        safeInteger(data.eventsJoined);

    data.gachaSpins =
        safeInteger(data.gachaSpins);

    data.lastEventHour =
        String(data.lastEventHour || "");

    if (!Array.isArray(data.rewards)) {

        data.rewards = [];

    }

    return data;

}


// ============================================================
// 12. GIVE WINTER DAY 3 SNOWFLAKES
// ============================================================

function winterDay3GiveSnowflakes(amount) {

    if (!player) {

        return 0;

    }

    const reward = Math.max(

        0,

        Math.floor(
            Number(amount) || 0
        )

    );

    if (reward === 0) {

        return 0;

    }

    // Reuse the existing currency function.

    addSnowflakes(reward);

    const data =
        winterDay3EnsurePlayerData();

    data.totalCollected += reward;

    winterDay3TotalCollected += reward;

    saveGame();

    if (
        typeof updateHUD === "function"
    ) {

        updateHUD();

    }

    return reward;

}


// ============================================================
// 13. EVENT PLAYER ELIGIBILITY
// ============================================================

// No minimum level required.
//
// Players of any level can collect Snowflakes.

function winterDay3CanParticipate() {

    return Boolean(

        player &&

        playing &&

        worldReady &&

        playerRig

    );

}


// ============================================================
// 14. REGISTER EVENT PARTICIPATION
// ============================================================

function winterDay3RegisterParticipation() {

    if (!player) {

        return false;

    }

    const state =
        winterDay3EventState();

    if (!state.active) {

        return false;

    }

    const data =
        winterDay3EnsurePlayerData();

    if (
        data.lastEventHour ===
        state.hourKey
    ) {

        return false;

    }

    data.lastEventHour =
        state.hourKey;

    data.eventsJoined++;

    saveGame();

    return true;

}


// ============================================================
// 15. EVENT PROGRESS SUMMARY
// ============================================================

function winterDay3Progress() {

    if (!player) {

        return null;

    }

    const data =
        winterDay3EnsurePlayerData();

    const state =
        winterDay3EventState();

    return {

        version: WINTER_DAY3_VERSION,

        snowflakes:
            safeInteger(player.snowflakes),

        totalCollected:
            data.totalCollected,

        eventsJoined:
            data.eventsJoined,

        gachaSpins:
            data.gachaSpins,

        active:
            state.active,

        remaining:
            state.remaining,

        countdown:
            formatCountdown(state.remaining)

    };

}


// ============================================================
// 16. EVENT DEBUGGING
// ============================================================

function winterDay3Debug() {

    const state =
        winterDay3EventState();

    console.log(
        "❄️ BLOX CARS WINTER DAY 3"
    );

    console.log(
        "Version:",
        WINTER_DAY3_VERSION
    );

    console.log(
        "Event Active:",
        state.active
    );

    console.log(
        "Time Remaining:",
        formatCountdown(state.remaining)
    );

    console.log(
        "Snowflakes In World:",
        winterDay3Snowflakes.length
    );

    console.log(
        "Player Snowflakes:",
        player?.snowflakes ?? 0
    );

    console.log(
        "Islands:",
        winterDay3AvailableIslands().length
    );

}


// ============================================================
// 17. CONFIGURATION VALIDATION
// ============================================================

function winterDay3ValidateConfig() {

    const problems = [];

    if (
        WINTER_DAY3_EVENT_DURATION >
        WINTER_DAY3_EVENT_INTERVAL
    ) {

        problems.push(
            "Event duration exceeds hourly interval."
        );

    }

    if (
        WINTER_DAY3_GACHA_COST <= 0
    ) {

        problems.push(
            "Invalid Winter Gacha price."
        );

    }

    if (
        WINTER_DAY3_MAX_SNOWFLAKES <= 0
    ) {

        problems.push(
            "Invalid Snowflake spawn limit."
        );

    }

    if (
        winterDay3AvailableIslands().length !==
        ISLANDS.length
    ) {

        problems.push(
            "Not all islands support Snowflake spawning."
        );

    }

    if (problems.length > 0) {

        console.error(
            "Winter Day 3 configuration issues:",
            problems
        );

    } else {

        console.log(
            "✅ Winter Day 3 configuration passed."
        );

    }

    return problems;

}


// ============================================================
// END OF PART 1 OF 10
//
// PART 2:
// 3D SNOWFLAKE MODELS
// SNOWFLAKE RAIN
// FALLING ANIMATIONS
// GROUND COLLECTIBLES
// COLLECTION EFFECTS
//
// KEEP ALL EXISTING VERSION 2.7 CODE.
// DO NOT ADD A SECOND TAG.
// ============================================================
           // ============================================================
// BLOX CARS VERSION 2.8
// WINTER DAY 3
// PART 2 OF 10
// 3D SNOWFLAKES AND COLLECTION
// ============================================================

// ============================================================
// 1. SNOWFLAKE MATERIAL
// ============================================================

function winterDay3SnowMaterial() {

    return new THREE.MeshStandardMaterial({

        color:0xc9f7ff,

        emissive:0x389aca,

        emissiveIntensity:0.35,

        metalness:0.3,

        roughness:0.2

    });

}


// ============================================================
// 2. CREATE 3D SNOWFLAKE
// ============================================================

function winterDay3CreateSnowflakeModel() {

    const group = new THREE.Group();

    const material =
        winterDay3SnowMaterial();

    const crystal = new THREE.Mesh(

        new THREE.OctahedronGeometry(
            1.2,
            0
        ),

        material

    );

    group.add(crystal);

    // Six snowflake arms.

    for (let i = 0; i < 6; i++) {

        const angle =
            i * Math.PI / 3;

        const arm = new THREE.Mesh(

            new THREE.BoxGeometry(
                0.35,
                3.5,
                0.35
            ),

            material

        );

        arm.position.set(

            Math.sin(angle) * 1.5,

            Math.cos(angle) * 1.5,

            0

        );

        arm.rotation.z = -angle;

        group.add(arm);

        // Small crystal branches.

        const branch = new THREE.Mesh(

            new THREE.OctahedronGeometry(
                0.55,
                0
            ),

            material

        );

        branch.position.set(

            Math.sin(angle) * 2.6,

            Math.cos(angle) * 2.6,

            0

        );

        group.add(branch);

    }

    const glow = new THREE.PointLight(

        0x9ceaff,

        0.6,

        20

    );

    group.add(glow);

    group.scale.setScalar(0.75);

    group.userData.isWinterDay3Snowflake = true;

    return group;

}


// ============================================================
// 3. SPAWN ONE SNOWFLAKE
// ============================================================

function winterDay3SpawnSnowflake() {
    return null;
    if (
        !scene ||
        !worldReady ||
        !winterDay3IsActive()
    ) {

        return null;

    }

    if (
        winterDay3Snowflakes.length >=
        WINTER_DAY3_MAX_SNOWFLAKES
    ) {

        return null;

    }

    const island =
        winterDay3RandomIsland();

    if (!island) {

        return null;

    }

    const position =
        winterDay3RandomPosition(island);

    if (!position) {

        return null;

    }

    const model =
        winterDay3CreateSnowflakeModel();

    model.position.set(

        position.x,

        position.y,

        position.z

    );

    scene.add(model);

    const drop = {

        id:
            "winterDay3_" +
            Date.now() +
            "_" +
            Math.random(),

        island:island.id,

        model:model,

        reward:winterDay3RandomReward(),

        collected:false,

        spawnedAt:Date.now(),

        rotationSpeed:
            0.8 + Math.random() * 2,

        waveOffset:
            Math.random() * Math.PI * 2,

        falling:true

    };

    winterDay3Snowflakes.push(drop);

    winterDay3TotalSpawned++;

    return drop;

}


// ============================================================
// 4. SPAWN MULTIPLE SNOWFLAKES
// ============================================================

function winterDay3SpawnWave(
    amount = 12
) {

    if (!winterDay3IsActive()) {

        return 0;

    }

    let spawned = 0;

    for (let i = 0; i < amount; i++) {

        if (
            winterDay3Snowflakes.length >=
            WINTER_DAY3_MAX_SNOWFLAKES
        ) {

            break;

        }

        const drop =
            winterDay3SpawnSnowflake();

        if (drop) {

            spawned++;

        }

    }

    return spawned;

}


// ============================================================
// 5. REMOVE SNOWFLAKE
// ============================================================

function winterDay3RemoveSnowflake(drop) {

    if (!drop) return;

    const index =
        winterDay3Snowflakes.indexOf(drop);

    if (index >= 0) {

        winterDay3Snowflakes.splice(
            index,
            1
        );

    }

    const model = drop.model;

    if (!model) {

        return;

    }

    if (model.parent) {

        model.parent.remove(model);

    }

    const geometries = new Set();

    const materials = new Set();

    model.traverse(object => {

        if (object.geometry) {

            geometries.add(
                object.geometry
            );

        }

        if (object.material) {

            const list = Array.isArray(
                object.material
            )
                ? object.material
                : [object.material];

            for (const material of list) {

                materials.add(material);

            }

        }

    });

    for (const geometry of geometries) {

        geometry.dispose();

    }

    for (const material of materials) {

        material.dispose();

    }

}


// ============================================================
// 6. COLLECTION EFFECT
// ============================================================

function winterDay3CollectionEffect(
    position,
    amount
) {

    if (!scene) return;

    createCombatBurst(

        position,

        0xa5eeff,

        15

    );

    createDamageEffect(

        position,

        amount,

        0x91dfff

    );

}


// ============================================================
// 7. COLLECT SNOWFLAKE
// ============================================================

function winterDay3CollectSnowflake(drop) {

    if (!player || !drop) {

        return false;

    }

    if (drop.collected) {

        return false;

    }

    if (!winterDay3IsActive()) {

        return false;

    }

    drop.collected = true;

    const reward = Math.max(

        1,

        safeInteger(drop.reward)

    );

    const position =
        drop.model.position.clone();

    winterDay3GiveSnowflakes(
        reward
    );

    winterDay3CollectionEffect(
        position,
        reward
    );

    winterDay3RemoveSnowflake(
        drop
    );

    toast(
        "❄️ +" +
        reward +
        " Snowflakes!"
    );

    return true;

}


// ============================================================
// 8. CHECK PLAYER DISTANCE
// ============================================================

function winterDay3DistanceToPlayer(drop) {

    if (
        !playerRig ||
        !drop?.model
    ) {

        return Infinity;

    }

    const playerPosition =
        playerRig.root.position;

    const dropPosition =
        drop.model.position;

    const horizontal = Math.hypot(

        playerPosition.x -
        dropPosition.x,

        playerPosition.z -
        dropPosition.z

    );

    const vertical = Math.abs(

        playerPosition.y -
        dropPosition.y

    );

    if (vertical > 12) {

        return Infinity;

    }

    return horizontal;

}


// ============================================================
// 9. UPDATE SNOWFLAKE PHYSICS
// ============================================================

function winterDay3UpdateSnowflakes(dt) {

    if (
        !scene ||
        !playerRig
    ) {

        return;

    }

    const now = Date.now();

    const active =
        winterDay3IsActive();

    for (
        let i = winterDay3Snowflakes.length - 1;
        i >= 0;
        i--
    ) {

        const drop =
            winterDay3Snowflakes[i];

        if (
            !drop ||
            !drop.model
        ) {

            winterDay3Snowflakes.splice(
                i,
                1
            );

            continue;

        }

        if (drop.collected) {

            continue;

        }

        const model =
            drop.model;

        // SNOWFLAKE FALLING

        if (
            model.position.y >
            WINTER_DAY3_GROUND_HEIGHT
        ) {

            model.position.y = Math.max(

                WINTER_DAY3_GROUND_HEIGHT,

                model.position.y -
                WINTER_DAY3_FALL_SPEED * dt

            );

            drop.falling = true;

        } else {

            drop.falling = false;

            // FLOAT ABOVE THE GROUND

            model.position.y =

                WINTER_DAY3_GROUND_HEIGHT +

                Math.sin(
                    now * 0.003 +
                    drop.waveOffset
                ) * 0.45;

        }

        // ROTATING ANIMATION

        model.rotation.y +=
            drop.rotationSpeed * dt;

        model.rotation.z +=
            0.45 * dt;

        // CHECK PLAYER COLLECTION

        if (
            active &&
            winterDay3DistanceToPlayer(drop) <=
            WINTER_DAY3_COLLECT_DISTANCE
        ) {

            winterDay3CollectSnowflake(
                drop
            );

            continue;

        }

        // REMOVE EXPIRED DROPS

        if (
            now - drop.spawnedAt >
            WINTER_DAY3_SNOWFLAKE_LIFETIME
        ) {

            winterDay3RemoveSnowflake(
                drop
            );

        }

    }

}


// ============================================================
// 10. CLEAN UP EVENT SNOWFLAKES
// ============================================================

function winterDay3ClearSnowflakes() {

    const drops = [
        ...winterDay3Snowflakes
    ];

    for (const drop of drops) {

        winterDay3RemoveSnowflake(
            drop
        );

    }

    winterDay3Snowflakes = [];

}


// ============================================================
// 11. SNOWFLAKE COUNTER
// ============================================================

function winterDay3SnowflakeCount() {

    return winterDay3Snowflakes.length;

}


// ============================================================
// 12. EVENT SPAWN STATISTICS
// ============================================================

function winterDay3SpawnStatistics() {

    return {

        totalSpawned:
            winterDay3TotalSpawned,

        totalCollected:
            winterDay3TotalCollected,

        activeDrops:
            winterDay3Snowflakes.length,

        maximumDrops:
            WINTER_DAY3_MAX_SNOWFLAKES,

        eventActive:
            winterDay3IsActive()

    };

}


// ============================================================
// 13. OPTIONAL DEBUG COMMAND
// ============================================================

function winterDay3TestSpawn() {

    if (!gameplayActive()) {

        console.warn(
            "Start the game before testing."
        );

        return;

    }

    if (!winterDay3IsActive()) {

        console.warn(
            "Snowflakes spawn during the hourly event."
        );

        return;

    }

    const amount =
        winterDay3SpawnWave(10);

    console.log(
        "Spawned",
        amount,
        "Winter Day 3 Snowflakes."
    );

}


// ============================================================
// 2. CREATE EVENT BANNER
// ============================================================

function winterDay3CreateBanner() {

    if (
        winterDay3EventBanner &&
        winterDay3EventBanner.isConnected
    ) {

        return winterDay3EventBanner;

    }

    const banner = document.createElement(
        "div"
    );

    banner.id = "winterDay3Banner";

    Object.assign(
        banner.style,
        {

            position:"fixed",

            top:"85px",

            left:"50%",

            transform:"translateX(-50%)",

            padding:"12px 20px",

            background:
                "linear-gradient(90deg,#1479c4,#6edaff)",

            border:"2px solid #c7f5ff",

            color:"#ffffff",

            fontSize:"15px",

            fontWeight:"bold",

            borderRadius:"14px",

            textAlign:"center",

            boxShadow:
                "0 6px 25px rgba(0,0,0,0.35)",

            zIndex:"500",

            pointerEvents:"none",

            maxWidth:"90vw",

            display:"none"

        }
    );

    document.body.appendChild(
        banner
    );

    winterDay3EventBanner = banner;

    return banner;

}


// ============================================================
// 3. UPDATE EVENT BANNER
// ============================================================

function winterDay3UpdateBanner() {

    const banner =
        winterDay3CreateBanner();

    if (!player || !playing) {

        banner.style.display = "none";

        return;

    }

    const state =
        winterDay3EventState();

    banner.style.display = "block";

    if (state.active) {

        banner.style.background =
            "linear-gradient(90deg,#2388cb,#67d8ff)";

        banner.textContent =

            "❄️ WINTER DAY 3 ACTIVE! " +

            "Collect Snowflakes! ⏳ " +

            formatCountdown(
                state.remaining
            );

    } else {

        banner.style.background =
            "linear-gradient(90deg,#234e86,#4379a9)";

        banner.textContent =

            "❄️ NEXT SNOWFLAKE EVENT: " +

            formatCountdown(
                state.remaining
            );

    }

}


// ============================================================
// 4. EVENT START ANNOUNCEMENT
// ============================================================

function winterDay3AnnounceStart() {

    toast(
        "❄️ WINTER DAY 3 STARTED! Snowflakes are falling!"
    );

    console.log(
        "❄️ Winter Day 3 Snowflake Event started."
    );

}


// ============================================================
// 5. EVENT END ANNOUNCEMENT
// ============================================================

function winterDay3AnnounceEnd() {

    toast(
        "🌨️ Winter Day 3 event finished! Come back next hour!"
    );

    console.log(
        "❄️ Winter Day 3 Snowflake Event finished."
    );

}


// ============================================================
// 6. START THE WINTER EVENT
// ============================================================

function winterDay3StartEvent() {
    return;

    if (!gameplayActive()) {

        return;

    }

    const state =
        winterDay3EventState();

    if (!state.active) {

        return;

    }

    if (
        winterDay3Active &&
        winterDay3PreviousHour === state.hourKey
    ) {

        return;

    }

    winterDay3Active = true;

    winterDay3PreviousActive = true;

    winterDay3PreviousHour =
        state.hourKey;

    winterDay3EventStartTime =
        Date.now() - state.elapsed;

    winterDay3EventEndTime =
        Date.now() + state.remaining;

    winterDay3LastSpawn =
        performance.now();

    winterDay3ClearSnowflakes();

    // First wave.

    winterDay3SpawnWave(24);

    winterDay3RegisterParticipation();

    // Announce only once per event hour.

    if (
        winterDay3AnnouncedHour !==
        state.hourKey
    ) {

        winterDay3AnnouncedHour =
            state.hourKey;

        winterDay3AnnounceStart();

    }

    winterDay3UpdateBanner();

}


// ============================================================
// 7. STOP THE WINTER EVENT
// ============================================================

function winterDay3StopEvent() {

    if (!winterDay3Active) {

        return;

    }

    winterDay3Active = false;

    winterDay3PreviousActive = false;

    winterDay3ClearSnowflakes();

    winterDay3EventEndTime =
        Date.now();

    winterDay3AnnounceEnd();

    winterDay3UpdateBanner();

}


// ============================================================
// 8. AUTOMATIC SNOWFLAKE SPAWNING
// ============================================================

function winterDay3AutomaticSpawn() {

    if (!winterDay3Active) {

        return;

    }

    const now =
        performance.now();

    if (
        now - winterDay3LastSpawn <
        WINTER_DAY3_SPAWN_INTERVAL
    ) {

        return;

    }

    winterDay3LastSpawn = now;

    // Spawn several Snowflakes per wave.

    winterDay3SpawnWave(6);

}


// ============================================================
// 9. EVENT STATE SYNCHRONIZATION
// ============================================================

function winterDay3SynchronizeEvent() {

    if (!gameplayActive()) {

        return;

    }

    const state =
        winterDay3EventState();

    if (state.active) {

        if (
            !winterDay3Active ||
            winterDay3PreviousHour !==
            state.hourKey
        ) {

            winterDay3StartEvent();

        }

    } else {

        if (winterDay3Active) {

            winterDay3StopEvent();

        }

    }

}


// ============================================================
// 10. MAIN WINTER DAY 3 UPDATE
// ============================================================

function winterDay3Update(dt) {

    if (!gameplayActive()) {

        return;

    }

    dt = Math.min(
        Math.max(
            Number(dt) || 0,
            0
        ),
        0.05
    );

    if (!winterDay3ManagerStarted) {

        winterDay3InitializeManager();

    }

    winterDay3SynchronizeEvent();

    if (winterDay3Active) {

        winterDay3AutomaticSpawn();

    }

    winterDay3UpdateSnowflakes(
        dt
    );

    // Update countdown several times per second.

    const now =
        performance.now();

    if (
        now - winterDay3LastBannerUpdate >
        250
    ) {

        winterDay3LastBannerUpdate =
            now;

        winterDay3UpdateBanner();

    }

}


// ============================================================
// 11. INITIALIZE EVENT MANAGER
// ============================================================

function winterDay3InitializeManager() {

    if (!scene || !worldReady) {

        return false;

    }

    // Reuse manager while the same world is active.

    if (
        winterDay3ManagerStarted &&
        winterDay3ManagerScene === scene
    ) {

        return true;

    }

    winterDay3ManagerScene =
        scene;

    winterDay3ManagerStarted = true;

    winterDay3Active = false;

    winterDay3PreviousActive = false;

    winterDay3LastSpawn = 0;

    winterDay3LastBannerUpdate = 0;

    winterDay3CreateBanner();

    winterDay3SynchronizeEvent();

    console.log(
        "✅ Winter Day 3 Event Manager initialized."
    );

    return true;

}


// ============================================================
// 15. EVENT STATISTICS
// ============================================================

function winterDay3EventStatistics() {

    const state =
        winterDay3EventState();

    const progress =
        player
            ? winterDay3EnsurePlayerData()
            : null;

    return {

        version:
            WINTER_DAY3_VERSION,

        active:
            state.active,

        countdown:
            formatCountdown(
                state.remaining
            ),

        coinsOnGround:
            winterDay3Snowflakes.length,

        totalSpawned:
            winterDay3TotalSpawned,

        sessionCollected:
            winterDay3TotalCollected,

        lifetimeCollected:
            progress?.totalCollected || 0,

        eventsJoined:
            progress?.eventsJoined || 0

    };

}


// ============================================================
// 16. EVENT STATUS MESSAGE
// ============================================================

function winterDay3StatusMessage() {

    const state =
        winterDay3EventState();

    if (state.active) {

        return (
            "❄️ Snowflake Event ACTIVE! " +
            formatCountdown(
                state.remaining
            ) +
            " remaining."
        );

    }

    return (
        "❄️ Next Snowflake Event in " +
        formatCountdown(
            state.remaining
        ) +
        "."
    );

}


// ============================================================
// 17. MANUAL DEBUG
// ============================================================

function winterDay3CheckEvent() {

    console.log(
        winterDay3StatusMessage()
    );

    console.log(
        winterDay3EventStatistics()
    );

    return winterDay3EventStatistics();

}


// ============================================================
// 2. GACHA STATUS
// ============================================================

function winterDay3GachaAvailable() {

    return Boolean(

        player &&

        playing &&

        winterDay3IsActive()

    );

}


// ============================================================
// 3. GET ELIGIBLE EQUIPMENT
// ============================================================

// This gacha gives shop equipment only.
// Fusion-exclusive items still require fusion.

function winterDay3EligibleEquipment(category) {

    if (!player) {

        return [];

    }

    if (category === "car") {

        return CARS.filter(car => {

            return (
                !car.fusion &&
                player.level >= car.level &&
                !ownsCar(car.id)
            );

        });

    }

    return WEAPONS.filter(weapon => {

        return (
            !weapon.fusion &&
            weapon.category === category &&
            player.level >= weapon.level &&
            !ownsWeapon(weapon.id)
        );

    });

}


// ============================================================
// 4. RANDOM EQUIPMENT
// ============================================================

function winterDay3RandomEquipment(category) {

    const available =
        winterDay3EligibleEquipment(category);

    if (available.length === 0) {

        return null;

    }

    const index = Math.floor(
        Math.random() * available.length
    );

    return available[index];

}


// ============================================================
// 5. APPLY XP REWARD
// ============================================================

function winterDay3RewardXP(amount) {

    if (!player) return false;

    gainXP(amount);

    return true;

}


// ============================================================
// 6. APPLY MONEY REWARD
// ============================================================

function winterDay3RewardMoney(amount) {

    if (!player) return false;

    gainMoney(amount);

    return true;

}


// ============================================================
// 7. APPLY BOOST REWARD
// ============================================================

function winterDay3RewardBoost(type, duration) {

    if (!player) return false;

    if (!player.boosts) {

        player.boosts = {};

    }

    const now = Date.now();

    player.boosts[type] = Math.max(

        now,

        safeNumber(player.boosts[type])

    ) + duration;

    saveGame();

    return true;

}


// ============================================================
// 8. APPLY EQUIPMENT REWARD
// ============================================================

function winterDay3RewardEquipment(category) {

    const equipment =
        winterDay3RandomEquipment(category);

    if (!equipment) {

        // If the player already owns every eligible item,
        // give a fallback XP reward.

        gainXP(15000);

        return {

            success:true,

            name:"15,000 XP"

        };

    }

    const kind =
        category === "car"
            ? "car"
            : "weapon";

    const given = giveEquipment(
        equipment.id,
        kind
    );

    if (!given) {

        return {

            success:false,

            name:""

        };

    }

    return {

        success:true,

        name:equipment.name

    };

}


// ============================================================
// 9. APPLY WINTER GACHA REWARD
// ============================================================

function winterDay3ApplyReward(reward) {

    if (!player || !reward) {

        return {

            success:false,

            name:""

        };

    }

    switch (reward.type) {

        case "xp":

            winterDay3RewardXP(
                reward.amount
            );

            return {

                success:true,

                name:reward.name

            };

        case "money":

            winterDay3RewardMoney(
                reward.amount
            );

            return {

                success:true,

                name:reward.name

            };

        case "speedBoost":

            winterDay3RewardBoost(
                "speed",
                reward.duration
            );

            return {

                success:true,

                name:reward.name

            };

        case "damageBoost":

            winterDay3RewardBoost(
                "damage",
                reward.duration
            );

            return {

                success:true,

                name:reward.name

            };

        case "car":

        case "sword":

        case "gun":

        case "fighting":

            return winterDay3RewardEquipment(
                reward.type
            );

        default:

            return {

                success:false,

                name:""

            };

    }

}
