// ALWAYS Tracker data
// The site UI is generated from VARIANT_CONFIG.
// New numbered variants (for example /50) can be added later without redesigning the database.

const VARIANT_CONFIG = [
  {
    key: "blackQuartz",
    name: "Black Quartz",
    shortName: "1/1",
    totalPerCard: 1,
    kind: "black"
  },
  {
    key: "goldQuartz",
    name: "Gold Quartz",
    shortName: "/10",
    totalPerCard: 10,
    kind: "gold"
  }
];

const CARDS = [
  {
    "number": 10,
    "name": "Diagon Alley",
    "category": "Greetings",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 11,
    "name": "Gringotts Wizarding Bank",
    "category": "Greetings",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": [1]
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 12,
    "name": "Borgin & Burkes",
    "category": "Greetings",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 13,
    "name": "The Leaky Cauldron",
    "category": "Greetings",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": [1]
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 14,
    "name": "Ollivanders",
    "category": "Greetings",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 15,
    "name": "Weasleys' Wizard Wheezes",
    "category": "Greetings",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": [2]
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 16,
    "name": "Platform 9 3/4",
    "category": "Greetings",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": [1]
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 17,
    "name": "Hogwarts Express",
    "category": "Greetings",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 18,
    "name": "Hogsmeade Station",
    "category": "Greetings",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": [7]
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 19,
    "name": "Hogsmeade",
    "category": "Greetings",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": [1]
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 20,
    "name": "The Three Broomsticks",
    "category": "Greetings",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": [4]
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 21,
    "name": "Honeydukes",
    "category": "Greetings",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 22,
    "name": "Privet Drive",
    "category": "Greetings",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 23,
    "name": "Ministry of Magic",
    "category": "Greetings",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 24,
    "name": "Owl Post",
    "category": "Greetings",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 25,
    "name": "Hogwarts School of Witchcraft and Wizardry",
    "category": "Greetings",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 26,
    "name": "Quidditch Pitch",
    "category": "Greetings",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 27,
    "name": "Hogwarts Express",
    "category": "Greetings",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": [2, 10]
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 28,
    "name": "The Great Hall",
    "category": "Magical Places",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 29,
    "name": "The Greenhouses",
    "category": "Magical Places",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": [7]
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 30,
    "name": "The Grand Staircase",
    "category": "Magical Places",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 31,
    "name": "Slytherin Common Room",
    "category": "Magical Places",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": [1]
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 32,
    "name": "Headmaster's Office",
    "category": "Magical Places",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 33,
    "name": "Gryffindor Common Room",
    "category": "Magical Places",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": [1]
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 34,
    "name": "Moaning Myrtle's Bathroom",
    "category": "Magical Places",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 35,
    "name": "The Girls' Bathroom",
    "category": "Magical Places",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": [3]
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 36,
    "name": "The Chamber of Secrets",
    "category": "Magical Places",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 37,
    "name": "The Whomping Willow",
    "category": "Magical Places",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 38,
    "name": "The Forbidden Forest",
    "category": "Magical Places",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": [5, 6]
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 39,
    "name": "Hagrid's Hut",
    "category": "Magical Places",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": [1]
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 40,
    "name": "The Astronomy Tower",
    "category": "Magical Places",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 41,
    "name": "The Shrieking Shack",
    "category": "Magical Places",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 42,
    "name": "Hogwarts Library",
    "category": "Magical Places",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": [1]
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 43,
    "name": "The Burrow",
    "category": "Magical Places",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 44,
    "name": "Flying Car over London",
    "category": "Magical Places",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 45,
    "name": "Flourish & Blotts",
    "category": "Magical Places",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 46,
    "name": "The Chosen One",
    "category": "Fan Favourites",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": [9]
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 47,
    "name": "He's a Keeper",
    "category": "Fan Favourites",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": [9]
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 48,
    "name": "Brave",
    "category": "Fan Favourites",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": [2,9]
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 49,
    "name": "Exceptionally Ordinary",
    "category": "Fan Favourites",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": [7]
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 50,
    "name": "A Free Elf",
    "category": "Fan Favourites",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 51,
    "name": "Loyal and True",
    "category": "Fan Favourites",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 52,
    "name": "Kind",
    "category": "Fan Favourites",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": [10]
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 53,
    "name": "Mysterious",
    "category": "Fan Favourites",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": [5]
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 54,
    "name": "Proud",
    "category": "Fan Favourites",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 55,
    "name": "Controlling",
    "category": "Fan Favourites",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 56,
    "name": "Fanatical",
    "category": "Fan Favourites",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": [1,6]
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 57,
    "name": "Ruthless",
    "category": "Fan Favourites",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 58,
    "name": "Fearless",
    "category": "Fan Favourites",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 59,
    "name": "Protective",
    "category": "Fan Favourites",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 60,
    "name": "Playful",
    "category": "Fan Favourites",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": [7,10]
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 61,
    "name": "Mischievous",
    "category": "Fan Favourites",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": [3,7]
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 62,
    "name": "Moody",
    "category": "Fan Favourites",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": [6,10]
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 63,
    "name": "Resilient",
    "category": "Fan Favourites",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 64,
    "name": "Loyal",
    "category": "Fan Favourites",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": [1]
      },
      "goldQuartz": {
        "total": 10,
        "reported": [2,9]
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 65,
    "name": "Rebellious",
    "category": "Fan Favourites",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": [5]
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 66,
    "name": "Strong",
    "category": "Fan Favourites",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 67,
    "name": "Courageous, Determined, Brave",
    "category": "Fan Favourites",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": [9]
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 68,
    "name": "Leader",
    "category": "Fan Favourites",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": [10]
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 69,
    "name": "Popular",
    "category": "Fan Favourites",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 70,
    "name": "Gifted",
    "category": "Fan Favourites",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 71,
    "name": "Feisty",
    "category": "Fan Favourites",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": [1]
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 72,
    "name": "Focused",
    "category": "Fan Favourites",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 73,
    "name": "Amortentia",
    "category": "Love and Dark Arts",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 74,
    "name": "Forbidden Forest",
    "category": "Love and Dark Arts",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": [2]
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 75,
    "name": "You're a Catch",
    "category": "Love and Dark Arts",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": [7]
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 76,
    "name": "Dark Mark",
    "category": "Love and Dark Arts",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 77,
    "name": "Chocolate Frog",
    "category": "Love and Dark Arts",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 78,
    "name": "Thestral",
    "category": "Love and Dark Arts",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": [5,9]
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 79,
    "name": "Monster Book of Monsters",
    "category": "Love and Dark Arts",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 80,
    "name": "Centaur",
    "category": "Love and Dark Arts",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 81,
    "name": "Delivered with Love",
    "category": "Love and Dark Arts",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": [1]
      },
      "goldQuartz": {
        "total": 10,
        "reported": [10]
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 127,
    "name": "Advanced Potion-making",
    "category": "Magical Library",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": [10]
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 128,
    "name": "Achievements in Charming",
    "category": "Magical Library",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 129,
    "name": "Death Omens",
    "category": "Magical Library",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 130,
    "name": "Extreme Incantations",
    "category": "Magical Library",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 131,
    "name": "Have a Fiesta in a Bottle!",
    "category": "Magical Library",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 132,
    "name": "Jinxes for the Jinxed",
    "category": "Magical Library",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 133,
    "name": "A Beginner's Guide to Transfiguration",
    "category": "Magical Library",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 134,
    "name": "The Standard Book of Spells",
    "category": "Magical Library",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 135,
    "name": "A History of Magic",
    "category": "Magical Library",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 136,
    "name": "Legal Guidelines for the Manufacture of Magical Apparatus",
    "category": "Magical Library",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 137,
    "name": "Fantastic Beasts and Where to Find Them",
    "category": "Magical Library",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 138,
    "name": "Gadding with Ghouls Break with a Banshee",
    "category": "Magical Library",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 139,
    "name": "Easy Spells to Fool Muggles",
    "category": "Magical Library",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": [1]
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 140,
    "name": "Gilderoy Lockhart's Magical Me",
    "category": "Magical Library",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 141,
    "name": "Moste Potente Potions",
    "category": "Magical Library",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": [8]
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 142,
    "name": "Tom Riddle's diary",
    "category": "Magical Library",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": [1]
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 143,
    "name": "Monster Book of Monsters",
    "category": "Magical Library",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": [2]
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 144,
    "name": "The Decline of Pagan Magic",
    "category": "Magical Library",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 163,
    "name": "Harry's Marauder's Map",
    "category": "Magical Art",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 164,
    "name": "Hermione's books",
    "category": "Magical Art",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 165,
    "name": "Ron's plants",
    "category": "Magical Art",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 166,
    "name": "Slytherins antics",
    "category": "Magical Art",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": [1]
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 167,
    "name": "Harry and Buckbeak",
    "category": "Magical Art",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 168,
    "name": "Severus protecting students",
    "category": "Magical Art",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": [9]
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 169,
    "name": "Harry and Hedwig",
    "category": "Magical Art",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 170,
    "name": "Ron and Scabbers",
    "category": "Magical Art",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": []
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 171,
    "name": "Hermione and Crookshanks",
    "category": "Magical Art",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": [7]
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  },
  {
    "number": 172,
    "name": "Draco's paper bird",
    "category": "Magical Art",
    "variants": {
      "blackQuartz": {
        "total": 1,
        "reported": []
      },
      "goldQuartz": {
        "total": 10,
        "reported": [5]
      }
    },
    "images": {
      "blackQuartz": {
        "front": null,
        "back": null
      }
    }
  }
];
