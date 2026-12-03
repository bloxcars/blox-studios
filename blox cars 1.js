"use strict";
// Blox Cars — original script 1, function declarations.
// Load in the order specified in index.html.


// ============================================================
// 3. NPC NAMEPLATES
// ============================================================

function makeNameplate(
    name,
    level,
    boss = false
) {

    const canvas = document.createElement("canvas");

    canvas.width = 512;
    canvas.height = 128;

    const context = canvas.getContext("2d");

    if (!context) return null;

    context.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    context.fillStyle = boss
        ? "rgba(100,25,30,0.85)"
        : "rgba(7,22,38,0.82)";

    context.beginPath();

    context.roundRect(
        10,
        10,
        492,
        108,
        22
    );

    context.fill();

    context.textAlign = "center";

    context.font = "bold 33px Arial";

    context.fillStyle = boss
        ? "#ffdf76"
        : "#ffffff";

    context.fillText(
        name,
        256,
        55
    );

    context.font = "bold 25px Arial";

    context.fillStyle = "#a8edff";

    context.fillText(
        "LEVEL " + level,
        256,
        91
    );

    const texture = new THREE.CanvasTexture(
        canvas
    );

    const material = new THREE.SpriteMaterial({

        map: texture,

        transparent: true,

        depthWrite: false

    });

    const sprite = new THREE.Sprite(
        material
    );

    sprite.scale.set(
        boss ? 23 : 18,
        boss ? 5.75 : 4.5,
        1
    );

    return sprite;

}


// ============================================================
// 4. NPC HEALTH BAR
// ============================================================

function createNPCHealthBar(scale = 1) {

    const group = new THREE.Group();

    const background = makeBox(
        8 * scale,
        0.65 * scale,
        0.12,
        0x341b22,
        0,
        0,
        0,
        group
    );

    const fill = makeBox(
        7.7 * scale,
        0.42 * scale,
        0.15,
        0x40e47d,
        0,
        0,
        -0.15,
        group
    );

    group.userData.fill = fill;

    return group;

}


function updateNPCHealthBar(npc) {

    if (!npc.healthBar) return;

    const fill = npc.healthBar.userData.fill;

    if (!fill) return;

    const ratio = clampNumber(
        npc.hp / npc.maxHp,
        0,
        1
    );

    fill.scale.x = Math.max(
        0.001,
        ratio
    );

    fill.position.x =
        -(1 - ratio) * 3.85 *
        (npc.def.boss ? 1.3 : 1);

    if (ratio > 0.5) {

        fill.material.color.setHex(
            0x40e47d
        );

    } else if (ratio > 0.25) {

        fill.material.color.setHex(
            0xffd247
        );

    } else {

        fill.material.color.setHex(
            0xff4a5e
        );

    }

}


// ============================================================
// 5. SPAWN POSITIONS
// ============================================================

function enemySpawnPositions(
    island,
    mob,
    amount
) {

    const random = islandRandom({
        id: island.id + "_" + mob.id
    });

    const positions = [];

    const spacing = mob.boss ? 0 : 35;

    let attempts = 0;

    while (
        positions.length < amount &&
        attempts < 250
    ) {

        attempts++;

        const spot = randomIslandSpot(
            island,
            random,
            70
        );

        // Keep enemies away from island center,
        // where players arrive and Quest Masters stand.

        if (
            Math.hypot(
                spot.x,
                spot.z
            ) < 110
        ) {

            continue;

        }

        let tooClose = false;

        for (const existing of positions) {

            if (
                Math.hypot(
                    spot.x - existing.x,
                    spot.z - existing.z
                ) < spacing
            ) {

                tooClose = true;

                break;

            }

        }

        if (tooClose) continue;

        positions.push({

            x: island.x + spot.x,

            y: WORLD_GROUND_LEVEL,

            z: island.z + spot.z

        });

    }

    return positions;

}


// ============================================================
// 6. SPAWN AN ENEMY
// ============================================================

function spawnEnemy(mob, position) {

    const model = createNPCModel(mob);

    model.position.set(
        position.x,
        position.y,
        position.z
    );

    scene.add(model);

    const isBoss = Boolean(mob.boss);

    const nameplate = makeNameplate(
        mob.name,
        mob.level,
        isBoss
    );

    if (nameplate) {

        nameplate.position.y =
            isBoss ? 20 : 13;

        model.add(nameplate);

    }

    const healthBar = createNPCHealthBar(
        isBoss ? 1.3 : 1
    );

    healthBar.position.y =
        isBoss ? 16 : 10.8;

    model.add(healthBar);

    const npc = {

        id: mob.id,

        def: mob,

        data: mob,

        model: model,

        mesh: model,

        hp: mob.hp,

        maxHp: mob.hp,

        alive: true,

        spawn: position.clone
            ? position.clone()
            : new THREE.Vector3(
                position.x,
                position.y,
                position.z
            ),

        home: new THREE.Vector3(
            position.x,
            position.y,
            position.z
        ),

        speed: isBoss ? 7.5 : 9,

        attackTimer: 0,

        respawnAt: 0,

        walkingTime: 0,

        healthBar,

        isBoss,

        lastHitAt: 0

    };

    mobs.push(npc);

    if (isBoss) {

        bosses.push(npc);

    }

    return npc;

}


// ============================================================
// 7. CREATE ALL ENEMIES
// ============================================================

function createAllEnemies() {

    for (const island of ISLANDS) {

        if (island.peaceful) {

            continue;

        }

        const islandMobs = MOBS.filter(
            mob => mob.island === island.id
        );

        for (const mob of islandMobs) {

            const count = mob.boss
                ? MOB_BOSS_COUNT
                : MOB_NORMAL_COUNT;

            const positions = enemySpawnPositions(
                island,
                mob,
                count
            );

            for (const position of positions) {

                spawnEnemy(
                    mob,
                    position
                );

            }

        }

    }

}


// ============================================================
// 8. QUEST MASTER MODEL
// ============================================================

function createQuestMasterModel() {

    const group = new THREE.Group();

    makeBox(
        3.8,
        4.4,
        2,
        0x7545d8,
        0,
        5,
        0,
        group
    );

    makeSphere(
        1.6,
        0xe8b68d,
        0,
        9,
        0,
        group
    );

    makeBox(
        1.25,
        3.5,
        1.4,
        0x7545d8,
        -2.5,
        5,
        0,
        group
    );

    makeBox(
        1.25,
        3.5,
        1.4,
        0x7545d8,
        2.5,
        5,
        0,
        group
    );

    makeBox(
        1.5,
        3,
        1.5,
        0x253856,
        -0.9,
        1.6,
        0,
        group
    );

    makeBox(
        1.5,
        3,
        1.5,
        0x253856,
        0.9,
        1.6,
        0,
        group
    );

    makeCone(
        2.4,
        3,
        0xffce48,
        0,
        11.3,
        0,
        group,
        8
    );

    return group;

}


// ============================================================
// 9. CREATE QUEST MASTERS
// ============================================================

function createAllQuestMasters() {

    for (const island of ISLANDS) {

        if (island.id === "middle") {

            continue;

        }

        const group = createQuestMasterModel();

        group.position.set(
            island.x - 32,
            WORLD_GROUND_LEVEL,
            island.z - 30
        );

        scene.add(group);

        const plate = makeNameplate(
            "QUEST MASTER",
            island.level,
            false
        );

        if (plate) {

            plate.position.y = 16;

            group.add(plate);

        }

        const master = {

            island: island.id,

            model: group,

            position: group.position

        };

        questMasters.push(master);

    }

}


// ============================================================
// 10. DISTANCE TO PLAYER
// ============================================================

function distanceToPlayer(position) {

    if (!playerRig) {

        return Infinity;

    }

    const playerPosition =
        playerRig.root.position;

    return Math.hypot(

        position.x - playerPosition.x,

        position.z - playerPosition.z

    );

}


// ============================================================
// 11. ENEMY FACE DIRECTION
// ============================================================

function faceNPCDirection(
    npc,
    target,
    dt
) {

    const position = npc.model.position;

    const dx = target.x - position.x;

    const dz = target.z - position.z;

    if (
        Math.abs(dx) < 0.01 &&
        Math.abs(dz) < 0.01
    ) {

        return;

    }

    const rotation = Math.atan2(
        -dx,
        -dz
    );

    const current = npc.model.rotation.y;

    const delta = Math.atan2(

        Math.sin(rotation - current),

        Math.cos(rotation - current)

    );

    npc.model.rotation.y +=
        delta * Math.min(1, dt * 8);

}


// ============================================================
// 12. NPC MOVEMENT
// ============================================================

function moveNPCToward(
    npc,
    target,
    dt
) {

    const position = npc.model.position;

    const dx = target.x - position.x;

    const dz = target.z - position.z;

    const distance = Math.hypot(dx, dz);

    if (distance < 0.5) {

        return false;

    }

    const step = Math.min(
        distance,
        npc.speed * dt
    );

    position.x +=
        dx / distance * step;

    position.z +=
        dz / distance * step;

    faceNPCDirection(
        npc,
        target,
        dt
    );

    return true;

}


// ============================================================
// 13. NPC WALKING ANIMATION
// ============================================================

function animateNPC(
    npc,
    dt,
    moving
) {

    const userData =
        npc.model.userData;

    if (!userData) return;

    if (moving) {

        npc.walkingTime += dt * 8;

    }

    const swing = moving
        ? Math.sin(npc.walkingTime) * 0.55
        : 0;

    if (userData.leftLegPivot) {

        userData.leftLegPivot.rotation.x = swing;

    }

    if (userData.rightLegPivot) {

        userData.rightLegPivot.rotation.x = -swing;

    }

    if (userData.leftArmPivot) {

        userData.leftArmPivot.rotation.x =
            -swing * 0.7;

    }

    if (userData.rightArmPivot) {

        userData.rightArmPivot.rotation.x =
            swing * 0.7;

    }

}


// ============================================================
// 14. PLAYER DAMAGE
// ============================================================

function damagePlayer(amount) {

    if (!gameplayActive()) {

        return;

    }

    const damage = Math.max(
        1,
        Math.floor(nonNegative(amount))
    );

    player.health = Math.max(
        0,
        player.health - damage
    );

    createDamageEffect(
        playerRig.root.position,
        damage,
        0xff4d5a
    );

    if (player.health <= 0) {

        playerDied();

    }

    if (typeof updateHUD === "function") {

        updateHUD();

    }

}


// ============================================================
// 15. PLAYER DEATH
// ============================================================

function playerDied() {

    if (!player) return;

    player.health = maxHealth();

    player.energy = maxEnergy();

    playerVelocityY = 0;

    playerFlying = false;

    flying = false;

    // Respawn on the starting island.

    player.x = PLAYER_START_X;

    player.y = PLAYER_START_HEIGHT;

    player.z = PLAYER_START_Z;

    player.lastIsland = "jungle";

    if (playerRig) {

        playerRig.root.position.set(

            player.x,

            player.y,

            player.z

        );

    }

    saveGame();

    toast(
        "💔 You were defeated! Respawned on Jungle Island."
    );

}


// ============================================================
// 16. NPC ATTACK
// ============================================================

function enemyAttackPlayer(npc) {

    if (!npc.alive) return;

    if (
        distanceToPlayer(
            npc.model.position
        ) > NPC_ATTACK_DISTANCE
    ) {

        return;

    }

    npc.attackTimer = NPC_ATTACK_COOLDOWN;

    const damage = npc.def.damage;

    damagePlayer(damage);

    createCombatBurst(
        npc.model.position,
        0xff5151,
        5
    );

}


// ============================================================
// 17. UPDATE NPC AI
// ============================================================

function updateNPCs(dt) {

    if (!gameplayActive()) return;

    if (!npcWorldInitialized) {

        initializeNPCWorld();

        return;

    }

    const now = Date.now();

    for (const npc of mobs) {

        if (!npc.alive) {

            if (now >= npc.respawnAt) {

                respawnNPC(npc);

            }

            continue;

        }

        const playerDistance = distanceToPlayer(
            npc.model.position
        );

        const homeDistance = npc.model.position.distanceTo(
            npc.home
        );

        let moving = false;

        npc.attackTimer = Math.max(
            0,
            npc.attackTimer - dt
        );

        // NPCs only chase players who are close.

        if (
            playerDistance <= NPC_CHASE_DISTANCE &&
            homeDistance <= NPC_RETURN_DISTANCE
        ) {

            if (
                playerDistance > NPC_ATTACK_DISTANCE * 0.75
            ) {

                moving = moveNPCToward(
                    npc,
                    playerRig.root.position,
                    dt
                );

            }

            if (
                playerDistance <= NPC_ATTACK_DISTANCE &&
                npc.attackTimer <= 0
            ) {

                enemyAttackPlayer(npc);

            }

        } else if (homeDistance > 1) {

            // Return to original spawn location.

            moving = moveNPCToward(
                npc,
                npc.home,
                dt
            );

        }

        animateNPC(
            npc,
            dt,
            moving
        );

        if (npc.healthBar) {

            npc.healthBar.lookAt(
                camera.position
            );

        }

    }

}


// ============================================================
// 18. NPC RESPAWN
// ============================================================

function respawnNPC(npc) {

    npc.alive = true;

    npc.hp = npc.maxHp;

    npc.attackTimer = 1;

    npc.model.visible = true;

    npc.model.position.copy(
        npc.home
    );

    npc.model.rotation.set(
        0,
        0,
        0
    );

    updateNPCHealthBar(npc);

}


// ============================================================
// 19. NPC DAMAGE
// ============================================================

function damageNPC(
    npc,
    amount
) {

    if (!npc || !npc.alive) {

        return false;

    }

    const damage = Math.max(
        1,
        Math.floor(nonNegative(amount))
    );

    npc.hp = Math.max(
        0,
        npc.hp - damage
    );

    npc.lastHitAt = Date.now();

    createDamageEffect(
        npc.model.position,
        damage,
        0xffe47a
    );

    updateNPCHealthBar(npc);

    if (npc.hp <= 0) {

        defeatNPC(npc);

    }

    return true;

}


// ============================================================
// 20. NPC DEFEAT REWARDS
// ============================================================

function defeatNPC(npc) {

    if (!npc.alive) return;

    npc.alive = false;

    npc.hp = 0;

    npc.model.visible = false;

    npc.respawnAt =
        Date.now() + NPC_RESPAWN_TIME;

    const mob = npc.def;

    gainXP(mob.xp);

    gainMoney(mob.money);

    recordNPCDefeat(mob.id);

    // Different mob types have different drops.

    if (
        mob.item &&
        Math.random() < MOB_DROP_CHANCE
    ) {

        giveMobItem(mob.item, 1);

    }

    createCombatBurst(
        npc.model.position,
        mob.color,
        npc.isBoss ? 18 : 9
    );

    if (npc.isBoss) {

        toast(
            "👑 BOSS DEFEATED: " +
            mob.name +
            "!"
        );

    }

    saveGame();

}


// ============================================================
// 21. MOB ITEM DROPS
// ============================================================

function giveMobItem(
    itemName,
    amount = 1
) {

    if (!player) return;

    if (!player.items ||
        typeof player.items !== "object") {

        player.items = {};

    }

    const quantity = Math.max(
        1,
        Math.floor(amount)
    );

    player.items[itemName] =
        safeInteger(player.items[itemName]) +
        quantity;

    toast(
        "🎁 Obtained " +
        itemName +
        " x" +
        quantity
    );

    saveGame();

}


// ============================================================
// 22. WEAPON DAMAGE
// ============================================================

function calculateWeaponDamage() {

    if (!player) return 0;

    const weapon = findWeapon(
        player.weapon
    ) || findWeapon("karate");

    if (!weapon) return 0;

    let damage = weapon.damage;

    let statLevel = 0;

    if (weapon.type === "gun") {

        statLevel = player.stats.gun;

    } else if (weapon.category === "sword") {

        statLevel = player.stats.sword;

    } else {

        statLevel = player.stats.melee;

    }

    damage *= (
        1 + statLevel * 0.012
    );

    damage *= damageMultiplier();

    return Math.max(
        1,
        Math.floor(damage)
    );

}


// ============================================================
// 23. FIND ATTACK TARGETS
// ============================================================

function findAttackTargets(range) {

    if (!gameplayActive()) {

        return [];

    }

    const origin = playerRig.root.position;

    const facing = new THREE.Vector3(

        -Math.sin(playerRig.root.rotation.y),

        0,

        -Math.cos(playerRig.root.rotation.y)

    );

    const targets = [];

    for (const npc of mobs) {

        if (!npc.alive) continue;

        const difference = npc.model.position
            .clone()
            .sub(origin);

        difference.y = 0;

        const distance = difference.length();

        if (distance > range) {

            continue;

        }

        const direction = difference.normalize();

        const dot = direction.dot(
            facing
        );

        // Melee attacks hit a wide forward arc.
        // Guns require more accurate aiming.

        const weapon = findWeapon(
            player.weapon
        );

        const minimumDot =
            weapon?.type === "gun"
                ? 0.75
                : 0.1;

        if (dot >= minimumDot) {

            targets.push({

                npc,

                distance,

                dot

            });

        }

    }

    targets.sort(
        (a, b) => a.distance - b.distance
    );

    return targets;

}


// ============================================================
// 24. MAIN ATTACK
// ============================================================

function attack() {

    if (!gameplayActive()) return;

    const now = performance.now() / 1000;

    if (
        now - lastAttack <
        PLAYER_ATTACK_COOLDOWN
    ) {

        return;

    }

    lastAttack = now;

    const weapon = findWeapon(
        player.weapon
    ) || findWeapon("karate");

    if (!weapon) return;

    playAttackAnimation();

    const damage = calculateWeaponDamage();

    const targets = findAttackTargets(
        weapon.range
    );

    const maxTargets =
        weapon.type === "gun"
            ? 1
            : 3;

    let hits = 0;

    for (const entry of targets) {

        if (hits >= maxTargets) {

            break;

        }

        damageNPC(
            entry.npc,
            damage
        );

        hits++;

    }

    const attackPosition =
        playerRig.root.position.clone();

    const forward = new THREE.Vector3(

        -Math.sin(playerRig.root.rotation.y),

        0,

        -Math.cos(playerRig.root.rotation.y)

    );

    attackPosition.addScaledVector(
        forward,
        6
    );

    attackPosition.y += 5;

    const color =
        weapon.color !== undefined
            ? weapon.color
            : weapon.type === "gun"
                ? 0xffdb66
                : 0x54d8ff;

    createCombatBurst(
        attackPosition,
        color,
        weapon.type === "gun" ? 7 : 11
    );

}


// ============================================================
// 25. SPECIAL WEAPON ABILITY
// ============================================================

function useSpecialAbility() {

    if (!gameplayActive()) return;

    const now = performance.now() / 1000;

    if (now - lastSpecial < 8) {

        toast("Ability is cooling down!");

        return;

    }

    const weapon = findWeapon(
        player.weapon
    );

    if (!weapon) return;

    lastSpecial = now;

    const damage = Math.floor(
        calculateWeaponDamage() * 1.8
    );

    const range = Math.max(
        15,
        weapon.range * 1.25
    );

    const targets = findAttackTargets(
        range
    );

    for (const entry of targets.slice(0, 6)) {

        damageNPC(
            entry.npc,
            damage
        );

    }

    createCombatBurst(
        playerRig.root.position,
        weapon.color || 0x48dfff,
        28
    );

    playAttackAnimation();

    toast(
        "✨ " +
        (weapon.ability || "Special Attack") +
        "!"
    );

}


// ============================================================
// 26. DAMAGE NUMBER EFFECT
// ============================================================

function createDamageEffect(
    position,
    amount,
    color
) {

    if (!scene) return;

    const canvas = document.createElement(
        "canvas"
    );

    canvas.width = 256;
    canvas.height = 128;

    const context = canvas.getContext(
        "2d"
    );

    if (!context) return;

    context.font = "bold 64px Arial";

    context.textAlign = "center";

    context.fillStyle = "#ffffff";

    context.strokeStyle = "#101727";

    context.lineWidth = 9;

    const text = "-" + formatNumber(amount);

    context.strokeText(
        text,
        128,
        82
    );

    context.fillText(
        text,
        128,
        82
    );

    const texture = new THREE.CanvasTexture(
        canvas
    );

    const material = new THREE.SpriteMaterial({

        map:texture,

        transparent:true,

        depthWrite:false

    });

    const sprite = new THREE.Sprite(
        material
    );

    sprite.position.copy(
        position
    );

    sprite.position.y += 11;

    sprite.scale.set(
        10,
        5,
        1
    );

    sprite.material.color.setHex(
        color
    );

    scene.add(sprite);

    effects.push({

        mesh:sprite,

        velocity:new THREE.Vector3(
            0,
            7,
            0
        ),

        lifetime:0.7,

        age:0

    });

}


// ============================================================
// 27. COMBAT PARTICLE BURST
// ============================================================

function createCombatBurst(
    position,
    color,
    count = 12
) {

    if (!scene) return;

    for (let i = 0; i < count; i++) {

        const particle = new THREE.Mesh(

            new THREE.SphereGeometry(
                0.35,
                6,
                4
            ),

            new THREE.MeshBasicMaterial({

                color:color,

                transparent:true,

                opacity:0.9

            })

        );

        particle.position.copy(
            position
        );

        particle.position.y += 4;

        scene.add(particle);

        const angle =
            Math.random() * Math.PI * 2;

        const speed =
            5 + Math.random() * 9;

        effects.push({

            mesh:particle,

            velocity:new THREE.Vector3(

                Math.cos(angle) * speed,

                5 + Math.random() * 8,

                Math.sin(angle) * speed

            ),

            lifetime:0.5 + Math.random() * 0.4,

            age:0

        });

    }

}


// ============================================================
// 28. DASH VISUAL EFFECT
// ============================================================

function makeDashEffect() {

    if (!gameplayActive()) return;

    const position =
        playerRig.root.position.clone();

    for (let i = 0; i < 14; i++) {

        const offset = new THREE.Vector3(

            (Math.random() - 0.5) * 5,

            Math.random() * 8,

            (Math.random() - 0.5) * 5

        );

        const mesh = makeSphere(
            0.25 + Math.random() * 0.5,
            0x58dfff,
            position.x + offset.x,
            position.y + offset.y,
            position.z + offset.z
        );

        effects.push({

            mesh,

            velocity:new THREE.Vector3(

                (Math.random() - 0.5) * 3,

                Math.random() * 4,

                (Math.random() - 0.5) * 3

            ),

            lifetime:0.3,

            age:0

        });

    }

}


// ============================================================
// 29. UPDATE EFFECTS
// ============================================================

function updateEffects(dt) {

    for (let i = effects.length - 1; i >= 0; i--) {

        const effect = effects[i];

        effect.age += dt;

        effect.mesh.position.addScaledVector(
            effect.velocity,
            dt
        );

        effect.velocity.y -= 12 * dt;

        const ratio = Math.max(

            0,

            1 - effect.age / effect.lifetime

        );

        if (effect.mesh.material) {

            effect.mesh.material.opacity = ratio;

        }

        if (effect.age >= effect.lifetime) {

            scene.remove(
                effect.mesh
            );

            if (effect.mesh.geometry) {

                effect.mesh.geometry.dispose();

            }

            if (effect.mesh.material) {

                if (effect.mesh.material.map) {

                    effect.mesh.material.map.dispose();

                }

                effect.mesh.material.dispose();

            }

            effects.splice(i, 1);

        }

    }

}


// ============================================================
// 30. NEAREST QUEST MASTER
// ============================================================

function nearestQuestMaster() {

    if (!gameplayActive()) {

        return null;

    }

    let nearest = null;

    let bestDistance = Infinity;

    for (const master of questMasters) {

        const d = distanceToPlayer(
            master.position
        );

        if (d < bestDistance) {

            nearest = master;

            bestDistance = d;

        }

    }

    if (bestDistance > NPC_INTERACTION_DISTANCE) {

        return null;

    }

    return nearest;

}


// ============================================================
// 31. QUEST MASTER INTERACTION
// ============================================================

function interactWithNearestNPC() {

    const master = nearestQuestMaster();

    if (!master) {

        toast(
            "Move closer to a Quest Master!"
        );

        return;

    }

    activeQuestMaster = master;

    if (
        typeof openQuestSelection === "function"
    ) {

        openQuestSelection(
            master.island
        );

    } else {

        openMenu("quests");

    }

}


// ============================================================
// 32. QUEST SELECTION
// ============================================================

function openQuestSelection(islandId) {

    if (!player) return;

    const quests = getIslandQuests(
        islandId
    );

    if (quests.length === 0) {

        toast("No quests on this island.");

        return;

    }

    activeQuestMaster = questMasters.find(
        master => master.island === islandId
    ) || null;

    // The quest interface is implemented in Part 7.
    // Store the island so its quests can be displayed.

    selectedQuestId = null;

    if (typeof openMenu === "function") {

        openMenu("quests");

    }

}


// ============================================================
// 33. NPC WORLD INITIALIZATION
// ============================================================

function initializeNPCWorld() {

    if (!scene || !worldReady) {

        return;

    }

    // Prevent duplicate NPCs when signing out/in.

    if (
        npcWorldInitialized &&
        npcWorldScene === scene
    ) {

        return;

    }

    if (
        npcWorldInitialized &&
        npcWorldScene !== scene
    ) {

        mobs = [];

        bosses = [];

        questMasters = [];

        npcWorldInitialized = false;

    }

    npcWorldScene = scene;

    createAllEnemies();

    createAllQuestMasters();

    npcWorldInitialized = true;

    console.log(
        "Blox Cars 2.7 NPCs ready:",
        mobs.length,
        "enemies,",
        bosses.length,
        "bosses,",
        questMasters.length,
        "Quest Masters"
    );

}


// ============================================================
// 2. WINTER FUSION SAVE FORMAT
// ============================================================

function ensurePendingFusions() {

    if (!player) {

        return {};

    }

    const saved = player.pendingFusions;

    if (
        saved &&
        typeof saved === "object" &&
        !Array.isArray(saved)
    ) {

        return saved;

    }

    const converted = {};

    if (Array.isArray(saved)) {

        for (const entry of saved) {

            if (!entry ||
                typeof entry !== "object") {

                continue;

            }

            const id =
                entry.id ||
                entry.recipeId ||
                entry.resultId;

            if (!id) continue;

            converted[id] = {

                ...entry,

                kind:
                    entry.kind ||
                    (findCar(id) ? "car" : "weapon"),

                winter:
                    entry.winter !== false,

                startedAt:
                    safeInteger(entry.startedAt) ||
                    Date.now(),

                finishAt:
                    safeInteger(
                        entry.finishAt ||
                        entry.readyAt
                    ) ||
                    Date.now() +
                    WINTER_FUSION_DURATION_MS

            };

        }

    }

    player.pendingFusions = converted;

    return converted;

}


// ============================================================
// 3. WINTER FUSION ITEM LOOKUPS
// ============================================================

function winterFusionResult(recipe) {

    if (!recipe) return null;

    return recipe.kind === "car"
        ? findCar(recipe.id)
        : findWeapon(recipe.id);

}


function winterFusionOwned(recipe) {

    if (!recipe || !player) {

        return [];

    }

    return recipe.kind === "car"
        ? player.ownedCars
        : player.ownedWeapons;

}


function winterFusionMissing(recipe) {

    if (!recipe) {

        return [];

    }

    const owned = winterFusionOwned(recipe);

    const available = [...owned];

    const missing = [];

    for (const ingredient of recipe.parts) {

        const index = available.indexOf(
            ingredient
        );

        if (index === -1) {

            missing.push(ingredient);

        } else {

            available.splice(index, 1);

        }

    }

    return missing;

}


function winterFusionTimeRemaining(id) {

    if (!player) return 0;

    const pending = ensurePendingFusions();

    const entry = pending[id];

    if (!entry) return 0;

    return Math.max(

        0,

        safeInteger(entry.finishAt) -
        Date.now()

    );

}


function winterFusionStatus(recipe) {

    if (!player || !recipe) {

        return "unavailable";

    }

    const result = winterFusionResult(recipe);

    if (!result) {

        return "unavailable";

    }

    const owned = winterFusionOwned(recipe);

    if (owned.includes(recipe.id)) {

        return "owned";

    }

    const pending = ensurePendingFusions();

    if (pending[recipe.id]) {

        return winterFusionTimeRemaining(
            recipe.id
        ) > 0
            ? "fusing"
            : "ready";

    }

    if (player.level < result.level) {

        return "levelLocked";

    }

    if (
        player.snowflakes <
        recipe.snowflakes
    ) {

        return "needSnowflakes";

    }

    if (
        winterFusionMissing(recipe).length > 0
    ) {

        return "needIngredients";

    }

    return "available";

}


// ============================================================
// 4. WINTER MACHINE DISTANCE
// ============================================================

function distanceToWinterMachine() {

    if (!playerRig) {

        return Infinity;

    }

    const position =
        playerRig.root.position;

    return Math.hypot(

        position.x -
        WINTER_MACHINE_POSITION.x,

        position.z -
        WINTER_MACHINE_POSITION.z

    );

}


function nearWinterMachine() {

    return (
        distanceToWinterMachine() <=
        WINTER_MACHINE_INTERACTION_DISTANCE
    );

}


// ============================================================
// 5. WINTER FUSION VALIDATION
// ============================================================

function canStartWinterFusion(id) {

    if (!player || !playing) {

        return {
            success:false,
            message:"Sign in to start fusion."
        };

    }

    const recipe = findFusionRecipe(id);

    if (!recipe) {

        return {
            success:false,
            message:"Fusion recipe not found."
        };

    }

    const result = winterFusionResult(recipe);

    if (!result) {

        return {
            success:false,
            message:"Fusion reward is unavailable."
        };

    }

    if (!nearWinterMachine()) {

        return {
            success:false,
            message:
                "Go to the Winter Fuse Machine on Middle Island."
        };

    }

    if (player.level < result.level) {

        return {
            success:false,
            message:
                "Level " +
                result.level +
                " required."
        };

    }

    const owned = winterFusionOwned(recipe);

    if (owned.includes(recipe.id)) {

        return {
            success:false,
            message:"You already own this fusion!"
        };

    }

    const pending = ensurePendingFusions();

    if (pending[recipe.id]) {

        return {
            success:false,
            message:"This fusion is already running."
        };

    }

    if (
        player.snowflakes <
        recipe.snowflakes
    ) {

        return {
            success:false,
            message:
                "You need " +
                recipe.snowflakes +
                " Snowflakes."
        };

    }

    const missing = winterFusionMissing(
        recipe
    );

    if (missing.length > 0) {

        const names = missing.map(id => {

            const item = findEquipmentById(id);

            return item ? item.name : id;

        });

        return {
            success:false,
            message:
                "Missing: " +
                names.join(", ")
        };

    }

    return {

        success:true,

        recipe,

        result

    };

}


// ============================================================
// 6. START WINTER FUSION
// ============================================================

function startWinterFusion(id) {
    toast("The Winter Event has ended!");
    return false;
    if (!validation.success) {

        toast(validation.message);

        return false;

    }

    const recipe = validation.recipe;

    const item = validation.result;

    const ingredientNames =
        recipe.parts.map(partId => {

            const ingredient =
                findEquipmentById(partId);

            return ingredient
                ? ingredient.name
                : partId;

        });

    const confirmed = confirm(

        "❄️ WINTER FUSION\n\n" +

        "Create: " + item.name + "\n\n" +

        "Ingredients consumed:\n" +

        ingredientNames.join("\n") +

        "\n\nSnowflake Cost: " +
        recipe.snowflakes +

        "\nFusion Time: 5 minutes" +

        "\n\nYour ingredients will be removed permanently." +

        "\n\nStart fusion?"

    );

    if (!confirmed) {

        return false;

    }

    // Validate again after the confirmation dialog.

    const finalCheck = canStartWinterFusion(
        id
    );

    if (!finalCheck.success) {

        toast(finalCheck.message);

        return false;

    }

    const owned = winterFusionOwned(
        recipe
    );

    // Consume both ingredients.

    for (const ingredientId of recipe.parts) {

        const index = owned.indexOf(
            ingredientId
        );

        if (index === -1) {

            // Defensive check: do not charge for an
            // incomplete inventory.

            toast(
                "Fusion cancelled: ingredient missing."
            );

            return false;

        }

        owned.splice(index, 1);

    }

    // Consume Snowflakes.

    player.snowflakes -= recipe.snowflakes;

    // Unequip consumed items.

    if (
        recipe.kind === "car" &&
        recipe.parts.includes(player.car)
    ) {

        player.car = null;

        playerFlying = false;

        flying = false;

        if (
            typeof refreshPlayerAppearance === "function"
        ) {

            refreshPlayerAppearance();

        }

    }

    if (
        recipe.kind === "weapon" &&
        recipe.parts.includes(player.weapon)
    ) {

        player.weapon = "karate";

    }

    // Keep the starting fighting style.

    if (!player.ownedWeapons.includes("karate")) {

        player.ownedWeapons.push("karate");

    }

    const startedAt = Date.now();

    const pending = ensurePendingFusions();

    pending[recipe.id] = {

        id: recipe.id,

        kind: recipe.kind,

        winter: true,

        startedAt: startedAt,

        finishAt:
            startedAt +
            WINTER_FUSION_DURATION_MS,

        snowflakesPaid: recipe.snowflakes,

        ingredients: [...recipe.parts]

    };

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
        "❄️ " +
        item.name +
        " fusion started! Ready in 5 minutes!"
    );

    if (
        typeof refreshMenu === "function"
    ) {

        refreshMenu();

    }

    return true;

}


// ============================================================
// 7. FINISH SAVED FUSIONS
// ============================================================

function finishReadyFusions() {

    if (!player) return [];

    const pending = ensurePendingFusions();

    const completed = [];

    const now = Date.now();

    for (const [id, entry] of Object.entries(
        pending
    )) {

        if (!entry || typeof entry !== "object") {

            continue;

        }

        const finishAt = safeInteger(
            entry.finishAt ||
            entry.readyAt
        );

        if (finishAt > now) {

            continue;

        }

        // Support both Winter Fusion and previously
        // started original-machine fusions.

        let recipe = null;

        if (entry.winter === true) {

            recipe = WINTER_FUSIONS.find(
                item => item.id === id
            );

        } else {

            recipe = FUSIONS.find(
                item => item.id === id
            );

            if (!recipe) {

                recipe = WINTER_FUSIONS.find(
                    item => item.id === id
                );

            }

        }

        if (!recipe) {

            // Keep unknown saved fusions instead of deleting
            // user progress.

            console.warn(
                "Unknown pending fusion:",
                id
            );

            continue;

        }

        const reward = winterFusionResult(
            recipe
        );

        if (!reward) {

            continue;

        }

        const inventory =
            recipe.kind === "car"
                ? player.ownedCars
                : player.ownedWeapons;

        if (!inventory.includes(id)) {

            inventory.push(id);

        }

        delete pending[id];

        ensureAchievements(player);

        if (
            !player.achievements.fusionsEver.includes(id)
        ) {

            player.achievements.fusionsEver.push(
                id
            );

        }

        completed.push(
            reward.name
        );

    }

    if (completed.length > 0) {

        checkTitles();

        saveGame();

        toast(
            "❄️ FUSION COMPLETE: " +
            completed.join(", ")
        );

        if (
            typeof updateHotbar === "function"
        ) {

            updateHotbar();

        }

        if (
            typeof refreshMenu === "function"
        ) {

            refreshMenu();

        }

    }

    return completed;

}


// ============================================================
// 8. WINTER MACHINE 3D MODEL
// ============================================================

function createWinterFusionMachine() {
    return null;

    if (!scene) return null;

    if (
        winterMachineCreated &&
        winterMachineGroup
    ) {

        return winterMachineGroup;

    }

    const middle = findIsland("middle");

    if (!middle) {

        console.error(
            "Middle Island not found."
        );

        return null;

    }

    const group = new THREE.Group();

    group.name = "WinterFusionMachine";

    group.position.set(
        middle.x,
        WORLD_GROUND_LEVEL,
        middle.z
    );

    scene.add(group);

    // Foundation.

    makeCylinder(
        24,
        26,
        4,
        0x385a80,
        0,
        2,
        0,
        group,
        12
    );

    makeCylinder(
        21,
        21,
        2,
        0x57d9ff,
        0,
        5,
        0,
        group,
        12
    );

    // Main machine body.

    makeBox(
        22,
        19,
        16,
        0x1b3c68,
        0,
        16,
        0,
        group
    );

    // Outer frame.

    makeBox(
        24,
        2.5,
        18,
        0x9ceaff,
        0,
        25.8,
        0,
        group
    );

    // Front control panel.

    makeBox(
        16,
        8,
        0.8,
        0x0b1833,
        0,
        15,
        -8.5,
        group
    );

    makeBox(
        13,
        5,
        0.2,
        0x49e5ff,
        0,
        16,
        -9,
        group
    );

    // Two fusion chambers.

    for (const side of [-1, 1]) {

        const chamber = makeCylinder(
            5,
            5,
            13,
            0x8decff,
            side * 7,
            29,
            0,
            group,
            12
        );

        chamber.material = worldMaterial(
            0x8decff,
            {
                transparent:true,
                opacity:0.43,
                metalness:0.25,
                roughness:0.12
            }
        );

        makeCylinder(
            5.5,
            5.5,
            1.7,
            0x285580,
            side * 7,
            35.5,
            0,
            group
        );

    }

    // Floating crystal.

    const crystal = makeCone(
        5,
        12,
        0xb3faff,
        0,
        36,
        0,
        group,
        6
    );

    crystal.material = worldMaterial(
        0x9cecff,
        {
            metalness:0.25,
            roughness:0.08,
            emissive:0x1a93bd,
            emissiveIntensity:0.7
        }
    );

    winterMachineCrystal = crystal;

    // Magical light.

    const light = new THREE.PointLight(
        0x68ddff,
        2,
        100
    );

    light.position.set(
        0,
        32,
        0
    );

    group.add(light);

    winterMachineLight = light;

    // Decorative snowflakes.

    for (let i = 0; i < 8; i++) {

        const angle =
            i / 8 * Math.PI * 2;

        makeSphere(
            1.5,
            0xe8ffff,
            Math.cos(angle) * 29,
            7,
            Math.sin(angle) * 29,
            group
        );

    }

    const plate = makeNameplate(
        "WINTER FUSE",
        1,
        false
    );

    if (plate) {

        plate.position.set(
            0,
            49,
            0
        );

        group.add(plate);

    }

    winterMachine = {

        model:group,

        position:group.position,

        island:"middle"

    };

    winterMachineGroup = group;

    winterMachineCreated = true;

    return group;

}


// ============================================================
// 9. UPDATE WINTER WORLD
// ============================================================

function updateWinterWorld(dt) {

    if (!worldReady || !scene) {

        return;

    }

    if (!winterMachineCreated) {

        createWinterFusionMachine();

    }

    if (winterMachineCrystal) {

        winterMachineRotation += dt;

        winterMachineCrystal.rotation.y +=
            dt * 0.75;

        winterMachineCrystal.position.y =
            36 +
            Math.sin(
                winterMachineRotation * 2
            ) * 1.3;

    }

    if (winterMachineLight) {

        winterMachineLight.intensity =
            1.8 +
            Math.sin(
                performance.now() * 0.002
            ) * 0.3;

    }

    if (performance.now() - lastFusionCheck > 1000) {

        lastFusionCheck = performance.now();

        finishReadyFusions();

        if (
            activeMenuName === "winterFusion" &&
            typeof refreshMenu === "function"
        ) {

            refreshMenu();

        }

    }

}


// ============================================================
// 10. FORMAT COUNTDOWNS
// ============================================================

function formatCountdown(milliseconds) {

    const totalSeconds = Math.max(
        0,
        Math.ceil(milliseconds / 1000)
    );

    const hours = Math.floor(
        totalSeconds / 3600
    );

    const minutes = Math.floor(
        (totalSeconds % 3600) / 60
    );

    const seconds =
        totalSeconds % 60;

    if (hours > 0) {

        return (
            hours +
            "h " +
            String(minutes).padStart(2, "0") +
            "m " +
            String(seconds).padStart(2, "0") +
            "s"
        );

    }

    return (
        minutes +
        "m " +
        String(seconds).padStart(2, "0") +
        "s"
    );

}


// ============================================================
// 11. WINTER FUSION DISPLAY DATA
// ============================================================

function getWinterFusionDisplayData() {

    if (!player) return [];

    return WINTER_FUSIONS.map(recipe => {

        const result = winterFusionResult(
            recipe
        );

        const missing = winterFusionMissing(
            recipe
        );

        return {

            id:recipe.id,

            name:result?.name || recipe.id,

            level:result?.level || 1,

            kind:recipe.kind,

            ingredients:recipe.parts.map(id => {

                const item = findEquipmentById(
                    id
                );

                return item?.name || id;

            }),

            missing:missing,

            snowflakes:recipe.snowflakes,

            status:winterFusionStatus(recipe),

            remaining:winterFusionTimeRemaining(
                recipe.id
            )

        };

    });

}


// ============================================================
// 12. WINTER FUSION MENU HTML
// ============================================================

function winterFusionMenuHTML() {

    if (!player) {

        return "<p>Please sign in.</p>";

    }

    const nearMachine = nearWinterMachine();

    const recipes = getWinterFusionDisplayData();

    const cards = recipes.map(recipe => {

        let statusText = "";

        let buttonDisabled = false;

        switch (recipe.status) {

            case "owned":

                statusText = "✅ OWNED";

                buttonDisabled = true;

                break;

            case "fusing":

                statusText =
                    "⏳ " +
                    formatCountdown(recipe.remaining);

                buttonDisabled = true;

                break;

            case "ready":

                statusText =
                    "🎁 READY TO COLLECT";

                buttonDisabled = true;

                break;

            case "levelLocked":

                statusText =
                    "🔒 Level " +
                    recipe.level +
                    " required";

                buttonDisabled = true;

                break;

            case "needSnowflakes":

                statusText =
                    "❄️ Not enough Snowflakes";

                buttonDisabled = true;

                break;

            case "needIngredients":

                statusText =
                    "🧩 Missing ingredients";

                buttonDisabled = true;

                break;

            default:

                statusText =
                    "✅ Ready to fuse";

        }

        if (!nearMachine) {

            buttonDisabled = true;

        }

        return `

            <div class="fusion-card" style="
                background:#17314d;
                border:1px solid #3a6687;
                padding:16px;
                border-radius:14px;
                margin-bottom:12px;
            ">

                <h3>
                    ${escapeHTML(recipe.name)}
                </h3>

                <p>
                    ⭐ Level ${recipe.level}
                </p>

                <p>
                    🧩 ${recipe.ingredients
                        .map(escapeHTML)
                        .join(" + ")}
                </p>

                <p>
                    ❄️ ${recipe.snowflakes} Snowflakes
                </p>

                <p>
                    ⏱️ 5 minutes
                </p>

                <p>
                    ${escapeHTML(statusText)}
                </p>

                <button
                    type="button"
                    data-action="winterFuse:${escapeHTML(recipe.id)}"
                    ${buttonDisabled ? "disabled" : ""}
                    style="
                        padding:10px 18px;
                        background:${buttonDisabled ? "#526577" : "#159be6"};
                        color:white;
                        border:0;
                        border-radius:10px;
                        cursor:pointer;
                    "
                >
                    ❄️ FUSE
                </button>

            </div>

        `;

    }).join("");

    return `

        <div>

            <h1>
                ❄️ WINTER FUSE MACHINE
            </h1>

            <p>
                📍 Middle Island
            </p>

            <p>
                Your Snowflakes:
                <strong>
                    ${formatNumber(player.snowflakes)}
                </strong>
            </p>

            <p>
                ⏱️ Fusion Time: 5 minutes
            </p>

            <p>
                Ingredients are consumed when a fusion starts.
            </p>

            ${
                nearMachine
                    ? "<p>✅ You are near the machine.</p>"
                    : "<p>⚠️ Travel to Middle Island and stand near the Winter Fuse Machine.</p>"
            }

            ${cards}

        </div>

    `;

}


// ============================================================
// 13. WINTER CALENDAR SAVE DATA
// ============================================================

function getCalendarState() {

    if (!player) return null;

    return ensureWinterCalendar(player);

}


function calendarTimeRemaining() {

    const state = getCalendarState();

    if (!state) {

        return WINTER_CALENDAR_COOLDOWN;

    }

    const lastClaim =
        safeInteger(state.lastClaim);

    if (lastClaim === 0) {

        return 0;

    }

    return Math.max(

        0,

        WINTER_CALENDAR_COOLDOWN -
        (Date.now() - lastClaim)

    );

}


// ============================================================
// 14. RANDOM CALENDAR REWARD
// ============================================================

function pickWeightedReward(rewards) {

    if (!Array.isArray(rewards) ||
        rewards.length === 0) {

        return null;

    }

    const totalWeight = rewards.reduce(
        (total, reward) => {

            return total +
                Math.max(
                    0,
                    Number(
                        reward.chance ??
                        reward.weight ??
                        0
                    )
                );

        },
        0
    );

    if (totalWeight <= 0) {

        return rewards[0];

    }

    let roll = Math.random() * totalWeight;

    for (const reward of rewards) {

        roll -= Math.max(
            0,
            Number(
                reward.chance ??
                reward.weight ??
                0
            )
        );

        if (roll < 0) {

            return reward;

        }

    }

    return rewards[rewards.length - 1];

}


// ============================================================
// 15. RANDOM EQUIPMENT FOR CALENDAR
// ============================================================

function randomCalendarEquipment(
    category = null
) {

    if (!player) return null;

    const available = [

        ...CARS.filter(
            item => !item.fusion
        ),

        ...WEAPONS.filter(
            item => !item.fusion
        )

    ].filter(item => {

        if (player.level < item.level) {

            return false;

        }

        const isCar = Boolean(
            findCar(item.id)
        );

        if (isCar && ownsCar(item.id)) {

            return false;

        }

        if (!isCar && ownsWeapon(item.id)) {

            return false;

        }

        if (!category) return true;

        if (category === "car") {

            return isCar;

        }

        return (
            !isCar &&
            item.category === category
        );

    });

    if (available.length === 0) {

        return null;

    }

    const index = Math.floor(
        Math.random() * available.length
    );

    return available[index];

}


// ============================================================
// 16. CLAIM WINTER CALENDAR
// ============================================================

function claimWinterCalendar() {
    return false;

    if (!player) {

        return false;

    }

    const remaining =
        calendarTimeRemaining();

    if (remaining > 0) {

        toast(
            "🎁 Next Winter reward in " +
            formatCountdown(remaining)
        );

        return false;

    }

    const state = getCalendarState();

    const reward = pickWeightedReward(
        WINTER_REWARDS
    );

    if (!reward) return false;

    let message = "";

    if (reward.type === "snowflakes") {

        const amount = randomBetween(
            reward.minimum,
            reward.maximum
        );

        addSnowflakes(amount);

        message =
            amount + " Snowflakes";

    } else if (reward.type === "money") {

        const amount = randomBetween(
            reward.minimum,
            reward.maximum
        );

        gainMoney(amount);

        message =
            "$" + formatNumber(amount);

    } else if (reward.type === "xp") {

        const amount = randomBetween(
            reward.minimum,
            reward.maximum
        );

        gainXP(amount);

        message =
            formatNumber(amount) + " XP";

    } else {

        const category =
            ["car","sword","gun","fighting"]
                .includes(reward.type)
                ? reward.type
                : null;

        const item = randomCalendarEquipment(
            category
        );

        if (item) {

            const kind =
                findCar(item.id)
                    ? "car"
                    : "weapon";

            if (giveEquipment(item.id, kind)) {

                message = item.name;

            }

        }

        // Fallback when every available item is owned.

        if (!message) {

            addSnowflakes(50);

            message = "50 Snowflakes";

        }

    }

    state.lastClaim = Date.now();

    state.totalClaims++;

    state.history.push({

        claimedAt:state.lastClaim,

        reward:message

    });

    // Keep the history manageable.

    if (state.history.length > 100) {

        state.history =
            state.history.slice(-100);

    }

    saveGame();

    toast(
        "🎁 WINTER REWARD: " +
        message
    );

    if (
        typeof refreshMenu === "function"
    ) {

        refreshMenu();

    }

    return true;

}


// ============================================================
// 17. WINTER CALENDAR MENU
// ============================================================

function winterCalendarMenuHTML() {

    if (!player) {

        return "<p>Sign in first.</p>";

    }

    const state = getCalendarState();

    const remaining =
        calendarTimeRemaining();

    const ready = remaining === 0;

    const recentRewards =
        state.history
            .slice(-5)
            .reverse()
            .map(entry => `

                <li>
                    ${escapeHTML(entry.reward || "Reward")}
                </li>

            `)
            .join("");

    return `

        <div style="text-align:center">

            <h1>
                🎁 WINTER CALENDAR
            </h1>

            <h2>
                ❄️ CLAIM A REWARD EVERY HOUR!
            </h2>

            <p>
                Snowflakes, XP, money, cars,
                swords, guns and fighting styles!
            </p>

            <h2 style="color:#a7efff">

                ${
                    ready
                        ? "✅ REWARD READY!"
                        : "⏰ " + formatCountdown(remaining)
                }

            </h2>

            <button
                type="button"
                data-action="claimWinterCalendar"
                ${ready ? "" : "disabled"}
                style="
                    background:${ready ? "#24a971" : "#526577"};
                    color:white;
                    padding:14px 25px;
                    border:0;
                    border-radius:12px;
                    font-weight:bold;
                "
            >
                🎁 CLAIM REWARD
            </button>

            <p>
                Total Claims:
                ${state.totalClaims}
            </p>

            <h3>
                Recent Rewards
            </h3>

            <ul style="text-align:left">
                ${recentRewards || "<li>No rewards claimed yet.</li>"}
            </ul>

        </div>

    `;

}


// ============================================================
// 19. APPLY GACHA REWARD
// ============================================================

function applySnowflakeGachaReward(reward) {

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
// 20. ROLL SNOWFLAKE GACHA
// ============================================================

function rollSnowflakeGacha() {
    return false;

    if (!player) return false;

    if (
        player.snowflakes <
        SNOWFLAKE_GACHA_PRICE
    ) {

        toast(
            "❄️ You need " +
            SNOWFLAKE_GACHA_PRICE +
            " Snowflakes!"
        );

        return false;

    }

    const reward = pickWeightedReward(
        SNOWFLAKE_GACHA_REWARDS
    );

    if (!reward) return false;

    player.snowflakes -=
        SNOWFLAKE_GACHA_PRICE;

    if (!applySnowflakeGachaReward(reward)) {

        player.snowflakes +=
            SNOWFLAKE_GACHA_PRICE;

        return false;

    }

    saveGame();

    toast(
        "🎰 YOU WON: " +
        reward.name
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
// 21. SNOWFLAKE GACHA MENU
// ============================================================

function snowflakeGachaMenuHTML() {

    if (!player) {

        return "<p>Sign in first.</p>";

    }

    const canRoll =
        player.snowflakes >=
        SNOWFLAKE_GACHA_PRICE;

    return `

        <div style="text-align:center">

            <h1>
                ❄️ SNOWFLAKE GACHA
            </h1>

            <p>
                Spend Snowflakes for a random reward!
            </p>

            <h2>
                ❄️ ${formatNumber(player.snowflakes)}
            </h2>

            <h3>
                🎰 Cost: ${SNOWFLAKE_GACHA_PRICE} Snowflakes
            </h3>

            <button
                type="button"
                data-action="rollSnowflakeGacha"
                ${canRoll ? "" : "disabled"}
                style="
                    background:${canRoll ? "#159be6" : "#526577"};
                    color:white;
                    padding:15px 25px;
                    border:0;
                    border-radius:12px;
                    font-size:18px;
                    font-weight:bold;
                "
            >
                🎰 SPIN
            </button>

            <h3>
                Possible Rewards
            </h3>

            <div style="text-align:left">

                ${
                    SNOWFLAKE_GACHA_REWARDS.map(
                        reward => `

                            <p>
                                ✨ ${escapeHTML(reward.name)}
                            </p>

                        `
                    ).join("")
                }

            </div>

        </div>

    `;

}


// ============================================================
// 22. WINTER FUSION TIME STATUS
// ============================================================

function getPendingWinterFusions() {

    if (!player) return [];

    const pending = ensurePendingFusions();

    return Object.entries(pending)
        .filter(([id, entry]) => {

            return entry &&
                entry.winter === true;

        })
        .map(([id, entry]) => {

            const item = findEquipmentById(
                id
            );

            return {

                id,

                name:item?.name || id,

                startedAt:
                    safeInteger(entry.startedAt),

                finishAt:
                    safeInteger(entry.finishAt),

                remaining:Math.max(
                    0,
                    safeInteger(entry.finishAt) -
                    Date.now()
                )

            };

        });

}


// ============================================================
// 23. WINTER FUSION STATUS CHECK
// ============================================================

function updateWinterFusionTimers() {

    if (!player) return;

    finishReadyFusions();

}


// ============================================================
// 2. MENU HTML HELPERS
// ============================================================

function menuCard(content) {

    return `

        <div style="
            background:#15304b;
            border:1px solid #365d7b;
            border-radius:15px;
            padding:17px;
            margin-bottom:13px;
        ">

            ${content}

        </div>

    `;

}


function menuButton(
    label,
    action,
    color = "#159be6",
    disabled = false
) {

    return `

        <button
            type="button"
            data-action="${escapeHTML(action)}"
            ${disabled ? "disabled" : ""}
            style="
                padding:11px 15px;
                margin:4px;
                background:${disabled ? "#52677a" : color};
                color:white;
                border:0;
                border-radius:10px;
                font-size:14px;
                font-weight:bold;
                cursor:${disabled ? "not-allowed" : "pointer"};
                opacity:${disabled ? "0.65" : "1"};
            "
        >
            ${escapeHTML(label)}
        </button>

    `;

}


function menuHeading(title, subtitle = "") {

    return `

        <div style="
            text-align:center;
            margin-bottom:19px;
        ">

            <h2 style="
                margin:5px 0;
                font-size:26px;
            ">
                ${escapeHTML(title)}
            </h2>

            ${
                subtitle
                    ? `<p style="color:#9fcee5">
                        ${escapeHTML(subtitle)}
                       </p>`
                    : ""
            }

        </div>

    `;

}


function menuGrid(items) {

    return `

        <div style="
            display:grid;
            grid-template-columns:repeat(auto-fit,minmax(210px,1fr));
            gap:12px;
        ">

            ${items.join("")}

        </div>

    `;

}


// ============================================================
// 3. CREATE MENU OVERLAY
// ============================================================

function ensureMenuOverlay() {

    const existing = $("modal");

    if (existing) {

        menuOverlay = existing;

    } else {

        menuOverlay = document.createElement("div");

        menuOverlay.id = "modal";

        document.body.appendChild(
            menuOverlay
        );

    }

    Object.assign(
        menuOverlay.style,
        {
            position:"fixed",
            inset:"0",
            background:"rgba(3,13,28,0.87)",
            zIndex:"10000",
            display:"none",
            alignItems:"center",
            justifyContent:"center",
            padding:"16px",
            boxSizing:"border-box"
        }
    );

    let panel = menuOverlay.querySelector(
        "#bloxMenuPanel"
    );

    if (!panel) {

        panel = document.createElement("div");

        panel.id = "bloxMenuPanel";

        Object.assign(
            panel.style,
            {
                width:"min(950px,100%)",
                maxHeight:"92vh",
                display:"flex",
                flexDirection:"column",
                overflow:"hidden",
                background:"#0b2035",
                color:"white",
                border:"2px solid #269ee8",
                borderRadius:"19px",
                boxShadow:"0 25px 80px rgba(0,0,0,0.5)"
            }
        );

        menuOverlay.appendChild(panel);

    }

    panel.innerHTML = `

        <div style="
            display:flex;
            align-items:center;
            justify-content:space-between;
            padding:13px 18px;
            border-bottom:1px solid #284a64;
            background:#102c48;
            gap:10px;
        ">

            <h2
                id="bloxMenuTitle"
                style="margin:0;font-size:21px;"
            >
                BLOX CARS
            </h2>

            <button
                type="button"
                data-action="closeMenu"
                style="
                    background:#de435d;
                    color:white;
                    border:0;
                    border-radius:10px;
                    padding:11px 16px;
                    cursor:pointer;
                    font-weight:bold;
                "
            >
                ✕ CLOSE
            </button>

        </div>

        <div
            id="bloxMenuContent"
            style="
                overflow-y:auto;
                padding:20px;
                flex:1;
            "
        ></div>

    `;

    menuContentElement =
        $("bloxMenuContent");

    menuTitleElement =
        $("bloxMenuTitle");

    if (!menuListenersInstalled) {

        menuListenersInstalled = true;

        menuOverlay.addEventListener(
            "click",
            event => {

                if (event.target === menuOverlay) {

                    closeMenu();

                    return;

                }

                const button = event.target.closest(
                    "[data-action]"
                );

                if (!button) return;

                event.preventDefault();

                if (button.disabled) return;

                runMenuAction(
                    button.dataset.action
                );

            }
        );

    }

    return menuOverlay;

}


// ============================================================
// 4. OPEN AND CLOSE MENUS
// ============================================================

function openMenu(name) {

    if (!player || !playing) {

        return;

    }

    ensureMenuOverlay();

    activeMenuName = name;

    menuOverlay.classList.remove("hidden");

    menuOverlay.style.display = "flex";

    refreshMenu();

}


function closeMenu() {

    activeMenuName = "";

    if (menuOverlay) {

        menuOverlay.style.display = "none";

        menuOverlay.classList.add("hidden");

    }

}


function menuContent(html, title = "Blox Cars") {

    if (!menuOverlay) {

        ensureMenuOverlay();

    }

    if (menuTitleElement) {

        menuTitleElement.textContent = title;

    }

    if (menuContentElement) {

        menuContentElement.innerHTML = html;

    }

}


function refreshMenu() {

    if (!activeMenuName || !player) {

        return;

    }

    switch (activeMenuName) {

        case "shop":

            renderShopMenu();

            break;

        case "items":

            renderInventoryMenu();

            break;

        case "stats":

            renderStatsMenu();

            break;

        case "quests":

            renderQuestsMenu();

            break;

        case "rebirth":

            renderRebirthMenu();

            break;

        case "titles":

            renderTitlesMenu();

            break;

        case "leaderboards":

            renderLeaderboardMenu();

            break;

        case "travel":

        case "map":

        case "islands":

            renderTravelMenu();

            break;

        case "winterFusion":

            menuContent(
                winterFusionMenuHTML(),
                "❄️ Winter Fuse Machine"
            );

            break;

        case "winterCalendar":

        case "calendar":

            menuContent(
                winterCalendarMenuHTML(),
                "🎁 Winter Calendar"
            );

            break;

        case "snowflakeGacha":

            menuContent(
                snowflakeGachaMenuHTML(),
                "❄️ Snowflake Gacha"
            );

            break;

        case "codes":

            renderCodesMenu();

            break;

        case "candy":

            if (
                typeof renderCandyMenu === "function"
            ) {

                renderCandyMenu();

            } else {

                menuContent(
                    "<p>🍬 Candy Mutation loading...</p>",
                    "🍬 Candy Mutation"
                );

            }

            break;

        default:

            renderMainMenu();

    }

}


// ============================================================
// 5. MAIN MENU
// ============================================================

function renderMainMenu() {

    const buttons = [

        ["🛒 Shop","shop"],

        ["🎒 Items","items"],

        ["📊 Stats","stats"],

        ["📜 Quests","quests"],

        ["🗺️ Islands","travel"],

        ["❄️ Winter Fuse","winterFusion"],

        ["🎁 Winter Calendar","winterCalendar"],

        ["🎰 Snowflake Gacha","snowflakeGacha"],

        ["🍬 Candy Mutation","candy"],

        ["🎟️ Redeem Codes","codes"],

        ["🔄 Rebirth","rebirth"],

        ["🏅 Titles","titles"],

        ["🏆 Leaderboards","leaderboards"]

    ];

    menuContent(

        menuHeading(
            "🚗 BLOX CARS VERSION 2.9",
            "Explore, fight, collect and upgrade!"
        ) +

        menuGrid(
            buttons.map(([label,id]) => {

                return menuCard(

                    menuButton(
                        label,
                        "menu:" + id
                    )

                );

            })
        ),

        "🚗 Blox Cars"

    );

}


// ============================================================
// 6. SHOP CATEGORY BUTTONS
// ============================================================

function shopTabs() {

    const tabs = [

        ["🚗 Cars","car"],

        ["⚔️ Swords","sword"],

        ["🔫 Guns","gun"],

        ["🥊 Fighting Styles","fighting"]

    ];

    return `

        <div style="
            text-align:center;
            margin-bottom:18px;
        ">

            ${
                tabs.map(([label,id]) => {

                    return menuButton(
                        label,
                        "shopCategory:" + id,
                        shopCategory === id
                            ? "#16b18b"
                            : "#23699d"
                    );

                }).join("")
            }

        </div>

    `;

}


// ============================================================
// 7. SHOP ITEM CARD
// ============================================================

function shopItemCard(item, kind) {

    const owned = ownsItem(
        item.id,
        kind
    );

    const locked =
        player.level < item.level;

    const affordable =
        player.money >= item.price;

    let status = "";

    if (owned) {

        status = "✅ OWNED";

    } else if (locked) {

        status =
            "🔒 Level " +
            item.level +
            " required";

    } else if (!affordable) {

        status =
            "💰 Not enough money";

    } else {

        status = "✅ AVAILABLE";

    }

    const details = kind === "car"

        ? `
            <p>🏎️ Speed: ${item.speed}</p>
          `

        : `
            <p>⚔️ Damage: ${formatNumber(item.damage)}</p>
            <p>🎯 Range: ${item.range}</p>
          `;

    return menuCard(`

        <h3 style="margin-top:0">

            ${escapeHTML(item.name)}

        </h3>

        <p>
            ⭐ Level ${item.level}
        </p>

        <p>
            💰 $${formatNumber(item.price)}
        </p>

        ${details}

        ${
            item.ability
                ? `<p>✨ ${escapeHTML(item.ability)}</p>`
                : ""
        }

        <p>
            ${status}
        </p>

        ${
            menuButton(
                owned
                    ? "OWNED"
                    : "BUY",
                "buy:" + kind + ":" + item.id,
                "#17ad86",
                owned || locked || !affordable
            )
        }

    `);

}


// ============================================================
// 8. SHOP MENU
// ============================================================

function renderShopMenu() {

    const kind =
        shopCategory === "car"
            ? "car"
            : "weapon";

    const items = getShopItemsByCategory(
        shopCategory
    );

    items.sort(
        (a,b) => a.level - b.level
    );

    const cards = items.map(
        item => shopItemCard(
            item,
            kind
        )
    );

    menuContent(

        menuHeading(
            "🛒 BLOX CARS SHOP",
            "Purchase vehicles, weapons and fighting styles."
        ) +

        menuCard(`

            <h3>
                💰 Money:
                $${formatNumber(player.money)}
            </h3>

            <h3>
                ⭐ Level:
                ${player.level}
            </h3>

        `) +

        shopTabs() +

        menuGrid(cards),

        "🛒 Shop"

    );

}


// ============================================================
// 9. INVENTORY CATEGORY TABS
// ============================================================

function inventoryTabs() {

    const tabs = [

        ["🎒 All","all"],

        ["🚗 Cars","car"],

        ["⚔️ Swords","sword"],

        ["🔫 Guns","gun"],

        ["🥊 Fighting","fighting"],

        ["🎁 Drops","drops"]

    ];

    return `

        <div style="
            margin-bottom:15px;
            text-align:center;
        ">

            ${
                tabs.map(([label,id]) => {

                    return menuButton(
                        label,
                        "inventoryCategory:" + id,
                        inventoryCategory === id
                            ? "#16b18b"
                            : "#23699d"
                    );

                }).join("")
            }

        </div>

    `;

}


// ============================================================
// 10. INVENTORY EQUIPMENT CARD
// ============================================================

function inventoryEquipmentCard(item, kind) {

    const equipped =
        kind === "car"
            ? player.car === item.id
            : player.weapon === item.id;

    const locked =
        player.level < item.level;

    return menuCard(`

        <h3>
            ${escapeHTML(item.name)}
        </h3>

        <p>
            ⭐ Required Level: ${item.level}
        </p>

        ${
            kind === "car"
                ? `<p>🏎️ Speed: ${item.speed}</p>`
                : `<p>⚔️ Damage: ${formatNumber(item.damage)}</p>`
        }

        <p>
            ${
                equipped
                    ? "✅ EQUIPPED"
                    : locked
                        ? "🔒 LEVEL LOCKED"
                        : "🎒 OWNED"
            }
        </p>

        ${
            menuButton(
                equipped ? "EQUIPPED" : "EQUIP",
                "equip:" + kind + ":" + item.id,
                "#1288da",
                equipped || locked
            )
        }

    `);

}


// ============================================================
// 11. INVENTORY MENU
// ============================================================

function renderInventoryMenu() {

    const cards = [];

    if (
        inventoryCategory === "all" ||
        inventoryCategory === "car"
    ) {

        for (const id of player.ownedCars) {

            const item = findCar(id);

            if (!item) continue;

            cards.push(
                inventoryEquipmentCard(
                    item,
                    "car"
                )
            );

        }

    }

    for (const id of player.ownedWeapons) {

        const item = findWeapon(id);

        if (!item) continue;

        if (
            inventoryCategory !== "all" &&
            inventoryCategory !== item.category
        ) {

            continue;

        }

        cards.push(
            inventoryEquipmentCard(
                item,
                "weapon"
            )
        );

    }

    if (
        inventoryCategory === "all" ||
        inventoryCategory === "drops"
    ) {

        for (const [name,quantity] of Object.entries(
            player.items
        )) {

            cards.push(
                menuCard(`

                    <h3>
                        🎁 ${escapeHTML(name)}
                    </h3>

                    <p>
                        Quantity:
                        ${formatNumber(quantity)}
                    </p>

                `)
            );

        }

    }

    menuContent(

        menuHeading(
            "🎒 MY INVENTORY",
            "Your owned cars, weapons and collected items."
        ) +

        inventoryTabs() +

        (
            cards.length
                ? menuGrid(cards)
                : menuCard(
                    "<p>No items in this category.</p>"
                )
        ),

        "🎒 Items"

    );

}


// ============================================================
// 12. STATS MENU
// ============================================================

function renderStatsMenu() {

    const cards = STAT_CATEGORIES.map(stat => {

        const level =
            safeInteger(player.stats[stat.id]);

        return menuCard(`

            <h3>
                ${stat.icon}
                ${escapeHTML(stat.name)}
            </h3>

            <p>
                Level: ${level}
            </p>

            <p style="color:#b4ccdc">
                ${escapeHTML(stat.description)}
            </p>

            ${
                menuButton(
                    "+1",
                    "stat:" + stat.id + ":1",
                    "#168dd5",
                    player.statPoints < 1
                )
            }

            ${
                menuButton(
                    "+5",
                    "stat:" + stat.id + ":5",
                    "#1587be",
                    player.statPoints < 5
                )
            }

            ${
                menuButton(
                    "+10",
                    "stat:" + stat.id + ":10",
                    "#16846d",
                    player.statPoints < 10
                )
            }

        `);

    });

    menuContent(

        menuHeading(
            "📊 PLAYER STATS",
            "Upgrade your character and vehicles."
        ) +

        menuCard(`

            <h2>
                ⭐ Level ${player.level}
            </h2>

            <h2 style="color:#4df3c6">
                ✨ Available Points:
                ${formatNumber(player.statPoints)}
            </h2>

            <p>
                You earn 3 stat points every level.
            </p>

        `) +

        menuGrid(cards),

        "📊 Stats"

    );

}


// ============================================================
// 13. QUEST CATEGORY FILTER
// ============================================================

function getQuestMenuIsland() {

    if (activeQuestMaster?.island) {

        return activeQuestMaster.island;

    }

    if (questSelectionIsland) {

        return questSelectionIsland;

    }

    const island = currentIsland();

    return island ? island.id : "jungle";

}


// ============================================================
// 14. QUEST CARD
// ============================================================

function questCard(quest) {

    const locked =
        player.level < quest.level;

    const active =
        activeQuestId() === quest.id;

    const currentKills = active
        ? safeInteger(player.quest.kills)
        : 0;

    let status = "";

    if (active) {

        status =
            "📜 ACTIVE: " +
            currentKills +
            "/" +
            quest.requiredKills;

    } else if (locked) {

        status =
            "🔒 LEVEL " +
            quest.level +
            " REQUIRED";

    } else {

        status = "✅ AVAILABLE";

    }

    return menuCard(`

        <h3>
            ${quest.boss ? "👑" : "⚔️"}
            ${escapeHTML(quest.name)}
        </h3>

        <p>
            ⭐ Level ${quest.level}
        </p>

        <p>
            🎯 Defeat
            ${quest.requiredKills}
            ${escapeHTML(
                findMob(quest.mobId)?.name ||
                "enemies"
            )}
        </p>

        <p>
            ✨ XP:
            ${formatNumber(quest.xp)}
        </p>

        <p>
            💰 Money:
            $${formatNumber(quest.money)}
        </p>

        <p>
            ${status}
        </p>

        ${
            menuButton(
                active ? "ACTIVE" : "ACCEPT QUEST",
                "quest:" + quest.id,
                "#169c78",
                locked || active
            )
        }

    `);

}


// ============================================================
// 15. QUEST MENU
// ============================================================

function renderQuestsMenu() {

    const islandId = getQuestMenuIsland();

    const island = findIsland(
        islandId
    );

    const quests = getIslandQuests(
        islandId
    );

    let activeQuestHTML = "";

    if (player.quest) {

        const active = findQuest(
            activeQuestId()
        );

        if (active) {

            activeQuestHTML = menuCard(`

                <h3>
                    📜 ACTIVE QUEST
                </h3>

                <p>
                    ${escapeHTML(active.name)}
                </p>

                <p>
                    🎯 ${safeInteger(player.quest.kills)}
                    /${active.requiredKills}
                </p>

                ${
                    menuButton(
                        "ABANDON QUEST",
                        "abandonQuest",
                        "#cf4961"
                    )
                }

            `);

        }

    }

    const tabs = ISLANDS
        .filter(item => !item.peaceful)
        .map(item => {

            return menuButton(
                item.name,
                "questIsland:" + item.id,
                item.id === islandId
                    ? "#159b76"
                    : "#23699d"
            );

        }).join("");

    menuContent(

        menuHeading(
            "📜 QUEST MASTER",
            island?.name || "Choose your quest"
        ) +

        activeQuestHTML +

        menuCard(`

            <h3>
                Select Island
            </h3>

            ${tabs}

        `) +

        menuGrid(
            quests.map(questCard)
        ),

        "📜 Quests"

    );

}


// ============================================================
// 16. REBIRTH MENU
// ============================================================

function renderRebirthMenu() {

    const requirement =
        nextRebirthRequirement();

    if (!requirement) {

        menuContent(

            menuHeading(
                "🔄 REBIRTH MASTER",
                "Maximum rebirth completed!"
            ) +

            menuCard(`

                <h2>
                    🏆 15 / 15 REBIRTHS
                </h2>

                <p>
                    ❤️ Permanent Health Bonus:
                    +150%
                </p>

                <p>
                    ⚔️ Permanent Damage Bonus:
                    +150%
                </p>

            `),

            "🔄 Rebirth"

        );

        return;

    }

    const levelReady =
        player.level >= requirement.level;

    const moneyReady =
        player.money >= requirement.money;

    menuContent(

        menuHeading(
            "🔄 REBIRTH MASTER",
            "Reset progress to become permanently stronger."
        ) +

        menuCard(`

            <h2>
                Rebirth:
                ${player.rebirths}
                /${MAX_REBIRTHS}
            </h2>

            <h3>
                Next Rebirth:
                ${player.rebirths + 1}
            </h3>

            <p>
                ${levelReady ? "✅" : "❌"}
                Required Level:
                ${requirement.level}
            </p>

            <p>
                ${moneyReady ? "✅" : "❌"}
                Required Money:
                $${formatNumber(requirement.money)}
            </p>

            <p>
                ❤️ Health Bonus:
                +${player.rebirths * 10}%
            </p>

            <p>
                ⚔️ Damage Bonus:
                +${player.rebirths * 10}%
            </p>

            <p>
                Rebirth resets gameplay progress.
                Permanent rebirth bonuses remain.
            </p>

            ${
                menuButton(
                    "🔄 REBIRTH NOW",
                    "performRebirth",
                    "#a46bff",
                    !canRebirth()
                )
            }

        `),

        "🔄 Rebirth"

    );

}


// ============================================================
// 17. TITLES MENU
// ============================================================

function renderTitlesMenu() {

    checkTitles();

    const cards = TITLES.map(title => {

        const unlocked = hasTitle(
            title.id
        );

        const equipped =
            player.achievements.equippedTitle ===
            title.id;

        return menuCard(`

            <h3>
                🏅 ${escapeHTML(title.name)}
            </h3>

            <p>
                ${escapeHTML(title.description)}
            </p>

            <p>
                ${
                    unlocked
                        ? "✅ UNLOCKED"
                        : "🔒 LOCKED"
                }
            </p>

            ${
                menuButton(
                    equipped ? "EQUIPPED" : "EQUIP TITLE",
                    "title:" + title.id,
                    "#a477ed",
                    !unlocked || equipped
                )
            }

        `);

    });

    menuContent(

        menuHeading(
            "🏅 PLAYER TITLES",
            "Unlock titles by completing challenges."
        ) +

        menuCard(`

            <h3>
                Equipped:
                ${
                    escapeHTML(
                        TITLES.find(
                            title =>
                                title.id ===
                                player.achievements.equippedTitle
                        )?.name || "None"
                    )
                }
            </h3>

            ${
                menuButton(
                    "REMOVE TITLE",
                    "removeTitle",
                    "#c64b63",
                    !player.achievements.equippedTitle
                )
            }

        `) +

        menuGrid(cards),

        "🏅 Titles"

    );

}


// ============================================================
// 18. LEADERBOARD DATA
// ============================================================

// Browser-only accounts are displayed here.
// This is not an online global leaderboard.

function getLeaderboardEntries(category) {

    const definition = LEADERBOARD_CATEGORIES.find(
        item => item.id === category
    );

    if (!definition) {

        return [];

    }

    return Object.entries(accounts)
        .map(([username,account]) => {

            const save = account?.save || {};

            return {

                username,

                value:safeNumber(
                    save[definition.field]
                )

            };

        })
        .sort(
            (a,b) => b.value - a.value
        )
        .slice(0, 50);

}


// ============================================================
// 19. LEADERBOARD MENU
// ============================================================

function renderLeaderboardMenu() {

    const category =
        LEADERBOARD_CATEGORIES.find(
            item => item.id === leaderboardCategory
        ) || LEADERBOARD_CATEGORIES[0];

    const tabs =
        LEADERBOARD_CATEGORIES.map(item => {

            return menuButton(
                item.icon + " " + item.name,
                "leaderboardCategory:" + item.id,
                item.id === leaderboardCategory
                    ? "#15aa84"
                    : "#226b9e"
            );

        }).join("");

    const entries = getLeaderboardEntries(
        category.id
    );

    const rows = entries.map(
        (entry,index) => {

            return `

                <tr>

                    <td style="padding:12px">
                        #${index + 1}
                    </td>

                    <td style="padding:12px">
                        ${escapeHTML(entry.username)}
                    </td>

                    <td style="padding:12px;text-align:right">
                        ${formatNumber(entry.value)}
                    </td>

                </tr>

            `;

        }
    ).join("");

    menuContent(

        menuHeading(
            "🏆 LEADERBOARDS",
            "Rankings for accounts saved in this browser."
        ) +

        menuCard(tabs) +

        menuCard(`

            <h2>
                ${category.icon}
                ${escapeHTML(category.name)}
            </h2>

            <table style="
                width:100%;
                border-collapse:collapse;
            ">

                <thead>

                    <tr style="background:#204363">

                        <th style="padding:12px">
                            Rank
                        </th>

                        <th style="padding:12px">
                            Player
                        </th>

                        <th style="padding:12px;text-align:right">
                            Score
                        </th>

                    </tr>

                </thead>

                <tbody>

                    ${rows}

                </tbody>

            </table>

        `),

        "🏆 Leaderboards"

    );

}


// ============================================================
// 20. ISLAND TRAVEL MENU
// ============================================================

function renderTravelMenu() {

    const cards = ISLANDS.map(
        island => {

            const locked =
                player.level < island.level;

            const current =
                currentIsland()?.id === island.id;

            return menuCard(`

                <h3>
                    🏝️ ${escapeHTML(island.name)}
                </h3>

                <p>
                    ⭐ Required Level:
                    ${island.level}
                </p>

                <p>
                    ${
                        locked
                            ? "🔒 LOCKED"
                            : current
                                ? "📍 CURRENT ISLAND"
                                : "✅ UNLOCKED"
                    }
                </p>

                ${
                    island.peaceful
                        ? "<p>☃️ Peaceful Winter Hub</p>"
                        : ""
                }

                ${
                    island.hasWinterFusion
                        ? "<p>❄️ Winter Fuse Machine</p>"
                        : ""
                }

                ${
                    menuButton(
                        current
                            ? "YOU ARE HERE"
                            : "TRAVEL",
                        "travel:" + island.id,
                        "#157fbd",
                        locked || current
                    )
                }

            `);

        }
    );

    menuContent(

        menuHeading(
            "🗺️ ISLAND TRAVEL",
            "Explore all 11 islands."
        ) +

        menuGrid(cards),

        "🗺️ Islands"

    );

}


// ============================================================
// 21. REDEEM CODE MENU
// ============================================================

function renderCodesMenu() {

    menuContent(

        menuHeading(
            "🎟️ REDEEM CODES",
            "Each code can be used once per account."
        ) +

        menuCard(`

            <h3>
                Enter Your Code
            </h3>

            <input
                id="bloxRedeemInput"
                type="text"
                autocomplete="off"
                placeholder="Enter code here"
                maxlength="40"
                style="
                    display:block;
                    box-sizing:border-box;
                    width:100%;
                    padding:13px;
                    border-radius:10px;
                    border:1px solid #4d7999;
                    background:#071b2e;
                    color:white;
                    font-size:16px;
                    margin-bottom:12px;
                "
            >

            ${
                menuButton(
                    "🎁 REDEEM",
                    "redeemCode",
                    "#14a879"
                )
            }

            <p>
                Codes are not case-sensitive.
            </p>

        `),

        "🎟️ Redeem Codes"

    );

}


// ============================================================
// 22. MENU ACTION ROUTER
// ============================================================

function runMenuAction(action) {

    if (!player || !action) {

        return;

    }

    if (action === "closeMenu") {

        closeMenu();

        return;

    }

    if (action === "claimWinterCalendar") {

        claimWinterCalendar();

        refreshMenu();

        return;

    }

    if (action === "rollSnowflakeGacha") {

        rollSnowflakeGacha();

        refreshMenu();

        return;

    }

    if (action === "abandonQuest") {

        abandonQuest();

        refreshMenu();

        return;

    }

    if (action === "performRebirth") {

        performRebirth();

        refreshMenu();

        return;

    }

    if (action === "removeTitle") {

        equipTitle(null);

        refreshMenu();

        return;

    }

    if (action === "redeemCode") {

        const input = $("bloxRedeemInput");

        if (!input) {

            return;

        }

        const result = redeemCode(
            input.value
        );

        toast(result.message);

        if (result.success) {

            input.value = "";

        }

        return;

    }

    if (
        action === "rollCandyWheel" &&
        typeof rollCandyWheel === "function"
    ) {

        rollCandyWheel();

        refreshMenu();

        return;

    }

    const parts = action.split(":");

    const type = parts[0];

    if (type === "menu") {

        openMenu(parts[1]);

        return;

    }

    if (type === "shopCategory") {

        shopCategory = parts[1];

        refreshMenu();

        return;

    }

    if (type === "inventoryCategory") {

        inventoryCategory = parts[1];

        refreshMenu();

        return;

    }

    if (type === "leaderboardCategory") {

        leaderboardCategory = parts[1];

        refreshMenu();

        return;

    }

    if (type === "questIsland") {

        questSelectionIsland = parts[1];

        activeQuestMaster = null;

        refreshMenu();

        return;

    }

    if (type === "buy") {

        buyEquipment(
            parts[2],
            parts[1]
        );

        refreshMenu();

        updateHUD();

        updateHotbar();

        return;

    }

    if (type === "equip") {

        if (parts[1] === "car") {

            equipCar(parts[2]);

        } else {

            equipWeapon(parts[2]);

        }

        refreshMenu();

        updateHotbar();

        return;

    }

    if (type === "stat") {

        addStat(
            parts[1],
            Number(parts[2]) || 1
        );

        refreshMenu();

        return;

    }

    if (type === "quest") {

        startQuest(parts[1]);

        refreshMenu();

        updateQuestDisplay();

        return;

    }

    if (type === "title") {

        equipTitle(parts[1]);

        refreshMenu();

        return;

    }

    if (type === "travel") {

        if (
            teleportPlayerToIsland(
                parts[1]
            )
        ) {

            closeMenu();

        }

        return;

    }

    if (type === "winterFuse") {

        startWinterFusion(
            parts[1]
        );

        refreshMenu();

        return;

    }

    console.warn(
        "Unknown menu action:",
        action
    );

}


// ============================================================
// 23. HUD TEXT HELPERS
// ============================================================

function setText(id, text) {

    const element = $(id);

    if (element) {

        element.textContent = String(text);

    }

}


function setBar(id, ratio) {

    const element = $(id);

    if (!element) return;

    const percent = clampNumber(
        ratio * 100,
        0,
        100
    );

    element.style.width =
        percent + "%";

}


// ============================================================
// 24. HUD UPDATE
// ============================================================

function updateHUD() {

    if (!player || !playing) {

        return;

    }

    setText(
        "playerName",
        player.username
    );

    setText(
        "level",
        "Level " +
        player.level +
        " / " +
        MAX_LEVEL
    );

    setText(
        "money",
        "$" +
        formatNumber(player.money)
    );

    setText(
        "flakes",
        formatNumber(player.snowflakes)
    );

    setText(
        "candyCoins",
        formatNumber(player.candyCoins)
    );

    setText(
        "bloodrotCoins",
        formatNumber(player.bloodrotCoins)
    );

    setText(
        "rebirth",
        player.rebirths +
        " / " +
        MAX_REBIRTHS
    );

    const equippedTitle =
        TITLES.find(
            item =>
                item.id ===
                player.achievements?.equippedTitle
        );

    setText(
        "equippedTitle",
        equippedTitle
            ? equippedTitle.name
            : "No Title"
    );

    // HEALTH

    const healthMax = maxHealth();

    const health = clampNumber(
        player.health,
        0,
        healthMax
    );

    setText(
        "hpText",
        Math.floor(health) +
        " / " +
        healthMax
    );

    setBar(
        "hpFill",
        health / Math.max(1, healthMax)
    );

    // ENERGY

    const energyMax = maxEnergy();

    const energy = clampNumber(
        player.energy,
        0,
        energyMax
    );

    setText(
        "energyText",
        Math.floor(energy) +
        " / " +
        energyMax
    );

    setBar(
        "energyFill",
        energy / Math.max(1, energyMax)
    );

    // XP

    const requiredXP = xpNeeded();

    const xp = player.level >= MAX_LEVEL
        ? requiredXP
        : player.xp;

    setText(
        "xpText",
        player.level >= MAX_LEVEL
            ? "MAX LEVEL"
            : formatNumber(xp) +
              " / " +
              formatNumber(requiredXP)
    );

    setBar(
        "xpFill",
        xp / Math.max(1, requiredXP)
    );

}


// ============================================================
// 25. HOTBAR
// ============================================================

function buildHotbarSlots() {

    if (!player) {

        return [];

    }

    const slots = [];

    const weapon = findWeapon(
        player.weapon
    );

    const car = findCar(
        player.car
    );

    if (weapon) {

        slots.push({

            id:weapon.id,

            name:weapon.name,

            kind:"weapon"

        });

    }

    if (car) {

        slots.push({

            id:car.id,

            name:car.name,

            kind:"car"

        });

    }

    // Add other owned equipment.

    for (const id of player.ownedWeapons) {

        if (
            slots.length >= 9
        ) {

            break;

        }

        if (
            slots.some(
                slot => slot.id === id
            )
        ) {

            continue;

        }

        const item = findWeapon(id);

        if (!item) continue;

        slots.push({

            id,

            name:item.name,

            kind:"weapon"

        });

    }

    for (const id of player.ownedCars) {

        if (slots.length >= 9) {

            break;

        }

        if (
            slots.some(
                slot => slot.id === id
            )
        ) {

            continue;

        }

        const item = findCar(id);

        if (!item) continue;

        slots.push({

            id,

            name:item.name,

            kind:"car"

        });

    }

    return slots;

}
