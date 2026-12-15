export const series2 = {
  id: 'series2',
  title: 'The Wobbly Wizard Files',
  tagline: 'Goofy spells at Twinkletoes Wizard Academy!',
  ageRange: '9–13',
  colours: {
    card: 'from-violet-200 to-indigo-200',
    border: 'border-violet-400',
    pill: 'bg-violet-600 text-white',
  },
  mascot: 'pippa',
  episodes: [
    {
      id: 's2_ep1',
      episodeNumber: 1,
      caseTitle: 'The Missing Moonlight Marshmallow Stone',
      suspect: 'Pippa Puddlewick the Fox',
      suspectId: 'pippa',
      bustedItem: 'stone',
      persona:
        'A cheeky, enthusiastic young fox wizard apprentice at Twinkletoes Academy. Makes silly spell puns and gets squeaky when caught bending the truth.',
      openingLine:
        'Whoa, a real detective! Relax, my wand has been totally well-behaved today!',
      intro: [
        {
          icon: '✨',
          title: 'The Glowy Stone',
          text: 'The Moonlight Marshmallow Stone keeps the academy cocoa warm all night.',
        },
        {
          icon: '🦊',
          title: 'Meet Pippa Puddlewick',
          text: 'The stone vanished at midnight, and Pippa was seen near the glittery trail!',
        },
        {
          icon: '🔎',
          title: 'Catch 2 Mix-Ups!',
          text: 'Ask Pippa sharp questions and spot TWO pairs of clues that clash!',
        },
      ],
      claims: [
        {
          id: 'CLAIM_1',
          shortLabel: 'Slept in tower all night',
          fact: 'I was snoring fast asleep in the Dorm Tower from 11 PM until sunrise.',
        },
        {
          id: 'CLAIM_2',
          shortLabel: 'Cannot cast levitation spells',
          fact: 'I do not even know the floaty levitation spell yet—I flunked that quiz!',
        },
        {
          id: 'CLAIM_3',
          shortLabel: 'Never entered Potion Pantry',
          fact: 'I have not set one fluffy paw inside the Potion Pantry all week.',
        },
        {
          id: 'CLAIM_4',
          shortLabel: 'Watched hallway clock strike 12',
          fact: 'Well, I did see the giant owl clock strike midnight outside the trophy hall!',
        },
        {
          id: 'CLAIM_5',
          shortLabel: 'Floated spellbook up stairs',
          fact: 'Okay, I only used my levitation charm to float my giant spellbook upstairs!',
        },
        {
          id: 'CLAIM_6',
          shortLabel: 'Got pantry marshmallow dust on robe',
          fact: 'Fine, the Potion Pantry shelves were super dusty with marshmallow glitter today.',
        },
      ],
      contradictions: [
        ['CLAIM_1', 'CLAIM_4'],
        ['CLAIM_2', 'CLAIM_5'],
        ['CLAIM_3', 'CLAIM_6'],
      ],
      hintBank: {
        CLAIM_1: 'Ask Pippa where she was at midnight!',
        CLAIM_2: 'Ask what spells she knows how to cast!',
        CLAIM_3: 'Ask if she visited the Potion Pantry!',
        CLAIM_4: 'Ask if she saw the giant owl clock!',
        CLAIM_5: 'Ask how she carried her heavy spellbook!',
        CLAIM_6: 'Ask why her wizard robe has white dust!',
      },
      keywords: {
        CLAIM_1: ['midnight', 'sleep', 'asleep', 'where', 'night', 'dorm', 'tower'],
        CLAIM_2: ['spell', 'magic', 'levitat', 'float', 'wand', 'quiz'],
        CLAIM_3: ['pantry', 'potion', 'room', 'go', 'visit'],
        CLAIM_4: ['clock', 'owl', 'hall', 'twelve', '12', 'time'],
        CLAIM_5: ['book', 'heavy', 'stairs', 'carry', 'charm'],
        CLAIM_6: ['robe', 'dust', 'glitter', 'marshmallow', 'sticky', 'white'],
      },
      outro:
        'Busted! I was sneaking around at midnight—but wait! Something fluffy and stripey zoomed past me with the stone AND the Broomstick Trophy!',
      nextTeaser: 'Next up: Track down the Flying Broomstick Race Trophy!',
    },
    {
      id: 's2_ep2',
      episodeNumber: 2,
      caseTitle: 'The Flying Broomstick Trophy Capers',
      suspect: 'Pippa Puddlewick the Fox',
      suspectId: 'pippa',
      bustedItem: 'trophy',
      persona:
        'Pippa Puddlewick is trying to hide her goofy flying practice and a weird hopping laundry pile in the courtyard. Playful, fast-talking, funny.',
      openingLine:
        'I swear the Golden Broomstick Trophy flew away by itself—probably!',
      intro: [
        {
          icon: '🏆',
          title: 'Empty Trophy Case!',
          text: 'The Flying Broomstick Race Trophy vanished right before the big match!',
        },
        {
          icon: '🧹',
          title: 'Twigs in the Sky',
          text: 'Someone zipped over the stadium roof—and Pippa is grinning suspiciously.',
        },
        {
          icon: '🎯',
          title: 'Catch 2 Contradictions',
          text: 'Question Pippa and pin down two impossible pairs on your Clue Board!',
        },
      ],
      claims: [
        {
          id: 'CLAIM_1',
          shortLabel: 'Broomstick locked in shed',
          fact: 'My broomstick has a bent twig, so it stayed locked in the shed all day.',
        },
        {
          id: 'CLAIM_2',
          shortLabel: 'Has no Trophy Vault key',
          fact: 'Only Headmaster Noodle has the brass key to unlock the Trophy Vault!',
        },
        {
          id: 'CLAIM_3',
          shortLabel: 'Studied quietly all afternoon',
          fact: 'I spent the entire afternoon quietly reading Toadstool Soup recipes alone.',
        },
        {
          id: 'CLAIM_4',
          shortLabel: 'Did loop-de-loops over stadium',
          fact: 'Alright, I zoomed over the stadium doing three tiny broomstick loop-de-loops!',
        },
        {
          id: 'CLAIM_5',
          shortLabel: 'Turned brass key in vault',
          fact: 'When I peeked in the Trophy Vault, I made sure to lock the brass key twice!',
        },
        {
          id: 'CLAIM_6',
          shortLabel: 'Yelled at hopping laundry outside',
          fact: 'Okay, I was loudly chasing a bunch of hopping laundry across the courtyard!',
        },
      ],
      contradictions: [
        ['CLAIM_1', 'CLAIM_4'],
        ['CLAIM_2', 'CLAIM_5'],
        ['CLAIM_3', 'CLAIM_6'],
      ],
      hintBank: {
        CLAIM_1: 'Ask Pippa about her flying broomstick!',
        CLAIM_2: 'Ask who holds the Trophy Vault key!',
        CLAIM_3: 'Ask what she did all afternoon!',
        CLAIM_4: 'Ask if she flew near the stadium!',
        CLAIM_5: 'Ask if she locked the Trophy Vault door!',
        CLAIM_6: 'Ask why she was shouting in the courtyard!',
      },
      keywords: {
        CLAIM_1: ['broom', 'shed', 'broken', 'twig', 'fly'],
        CLAIM_2: ['key', 'vault', 'noodle', 'headmaster', 'unlock'],
        CLAIM_3: ['afternoon', 'study', 'quiet', 'recipe', 'doing'],
        CLAIM_4: ['stadium', 'roof', 'loop', 'sky', 'zoom'],
        CLAIM_5: ['lock', 'brass', 'peek', 'inside', 'door'],
        CLAIM_6: ['courtyard', 'laundry', 'hop', 'yell', 'chase', 'outside'],
      },
      outro:
        'Okay, okay! I DID fly after the trophy—because a noisy pile of striped laundry grabbed it and hopped straight toward my dorm!',
      nextTeaser: 'Finale next: What is inside Pippa’s overflowing laundry basket?',
    },
    {
      id: 's2_ep3',
      episodeNumber: 3,
      caseTitle: 'The Secret of the Enchanted Socks',
      suspect: 'Pippa Puddlewick the Fox',
      suspectId: 'pippa',
      bustedItem: 'socks',
      persona:
        'Pippa is super sheepish because she accidentally brought her laundry pile to life with a silly spell. Giggly, dramatic, totally harmless.',
      openingLine:
        'Wait—before you ask, those hopping noises under my bed are definitely just wind!',
      intro: [
        {
          icon: '🧦',
          title: 'Hopping Laundry?!',
          text: 'Students spotted sparkly polka-dot socks bouncing down the wizard hallways!',
        },
        {
          icon: '🪄',
          title: 'A Wobbly Spell',
          text: 'Could Pippa’s spell practice explain the missing stone AND the trophy?',
        },
        {
          icon: '🌟',
          title: 'Solve the Final Twist!',
          text: 'Catch TWO mix-ups to reveal the funniest culprit in wizard history!',
        },
      ],
      claims: [
        {
          id: 'CLAIM_1',
          shortLabel: 'Never cast Wiggle-Waggle spell',
          fact: 'I would never cast the Wiggle-Waggle Life Spell—that is totally forbidden!',
        },
        {
          id: 'CLAIM_2',
          shortLabel: 'Laundry basket is empty',
          fact: 'My dorm laundry basket has been completely empty since Tuesday.',
        },
        {
          id: 'CLAIM_3',
          shortLabel: 'No clue where treasures went',
          fact: 'I have zero idea where the Marshmallow Stone or the Trophy ended up!',
        },
        {
          id: 'CLAIM_4',
          shortLabel: 'Tested spell on polka-dot socks',
          fact: 'Oops... I only tried the Wiggle-Waggle Life Spell on my polka-dot socks once!',
        },
        {
          id: 'CLAIM_5',
          shortLabel: 'Socks leaped from full basket',
          fact: 'Six pairs of striped socks jumped straight out of my overflowing basket today!',
        },
        {
          id: 'CLAIM_6',
          shortLabel: 'Saw socks building pillow fort',
          fact: 'Fine, the enchanted socks stacked the stone and trophy inside a giant pillow fort!',
        },
      ],
      contradictions: [
        ['CLAIM_1', 'CLAIM_4'],
        ['CLAIM_2', 'CLAIM_5'],
        ['CLAIM_3', 'CLAIM_6'],
      ],
      hintBank: {
        CLAIM_1: 'Ask if she cast a forbidden life spell!',
        CLAIM_2: 'Ask about her dorm laundry basket!',
        CLAIM_3: 'Ask if she knows where the missing items are!',
        CLAIM_4: 'Ask what happened to her polka-dot socks!',
        CLAIM_5: 'Ask where the striped socks came from!',
        CLAIM_6: 'Ask if the socks built a secret fort!',
      },
      keywords: {
        CLAIM_1: ['wiggle', 'life', 'spell', 'rule', 'forbidden', 'cast'],
        CLAIM_2: ['basket', 'empty', 'laundry', 'dorm', 'tuesday'],
        CLAIM_3: ['where', 'stone', 'trophy', 'treasure', 'clue', 'idea'],
        CLAIM_4: ['polka', 'dot', 'test', 'practice', 'sock'],
        CLAIM_5: ['jump', 'leap', 'stripe', 'pair', 'overflow', 'six'],
        CLAIM_6: ['fort', 'pillow', 'hide', 'hoard', 'stack', 'enchanted'],
      },
      outro:
        'AHAHA! Caught red-pawed! I wanted my socks to fold themselves, and instead they built a royal marshmallow-and-trophy pillow castle!',
      nextTeaser: 'Wizard Arc Complete! Ready for the Midnight Museum?',
    },
  ],
};
