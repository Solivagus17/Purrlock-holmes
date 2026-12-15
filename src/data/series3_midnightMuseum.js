export const series3 = {
  id: 'series3',
  title: 'Midnight Museum Mysteries',
  tagline: 'Clever after-hours puzzles at the Museum of Maybe!',
  ageRange: '14+',
  colours: {
    card: 'from-teal-200 to-cyan-200',
    border: 'border-teal-500',
    pill: 'bg-teal-600 text-white',
  },
  mascot: 'ziggy',
  episodes: [
    {
      id: 's3_ep1',
      episodeNumber: 1,
      caseTitle: 'The Disappearing Clockwork Comet',
      suspect: 'Ziggy Zoomwhistle the Raccoon',
      suspectId: 'ziggy',
      bustedItem: 'comet',
      persona:
        'A smooth-talking, witty raccoon night guard at the Marvelous Museum of Maybe. Acts cool and professional until clever questions rattle his alibi.',
      openingLine:
        'Evening, Detective. Everything at the Museum of Maybe runs like clockwork—mostly.',
      intro: [
        {
          icon: '☄️',
          title: 'The Clockwork Comet',
          text: 'The museum’s spinning brass Clockwork Comet vanished overnight!',
        },
        {
          icon: '🦝',
          title: 'Meet Guard Ziggy',
          text: 'Night guard Ziggy Zoomwhistle insists the halls were completely silent.',
        },
        {
          icon: '🧩',
          title: 'Catch 3 Contradictions',
          text: 'Cross-examine Ziggy carefully and catch THREE pairs of clashing claims.',
        },
      ],
      claims: [
        {
          id: 'CLAIM_1',
          shortLabel: 'Never left front security desk',
          fact: 'I sat at the lobby security desk from 9 PM to 2 AM without standing up once.',
        },
        {
          id: 'CLAIM_2',
          shortLabel: 'Flashlight batteries were dead',
          fact: 'My flashlight batteries died at sunset, so I stayed out of dark hallways.',
        },
        {
          id: 'CLAIM_3',
          shortLabel: 'Never touched comet glass dome',
          fact: 'My paws never went anywhere near the Clockwork Comet display glass.',
        },
        {
          id: 'CLAIM_4',
          shortLabel: 'All museum alarms stayed silent',
          fact: 'Not a single chime, beep, or buzzer went off in the museum all night.',
        },
        {
          id: 'CLAIM_5',
          shortLabel: 'Patrolled Space Wing at 11 PM',
          fact: 'When I walked through the Space Wing at 11 PM, the comet looked fine.',
        },
        {
          id: 'CLAIM_6',
          shortLabel: 'Shined flashlight on ceiling gears',
          fact: 'I aimed my bright flashlight beam up at the brass ceiling gears for cobwebs.',
        },
        {
          id: 'CLAIM_7',
          shortLabel: 'Polished prints off comet glass',
          fact: 'Okay, I wiped a few raccoon smudges off the Clockwork Comet glass dome.',
        },
        {
          id: 'CLAIM_8',
          shortLabel: 'Heard Space Wing chime twice',
          fact: 'I figured the Space Wing door chime ringing twice was just a draft.',
        },
      ],
      contradictions: [
        ['CLAIM_1', 'CLAIM_5'],
        ['CLAIM_2', 'CLAIM_6'],
        ['CLAIM_3', 'CLAIM_7'],
        ['CLAIM_4', 'CLAIM_8'],
      ],
      hintBank: {
        CLAIM_1: 'Ask where Ziggy stayed during his shift!',
        CLAIM_2: 'Ask if his flashlight was working!',
        CLAIM_3: 'Ask if he went near the glass display!',
        CLAIM_4: 'Ask if any alarms or chimes sounded!',
        CLAIM_5: 'Ask if he checked the Space Wing!',
        CLAIM_6: 'Ask how he spotted cobwebs on the ceiling!',
        CLAIM_7: 'Ask about smudges on the glass dome!',
        CLAIM_8: 'Ask about the Space Wing door chime!',
      },
      keywords: {
        CLAIM_1: ['desk', 'lobby', 'sit', 'where', 'shift', 'leave', 'stay'],
        CLAIM_2: ['flashlight', 'battery', 'dark', 'light', 'dead'],
        CLAIM_3: ['touch', 'glass', 'case', 'display', 'near'],
        CLAIM_4: ['alarm', 'silent', 'quiet', 'beep', 'buzzer'],
        CLAIM_5: ['space', 'wing', 'patrol', '11', 'walk', 'check'],
        CLAIM_6: ['ceiling', 'gear', 'cobweb', 'beam', 'shine'],
        CLAIM_7: ['polish', 'smudge', 'fingerprint', 'wipe', 'dome'],
        CLAIM_8: ['chime', 'ring', 'door', 'draft', 'hear', 'twice'],
      },
      outro:
        'Alright, sharp eyes! I wandered into the Space Wing—yet before I could explain, someone giggled from the Portrait Gallery!',
      nextTeaser: 'Next up: Investigate the giggling Whispering Painting!',
    },
    {
      id: 's3_ep2',
      episodeNumber: 2,
      caseTitle: 'The Case of the Whispering Painting',
      suspect: 'Ziggy Zoomwhistle the Raccoon',
      suspectId: 'ziggy',
      bustedItem: 'painting',
      persona:
        'Ziggy tries even harder to sound cool and unbothered while covering up a midnight art swap and a trail of cheddar cracker crumbs.',
      openingLine:
        'A missing portrait? Weird. Paintings usually stay framed—unlike my snack schedule.',
      intro: [
        {
          icon: '🖼️',
          title: 'The Empty Easel',
          text: 'The famous Whispering Painting was replaced by a goofy raccoon doodle!',
        },
        {
          icon: '🧀',
          title: 'Cheddar Trail',
          text: 'Orange cracker crumbs and a tall ladder sit beneath the crooked frame.',
        },
        {
          icon: '🕵️',
          title: 'Spot 3 Slip-Ups',
          text: 'Press Ziggy on the doors, sounds, ladder, and snacks to catch THREE clashes.',
        },
      ],
      claims: [
        {
          id: 'CLAIM_1',
          shortLabel: 'Locked gallery doors at 10 PM',
          fact: 'I bolted the Portrait Gallery doors shut at 10 PM sharp and kept the key.',
        },
        {
          id: 'CLAIM_2',
          shortLabel: 'Wore earmuffs all shift',
          fact: 'I wore thick noise-blocking earmuffs all night, so I heard nothing at all.',
        },
        {
          id: 'CLAIM_3',
          shortLabel: 'Never climbs tall ladders',
          fact: 'Heights make my tail dizzy—I never climb the tall gallery step-ladder.',
        },
        {
          id: 'CLAIM_4',
          shortLabel: 'Snack cart stayed in basement',
          fact: 'My cheese-cracker snack cart stayed parked down in the basement breakroom.',
        },
        {
          id: 'CLAIM_5',
          shortLabel: 'Propped gallery door open at 11:30',
          fact: 'Wait, I propped the Portrait Gallery door open at 11:30 PM for fresh air.',
        },
        {
          id: 'CLAIM_6',
          shortLabel: 'Heard painting tell a joke',
          fact: 'Honestly, the Whispering Painting whispered a terrible knock-knock joke at me!',
        },
        {
          id: 'CLAIM_7',
          shortLabel: 'Climbed ladder to fix hook',
          fact: 'I only climbed to the top rung of the step-ladder because the frame tilted!',
        },
        {
          id: 'CLAIM_8',
          shortLabel: 'Crumbs fell off his snack cart',
          fact: 'Fine, those cheddar crumbs under the easel tumbled off my rolling snack cart.',
        },
      ],
      contradictions: [
        ['CLAIM_1', 'CLAIM_5'],
        ['CLAIM_2', 'CLAIM_6'],
        ['CLAIM_3', 'CLAIM_7'],
        ['CLAIM_4', 'CLAIM_8'],
      ],
      hintBank: {
        CLAIM_1: 'Ask if the Portrait Gallery doors were locked!',
        CLAIM_2: 'Ask if Ziggy was wearing earmuffs!',
        CLAIM_3: 'Ask how he feels about tall ladders!',
        CLAIM_4: 'Ask where his snack cart was parked!',
        CLAIM_5: 'Ask if the gallery door opened at 11:30!',
        CLAIM_6: 'Ask if the painting said anything funny!',
        CLAIM_7: 'Ask who straightened the top frame hook!',
        CLAIM_8: 'Ask where the cheddar crumbs came from!',
      },
      keywords: {
        CLAIM_1: ['lock', 'door', 'bolt', '10', 'gallery', 'key'],
        CLAIM_2: ['earmuff', 'hear', 'listen', 'noise', 'sound'],
        CLAIM_3: ['ladder', 'height', 'climb', 'dizzy', 'tall'],
        CLAIM_4: ['snack', 'cart', 'basement', 'breakroom', 'park'],
        CLAIM_5: ['open', 'prop', '11:30', 'air', 'fresh'],
        CLAIM_6: ['joke', 'whisper', 'knock', 'talk', 'painting'],
        CLAIM_7: ['hook', 'frame', 'crooked', 'top', 'rung', 'tilt'],
        CLAIM_8: ['crumb', 'cheddar', 'cheese', 'cracker', 'easel', 'orange'],
      },
      outro:
        'Okay, you are officially too clever! Yes, I moved the frame—but I swear it is part of something awesome upstairs!',
      nextTeaser: 'Grand Finale next: Uncover the Museum of Maybe’s biggest secret!',
    },
    {
      id: 's3_ep3',
      episodeNumber: 3,
      caseTitle: 'The Grand Museum Maybe Finale',
      suspect: 'Ziggy Zoomwhistle the Raccoon',
      suspectId: 'ziggy',
      bustedItem: 'birthday',
      persona:
        'Ziggy is bursting with excitement trying to keep a giant 100th-birthday surprise secret. Witty, warm, playful banter.',
      openingLine:
        'Final round, Detective! Go ahead—try to prove I am hiding a master plan.',
      intro: [
        {
          icon: '🏛️',
          title: 'Opening Day Dawn',
          text: 'The Marvelous Museum of Maybe turns 100 years old at sunrise!',
        },
        {
          icon: '🎨',
          title: 'Paint & Pretzels',
          text: 'Blue paint spots and pretzel crumbs lead toward a hidden staircase.',
        },
        {
          icon: '🏆',
          title: 'The Final Showdown',
          text: 'Uncover THREE contradictions to crack Ziggy’s grand mystery!',
        },
      ],
      claims: [
        {
          id: 'CLAIM_1',
          shortLabel: 'Cannot draw or paint at all',
          fact: 'I have zero art skills—I could not even sketch a basic stick figure!',
        },
        {
          id: 'CLAIM_2',
          shortLabel: 'Was completely alone all night',
          fact: 'Not another soul besides me was inside the museum after closing.',
        },
        {
          id: 'CLAIM_3',
          shortLabel: 'Does not know Secret Attic',
          fact: 'I have no clue where the hidden stairs to the Secret Attic Vault are.',
        },
        {
          id: 'CLAIM_4',
          shortLabel: 'Planned no opening-day stunt',
          fact: 'I never plan silly stunts—I am strictly a serious, by-the-book guard!',
        },
        {
          id: 'CLAIM_5',
          shortLabel: 'Painted raccoon crown doodle',
          fact: 'Okay, I used blue paint to sketch a goofy raccoon crown portrait on canvas!',
        },
        {
          id: 'CLAIM_6',
          shortLabel: 'Shared pretzels with Pip the Parrot',
          fact: 'Fine, Pip the Museum Parrot split pretzels with me while rehearsing jokes!',
        },
        {
          id: 'CLAIM_7',
          shortLabel: 'Stored exhibits in Secret Attic',
          fact: 'I stashed the Comet and Painting up in the Secret Attic Vault for safekeeping!',
        },
        {
          id: 'CLAIM_8',
          shortLabel: 'Built a 100th-Birthday treasure hunt',
          fact: 'Alright, I was building a giant surprise treasure hunt for the Museum’s 100th Birthday!',
        },
      ],
      contradictions: [
        ['CLAIM_1', 'CLAIM_5'],
        ['CLAIM_2', 'CLAIM_6'],
        ['CLAIM_3', 'CLAIM_7'],
        ['CLAIM_4', 'CLAIM_8'],
      ],
      hintBank: {
        CLAIM_1: 'Ask if Ziggy knows how to draw or paint!',
        CLAIM_2: 'Ask if anyone else was in the museum!',
        CLAIM_3: 'Ask about the Secret Attic Vault!',
        CLAIM_4: 'Ask if he planned an opening-day surprise!',
        CLAIM_5: 'Ask about the blue paint on his cuffs!',
        CLAIM_6: 'Ask who ate pretzels with him!',
        CLAIM_7: 'Ask where the missing exhibits are hiding!',
        CLAIM_8: 'Ask about the Museum’s 100th Birthday!',
      },
      keywords: {
        CLAIM_1: ['draw', 'art', 'sketch', 'talent', 'stick'],
        CLAIM_2: ['alone', 'anyone', 'else', 'nobody', 'closing'],
        CLAIM_3: ['attic', 'secret', 'stair', 'vault', 'upstairs'],
        CLAIM_4: ['plan', 'stunt', 'book', 'serious', 'opening'],
        CLAIM_5: ['paint', 'blue', 'crown', 'doodle', 'canvas', 'cuff'],
        CLAIM_6: ['parrot', 'pip', 'pretzel', 'friend', 'rehearse'],
        CLAIM_7: ['stash', 'hid', 'hide', 'comet', 'safe', 'exhibit'],
        CLAIM_8: ['birthday', '100', 'hundred', 'treasure', 'hunt', 'surprise'],
      },
      outro:
        'Standing ovation, Chief Detective! You cracked the 100th-Birthday Treasure Hunt—every exhibit is safe, and you get the first slice of museum cake!',
      nextTeaser: 'All 3 Series Complete! You are a Legendary Detective Junior!',
    },
  ],
};
