// Generated from vscode-pets species metadata. Do not edit by hand.
import type { SpeciesDefinition } from '../pet/species';

export const BUILT_IN_SPECIES = [
    {
        "id": "bunny",
        "emoji": "🐰",
        "defaultGreeting": "Hop hop!",
        "colors": [
            "white",
            "purple",
            "gray"
        ],
        "names": [
            "Bella",
            "Bugs",
            "BunBun",
            "Bunny",
            "Bunny",
            "Boo",
            "Charlie",
            "Coco",
            "Daisy",
            "Daisy",
            "Ginger",
            "Hazel",
            "Honey",
            "Hopper",
            "Lily",
            "Lola",
            "Lucy",
            "Luna",
            "Minnie",
            "Misty",
            "Mocha",
            "Mocha",
            "Molly",
            "Oreo",
            "Penny",
            "Peter",
            "Pookie",
            "Rosie",
            "Ruby",
            "Sandy",
            "Sunny",
            "Thumper",
            "Willow"
        ],
        "movement": {
            "baseSpeed": 5
        },
        "legacyBehavior": {
            "startingState": "sit-idle",
            "sequenceStates": [
                {
                    "state": "lie",
                    "possibleNextStates": [
                        "sit-idle"
                    ]
                },
                {
                    "state": "sit-idle",
                    "possibleNextStates": [
                        "lie",
                        "walk-right",
                        "walk-left",
                        "stand-left",
                        "stand-right"
                    ]
                },
                {
                    "state": "stand-left",
                    "possibleNextStates": [
                        "lie",
                        "walk-right",
                        "walk-left",
                        "walk-left"
                    ]
                },
                {
                    "state": "stand-right",
                    "possibleNextStates": [
                        "lie",
                        "walk-right",
                        "walk-right",
                        "walk-left"
                    ]
                },
                {
                    "state": "walk-right",
                    "possibleNextStates": [
                        "walk-left",
                        "run-right",
                        "run-right"
                    ]
                },
                {
                    "state": "walk-left",
                    "possibleNextStates": [
                        "walk-right",
                        "run-left",
                        "run-left"
                    ]
                },
                {
                    "state": "run-right",
                    "possibleNextStates": [
                        "walk-left",
                        "run-left",
                        "run-left"
                    ]
                },
                {
                    "state": "run-left",
                    "possibleNextStates": [
                        "stand-left"
                    ]
                },
                {
                    "state": "chase",
                    "possibleNextStates": [
                        "idle-with-ball"
                    ]
                },
                {
                    "state": "idle-with-ball",
                    "possibleNextStates": [
                        "walk-right",
                        "walk-left",
                        "run-left",
                        "run-right"
                    ]
                }
            ]
        },
        "assetDirectory": "bunny"
    },
    {
        "id": "chicken",
        "emoji": "🐔",
        "defaultGreeting": "Puk puk!",
        "colors": [
            "white",
            "brown"
        ],
        "names": [
            "Hen Solo",
            "Cluck Vader",
            "Obi Wan Henobi",
            "Albert Eggstein",
            "Abrahen Lincoln",
            "Cluck Norris",
            "Sir Clucks-A-Lot",
            "Frank-hen-stein",
            "Richard",
            "Dixi",
            "Nugget",
            "Bella",
            "Cotton",
            "Pip",
            "Lucky",
            "Polly",
            "Mirabel",
            "Elsa",
            "Bon-Bon",
            "Ruby",
            "Rosie",
            "Teriyaki",
            "Penguin",
            "Sybil"
        ],
        "movement": {
            "baseSpeed": 3
        },
        "legacyBehavior": {
            "startingState": "sit-idle",
            "sequenceStates": [
                {
                    "state": "sit-idle",
                    "possibleNextStates": [
                        "walk-right",
                        "run-right",
                        "swipe"
                    ]
                },
                {
                    "state": "walk-right",
                    "possibleNextStates": [
                        "walk-left",
                        "run-left"
                    ]
                },
                {
                    "state": "run-right",
                    "possibleNextStates": [
                        "walk-left",
                        "run-left"
                    ]
                },
                {
                    "state": "walk-left",
                    "possibleNextStates": [
                        "sit-idle"
                    ]
                },
                {
                    "state": "run-left",
                    "possibleNextStates": [
                        "sit-idle"
                    ]
                },
                {
                    "state": "chase",
                    "possibleNextStates": [
                        "idle-with-ball"
                    ]
                },
                {
                    "state": "swipe",
                    "possibleNextStates": [
                        "sit-idle"
                    ]
                },
                {
                    "state": "idle-with-ball",
                    "possibleNextStates": [
                        "walk-right",
                        "walk-left",
                        "run-left",
                        "run-right",
                        "swipe"
                    ]
                }
            ]
        },
        "assetDirectory": "chicken"
    },
    {
        "id": "clippy",
        "emoji": "📎",
        "defaultGreeting": "Would you like some assistance?",
        "colors": [
            "black",
            "brown",
            "green",
            "yellow"
        ],
        "names": [
            "Clippy",
            "Karl Klammer",
            "Clippy Jr.",
            "Molly",
            "Coco",
            "Buddy",
            "Ruby",
            "Oscar",
            "Lucy",
            "Bailey"
        ],
        "movement": {
            "baseSpeed": 2
        },
        "legacyBehavior": {
            "startingState": "sit-idle",
            "sequenceStates": [
                {
                    "state": "sit-idle",
                    "possibleNextStates": [
                        "walk-right",
                        "run-right"
                    ]
                },
                {
                    "state": "walk-right",
                    "possibleNextStates": [
                        "walk-left",
                        "run-left"
                    ]
                },
                {
                    "state": "run-right",
                    "possibleNextStates": [
                        "walk-left",
                        "run-left"
                    ]
                },
                {
                    "state": "walk-left",
                    "possibleNextStates": [
                        "sit-idle"
                    ]
                },
                {
                    "state": "run-left",
                    "possibleNextStates": [
                        "sit-idle"
                    ]
                },
                {
                    "state": "chase",
                    "possibleNextStates": [
                        "idle-with-ball"
                    ]
                },
                {
                    "state": "idle-with-ball",
                    "possibleNextStates": [
                        "walk-right",
                        "walk-left",
                        "run-left",
                        "run-right"
                    ]
                }
            ]
        },
        "assetDirectory": "clippy"
    },
    {
        "id": "cockatiel",
        "emoji": "🦜",
        "defaultGreeting": "I'm a good bird!",
        "colors": [
            "gray",
            "brown"
        ],
        "names": [
            "Cocktail",
            "Pipsqueak",
            "Sir Chirps a Lot",
            "Nibbles",
            "Lord of the Wings",
            "Girl Nest Door",
            "Wingman",
            "Meryl Cheep",
            "Jack Sparrow",
            "Godfeather",
            "Mickey",
            "Baquack Obama",
            "Dame Judi Finch",
            "Kanye Nest",
            "Speck",
            "Cheecky",
            "Arthur",
            "Paco",
            "Bobo",
            "Walt",
            "Happy",
            "Junior",
            "Coco",
            "Yoyo",
            "Milo",
            "Skipper",
            "Scarlet",
            "Diva",
            "Ursula",
            "Donna",
            "Lola",
            "Kiko",
            "Luna"
        ],
        "movement": {
            "baseSpeed": 3
        },
        "legacyBehavior": {
            "startingState": "sit-idle",
            "sequenceStates": [
                {
                    "state": "sit-idle",
                    "possibleNextStates": [
                        "walk-right",
                        "run-right"
                    ]
                },
                {
                    "state": "walk-right",
                    "possibleNextStates": [
                        "walk-left",
                        "run-left"
                    ]
                },
                {
                    "state": "run-right",
                    "possibleNextStates": [
                        "walk-left",
                        "run-left"
                    ]
                },
                {
                    "state": "walk-left",
                    "possibleNextStates": [
                        "sit-idle"
                    ]
                },
                {
                    "state": "run-left",
                    "possibleNextStates": [
                        "sit-idle"
                    ]
                },
                {
                    "state": "chase",
                    "possibleNextStates": [
                        "idle-with-ball"
                    ]
                },
                {
                    "state": "idle-with-ball",
                    "possibleNextStates": [
                        "walk-right",
                        "walk-left",
                        "run-left",
                        "run-right"
                    ]
                }
            ]
        },
        "assetDirectory": "cockatiel"
    },
    {
        "id": "crab",
        "emoji": "🦀",
        "defaultGreeting": "Crabsolutely clawsome!",
        "colors": [
            "red",
            "blue",
            "purple",
            "orange",
            "pink",
            "mint"
        ],
        "names": [
            "Ferris",
            "Pinchy",
            "Grabby",
            "Big Red",
            "Crabby",
            "Buddy",
            "Ruby Red",
            "Oscar",
            "Lucy",
            "Bailey",
            "Crabito",
            "Percy",
            "Rocky",
            "Mr. Krabs",
            "Shelly",
            "Santa Claws",
            "Clawdia",
            "Scuttle",
            "Snappy",
            "Hermit",
            "Horseshoe",
            "Snapper",
            "Coconut",
            "Sebastian",
            "Abby",
            "Bubbles",
            "Bait",
            "Big Mac",
            "Biggie",
            "Claws",
            "Copper",
            "Crabette",
            "Crabina",
            "Crabmister",
            "Crusty",
            "Crabcake",
            "Digger",
            "Nipper",
            "Pincer",
            "Poopsie",
            "Recluse",
            "Salty",
            "Squirt",
            "Groucho",
            "Grumpy",
            "Lenny Krabitz",
            "Leonardo DaPinchy",
            "Peeves",
            "Penny Pincher",
            "Prickl"
        ],
        "movement": {
            "baseSpeed": 2
        },
        "legacyBehavior": {
            "startingState": "sit-idle",
            "sequenceStates": [
                {
                    "state": "sit-idle",
                    "possibleNextStates": [
                        "walk-right",
                        "run-right"
                    ]
                },
                {
                    "state": "walk-right",
                    "possibleNextStates": [
                        "walk-left",
                        "run-left"
                    ]
                },
                {
                    "state": "run-right",
                    "possibleNextStates": [
                        "walk-left",
                        "run-left"
                    ]
                },
                {
                    "state": "walk-left",
                    "possibleNextStates": [
                        "sit-idle"
                    ]
                },
                {
                    "state": "run-left",
                    "possibleNextStates": [
                        "sit-idle"
                    ]
                },
                {
                    "state": "chase",
                    "possibleNextStates": [
                        "idle-with-ball"
                    ]
                },
                {
                    "state": "idle-with-ball",
                    "possibleNextStates": [
                        "walk-right",
                        "walk-left",
                        "run-left",
                        "run-right"
                    ]
                }
            ]
        },
        "assetDirectory": "crab"
    },
    {
        "id": "deno",
        "emoji": "🦕",
        "defaultGreeting": "I ❤️ TS",
        "colors": [
            "green"
        ],
        "names": [
            "Dee",
            "Dee Dee",
            "Deno",
            "Deno Jr.",
            "Deno the Dino",
            "Deploydocus",
            "Dino",
            "Dippy",
            "Dr Deno",
            "Herby",
            "Littlefoot",
            "Ry"
        ],
        "movement": {
            "baseSpeed": 2
        },
        "legacyBehavior": {
            "startingState": "sit-idle",
            "sequenceStates": [
                {
                    "state": "sit-idle",
                    "possibleNextStates": [
                        "walk-right",
                        "run-right"
                    ]
                },
                {
                    "state": "walk-right",
                    "possibleNextStates": [
                        "walk-left",
                        "run-left"
                    ]
                },
                {
                    "state": "run-right",
                    "possibleNextStates": [
                        "walk-left",
                        "run-left"
                    ]
                },
                {
                    "state": "walk-left",
                    "possibleNextStates": [
                        "sit-idle",
                        "walk-right",
                        "run-right"
                    ]
                },
                {
                    "state": "run-left",
                    "possibleNextStates": [
                        "sit-idle",
                        "walk-right",
                        "run-right"
                    ]
                },
                {
                    "state": "chase",
                    "possibleNextStates": [
                        "idle-with-ball"
                    ]
                },
                {
                    "state": "idle-with-ball",
                    "possibleNextStates": [
                        "walk-right",
                        "walk-left",
                        "run-left",
                        "run-right"
                    ]
                }
            ]
        },
        "assetDirectory": "deno"
    },
    {
        "id": "dog",
        "emoji": "🐶",
        "defaultGreeting": "Woof!",
        "colors": [
            "black",
            "brown",
            "white",
            "red",
            "akita"
        ],
        "names": [
            "Bella",
            "Charlie",
            "Max",
            "Molly",
            "Coco",
            "Buddy",
            "Ruby",
            "Oscar",
            "Lucy",
            "Bailey",
            "Milo",
            "Daisy",
            "Archie",
            "Ollie",
            "Rosie",
            "Lola",
            "Frankie",
            "Toby",
            "Roxy",
            "Poppy",
            "Luna",
            "Jack",
            "Millie",
            "Teddy",
            "Harry",
            "Cooper",
            "Bear",
            "Rocky",
            "Alfie",
            "Hugo",
            "Bonnie",
            "Pepper",
            "Lily",
            "Leo",
            "Maggie",
            "George",
            "Mia",
            "Marley",
            "Harley",
            "Chloe",
            "Lulu",
            "Jasper",
            "Billy",
            "Nala",
            "Monty",
            "Ziggy",
            "Winston",
            "Zeus",
            "Zoe",
            "Stella",
            "Sasha",
            "Rusty",
            "Gus",
            "Baxter",
            "Dexter",
            "Diesel",
            "Willow",
            "Barney",
            "Bruno",
            "Penny",
            "Honey",
            "Milly",
            "Murphy",
            "Holly",
            "Benji",
            "Henry",
            "Lilly",
            "Pippa",
            "Shadow",
            "Sam",
            "Buster",
            "Lucky",
            "Ellie",
            "Duke",
            "Jessie",
            "Cookie",
            "Harvey",
            "Bruce",
            "Jax",
            "Rex",
            "Louie",
            "Bentley",
            "Jet",
            "Banjo",
            "Beau",
            "Ella",
            "Ralph",
            "Loki",
            "Lexi",
            "Chester",
            "Sophie",
            "Billie",
            "Louis",
            "Charlie",
            "Cleo",
            "Spot",
            "Harry",
            "Bolt",
            "Ein",
            "Maddy",
            "Ghost",
            "Midnight",
            "Pumpkin",
            "Shadow",
            "Sparky",
            "Linus",
            "Cody",
            "Slinky",
            "Toto",
            "Balto",
            "Golfo",
            "Pongo",
            "Beethoven",
            "Hachiko",
            "Scooby",
            "Clifford",
            "Astro",
            "Goofy",
            "Chip",
            "Einstein",
            "Fang",
            "Truman",
            "Uggie",
            "Bingo",
            "Blue",
            "Cometa",
            "Krypto",
            "Huesos",
            "Odie",
            "Snoopy",
            "Aisha",
            "Moly",
            "Chiquita",
            "Chavela",
            "Tramp",
            "Lady",
            "Puddles",
            "Gunun"
        ],
        "movement": {
            "baseSpeed": 3
        },
        "legacyBehavior": {
            "startingState": "sit-idle",
            "sequenceStates": [
                {
                    "state": "sit-idle",
                    "possibleNextStates": [
                        "walk-right",
                        "run-right",
                        "lie"
                    ]
                },
                {
                    "state": "lie",
                    "possibleNextStates": [
                        "walk-right",
                        "run-right"
                    ]
                },
                {
                    "state": "walk-right",
                    "possibleNextStates": [
                        "walk-left",
                        "run-left"
                    ]
                },
                {
                    "state": "run-right",
                    "possibleNextStates": [
                        "walk-left",
                        "run-left"
                    ]
                },
                {
                    "state": "walk-left",
                    "possibleNextStates": [
                        "sit-idle",
                        "lie",
                        "walk-right",
                        "run-right"
                    ]
                },
                {
                    "state": "run-left",
                    "possibleNextStates": [
                        "sit-idle",
                        "lie",
                        "walk-right",
                        "run-right"
                    ]
                },
                {
                    "state": "chase",
                    "possibleNextStates": [
                        "idle-with-ball"
                    ]
                },
                {
                    "state": "idle-with-ball",
                    "possibleNextStates": [
                        "walk-right",
                        "walk-left",
                        "run-left",
                        "run-right"
                    ]
                }
            ]
        },
        "assetDirectory": "dog"
    },
    {
        "id": "fox",
        "emoji": "🦊",
        "defaultGreeting": "Fox says hello",
        "colors": [
            "red",
            "white"
        ],
        "names": [
            "Arizona",
            "Frankie",
            "Rosy",
            "Cinnamon",
            "Ginger",
            "Todd",
            "Rocky",
            "Felix",
            "Sandy",
            "Archie",
            "Flynn",
            "Foxy",
            "Elmo",
            "Ember",
            "Hunter",
            "Otto",
            "Sonic",
            "Amber",
            "Maroon",
            "Spark",
            "Sparky",
            "Sly",
            "Scout",
            "Penny",
            "Ash",
            "Rose",
            "Apollo",
            "Chili",
            "Blaze",
            "Radish",
            "Scarlett",
            "Juliet",
            "Goldie",
            "Rooney",
            "Paprika",
            "Alpine",
            "Rusty",
            "Maple",
            "Vixen",
            "David",
            "Apricot",
            "Claire",
            "Wilma",
            "Copper",
            "Pepper",
            "Crimson",
            "Ariel",
            "Arvi",
            "George",
            "Eva",
            "Fuzzy",
            "Russell",
            "Rufus",
            "Mystic",
            "Leopold",
            "Scully",
            "Ferris",
            "Robin",
            "Zorro",
            "Scarlet",
            "Comet",
            "Rowan",
            "Jake",
            "Hope",
            "Molly",
            "Mars",
            "Apple",
            "Geneva",
            "Redford",
            "Chestnut",
            "Evelyn",
            "Red",
            "Aurora",
            "Agniya",
            "Fitz",
            "Crispin",
            "Sunny",
            "Autumn",
            "Bridget",
            "Ruby",
            "Iris",
            "Pumpkin",
            "Rose",
            "Rosie",
            "Vesta",
            "Adolf",
            "Lava",
            "Conan",
            "Flame",
            "Oswald",
            "Tails",
            "Chester",
            "Jasper",
            "Finch",
            "Scarlet",
            "Chewy",
            "Finnick",
            "Biscuit",
            "Prince Harry",
            "Loki",
            "Pip",
            "Pippin"
        ],
        "movement": {
            "baseSpeed": 4
        },
        "legacyBehavior": {
            "startingState": "sit-idle",
            "sequenceStates": [
                {
                    "state": "sit-idle",
                    "possibleNextStates": [
                        "lie",
                        "walk-right",
                        "walk-left",
                        "run-right",
                        "run-left"
                    ]
                },
                {
                    "state": "lie",
                    "possibleNextStates": [
                        "walk-right",
                        "walk-left",
                        "run-right",
                        "run-left"
                    ]
                },
                {
                    "state": "walk-right",
                    "possibleNextStates": [
                        "sit-idle",
                        "walk-left",
                        "run-left"
                    ]
                },
                {
                    "state": "walk-left",
                    "possibleNextStates": [
                        "sit-idle",
                        "walk-right",
                        "run-right"
                    ]
                },
                {
                    "state": "run-right",
                    "possibleNextStates": [
                        "lie",
                        "sit-idle",
                        "walk-left",
                        "run-left"
                    ]
                },
                {
                    "state": "run-left",
                    "possibleNextStates": [
                        "lie",
                        "sit-idle",
                        "walk-right",
                        "run-right"
                    ]
                },
                {
                    "state": "chase",
                    "possibleNextStates": [
                        "idle-with-ball"
                    ]
                },
                {
                    "state": "idle-with-ball",
                    "possibleNextStates": [
                        "lie",
                        "walk-right",
                        "walk-left",
                        "run-right",
                        "run-left"
                    ]
                }
            ]
        },
        "assetDirectory": "fox"
    },
    {
        "id": "frog",
        "emoji": "🐸",
        "defaultGreeting": "Ribbit!",
        "colors": [
            "red",
            "green",
            "blue"
        ],
        "names": [
            "Blinky",
            "Bubbles",
            "Drift",
            "Frogger",
            "Freddy",
            "Hopper",
            "Jumpy",
            "Kermit",
            "Lily",
            "Leapster",
            "Marsh",
            "Misty",
            "Moss",
            "Pebbles",
            "Pip",
            "Pondy",
            "Quagmire",
            "Rango",
            "Razor",
            "Slick",
            "Swamper",
            "Swampy",
            "Sprout",
            "Thistle",
            "Tad",
            "Toady",
            "Warty",
            "Willow",
            "Wiggle"
        ],
        "movement": {
            "baseSpeed": 3
        },
        "legacyBehavior": {
            "startingState": "sit-idle",
            "sequenceStates": [
                {
                    "state": "sit-idle",
                    "possibleNextStates": [
                        "walk-right",
                        "run-right"
                    ]
                },
                {
                    "state": "walk-right",
                    "possibleNextStates": [
                        "walk-left",
                        "run-left"
                    ]
                },
                {
                    "state": "run-right",
                    "possibleNextStates": [
                        "walk-left",
                        "run-left"
                    ]
                },
                {
                    "state": "walk-left",
                    "possibleNextStates": [
                        "sit-idle"
                    ]
                },
                {
                    "state": "run-left",
                    "possibleNextStates": [
                        "sit-idle"
                    ]
                },
                {
                    "state": "chase",
                    "possibleNextStates": [
                        "idle-with-ball"
                    ]
                },
                {
                    "state": "idle-with-ball",
                    "possibleNextStates": [
                        "walk-right",
                        "walk-left",
                        "run-left",
                        "run-right"
                    ]
                }
            ]
        },
        "assetDirectory": "frog"
    },
    {
        "id": "horse",
        "emoji": "🐴",
        "defaultGreeting": "Neigh!",
        "colors": [
            "brown",
            "white",
            "black",
            "socks beige",
            "socks black",
            "socks brown",
            "paint beige",
            "paint black",
            "paint brown",
            "magical",
            "warrior"
        ],
        "names": [
            "Tiny Horse jr.",
            "Mister Ed",
            "Tony the Pony",
            "Vigo Horsenberg",
            "Ol Jetrho",
            "Pony Soprano",
            "Hugo",
            "Jimison",
            "Copper",
            "Lightning",
            "Pilgrim",
            "Thunder",
            "Buddy",
            "Rusty",
            "Smokey",
            "Tennessee Stud",
            "Duke",
            "Tumbleweed",
            "Buster",
            "Scout",
            "Champ",
            "Whiskey",
            "Henry",
            "Artax",
            "Silver",
            "Trigger",
            "Shadowfax",
            "Mr Horse",
            "Beau",
            "Bullseye",
            "Tornado",
            "Boxer",
            "Clover",
            "Warner",
            "Binky",
            "Porkpie",
            "James Baxter",
            "Buttercup",
            "Maximus",
            "Seabiscuit"
        ],
        "movement": {
            "baseSpeed": 3
        },
        "legacyBehavior": {
            "startingState": "stand-right",
            "sequenceStates": [
                {
                    "state": "sit-idle",
                    "possibleNextStates": [
                        "walk-right"
                    ]
                },
                {
                    "state": "stand-right",
                    "possibleNextStates": [
                        "walk-right",
                        "walk-right",
                        "walk-left",
                        "stand-right"
                    ]
                },
                {
                    "state": "stand-left",
                    "possibleNextStates": [
                        "walk-right",
                        "walk-left",
                        "walk-left",
                        "stand-left"
                    ]
                },
                {
                    "state": "walk-right",
                    "possibleNextStates": [
                        "walk-left",
                        "run-right",
                        "run-left",
                        "stand-right",
                        "stand-right",
                        "stand-right"
                    ]
                },
                {
                    "state": "run-right",
                    "possibleNextStates": [
                        "walk-right",
                        "walk-right",
                        "run-left"
                    ]
                },
                {
                    "state": "walk-left",
                    "possibleNextStates": [
                        "walk-right",
                        "run-left",
                        "run-right",
                        "stand-left",
                        "stand-left",
                        "stand-left"
                    ]
                },
                {
                    "state": "run-left",
                    "possibleNextStates": [
                        "walk-left",
                        "walk-left",
                        "run-right"
                    ]
                },
                {
                    "state": "chase",
                    "possibleNextStates": [
                        "idle-with-ball"
                    ]
                },
                {
                    "state": "swipe",
                    "possibleNextStates": [
                        "sit-idle"
                    ]
                },
                {
                    "state": "idle-with-ball",
                    "possibleNextStates": [
                        "run-right",
                        "run-left",
                        "stand-right",
                        "stand-left"
                    ]
                }
            ]
        },
        "assetDirectory": "horse"
    },
    {
        "id": "mod",
        "emoji": "🤖",
        "defaultGreeting": "What are you building today?",
        "colors": [
            "purple"
        ],
        "names": [
            "Mod",
            "Moddy",
            "Dotnetbot",
            "Bot",
            "Purple Pal",
            "Ro Bot"
        ],
        "movement": {
            "baseSpeed": 3
        },
        "legacyBehavior": {
            "startingState": "sit-idle",
            "sequenceStates": [
                {
                    "state": "sit-idle",
                    "possibleNextStates": [
                        "walk-right",
                        "run-right"
                    ]
                },
                {
                    "state": "walk-right",
                    "possibleNextStates": [
                        "walk-left",
                        "run-left"
                    ]
                },
                {
                    "state": "run-right",
                    "possibleNextStates": [
                        "walk-left",
                        "run-left"
                    ]
                },
                {
                    "state": "walk-left",
                    "possibleNextStates": [
                        "sit-idle"
                    ]
                },
                {
                    "state": "run-left",
                    "possibleNextStates": [
                        "sit-idle"
                    ]
                },
                {
                    "state": "chase",
                    "possibleNextStates": [
                        "idle-with-ball"
                    ]
                },
                {
                    "state": "idle-with-ball",
                    "possibleNextStates": [
                        "walk-right",
                        "walk-left",
                        "run-left",
                        "run-right"
                    ]
                }
            ]
        },
        "assetDirectory": "mod"
    },
    {
        "id": "monkey",
        "emoji": "🐒",
        "defaultGreeting": "Ooh ooh aah aah!",
        "colors": [
            "gray"
        ],
        "names": [
            "Punch"
        ],
        "movement": {
            "baseSpeed": 3
        },
        "legacyBehavior": {
            "startingState": "sit-idle",
            "sequenceStates": [
                {
                    "state": "sit-idle",
                    "possibleNextStates": [
                        "walk-right"
                    ]
                },
                {
                    "state": "walk-right",
                    "possibleNextStates": [
                        "sit-idle",
                        "walk-left"
                    ]
                },
                {
                    "state": "walk-left",
                    "possibleNextStates": [
                        "sit-idle",
                        "walk-right"
                    ]
                },
                {
                    "state": "chase",
                    "possibleNextStates": [
                        "idle-with-ball"
                    ]
                },
                {
                    "state": "idle-with-ball",
                    "possibleNextStates": [
                        "sit-idle"
                    ]
                }
            ]
        },
        "assetDirectory": "monkey"
    },
    {
        "id": "morph",
        "emoji": "🟣",
        "defaultGreeting": "Spider psycho. 🕷️",
        "colors": [
            "purple"
        ],
        "names": [
            "Morph"
        ],
        "movement": {
            "baseSpeed": 3
        },
        "legacyBehavior": {
            "startingState": "sit-idle",
            "sequenceStates": [
                {
                    "state": "sit-idle",
                    "possibleNextStates": [
                        "walk-right",
                        "run-right"
                    ]
                },
                {
                    "state": "walk-right",
                    "possibleNextStates": [
                        "walk-left",
                        "run-left"
                    ]
                },
                {
                    "state": "run-right",
                    "possibleNextStates": [
                        "walk-left",
                        "run-left"
                    ]
                },
                {
                    "state": "walk-left",
                    "possibleNextStates": [
                        "sit-idle"
                    ]
                },
                {
                    "state": "run-left",
                    "possibleNextStates": [
                        "sit-idle"
                    ]
                },
                {
                    "state": "chase",
                    "possibleNextStates": [
                        "idle-with-ball"
                    ]
                },
                {
                    "state": "idle-with-ball",
                    "possibleNextStates": [
                        "walk-right",
                        "walk-left",
                        "run-left",
                        "run-right"
                    ]
                }
            ]
        },
        "assetDirectory": "morph"
    },
    {
        "id": "panda",
        "emoji": "🐼",
        "defaultGreeting": "Zzzz bamboo",
        "colors": [
            "black",
            "brown"
        ],
        "names": [
            "Boba",
            "Winnie",
            "Teddy",
            "Luna",
            "Tofu",
            "Mochi",
            "Coco",
            "Hana",
            "Beiei",
            "Jinging",
            "Huanan",
            "Yingng",
            "Nini"
        ],
        "movement": {
            "baseSpeed": 2
        },
        "legacyBehavior": {
            "startingState": "sit-idle",
            "sequenceStates": [
                {
                    "state": "sit-idle",
                    "possibleNextStates": [
                        "walk-right",
                        "run-right",
                        "lie"
                    ]
                },
                {
                    "state": "lie",
                    "possibleNextStates": [
                        "walk-right",
                        "walk-left"
                    ]
                },
                {
                    "state": "walk-right",
                    "possibleNextStates": [
                        "sit-idle",
                        "lie",
                        "walk-left",
                        "run-left"
                    ]
                },
                {
                    "state": "run-right",
                    "possibleNextStates": [
                        "sit-idle",
                        "lie",
                        "walk-left",
                        "run-left"
                    ]
                },
                {
                    "state": "walk-left",
                    "possibleNextStates": [
                        "sit-idle",
                        "lie",
                        "walk-right",
                        "run-right"
                    ]
                },
                {
                    "state": "run-left",
                    "possibleNextStates": [
                        "sit-idle",
                        "lie",
                        "walk-right",
                        "run-right"
                    ]
                },
                {
                    "state": "chase",
                    "possibleNextStates": [
                        "idle-with-ball"
                    ]
                },
                {
                    "state": "idle-with-ball",
                    "possibleNextStates": [
                        "sit-idle",
                        "lie"
                    ]
                }
            ]
        },
        "assetDirectory": "panda"
    },
    {
        "id": "raccoon",
        "emoji": "🦝",
        "defaultGreeting": "BANZAAAIII",
        "colors": [
            "gray",
            "gray_jimothy"
        ],
        "names": [
            "Bandit",
            "Rocket",
            "Rascal",
            "Ranger",
            "Cash",
            "Dusty",
            "Pumpkin",
            "Cinder",
            "Bandido",
            "Scout",
            "Rocky",
            "Peanut",
            "Whiskers",
            "Mochi",
            "Marbles",
            "Ziggy",
            "Trash",
            "Pretzel",
            "Copper",
            "Ringo",
            "Bindi",
            "Rummage",
            "Pilfer",
            "Nibbles",
            "Chubbs",
            "Zorro",
            "Meeko",
            "Rocket",
            "Fenwick",
            "Trixie",
            "Gizmo",
            "Buckwheat",
            "Sable",
            "Boomer",
            "Cheddar",
            "Ash",
            "Pockets",
            "Scrappy",
            "Dodger",
            "Bramble",
            "Chester",
            "Snickers",
            "Waffles",
            "Bijou",
            "Cascade",
            "Otis",
            "Puddin",
            "Rosco",
            "Sneak",
            "Tumbler",
            "Rambo",
            "Wisp",
            "Domino",
            "Pilot",
            "Bandy",
            "Charcoal",
            "Ivy",
            "Loot",
            "Mask",
            "Nugget"
        ],
        "movement": {
            "baseSpeed": 3
        },
        "legacyBehavior": {
            "startingState": "sit-idle",
            "sequenceStates": [
                {
                    "state": "sit-idle",
                    "possibleNextStates": [
                        "walk-right",
                        "run-right",
                        "lie"
                    ]
                },
                {
                    "state": "lie",
                    "possibleNextStates": [
                        "walk-right",
                        "walk-left"
                    ]
                },
                {
                    "state": "walk-right",
                    "possibleNextStates": [
                        "sit-idle",
                        "lie",
                        "walk-left",
                        "run-left"
                    ]
                },
                {
                    "state": "run-right",
                    "possibleNextStates": [
                        "sit-idle",
                        "lie",
                        "walk-left",
                        "run-left"
                    ]
                },
                {
                    "state": "walk-left",
                    "possibleNextStates": [
                        "sit-idle",
                        "lie",
                        "walk-right",
                        "run-right"
                    ]
                },
                {
                    "state": "run-left",
                    "possibleNextStates": [
                        "sit-idle",
                        "lie",
                        "walk-right",
                        "run-right"
                    ]
                },
                {
                    "state": "chase",
                    "possibleNextStates": [
                        "idle-with-ball"
                    ]
                },
                {
                    "state": "idle-with-ball",
                    "possibleNextStates": [
                        "sit-idle",
                        "lie"
                    ]
                }
            ]
        },
        "assetDirectory": "raccoon"
    },
    {
        "id": "rat",
        "emoji": "🐀",
        "defaultGreeting": "Rat noises...",
        "colors": [
            "gray",
            "white",
            "brown"
        ],
        "names": [
            "Molly",
            "Coco",
            "Ruby",
            "Lucy",
            "Milo",
            "Daisy",
            "Archie",
            "Ollie",
            "Rosie",
            "Lola",
            "Frankie",
            "Roxy",
            "Poppy",
            "Luna",
            "Millie",
            "Rocky",
            "Alfie",
            "Hugo",
            "Pepper",
            "Lily",
            "Tilly",
            "Leo",
            "Maggie",
            "Mia",
            "Chloe",
            "Lulu",
            "Missy",
            "Jasper",
            "Billy",
            "Nala",
            "Ziggy",
            "Zoe",
            "Penny",
            "Milly",
            "Holly",
            "Henry",
            "Lilly",
            "Pippa",
            "Shadow",
            "Lucky",
            "Duke",
            "Jessie",
            "Cookie",
            "Bruce",
            "Jax",
            "Rex",
            "Louie",
            "Jet",
            "Banjo",
            "Beau",
            "Ella",
            "Ralph",
            "Loki",
            "Lexi",
            "Chilli",
            "Billie",
            "Louis",
            "Scout",
            "Cleo",
            "Spot",
            "Bolt",
            "Ginger",
            "Daisy",
            "Amelia",
            "Oliver",
            "Ghost",
            "Midnight",
            "Pumpkin",
            "Shadow",
            "Binx",
            "Riley",
            "Lenny",
            "Mango",
            "Boo",
            "Botas",
            "Romeo",
            "Simon",
            "Mimmo",
            "Carlotta",
            "Felix",
            "Duchess",
            "Walter",
            "Jesse",
            "Hank",
            "Gus",
            "Mike",
            "Saul",
            "Hector",
            "Tuco",
            "Jupiter",
            "Venus",
            "Apollo",
            "Alexandrite",
            "Amazonite",
            "Flint",
            "Jett",
            "Kyanite",
            "Mica",
            "Micah",
            "Splinter",
            "Remy"
        ],
        "movement": {
            "baseSpeed": 3
        },
        "legacyBehavior": {
            "startingState": "sit-idle",
            "sequenceStates": [
                {
                    "state": "sit-idle",
                    "possibleNextStates": [
                        "walk-right",
                        "run-right"
                    ]
                },
                {
                    "state": "walk-right",
                    "possibleNextStates": [
                        "walk-left",
                        "run-left"
                    ]
                },
                {
                    "state": "run-right",
                    "possibleNextStates": [
                        "walk-left",
                        "run-left"
                    ]
                },
                {
                    "state": "walk-left",
                    "possibleNextStates": [
                        "sit-idle",
                        "walk-right",
                        "run-right"
                    ]
                },
                {
                    "state": "run-left",
                    "possibleNextStates": [
                        "sit-idle",
                        "walk-right",
                        "run-right"
                    ]
                },
                {
                    "state": "chase",
                    "possibleNextStates": [
                        "idle-with-ball"
                    ]
                },
                {
                    "state": "idle-with-ball",
                    "possibleNextStates": [
                        "walk-right",
                        "walk-left",
                        "run-left",
                        "run-right"
                    ]
                }
            ]
        },
        "assetDirectory": "rat"
    },
    {
        "id": "rocky",
        "emoji": "💎",
        "defaultGreeting": "I always rock!",
        "colors": [
            "gray"
        ],
        "names": [
            "Rocky",
            "The Rock",
            "Quartzy",
            "Rocky I",
            "Rocky II",
            "Rocky III",
            "Pebbles Sr.",
            "Big Granite",
            "Boulder",
            "Rockefeller",
            "Pebble",
            "Rocksanne",
            "Rockstar",
            "Onix",
            "Rock and Roll",
            "Dolomite",
            "Granite",
            "Miss Marble",
            "Rock On",
            "Amberstone",
            "Rock With Me",
            "Rock On It",
            "Rock Out"
        ],
        "movement": {
            "baseSpeed": 0
        },
        "legacyBehavior": {
            "startingState": "sit-idle",
            "sequenceStates": [
                {
                    "state": "sit-idle",
                    "possibleNextStates": [
                        "walk-right",
                        "run-right"
                    ]
                },
                {
                    "state": "walk-right",
                    "possibleNextStates": [
                        "sit-idle",
                        "run-right"
                    ]
                },
                {
                    "state": "run-right",
                    "possibleNextStates": [
                        "sit-idle",
                        "walk-right"
                    ]
                }
            ]
        },
        "assetDirectory": "rocky"
    },
    {
        "id": "rubber-duck",
        "emoji": "🐥",
        "defaultGreeting": "Quack!",
        "colors": [
            "yellow"
        ],
        "names": [
            "Quacky",
            "Floaty",
            "Duck",
            "Molly",
            "Sunshine",
            "Buddy",
            "Chirpy",
            "Oscar",
            "Lucy",
            "Bailey",
            "Beaky",
            "Jemima",
            "Peaches",
            "Quackers",
            "Jelly Beans",
            "Donald",
            "Chady",
            "Waddles",
            "Bill",
            "Bubbles",
            "James Pond",
            "Moby Duck",
            "Quack Sparrow",
            "Peanut",
            "Psyduck",
            "Mr Quack",
            "Louie",
            "Golduck",
            "Daisy",
            "Pickles",
            "Ducky Duck",
            "Mrs Fluffs",
            "Squeek",
            "Ace",
            "Rubberduck",
            "Mrs Beak",
            "April",
            "Tutu",
            "Billy the duck",
            "Ducky",
            "Neco",
            "Dodo",
            "Colonel",
            "Franklin",
            "Emmett",
            "Bubba",
            "Dillard",
            "Duncan",
            "Pogo",
            "Uno",
            "Peanut",
            "Nero",
            "Mowgli",
            "Eggspresso",
            "Webster",
            "Quacker Jack",
            "Plucker",
            "Meeko"
        ],
        "movement": {
            "baseSpeed": 4
        },
        "legacyBehavior": {
            "startingState": "sit-idle",
            "sequenceStates": [
                {
                    "state": "sit-idle",
                    "possibleNextStates": [
                        "walk-right",
                        "run-right"
                    ]
                },
                {
                    "state": "walk-right",
                    "possibleNextStates": [
                        "walk-left",
                        "run-left"
                    ]
                },
                {
                    "state": "run-right",
                    "possibleNextStates": [
                        "walk-left",
                        "run-left"
                    ]
                },
                {
                    "state": "walk-left",
                    "possibleNextStates": [
                        "sit-idle"
                    ]
                },
                {
                    "state": "run-left",
                    "possibleNextStates": [
                        "sit-idle"
                    ]
                },
                {
                    "state": "chase",
                    "possibleNextStates": [
                        "idle-with-ball"
                    ]
                },
                {
                    "state": "idle-with-ball",
                    "possibleNextStates": [
                        "walk-right",
                        "walk-left",
                        "run-left",
                        "run-right"
                    ]
                }
            ]
        },
        "assetDirectory": "rubber-duck"
    },
    {
        "id": "skeleton",
        "emoji": "💀",
        "defaultGreeting": "Bone to be Wild!",
        "colors": [
            "white",
            "brown",
            "purple",
            "blue",
            "pink",
            "yellow",
            "green",
            "red",
            "orange",
            "warrior"
        ],
        "names": [
            "Sans",
            "Papyrus",
            "Red Skull",
            "Ghost Rider",
            "Skeletor",
            "Jack Skellington",
            "Grim",
            "Brook",
            "Bonejangles",
            "Smitty Werbenjagermanjensen",
            "The Lich",
            "Crypt Keeper",
            "Scorpion",
            "Eddie",
            "Mister Bones",
            "Imhotep",
            "Nito",
            "Spinal",
            "Geoff Peterson",
            "Horrorman",
            "Baron Samedi",
            "Skelly",
            "Yorick",
            "Lucy",
            "Hugo",
            "The Horned King",
            "Walter Donovan",
            "Sherlock Bones",
            "Napolean Bone-aparte",
            "Skellyman"
        ],
        "movement": {
            "baseSpeed": 3
        },
        "legacyBehavior": {
            "startingState": "stand-right",
            "sequenceStates": [
                {
                    "state": "sit-idle",
                    "possibleNextStates": [
                        "walk-right"
                    ]
                },
                {
                    "state": "stand-right",
                    "possibleNextStates": [
                        "walk-right",
                        "walk-right",
                        "walk-left",
                        "stand-right"
                    ]
                },
                {
                    "state": "stand-left",
                    "possibleNextStates": [
                        "walk-right",
                        "walk-left",
                        "walk-left",
                        "stand-left"
                    ]
                },
                {
                    "state": "walk-right",
                    "possibleNextStates": [
                        "walk-left",
                        "stand-right"
                    ]
                },
                {
                    "state": "walk-left",
                    "possibleNextStates": [
                        "walk-right",
                        "stand-left"
                    ]
                },
                {
                    "state": "chase",
                    "possibleNextStates": [
                        "idle-with-ball"
                    ]
                },
                {
                    "state": "swipe",
                    "possibleNextStates": [
                        "sit-idle"
                    ]
                },
                {
                    "state": "idle-with-ball",
                    "possibleNextStates": [
                        "walk-right",
                        "walk-left"
                    ]
                }
            ]
        },
        "assetDirectory": "skeleton"
    },
    {
        "id": "snail",
        "emoji": "🐌",
        "defaultGreeting": "Hello!",
        "colors": [
            "brown"
        ],
        "names": [
            "Flash",
            "Sonwy",
            "Shally",
            "Taggy"
        ],
        "movement": {
            "baseSpeed": 1
        },
        "legacyBehavior": {
            "startingState": "sit-idle",
            "sequenceStates": [
                {
                    "state": "sit-idle",
                    "possibleNextStates": [
                        "walk-right",
                        "run-right"
                    ]
                },
                {
                    "state": "walk-right",
                    "possibleNextStates": [
                        "walk-left",
                        "run-left"
                    ]
                },
                {
                    "state": "run-right",
                    "possibleNextStates": [
                        "walk-left",
                        "run-left"
                    ]
                },
                {
                    "state": "walk-left",
                    "possibleNextStates": [
                        "sit-idle",
                        "walk-right",
                        "run-right"
                    ]
                },
                {
                    "state": "run-left",
                    "possibleNextStates": [
                        "sit-idle",
                        "walk-right",
                        "run-right"
                    ]
                },
                {
                    "state": "chase",
                    "possibleNextStates": [
                        "idle-with-ball"
                    ]
                },
                {
                    "state": "idle-with-ball",
                    "possibleNextStates": [
                        "walk-right",
                        "walk-left",
                        "run-left",
                        "run-right"
                    ]
                }
            ]
        },
        "assetDirectory": "snail"
    },
    {
        "id": "snake",
        "emoji": "🐍",
        "defaultGreeting": "Sss... I'm a snake!",
        "colors": [
            "green"
        ],
        "names": [
            "Sneaky",
            "Mr Slippery",
            "Hissy Elliott",
            "Molly",
            "Coco",
            "Buddy",
            "Ruby",
            "Bailey",
            "Max",
            "Seb",
            "Kaa",
            "Mr Hiss",
            "Miss Hiss",
            "Snaku",
            "Kaa",
            "Madame Snake",
            "Sir Hiss",
            "Loki",
            "Steelix",
            "Gyarados",
            "Seviper",
            "Ekanes",
            "Arbok",
            "Snivy",
            "Servine",
            "Serperior",
            "Mojo",
            "Moss",
            "Nigel",
            "Tootsie",
            "Sammy",
            "Ziggy",
            "Asmodeus",
            "Attila",
            "Basil",
            "Diablo",
            "Eden",
            "Eve",
            "Heaven",
            "Hydra",
            "Indiana",
            "Jafaar",
            "Kaa",
            "Medusa",
            "Naga",
            "Severus",
            "Slytherin",
            "Snape",
            "Raven",
            "Slider",
            "Slinky",
            "Stripes"
        ],
        "movement": {
            "baseSpeed": 1
        },
        "legacyBehavior": {
            "startingState": "sit-idle",
            "sequenceStates": [
                {
                    "state": "sit-idle",
                    "possibleNextStates": [
                        "walk-right",
                        "run-right"
                    ]
                },
                {
                    "state": "walk-right",
                    "possibleNextStates": [
                        "walk-left",
                        "run-left"
                    ]
                },
                {
                    "state": "run-right",
                    "possibleNextStates": [
                        "walk-left",
                        "run-left"
                    ]
                },
                {
                    "state": "walk-left",
                    "possibleNextStates": [
                        "sit-idle",
                        "walk-right",
                        "run-right"
                    ]
                },
                {
                    "state": "run-left",
                    "possibleNextStates": [
                        "sit-idle",
                        "walk-right",
                        "run-right"
                    ]
                },
                {
                    "state": "chase",
                    "possibleNextStates": [
                        "idle-with-ball"
                    ]
                },
                {
                    "state": "idle-with-ball",
                    "possibleNextStates": [
                        "walk-right",
                        "walk-left",
                        "run-left",
                        "run-right"
                    ]
                }
            ]
        },
        "assetDirectory": "snake"
    },
    {
        "id": "squirrel",
        "emoji": "🐿️",
        "defaultGreeting": "Got any nuts?!",
        "colors": [
            "gray",
            "black",
            "brown",
            "purple",
            "white"
        ],
        "names": [
            "Twiggy",
            "Scrat",
            "Rocky",
            "Sandy",
            "Secret Squirrel",
            "Slappy",
            "Skippy",
            "Conker",
            "Bucky",
            "Guinevere",
            "Sally",
            "Chitter",
            "Squeaks",
            "Sinan",
            "Nutsy",
            "Lady Timbertail",
            "Nibbles",
            "Nutty",
            "Twitchy",
            "Nutkin",
            "Acornelia",
            "Sneezy",
            "Scamper",
            "Peanut",
            "Eleanor",
            "Acorn",
            "Bruce",
            "Walnut",
            "Hazel",
            "Noah",
            "Henry",
            "Ranger",
            "Link",
            "Tomato",
            "Charlie",
            "Pinecone"
        ],
        "movement": {
            "baseSpeed": 5,
            "speedMultiplier": 1.15,
            "climbSpeed": 7,
            "fallSpeed": 15,
            "adaptiveClimbHeight": true
        },
        "legacyBehavior": {
            "startingState": "sit-idle",
            "sequenceStates": [
                {
                    "state": "sit-idle",
                    "possibleNextStates": [
                        "walk-right",
                        "walk-left"
                    ]
                },
                {
                    "state": "stand-right",
                    "possibleNextStates": [
                        "walk-right",
                        "run-right",
                        "walk-left"
                    ]
                },
                {
                    "state": "stand-left",
                    "possibleNextStates": [
                        "walk-left",
                        "run-left",
                        "walk-right",
                        "climb-wall-left"
                    ]
                },
                {
                    "state": "walk-right",
                    "possibleNextStates": [
                        "stand-right",
                        "run-right",
                        "walk-left",
                        "walk-right"
                    ]
                },
                {
                    "state": "walk-left",
                    "possibleNextStates": [
                        "stand-left",
                        "run-left",
                        "climb-wall-left",
                        "walk-right",
                        "walk-left"
                    ]
                },
                {
                    "state": "run-right",
                    "possibleNextStates": [
                        "run-left",
                        "walk-right",
                        "walk-right",
                        "stand-right"
                    ]
                },
                {
                    "state": "run-left",
                    "possibleNextStates": [
                        "run-right",
                        "walk-left",
                        "walk-left",
                        "stand-left",
                        "climb-wall-left"
                    ]
                },
                {
                    "state": "climb-wall-left",
                    "possibleNextStates": [
                        "wall-dig-left"
                    ]
                },
                {
                    "state": "wall-dig-left",
                    "possibleNextStates": [
                        "wall-nap"
                    ]
                },
                {
                    "state": "wall-nap",
                    "possibleNextStates": [
                        "wall-hang-left"
                    ]
                },
                {
                    "state": "wall-hang-left",
                    "possibleNextStates": [
                        "jump-down-left"
                    ]
                },
                {
                    "state": "jump-down-left",
                    "possibleNextStates": [
                        "land"
                    ]
                },
                {
                    "state": "land",
                    "possibleNextStates": [
                        "sit-idle",
                        "run-right"
                    ]
                },
                {
                    "state": "chase",
                    "possibleNextStates": [
                        "idle-with-ball"
                    ]
                },
                {
                    "state": "swipe",
                    "possibleNextStates": [
                        "sit-idle"
                    ]
                },
                {
                    "state": "idle-with-ball",
                    "possibleNextStates": [
                        "run-right",
                        "run-left"
                    ]
                }
            ]
        },
        "assetDirectory": "squirrel"
    },
    {
        "id": "totoro",
        "emoji": "🐾",
        "defaultGreeting": "Try laughing.",
        "colors": [
            "gray"
        ],
        "names": [
            "Totoro",
            "トトロ",
            "Max",
            "Molly",
            "Coco",
            "Buddy",
            "Ruby",
            "Oscar",
            "Lucy",
            "Bailey",
            "Big fella"
        ],
        "movement": {
            "baseSpeed": 3
        },
        "legacyBehavior": {
            "startingState": "sit-idle",
            "sequenceStates": [
                {
                    "state": "sit-idle",
                    "possibleNextStates": [
                        "walk-right",
                        "lie"
                    ]
                },
                {
                    "state": "lie",
                    "possibleNextStates": [
                        "walk-right",
                        "walk-left"
                    ]
                },
                {
                    "state": "walk-right",
                    "possibleNextStates": [
                        "walk-left",
                        "sit-idle"
                    ]
                },
                {
                    "state": "walk-left",
                    "possibleNextStates": [
                        "sit-idle",
                        "climb-wall-left",
                        "sit-idle"
                    ]
                },
                {
                    "state": "climb-wall-left",
                    "possibleNextStates": [
                        "wall-hang-left"
                    ]
                },
                {
                    "state": "wall-hang-left",
                    "possibleNextStates": [
                        "jump-down-left"
                    ]
                },
                {
                    "state": "jump-down-left",
                    "possibleNextStates": [
                        "land"
                    ]
                },
                {
                    "state": "land",
                    "possibleNextStates": [
                        "sit-idle",
                        "walk-right",
                        "lie"
                    ]
                },
                {
                    "state": "chase",
                    "possibleNextStates": [
                        "idle-with-ball"
                    ]
                },
                {
                    "state": "idle-with-ball",
                    "possibleNextStates": [
                        "walk-right",
                        "walk-left"
                    ]
                }
            ]
        },
        "assetDirectory": "totoro"
    },
    {
        "id": "turtle",
        "emoji": "🐢",
        "defaultGreeting": "Slow and steady wins the race!",
        "colors": [
            "green",
            "orange"
        ],
        "names": [
            "Shelldon",
            "Shelly",
            "Shelley",
            "Sheldon",
            "Tortuga",
            "Tortellini",
            "Charlie",
            "Ross",
            "Squirt",
            "Crush",
            "Squirtle",
            "Koopa",
            "Bowser",
            "Bowsette",
            "Franklin",
            "Koopa Troopa",
            "Blastoise",
            "Cecil",
            "Wartortle",
            "Donatello",
            "Michaelangelo",
            "Leonardo",
            "Leo",
            "Donny",
            "Mikey",
            "Raphael",
            "Chelone",
            "Emily",
            "Joseph",
            "Anne",
            "Zagreus",
            "Kratos",
            "Atreus",
            "Loki",
            "Freya",
            "Brevity",
            "Arthur",
            "Doyle",
            "Sherlock",
            "Charli"
        ],
        "movement": {
            "baseSpeed": 1
        },
        "legacyBehavior": {
            "startingState": "sit-idle",
            "sequenceStates": [
                {
                    "state": "sit-idle",
                    "possibleNextStates": [
                        "walk-right",
                        "run-right",
                        "lie"
                    ]
                },
                {
                    "state": "lie",
                    "possibleNextStates": [
                        "walk-right",
                        "run-right"
                    ]
                },
                {
                    "state": "walk-right",
                    "possibleNextStates": [
                        "walk-left",
                        "run-left"
                    ]
                },
                {
                    "state": "run-right",
                    "possibleNextStates": [
                        "walk-left",
                        "run-left"
                    ]
                },
                {
                    "state": "walk-left",
                    "possibleNextStates": [
                        "sit-idle",
                        "lie",
                        "walk-right",
                        "run-right"
                    ]
                },
                {
                    "state": "run-left",
                    "possibleNextStates": [
                        "sit-idle",
                        "lie",
                        "walk-right",
                        "run-right"
                    ]
                },
                {
                    "state": "chase",
                    "possibleNextStates": [
                        "idle-with-ball"
                    ]
                },
                {
                    "state": "idle-with-ball",
                    "possibleNextStates": [
                        "walk-right",
                        "walk-left",
                        "run-left",
                        "run-right"
                    ]
                }
            ]
        },
        "assetDirectory": "turtle"
    },
    {
        "id": "zappy",
        "emoji": "⚡",
        "defaultGreeting": "Hello, this is Zappy!",
        "colors": [
            "yellow"
        ],
        "names": [
            "Zappy",
            "Zippy",
            "Zappy Jr.",
            "Zoppy",
            "Zuppy",
            "Zeppy",
            "Big Z",
            "Little z",
            "The Flash",
            "Thor",
            "Electric Bolt",
            "Azula",
            "Lightning Bolt",
            "Power",
            "Sonic",
            "Speedy",
            "Rush"
        ],
        "movement": {
            "baseSpeed": 5
        },
        "legacyBehavior": {
            "startingState": "sit-idle",
            "sequenceStates": [
                {
                    "state": "sit-idle",
                    "possibleNextStates": [
                        "walk-right",
                        "run-right"
                    ]
                },
                {
                    "state": "walk-right",
                    "possibleNextStates": [
                        "walk-left",
                        "run-left"
                    ]
                },
                {
                    "state": "run-right",
                    "possibleNextStates": [
                        "walk-left",
                        "run-left"
                    ]
                },
                {
                    "state": "walk-left",
                    "possibleNextStates": [
                        "sit-idle"
                    ]
                },
                {
                    "state": "run-left",
                    "possibleNextStates": [
                        "sit-idle"
                    ]
                },
                {
                    "state": "chase",
                    "possibleNextStates": [
                        "idle-with-ball"
                    ]
                },
                {
                    "state": "idle-with-ball",
                    "possibleNextStates": [
                        "walk-right",
                        "walk-left",
                        "run-left",
                        "run-right"
                    ]
                }
            ]
        },
        "assetDirectory": "zappy"
    }
] as const satisfies readonly SpeciesDefinition[];
