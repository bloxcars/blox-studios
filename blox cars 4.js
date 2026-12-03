"use strict";

// BLOX CARS — CONFIGURATION AND INITIALIZATION

const $ = id => document.getElementById(id);

const GAME_VERSION = "2.7";
const MAX_LEVEL = 750;
const MAX_REBIRTHS = 25;
const STAT_POINTS_PER_LEVEL = 3;
const QUEST_XP_MULTIPLIER = 5;
const ACCOUNT_KEY = "blox_cars_v21_accounts";
const SESSION_KEY = "blox_cars_v21_session";
const FUSION_DURATION_MS = 10 * 60 * 1000;
const WINTER_FUSION_DURATION_MS = 5 * 60 * 1000;
const WINTER_CALENDAR_COOLDOWN = 60 * 60 * 1000;
const WINTER_CALENDAR_GIFTS = 24;
const SNOWFLAKE_GACHA_PRICE = 200;
const CANDY_WHEEL_PRICE = 100;
const CANDY_EVENT_DURATION_MS = 5 * 60 * 1000;
const CANDY_EVENT_INTERVAL_MS = 60 * 60 * 1000;
const ISLAND_SIZE = 720;
const ISLAND_HALF = ISLAND_SIZE / 2;
const ISLAND_EDGE = ISLAND_HALF - 15;

// PLAYER MOVEMENT SETTINGS

const PLAYER_WALK_SPEED = 30;
const PLAYER_RUN_SPEED = 45;
const PLAYER_DASH_SPEED = 110;
const PLAYER_DASH_DURATION = 0.22;
const PLAYER_DASH_COOLDOWN = 1.4;
const PLAYER_JUMP_POWER = 16;
const PLAYER_GRAVITY = 32;
const PLAYER_MAX_SPEED = 175;
const PLAYER_START_HEIGHT = 3;
const PLAYER_START_ISLAND = "jungle";
const PLAYER_START_X = -1100;
const PLAYER_START_Z = 0;
const CAMERA_DEFAULT_DISTANCE = 21;
const CAMERA_MIN_DISTANCE = 9;
const CAMERA_MAX_DISTANCE = 36;
const CAMERA_MOUSE_SENSITIVITY = 0.003;

// ALL ISLANDS

const ISLANDS = [
    {
        id: "jungle",
        name: "Jungle Island",
        x: -1100,
        z: 0,
        level: 1,
        color: 0x4caf59,
        environment: "jungle",
        peaceful: false
    },
    {
        id: "benge",
        name: "Benge Island",
        x: 0,
        z: 0,
        level: 50,
        color: 0xc6a45b,
        environment: "desert",
        peaceful: false
    },
    {
        id: "ice",
        name: "Ice Island",
        x: 1100,
        z: 0,
        level: 100,
        color: 0xcaf2ff,
        environment: "snow",
        peaceful: false
    },
    {
        id: "volcano",
        name: "Volcano Island",
        x: 2200,
        z: 0,
        level: 150,
        color: 0x5f382b,
        environment: "volcano",
        peaceful: false
    },
    {
        id: "sky",
        name: "Sky Island",
        x: 3300,
        z: 0,
        level: 200,
        color: 0xa0dce2,
        environment: "sky",
        peaceful: false
    },
    {
        id: "galaxy",
        name: "Galaxy Island",
        x: 4400,
        z: 0,
        level: 250,
        color: 0x54499c,
        environment: "galaxy",
        peaceful: false
    },
    {
        id: "middle",
        name: "Middle Island",
        x: 550,
        z: 1100,
        level: 1,
        color: 0x70cf9f,
        environment: "winterHub",
        peaceful: true,
        hasWinterFusion: true
    },
    {
        id: "ocean",
        name: "Ocean Kingdom",
        x: 5500,
        z: 0,
        level: 300,
        color: 0x20bac9,
        environment: "ocean",
        peaceful: false
    },
    {
        id: "ancientDesert",
        name: "Ancient Desert",
        x: 6600,
        z: 0,
        level: 350,
        color: 0xd7ab62,
        environment: "ancientDesert",
        peaceful: false
    },
    {
        id: "cyber",
        name: "Cyber City",
        x: 7700,
        z: 0,
        level: 400,
        color: 0x3949a8,
        environment: "cyber",
        peaceful: false
    },
    {
        id: "celestial",
        name: "Celestial Kingdom",
        x: 8800,
        z: 0,
        level: 450,
        color: 0xd6d1ff,
        environment: "celestial",
        peaceful: false
    }
];

// ALL NPC ENEMIES

const MOBS = [

    // JUNGLE

    {
        id: "monkey",
        name: "Monkey",
        island: "jungle",
        level: 1,
        hp: 90,
        damage: 8,
        money: 80,
        xp: 160,
        item: "Monkey Fur",
        color: 0x8d542e
    },
    {
        id: "gorilla",
        name: "Gorilla",
        island: "jungle",
        level: 15,
        hp: 250,
        damage: 14,
        money: 250,
        xp: 420,
        item: "Gorilla Hide",
        color: 0x494949
    },
    {
        id: "gorillaKing",
        name: "Gorilla King",
        island: "jungle",
        level: 25,
        hp: 450,
        damage: 20,
        money: 650,
        xp: 850,
        item: "King Crown",
        color: 0xffc434,
        boss: true
    },

    // BENGE

    {
        id: "noob",
        name: "Noob",
        island: "benge",
        level: 50,
        hp: 620,
        damage: 25,
        money: 1000,
        xp: 1200,
        item: "Noob Badge",
        color: 0xffeb24
    },
    {
        id: "bacon",
        name: "Bacon",
        island: "benge",
        level: 65,
        hp: 850,
        damage: 30,
        money: 1600,
        xp: 1750,
        item: "Bacon Hair",
        color: 0xb76c36
    },
    {
        id: "baconKing",
        name: "Bacon King",
        island: "benge",
        level: 80,
        hp: 1200,
        damage: 36,
        money: 2600,
        xp: 2600,
        item: "Bacon Crown",
        color: 0xffb849,
        boss: true
    },

    // ICE

    {
        id: "snowman",
        name: "Snowman",
        island: "ice",
        level: 100,
        hp: 1550,
        damage: 42,
        money: 3800,
        xp: 3600,
        item: "Snowball",
        color: 0xffffff
    },
    {
        id: "yeti",
        name: "Yeti",
        island: "ice",
        level: 125,
        hp: 2300,
        damage: 52,
        money: 6000,
        xp: 5300,
        item: "Yeti Fur",
        color: 0xbce4f0,
        boss: true
    },

    // VOLCANO

    {
        id: "lavaWarrior",
        name: "Lava Warrior",
        island: "volcano",
        level: 150,
        hp: 2700,
        damage: 60,
        money: 7500,
        xp: 6500,
        item: "Lava Core",
        color: 0xff7133
    },
    {
        id: "magmaGolem",
        name: "Magma Golem",
        island: "volcano",
        level: 170,
        hp: 3400,
        damage: 70,
        money: 9500,
        xp: 8000,
        item: "Magma Stone",
        color: 0xa64020
    },
    {
        id: "volcanoKing",
        name: "Volcano King",
        island: "volcano",
        level: 190,
        hp: 6500,
        damage: 95,
        money: 16000,
        xp: 14500,
        item: "Volcano Crown",
        color: 0xffaa22,
        boss: true
    },

    // SKY

    {
        id: "skyGuardian",
        name: "Sky Guardian",
        island: "sky",
        level: 200,
        hp: 4300,
        damage: 80,
        money: 12000,
        xp: 10500,
        item: "Sky Feather",
        color: 0xb9ebff
    },
    {
        id: "thunderWarrior",
        name: "Thunder Warrior",
        island: "sky",
        level: 220,
        hp: 5300,
        damage: 90,
        money: 14500,
        xp: 12500,
        item: "Thunder Shard",
        color: 0x21c5ff
    },
    {
        id: "stormKing",
        name: "Storm King",
        island: "sky",
        level: 240,
        hp: 9000,
        damage: 120,
        money: 22000,
        xp: 22000,
        item: "Storm Crown",
        color: 0x4766ff,
        boss: true
    },

    // GALAXY

    {
        id: "galaxyWarrior",
        name: "Galaxy Warrior",
        island: "galaxy",
        level: 250,
        hp: 6700,
        damage: 100,
        money: 17000,
        xp: 15000,
        item: "Star Fragment",
        color: 0x984fe6
    },
    {
        id: "cosmicGuardian",
        name: "Cosmic Guardian",
        island: "galaxy",
        level: 270,
        hp: 8500,
        damage: 115,
        money: 20000,
        xp: 18000,
        item: "Cosmic Crystal",
        color: 0x7c6bff
    },
    {
        id: "galaxyEmperor",
        name: "Galaxy Emperor",
        island: "galaxy",
        level: 290,
        hp: 15000,
        damage: 155,
        money: 40000,
        xp: 35000,
        item: "Galaxy Crown",
        color: 0xff87f1,
        boss: true
    },

    // OCEAN KINGDOM

    {
        id: "seaWarrior",
        name: "Sea Warrior",
        island: "ocean",
        level: 300,
        hp: 18000,
        damage: 165,
        money: 24000,
        xp: 40000,
        item: "Sea Pearl",
        color: 0x20caca
    },
    {
        id: "coralGuardian",
        name: "Coral Guardian",
        island: "ocean",
        level: 320,
        hp: 22000,
        damage: 185,
        money: 30000,
        xp: 48000,
        item: "Coral Crystal",
        color: 0xff8195
    },
    {
        id: "oceanKing",
        name: "Ocean King",
        island: "ocean",
        level: 340,
        hp: 42000,
        damage: 240,
        money: 65000,
        xp: 95000,
        item: "Ocean Crown",
        color: 0x1089df,
        boss: true
    },

    // ANCIENT DESERT

    {
        id: "desertBandit",
        name: "Desert Bandit",
        island: "ancientDesert",
        level: 350,
        hp: 26000,
        damage: 205,
        money: 35000,
        xp: 56000,
        item: "Ancient Cloth",
        color: 0xc69b62
    },
    {
        id: "sandGuardian",
        name: "Sand Guardian",
        island: "ancientDesert",
        level: 370,
        hp: 33000,
        damage: 235,
        money: 42000,
        xp: 68000,
        item: "Sandstone Core",
        color: 0xe8c782
    },
    {
        id: "pharaohKing",
        name: "Pharaoh King",
        island: "ancientDesert",
        level: 390,
        hp: 65000,
        damage: 310,
        money: 90000,
        xp: 130000,
        item: "Pharaoh Crown",
        color: 0xffda55,
        boss: true
    },

    // CYBER CITY

    {
        id: "robotSoldier",
        name: "Robot Soldier",
        island: "cyber",
        level: 400,
        hp: 38000,
        damage: 270,
        money: 48000,
        xp: 76000,
        item: "Robot Circuit",
        color: 0x6578ad
    },
    {
        id: "cyberGuardian",
        name: "Cyber Guardian",
        island: "cyber",
        level: 420,
        hp: 48000,
        damage: 310,
        money: 55000,
        xp: 90000,
        item: "Cyber Core",
        color: 0x24e8ee
    },
    {
        id: "cyberEmperor",
        name: "Cyber Emperor",
        island: "cyber",
        level: 440,
        hp: 85000,
        damage: 390,
        money: 110000,
        xp: 180000,
        item: "Cyber Crown",
        color: 0xc76bff,
        boss: true
    },

    // CELESTIAL KINGDOM

    {
        id: "celestialWarrior",
        name: "Celestial Warrior",
        island: "celestial",
        level: 450,
        hp: 55000,
        damage: 340,
        money: 65000,
        xp: 105000,
        item: "Celestial Feather",
        color: 0xbab1ff
    },
    {
        id: "divineGuardian",
        name: "Divine Guardian",
        island: "celestial",
        level: 470,
        hp: 70000,
        damage: 410,
        money: 78000,
        xp: 125000,
        item: "Divine Crystal",
        color: 0xffeac0
    },
    {
        id: "celestialEmperor",
        name: "Celestial Emperor",
        island: "celestial",
        level: 490,
        hp: 140000,
        damage: 500,
        money: 150000,
        xp: 250000,
        item: "Celestial Crown",
        color: 0xffffff,
        boss: true
    }
];
const QUESTS = MOBS.map(mob => ({

    id: mob.id,

    mobId: mob.id,

    name: `Defeat ${mob.name}`,

    island: mob.island,

    level: mob.level,

    requiredKills: questKillsFor(mob.id),

    xp: questBaseXPFor(mob),

    money: Math.floor(mob.money * 3),

    boss: Boolean(mob.boss)

}));

// ============================================================

// 6. EXISTING WEAPONS

// ============================================================

const WEAPONS = [

    {id:"karate",name:"Karate",level:1,price:0,damage:22,range:5,type:"melee",category:"fighting"},

    {id:"knife",name:"Knife",level:10,price:1000,damage:32,range:5,type:"melee",category:"sword"},

    {id:"katana",name:"Katana",level:30,price:4500,damage:55,range:8,type:"melee",category:"sword"},

    {id:"revolver",name:"Revolver",level:50,price:7000,damage:85,range:65,type:"gun",category:"gun"},

    {id:"scythe",name:"Scythe",level:90,price:15000,damage:120,range:10,type:"melee",category:"sword"},

    {id:"sniper",name:"Sniper",level:125,price:100000,damage:190,range:130,type:"gun",category:"gun"},

    {id:"thunderBlade",name:"Thunder Blade",level:100,price:25000,damage:145,range:11,type:"melee",category:"sword"},

    {id:"plasmaBlaster",name:"Plasma Blaster",level:60,price:12000,damage:108,range:80,type:"gun",category:"gun"},

    {id:"electricCombat",name:"Electric Combat",level:55,price:10000,damage:72,range:7,type:"melee",category:"fighting"},

    {id:"infernoBlade",name:"Inferno Blade",level:100,price:0,damage:220,range:13,type:"melee",category:"sword",fusion:true},

    {id:"frozenKatana",name:"Frozen Katana",level:100,price:0,damage:205,range:12,type:"melee",category:"sword",fusion:true},

    {id:"shadowScythe",name:"Shadow Scythe",level:90,price:0,damage:235,range:15,type:"melee",category:"sword",fusion:true},

    {id:"cosmicRifle",name:"Cosmic Rifle",level:125,price:0,damage:295,range:145,type:"gun",category:"gun",fusion:true},

    {id:"goldenRevolver",name:"Golden Revolver",level:60,price:0,damage:190,range:85,type:"gun",category:"gun",fusion:true},

    {id:"thunderDragon",name:"Thunder Dragon Style",level:55,price:0,damage:165,range:12,type:"melee",category:"fighting",fusion:true},

    {id:"snowSaber",name:"Snow Saber",level:155,price:35000,damage:240,range:13,type:"melee",category:"sword"},

    {id:"crystalBlade",name:"Crystal Blade",level:205,price:60000,damage:335,range:15,type:"melee",category:"sword"},

    {id:"blizzardScythe",name:"Blizzard Scythe",level:155,price:0,damage:345,range:17,type:"melee",category:"sword",fusion:true},

    {id:"frostEmperor",name:"Frost Emperor Blade",level:205,price:0,damage:440,range:18,type:"melee",category:"sword",fusion:true},

    {id:"iceRevolver",name:"Ice Revolver",level:175,price:40000,damage:260,range:90,type:"gun",category:"gun"},

    {id:"snowstormRifle",name:"Snowstorm Rifle",level:230,price:95000,damage:370,range:140,type:"gun",category:"gun"},

    {id:"crystalSniper",name:"Crystal Sniper",level:230,price:0,damage:510,range:175,type:"gun",category:"gun",fusion:true},

    {id:"frostCombat",name:"Frost Combat",level:180,price:50000,damage:280,range:9,type:"melee",category:"fighting"},

    {id:"blizzardDragon",name:"Blizzard Dragon Style",level:180,price:0,damage:480,range:16,type:"melee",category:"fighting",fusion:true}

];

// ============================================================

// 7. EXISTING CARS

// ============================================================

const CARS = [

    {id:"flyer",name:"Flyer Airplane",level:25,price:3000,speed:30,flying:true},

    {id:"rus",name:"Rus Bus",level:70,price:10000,speed:35},

    {id:"slap",name:"Slap Pickup Truck",level:110,price:20000,speed:40},

    {id:"lamborghini",name:"Lamborghini",level:105,price:35000,speed:48},

    {id:"firetruck",name:"Fire Truck",level:75,price:14000,speed:32},

    {id:"ruserginhi",name:"Ruserginhi",level:105,price:0,speed:60,fusion:true},

    {id:"flytruck",name:"Flytruck",level:75,price:0,speed:49,fusion:true,flying:true},

    {id:"slaperginhi",name:"Slaperginhi",level:110,price:0,speed:53,fusion:true},

    {id:"frostLamborghini",name:"Frost Lamborghini",level:160,price:45000,speed:53},

    {id:"blizzardTruck",name:"Blizzard Truck",level:210,price:70000,speed:43},

    {id:"frostFlyer",name:"Frost Flyer",level:160,price:0,speed:62,fusion:true,flying:true},

    {id:"iceTitan",name:"Ice Titan",level:210,price:0,speed:49,fusion:true}

];

// ============================================================

// 8. EXISTING WINTER CARS

// ============================================================

const WINTER_CARS = [

    {

        id:"snowmobile",

        name:"Snowmobile",

        level:35,

        price:6000,

        speed:45,

        color:0x9deaff,

        ability:"Snow Dash",

        winter:true

    },

    {

        id:"iceRacer",

        name:"Ice Racer",

        level:75,

        price:18000,

        speed:57,

        color:0x36cfff,

        ability:"Ice Nitro",

        winter:true

    },

    {

        id:"arcticTruck",

        name:"Arctic Truck",

        level:120,

        price:32000,

        speed:49,

        color:0xe3faff,

        ability:"Frozen Slam",

        winter:true

    },

    {

        id:"glacierLamborghini",

        name:"Glacier Lamborghini",

        level:160,

        price:0,

        speed:75,

        color:0x38deff,

        ability:"Glacier Nitro",

        fusion:true,

        winter:true

    },

    {

        id:"blizzardJet",

        name:"Blizzard Jet",

        level:190,

        price:0,

        speed:85,

        color:0xc2efff,

        ability:"Blizzard Missiles",

        fusion:true,

        flying:true,

        winter:true

    },

    {

        id:"frostDragonCar",

        name:"Frost Dragon Car",

        level:220,

        price:0,

        speed:95,

        color:0x76dcff,

        ability:"Dragon Blizzard",

        fusion:true,

        flying:true,

        winter:true

    },

    {

        id:"iceEmperorBus",

        name:"Ice Emperor Bus",

        level:240,

        price:0,

        speed:72,

        color:0x8deaff,

        ability:"Emperor Freeze",

        fusion:true,

        winter:true

    },

    {

        id:"frozenGalaxyRacer",

        name:"Frozen Galaxy Racer",

        level:290,

        price:0,

        speed:115,

        color:0x9c79ff,

        ability:"Frozen Galaxy Storm",

        fusion:true,

        flying:true,

        winter:true

    }

];

// ============================================================

// 9. EXISTING WINTER SWORDS

// ============================================================

const WINTER_SWORDS = [

    {id:"snowSword",name:"Snow Sword",level:30,price:4000,damage:65,range:8,type:"melee",category:"sword",color:0xe5faff,ability:"Snow Slash",winter:true},

    {id:"iceDagger",name:"Ice Dagger",level:65,price:9000,damage:110,range:6,type:"melee",category:"sword",color:0x5edfff,ability:"Ice Strike",winter:true},

    {id:"crystalKatana",name:"Crystal Katana",level:130,price:27000,damage:230,range:13,type:"melee",category:"sword",color:0x9afaff,ability:"Crystal Slash",winter:true},

    {id:"iceEmperorKatana",name:"Ice Emperor Katana",level:170,price:0,damage:360,range:16,type:"melee",category:"sword",color:0xa4efff,ability:"Emperor Slash",fusion:true,winter:true},

    {id:"frostReaper",name:"Frost Reaper",level:200,price:0,damage:450,range:19,type:"melee",category:"sword",color:0x74dfff,ability:"Frost Reap",fusion:true,winter:true},

    {id:"blizzardDragonBlade",name:"Blizzard Dragon Blade",level:250,price:0,damage:620,range:22,type:"melee",category:"sword",color:0x59baff,ability:"Blizzard Dragon",fusion:true,winter:true},

    {id:"frozenGalaxyScythe",name:"Frozen Galaxy Scythe",level:290,price:0,damage:850,range:27,type:"melee",category:"sword",color:0x9b77ff,ability:"Galaxy Frost",fusion:true,winter:true}

];

// ============================================================

// 10. EXISTING WINTER GUNS

// ============================================================

const WINTER_GUNS = [

    {id:"frostPistol",name:"Frost Pistol",level:45,price:6000,damage:85,range:70,type:"gun",category:"gun",color:0x9cefff,ability:"Frost Bullet",winter:true},

    {id:"snowballLauncher",name:"Snowball Launcher",level:90,price:16000,damage:165,range:95,type:"gun",category:"gun",color:0xffffff,ability:"Snowball Burst",winter:true},

    {id:"blizzardRifle",name:"Blizzard Rifle",level:150,price:38000,damage:280,range:145,type:"gun",category:"gun",color:0x5ddfff,ability:"Blizzard Barrage",winter:true},

    {id:"crystalDestroyer",name:"Crystal Destroyer",level:190,price:0,damage:460,range:170,type:"gun",category:"gun",color:0x79cfff,ability:"Crystal Blast",fusion:true,winter:true},

    {id:"frozenEmperorSniper",name:"Frozen Emperor Sniper",level:250,price:0,damage:750,range:210,type:"gun",category:"gun",color:0xa7efff,ability:"Emperor Shot",fusion:true,winter:true},

    {id:"galacticIceCannon",name:"Galactic Ice Cannon",level:290,price:0,damage:1050,range:240,type:"gun",category:"gun",color:0xaa79ff,ability:"Galactic Ice Beam",fusion:true,winter:true}

];

// ============================================================

// 11. EXISTING WINTER FIGHTING STYLES

// ============================================================

const WINTER_STYLES = [

    {id:"snowCombat",name:"Snow Combat",level:35,price:5500,damage:75,range:7,type:"melee",category:"fighting",color:0xffffff,ability:"Snow Punch",winter:true},

    {id:"iceBoxing",name:"Ice Boxing",level:115,price:22000,damage:190,range:9,type:"melee",category:"fighting",color:0x77eaff,ability:"Frozen Uppercut",winter:true},

    {id:"winterDragonStyle",name:"Winter Dragon Style",level:180,price:0,damage:380,range:15,type:"melee",category:"fighting",color:0x4bcaff,ability:"Dragon Ice Punch",fusion:true,winter:true},

    {id:"frostEmperorCombat",name:"Frost Emperor Combat",level:245,price:0,damage:620,range:20,type:"melee",category:"fighting",color:0x92eaff,ability:"Emperor Blizzard Fists",fusion:true,winter:true},

    {id:"cosmicBlizzardStyle",name:"Cosmic Blizzard Style",level:290,price:0,damage:900,range:26,type:"melee",category:"fighting",color:0xad7dff,ability:"Cosmic Frozen Dragon",fusion:true,winter:true}

];

// ============================================================

// 12. VERSION 2.7 — 7 NEW CARS

// ============================================================

const NEW_CARS_27 = [

    // SHOP

    {

        id:"bugatti",

        name:"Bugatti",

        level:310,

        price:120000,

        speed:120,

        color:0x159cff,

        ability:"Hyper Nitro",

        category:"car"

    },

    {

        id:"policeCar",

        name:"Police Car",

        level:340,

        price:150000,

        speed:105,

        color:0x173d8c,

        ability:"Police Pursuit",

        category:"car"

    },

    {

        id:"formulaRacer",

        name:"Formula Racer",

        level:400,

        price:220000,

        speed:145,

        color:0xff3e3e,

        ability:"Formula Boost",

        category:"car"

    },

    // WINTER FUSIONS

    {

        id:"frozenBugatti",

        name:"Frozen Bugatti",

        level:350,

        price:0,

        speed:150,

        color:0x74eaff,

        ability:"Frozen Hyperdrive",

        category:"car",

        winter:true,

        fusion:true

    },

    {

        id:"arcticMonsterTruck",

        name:"Arctic Monster Truck",

        level:390,

        price:0,

        speed:110,

        color:0xd8faff,

        ability:"Arctic Ground Slam",

        category:"car",

        winter:true,

        fusion:true

    },

    {

        id:"blizzardHypercar",

        name:"Blizzard Hypercar",

        level:450,

        price:0,

        speed:165,

        color:0x66d8ff,

        ability:"Blizzard Overdrive",

        category:"car",

        winter:true,

        fusion:true

    },

    {

        id:"frostDragonRider",

        name:"Frost Dragon Rider",

        level:480,

        price:0,

        speed:170,

        color:0x98dfff,

        ability:"Frost Dragon Flight",

        category:"car",

        winter:true,

        fusion:true,

        flying:true

    }

];

// ============================================================

// 13. VERSION 2.7 — 6 NEW SWORDS

// ============================================================

const NEW_SWORDS_27 = [

    // SHOP

    {

        id:"dualKatanas",

        name:"Dual Katanas",

        level:310,

        price:110000,

        damage:1050,

        range:17,

        type:"melee",

        category:"sword",

        color:0xe3e8ff,

        ability:"Double Slash"

    },

    {

        id:"shadowSaber",

        name:"Shadow Saber",

        level:390,

        price:180000,

        damage:1550,

        range:20,

        type:"melee",

        category:"sword",

        color:0x8d54ff,

        ability:"Shadow Strike"

    },

    // WINTER FUSIONS

    {

        id:"frostTrident",

        name:"Frost Trident",

        level:325,

        price:0,

        damage:1350,

        range:22,

        type:"melee",

        category:"sword",

        color:0x6deaff,

        ability:"Frozen Trident Storm",

        winter:true,

        fusion:true

    },

    {

        id:"glacialGreatsword",

        name:"Glacial Greatsword",

        level:375,

        price:0,

        damage:1750,

        range:24,

        type:"melee",

        category:"sword",

        color:0xc7f6ff,

        ability:"Glacial Earthquake",

        winter:true,

        fusion:true

    },

    {

        id:"frozenThunderScythe",

        name:"Frozen Thunder Scythe",

        level:425,

        price:0,

        damage:2250,

        range:27,

        type:"melee",

        category:"sword",

        color:0x69c2ff,

        ability:"Frozen Thunderstorm",

        winter:true,

        fusion:true

    },

    {

        id:"iceCelestialBlade",

        name:"Ice Celestial Blade",

        level:490,

        price:0,

        damage:3100,

        range:30,

        type:"melee",

        category:"sword",

        color:0xdceaff,

        ability:"Celestial Ice Judgment",

        winter:true,

        fusion:true

    }

];

// ============================================================

// 14. VERSION 2.7 — 5 NEW GUNS

// ============================================================

const NEW_GUNS_27 = [

    // SHOP

    {

        id:"desertEagle",

        name:"Desert Eagle",

        level:315,

        price:125000,

        damage:1120,

        range:145,

        type:"gun",

        category:"gun",

        color:0xddd4ad,

        ability:"Eagle Shot"

    },

    {

        id:"assaultRifle",

        name:"Assault Rifle",

        level:375,

        price:175000,

        damage:1450,

        range:170,

        type:"gun",

        category:"gun",

        color:0x333d55,

        ability:"Rapid Fire"

    },

    {

        id:"plasmaCannon",

        name:"Plasma Cannon",

        level:450,

        price:260000,

        damage:2200,

        range:220,

        type:"gun",

        category:"gun",

        color:0x52efff,

        ability:"Plasma Explosion"

    },

    // WINTER FUSIONS

    {

        id:"blizzardShotgun",

        name:"Blizzard Shotgun",

        level:380,

        price:0,

        damage:1950,

        range:110,

        type:"gun",

        category:"gun",

        color:0xa5edff,

        ability:"Blizzard Burst",

        winter:true,

        fusion:true

    },

    {

        id:"frozenCosmicSniper",

        name:"Frozen Cosmic Sniper",

        level:480,

        price:0,

        damage:3500,

        range:300,

        type:"gun",

        category:"gun",

        color:0x9c80ff,

        ability:"Cosmic Freeze Shot",

        winter:true,

        fusion:true

    }

];

// ============================================================

// 15. VERSION 2.7 — 4 NEW FIGHTING STYLES

// ============================================================

const NEW_STYLES_27 = [

    // SHOP

    {

        id:"boxing",

        name:"Boxing",

        level:300,

        price:85000,

        damage:1000,

        range:10,

        type:"melee",

        category:"fighting",

        color:0xff6565,

        ability:"Power Uppercut"

    },

    {

        id:"taekwondo",

        name:"Taekwondo",

        level:390,

        price:160000,

        damage:1600,

        range:12,

        type:"melee",

        category:"fighting",

        color:0xffdd77,

        ability:"Flying Dragon Kick"

    },

    // WINTER FUSIONS

    {

        id:"frozenDragonFist",

        name:"Frozen Dragon Fist",

        level:410,

        price:0,

        damage:2150,

        range:19,

        type:"melee",

        category:"fighting",

        color:0x6adfff,

        ability:"Frozen Dragon Punch",

        winter:true,

        fusion:true

    },

    {

        id:"arcticCombat",

        name:"Arctic Combat",

        level:470,

        price:0,

        damage:2900,

        range:23,

        type:"melee",

        category:"fighting",

        color:0xe2faff,

        ability:"Arctic Fury",

        winter:true,

        fusion:true

    }

];

registerUniqueItems(CARS, WINTER_CARS);

registerUniqueItems(CARS, NEW_CARS_27);

registerUniqueItems(WEAPONS, WINTER_SWORDS);

registerUniqueItems(WEAPONS, WINTER_GUNS);

registerUniqueItems(WEAPONS, WINTER_STYLES);

registerUniqueItems(WEAPONS, NEW_SWORDS_27);

registerUniqueItems(WEAPONS, NEW_GUNS_27);

registerUniqueItems(WEAPONS, NEW_STYLES_27);

// ============================================================

// 17. OLD FUSION RECIPES

// ============================================================

// The original machine is retired.

// These definitions remain for old saved fusion progress.

const FUSIONS = [

    {id:"ruserginhi",parts:["rus","lamborghini"],kind:"car"},

    {id:"flytruck",parts:["flyer","firetruck"],kind:"car"},

    {id:"slaperginhi",parts:["slap","lamborghini"],kind:"car"},

    {id:"infernoBlade",parts:["thunderBlade","scythe"],kind:"weapon"},

    {id:"frozenKatana",parts:["katana","thunderBlade"],kind:"weapon"},

    {id:"shadowScythe",parts:["scythe","katana"],kind:"weapon"},

    {id:"cosmicRifle",parts:["sniper","plasmaBlaster"],kind:"weapon"},

    {id:"goldenRevolver",parts:["revolver","plasmaBlaster"],kind:"weapon"},

    {id:"thunderDragon",parts:["karate","electricCombat"],kind:"weapon"},

    {id:"frostFlyer",parts:["flyer","frostLamborghini"],kind:"car"},

    {id:"iceTitan",parts:["slap","blizzardTruck"],kind:"car"},

    {id:"blizzardScythe",parts:["scythe","snowSaber"],kind:"weapon"},

    {id:"frostEmperor",parts:["crystalBlade","frozenKatana"],kind:"weapon"},

    {id:"crystalSniper",parts:["sniper","snowstormRifle"],kind:"weapon"},

    {id:"blizzardDragon",parts:["frostCombat","thunderDragon"],kind:"weapon"}

];

// ============================================================

// 18. WINTER FUSE RECIPES

// ============================================================

const WINTER_FUSIONS = [

    // EXISTING WINTER CAR FUSIONS

    {

        id:"glacierLamborghini",

        parts:["lamborghini","frostLamborghini"],

        kind:"car",

        snowflakes:75

    },

    {

        id:"blizzardJet",

        parts:["flyer","frostFlyer"],

        kind:"car",

        snowflakes:85

    },

    {

        id:"frostDragonCar",

        parts:["glacierLamborghini","blizzardJet"],

        kind:"car",

        snowflakes:150

    },

    {

        id:"iceEmperorBus",

        parts:["rus","iceTitan"],

        kind:"car",

        snowflakes:100

    },

    {

        id:"frozenGalaxyRacer",

        parts:["frostDragonCar","ruserginhi"],

        kind:"car",

        snowflakes:200

    },

    // EXISTING WINTER SWORD FUSIONS

    {

        id:"iceEmperorKatana",

        parts:["katana","snowSaber"],

        kind:"weapon",

        snowflakes:50

    },

    {

        id:"frostReaper",

        parts:["scythe","crystalBlade"],

        kind:"weapon",

        snowflakes:65

    },

    {

        id:"blizzardDragonBlade",

        parts:["iceEmperorKatana","frostReaper"],

        kind:"weapon",

        snowflakes:125

    },

    {

        id:"frozenGalaxyScythe",

        parts:["blizzardDragonBlade","shadowScythe"],

        kind:"weapon",

        snowflakes:175

    },

    // EXISTING WINTER GUN FUSIONS

    {

        id:"crystalDestroyer",

        parts:["sniper","iceRevolver"],

        kind:"weapon",

        snowflakes:75

    },

    {

        id:"frozenEmperorSniper",

        parts:["crystalDestroyer","snowstormRifle"],

        kind:"weapon",

        snowflakes:140

    },

    {

        id:"galacticIceCannon",

        parts:["frozenEmperorSniper","cosmicRifle"],

        kind:"weapon",

        snowflakes:200

    },

    // EXISTING WINTER FIGHTING FUSIONS

    {

        id:"winterDragonStyle",

        parts:["karate","frostCombat"],

        kind:"weapon",

        snowflakes:60

    },

    {

        id:"frostEmperorCombat",

        parts:["winterDragonStyle","iceBoxing"],

        kind:"weapon",

        snowflakes:125

    },

    {

        id:"cosmicBlizzardStyle",

        parts:["frostEmperorCombat","thunderDragon"],

        kind:"weapon",

        snowflakes:200

    },

    // ========================================================

    // VERSION 2.7 — NEW WINTER CAR FUSIONS

    // ========================================================

    {

        id:"frozenBugatti",

        parts:["bugatti","iceRacer"],

        kind:"car",

        snowflakes:95

    },

    {

        id:"arcticMonsterTruck",

        parts:["arcticTruck","blizzardTruck"],

        kind:"car",

        snowflakes:100

    },

    {

        id:"blizzardHypercar",

        parts:["frozenBugatti","formulaRacer"],

        kind:"car",

        snowflakes:150

    },

    {

        id:"frostDragonRider",

        parts:["blizzardHypercar","frostDragonCar"],

        kind:"car",

        snowflakes:200

    },

    // ========================================================

    // VERSION 2.7 — NEW WINTER SWORD FUSIONS

    // ========================================================

    {

        id:"frostTrident",

        parts:["snowSword","crystalKatana"],

        kind:"weapon",

        snowflakes:65

    },

    {

        id:"glacialGreatsword",

        parts:["frostTrident","crystalBlade"],

        kind:"weapon",

        snowflakes:95

    },

    {

        id:"frozenThunderScythe",

        parts:["blizzardScythe","thunderBlade"],

        kind:"weapon",

        snowflakes:125

    },

    {

        id:"iceCelestialBlade",

        parts:["glacialGreatsword","frozenThunderScythe"],

        kind:"weapon",

        snowflakes:175

    },

    // ========================================================

    // VERSION 2.7 — NEW WINTER GUN FUSIONS

    // ========================================================

    {

        id:"blizzardShotgun",

        parts:["snowballLauncher","blizzardRifle"],

        kind:"weapon",

        snowflakes:100

    },

    {

        id:"frozenCosmicSniper",

        parts:["crystalSniper","frozenEmperorSniper"],

        kind:"weapon",

        snowflakes:170

    },

    // ========================================================

    // VERSION 2.7 — NEW WINTER FIGHTING FUSIONS

    // ========================================================

    {

        id:"frozenDragonFist",

        parts:["winterDragonStyle","iceBoxing"],

        kind:"weapon",

        snowflakes:110

    },

    {

        id:"arcticCombat",

        parts:["frozenDragonFist","frostCombat"],

        kind:"weapon",

        snowflakes:150

    }

];

// ============================================================

// 20. ALL 15 REBIRTHS

// ============================================================

const REBIRTHS = [

    {level:50,money:10000},

    {level:75,money:30000},

    {level:100,money:70000},

    {level:125,money:130000},

    {level:150,money:250000},

    {level:175,money:400000},

    {level:200,money:600000},

    {level:225,money:850000},

    {level:250,money:1200000},

    {level:300,money:1600000},

    // NEW REBIRTHS

    {level:350,money:250000},

    {level:375,money:350000},

    {level:400,money:500000},

    {level:450,money:750000},

    {level:500,money:1000000}

];

// ============================================================

// 21. TITLES

// ============================================================

const TITLES = [

    {

        id:"monster",

        name:"Monster Hunter",

        description:"Defeat 100 NPCs",

        goal:100,

        stat:"npcKills"

    },

    {

        id:"bloodrot",

        name:"Bloodrot Master",

        description:"Collect 1,000 Bloodrot Coins",

        goal:1000,

        stat:"totalBloodrot"

    },

    {

        id:"fusion",

        name:"Fuse Master",

        description:"Unlock every original fusion item"

    },

    {

        id:"snow",

        name:"Snowflake Master",

        description:"Collect 1,000 Snowflakes",

        goal:1000,

        stat:"totalSnowflakes"

    },

    {

        id:"rebirth",

        name:"Rebirth Completer",

        description:"Complete all 15 rebirths",

        goal:15,

        stat:"rebirths"

    },

    {

        id:"candy",

        name:"Candy Collector",

        description:"Collect 1,000 Candy Coins",

        goal:1000,

        stat:"totalCandy"

    },

    {

        id:"candyKing",

        name:"Candy King",

        description:"Collect 10,000 Candy Coins",

        goal:10000,

        stat:"totalCandy"

    },

    {

        id:"oceanChampion",

        name:"Ocean Champion",

        description:"Defeat the Ocean King",

        boss:"oceanKing"

    },

    {

        id:"pharaohSlayer",

        name:"Pharaoh Slayer",

        description:"Defeat the Pharaoh King",

        boss:"pharaohKing"

    },

    {

        id:"cyberLegend",

        name:"Cyber Legend",

        description:"Defeat the Cyber Emperor",

        boss:"cyberEmperor"

    },

    {

        id:"celestialHero",

        name:"Celestial Hero",

        description:"Defeat the Celestial Emperor",

        boss:"celestialEmperor"

    },

    {

        id:"level500",

        name:"Maximum Legend",

        description:"Reach Level 500",

        goal:500,

        stat:"level"

    }

];

// ============================================================

// 22. WINTER CALENDAR

// ============================================================

const WINTER_REWARDS = [

    {

        type:"snowflakes",

        name:"Snowflakes",

        chance:30,

        minimum:50,

        maximum:100

    },

    {

        type:"money",

        name:"Money",

        chance:20,

        minimum:5000,

        maximum:15000

    },

    {

        type:"xp",

        name:"XP",

        chance:20,

        minimum:5000,

        maximum:20000

    },

    {

        type:"car",

        name:"Random Car",

        chance:10

    },

    {

        type:"sword",

        name:"Random Sword",

        chance:8

    },

    {

        type:"gun",

        name:"Random Gun",

        chance:6

    },

    {

        type:"fighting",

        name:"Random Fighting Style",

        chance:4

    },

    {

        type:"rare",

        name:"Rare Winter Gift",

        chance:2

    }

];

// ============================================================

// 23. CANDY MUTATION REWARDS

// ============================================================

const CANDY_WHEEL_REWARDS = [

    {

        id:"candyXP",

        name:"10,000 XP",

        type:"xp",

        amount:10000,

        weight:25

    },

    {

        id:"candyBigXP",

        name:"30,000 XP",

        type:"xp",

        amount:30000,

        weight:12

    },

    {

        id:"candyMoney",

        name:"$10,000",

        type:"money",

        amount:10000,

        weight:20

    },

    {

        id:"candyBigMoney",

        name:"$35,000",

        type:"money",

        amount:35000,

        weight:9

    },

    {

        id:"candySnowflakes",

        name:"50 Snowflakes",

        type:"snowflakes",

        amount:50,

        weight:12

    },

    {

        id:"candyBigSnowflakes",

        name:"100 Snowflakes",

        type:"snowflakes",

        amount:100,

        weight:5

    },

    {

        id:"candySpeed",

        name:"15-Minute Speed Boost",

        type:"speedBoost",

        duration:15 * 60 * 1000,

        weight:8

    },

    {

        id:"candyDamage",

        name:"15-Minute Damage Boost",

        type:"damageBoost",

        duration:15 * 60 * 1000,

        weight:6

    },

    {

        id:"candyLegendary",

        name:"Legendary XP Reward",

        type:"xp",

        amount:100000,

        weight:3

    }

];

// ============================================================

// 24. REDEEM CODES

// ============================================================

const REDEEM_CODES = {

    GIVE_100: {

        type:"snowflakes",

        amount:100,

        message:"100 Snowflakes redeemed!"

    },

    CANDY27: {

        type:"candyCoins",

        amount:100,

        message:"100 Candy Coins redeemed!"

    },

    BLOXCARS27: {

        type:"xp",

        amount:10000,

        message:"10,000 XP redeemed!"

    },

    RELEASE27: {

        type:"money",

        amount:5000,

        message:"$5,000 redeemed!"

    },

    SPEEDBOOST: {

        type:"speedBoost",

        duration:15 * 60 * 1000,

        message:"15-minute Speed Boost activated!"

    },

    WINTERDAY2: {

        type:"snowflakes",

        amount:50,

        message:"50 Snowflakes redeemed!"

    },

    THANKYOU: {

        type:"xp",

        amount:5000,

        message:"5,000 XP redeemed!"

    }

};

// ============================================================

// 25. LEADERBOARD CATEGORIES

// ============================================================

const LEADERBOARD_CATEGORIES = [

    {

        id:"level",

        name:"Highest Level",

        icon:"⭐",

        field:"level"

    },

    {

        id:"money",

        name:"Richest Players",

        icon:"💰",

        field:"money"

    },

    {

        id:"snowflakes",

        name:"Most Snowflakes",

        icon:"❄️",

        field:"snowflakes"

    },

    {

        id:"bloodrotCoins",

        name:"Most Bloodrot Coins",

        icon:"🩸",

        field:"bloodrotCoins"

    },

    {

        id:"candyCoins",

        name:"Most Candy Coins",

        icon:"🍬",

        field:"candyCoins"

    },

    {

        id:"rebirths",

        name:"Most Rebirths",

        icon:"🔄",

        field:"rebirths"

    },

    {

        id:"npcKills",

        name:"Most NPC Defeats",

        icon:"⚔️",

        field:"npcKills"

    }

];

const GAME_DATA_ERRORS = validateGameData();

if (GAME_DATA_ERRORS.length > 0) {

    console.error(

        "Blox Cars game data errors:",

        GAME_DATA_ERRORS

    );

} else {

    console.log(

        "Blox Cars 2.7 game data validation passed."

    );

}

// ============================================================

// END OF PART 2 OF 10

// NEXT: ACCOUNTS, SIGN IN, SIGN UP, SAVE DATA,

// PLAYER PROGRESSION, LEVELS, REBIRTHS AND CODES

//

// KEEP THE SCRIPT TAG OPEN.

// ============================================================

                // ============================================================

// BLOX CARS VERSION 2.9

// PART 3 OF 10

// ACCOUNTS, SAVING, LEVELS, QUESTS, REBIRTHS, CODES

// ============================================================

// ============================================================

// 1. GAME STATE

// ============================================================

let accounts = {};

let player = null;

let currentUsername = null;

let signInMode = false;

let authBusy = false;

let playing = false;

let scene = null;

let camera = null;

let renderer = null;

let clock = null;

let worldReady = false;

let playerModel = null;

let playerRig = null;

let mobs = [];

let bosses = [];

let questMasters = [];

let winterObjects = [];

let effects = [];

let candyDrops = [];

let bloodrotDrops = [];

let lastCandyHour = "";

let candyWasActive = false;

let keys = {};

let yaw = 0;

let pitch = 0.18;

let mouseDown = false;

let mouseDragged = false;

let walking = false;

let walkTime = 0;

let attackTime = 0;

let lastAttack = 0;

let lastDash = 0;

let lastSave = 0;

let lastSpecial = 0;

let winterState = null;

let toastTimer = null;

let flying = false;

let specialGlow = 0;

let activeMenuName = "";

let selectedQuestId = null;

// ============================================================

// 20. STATS

// ============================================================

const STAT_CATEGORIES = [

    {

        id:"melee",

        name:"Melee",

        icon:"🥊",

        description:"Improves fighting-style damage."

    },

    {

        id:"defense",

        name:"Defense",

        icon:"❤️",

        description:"Improves maximum health."

    },

    {

        id:"sword",

        name:"Sword",

        icon:"⚔️",

        description:"Improves sword damage."

    },

    {

        id:"gun",

        name:"Gun",

        icon:"🔫",

        description:"Improves gun damage."

    },

    {

        id:"cars",

        name:"Car",

        icon:"🚗",

        description:"Improves vehicle performance."

    }

];

// ============================================================

// 33. LOGIN BUTTON CONNECTIONS

// ============================================================

// Bind the existing buttons safely.

if ($("authToggle")) {

    $("authToggle").addEventListener(

        "click",

        toggleAuth

    );

}

if ($("authSubmit")) {

    $("authSubmit").addEventListener(

        "click",

        submitAuth

    );

}

if ($("password")) {

    $("password").addEventListener(

        "keydown",

        event => {

            if (event.key === "Enter") {

                event.preventDefault();

                submitAuth();

            }

        }

    );

}

if ($("username")) {

    $("username").addEventListener(

        "keydown",

        event => {

            if (event.key === "Enter") {

                event.preventDefault();

                $("password")?.focus();

            }

        }

    );

}

// ============================================================

// 34. LOAD ACCOUNTS

// ============================================================

loadAccounts();

// Do not automatically log into another player's account.

// The player must enter their username and password.

if ($("auth")) {

    $("auth").classList.remove("hidden");

}

// ============================================================

// END OF PART 3 OF 10

//

// NEXT PART:

// 3D WORLD, ISLAND GENERATION, TERRAIN,

// OCEANS, BUILDINGS, WINTER DECORATIONS,

// PLAYER AVATAR, CAMERA AND MOVEMENT.

//

// DO NOT CLOSE THE SCRIPT TAG YET.

// ============================================================

            // ============================================================

// BLOX CARS VERSION 2.9

// PART 4 OF 10

// 3D WORLD, ISLANDS, AVATAR, MOVEMENT AND CAMERA

// ============================================================

// ============================================================

// 1. WORLD OBJECT COLLECTIONS

// ============================================================

let worldGroup = null;

let islandGroups = new Map();

let sceneryObjects = [];

let decorativeLights = [];

let oceanMesh = null;

let skyMesh = null;

let cameraYaw = 0;

let cameraPitch = 0.24;

let cameraDistance = CAMERA_DEFAULT_DISTANCE;

let playerVelocityY = 0;

let playerGrounded = true;

let playerMoving = false;

let playerRunning = false;

let playerFlying = false;

let walkingAnimationTime = 0;

let attackAnimationRemaining = 0;

let dashRemaining = 0;

let dashDirection = null;

let lastDashTime = -1000;

let animationFrameId = null;

let lastFrameTime = 0;

let gameWorldInitialized = false;

let gameAnimationStarted = false;

const WORLD_WATER_LEVEL = 0;

const WORLD_GROUND_LEVEL = 2.5;

const WORLD_MIN_X = -1700;

const WORLD_MAX_X = 15000;

const WORLD_MIN_Z = -1800;

const WORLD_MAX_Z = 1900;

// ============================================================

// 41. GAME INPUT LISTENERS

// ============================================================

let inputListenersInstalled = false;

// ============================================================

// END OF PART 4 OF 10

//

// NEXT:

// NPCS, BOSSES, QUEST MASTERS,

// ENEMY AI, COMBAT, DAMAGE,

// MOB DROPS, ATTACK EFFECTS AND ABILITIES.

//

// KEEP THE SCRIPT TAG OPEN.

// ============================================================

        // ============================================================

// BLOX CARS VERSION 2.9

// PART 5 OF 10

// NPCS, BOSSES, QUEST MASTERS, COMBAT AND EFFECTS

// ============================================================

// ============================================================

// 1. COMBAT CONFIGURATION

// ============================================================

const NPC_ATTACK_DISTANCE = 9;

const NPC_CHASE_DISTANCE = 24;

const NPC_RETURN_DISTANCE = 45;

const NPC_INTERACTION_DISTANCE = 18;

const NPC_ATTACK_COOLDOWN = 1.5;

const NPC_RESPAWN_TIME = 12000;

const PLAYER_ATTACK_COOLDOWN = 0.42;

const MOB_DROP_CHANCE = 0.35;

const MOB_NORMAL_COUNT = 6;

const MOB_BOSS_COUNT = 1;

let npcWorldInitialized = false;

let npcWorldScene = null;

let activeQuestMaster = null;

let damageNumbers = [];

// ============================================================

// 34. SPECIAL ABILITY KEY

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

                target.isContentEditable

            )

        ) {

            return;

        }

        if (

            event.key.toLowerCase() === "z" &&

            !event.repeat &&

            gameplayActive()

        ) {

            useSpecialAbility();

        }

    }

);

// ============================================================

// END OF PART 5 OF 10

//

// NEXT:

// WINTER FUSE MACHINE,

// RECIPE REQUIREMENTS,

// 5-MINUTE FUSION TIMER,

// ITEM CONSUMPTION,

// WINTER CALENDAR,

// SNOWFLAKE GACHA.

//

// KEEP THE SCRIPT TAG OPEN.

// ============================================================

            // ============================================================

// BLOX CARS VERSION 2.9

// PART 6 OF 10

// WINTER FUSE, WINTER CALENDAR AND SNOWFLAKE GACHA

// ============================================================

// ============================================================

// 1. WINTER SYSTEM STATE

// ============================================================

let winterMachine = null;

let winterMachineGroup = null;

let winterMachineCreated = false;

let winterMachineLight = null;

let winterMachineCrystal = null;

let winterMachineRotation = 0;

let lastFusionCheck = 0;

const WINTER_MACHINE_INTERACTION_DISTANCE = 45;

const WINTER_MACHINE_POSITION = {

    island: "middle",

    x: 550,

    y: WORLD_GROUND_LEVEL,

    z: 0

};

// ============================================================

// 18. SNOWFLAKE GACHA REWARDS

// ============================================================

const SNOWFLAKE_GACHA_REWARDS = [

    {

        id:"xpSmall",

        name:"5,000 XP",

        type:"xp",

        amount:5000,

        weight:25

    },

    {

        id:"xpLarge",

        name:"10,000 XP",

        type:"xp",

        amount:10000,

        weight:20

    },

    {

        id:"moneySmall",

        name:"$5,000",

        type:"money",

        amount:5000,

        weight:18

    },

    {

        id:"moneyLarge",

        name:"$15,000",

        type:"money",

        amount:15000,

        weight:12

    },

    {

        id:"snowflakes",

        name:"50 Snowflakes",

        type:"snowflakes",

        amount:50,

        weight:10

    },

    {

        id:"speed",

        name:"30-Minute Speed Boost",

        type:"speedBoost",

        duration:30 * 60 * 1000,

        weight:8

    },

    {

        id:"damage",

        name:"30-Minute Damage Boost",

        type:"damageBoost",

        duration:30 * 60 * 1000,

        weight:5

    },

    {

        id:"rare",

        name:"50,000 XP",

        type:"xp",

        amount:50000,

        weight:2

    }

];

// ============================================================

// END OF PART 6 OF 10

//

// NEXT:

// COMPLETE SHOP, INVENTORY, STATS, QUEST SELECTION,

// REBIRTH, TITLES, LEADERBOARDS AND MENU INTERFACE.

//

// KEEP THE SCRIPT TAG OPEN.

// ============================================================

            // ============================================================

// BLOX CARS VERSION 2.9

// PART 7 OF 10

// MENUS, SHOP, INVENTORY, STATS, QUESTS AND HUD

// ============================================================

// ============================================================

// 1. MENU STATE

// ============================================================

let menuOverlay = null;

let menuContentElement = null;

let menuTitleElement = null;

let menuListenersInstalled = false;

let shopCategory = "car";

let inventoryCategory = "all";

let leaderboardCategory = "level";

let questSelectionIsland = null;

let hotbarSlots = [];

// ============================================================

// 28. MINI MAP CANVAS

// ============================================================

let miniMapCanvas = null;

let miniMapContext = null;

// ============================================================

// END OF PART 7 OF 10

//

// NEXT:

// CANDY MUTATION, CANDY COIN RAIN,

// HOURLY EVENTS, CANDY WHEEL,

// REWARDS AND EVENT DECORATIONS.

//

// KEEP THE SCRIPT TAG OPEN.

// ============================================================

                    // ============================================================

// BLOX CARS VERSION 2.9

// PART 8 OF 10

// CANDY MUTATION, COIN RAIN, WHEEL AND EVENT EFFECTS

// ============================================================

// ============================================================

// 1. CANDY EVENT CONFIGURATION

// ============================================================

const CANDY_COIN_COLLECT_DISTANCE = 8;

const CANDY_COIN_SPAWN_HEIGHT = 65;

const CANDY_COIN_FALL_SPEED = 15;

const CANDY_COIN_GROUND_HEIGHT = 5;

const CANDY_COIN_LIFETIME_MS = 90000;

const CANDY_COIN_SPAWN_INTERVAL_MS = 2500;

const CANDY_COIN_MAX_WORLD = 100;

const CANDY_COIN_MIN_REWARD = 3;

const CANDY_COIN_MAX_REWARD = 10;

const CANDY_EVENT_COLORS = [

    0xff63aa,

    0xffd65d,

    0x8c6bff,

    0x55ebcc,

    0xff8d55,

    0x63caff

];

let candyEventActive = false;

let candyEventLastSpawn = 0;

let candyEventLastHour = "";

let candyEventWorld = null;

let candyEventDecorations = [];

let candyWheelLastReward = null;

let candyEventAnnouncementHour = "";

// ============================================================

// END OF PART 8 OF 10

//

// NEXT:

// ADDITIONAL VISUAL POLISH,

// ITEM AND WEAPON APPEARANCES,

// CANDY EFFECTS, WINTER EFFECTS,

// GAMEPLAY IMPROVEMENTS AND COMPATIBILITY.

//

// KEEP THE SCRIPT TAG OPEN.

// ============================================================

            // ============================================================

// BLOX CARS VERSION 2.9

// PART 9 OF 10

// GRAPHICS, WEAPON MODELS, EFFECTS AND GAMEPLAY POLISH

// ============================================================

// ============================================================

// 1. VISUAL EFFECT SETTINGS

// ============================================================

const MAX_SNOW_PARTICLES = 220;

const SNOW_FALL_SPEED = 10;

const SNOW_AREA_RADIUS = 95;

const ENERGY_REGEN_PER_SECOND = 8;

const EXTRA_ATTACK_EFFECT_DURATION = 0.45;

let snowParticles = null;

let snowParticlePositions = null;

let snowParticleWorld = null;

let visualWorldInitialized = false;

let visualWorldScene = null;

let equippedWeaponVisual = null;

let equippedWeaponVisualId = null;

let lastVisualUpdate = 0;

let lastHUDUpdate = 0;

let lastQuestHUDUpdate = 0;

let lastMiniMapUpdate = 0;
