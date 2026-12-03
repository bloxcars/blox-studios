// Blox Cars — original script 2, function declarations.

// Load in the order specified in index.html.

// ============================================================

// 179. FIND ANY EXPANSION EQUIPMENT

// ============================================================

function bloxV31FindEquipment(id) {

    return BLOX_V31_ALL_EQUIPMENT.find(

        equipment => equipment.id === id

    ) || null;

}

// ============================================================

// 180. GET EQUIPMENT CATEGORY

// ============================================================

function bloxV31EquipmentCategory(id) {

    const item = bloxV31FindEquipment(id);

    if (!item) {

        return null;

    }

    return item.category || "car";

}

// ============================================================

// 181. GET EQUIPMENT INVENTORY TYPE

// ============================================================

function bloxV31EquipmentKind(id) {

    const item = bloxV31FindEquipment(id);

    if (!item) {

        return null;

    }

    return BLOX_V31_CARS.some(

        car => car.id === id

    ) ? "car" : "weapon";

}

// ============================================================

// 182. CHECK EXPANSION EQUIPMENT OWNERSHIP

// ============================================================

function bloxV31OwnsEquipment(id) {

    if (

        typeof player === "undefined" ||

        !player

    ) {

        return false;

    }

    const kind = bloxV31EquipmentKind(id);

    if (kind === "car") {

        return (

            Array.isArray(player.ownedCars) &&

            player.ownedCars.includes(id)

        );

    }

    if (kind === "weapon") {

        return (

            Array.isArray(player.ownedWeapons) &&

            player.ownedWeapons.includes(id)

        );

    }

    return false;

}

// ============================================================

// 183. CHECK ALL EXPANSION PURCHASE REQUIREMENTS

// ============================================================

function bloxV31CanPurchaseEquipment(id) {

    const category = bloxV31EquipmentCategory(id);

    switch (category) {

        case "car":

            return bloxV31CanPurchaseCar(id);

        case "sword":

            return bloxV31CanPurchaseSword(id);

        case "gun":

            return bloxV31CanPurchaseGun(id);

        case "fighting":

            return bloxV31CanPurchaseStyle(id);

        default:

            return {

                success: false,

                message: "Equipment not found."

            };

    }

}

// ============================================================

// 184. FINAL EQUIPMENT STATISTICS

// ============================================================

function bloxV31AllEquipmentStatistics() {

    return {

        newCars:

            BLOX_V31_CARS.length,

        newSwords:

            BLOX_V31_SWORDS.length,

        newGuns:

            BLOX_V31_GUNS.length,

        newFightingStyles:

            BLOX_V31_STYLES.length,

        totalNewEquipment:

            BLOX_V31_ALL_EQUIPMENT.length,

        totalShopEquipment:

            BLOX_V31_ALL_SHOP_EQUIPMENT.length,

        totalFusionEquipment:

            BLOX_V31_ALL_FUSION_EQUIPMENT.length

    };

}

// ============================================================

// 185. VALIDATE ALL 30 NEW EQUIPMENT

// ============================================================

function bloxV31ValidateAllEquipment() {

    const stats = bloxV31AllEquipmentStatistics();

    const checks = {

        nineCars:

            stats.newCars === 9,

        eightSwords:

            stats.newSwords === 8,

        sevenGuns:

            stats.newGuns === 7,

        sixFightingStyles:

            stats.newFightingStyles === 6,

        thirtyEquipment:

            stats.totalNewEquipment === 30,

        twelveShopEquipment:

            stats.totalShopEquipment === 12,

        eighteenFusionEquipment:

            stats.totalFusionEquipment === 18,

        allShopEquipmentHasPrice:

            BLOX_V31_ALL_SHOP_EQUIPMENT.every(

                item => item.price > 0

            ),

        allFusionEquipmentIsWinter:

            BLOX_V31_ALL_FUSION_EQUIPMENT.every(

                item => item.fusion && item.winter

            ),

        uniqueEquipmentIds:

            new Set(

                BLOX_V31_ALL_EQUIPMENT.map(

                    item => item.id

                )

            ).size === 30

    };

    console.table(checks);

    const success = Object.values(checks).every(Boolean);

    if (success) {

        console.log(

            "All 30 Version 3.1 equipment definitions validated."

        );

    } else {

        console.error(

            "Version 3.1 equipment validation failed."

        );

    }

    return success;

}

// ============================================================

// 186. PREPARE WINTER FUSION RECIPES

//

// Actual recipes will be added in Part 7.

// ============================================================

function bloxV31FusionEquipmentList() {

    return BLOX_V31_ALL_FUSION_EQUIPMENT.map(

        item => ({

            id: item.id,

            name: item.name,

            level: item.level,

            kind: bloxV31EquipmentKind(item.id),

            category: item.category || "car",

            rarity: item.rarity

        })

    );

}

// ============================================================

// 213. FIND NEW FUSION RECIPE

// ============================================================

function bloxV31FindFusionRecipe(id) {

    return BLOX_V31_FUSION_RECIPES.find(

        recipe => recipe.id === id

    ) || null;

}

// ============================================================

// 214. FIND FUSION EQUIPMENT

// ============================================================

function bloxV31FindFusionItem(id, kind) {

    if (kind === "car") {

        return findCar(id);

    }

    return findWeapon(id);

}

// ============================================================

// 216. REGISTER WINTER FUSION RECIPES

// ============================================================

function bloxV31RegisterFusionRecipes() {

    let added = 0;

    for (const recipe of BLOX_V31_FUSION_RECIPES) {

        if (WINTER_FUSIONS.some(

            existing => existing.id === recipe.id

        )) {

            continue;

        }

        const result = bloxV31FindFusionItem(

            recipe.id,

            recipe.kind

        );

        if (!result) {

            console.error(

                "Fusion result missing:",

                recipe.id

            );

            continue;

        }

        const validIngredients = recipe.parts.every(

            id => Boolean(

                bloxV31FindFusionItem(

                    id,

                    recipe.kind

                )

            )

        );

        if (!validIngredients) {

            console.error(

                "Fusion ingredients missing:",

                recipe.id

            );

            continue;

        }

        WINTER_FUSIONS.push(recipe);

        added++;

    }

    console.log(

        "New Winter Fusion recipes registered:",

        added

    );

    console.log(

        "Total Winter Fusion recipes:",

        WINTER_FUSIONS.length

    );

    return added;

}

// ============================================================

// 217. CHECK INGREDIENT OWNERSHIP

// ============================================================

function bloxV31OwnsFusionIngredient(id, kind) {

    if (typeof player === "undefined" || !player) {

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

// 218. GET MISSING FUSION INGREDIENTS

// ============================================================

function bloxV31MissingIngredients(id) {

    const recipe = bloxV31FindFusionRecipe(id);

    if (!recipe) {

        return [];

    }

    return recipe.parts.filter(

        partId => !bloxV31OwnsFusionIngredient(

            partId,

            recipe.kind

        )

    );

}

// ============================================================

// 220. FUSION RECIPE INFORMATION

// ============================================================

function bloxV31FusionInformation(id) {

    const recipe = bloxV31FindFusionRecipe(id);

    if (!recipe) {

        return null;

    }

    const result = bloxV31FindFusionItem(

        recipe.id,

        recipe.kind

    );

    const ingredients = recipe.parts.map(partId => {

        const item = bloxV31FindFusionItem(

            partId,

            recipe.kind

        );

        return {

            id: partId,

            name: item ? item.name : partId,

            owned: bloxV31OwnsFusionIngredient(

                partId,

                recipe.kind

            )

        };

    });

    return {

        id: recipe.id,

        name: result ? result.name : recipe.id,

        category: recipe.category,

        requiredLevel: recipe.level,

        requiredSnowflakes: recipe.snowflakes,

        ingredients: ingredients,

        duration: BLOX_V31_FUSION_CONFIG.duration,

        successChance: 100

    };

}

// ============================================================

// 221. GET FUSIONS AVAILABLE AT PLAYER LEVEL

// ============================================================

function bloxV31UnlockedFusions() {

    if (typeof player === "undefined" || !player) {

        return [];

    }

    return BLOX_V31_FUSION_RECIPES.filter(

        recipe => player.level >= recipe.level

    );

}

// ============================================================

// 222. GET FUSIONS READY TO START

// ============================================================

function bloxV31ReadyFusions() {

    if (typeof player === "undefined" || !player) {

        return [];

    }

    return BLOX_V31_FUSION_RECIPES.filter(

        recipe => canStartWinterFusion(

            recipe.id

        ).success

    );

}

// ============================================================

// 223. GET FUSIONS BY CATEGORY

// ============================================================

function bloxV31FusionsByCategory(category) {

    return BLOX_V31_FUSION_RECIPES.filter(

        recipe => recipe.category === category

    );

}

// ============================================================

// 224. CALCULATE TOTAL DIRECT SNOWFLAKE COST

// ============================================================

function bloxV31TotalFusionCost() {

    return BLOX_V31_FUSION_RECIPES.reduce(

        (total, recipe) => {

            return total + recipe.snowflakes;

        },

        0

    );

}

// ============================================================

// 225. FUSION STATISTICS

// ============================================================

function bloxV31FusionStatistics() {

    return {

        newRecipes:

            BLOX_V31_FUSION_RECIPES.length,

        carRecipes:

            BLOX_V31_CAR_RECIPES.length,

        swordRecipes:

            BLOX_V31_SWORD_RECIPES.length,

        gunRecipes:

            BLOX_V31_GUN_RECIPES.length,

        fightingStyleRecipes:

            BLOX_V31_STYLE_RECIPES.length,

        totalGameRecipes:

            WINTER_FUSIONS.length,

        totalDirectSnowflakeCost:

            bloxV31TotalFusionCost(),

        fusionDurationMinutes:

            WINTER_FUSION_DURATION_MS / 60000

    };

}

// ============================================================

// 226. VALIDATE ALL NEW RECIPES

// ============================================================

function bloxV31ValidateFusionRecipes() {

    const errors = [];

    const ids = new Set();

    for (const recipe of BLOX_V31_FUSION_RECIPES) {

        if (ids.has(recipe.id)) {

            errors.push(

                "Duplicate fusion recipe: " +

                recipe.id

            );

        }

        ids.add(recipe.id);

        const result = bloxV31FindFusionItem(

            recipe.id,

            recipe.kind

        );

        if (!result) {

            errors.push(

                "Missing fusion result: " +

                recipe.id

            );

        } else {

            if (!result.fusion || !result.winter) {

                errors.push(

                    "Invalid winter fusion result: " +

                    recipe.id

                );

            }

        }

        if (recipe.parts.length !== 2) {

            errors.push(

                "Invalid ingredient count: " +

                recipe.id

            );

        }

        for (const ingredient of recipe.parts) {

            if (ingredient === recipe.id) {

                errors.push(

                    "Recipe requires its own result: " +

                    recipe.id

                );

            }

            if (!bloxV31FindFusionItem(

                ingredient,

                recipe.kind

            )) {

                errors.push(

                    "Missing ingredient: " +

                    ingredient

                );

            }

        }

        if (recipe.snowflakes <= 0) {

            errors.push(

                "Invalid Snowflake price: " +

                recipe.id

            );

        }

        if (recipe.level > MAX_LEVEL) {

            errors.push(

                "Fusion exceeds level cap: " +

                recipe.id

            );

        }

    }

    if (BLOX_V31_FUSION_RECIPES.length !== 18) {

        errors.push(

            "Expected 18 new fusion recipes."

        );

    }

    for (const item of BLOX_V31_ALL_FUSION_EQUIPMENT) {

        if (!bloxV31FindFusionRecipe(item.id)) {

            errors.push(

                "Equipment missing fusion recipe: " +

                item.name

            );

        }

    }

    if (errors.length > 0) {

        console.error(

            "Version 3.1 fusion validation failed:",

            errors

        );

        return false;

    }

    console.log(

        "All 18 new Winter Fusion recipes validated."

    );

    return true;

}

// ============================================================

// 227. REGISTER NEW FUSIONS

// ============================================================

function bloxV31InitializePart7() {

    const valid = bloxV31ValidateFusionRecipes();

    if (!valid) {

        console.error(

            "Part 7 contains invalid recipe definitions."

        );

        return false;

    }

    bloxV31RegisterFusionRecipes();

    console.table(

        bloxV31FusionStatistics()

    );

    return true;

}

// ============================================================

// 228. PART 7 DIAGNOSTICS

// ============================================================

function bloxV31Part7Diagnostics() {

    const checks = {

        correctRecipeCount:

            BLOX_V31_FUSION_RECIPES.length === 18,

        correctCarRecipeCount:

            BLOX_V31_CAR_RECIPES.length === 5,

        correctSwordRecipeCount:

            BLOX_V31_SWORD_RECIPES.length === 5,

        correctGunRecipeCount:

            BLOX_V31_GUN_RECIPES.length === 4,

        correctStyleRecipeCount:

            BLOX_V31_STYLE_RECIPES.length === 4,

        allRecipesRegistered:

            BLOX_V31_FUSION_RECIPES.every(

                recipe => WINTER_FUSIONS.some(

                    existing => existing.id === recipe.id

                )

            ),

        originalFusionSystemAvailable:

            typeof startWinterFusion === "function",

        fiveMinuteFusionDuration:

            WINTER_FUSION_DURATION_MS === 300000

    };

    console.table(checks);

    return {

        success:

            Object.values(checks).every(Boolean),

        checks: checks

    };

}

// ============================================================

// 243. REGISTER NEW REBIRTHS

// ============================================================

function bloxV31RegisterRebirths() {

    let added = 0;

    for (const rebirth of BLOX_V31_REBIRTHS) {

        const index = rebirth.number - 1;

        if (REBIRTHS[index]) {

            continue;

        }

        if (REBIRTHS.length !== index) {

            console.error(

                "Missing previous rebirth requirement:",

                rebirth.number

            );

            break;

        }

        REBIRTHS.push(rebirth);

        added++;

    }

    console.log(

        "New rebirths registered:",

        added

    );

    console.log(

        "Total rebirth requirements:",

        REBIRTHS.length

    );

    return added;

}

// ============================================================

// 244. FIND EXPANSION REBIRTH

// ============================================================

function bloxV31FindRebirth(number) {

    return BLOX_V31_REBIRTHS.find(

        rebirth => rebirth.number === Number(number)

    ) || null;

}

// ============================================================

// 245. GET CURRENT REBIRTH COUNT

// ============================================================

function bloxV31CurrentRebirth() {

    if (

        typeof player === "undefined" ||

        !player

    ) {

        return 0;

    }

    return Math.min(

        MAX_REBIRTHS,

        Math.max(

            0,

            Math.floor(

                Number(player.rebirths) || 0

            )

        )

    );

}

// ============================================================

// 246. GET NEXT REBIRTH

// ============================================================

function bloxV31NextRebirth() {

    const current = bloxV31CurrentRebirth();

    if (current >= MAX_REBIRTHS) {

        return null;

    }

    return REBIRTHS[current] || null;

}

// ============================================================

// 247. GET REBIRTH INFORMATION

// ============================================================

function bloxV31RebirthInformation(number) {

    const index = Number(number) - 1;

    const rebirth = REBIRTHS[index];

    if (!rebirth) {

        return null;

    }

    return {

        number: Number(number),

        name:

            rebirth.name ||

            "Rebirth " + number,

        requiredLevel: rebirth.level,

        requiredMoney: rebirth.money,

        color:

            rebirth.color ||

            "#79eaff",

        completed:

            bloxV31CurrentRebirth() >= number

    };

}

// ============================================================

// 248. CHECK REBIRTH REQUIREMENTS

// ============================================================

function bloxV31CanRebirth() {

    if (

        typeof player === "undefined" ||

        !player

    ) {

        return {

            success: false,

            message: "Sign in first."

        };

    }

    const current = bloxV31CurrentRebirth();

    if (current >= MAX_REBIRTHS) {

        return {

            success: false,

            message:

                "You reached the maximum rebirth!"

        };

    }

    const next = bloxV31NextRebirth();

    if (!next) {

        return {

            success: false,

            message:

                "Rebirth requirement unavailable."

        };

    }

    if (player.level < next.level) {

        return {

            success: false,

            message:

                "Required level: " + next.level

        };

    }

    if (

        !Number.isFinite(Number(player.money)) ||

        Number(player.money) < next.money

    ) {

        return {

            success: false,

            message:

                "Required money: $" +

                next.money.toLocaleString()

        };

    }

    return {

        success: true,

        message:

            "Ready for Rebirth " + (current + 1),

        requirement: next

    };

}

// ============================================================

// 249. REBIRTH LEVEL PROGRESS

// ============================================================

function bloxV31RebirthLevelProgress() {

    if (

        typeof player === "undefined" ||

        !player

    ) {

        return 0;

    }

    const next = bloxV31NextRebirth();

    if (!next) {

        return 100;

    }

    return Math.min(

        100,

        Math.max(

            0,

            (player.level / next.level) * 100

        )

    );

}

// ============================================================

// 250. REBIRTH MONEY PROGRESS

// ============================================================

function bloxV31RebirthMoneyProgress() {

    if (

        typeof player === "undefined" ||

        !player

    ) {

        return 0;

    }

    const next = bloxV31NextRebirth();

    if (!next) {

        return 100;

    }

    return Math.min(

        100,

        Math.max(

            0,

            (player.money / next.money) * 100

        )

    );

}

// ============================================================

// 251. GET MISSING REBIRTH LEVELS

// ============================================================

function bloxV31MissingRebirthLevels() {

    if (

        typeof player === "undefined" ||

        !player

    ) {

        return 0;

    }

    const next = bloxV31NextRebirth();

    if (!next) {

        return 0;

    }

    return Math.max(

        0,

        next.level - player.level

    );

}

// ============================================================

// 252. GET MISSING REBIRTH MONEY

// ============================================================

function bloxV31MissingRebirthMoney() {

    if (

        typeof player === "undefined" ||

        !player

    ) {

        return 0;

    }

    const next = bloxV31NextRebirth();

    if (!next) {

        return 0;

    }

    return Math.max(

        0,

        next.money - player.money

    );

}

// ============================================================

// 253. EXISTING REBIRTH HEALTH MULTIPLIER

//

// Preserve the original +10% base health per rebirth.

// Do not multiply health twice.

// ============================================================

function bloxV31RebirthHealthMultiplier(

    count = bloxV31CurrentRebirth()

) {

    const rebirths = Math.min(

        MAX_REBIRTHS,

        Math.max(

            0,

            Math.floor(Number(count) || 0)

        )

    );

    return 1 + rebirths * 0.10;

}

// ============================================================

// 254. REBIRTH HEALTH BONUS PERCENTAGE

// ============================================================

function bloxV31RebirthHealthBonus(

    count = bloxV31CurrentRebirth()

) {

    return Math.round(

        (

            bloxV31RebirthHealthMultiplier(count) - 1

        ) * 100

    );

}

// ============================================================

// 255. REBIRTH COMPLETION PERCENTAGE

// ============================================================

function bloxV31RebirthCompletion() {

    return Math.min(

        100,

        (

            bloxV31CurrentRebirth() /

            MAX_REBIRTHS

        ) * 100

    );

}

// ============================================================

// 256. REBIRTH RANK NAMES

// ============================================================

function bloxV31RebirthRank(number) {

    const count = Math.max(

        0,

        Number(number) || 0

    );

    if (count >= 25) {

        return "Infinity Rebirth Master";

    }

    if (count >= 23) {

        return "Immortal Rebirth Master";

    }

    if (count >= 20) {

        return "Energy Rebirth Master";

    }

    if (count >= 16) {

        return "Expansion Rebirth Master";

    }

    if (count >= 15) {

        return "Legendary Rebirth Master";

    }

    if (count >= 10) {

        return "Advanced Rebirth Master";

    }

    if (count >= 5) {

        return "Experienced Rebirth Player";

    }

    if (count >= 1) {

        return "Reborn Player";

    }

    return "New Player";

}

// ============================================================

// 257. UPDATE REBIRTH HUD

// ============================================================

function bloxV31UpdateRebirthHUD() {

    const element = document.getElementById(

        "rebirth"

    );

    if (!element) {

        return;

    }

    const parent = element.parentElement;

    if (!parent) {

        return;

    }

    for (const node of parent.childNodes) {

        if (node.nodeType !== Node.TEXT_NODE) {

            continue;

        }

        if (/\/\s*15\b/.test(node.textContent)) {

            node.textContent =

                node.textContent.replace(

                    /\/\s*15\b/g,

                    "/ 25"

                );

        }

    }

}

// ============================================================

// 258. CREATE REBIRTH INFORMATION PANEL

// ============================================================

function bloxV31CreateRebirthPanel() {

    if (

        typeof player === "undefined" ||

        !player

    ) {

        return null;

    }

    const container = document.createElement("div");

    Object.assign(container.style, {

        background: "#102b46",

        border: "2px solid #65dfff",

        borderRadius: "15px",

        padding: "16px",

        margin: "12px 0",

        color: "white"

    });

    const heading = document.createElement("h2");

    heading.textContent =

        "🔄 EXPANSION REBIRTHS";

    heading.style.color = "#79eaff";

    container.append(heading);

    const count = document.createElement("h3");

    count.textContent =

        "Rebirth " +

        bloxV31CurrentRebirth() +

        " / " +

        MAX_REBIRTHS;

    container.append(count);

    const rank = document.createElement("p");

    rank.textContent =

        bloxV31RebirthRank(

            bloxV31CurrentRebirth()

        );

    rank.style.color = "#ffdf47";

    container.append(rank);

    const health = document.createElement("p");

    health.textContent =

        "❤️ Base health bonus: +" +

        bloxV31RebirthHealthBonus() +

        "%";

    container.append(health);

    const next = bloxV31NextRebirth();

    if (!next) {

        const complete = document.createElement("h3");

        complete.textContent =

            "🏆 MAXIMUM REBIRTH REACHED!";

        complete.style.color = "#ffdf47";

        container.append(complete);

        return container;

    }

    const requirement = document.createElement("h3");

    requirement.textContent =

        "Next Rebirth: " +

        (bloxV31CurrentRebirth() + 1);

    container.append(requirement);

    const level = document.createElement("p");

    level.textContent =

        "⭐ Level: " +

        player.level +

        " / " +

        next.level;

    container.append(level);

    const levelBar = document.createElement("progress");

    levelBar.max = 100;

    levelBar.value =

        bloxV31RebirthLevelProgress();

    levelBar.style.width = "100%";

    container.append(levelBar);

    const money = document.createElement("p");

    money.textContent =

        "💰 Money: $" +

        Number(player.money).toLocaleString() +

        " / $" +

        next.money.toLocaleString();

    container.append(money);

    const moneyBar = document.createElement("progress");

    moneyBar.max = 100;

    moneyBar.value =

        bloxV31RebirthMoneyProgress();

    moneyBar.style.width = "100%";

    container.append(moneyBar);

    return container;

}

// ============================================================

// 259. ALL REBIRTH REQUIREMENTS

// ============================================================

function bloxV31AllRebirthRequirements() {

    return REBIRTHS.map(

        (rebirth, index) => ({

            number: index + 1,

            name:

                rebirth.name ||

                "Rebirth " + (index + 1),

            level: rebirth.level,

            money: rebirth.money,

            completed:

                bloxV31CurrentRebirth() > index,

            expansion:

                rebirth.expansion || "legacy"

        })

    );

}

// ============================================================

// 260. REBIRTH STATISTICS

// ============================================================

function bloxV31RebirthStatistics() {

    return {

        previousMaximum: 15,

        maximumRebirths: MAX_REBIRTHS,

        newRebirths: BLOX_V31_REBIRTHS.length,

        totalRequirements: REBIRTHS.length,

        finalRequiredLevel:

            V31_REBIRTH_25.level,

        finalRequiredMoney:

            V31_REBIRTH_25.money,

        maximumBaseHealthMultiplier:

            bloxV31RebirthHealthMultiplier(25)

    };

}

// ============================================================

// 261. VALIDATE REBIRTH REQUIREMENTS

// ============================================================

function bloxV31ValidateRebirths() {

    const errors = [];

    if (MAX_REBIRTHS !== 25) {

        errors.push(

            "Change MAX_REBIRTHS to 25."

        );

    }

    if (REBIRTHS.length !== 25) {

        errors.push(

            "Expected 25 total rebirth requirements."

        );

    }

    if (BLOX_V31_REBIRTHS.length !== 10) {

        errors.push(

            "Expected 10 expansion rebirths."

        );

    }

    for (let i = 0; i < REBIRTHS.length; i++) {

        const requirement = REBIRTHS[i];

        if (

            !Number.isFinite(requirement.level) ||

            requirement.level < 1 ||

            requirement.level > MAX_LEVEL

        ) {

            errors.push(

                "Invalid level for Rebirth " +

                (i + 1)

            );

        }

        if (

            !Number.isFinite(requirement.money) ||

            requirement.money < 0

        ) {

            errors.push(

                "Invalid money for Rebirth " +

                (i + 1)

            );

        }

        if (i > 0) {

            const previous = REBIRTHS[i - 1];

            if (requirement.level < previous.level) {

                errors.push(

                    "Incorrect level progression at Rebirth " +

                    (i + 1)

                );

            }

            if (requirement.money < previous.money) {

                errors.push(

                    "Incorrect money progression at Rebirth " +

                    (i + 1)

                );

            }

        }

    }

    if (errors.length > 0) {

        console.error(

            "Version 3.1 rebirth validation:",

            errors

        );

        return false;

    }

    console.log(

        "All 25 rebirth requirements validated."

    );

    return true;

}

// ============================================================

// 262. INITIALIZE PART 8

// ============================================================

function bloxV31InitializePart8() {

    bloxV31RegisterRebirths();

    bloxV31UpdateRebirthHUD();

    const valid = bloxV31ValidateRebirths();

    console.table(

        bloxV31RebirthStatistics()

    );

    return valid;

}

// ============================================================

// 263. PART 8 DIAGNOSTICS

// ============================================================

function bloxV31Part8Diagnostics() {

    const checks = {

        maximumLevel750:

            MAX_LEVEL === 750,

        maximumRebirth25:

            MAX_REBIRTHS === 25,

        tenNewRebirths:

            BLOX_V31_REBIRTHS.length === 10,

        twentyFiveRequirements:

            REBIRTHS.length === 25,

        originalRebirthsPreserved:

            REBIRTHS.slice(0, 15).length === 15,

        finalRebirthLevel:

            REBIRTHS[24]?.level === 750,

        finalRebirthMoney:

            REBIRTHS[24]?.money === 250000000

    };

    console.table(checks);

    return {

        success:

            Object.values(checks).every(Boolean),

        checks: checks

    };

}

// ============================================================

// 269. CLEAN BOUNTY VALUE

// ============================================================

function bloxV31CleanBounty(value) {

    const amount = Number(value);

    if (!Number.isFinite(amount)) {

        return 0;

    }

    return Math.min(

        Number.MAX_SAFE_INTEGER,

        Math.max(

            0,

            Math.floor(amount)

        )

    );

}

// ============================================================

// 270. LOAD BOUNTY DATABASE

// ============================================================

function bloxV31LoadBountyDatabase() {

    try {

        const saved = localStorage.getItem(

            BLOX_V31_BOUNTY_CONFIG.saveKey

        );

        const data = saved

            ? JSON.parse(saved)

            : {};

        return Object.assign(

            Object.create(null),

            data

        );

    } catch (error) {

        console.error(

            "Bounty database loading error:",

            error

        );

        return Object.create(null);

    }

}

// ============================================================

// 272. SAVE BOUNTY DATABASE

// ============================================================

function bloxV31SaveBountyDatabase() {

    try {

        localStorage.setItem(

            BLOX_V31_BOUNTY_CONFIG.saveKey,

            JSON.stringify(

                bloxV31BountyDatabase

            )

        );

        return true;

    } catch (error) {

        console.error(

            "Bounty saving error:",

            error

        );

        return false;

    }

}

// ============================================================

// 273. GET CURRENT ACCOUNT

// ============================================================

function bloxV31BountyUsername() {

    if (

        typeof player === "undefined" ||

        !player

    ) {

        return null;

    }

    if (

        typeof currentUsername !== "undefined" &&

        currentUsername

    ) {

        return String(currentUsername);

    }

    return player.username

        ? String(player.username)

        : null;

}

// ============================================================

// 274. GET CURRENT PLAYER BOUNTY

// ============================================================

function bloxV31GetBounty() {

    const username = bloxV31BountyUsername();

    if (!username) {

        return 0;

    }

    const saved =

        bloxV31BountyDatabase[username];

    const savedBounty =

        bloxV31CleanBounty(

            saved?.bounty

        );

    const playerBounty =

        bloxV31CleanBounty(

            player.bounty

        );

    return Math.max(

        savedBounty,

        playerBounty

    );

}

// ============================================================

// 275. RESTORE PLAYER BOUNTY

// ============================================================

function bloxV31RestoreBounty() {

    if (

        typeof player === "undefined" ||

        !player

    ) {

        return 0;

    }

    player.bounty = bloxV31GetBounty();

    return player.bounty;

}

// ============================================================

// 276. SAVE PLAYER BOUNTY

// ============================================================

function bloxV31SavePlayerBounty() {

    const username = bloxV31BountyUsername();

    if (!username) {

        return false;

    }

    const bounty = bloxV31GetBounty();

    player.bounty = bounty;

    bloxV31BountyDatabase[username] = {

        username: username,

        bounty: bounty,

        level: Number(player.level) || 1,

        rebirths: Number(player.rebirths) || 0,

        updatedAt: Date.now()

    };

    return bloxV31SaveBountyDatabase();

}

// ============================================================

// 277. FORMAT BOUNTY

// ============================================================

function bloxV31FormatBounty(amount) {

    return bloxV31CleanBounty(amount)

        .toLocaleString("en-US");

}

// ============================================================

// 278. SHORT BOUNTY FORMAT

// ============================================================

function bloxV31ShortBounty(amount) {

    const value = bloxV31CleanBounty(amount);

    if (value >= 1000000000) {

        return (value / 1000000000)

            .toFixed(2) + "B";

    }

    if (value >= 1000000) {

        return (value / 1000000)

            .toFixed(2) + "M";

    }

    if (value >= 1000) {

        return (value / 1000)

            .toFixed(1) + "K";

    }

    return String(value);

}

// ============================================================

// 279. ADD BOUNTY

// ============================================================

function bloxV31AddBounty(amount) {

    if (

        typeof player === "undefined" ||

        !player

    ) {

        return 0;

    }

    const reward = bloxV31CleanBounty(amount);

    if (reward <= 0) {

        return 0;

    }

    const previous = bloxV31GetBounty();

    const previousBonus =

        bloxV31BountyBonus(previous);

    player.bounty = bloxV31CleanBounty(

        previous + reward

    );

    bloxV31SavePlayerBounty();

    const newBonus = bloxV31BountyBonus();

    if (

        Math.floor(newBonus) >

        Math.floor(previousBonus)

    ) {

        toast(

            "🏆 BOUNTY POWER INCREASED! +" +

            Math.floor(newBonus) +

            "%"

        );

    } else {

        toast(

            "🏆 +" +

            bloxV31FormatBounty(reward) +

            " Bounty"

        );

    }

    bloxV31UpdateBountyHUD();

    return reward;

}

// ============================================================

// 280. CALCULATE NPC BOUNTY REWARD

// ============================================================

function bloxV31CalculateNPCBounty(mob) {

    if (!mob) {

        return 0;

    }

    const level = Number(mob.level) || 1;

    const tier = BLOX_V31_BOUNTY_TIERS.find(

        entry => level >= entry.level

    );

    let reward = tier

        ? tier.bounty

        : 100;

    if (mob.boss) {

        reward *=

            BLOX_V31_BOUNTY_CONFIG.bossMultiplier;

    }

    return reward;

}

// ============================================================

// 282. CALCULATE BOUNTY BONUS

// ============================================================

function bloxV31BountyBonus(

    bounty = bloxV31GetBounty()

) {

    return Math.min(

        BLOX_V31_BOUNTY_CONFIG.maximumBonus,

        bloxV31CleanBounty(bounty) /

        BLOX_V31_BOUNTY_CONFIG.bountyPerPercent

    );

}

// ============================================================

// 283. BOUNTY POWER MULTIPLIER

// ============================================================

function bloxV31BountyMultiplier() {

    return 1 +

        bloxV31BountyBonus() / 100;

}

// ============================================================

// 286. GET BOUNTY RANK

// ============================================================

function bloxV31GetBountyRank(

    bounty = bloxV31GetBounty()

) {

    const amount = bloxV31CleanBounty(bounty);

    return BLOX_V31_BOUNTY_RANKS.find(

        rank => amount >= rank.bounty

    ) || BLOX_V31_BOUNTY_RANKS[

        BLOX_V31_BOUNTY_RANKS.length - 1

    ];

}

// ============================================================

// 287. GET NEXT BOUNTY RANK

// ============================================================

function bloxV31NextBountyRank() {

    const bounty = bloxV31GetBounty();

    return BLOX_V31_BOUNTY_RANKS

        .slice()

        .reverse()

        .find(

            rank => rank.bounty > bounty

        ) || null;

}

// ============================================================

// 288. BOUNTY PROGRESS

// ============================================================

function bloxV31BountyProgress() {

    return Math.min(

        100,

        bloxV31GetBounty() /

        30000000 * 100

    );

}

// ============================================================

// 289. CREATE BOUNTY HUD

// ============================================================

function bloxV31CreateBountyHUD() {

    if (

        document.getElementById(

            "bloxV31BountyHUD"

        )

    ) {

        return;

    }

    const level = document.getElementById(

        "hudLevel"

    );

    if (!level || !level.parentElement) {

        return;

    }

    const container =

        document.createElement("div");

    container.id = "bloxV31BountyHUD";

    Object.assign(container.style, {

        padding: "8px",

        marginTop: "5px",

        background: "rgba(20,30,50,0.85)",

        border: "1px solid #ffcf47",

        borderRadius: "8px",

        color: "#ffdf47",

        fontWeight: "bold"

    });

    const amount =

        document.createElement("div");

    amount.id = "bloxV31BountyAmount";

    amount.textContent = "🏆 Bounty: 0";

    container.append(amount);

    const bonus =

        document.createElement("div");

    bonus.id = "bloxV31BountyBonus";

    bonus.style.fontSize = "12px";

    bonus.style.color = "#75ff75";

    bonus.textContent = "Power: +0%";

    container.append(bonus);

    const button =

        document.createElement("button");

    button.textContent = "🏆 Leaderboard";

    Object.assign(button.style, {

        background: "#ffcf47",

        border: "none",

        borderRadius: "6px",

        color: "#142033",

        padding: "6px 10px",

        marginTop: "5px",

        cursor: "pointer",

        fontWeight: "bold"

    });

    button.addEventListener(

        "click",

        bloxV31OpenBountyLeaderboard

    );

    container.append(button);

    level.insertAdjacentElement(

        "afterend",

        container

    );

}

// ============================================================

// 290. UPDATE BOUNTY HUD

// ============================================================

function bloxV31UpdateBountyHUD() {

    bloxV31CreateBountyHUD();

    const amount = document.getElementById(

        "bloxV31BountyAmount"

    );

    const bonus = document.getElementById(

        "bloxV31BountyBonus"

    );

    if (amount) {

        amount.textContent =

            "🏆 Bounty: " +

            bloxV31FormatBounty(

                bloxV31GetBounty()

            );

    }

    if (bonus) {

        bonus.textContent =

            "⚡ Power: +" +

            bloxV31BountyBonus().toFixed(2) +

            "%";

    }

}

// ============================================================

// 291. GET BOUNTY LEADERBOARD

// ============================================================

function bloxV31GetBountyLeaderboard() {

    const entries = Object.values(

        bloxV31BountyDatabase

    ).filter(

        entry =>

            entry &&

            typeof entry.username === "string"

    );

    return entries

        .sort((a, b) => {

            return (

                bloxV31CleanBounty(b.bounty) -

                bloxV31CleanBounty(a.bounty)

            );

        })

        .map((entry, index) => ({

            position: index + 1,

            username: entry.username,

            bounty: bloxV31CleanBounty(

                entry.bounty

            ),

            level: entry.level || 1,

            rebirths: entry.rebirths || 0

        }))

        .slice(

            0,

            BLOX_V31_BOUNTY_CONFIG.leaderboardLimit

        );

}

// ============================================================

// 292. GET PLAYER LEADERBOARD POSITION

// ============================================================

function bloxV31PlayerBountyPosition() {

    const username =

        bloxV31BountyUsername();

    const entry =

        bloxV31GetBountyLeaderboard().find(

            item => item.username === username

        );

    return entry

        ? entry.position

        : null;

}

// ============================================================

// 293. LEADERBOARD MEDALS

// ============================================================

function bloxV31LeaderboardMedal(position) {

    if (position === 1) return "🥇";

    if (position === 2) return "🥈";

    if (position === 3) return "🥉";

    return "#" + position;

}

// ============================================================

// 294. CLOSE BOUNTY LEADERBOARD

// ============================================================

function bloxV31CloseBountyLeaderboard() {

    const overlay = document.getElementById(

        "bloxV31BountyLeaderboard"

    );

    if (overlay) {

        overlay.remove();

    }

}

// ============================================================

// 295. OPEN BOUNTY LEADERBOARD

// ============================================================

function bloxV31OpenBountyLeaderboard() {

    bloxV31CloseBountyLeaderboard();

    bloxV31SavePlayerBounty();

    const overlay =

        document.createElement("div");

    overlay.id = "bloxV31BountyLeaderboard";

    Object.assign(overlay.style, {

        position: "fixed",

        inset: "0",

        background: "rgba(0,0,0,0.8)",

        zIndex: "99999",

        display: "flex",

        justifyContent: "center",

        alignItems: "center",

        padding: "15px"

    });

    const panel =

        document.createElement("div");

    Object.assign(panel.style, {

        width: "750px",

        maxWidth: "95vw",

        maxHeight: "85vh",

        overflowY: "auto",

        background: "#102039",

        border: "2px solid #ffdf47",

        borderRadius: "18px",

        padding: "20px",

        color: "#ffffff",

        boxSizing: "border-box",

        boxShadow: "0 0 35px #0008"

    });

    const close =

        document.createElement("button");

    close.textContent = "✖ Close";

    Object.assign(close.style, {

        float: "right",

        padding: "8px",

        borderRadius: "8px",

        border: "none",

        background: "#ef4444",

        color: "white",

        cursor: "pointer"

    });

    close.addEventListener(

        "click",

        bloxV31CloseBountyLeaderboard

    );

    panel.append(close);

    const heading =

        document.createElement("h1");

    heading.textContent =

        "🏆 BOUNTY LEADERBOARD";

    heading.style.color = "#ffdf47";

    panel.append(heading);

    const subtitle =

        document.createElement("p");

    subtitle.textContent =

        "Top bounty accounts on this browser";

    subtitle.style.color = "#b9cbe0";

    panel.append(subtitle);

    const personal =

        document.createElement("div");

    Object.assign(personal.style, {

        padding: "12px",

        background: "#203a59",

        borderRadius: "10px",

        marginBottom: "15px"

    });

    const rank = bloxV31GetBountyRank();

    personal.textContent =

        "Your Bounty: " +

        bloxV31FormatBounty(

            bloxV31GetBounty()

        ) +

        " | Rank: " +

        rank.name +

        " | Power: +" +

        bloxV31BountyBonus().toFixed(2) +

        "%";

    personal.style.color = rank.color;

    panel.append(personal);

    const entries =

        bloxV31GetBountyLeaderboard();

    if (entries.length === 0) {

        const empty =

            document.createElement("p");

        empty.textContent =

            "No bounty accounts yet.";

        panel.append(empty);

    }

    for (const entry of entries) {

        const row =

            document.createElement("div");

        Object.assign(row.style, {

            display: "grid",

            gridTemplateColumns:

                "50px 1fr 100px",

            alignItems: "center",

            gap: "10px",

            padding: "12px",

            marginBottom: "6px",

            borderRadius: "8px",

            background:

                entry.username ===

                bloxV31BountyUsername()

                    ? "#365477"

                    : "#192d46"

        });

        const position =

            document.createElement("strong");

        position.textContent =

            bloxV31LeaderboardMedal(

                entry.position

            );

        position.style.color = "#ffdf47";

        row.append(position);

        const information =

            document.createElement("div");

        const name =

            document.createElement("strong");

        name.textContent = entry.username;

        name.style.overflowWrap = "anywhere";

        information.append(name);

        const details =

            document.createElement("div");

        details.style.fontSize = "12px";

        details.style.color = "#b9cbe0";

        details.textContent =

            "Level " + entry.level +

            " • Rebirth " + entry.rebirths;

        information.append(details);

        row.append(information);

        const bounty =

            document.createElement("strong");

        bounty.textContent =

            bloxV31ShortBounty(entry.bounty);

        bounty.style.color = "#ffdf47";

        bounty.style.textAlign = "right";

        row.append(bounty);

        panel.append(row);

    }

    overlay.append(panel);

    document.body.append(overlay);

    overlay.addEventListener(

        "click",

        event => {

            if (event.target === overlay) {

                bloxV31CloseBountyLeaderboard();

            }

        }

    );

}

function bloxV31SynchronizeBounty() {

    if (

        typeof player === "undefined" ||

        !player ||

        !playing

    ) {

        bloxV31PreviousBountyPlayer = null;

        bloxV31PreviousBountyUsername = null;

        bloxV31CloseBountyLeaderboard();

        return;

    }

    const username =

        bloxV31BountyUsername();

    if (

        player !== bloxV31PreviousBountyPlayer ||

        username !== bloxV31PreviousBountyUsername

    ) {

        bloxV31PreviousBountyPlayer = player;

        bloxV31PreviousBountyUsername = username;

        bloxV31RestoreBounty();

        bloxV31SavePlayerBounty();

    }

    bloxV31UpdateBountyHUD();

}

// ============================================================

// 300. BOUNTY DIAGNOSTICS

// ============================================================

function bloxV31Part9Diagnostics() {

    const checks = {

        bountyEnabled:

            BLOX_V31_BOUNTY_CONFIG.enabled,

        level1Reward:

            bloxV31CalculateNPCBounty({

                level: 1

            }) === 100,

        level750Reward:

            bloxV31CalculateNPCBounty({

                level: 750

            }) === 5000,

        maximumBossReward:

            bloxV31CalculateNPCBounty({

                level: 750,

                boss: true

            }) === 25000,

        threeMillionBonus:

            bloxV31BountyBonus(

                3000000

            ) === 10,

        maximumBonus:

            bloxV31BountyBonus(

                30000000

            ) === 100,

        bonusLimit:

            bloxV31BountyBonus(

                100000000

            ) === 100

    };

    console.table(checks);

    return {

        success:

            Object.values(checks).every(Boolean),

        checks: checks

    };

}

function bloxV31ExpandOcean() {

    if (!scene || !oceanMesh) {

        return;

    }

    if (oceanMesh.userData.bloxV31Expanded) {

        return;

    }

    const oldGeometry = oceanMesh.geometry;

    oceanMesh.geometry = new THREE.PlaneGeometry(

        20000,

        6000,

        1,

        1

    );

    oceanMesh.position.x = 6500;

    oceanMesh.userData.bloxV31Expanded = true;

    if (oldGeometry) {

        oldGeometry.dispose();

    }

    makeBox(

        20000,

        8,

        6000,

        0x09618f,

        6500,

        -5,

        0

    );

}

// ============================================================

// 307. EXPANSION GRAPHICS MATERIAL

// ============================================================

function bloxV31GlowMaterial(color) {

    return new THREE.MeshStandardMaterial({

        color: color,

        emissive: color,

        emissiveIntensity: 0.65,

        metalness: 0.6,

        roughness: 0.25

    });

}

// ============================================================

// 308. CREATE GRAPHIC BOX

// ============================================================

function bloxV31GraphicBox(

    parent,

    width,

    height,

    depth,

    color,

    x,

    y,

    z

) {

    const mesh = new THREE.Mesh(

        new THREE.BoxGeometry(

            width,

            height,

            depth

        ),

        bloxV31GlowMaterial(color)

    );

    mesh.position.set(x, y, z);

    parent.add(mesh);

    return mesh;

}

// ============================================================

// 309. CAR ENERGY CORE

// ============================================================

function bloxV31CreateCarCore(group, car) {

    const core = new THREE.Mesh(

        new THREE.IcosahedronGeometry(1.4, 1),

        bloxV31GlowMaterial(

            car.secondaryColor || 0x65dfff

        )

    );

    core.position.set(0, 5.7, 1);

    core.name = "ExpansionCarCore";

    group.add(core);

    return core;

}

// ============================================================

// 310. CAR ENERGY STRIPES

// ============================================================

function bloxV31CreateCarStripes(group, car) {

    const color = car.secondaryColor || 0x65dfff;

    for (const side of [-1, 1]) {

        bloxV31GraphicBox(

            group,

            0.18,

            0.3,

            7,

            color,

            side * 2.9,

            2.3,

            0

        );

        bloxV31GraphicBox(

            group,

            0.85,

            0.45,

            0.3,

            color,

            side * 1.65,

            3.1,

            -4.8

        );

    }

}

// ============================================================

// 311. RACER GRAPHICS

// ============================================================

function bloxV31DecorateRacer(group, car) {

    const color = car.secondaryColor;

    bloxV31GraphicBox(

        group,

        6.5,

        0.3,

        1.6,

        color,

        0,

        4.8,

        3.6

    );

    for (const side of [-1, 1]) {

        bloxV31GraphicBox(

            group,

            0.35,

            1.8,

            0.5,

            car.color,

            side * 2.2,

            4,

            3.6

        );

    }

}

// ============================================================

// 312. DRAGON GRAPHICS

// ============================================================

function bloxV31DecorateDragonCar(group, car) {

    for (const side of [-1, 1]) {

        const wing = new THREE.Mesh(

            new THREE.ConeGeometry(

                1.8,

                5,

                4

            ),

            bloxV31GlowMaterial(

                car.secondaryColor

            )

        );

        wing.position.set(

            side * 4.5,

            4.3,

            1.2

        );

        wing.rotation.z = side * -0.85;

        group.add(wing);

    }

}

// ============================================================

// 313. TOXIC VEHICLE GRAPHICS

// ============================================================

function bloxV31DecorateToxicCar(group, car) {

    for (const side of [-1, 1]) {

        for (let i = 0; i < 3; i++) {

            const crystal = new THREE.Mesh(

                new THREE.OctahedronGeometry(0.75),

                bloxV31GlowMaterial(

                    car.secondaryColor

                )

            );

            crystal.position.set(

                side * 3.1,

                3.5,

                i * 2.1 - 2.1

            );

            group.add(crystal);

        }

    }

}

// ============================================================

// 314. COSMIC VEHICLE GRAPHICS

// ============================================================

function bloxV31DecorateCosmicCar(group, car) {

    for (const side of [-1, 1]) {

        const ring = new THREE.Mesh(

            new THREE.TorusGeometry(

                1.3,

                0.15,

                8,

                24

            ),

            bloxV31GlowMaterial(

                car.secondaryColor

            )

        );

        ring.position.set(

            side * 3.2,

            3,

            2.5

        );

        group.add(ring);

    }

}

// ============================================================

// 315. IMMORTAL CAR GRAPHICS

// ============================================================

function bloxV31DecorateImmortalCar(group, car) {

    const ring = new THREE.Mesh(

        new THREE.TorusGeometry(

            4.6,

            0.13,

            8,

            40

        ),

        bloxV31GlowMaterial(0xffdf47)

    );

    ring.rotation.x = Math.PI / 2;

    ring.position.y = 1.5;

    group.add(ring);

    for (let i = 0; i < 6; i++) {

        const angle = i / 6 * Math.PI * 2;

        const crystal = new THREE.Mesh(

            new THREE.OctahedronGeometry(0.6),

            bloxV31GlowMaterial(0xb9faff)

        );

        crystal.position.set(

            Math.cos(angle) * 3.5,

            4,

            Math.sin(angle) * 3.5

        );

        group.add(crystal);

    }

}

// ============================================================

// 317. NEW EQUIPMENT GRAPHICS

// ============================================================

function bloxV31DecorateEquipment(model, item) {

    if (!model || !item) {

        return model;

    }

    const color =

        item.secondaryColor || item.color || 0x65dfff;

    if (typeof model.traverse === "function") {

        model.traverse(object => {

            if (!object.isMesh || !object.material) {

                return;

            }

            const materials = Array.isArray(

                object.material

            )

                ? object.material

                : [object.material];

            const newMaterials = materials.map(material => {

                const copy = material.clone();

                if (copy.emissive) {

                    copy.emissive.setHex(color);

                    copy.emissiveIntensity = 0.25;

                }

                return copy;

            });

            object.material = Array.isArray(

                object.material

            )

                ? newMaterials

                : newMaterials[0];

        });

    }

    return model;

}

// ============================================================

// 318. FIGHTING STYLE ENERGY AURA

// ============================================================

function bloxV31CreateStyleAura(model, item) {

    if (!model || !item) {

        return;

    }

    const ring = new THREE.Mesh(

        new THREE.TorusGeometry(

            1.1,

            0.09,

            6,

            24

        ),

        bloxV31GlowMaterial(

            item.secondaryColor || 0x65dfff

        )

    );

    ring.rotation.x = Math.PI / 2;

    model.add(ring);

}

// ============================================================

// 321. CREATE SPECIAL ABILITY EFFECT

// ============================================================

function bloxV31SpecialEffect(item) {

    if (!playerRig || !playerRig.root) {

        return;

    }

    const position = playerRig.root.position;

    const color = item.secondaryColor ||

        item.color ||

        0x65dfff;

    createCombatBurst(

        position,

        color,

        BLOX_V31_SPECIAL_SETTINGS.particleCount

    );

}

// ============================================================

// 323. CAR SPECIAL ABILITY

//

// Press V while using a Version 3.1 car.

// ============================================================

function bloxV31UseCarAbility() {

    if (!gameplayActive()) {

        return;

    }

    const car = activeCar();

    if (!car || !bloxV31IsExpansionCar(car.id)) {

        return;

    }

    if (bloxV31AbilityPlayer !== player) {

        bloxV31AbilityPlayer = player;

        bloxV31LastCarAbility = -Infinity;

    }

    const now = performance.now() / 1000;

    const cooldown = car.abilityCooldown || 8;

    if (now - bloxV31LastCarAbility < cooldown) {

        toast(

            "Car ability cooldown: " +

            Math.ceil(

                cooldown -

                (now - bloxV31LastCarAbility)

            ) +

            "s"

        );

        return;

    }

    bloxV31LastCarAbility = now;

    const damage = Math.round(

        car.abilityDamage *

        bloxV31BountyMultiplier()

    );

    const targets = findAttackTargets(45);

    for (const entry of targets.slice(0, 5)) {

        damageNPC(entry.npc, damage);

    }

    bloxV31SpecialEffect(car);

    toast("🚗 " + car.ability + "!");

}

// ============================================================

// 327. FINAL ISLAND GRAPHICS

// ============================================================

function bloxV31DecorateFinalIslands() {

    if (!scene) {

        return;

    }

    for (const island of BLOX_V31_ISLANDS) {

        const base = scene.getObjectByName(

            "Island_" + island.id

        );

        if (!base) {

            createIslandBase(island);

        }

        bloxV31DecorateIsland(island);

        const objectName =

            "BloxV31FinalIsland_" + island.id;

        if (scene.getObjectByName(objectName)) {

            continue;

        }

        const group = new THREE.Group();

        group.name = objectName;

        group.position.set(

            island.x,

            WORLD_GROUND_LEVEL,

            island.z

        );

        const color = island.decorationColor;

        // Central crystal monument.

        const monument = new THREE.Mesh(

            new THREE.OctahedronGeometry(18),

            bloxV31GlowMaterial(color)

        );

        monument.position.set(0, 32, 0);

        monument.rotation.y = Math.PI / 4;

        group.add(monument);

        // Decorative energy rings.

        for (let i = 0; i < 3; i++) {

            const ring = new THREE.Mesh(

                new THREE.TorusGeometry(

                    22 + i * 8,

                    0.65,

                    8,

                    40

                ),

                bloxV31GlowMaterial(color)

            );

            ring.rotation.x = Math.PI / 2;

            ring.position.y = 8 + i * 12;

            group.add(ring);

        }

        // Decorative pillars.

        for (let i = 0; i < 8; i++) {

            const angle = i / 8 * Math.PI * 2;

            bloxV31GraphicBox(

                group,

                5,

                25,

                5,

                color,

                Math.cos(angle) * 95,

                12.5,

                Math.sin(angle) * 95

            );

        }

        scene.add(group);

    }

}

// ============================================================

// 329. FIX VERSION DISPLAY

// ============================================================

function bloxV31FinalVersionDisplay() {

    document.title =

        "Blox Cars 3.1 - The Great Expansion";

    const authVersion =

        document.getElementById("authVersion") ||

        document.querySelector(".authVersion");

    if (authVersion) {

        authVersion.textContent =

            "VERSION 3.1";

    }

    bloxV31UpdateLevelDisplay();

    bloxV31UpdateRebirthHUD();

}

// ============================================================

// 330. CREATE EXPANSION INFORMATION

// ============================================================

function bloxV31ExpansionInformation() {

    return {

        version: "3.1",

        update: "The Great Expansion",

        maximumLevel: MAX_LEVEL,

        maximumRebirths: MAX_REBIRTHS,

        totalIslands: ISLANDS.length,

        newIslands: BLOX_V31_ISLANDS.length,

        newNPCs: BLOX_V31_MOBS.length,

        newCars: BLOX_V31_CARS.length,

        newSwords: BLOX_V31_SWORDS.length,

        newGuns: BLOX_V31_GUNS.length,

        newFightingStyles: BLOX_V31_STYLES.length,

        newEquipment: BLOX_V31_ALL_EQUIPMENT.length,

        shopEquipment: BLOX_V31_ALL_SHOP_EQUIPMENT.length,

        winterEquipment: BLOX_V31_ALL_FUSION_EQUIPMENT.length,

        newFusionRecipes: BLOX_V31_FUSION_RECIPES.length,

        bountyEnabled: true,

        leaderboardEnabled: true

    };

}

// ============================================================

// 331. FINAL FUSION REGISTRATION

// ============================================================

function bloxV31FinalFusionRegistration() {

    const added = bloxV31RegisterFusionRecipes();

    const missing = BLOX_V31_FUSION_RECIPES.filter(

        recipe => !WINTER_FUSIONS.some(

            existing => existing.id === recipe.id

        )

    );

    if (missing.length > 0) {

        console.warn(

            "Unregistered expansion fusion recipes:",

            missing.map(recipe => recipe.id)

        );

    }

    return added;

}

// ============================================================

// 332. FINAL EXPANSION VALIDATION

// ============================================================

function bloxV31FinalValidation() {

    const checks = {

        maximumLevel750:

            MAX_LEVEL === 750,

        maximumRebirth25:

            MAX_REBIRTHS === 25,

        expandedWorld:

            WORLD_MAX_X >= 15000,

        sixteenIslands:

            ISLANDS.length === 16,

        fifteenNewNPCs:

            BLOX_V31_MOBS.every(

                mob => MOBS.some(

                    existing => existing.id === mob.id

                )

            ),

        fifteenNewQuests:

            BLOX_V31_MOBS.every(

                mob => QUESTS.some(

                    quest => quest.mobId === mob.id

                )

            ),

        nineNewCars:

            BLOX_V31_CARS.length === 9,

        eightNewSwords:

            BLOX_V31_SWORDS.length === 8,

        sevenNewGuns:

            BLOX_V31_GUNS.length === 7,

        sixNewStyles:

            BLOX_V31_STYLES.length === 6,

        thirtyNewEquipment:

            BLOX_V31_ALL_EQUIPMENT.length === 30,

        twelveShopEquipment:

            BLOX_V31_ALL_SHOP_EQUIPMENT.length === 12,

        eighteenFusionEquipment:

            BLOX_V31_ALL_FUSION_EQUIPMENT.length === 18,

        eighteenFusionRecipesRegistered:

            BLOX_V31_FUSION_RECIPES.every(

                recipe => WINTER_FUSIONS.some(

                    existing => existing.id === recipe.id

                )

            ),

        twentyFiveRebirths:

            REBIRTHS.length === 25,

        bountySystem:

            typeof bloxV31GetBounty === "function",

        bountyLeaderboard:

            typeof bloxV31OpenBountyLeaderboard === "function",

        winterRobotPreserved:

            typeof winterRobotFindCar === "function"

    };

    console.table(checks);

    const failed = Object.entries(checks)

        .filter(entry => !entry[1])

        .map(entry => entry[0]);

    if (failed.length > 0) {

        console.warn(

            "Version 3.1 checks requiring attention:",

            failed

        );

    } else {

        console.log(

            "All Version 3.1 definition checks passed!"

        );

    }

    return {

        success: failed.length === 0,

        checks: checks,

        failed: failed

    };

}

// ============================================================

// 333. REGISTER ALL EXPANSION CONTENT

// ============================================================

function bloxV31FinalRegistration() {

    bloxV31RegisterIslands();

    bloxV31RegisterMobs();

    bloxV31RegisterQuests();

    bloxV31RegisterCars();

    bloxV31RegisterSwords();

    bloxV31RegisterGuns();

    bloxV31RegisterStyles();

    bloxV31FinalFusionRegistration();

    bloxV31RegisterRebirths();

}

function bloxV31FinalWorldUpdate() {

    bloxV31FinalVersionDisplay();

    if (!scene || !playing) {

        return;

    }

    if (bloxV31FinalWorldReference !== scene) {

        bloxV31ExpandOcean();

        bloxV31DecorateFinalIslands();

        bloxV31FinalWorldReference = scene;

    }

}

// ============================================================

// 336. EXPANSION ANNOUNCEMENT WINDOW

// ============================================================

function bloxV31ShowPatchNotes() {

    const existing = document.getElementById(

        "bloxV31PatchNotes"

    );

    if (existing) {

        existing.remove();

    }

    const overlay = document.createElement("div");

    overlay.id = "bloxV31PatchNotes";

    Object.assign(overlay.style, {

        position: "fixed",

        inset: "0",

        display: "flex",

        alignItems: "center",

        justifyContent: "center",

        background: "rgba(0,0,0,0.8)",

        zIndex: "99999"

    });

    const panel = document.createElement("div");

    Object.assign(panel.style, {

        width: "650px",

        maxWidth: "90vw",

        maxHeight: "80vh",

        overflowY: "auto",

        padding: "25px",

        borderRadius: "20px",

        background: "#101f38",

        border: "2px solid #65dfff",

        color: "white"

    });

    const title = document.createElement("h1");

    title.textContent =

        "🚗 BLOX CARS 3.1";

    title.style.color = "#65dfff";

    panel.append(title);

    const subtitle = document.createElement("h2");

    subtitle.textContent =

        "THE GREAT EXPANSION";

    subtitle.style.color = "#ffdf47";

    panel.append(subtitle);

    for (const note of BLOX_V31_PATCH_NOTES) {

        const paragraph = document.createElement("p");

        paragraph.textContent = "✅ " + note;

        panel.append(paragraph);

    }

    const button = document.createElement("button");

    button.textContent = "CONTINUE PLAYING";

    Object.assign(button.style, {

        padding: "12px",

        width: "100%",

        border: "none",

        borderRadius: "10px",

        background: "#65dfff",

        color: "#102039",

        fontWeight: "bold",

        cursor: "pointer"

    });

    button.addEventListener("click", () => {

        overlay.remove();

    });

    panel.append(button);

    overlay.append(panel);

    document.body.append(overlay);

}

// ============================================================

// 337. SHOW PATCH NOTES ONCE PER BROWSER

// ============================================================

function bloxV31FirstLaunchAnnouncement() {

    if (!playing || !player) {

        return;

    }

    try {

        const key = "blox_cars_v31_patch_notes_seen";

        if (localStorage.getItem(key)) {

            return;

        }

        localStorage.setItem(key, "true");

        bloxV31ShowPatchNotes();

    } catch (error) {

        console.warn(

            "Patch notes storage unavailable:",

            error

        );

    }

}

// ============================================================

// 338. ADD PATCH NOTES BUTTON

// ============================================================

function bloxV31PatchNotesButton() {

    if (document.getElementById(

        "bloxV31PatchButton"

    )) {

        return;

    }

    const hud = document.getElementById(

        "bloxV31BountyHUD"

    );

    if (!hud) {

        return;

    }

    const button = document.createElement("button");

    button.id = "bloxV31PatchButton";

    button.textContent = "📢 Version 3.1";

    Object.assign(button.style, {

        marginLeft: "4px",

        padding: "6px 9px",

        border: "none",

        borderRadius: "6px",

        background: "#65dfff",

        color: "#102039",

        fontWeight: "bold",

        cursor: "pointer"

    });

    button.addEventListener(

        "click",

        bloxV31ShowPatchNotes

    );

    hud.append(button);

}

// ============================================================

// 339. FINAL GAME UPDATE

// ============================================================

function bloxV31FinalUpdate() {

    try {

        bloxV31FinalWorldUpdate();

        bloxV31PatchNotesButton();

        bloxV31FirstLaunchAnnouncement();

    } catch (error) {

        console.warn(

            "Version 3.1 final update:",

            error

        );

    }

}
