// BLOX CARS 3.2 - THE CRAFTING UPDATE

// Save as blox cars 11.js. Load after blox cars 10.js.

// Add to index.html before </body>:

// <script src="blox%20cars%2011.js"></script>

// 26 recipes; no shop additions. Existing equipment is retained.

(() => {

    "use strict";

    if (window.bloxCraft32) return;

    // Explicit equipment definitions and per-item visual settings.

    const recipes = [

    // Recipe 01: Forest Racer

    {

        "id": "craft32_forest_racer",

        "kind": "car",

        "material": "Monkey Fur",

        "amount": 12,

        "cost": 5000,

        "minutes": 1,

        "requirements": [

            {

                "name": "Monkey Fur",

                "quantity": 12

            },

            {

                "name": "Gorilla Hide",

                "quantity": 4

            }

        ],

        "item": {

            "id": "craft32_forest_racer",

            "name": "Forest Racer",

            "level": 25,

            "price": 0,

            "category": "car",

            "fusion": true,

            "crafting": true,

            "winter": false,

            "expansion": "3.2",

            "color": 4574340,

            "secondaryColor": 16777215,

            "ability": "Verdant Pulse",

            "rarity": "Rare",

            "obtainMethod": "Crafting Machine",

            "description": "Craft-exclusive car with the Verdant Pulse ability.",

            "speed": 42,

            "flying": false

        },

        "effect": {

            "cooldown": 12,

            "multiplier": 1.65,

            "radius": 24,

            "targets": 4,

            "particles": 24,

            "duration": 0.7,

            "rings": 2,

            "ringSpeed": 1.4,

            "rise": 2.0,

            "spread": 1.0,

            "color": 4574340,

            "accent": 16777215

        },

        "model": {

            "coreRadius": 0.65,

            "coreHeight": 1.5,

            "ringRadius": 1.1,

            "ringTube": 0.09,

            "ringCount": 2,

            "ringSpacing": 0.42,

            "metalness": 0.65,

            "roughness": 0.28,

            "emissiveIntensity": 0.85,

            "segments": 16,

            "accentColor": 16777215,

            "mainColor": 4574340,

            "scale": 1.2

        }

    },

    // Recipe 02: Storm Truck

    {

        "id": "craft32_storm_truck",

        "kind": "car",

        "material": "Thunder Shard",

        "amount": 15,

        "cost": 40000,

        "minutes": 2,

        "requirements": [

            {

                "name": "Thunder Shard",

                "quantity": 15

            },

            {

                "name": "Snowball",

                "quantity": 5

            }

        ],

        "item": {

            "id": "craft32_storm_truck",

            "name": "Storm Truck",

            "level": 110,

            "price": 0,

            "category": "car",

            "fusion": true,

            "crafting": true,

            "winter": false,

            "expansion": "3.2",

            "color": 5286655,

            "secondaryColor": 2109514,

            "ability": "Storm Arc",

            "rarity": "Epic",

            "obtainMethod": "Crafting Machine",

            "description": "Craft-exclusive car with the Storm Arc ability.",

            "speed": 65,

            "flying": false

        },

        "effect": {

            "cooldown": 11,

            "multiplier": 1.77,

            "radius": 32,

            "targets": 5,

            "particles": 32,

            "duration": 0.77,

            "rings": 3,

            "ringSpeed": 1.55,

            "rise": 2.4,

            "spread": 1.15,

            "color": 5286655,

            "accent": 16777215

        },

        "model": {

            "coreRadius": 0.76,

            "coreHeight": 1.7,

            "ringRadius": 1.25,

            "ringTube": 0.09,

            "ringCount": 3,

            "ringSpacing": 0.42,

            "metalness": 0.65,

            "roughness": 0.28,

            "emissiveIntensity": 0.85,

            "segments": 18,

            "accentColor": 16777215,

            "mainColor": 5286655,

            "scale": 1.2

        }

    },

    // Recipe 03: Lava Hypercar

    {

        "id": "craft32_lava_hypercar",

        "kind": "car",

        "material": "Lava Core",

        "amount": 20,

        "cost": 120000,

        "minutes": 3,

        "requirements": [

            {

                "name": "Lava Core",

                "quantity": 20

            },

            {

                "name": "Magma Stone",

                "quantity": 6

            }

        ],

        "item": {

            "id": "craft32_lava_hypercar",

            "name": "Lava Hypercar",

            "level": 200,

            "price": 0,

            "category": "car",

            "fusion": true,

            "crafting": true,

            "winter": false,

            "expansion": "3.2",

            "color": 16742962,

            "secondaryColor": 16777215,

            "ability": "Ember Surge",

            "rarity": "Epic",

            "obtainMethod": "Crafting Machine",

            "description": "Craft-exclusive car with the Ember Surge ability.",

            "speed": 85,

            "flying": false

        },

        "effect": {

            "cooldown": 10,

            "multiplier": 1.89,

            "radius": 40,

            "targets": 6,

            "particles": 40,

            "duration": 0.84,

            "rings": 4,

            "ringSpeed": 1.7,

            "rise": 2.8,

            "spread": 1.3,

            "color": 16742962,

            "accent": 16777215

        },

        "model": {

            "coreRadius": 0.87,

            "coreHeight": 1.9,

            "ringRadius": 1.4,

            "ringTube": 0.09,

            "ringCount": 4,

            "ringSpacing": 0.42,

            "metalness": 0.65,

            "roughness": 0.28,

            "emissiveIntensity": 0.85,

            "segments": 20,

            "accentColor": 16777215,

            "mainColor": 16742962,

            "scale": 1.2

        }

    },

    // Recipe 04: Cyber Jet

    {

        "id": "craft32_cyber_jet",

        "kind": "car",

        "material": "Robot Circuit",

        "amount": 25,

        "cost": 350000,

        "minutes": 4,

        "requirements": [

            {

                "name": "Robot Circuit",

                "quantity": 25

            },

            {

                "name": "Star Fragment",

                "quantity": 8

            }

        ],

        "item": {

            "id": "craft32_cyber_jet",

            "name": "Cyber Jet",

            "level": 350,

            "price": 0,

            "category": "car",

            "fusion": true,

            "crafting": true,

            "winter": false,

            "expansion": "3.2",

            "color": 11104511,

            "secondaryColor": 2109514,

            "ability": "Prism Wave",

            "rarity": "Legendary",

            "obtainMethod": "Crafting Machine",

            "description": "Craft-exclusive car with the Prism Wave ability.",

            "speed": 110,

            "flying": true

        },

        "effect": {

            "cooldown": 9,

            "multiplier": 2.01,

            "radius": 48,

            "targets": 7,

            "particles": 48,

            "duration": 0.91,

            "rings": 2,

            "ringSpeed": 1.85,

            "rise": 3.2,

            "spread": 1.45,

            "color": 11104511,

            "accent": 16777215

        },

        "model": {

            "coreRadius": 0.98,

            "coreHeight": 2.1,

            "ringRadius": 1.55,

            "ringTube": 0.09,

            "ringCount": 2,

            "ringSpacing": 0.42,

            "metalness": 0.65,

            "roughness": 0.28,

            "emissiveIntensity": 0.85,

            "segments": 22,

            "accentColor": 16777215,

            "mainColor": 11104511,

            "scale": 1.2

        }

    },

    // Recipe 05: Shadow Cruiser

    {

        "id": "craft32_shadow_cruiser",

        "kind": "car",

        "material": "Shadow Fragment",

        "amount": 30,

        "cost": 1000000,

        "minutes": 5,

        "requirements": [

            {

                "name": "Shadow Fragment",

                "quantity": 30

            },

            {

                "name": "Dark Crystal",

                "quantity": 10

            }

        ],

        "item": {

            "id": "craft32_shadow_cruiser",

            "name": "Shadow Cruiser",

            "level": 500,

            "price": 0,

            "category": "car",

            "fusion": true,

            "crafting": true,

            "winter": false,

            "expansion": "3.2",

            "color": 2481624,

            "secondaryColor": 16777215,

            "ability": "Shadow Nova",

            "rarity": "Legendary",

            "obtainMethod": "Crafting Machine",

            "description": "Craft-exclusive car with the Shadow Nova ability.",

            "speed": 150,

            "flying": false

        },

        "effect": {

            "cooldown": 8,

            "multiplier": 2.13,

            "radius": 56,

            "targets": 8,

            "particles": 56,

            "duration": 0.98,

            "rings": 3,

            "ringSpeed": 2.0,

            "rise": 3.6,

            "spread": 1.6,

            "color": 2481624,

            "accent": 16777215

        },

        "model": {

            "coreRadius": 1.09,

            "coreHeight": 2.3,

            "ringRadius": 1.7,

            "ringTube": 0.09,

            "ringCount": 3,

            "ringSpacing": 0.42,

            "metalness": 0.65,

            "roughness": 0.28,

            "emissiveIntensity": 0.85,

            "segments": 24,

            "accentColor": 16777215,

            "mainColor": 2481624,

            "scale": 1.2

        }

    },

    // Recipe 06: Dragon Hypercar

    {

        "id": "craft32_dragon_hypercar",

        "kind": "car",

        "material": "Dragon Scale",

        "amount": 35,

        "cost": 3000000,

        "minutes": 6,

        "requirements": [

            {

                "name": "Dragon Scale",

                "quantity": 35

            },

            {

                "name": "Star Fragment",

                "quantity": 11

            }

        ],

        "item": {

            "id": "craft32_dragon_hypercar",

            "name": "Dragon Hypercar",

            "level": 575,

            "price": 0,

            "category": "car",

            "fusion": true,

            "crafting": true,

            "winter": false,

            "expansion": "3.2",

            "color": 16763480,

            "secondaryColor": 2109514,

            "ability": "Dragon Halo",

            "rarity": "Mythic",

            "obtainMethod": "Crafting Machine",

            "description": "Craft-exclusive car with the Dragon Halo ability.",

            "speed": 185,

            "flying": false

        },

        "effect": {

            "cooldown": 7,

            "multiplier": 2.25,

            "radius": 64,

            "targets": 9,

            "particles": 64,

            "duration": 1.05,

            "rings": 4,

            "ringSpeed": 2.15,

            "rise": 4.0,

            "spread": 1.75,

            "color": 16763480,

            "accent": 16777215

        },

        "model": {

            "coreRadius": 1.2,

            "coreHeight": 2.5,

            "ringRadius": 1.85,

            "ringTube": 0.09,

            "ringCount": 4,

            "ringSpacing": 0.42,

            "metalness": 0.65,

            "roughness": 0.28,

            "emissiveIntensity": 0.85,

            "segments": 26,

            "accentColor": 16777215,

            "mainColor": 16763480,

            "scale": 1.2

        }

    },

    // Recipe 07: Nebula Jet

    {

        "id": "craft32_nebula_jet",

        "kind": "car",

        "material": "Universal Crystal",

        "amount": 40,

        "cost": 9000000,

        "minutes": 8,

        "requirements": [

            {

                "name": "Universal Crystal",

                "quantity": 40

            },

            {

                "name": "Space Fragment",

                "quantity": 13

            }

        ],

        "item": {

            "id": "craft32_nebula_jet",

            "name": "Nebula Jet",

            "level": 675,

            "price": 0,

            "category": "car",

            "fusion": true,

            "crafting": true,

            "winter": false,

            "expansion": "3.2",

            "color": 16736956,

            "secondaryColor": 16777215,

            "ability": "Nebula Spiral",

            "rarity": "Mythic",

            "obtainMethod": "Crafting Machine",

            "description": "Craft-exclusive car with the Nebula Spiral ability.",

            "speed": 235,

            "flying": true

        },

        "effect": {

            "cooldown": 6,

            "multiplier": 2.37,

            "radius": 72,

            "targets": 10,

            "particles": 72,

            "duration": 1.12,

            "rings": 2,

            "ringSpeed": 2.3,

            "rise": 4.4,

            "spread": 1.9,

            "color": 16736956,

            "accent": 16777215

        },

        "model": {

            "coreRadius": 1.31,

            "coreHeight": 2.7,

            "ringRadius": 2.0,

            "ringTube": 0.09,

            "ringCount": 2,

            "ringSpacing": 0.42,

            "metalness": 0.65,

            "roughness": 0.28,

            "emissiveIntensity": 0.85,

            "segments": 28,

            "accentColor": 16777215,

            "mainColor": 16736956,

            "scale": 1.2

        }

    },

    // Recipe 08: Eternal Star Jet

    {

        "id": "craft32_eternal_star_jet",

        "kind": "car",

        "material": "Infinity Crystal",

        "amount": 50,

        "cost": 25000000,

        "minutes": 10,

        "requirements": [

            {

                "name": "Infinity Crystal",

                "quantity": 50

            },

            {

                "name": "Immortal Fragment",

                "quantity": 16

            }

        ],

        "item": {

            "id": "craft32_eternal_star_jet",

            "name": "Eternal Star Jet",

            "level": 750,

            "price": 0,

            "category": "car",

            "fusion": true,

            "crafting": true,

            "winter": false,

            "expansion": "3.2",

            "color": 16120063,

            "secondaryColor": 2109514,

            "ability": "Eternal Radiance",

            "rarity": "Divine",

            "obtainMethod": "Crafting Machine",

            "description": "Craft-exclusive car with the Eternal Radiance ability.",

            "speed": 285,

            "flying": true

        },

        "effect": {

            "cooldown": 5,

            "multiplier": 2.49,

            "radius": 80,

            "targets": 11,

            "particles": 80,

            "duration": 1.19,

            "rings": 3,

            "ringSpeed": 2.45,

            "rise": 4.800000000000001,

            "spread": 2.05,

            "color": 16120063,

            "accent": 16777215

        },

        "model": {

            "coreRadius": 1.42,

            "coreHeight": 2.9,

            "ringRadius": 2.15,

            "ringTube": 0.09,

            "ringCount": 3,

            "ringSpacing": 0.42,

            "metalness": 0.65,

            "roughness": 0.28,

            "emissiveIntensity": 0.85,

            "segments": 30,

            "accentColor": 16777215,

            "mainColor": 16120063,

            "scale": 1.2

        }

    },

    // Recipe 09: Forest Dagger

    {

        "id": "craft32_forest_dagger",

        "kind": "weapon",

        "material": "Gorilla Hide",

        "amount": 12,

        "cost": 6000,

        "minutes": 1,

        "requirements": [

            {

                "name": "Gorilla Hide",

                "quantity": 12

            },

            {

                "name": "Monkey Fur",

                "quantity": 4

            }

        ],

        "item": {

            "id": "craft32_forest_dagger",

            "name": "Forest Dagger",

            "level": 25,

            "price": 0,

            "category": "sword",

            "fusion": true,

            "crafting": true,

            "winter": false,

            "expansion": "3.2",

            "color": 4574340,

            "secondaryColor": 16777215,

            "ability": "Verdant Pulse",

            "rarity": "Rare",

            "obtainMethod": "Crafting Machine",

            "description": "Craft-exclusive sword with the Verdant Pulse ability.",

            "damage": 65,

            "type": "melee",

            "range": 8

        },

        "effect": {

            "cooldown": 12,

            "multiplier": 1.65,

            "radius": 24,

            "targets": 4,

            "particles": 24,

            "duration": 0.7,

            "rings": 2,

            "ringSpeed": 1.4,

            "rise": 2.0,

            "spread": 1.0,

            "color": 4574340,

            "accent": 16777215

        },

        "model": {

            "coreRadius": 0.65,

            "coreHeight": 1.5,

            "ringRadius": 1.1,

            "ringTube": 0.09,

            "ringCount": 2,

            "ringSpacing": 0.42,

            "metalness": 0.65,

            "roughness": 0.28,

            "emissiveIntensity": 0.85,

            "segments": 16,

            "accentColor": 16777215,

            "mainColor": 4574340,

            "scale": 0.55

        }

    },

    // Recipe 10: Storm Katana

    {

        "id": "craft32_storm_katana",

        "kind": "weapon",

        "material": "Thunder Shard",

        "amount": 15,

        "cost": 45000,

        "minutes": 2,

        "requirements": [

            {

                "name": "Thunder Shard",

                "quantity": 15

            },

            {

                "name": "Snowball",

                "quantity": 5

            }

        ],

        "item": {

            "id": "craft32_storm_katana",

            "name": "Storm Katana",

            "level": 125,

            "price": 0,

            "category": "sword",

            "fusion": true,

            "crafting": true,

            "winter": false,

            "expansion": "3.2",

            "color": 5286655,

            "secondaryColor": 2109514,

            "ability": "Storm Arc",

            "rarity": "Epic",

            "obtainMethod": "Crafting Machine",

            "description": "Craft-exclusive sword with the Storm Arc ability.",

            "damage": 260,

            "type": "melee",

            "range": 10

        },

        "effect": {

            "cooldown": 11,

            "multiplier": 1.77,

            "radius": 32,

            "targets": 5,

            "particles": 32,

            "duration": 0.77,

            "rings": 3,

            "ringSpeed": 1.55,

            "rise": 2.4,

            "spread": 1.15,

            "color": 5286655,

            "accent": 16777215

        },

        "model": {

            "coreRadius": 0.76,

            "coreHeight": 1.7,

            "ringRadius": 1.25,

            "ringTube": 0.09,

            "ringCount": 3,

            "ringSpacing": 0.42,

            "metalness": 0.65,

            "roughness": 0.28,

            "emissiveIntensity": 0.85,

            "segments": 18,

            "accentColor": 16777215,

            "mainColor": 5286655,

            "scale": 0.55

        }

    },

    // Recipe 11: Magma Scythe

    {

        "id": "craft32_magma_scythe",

        "kind": "weapon",

        "material": "Magma Stone",

        "amount": 20,

        "cost": 160000,

        "minutes": 3,

        "requirements": [

            {

                "name": "Magma Stone",

                "quantity": 20

            },

            {

                "name": "Lava Core",

                "quantity": 6

            }

        ],

        "item": {

            "id": "craft32_magma_scythe",

            "name": "Magma Scythe",

            "level": 225,

            "price": 0,

            "category": "sword",

            "fusion": true,

            "crafting": true,

            "winter": false,

            "expansion": "3.2",

            "color": 16742962,

            "secondaryColor": 16777215,

            "ability": "Ember Surge",

            "rarity": "Epic",

            "obtainMethod": "Crafting Machine",

            "description": "Craft-exclusive sword with the Ember Surge ability.",

            "damage": 550,

            "type": "melee",

            "range": 12

        },

        "effect": {

            "cooldown": 10,

            "multiplier": 1.89,

            "radius": 40,

            "targets": 6,

            "particles": 40,

            "duration": 0.84,

            "rings": 4,

            "ringSpeed": 1.7,

            "rise": 2.8,

            "spread": 1.3,

            "color": 16742962,

            "accent": 16777215

        },

        "model": {

            "coreRadius": 0.87,

            "coreHeight": 1.9,

            "ringRadius": 1.4,

            "ringTube": 0.09,

            "ringCount": 4,

            "ringSpacing": 0.42,

            "metalness": 0.65,

            "roughness": 0.28,

            "emissiveIntensity": 0.85,

            "segments": 20,

            "accentColor": 16777215,

            "mainColor": 16742962,

            "scale": 0.55

        }

    },

    // Recipe 12: Celestial Blade

    {

        "id": "craft32_celestial_blade",

        "kind": "weapon",

        "material": "Divine Crystal",

        "amount": 25,

        "cost": 600000,

        "minutes": 4,

        "requirements": [

            {

                "name": "Divine Crystal",

                "quantity": 25

            },

            {

                "name": "Robot Circuit",

                "quantity": 8

            }

        ],

        "item": {

            "id": "craft32_celestial_blade",

            "name": "Celestial Blade",

            "level": 425,

            "price": 0,

            "category": "sword",

            "fusion": true,

            "crafting": true,

            "winter": false,

            "expansion": "3.2",

            "color": 11104511,

            "secondaryColor": 2109514,

            "ability": "Prism Wave",

            "rarity": "Legendary",

            "obtainMethod": "Crafting Machine",

            "description": "Craft-exclusive sword with the Prism Wave ability.",

            "damage": 1200,

            "type": "melee",

            "range": 14

        },

        "effect": {

            "cooldown": 9,

            "multiplier": 2.01,

            "radius": 48,

            "targets": 7,

            "particles": 48,

            "duration": 0.91,

            "rings": 2,

            "ringSpeed": 1.85,

            "rise": 3.2,

            "spread": 1.45,

            "color": 11104511,

            "accent": 16777215

        },

        "model": {

            "coreRadius": 0.98,

            "coreHeight": 2.1,

            "ringRadius": 1.55,

            "ringTube": 0.09,

            "ringCount": 2,

            "ringSpacing": 0.42,

            "metalness": 0.65,

            "roughness": 0.28,

            "emissiveIntensity": 0.85,

            "segments": 22,

            "accentColor": 16777215,

            "mainColor": 11104511,

            "scale": 0.55

        }

    },

    // Recipe 13: Dragon Scythe

    {

        "id": "craft32_dragon_scythe",

        "kind": "weapon",

        "material": "Dragon Crystal",

        "amount": 30,

        "cost": 2500000,

        "minutes": 5,

        "requirements": [

            {

                "name": "Dragon Crystal",

                "quantity": 30

            },

            {

                "name": "Dark Crystal",

                "quantity": 10

            }

        ],

        "item": {

            "id": "craft32_dragon_scythe",

            "name": "Dragon Scythe",

            "level": 550,

            "price": 0,

            "category": "sword",

            "fusion": true,

            "crafting": true,

            "winter": false,

            "expansion": "3.2",

            "color": 2481624,

            "secondaryColor": 16777215,

            "ability": "Shadow Nova",

            "rarity": "Legendary",

            "obtainMethod": "Crafting Machine",

            "description": "Craft-exclusive sword with the Shadow Nova ability.",

            "damage": 3000,

            "type": "melee",

            "range": 16

        },

        "effect": {

            "cooldown": 8,

            "multiplier": 2.13,

            "radius": 56,

            "targets": 8,

            "particles": 56,

            "duration": 0.98,

            "rings": 3,

            "ringSpeed": 2.0,

            "rise": 3.6,

            "spread": 1.6,

            "color": 2481624,

            "accent": 16777215

        },

        "model": {

            "coreRadius": 1.09,

            "coreHeight": 2.3,

            "ringRadius": 1.7,

            "ringTube": 0.09,

            "ringCount": 3,

            "ringSpacing": 0.42,

            "metalness": 0.65,

            "roughness": 0.28,

            "emissiveIntensity": 0.85,

            "segments": 24,

            "accentColor": 16777215,

            "mainColor": 2481624,

            "scale": 0.55

        }

    },

    // Recipe 14: Nebula Katana

    {

        "id": "craft32_nebula_katana",

        "kind": "weapon",

        "material": "Universal Crystal",

        "amount": 40,

        "cost": 10000000,

        "minutes": 8,

        "requirements": [

            {

                "name": "Universal Crystal",

                "quantity": 40

            },

            {

                "name": "Dragon Scale",

                "quantity": 13

            }

        ],

        "item": {

            "id": "craft32_nebula_katana",

            "name": "Nebula Katana",

            "level": 675,

            "price": 0,

            "category": "sword",

            "fusion": true,

            "crafting": true,

            "winter": false,

            "expansion": "3.2",

            "color": 16763480,

            "secondaryColor": 2109514,

            "ability": "Dragon Halo",

            "rarity": "Mythic",

            "obtainMethod": "Crafting Machine",

            "description": "Craft-exclusive sword with the Dragon Halo ability.",

            "damage": 7000,

            "type": "melee",

            "range": 18

        },

        "effect": {

            "cooldown": 7,

            "multiplier": 2.25,

            "radius": 64,

            "targets": 9,

            "particles": 64,

            "duration": 1.05,

            "rings": 4,

            "ringSpeed": 2.15,

            "rise": 4.0,

            "spread": 1.75,

            "color": 16763480,

            "accent": 16777215

        },

        "model": {

            "coreRadius": 1.2,

            "coreHeight": 2.5,

            "ringRadius": 1.85,

            "ringTube": 0.09,

            "ringCount": 4,

            "ringSpacing": 0.42,

            "metalness": 0.65,

            "roughness": 0.28,

            "emissiveIntensity": 0.85,

            "segments": 26,

            "accentColor": 16777215,

            "mainColor": 16763480,

            "scale": 0.55

        }

    },

    // Recipe 15: Eternal Blade

    {

        "id": "craft32_eternal_blade",

        "kind": "weapon",

        "material": "Infinity Crystal",

        "amount": 50,

        "cost": 30000000,

        "minutes": 10,

        "requirements": [

            {

                "name": "Infinity Crystal",

                "quantity": 50

            },

            {

                "name": "Space Fragment",

                "quantity": 16

            }

        ],

        "item": {

            "id": "craft32_eternal_blade",

            "name": "Eternal Blade",

            "level": 750,

            "price": 0,

            "category": "sword",

            "fusion": true,

            "crafting": true,

            "winter": false,

            "expansion": "3.2",

            "color": 16736956,

            "secondaryColor": 16777215,

            "ability": "Nebula Spiral",

            "rarity": "Mythic",

            "obtainMethod": "Crafting Machine",

            "description": "Craft-exclusive sword with the Nebula Spiral ability.",

            "damage": 14000,

            "type": "melee",

            "range": 20

        },

        "effect": {

            "cooldown": 6,

            "multiplier": 2.37,

            "radius": 72,

            "targets": 10,

            "particles": 72,

            "duration": 1.12,

            "rings": 2,

            "ringSpeed": 2.3,

            "rise": 4.4,

            "spread": 1.9,

            "color": 16736956,

            "accent": 16777215

        },

        "model": {

            "coreRadius": 1.31,

            "coreHeight": 2.7,

            "ringRadius": 2.0,

            "ringTube": 0.09,

            "ringCount": 2,

            "ringSpacing": 0.42,

            "metalness": 0.65,

            "roughness": 0.28,

            "emissiveIntensity": 0.85,

            "segments": 28,

            "accentColor": 16777215,

            "mainColor": 16736956,

            "scale": 0.55

        }

    },

    // Recipe 16: Forest Blaster

    {

        "id": "craft32_forest_blaster",

        "kind": "weapon",

        "material": "Noob Badge",

        "amount": 12,

        "cost": 9000,

        "minutes": 1,

        "requirements": [

            {

                "name": "Noob Badge",

                "quantity": 12

            },

            {

                "name": "Monkey Fur",

                "quantity": 4

            }

        ],

        "item": {

            "id": "craft32_forest_blaster",

            "name": "Forest Blaster",

            "level": 50,

            "price": 0,

            "category": "gun",

            "fusion": true,

            "crafting": true,

            "winter": false,

            "expansion": "3.2",

            "color": 4574340,

            "secondaryColor": 16777215,

            "ability": "Verdant Pulse",

            "rarity": "Rare",

            "obtainMethod": "Crafting Machine",

            "description": "Craft-exclusive gun with the Verdant Pulse ability.",

            "damage": 100,

            "type": "gun",

            "range": 85

        },

        "effect": {

            "cooldown": 12,

            "multiplier": 1.65,

            "radius": 90,

            "targets": 4,

            "particles": 24,

            "duration": 0.7,

            "rings": 2,

            "ringSpeed": 1.4,

            "rise": 2.0,

            "spread": 1.0,

            "color": 4574340,

            "accent": 16777215

        },

        "model": {

            "coreRadius": 0.65,

            "coreHeight": 1.5,

            "ringRadius": 1.1,

            "ringTube": 0.09,

            "ringCount": 2,

            "ringSpacing": 0.42,

            "metalness": 0.65,

            "roughness": 0.28,

            "emissiveIntensity": 0.85,

            "segments": 16,

            "accentColor": 16777215,

            "mainColor": 4574340,

            "scale": 0.55

        }

    },

    // Recipe 17: Storm Blaster

    {

        "id": "craft32_storm_blaster",

        "kind": "weapon",

        "material": "Thunder Shard",

        "amount": 18,

        "cost": 65000,

        "minutes": 2,

        "requirements": [

            {

                "name": "Thunder Shard",

                "quantity": 18

            },

            {

                "name": "Snowball",

                "quantity": 6

            }

        ],

        "item": {

            "id": "craft32_storm_blaster",

            "name": "Storm Blaster",

            "level": 150,

            "price": 0,

            "category": "gun",

            "fusion": true,

            "crafting": true,

            "winter": false,

            "expansion": "3.2",

            "color": 5286655,

            "secondaryColor": 2109514,

            "ability": "Storm Arc",

            "rarity": "Epic",

            "obtainMethod": "Crafting Machine",

            "description": "Craft-exclusive gun with the Storm Arc ability.",

            "damage": 300,

            "type": "gun",

            "range": 100

        },

        "effect": {

            "cooldown": 11,

            "multiplier": 1.77,

            "radius": 102,

            "targets": 5,

            "particles": 32,

            "duration": 0.77,

            "rings": 3,

            "ringSpeed": 1.55,

            "rise": 2.4,

            "spread": 1.15,

            "color": 5286655,

            "accent": 16777215

        },

        "model": {

            "coreRadius": 0.76,

            "coreHeight": 1.7,

            "ringRadius": 1.25,

            "ringTube": 0.09,

            "ringCount": 3,

            "ringSpacing": 0.42,

            "metalness": 0.65,

            "roughness": 0.28,

            "emissiveIntensity": 0.85,

            "segments": 18,

            "accentColor": 16777215,

            "mainColor": 5286655,

            "scale": 0.55

        }

    },

    // Recipe 18: Cyber Blaster

    {

        "id": "craft32_cyber_blaster",

        "kind": "weapon",

        "material": "Cyber Core",

        "amount": 25,

        "cost": 400000,

        "minutes": 4,

        "requirements": [

            {

                "name": "Cyber Core",

                "quantity": 25

            },

            {

                "name": "Robot Circuit",

                "quantity": 8

            }

        ],

        "item": {

            "id": "craft32_cyber_blaster",

            "name": "Cyber Blaster",

            "level": 350,

            "price": 0,

            "category": "gun",

            "fusion": true,

            "crafting": true,

            "winter": false,

            "expansion": "3.2",

            "color": 16742962,

            "secondaryColor": 16777215,

            "ability": "Ember Surge",

            "rarity": "Epic",

            "obtainMethod": "Crafting Machine",

            "description": "Craft-exclusive gun with the Ember Surge ability.",

            "damage": 950,

            "type": "gun",

            "range": 115

        },

        "effect": {

            "cooldown": 10,

            "multiplier": 1.89,

            "radius": 114,

            "targets": 6,

            "particles": 40,

            "duration": 0.84,

            "rings": 4,

            "ringSpeed": 1.7,

            "rise": 2.8,

            "spread": 1.3,

            "color": 16742962,

            "accent": 16777215

        },

        "model": {

            "coreRadius": 0.87,

            "coreHeight": 1.9,

            "ringRadius": 1.4,

            "ringTube": 0.09,

            "ringCount": 4,

            "ringSpacing": 0.42,

            "metalness": 0.65,

            "roughness": 0.28,

            "emissiveIntensity": 0.85,

            "segments": 20,

            "accentColor": 16777215,

            "mainColor": 16742962,

            "scale": 0.55

        }

    },

    // Recipe 19: Dragon Blaster X

    {

        "id": "craft32_dragon_blaster_x",

        "kind": "weapon",

        "material": "Dragon Crystal",

        "amount": 30,

        "cost": 2500000,

        "minutes": 5,

        "requirements": [

            {

                "name": "Dragon Crystal",

                "quantity": 30

            },

            {

                "name": "Robot Circuit",

                "quantity": 10

            }

        ],

        "item": {

            "id": "craft32_dragon_blaster_x",

            "name": "Dragon Blaster X",

            "level": 550,

            "price": 0,

            "category": "gun",

            "fusion": true,

            "crafting": true,

            "winter": false,

            "expansion": "3.2",

            "color": 11104511,

            "secondaryColor": 2109514,

            "ability": "Prism Wave",

            "rarity": "Legendary",

            "obtainMethod": "Crafting Machine",

            "description": "Craft-exclusive gun with the Prism Wave ability.",

            "damage": 3500,

            "type": "gun",

            "range": 130

        },

        "effect": {

            "cooldown": 9,

            "multiplier": 2.01,

            "radius": 126,

            "targets": 7,

            "particles": 48,

            "duration": 0.91,

            "rings": 2,

            "ringSpeed": 1.85,

            "rise": 3.2,

            "spread": 1.45,

            "color": 11104511,

            "accent": 16777215

        },

        "model": {

            "coreRadius": 0.98,

            "coreHeight": 2.1,

            "ringRadius": 1.55,

            "ringTube": 0.09,

            "ringCount": 2,

            "ringSpacing": 0.42,

            "metalness": 0.65,

            "roughness": 0.28,

            "emissiveIntensity": 0.85,

            "segments": 22,

            "accentColor": 16777215,

            "mainColor": 11104511,

            "scale": 0.55

        }

    },

    // Recipe 20: Nebula Blaster

    {

        "id": "craft32_nebula_blaster",

        "kind": "weapon",

        "material": "Universal Crystal",

        "amount": 40,

        "cost": 12000000,

        "minutes": 8,

        "requirements": [

            {

                "name": "Universal Crystal",

                "quantity": 40

            },

            {

                "name": "Dark Crystal",

                "quantity": 13

            }

        ],

        "item": {

            "id": "craft32_nebula_blaster",

            "name": "Nebula Blaster",

            "level": 675,

            "price": 0,

            "category": "gun",

            "fusion": true,

            "crafting": true,

            "winter": false,

            "expansion": "3.2",

            "color": 2481624,

            "secondaryColor": 16777215,

            "ability": "Shadow Nova",

            "rarity": "Legendary",

            "obtainMethod": "Crafting Machine",

            "description": "Craft-exclusive gun with the Shadow Nova ability.",

            "damage": 8500,

            "type": "gun",

            "range": 145

        },

        "effect": {

            "cooldown": 8,

            "multiplier": 2.13,

            "radius": 138,

            "targets": 8,

            "particles": 56,

            "duration": 0.98,

            "rings": 3,

            "ringSpeed": 2.0,

            "rise": 3.6,

            "spread": 1.6,

            "color": 2481624,

            "accent": 16777215

        },

        "model": {

            "coreRadius": 1.09,

            "coreHeight": 2.3,

            "ringRadius": 1.7,

            "ringTube": 0.09,

            "ringCount": 3,

            "ringSpacing": 0.42,

            "metalness": 0.65,

            "roughness": 0.28,

            "emissiveIntensity": 0.85,

            "segments": 24,

            "accentColor": 16777215,

            "mainColor": 2481624,

            "scale": 0.55

        }

    },

    // Recipe 21: Eternal Blaster

    {

        "id": "craft32_eternal_blaster",

        "kind": "weapon",

        "material": "Infinity Crystal",

        "amount": 50,

        "cost": 35000000,

        "minutes": 10,

        "requirements": [

            {

                "name": "Infinity Crystal",

                "quantity": 50

            },

            {

                "name": "Dragon Scale",

                "quantity": 16

            }

        ],

        "item": {

            "id": "craft32_eternal_blaster",

            "name": "Eternal Blaster",

            "level": 750,

            "price": 0,

            "category": "gun",

            "fusion": true,

            "crafting": true,

            "winter": false,

            "expansion": "3.2",

            "color": 16763480,

            "secondaryColor": 2109514,

            "ability": "Dragon Halo",

            "rarity": "Mythic",

            "obtainMethod": "Crafting Machine",

            "description": "Craft-exclusive gun with the Dragon Halo ability.",

            "damage": 16000,

            "type": "gun",

            "range": 160

        },

        "effect": {

            "cooldown": 7,

            "multiplier": 2.25,

            "radius": 150,

            "targets": 9,

            "particles": 64,

            "duration": 1.05,

            "rings": 4,

            "ringSpeed": 2.15,

            "rise": 4.0,

            "spread": 1.75,

            "color": 16763480,

            "accent": 16777215

        },

        "model": {

            "coreRadius": 1.2,

            "coreHeight": 2.5,

            "ringRadius": 1.85,

            "ringTube": 0.09,

            "ringCount": 4,

            "ringSpacing": 0.42,

            "metalness": 0.65,

            "roughness": 0.28,

            "emissiveIntensity": 0.85,

            "segments": 26,

            "accentColor": 16777215,

            "mainColor": 16763480,

            "scale": 0.55

        }

    },

    // Recipe 22: Forest Combat

    {

        "id": "craft32_forest_combat",

        "kind": "weapon",

        "material": "Monkey Fur",

        "amount": 15,

        "cost": 7000,

        "minutes": 1,

        "requirements": [

            {

                "name": "Monkey Fur",

                "quantity": 15

            },

            {

                "name": "Gorilla Hide",

                "quantity": 5

            }

        ],

        "item": {

            "id": "craft32_forest_combat",

            "name": "Forest Combat",

            "level": 30,

            "price": 0,

            "category": "fighting",

            "fusion": true,

            "crafting": true,

            "winter": false,

            "expansion": "3.2",

            "color": 4574340,

            "secondaryColor": 16777215,

            "ability": "Verdant Pulse",

            "rarity": "Rare",

            "obtainMethod": "Crafting Machine",

            "description": "Craft-exclusive fighting with the Verdant Pulse ability.",

            "damage": 75,

            "type": "melee",

            "range": 8

        },

        "effect": {

            "cooldown": 12,

            "multiplier": 1.65,

            "radius": 24,

            "targets": 4,

            "particles": 24,

            "duration": 0.7,

            "rings": 2,

            "ringSpeed": 1.4,

            "rise": 2.0,

            "spread": 1.0,

            "color": 4574340,

            "accent": 16777215

        },

        "model": {

            "coreRadius": 0.65,

            "coreHeight": 1.5,

            "ringRadius": 1.1,

            "ringTube": 0.09,

            "ringCount": 2,

            "ringSpacing": 0.42,

            "metalness": 0.65,

            "roughness": 0.28,

            "emissiveIntensity": 0.85,

            "segments": 16,

            "accentColor": 16777215,

            "mainColor": 4574340,

            "scale": 0.55

        }

    },

    // Recipe 23: Thunder Combat

    {

        "id": "craft32_thunder_combat",

        "kind": "weapon",

        "material": "Thunder Shard",

        "amount": 20,

        "cost": 80000,

        "minutes": 2,

        "requirements": [

            {

                "name": "Thunder Shard",

                "quantity": 20

            },

            {

                "name": "Snowball",

                "quantity": 6

            }

        ],

        "item": {

            "id": "craft32_thunder_combat",

            "name": "Thunder Combat",

            "level": 150,

            "price": 0,

            "category": "fighting",

            "fusion": true,

            "crafting": true,

            "winter": false,

            "expansion": "3.2",

            "color": 5286655,

            "secondaryColor": 2109514,

            "ability": "Storm Arc",

            "rarity": "Epic",

            "obtainMethod": "Crafting Machine",

            "description": "Craft-exclusive fighting with the Storm Arc ability.",

            "damage": 320,

            "type": "melee",

            "range": 10

        },

        "effect": {

            "cooldown": 11,

            "multiplier": 1.77,

            "radius": 32,

            "targets": 5,

            "particles": 32,

            "duration": 0.77,

            "rings": 3,

            "ringSpeed": 1.55,

            "rise": 2.4,

            "spread": 1.15,

            "color": 5286655,

            "accent": 16777215

        },

        "model": {

            "coreRadius": 0.76,

            "coreHeight": 1.7,

            "ringRadius": 1.25,

            "ringTube": 0.09,

            "ringCount": 3,

            "ringSpacing": 0.42,

            "metalness": 0.65,

            "roughness": 0.28,

            "emissiveIntensity": 0.85,

            "segments": 18,

            "accentColor": 16777215,

            "mainColor": 5286655,

            "scale": 0.55

        }

    },

    // Recipe 24: Celestial Combat

    {

        "id": "craft32_celestial_combat",

        "kind": "weapon",

        "material": "Divine Crystal",

        "amount": 25,

        "cost": 800000,

        "minutes": 4,

        "requirements": [

            {

                "name": "Divine Crystal",

                "quantity": 25

            },

            {

                "name": "Robot Circuit",

                "quantity": 8

            }

        ],

        "item": {

            "id": "craft32_celestial_combat",

            "name": "Celestial Combat",

            "level": 425,

            "price": 0,

            "category": "fighting",

            "fusion": true,

            "crafting": true,

            "winter": false,

            "expansion": "3.2",

            "color": 16742962,

            "secondaryColor": 16777215,

            "ability": "Ember Surge",

            "rarity": "Epic",

            "obtainMethod": "Crafting Machine",

            "description": "Craft-exclusive fighting with the Ember Surge ability.",

            "damage": 1500,

            "type": "melee",

            "range": 12

        },

        "effect": {

            "cooldown": 10,

            "multiplier": 1.89,

            "radius": 40,

            "targets": 6,

            "particles": 40,

            "duration": 0.84,

            "rings": 4,

            "ringSpeed": 1.7,

            "rise": 2.8,

            "spread": 1.3,

            "color": 16742962,

            "accent": 16777215

        },

        "model": {

            "coreRadius": 0.87,

            "coreHeight": 1.9,

            "ringRadius": 1.4,

            "ringTube": 0.09,

            "ringCount": 4,

            "ringSpacing": 0.42,

            "metalness": 0.65,

            "roughness": 0.28,

            "emissiveIntensity": 0.85,

            "segments": 20,

            "accentColor": 16777215,

            "mainColor": 16742962,

            "scale": 0.55

        }

    },

    // Recipe 25: Nebula Combat

    {

        "id": "craft32_nebula_combat",

        "kind": "weapon",

        "material": "Space Fragment",

        "amount": 40,

        "cost": 10000000,

        "minutes": 7,

        "requirements": [

            {

                "name": "Space Fragment",

                "quantity": 40

            },

            {

                "name": "Robot Circuit",

                "quantity": 13

            }

        ],

        "item": {

            "id": "craft32_nebula_combat",

            "name": "Nebula Combat",

            "level": 650,

            "price": 0,

            "category": "fighting",

            "fusion": true,

            "crafting": true,

            "winter": false,

            "expansion": "3.2",

            "color": 11104511,

            "secondaryColor": 2109514,

            "ability": "Prism Wave",

            "rarity": "Legendary",

            "obtainMethod": "Crafting Machine",

            "description": "Craft-exclusive fighting with the Prism Wave ability.",

            "damage": 7500,

            "type": "melee",

            "range": 14

        },

        "effect": {

            "cooldown": 9,

            "multiplier": 2.01,

            "radius": 48,

            "targets": 7,

            "particles": 48,

            "duration": 0.91,

            "rings": 2,

            "ringSpeed": 1.85,

            "rise": 3.2,

            "spread": 1.45,

            "color": 11104511,

            "accent": 16777215

        },

        "model": {

            "coreRadius": 0.98,

            "coreHeight": 2.1,

            "ringRadius": 1.55,

            "ringTube": 0.09,

            "ringCount": 2,

            "ringSpacing": 0.42,

            "metalness": 0.65,

            "roughness": 0.28,

            "emissiveIntensity": 0.85,

            "segments": 22,

            "accentColor": 16777215,

            "mainColor": 11104511,

            "scale": 0.55

        }

    },

    // Recipe 26: Eternal Combat

    {

        "id": "craft32_eternal_combat",

        "kind": "weapon",

        "material": "Infinity Crystal",

        "amount": 50,

        "cost": 40000000,

        "minutes": 10,

        "requirements": [

            {

                "name": "Infinity Crystal",

                "quantity": 50

            },

            {

                "name": "Dark Crystal",

                "quantity": 16

            }

        ],

        "item": {

            "id": "craft32_eternal_combat",

            "name": "Eternal Combat",

            "level": 750,

            "price": 0,

            "category": "fighting",

            "fusion": true,

            "crafting": true,

            "winter": false,

            "expansion": "3.2",

            "color": 2481624,

            "secondaryColor": 16777215,

            "ability": "Shadow Nova",

            "rarity": "Legendary",

            "obtainMethod": "Crafting Machine",

            "description": "Craft-exclusive fighting with the Shadow Nova ability.",

            "damage": 17000,

            "type": "melee",

            "range": 16

        },

        "effect": {

            "cooldown": 8,

            "multiplier": 2.13,

            "radius": 56,

            "targets": 8,

            "particles": 56,

            "duration": 0.98,

            "rings": 3,

            "ringSpeed": 2.0,

            "rise": 3.6,

            "spread": 1.6,

            "color": 2481624,

            "accent": 16777215

        },

        "model": {

            "coreRadius": 1.09,

            "coreHeight": 2.3,

            "ringRadius": 1.7,

            "ringTube": 0.09,

            "ringCount": 3,

            "ringSpacing": 0.42,

            "metalness": 0.65,

            "roughness": 0.28,

            "emissiveIntensity": 0.85,

            "segments": 24,

            "accentColor": 16777215,

            "mainColor": 2481624,

            "scale": 0.55

        }

    }

    ];

    const groups = {car: [], sword: [], gun: [], fighting: []};

    function register() {

        for (const r of recipes) {

            const list = r.kind === "car" ? CARS : WEAPONS;

            if (!list.some(x => x.id === r.id)) list.push(r.item);

        }

    }

    const owned = r => r.kind === "car" ? player.ownedCars : player.ownedWeapons;

    const state = () => (player.craft32 ||= {job: null});

    let machine = null, panel = null, lastText = "";

    let machineCore = null;

    let machineRing = null;

    let lastEffect = 0;

    let filterCategory = "all";

    let sortMode = "level";

    let lastPlayer = null;

    function nearby() {

        return gameplayActive() && machine && playerRig &&

            playerRig.root.position.distanceTo(machine.position) <= 55;

    }

    function reason(r) {

        if (!player || !nearby()) return "Visit Middle Island's Crafting Machine.";

        if (owned(r).includes(r.id)) return "Already owned";

        if (state().job) return "Finish your current craft first";

        if (player.level < r.item.level) return "Level too low";

        if (Number(player.money) < r.cost) return "Not enough money";

        for (const requirement of r.requirements) {

            if ((Number(player.items?.[requirement.name]) || 0) < requirement.quantity) {

                return "Missing " + requirement.name;

            }

        }

        return "Ready";

    }

    function start(id) {

        const r = recipes.find(x => x.id === id);

        if (!r) return;

        const status = reason(r);

        if (status !== "Ready") return toast(status);

        player.money -= r.cost;

        for (const requirement of r.requirements) {

            player.items[requirement.name] -= requirement.quantity;

        }

        state().job = {id, readyAt: Date.now() + r.minutes * 60000};

        saveGame(); updateHUD(); draw(true);

        toast("Crafting started: " + r.item.name);

    }

    function finish() {

        if (!player || !gameplayActive()) return;

        const job = state().job;

        if (!job || Date.now() < job.readyAt) return;

        const r = recipes.find(x => x.id === job.id);

        if (!r) return;

        if (!owned(r).includes(r.id)) owned(r).push(r.id);

        state().job = null;

        saveGame(); updateHUD();

        toast("Craft complete: " + r.item.name);

    }

    function createMachine() {

        if (!scene || typeof THREE === "undefined") return;

        if (machine && machine.parent === scene) return;

        const island = ISLANDS.find(x => x.id === "middle");

        if (!island) return;

        machine = new THREE.Group();

        machine.name = "BloxCraftingMachine32";

        machine.position.set(island.x + 60, WORLD_GROUND_LEVEL + 2, island.z + 60);

        function mesh(geometry, color, y, glow = false) {

            const mat = new THREE.MeshStandardMaterial({color,

                metalness: .5, roughness: .35,

                emissive: glow ? color : 0, emissiveIntensity: glow ? .7 : 0});

            const obj = new THREE.Mesh(geometry, mat);

            obj.position.y = y; machine.add(obj); return obj;

        }

        mesh(new THREE.CylinderGeometry(25, 28, 4, 40), 0x233d52, 2);

        mesh(new THREE.BoxGeometry(23, 22, 20), 0x475569, 15);

        machineCore = mesh(new THREE.OctahedronGeometry(7), 0xfacc15, 32, true);

        const ring = mesh(new THREE.TorusGeometry(15, 1.2, 12, 48),

            0x22d3ee, 27, true);

        ring.rotation.x = Math.PI / 2;

        machineRing = ring;

        decorateMachine(machine);

        const canvas = document.createElement("canvas");

        canvas.width = 512; canvas.height = 128;

        const ctx = canvas.getContext("2d");

        ctx.fillStyle = "#132739"; ctx.fillRect(0, 0, 512, 128);

        ctx.fillStyle = "#ffffff"; ctx.font = "bold 36px Arial";

        ctx.textAlign = "center"; ctx.fillText("CRAFTING MACHINE", 256, 76);

        const sign = new THREE.Sprite(new THREE.SpriteMaterial({

            map: new THREE.CanvasTexture(canvas)}));

        sign.scale.set(60, 15, 1); sign.position.y = 48; machine.add(sign);

        scene.add(machine);

        animateMachine();

    }

    function open() {

        if (!nearby()) return toast("Travel to Middle Island to craft.");

        if (!panel) {

            panel = document.createElement("div");

            panel.style.cssText = "position:fixed;inset:6% 8%;z-index:99999;" +

                "background:#102437;color:white;padding:20px;border:2px solid #38bdf8;" +

                "border-radius:16px;overflow:auto;font:15px Arial";

            document.body.append(panel);

            panel.addEventListener("click", e => {

                const b = e.target.closest("button");

                if (!b) return;

                if (b.dataset.close) panel.style.display = "none";

                else if (b.dataset.category) {

                    filterCategory = b.dataset.category;

                    draw(true);

                }

                else if (b.dataset.sort) {

                    sortMode = sortMode === "level" ? "cost" : "level";

                    draw(true);

                }

                else if (b.dataset.craft) start(b.dataset.craft);

            });

        }

        panel.style.display = "block"; draw(true);

    }

    function draw(force = false) {

        if (!panel || panel.style.display === "none" || !player) return;

        if (!nearby()) {panel.style.display = "none"; return;}

        const job = state().job;

        const pending = job && recipes.find(r => r.id === job.id);

        const progress = pending ? pending.item.name + ": " +

            Math.max(0, Math.ceil((job.readyAt - Date.now()) / 1000)) + "s left" :

            "No active craft";

        const html = '<button data-close="1" style="float:right">Close</button>' +

            '<h2>CRAFTING MACHINE</h2><p>' + progress + '</p>' +

            categoryControls() + Object.keys(groups).filter(cat => filterCategory === "all" || cat === filterCategory).map(cat => '<h3>' + cat.toUpperCase() + '</h3>' +

            recipes.filter(r => r.item.category === cat).sort((a,b) => sortMode === "cost" ? a.cost-b.cost : a.item.level-b.item.level).map(r => {

                const why = reason(r);

                const materialText = r.requirements.map(requirement => {

                    const have = Number(player.items?.[requirement.name]) || 0;

                    return requirement.name + ": " + have + "/" + requirement.quantity;

                }).join(" | ");

                return '<div style="padding:10px;border-bottom:1px solid #486078">' +

                    '<b>' + r.item.name + '</b> | ' + r.item.rarity + ' | Level ' + r.item.level +

                    ' | ' + (r.item.speed ? 'Speed ' + r.item.speed : 'Damage ' + r.item.damage) +

                    '<br>' + r.item.ability + ' | Cooldown: ' + r.effect.cooldown + 's<br>' + materialText +

                    ' | $' + r.cost.toLocaleString() + ' | ' + r.minutes + ' min' +

                    ' <button data-craft="' + r.id + '" ' +

                    (why === "Ready" ? "" : "disabled") + '>Craft</button> ' + why + '</div>';

            }).join("")).join("");

        if (force || html !== lastText) {panel.innerHTML = html; lastText = html;}

    }

    // ============================================================

    // Crafting interface controls and diagnostics

    // ============================================================

    function categoryControls() {

        const tabs = [

            ["all", "All 26 recipes"],

            ["car", "Cars (8)"],

            ["sword", "Swords (7)"],

            ["gun", "Guns (6)"],

            ["fighting", "Fighting styles (5)"]

        ];

        return '<nav style="display:flex;gap:8px;flex-wrap:wrap">' +

            tabs.map(([id,label]) =>

                '<button data-category="' + id + '" style="padding:8px;' +

                'background:' + (filterCategory === id ? '#22d3ee' : '#e2e8f0') +

                ';border:0;border-radius:6px">' + label + '</button>'

            ).join("") + '<button data-sort="1">Sort: ' + sortMode + '</button></nav>';

    }

    function validateRecipes() {

        const errors = [];

        const counts = {car:0,sword:0,gun:0,fighting:0};

        const ids = new Set();

        for (const recipe of recipes) {

            const item = recipe.item;

            counts[item.category]++;

            if (ids.has(item.id)) errors.push("Duplicate " + item.id);

            ids.add(item.id);

            if (item.level > MAX_LEVEL) errors.push("Level " + item.id);

            if (!item.fusion || !item.crafting) errors.push("Shop leak " + item.id);

            if (recipe.minutes < 1 || recipe.minutes > 10) {

                errors.push("Invalid duration " + item.id);

            }

            for (const material of recipe.requirements) {

                if (!MOBS.some(mob => mob.item === material.name)) {

                    errors.push("Unknown material " + material.name);

                }

            }

        }

        if (counts.car !== 8 || counts.sword !== 7 ||

            counts.gun !== 6 || counts.fighting !== 5) {

            errors.push("Incorrect recipe counts");

        }

        console.table(counts);

        if (errors.length) console.warn("Crafting validation", errors);

        return {counts, errors};

    }

    // ============================================================

    // Machine geometry and animated visual effects

    // ============================================================

    function glowingMaterial(color, intensity = 0.7) {

        return new THREE.MeshStandardMaterial({

            color,

            emissive: color,

            emissiveIntensity: intensity,

            roughness: 0.3,

            metalness: 0.55

        });

    }

    function attachMesh(parent, geometry, material, x, y, z) {

        const mesh = new THREE.Mesh(geometry, material);

        mesh.position.set(x,y,z);

        parent.add(mesh);

        return mesh;

    }

    function decorateMachine(group) {

        const metal = new THREE.MeshStandardMaterial({

            color: 0x334155,

            metalness: 0.7,

            roughness: 0.35

        });

        const light = glowingMaterial(0x22d3ee);

        const gold = glowingMaterial(0xfbbf24);

        for (let index = 0; index < 8; index++) {

            const angle = index * Math.PI / 4;

            const x = Math.cos(angle) * 21;

            const z = Math.sin(angle) * 21;

            attachMesh(group,new THREE.CylinderGeometry(1.4,2,14,12),metal,x,9,z);

            attachMesh(group,new THREE.SphereGeometry(1.8,12,8),light,x,17,z);

        }

        for (let side of [-1,1]) {

            attachMesh(group,new THREE.BoxGeometry(5,10,12),metal,side*14,15,0);

            attachMesh(group,new THREE.BoxGeometry(1,6,8),light,side*17,15,0);

        }

        for (let index=0; index<3; index++) {

            const ring = attachMesh(group,

                new THREE.TorusGeometry(8+index*3,.35,8,40),gold,0,30+index*3,0);

            ring.rotation.x = Math.PI/2;

        }

        const platform = attachMesh(group,

            new THREE.TorusGeometry(24,.35,8,64),light,0,4,0);

        platform.rotation.x = Math.PI/2;

        const consoleBody = attachMesh(group,

            new THREE.BoxGeometry(10,7,5),metal,0,7,-16);

        consoleBody.rotation.x = -.12;

        attachMesh(group,new THREE.BoxGeometry(8,4,.3),light,0,8,-19);

    }

    function animateMachine() {

        const target = machine;

        const core = machineCore;

        const ring = machineRing;

        function frame(time) {

            if (target !== machine || !target.parent) return;

            const seconds = time/1000;

            if (core) {

                core.rotation.y = seconds * .9;

                core.rotation.x = seconds * .4;

                core.position.y = 32 + Math.sin(seconds*2)*2;

            }

            if (ring) {

                ring.rotation.z = seconds * .6;

                ring.scale.setScalar(1 + Math.sin(seconds*3)*.04);

            }

            requestAnimationFrame(frame);

        }

        requestAnimationFrame(frame);

    }

    // ============================================================

    // Per-item decorative models; original vehicle and equipment

    // geometry is retained for compatibility with existing animation.

    // ============================================================

    function decorateEquipment(root, recipe) {

        if (!root || !root.add || !recipe) return root;

        const profile = recipe.model;

        const detail = new THREE.Group();

        detail.name = "CraftedEquipmentDetails";

        detail.scale.setScalar(profile.scale);

        const material = new THREE.MeshStandardMaterial({

            color: profile.mainColor,

            emissive: profile.mainColor,

            emissiveIntensity: profile.emissiveIntensity,

            metalness: profile.metalness,

            roughness: profile.roughness

        });

        const accent = glowingMaterial(profile.accentColor, .35);

        const y = recipe.kind === "car" ? 4 : 1.2;

        attachMesh(detail,new THREE.OctahedronGeometry(profile.coreRadius),material,0,y,0);

        for (let index = 0; index < profile.ringCount; index++) {

            const ring = attachMesh(detail,new THREE.TorusGeometry(

                profile.ringRadius + index*.12,profile.ringTube,8,profile.segments),

                accent,0,y+index*profile.ringSpacing,0);

            ring.rotation.x = Math.PI/2;

        }

        for (let side of [-1,1]) {

            const crystal = attachMesh(detail,

                new THREE.ConeGeometry(profile.coreRadius*.4,profile.coreHeight,6),

                material,side*profile.ringRadius,y,0);

            crystal.rotation.z = side*.28;

        }

        root.add(detail);

        return root;

    }

    function installVisuals() {

        const previousCar = buildCarModel;

        buildCarModel = function(car) {

            const root = previousCar.apply(this,arguments);

            return decorateEquipment(root,recipes.find(r => r.id === car?.id));

        };

        const previousWeapon = createWeaponModel;

        createWeaponModel = function(weapon) {

            const root = previousWeapon.apply(this,arguments);

            return decorateEquipment(root,recipes.find(r => r.id === weapon?.id));

        };

    }

    // ============================================================

    // Fantasy abilities and short-lived animated energy rings

    // ============================================================

    function disposeEffect(group) {

        if (group.parent) group.parent.remove(group);

        group.traverse(object => {

            if (object.geometry) object.geometry.dispose();

            if (object.material) object.material.dispose();

        });

    }

    function energyRings(position, profile) {

        if (!scene) return;

        const group = new THREE.Group();

        group.position.copy(position);

        const rings = [];

        for (let i=0; i<profile.rings; i++) {

            const material = new THREE.MeshBasicMaterial({

                color: i%2 ? profile.accent : profile.color,

                transparent: true,

                opacity: .85,

                depthWrite: false

            });

            const ring = attachMesh(group,

                new THREE.TorusGeometry(1,.09,8,48),material,0,i*.6,0);

            ring.rotation.x = Math.PI/2;

            rings.push(ring);

        }

        scene.add(group);

        const began = performance.now();

        function frame(now) {

            const elapsed = (now-began)/1000;

            const fraction = Math.min(1,elapsed/profile.duration);

            if (fraction >= 1 || !group.parent) {

                disposeEffect(group);

                return;

            }

            rings.forEach((ring,index) => {

                const size = 1+fraction*profile.radius*.5*profile.spread;

                ring.scale.setScalar(size*(1+index*.13));

                ring.rotation.z = elapsed*profile.ringSpeed*(index+1);

                ring.position.y = index*.6+fraction*profile.rise;

                ring.material.opacity = .85*(1-fraction);

            });

            requestAnimationFrame(frame);

        }

        requestAnimationFrame(frame);

    }

    function performCraftAbility(recipe) {

        if (!gameplayActive() || !playerRig || !player) return;

        const profile = recipe.effect;

        const now = performance.now()/1000;

        if (lastEffect && now-lastEffect < profile.cooldown) {

            toast("Crafted ability is cooling down!");

            return;

        }

        lastEffect = now;

        const position = playerRig.root.position;

        energyRings(position,profile);

        createCombatBurst(position,profile.color,profile.particles);

        const base = recipe.kind === "car" ? recipe.item.speed*4 : calculateWeaponDamage();

        const amount = Math.max(1,Math.floor(base*profile.multiplier));

        const targets = findAttackTargets(profile.radius);

        for (const entry of targets.slice(0,profile.targets)) {

            damageNPC(entry.npc,amount);

        }

        playAttackAnimation();

        toast(recipe.item.ability);

    }

    function installAbilities() {

        const previous = useSpecialAbility;

        useSpecialAbility = function() {

            const recipe = recipes.find(r => r.kind === "weapon" && r.id === player?.weapon);

            if (!recipe) return previous.apply(this,arguments);

            return performCraftAbility(recipe);

        };

        window.addEventListener("keydown",event => {

            if (event.key.toLowerCase() !== "v" || event.repeat) return;

            if (/INPUT|TEXTAREA|SELECT/.test(event.target?.tagName || "")) return;

            const recipe = recipes.find(r => r.kind === "car" && r.id === player?.car);

            if (!recipe || !gameplayActive()) return;

            event.preventDefault();

            event.stopImmediatePropagation();

            performCraftAbility(recipe);

        },true);

    }

    // Keep old inventories and pending fusions; stop new winter activities.

    const closed = () => false;

    // Keep original save records; disable the old event entry points.

    if (typeof winterDay3StopEvent === "function") {

        try { winterDay3StopEvent(); } catch (error) { console.warn(error); }

    }

    const empty = () => null;

    if (typeof startWinterFusion === "function") startWinterFusion = closed;

    if (typeof claimWinterCalendar === "function") claimWinterCalendar = closed;

    if (typeof rollSnowflakeGacha === "function") rollSnowflakeGacha = closed;

    if (typeof winterDay3SpinGacha === "function") winterDay3SpinGacha = closed;

    if (typeof winterDay3StartEvent === "function") winterDay3StartEvent = closed;

    if (typeof winterDay3SpawnSnowflake === "function") winterDay3SpawnSnowflake = empty;

    if (typeof winterDay3CreateDecorations === "function") winterDay3CreateDecorations = empty;

    if (typeof winterDay3CreateToolbarButton === "function") winterDay3CreateToolbarButton = empty;

    if (typeof bloxRaidStart === "function") bloxRaidStart = closed;

    if (typeof createWinterRobot === "function") createWinterRobot = empty;

    if (typeof winterRobotOpenMenu === "function") winterRobotOpenMenu = closed;

    if (typeof winterRobotInitialize === "function") winterRobotInitialize = closed;

    if (typeof winterRobotGameUpdate === "function") winterRobotGameUpdate = closed;

    if (typeof winterRobotPageReady === "function") winterRobotPageReady = closed;

    if (typeof winterRobotCreateMenuButton === "function") winterRobotCreateMenuButton = closed;

    if (typeof winterRobotActivation !== "undefined") winterRobotActivation.enabled = false;

    if (typeof createWinterFusionMachine === "function") createWinterFusionMachine = empty;

    if (typeof updateWinterWorld === "function") updateWinterWorld = () => {};

    if (typeof winterDay3IsActive === "function") winterDay3IsActive = closed;

    if (typeof winterDay3Update === "function") winterDay3Update = () => {};

    if (typeof winterDay3UpdateGraphics === "function") winterDay3UpdateGraphics = () => {};

    if (typeof winterDay3PerformanceUpdate === "function") winterDay3PerformanceUpdate = () => {};

    const oldFly = canFly;

    canFly = () => Boolean(activeCar()?.crafting && activeCar()?.flying) || oldFly();

    const oldShop = getShopItemsByCategory;

    getShopItemsByCategory = function(category) {

        return oldShop.call(this, category).filter(x => !x.crafting);

    };

    const oldBuy = buyEquipment;

    buyEquipment = function(id, kind) {

        if (recipes.some(r => r.id === id)) {toast("Crafting only!"); return false;}

        return oldBuy.call(this, id, kind);

    };

    function cleanup() {

        if (winterMachineGroup?.parent) winterMachineGroup.parent.remove(winterMachineGroup);

        if (winterRobotState.model?.parent) winterRobotState.model.parent.remove(winterRobotState.model);

        for (const g of winterDay3DecorationGroups) if (g.parent) g.parent.remove(g);

        for (const entry of winterDay3SparkleGroups) {

            if (entry.group?.parent) entry.group.parent.remove(entry.group);

        }

        for (const id of ["winterDay3ToolbarButton", "winterDay3HUD", "winterDay3Banner",

            "bloxWinterRaidButton", "bloxWinterRaidHUD", "winterRobotQuickButtonV30",

            "winterRobotInteractionHintV30", "winterRobotMenuV30"]) {

            const e = document.getElementById(id); if (e) e.style.display = "none";

        }

        for (const b of document.querySelectorAll("button")) {

            if (/winter (fuse|fusion|raid|robot|calendar|gacha)/i.test(b.textContent))

                b.style.display = "none";

        }

    }

    const button = document.createElement("button");

    button.textContent = "Crafting Machine [E]";

    button.style.cssText = "position:fixed;bottom:125px;right:15px;z-index:1300;" +

        "background:#0e7490;color:white;padding:12px;border:1px solid white;" +

        "border-radius:10px;display:none";

    button.onclick = open; document.body.append(button);

    window.addEventListener("keydown", e => {

        if (e.key.toLowerCase() !== "e" || e.repeat || !nearby()) return;

        if (/INPUT|TEXTAREA|SELECT/.test(e.target?.tagName || "")) return;

        e.preventDefault(); e.stopImmediatePropagation(); open();

    }, true);

    function tick() {

        createMachine();

        register();

        try { cleanup(); } catch (error) { console.warn("Winter cleanup:", error); }

        if (lastPlayer !== player) {

            lastPlayer = player;

            if (panel) panel.style.display = "none";

        }

        if (player && gameplayActive()) {finishReadyFusions(); finish();}

        button.style.display = nearby() ? "block" : "none";

        draw();

        document.title = "Blox Cars 3.2 | The Crafting Update";

        const auth = document.querySelector(".authVersion");

        if (auth) auth.textContent = "VERSION 3.2 - THE CRAFTING UPDATE";

        const version = document.getElementById("gameVersion");

        if (version) version.textContent = "BLOX CARS VERSION 3.2";

    }

    for (const setup of [register, installVisuals, installAbilities, validateRecipes]) {

        try { setup(); } catch (error) { console.error("Crafting setup:", error); }

    } 

    window.bloxCraft32 = {recipes, open, start, createMachine};

    function safeTick() {

        try { createMachine(); } catch (error) { console.error("Crafting Machine spawn:", error); }

        try { tick(); } catch (error) { console.error("Crafting update:", error); }

    }

    setInterval(safeTick, 500);

    safeTick();

    console.log("Blox Cars 3.2 loaded: " + recipes.length + " crafting recipes.");

})();

// END OF BLOX CARS 3.2
