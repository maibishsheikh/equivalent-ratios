// src/utils/narration.js
// Narration segments — strictly 1:1 with on-screen text

export function wonderNarration() {
  return [
    { text: "The Big Mystery!", style: 'celebration' },
    { text: "If a recipe uses 2 cups of peanuts for every 3 cups of raisins, how would you scale that ratio to make a huge batch of 100 cups with the exact same taste?", style: 'question' },
    { text: "Let's investigate how multiplying both parts by the same number creates equal ratios!", style: 'encouragement' },
  ];
}

export function storyNarration(panelIndex) {
  const panels = [
    [
      { text: "Zara is making delicious trail mix for the school fair. Her special recipe uses a ratio of 2 cups of peanuts for every 3 cups of raisins. The school manager asked: 'Can we make a huge batch for all 100 students?'", style: 'statement' },
    ],
    [
      { text: "Zara discovered the magic rule: If she multiplies both parts of her ratio by the same number, the trail mix tastes identical! 2 : 3 multiplied by 3 gives 6 cups of peanuts and 9 cups of raisins. This is called an equivalent ratio!", style: 'statement' },
    ],
    [
      { text: "Zara drew a scaling table on her kitchen chalkboard. Whether she multiplies by 2, 3, 4, or 5, multiplying both parts by the same scale factor keeps the ratio in perfect balance. 'Whatever you do to one part, do to the other!' Zara said.", style: 'instruction' },
    ],
    [
      { text: "With giant jars of freshly packed trail mix, Zara's school fair booth was a huge hit! Everyone loved the delicious snack. Now Zara wants you to explore interactive simulations and practice scaling ratios together!", style: 'celebration' },
    ],
  ];
  return panels[panelIndex] || panels[0];
}

export function simStationIntro(stationIndex) {
  const intros = [
    [{ text: "Station A: Pack ingredient batches into snack bags to match the target recipe. Watch the live count and ratio scale up as you build!", style: 'instruction' }],
    [{ text: "Station B: Adjust the scale multiplier lever to scale both ingredients simultaneously. Watch the columns rise in perfect proportion!", style: 'instruction' }],
    [{ text: "Station C: Drag the slider across the double number line to find matching proportional pairs and solve missing values!", style: 'instruction' }],
    [{ text: "Station D: One of the recipe jars has an incorrect ratio! Spot the imposter and fix the recipe card.", style: 'question' }],
  ];
  return intros[stationIndex] || intros[0];
}

export function simFeedback(correct) {
  if (correct) return [{ text: "Amazing! You scaled the ratio in perfect proportion!", style: 'celebration' }];
  return [{ text: "Look closely! Remember to multiply both parts by the same scale factor.", style: 'encouragement' }];
}

export function playQuestionNarration(questionText) {
  return [{ text: questionText, style: 'question' }];
}

export function playCorrectNarration(streak = 0) {
  const messages = [
    "Amazing! You scaled it perfectly!",
    "Brilliant! That ratio is exactly equivalent!",
    "Superb! You know your proportions!",
    "Excellent! Well done!",
    "Perfect! You are a Ratio Master!",
  ];
  const msg = messages[Math.floor(Math.random() * messages.length)];
  if (streak >= 5) {
    return [
      { text: msg, style: 'celebration' },
      { text: "Fantastic streak! Keep going!", style: 'celebration' },
    ];
  }
  return [{ text: msg, style: 'celebration' }];
}

export function playWrongNarration() {
  return [{ text: "Let's check the scaling rule again!", style: 'encouragement' }];
}

export function playHint1Narration() {
  return [{ text: "Hint: Find what number both terms are multiplied or divided by.", style: 'thinking' }];
}

export function playHint2Narration() {
  return [{ text: "Hint: Whatever you do to the first term, do the exact same to the second term.", style: 'thinking' }];
}

export function districtCompleteNarration() {
  return [{ text: "Excellent work! You completed this district!", style: 'celebration' }];
}

export function districtUnlockNarration() {
  return [{ text: "You unlocked a new district! Well done!", style: 'celebration' }];
}

export function reflectNarration() {
  return [{ text: "Tell me one ratio and two equivalent ratios you can now build!", style: 'question' }];
}

export function reflectCompleteNarration() {
  return [
    { text: "Congratulations! You have mastered equivalent ratios and proportional reasoning!", style: 'celebration' },
    { text: "You are now a Grand Ratio Master! Great work today!", style: 'celebration' },
  ];
}
