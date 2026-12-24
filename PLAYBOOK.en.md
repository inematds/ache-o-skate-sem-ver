# Playbook: from zero to a working simulator

From an empty folder to a blindfolded robot finding the board on screen. Each phase ends with a check.

## What you'll have at the end

```
ache-o-skate-sem-ver/
├── kit/
│   ├── index.html      page and styling
│   ├── sentir.js       the math and the program that searches
│   ├── simulador.js    drawing and controls
│   └── textos.js       PT, EN and ES texts
└── tests/
    └── sentir.test.js
```

```mermaid
flowchart LR
  P[Foot sent below the floor] --> B[Hits the floor or the board]
  B --> J[Knee and hip stop early]
  J --> H[Foot height]
  H --> D{Floor, board or tip?}
  D --> N[Next place to step]
  N --> P
```

## Phase 1: the leg

Side view; x to the right, z up, floor at z = 0. Example measurements, in meters:

| Measurement | Value |
|---|---|
| Thigh and shin | 0.36 each |
| Hip height | 0.68 |
| Hip behind the foot | 0.12 |
| Ankle above the sole | 0.06 |

**Ask the AI:** "Create `kit/sentir.js` with these measurements. Write `angulos(dx, dz)`, which takes the position of the ankle relative to the hip and returns the hip and knee angles using the law of cosines, and `posicao(angles)`, which goes the other way."

**Check:** position → angles → position gives back the same point.

## Phase 2: the touch

A 0.79 m board, with the deck 0.11 m off the floor and 0.14 m tips that rise another 0.055 m.

**Ask the AI:** "Write `altura(skate, x)` and `tocar(skate, x, acaso)`. On a touch, the foot is sent to z = −0.02 and stops at the height of whatever is underneath. Return the difference in degrees between the commanded angle and the measured one, with up to 0.3 degrees of random error, and the height calculated only from the measured angles. Below 5 cm is floor, up to 12.5 cm is deck, above that is tip."

**Check:** on the floor the knee is off by about 7 degrees; on the deck, about 36.

## Phase 3: the program that searches

**Ask the AI:** "Write `proximo(toques)`, which receives only the list of touches made so far, never the board. With no board found, step at 0, 0.6, −0.6, 1.2 and −1.2. With the board found, move right until you hit floor, then keep halving the interval until 3 cm is left. The answer is the midpoint."

**Check:** `node --test tests/sentir.test.js`. The tests you can't skip:
1. with sensor error, floor and board are never confused in 2,000 touches;
2. `proximo` has only one parameter;
3. across 1,000 regular boards and 1,000 long ones, the error stays within 2 cm and the program uses at most 12 touches.

## Phase 4: the drawing

**Ask the AI:** "Draw on a 2D canvas, with no library, a robot seen from the side with a blindfold over its eyes. The front leg uses `angulos`. The room is dark and the board only shows up when the light is on. Each touch leaves a mark: gray for floor, teal for deck, yellow for tip. A dashed outline shows how far the foot was sent."

**Check:** open `kit/index.html?semente=14&demo=busca`. The program finds the tip in 7 touches and the light comes on.

## Phase 5: the controls and the languages

- Tapping the room steps on that spot; the slider and the "Step here" button do the same from the keyboard.
- "The tip is here" marks the spot, turns on the light and shows the error in centimeters.
- All text lives in `kit/textos.js`, with the same keys in all three languages.

**Check:** open it at 360 px wide, with no sideways scrolling, in all three languages.

## Phase 6: publishing

1. Create the repository and copy `.github/workflows/pages.yml`.
2. In Settings → Pages, choose "GitHub Actions".
3. `git push`. The address will be `https://<your-account>.github.io/<repository>/kit/?lang=en`.

## What this project doesn't teach

It doesn't teach you how to train a robot. The research that inspired the kit trained one policy per trick in simulation (Isaac Lab, PPO) and transferred it to a Unitree G1: [arXiv:2612.11084](https://arxiv.org/abs/2612.11084).
