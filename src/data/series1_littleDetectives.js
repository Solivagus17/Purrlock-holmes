export const series1 = {
  id: 'series1',
  title: 'Little Detectives',
  tagline: 'Silly bakery and park mysteries!',
  ageRange: '5–8',
  colours: {
    card: 'from-amber-200 to-orange-200',
    border: 'border-amber-400',
    pill: 'bg-amber-500 text-white',
  },
  mascot: 'barnaby',
  episodes: [
    {
      id: 's1_ep1',
      episodeNumber: 1,
      caseTitle: 'The Case of the Missing Golden Cupcake',
      suspect: 'Barnaby the Bear',
      suspectId: 'barnaby',
      bustedItem: 'cupcake',
      persona:
        'A lovable, clumsy brown bear who loves sweet treats and giggles when nervous. Speaks in bouncy, very short sentences.',
      openingLine: 'Hi Detective! I sure hope we find that sparkly cupcake!',
      intro: [
        {
          icon: '🧁',
          title: 'The Golden Cupcake!',
          text: 'Chef Daisy baked a shiny Golden Cupcake for the sunny town fair.',
        },
        {
          icon: '😮',
          title: 'Poof! Gone!',
          text: 'At 3:05 PM, the plate was empty—only tiny crumbs were left!',
        },
        {
          icon: '🐻',
          title: 'Talk to Barnaby',
          text: 'Ask Barnaby Bear questions and find two clues that do not match!',
        },
      ],
      claims: [
        {
          id: 'CLAIM_1',
          shortLabel: 'Was in the library at 3:00 PM',
          fact: 'I was reading comic books in the library all afternoon at 3:00 PM.',
        },
        {
          id: 'CLAIM_2',
          shortLabel: "Doesn't like chocolate",
          fact: "I couldn't have eaten it, I hate chocolate frosting!",
        },
        {
          id: 'CLAIM_3',
          shortLabel: 'Saw the baker at 3:05 PM',
          fact: 'I waved at the baker outside the kitchen window at 3:05 PM.',
        },
        {
          id: 'CLAIM_4',
          shortLabel: 'Has frosting on his paws',
          fact: 'Okay fine, this sticky chocolate frosting on my paws came from a spoon I licked earlier!',
        },
      ],
      contradictions: [
        ['CLAIM_1', 'CLAIM_3'],
        ['CLAIM_2', 'CLAIM_4'],
      ],
      hintBank: {
        CLAIM_1: 'Ask Barnaby where he was at 3:00 PM!',
        CLAIM_2: 'Ask if he likes chocolate frosting!',
        CLAIM_3: 'Ask if he saw the baker today!',
        CLAIM_4: 'Ask what is on his fuzzy paws!',
      },
      keywords: {
        CLAIM_1: ['where', '3', 'three', 'afternoon', 'library', 'book', 'comic'],
        CLAIM_2: ['chocolate', 'like', 'hate', 'eat', 'yummy', 'flavor', 'frosting'],
        CLAIM_3: ['baker', 'window', 'kitchen', 'see', 'saw', 'wave', '3:05'],
        CLAIM_4: ['paw', 'paws', 'fuzzy', 'hand', 'hands', 'messy', 'sticky', 'spoon', 'lick', 'dirty'],
      },
      outro:
        'Hehe, you caught me! I nibbled the cupcake—wait! The rainbow sprinkle jar is missing too, and I promise I did NOT take those!',
      nextTeaser: 'Next up: Barnaby helps track down the Vanishing Sprinkles!',
    },
    {
      id: 's1_ep2',
      episodeNumber: 2,
      caseTitle: 'The Case of the Vanishing Sprinkles',
      suspect: 'Barnaby the Bear',
      suspectId: 'barnaby',
      bustedItem: 'sprinkles',
      persona:
        'Barnaby the Bear is trying to be a helpful witness now, but he is forgetful and accidentally mixes up his story while dropping clues about Dottie the Duck.',
      openingLine: 'I am helping this time! Ask me about the rainbow sprinkles!',
      intro: [
        {
          icon: '🌈',
          title: 'Missing Sprinkles!',
          text: 'The giant jar of rainbow sprinkles vanished right after the cupcake!',
        },
        {
          icon: '🐻',
          title: 'Barnaby Wants to Help',
          text: 'Barnaby swept the bakery, so he saw what happened—maybe!',
        },
        {
          icon: '🔍',
          title: 'Spot the Mix-Up',
          text: 'Ask Barnaby what he saw and heard in the bakery kitchen!',
        },
      ],
      claims: [
        {
          id: 'CLAIM_1',
          shortLabel: 'Sprinkle jar stayed closed',
          fact: 'The rainbow sprinkle jar stayed shut tight on the top shelf all morning.',
        },
        {
          id: 'CLAIM_2',
          shortLabel: 'Nobody came in the kitchen',
          fact: 'Not a single visitor stepped inside the bakery kitchen today.',
        },
        {
          id: 'CLAIM_3',
          shortLabel: 'Heard the jar shaking',
          fact: 'Oh wait, I did hear the sprinkle jar rattling and shaking by the counter!',
        },
        {
          id: 'CLAIM_4',
          shortLabel: 'Saw yellow duck footprints',
          fact: 'Oops, I forgot about the sparkly yellow duck footprints heading out the door!',
        },
      ],
      contradictions: [
        ['CLAIM_1', 'CLAIM_3'],
        ['CLAIM_2', 'CLAIM_4'],
      ],
      hintBank: {
        CLAIM_1: 'Ask where the sprinkle jar was!',
        CLAIM_2: 'Ask if anyone visited the kitchen!',
        CLAIM_3: 'Ask if Barnaby heard any funny sounds!',
        CLAIM_4: 'Ask if he saw footprints on the floor!',
      },
      keywords: {
        CLAIM_1: ['jar', 'shelf', 'closed', 'shut', 'where', 'sprinkle'],
        CLAIM_2: ['who', 'anyone', 'visitor', 'kitchen', 'inside', 'came'],
        CLAIM_3: ['hear', 'heard', 'sound', 'noise', 'shake', 'rattle'],
        CLAIM_4: ['floor', 'footprint', 'print', 'duck', 'yellow', 'door', 'track'],
      },
      outro:
        'Whoa, my fuzzy brain remembered! Those tiny yellow footprints belong to Dottie the Duck—and she just ran toward the park!',
      nextTeaser: 'Next up: Follow Dottie the Duck to find the Giggle Balloon!',
    },
    {
      id: 's1_ep3',
      episodeNumber: 3,
      caseTitle: 'Who Stole the Giggle Balloon?',
      suspect: 'Dottie the Duck',
      suspectId: 'dottie',
      bustedItem: 'balloon',
      persona:
        'A bubbly, giggly yellow duck who loves surprise parties and quacks softly when caught fibbing. Speaks in very short, cheerful sentences.',
      openingLine: 'Quack! Hi Detective! I was just having a super quiet duck day!',
      intro: [
        {
          icon: '🎈',
          title: 'The Giggle Balloon!',
          text: 'The town fair Giggle Balloon makes silly laughs when it bounces.',
        },
        {
          icon: '🦆',
          title: 'Sparkly Duck Tracks',
          text: 'Rainbow sprinkle footprints led straight to Dottie the Duck!',
        },
        {
          icon: '⭐',
          title: 'Big Finale!',
          text: 'Ask Dottie what she did today and catch her silly mix-up!',
        },
      ],
      claims: [
        {
          id: 'CLAIM_1',
          shortLabel: 'Swam in the duck pond',
          fact: 'I was splashing in the duck pond for the whole sunny afternoon!',
        },
        {
          id: 'CLAIM_2',
          shortLabel: 'Never touches balloons',
          fact: 'I never touch balloons because squeaky rubber tickles my beak!',
        },
        {
          id: 'CLAIM_3',
          shortLabel: 'Feathers are bone-dry',
          fact: 'Look at my fluffy yellow feathers—they are completely dry and warm!',
        },
        {
          id: 'CLAIM_4',
          shortLabel: 'Has balloon string on wing',
          fact: 'Hehe, this shiny balloon ribbon tied around my wing is just a bracelet!',
        },
      ],
      contradictions: [
        ['CLAIM_1', 'CLAIM_3'],
        ['CLAIM_2', 'CLAIM_4'],
      ],
      hintBank: {
        CLAIM_1: 'Ask Dottie where she was playing!',
        CLAIM_2: 'Ask if she likes balloons!',
        CLAIM_3: 'Ask if her feathers are wet or dry!',
        CLAIM_4: 'Ask what is tied on her wing!',
      },
      keywords: {
        CLAIM_1: ['where', 'pond', 'swim', 'water', 'play', 'afternoon'],
        CLAIM_2: ['balloon', 'giggle', 'like', 'touch', 'squeak'],
        CLAIM_3: ['wet', 'dry', 'feather', 'splash', 'warm'],
        CLAIM_4: ['wing', 'string', 'ribbon', 'tied', 'holding', 'bracelet'],
      },
      outro:
        'Quack-hehe! You found me out! I borrowed the sprinkles and the Giggle Balloon to throw a giant surprise party for you and Barnaby!',
      nextTeaser: 'Series Complete! You are a Super Little Detective!',
    },
  ],
};
