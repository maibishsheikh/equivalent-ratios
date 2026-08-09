// src/data/questionBank.js
// 100 Questions for Equivalent Ratios (10 Districts × 10 Questions)

const Q = [];

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// District 0: Batch Bakery (Ratio Basics & Visual Batches) — Q1 to Q10
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Q.push({
  id: "D0_001", district: 0, difficulty: 1, type: "visual_groups",
  questionText: "Look at the batches: 3 batches, each with 2 peanuts 🥜 : 3 raisins 🍇. How many peanuts are there in total?",
  visual: "groups", k: 3, a: 2, b: 3, emojiA: '🥜', emojiB: '🍇',
  options: ["6", "5", "8", "9"],
  correctAnswer: "6",
  hint1: "Count the peanuts 🥜 in each batch: 2 + 2 + 2.",
  hint2: "Multiply 3 batches × 2 peanuts per batch.",
  explanation: "3 batches × 2 peanuts = 6 peanuts in total. (Ratio is 6 : 9)",
});

Q.push({
  id: "D0_002", district: 0, difficulty: 1, type: "visual_groups",
  questionText: "Look at the batches: 4 batches, each with 1 strawberry 🍓 : 2 blueberries 🫐. How many blueberries in total?",
  visual: "groups", k: 4, a: 1, b: 2, emojiA: '🍓', emojiB: '🫐',
  options: ["8", "6", "4", "10"],
  correctAnswer: "8",
  hint1: "Each of the 4 batches has 2 blueberries.",
  hint2: "Multiply 4 × 2.",
  explanation: "4 batches × 2 blueberries = 8 blueberries. (Ratio is 4 : 8)",
});

Q.push({
  id: "D0_003", district: 0, difficulty: 1, type: "visual_groups",
  questionText: "A recipe uses 3 red counters 🔴 for every 4 blue counters 🔵. For 2 batches, what is the equivalent ratio?",
  visual: "diagram", a: 3, b: 4, c: 6, d: 8, k: 2,
  options: ["6 : 8", "5 : 6", "6 : 7", "9 : 12"],
  correctAnswer: "6 : 8",
  hint1: "Multiply both parts of 3 : 4 by 2.",
  hint2: "3 × 2 = 6, and 4 × 2 = 8.",
  explanation: "3 : 4 × 2 = 6 : 8.",
});

Q.push({
  id: "D0_004", district: 0, difficulty: 1, type: "visual_groups",
  questionText: "Which ratio is equivalent to 1 : 3?",
  visual: "sentence",
  options: ["3 : 9", "2 : 5", "3 : 7", "4 : 10"],
  correctAnswer: "3 : 9",
  hint1: "Multiply both terms of 1 : 3 by the same number (e.g. 3).",
  hint2: "1 × 3 = 3 and 3 × 3 = 9.",
  explanation: "1 : 3 multiplied by 3 gives 3 : 9.",
});

Q.push({
  id: "D0_005", district: 0, difficulty: 1, type: "visual_groups",
  questionText: "There are 2 apples 🍎 for every 5 oranges 🍊. If you have 3 batches, how many oranges do you have?",
  visual: "groups", k: 3, a: 2, b: 5, emojiA: '🍎', emojiB: '🍊',
  options: ["15", "10", "12", "18"],
  correctAnswer: "15",
  hint1: "Each batch has 5 oranges.",
  hint2: "3 batches × 5 oranges = 15 oranges.",
  explanation: "3 × 5 = 15 oranges. (Total ratio is 6 : 15)",
});

Q.push({
  id: "D0_006", district: 0, difficulty: 1, type: "visual_groups",
  questionText: "If the ratio of chocolate chips 🍫 to pretzels 🥨 is 3 : 2, what is the ratio for 4 batches?",
  visual: "diagram", a: 3, b: 2, c: 12, d: 8, k: 4,
  options: ["12 : 8", "7 : 6", "12 : 6", "9 : 6"],
  correctAnswer: "12 : 8",
  hint1: "Multiply both parts by 4.",
  hint2: "3 × 4 = 12, and 2 × 4 = 8.",
  explanation: "3 : 2 scaled by 4 = 12 : 8.",
});

Q.push({
  id: "D0_007", district: 0, difficulty: 1, type: "visual_groups",
  questionText: "Which of the following represents 2 batches of 4 : 5?",
  visual: "sentence",
  options: ["8 : 10", "6 : 7", "8 : 7", "6 : 10"],
  correctAnswer: "8 : 10",
  hint1: "Double both terms: 4 × 2 and 5 × 2.",
  hint2: "4 × 2 = 8, 5 × 2 = 10.",
  explanation: "2 batches of 4 : 5 = 8 : 10.",
});

Q.push({
  id: "D0_008", district: 0, difficulty: 1, type: "visual_groups",
  questionText: "Look at the batches: 5 batches of 2 🟡 : 1 🟣. How many yellow counters 🟡 in total?",
  visual: "groups", k: 5, a: 2, b: 1, emojiA: '🟡', emojiB: '🟣',
  options: ["10", "8", "7", "12"],
  correctAnswer: "10",
  hint1: "Multiply the 5 batches by 2 yellow counters per batch.",
  hint2: "5 × 2 = 10.",
  explanation: "5 × 2 = 10 yellow counters. (Ratio is 10 : 5)",
});

Q.push({
  id: "D0_009", district: 0, difficulty: 1, type: "visual_groups",
  questionText: "Are 2 : 4 and 4 : 8 equivalent ratios?",
  visual: "sentence",
  options: ["Yes, both terms are multiplied by 2", "No, they are different", "Only the first term is doubled", "None of the above"],
  correctAnswer: "Yes, both terms are multiplied by 2",
  hint1: "Check if 2 × 2 = 4 and 4 × 2 = 8.",
  hint2: "Both terms are multiplied by 2, so they are equivalent.",
  explanation: "Yes! 2 : 4 × 2 = 4 : 8.",
});

Q.push({
  id: "D0_010", district: 0, difficulty: 1, type: "visual_groups",
  questionText: "Zara has 3 cups of flour for every 1 cup of milk. For 3 batches, how much flour and milk does she need?",
  visual: "sentence",
  options: ["9 cups flour, 3 cups milk", "6 cups flour, 3 cups milk", "9 cups flour, 1 cup milk", "6 cups flour, 2 cups milk"],
  correctAnswer: "9 cups flour, 3 cups milk",
  hint1: "Multiply 3 : 1 by 3.",
  hint2: "3 × 3 = 9 flour, 1 × 3 = 3 milk.",
  explanation: "3 : 1 scaled by 3 gives 9 : 3.",
});

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// District 1: Scale-Up Safari (Multiplying by scale factor k) — Q11 to Q20
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Q.push({
  id: "D1_001", district: 1, difficulty: 1, type: "scale_up",
  questionText: "Scale up the ratio 2 : 5 by a scale factor of 4.",
  visual: "diagram", a: 2, b: 5, c: 8, d: 20, k: 4,
  options: ["8 : 20", "6 : 9", "8 : 15", "10 : 20"],
  correctAnswer: "8 : 20",
  hint1: "Multiply both terms by 4: 2 × 4 and 5 × 4.",
  hint2: "2 × 4 = 8, 5 × 4 = 20.",
  explanation: "2 : 5 × 4 = 8 : 20.",
});

Q.push({
  id: "D1_002", district: 1, difficulty: 1, type: "scale_up",
  questionText: "Scale up the ratio 3 : 7 by multiplying both parts by 3.",
  visual: "diagram", a: 3, b: 7, c: 9, d: 21, k: 3,
  options: ["9 : 21", "6 : 14", "9 : 14", "12 : 28"],
  correctAnswer: "9 : 21",
  hint1: "3 × 3 = 9 and 7 × 3 = 21.",
  hint2: "Both terms must be multiplied by 3.",
  explanation: "3 : 7 × 3 = 9 : 21.",
});

Q.push({
  id: "D1_003", district: 1, difficulty: 1, type: "scale_up",
  questionText: "What scale factor was used to transform 4 : 5 into 16 : 20?",
  visual: "diagram", a: 4, b: 5, c: 16, d: 20, missingSlot: 'k',
  options: ["4", "3", "5", "2"],
  correctAnswer: "4",
  hint1: "Look at 4 → 16. What was 4 multiplied by?",
  hint2: "16 ÷ 4 = 4.",
  explanation: "4 × 4 = 16 and 5 × 4 = 20, so the scale factor is 4.",
});

Q.push({
  id: "D1_004", district: 1, difficulty: 1, type: "scale_up",
  questionText: "Scale up the ratio 5 : 6 by a factor of 5.",
  visual: "sentence",
  options: ["25 : 30", "20 : 24", "25 : 24", "30 : 36"],
  correctAnswer: "25 : 30",
  hint1: "5 × 5 = 25 and 6 × 5 = 30.",
  hint2: "Both terms are multiplied by 5.",
  explanation: "5 : 6 × 5 = 25 : 30.",
});

Q.push({
  id: "D1_005", district: 1, difficulty: 1, type: "scale_up",
  questionText: "Which ratio is equivalent to 7 : 8?",
  visual: "sentence",
  options: ["21 : 24", "14 : 15", "21 : 20", "28 : 30"],
  correctAnswer: "21 : 24",
  hint1: "Check: 7 × 3 = 21, and 8 × 3 = 24.",
  hint2: "21 : 24 scales 7 : 8 by 3.",
  explanation: "7 : 8 × 3 = 21 : 24.",
});

Q.push({
  id: "D1_006", district: 1, difficulty: 1, type: "scale_up",
  questionText: "If 2 : 9 is scaled up by a factor of 6, what is the new ratio?",
  visual: "diagram", a: 2, b: 9, c: 12, d: 54, k: 6,
  options: ["12 : 54", "12 : 45", "10 : 54", "8 : 36"],
  correctAnswer: "12 : 54",
  hint1: "2 × 6 = 12, and 9 × 6 = 54.",
  hint2: "Multiply both 2 and 9 by 6.",
  explanation: "2 : 9 × 6 = 12 : 54.",
});

Q.push({
  id: "D1_007", district: 1, difficulty: 1, type: "scale_up",
  questionText: "What scale factor turns 3 : 8 into 15 : 40?",
  visual: "diagram", a: 3, b: 8, c: 15, d: 40, missingSlot: 'k',
  options: ["5", "4", "6", "3"],
  correctAnswer: "5",
  hint1: "15 ÷ 3 = 5 and 40 ÷ 8 = 5.",
  hint2: "Both parts were multiplied by 5.",
  explanation: "The scale factor is 5.",
});

Q.push({
  id: "D1_008", district: 1, difficulty: 1, type: "scale_up",
  questionText: "Scale up 6 : 7 by multiplying both parts by 4.",
  visual: "sentence",
  options: ["24 : 28", "24 : 21", "18 : 28", "30 : 35"],
  correctAnswer: "24 : 28",
  hint1: "6 × 4 = 24, and 7 × 4 = 28.",
  hint2: "Both numbers multiplied by 4.",
  explanation: "6 : 7 × 4 = 24 : 28.",
});

Q.push({
  id: "D1_009", district: 1, difficulty: 1, type: "scale_up",
  questionText: "If a ratio 1 : 6 is scaled by factor k = 8, what is the result?",
  visual: "sentence",
  options: ["8 : 48", "8 : 40", "6 : 48", "8 : 36"],
  correctAnswer: "8 : 48",
  hint1: "1 × 8 = 8, 6 × 8 = 48.",
  hint2: "Result is 8 : 48.",
  explanation: "1 : 6 × 8 = 8 : 48.",
});

Q.push({
  id: "D1_010", district: 1, difficulty: 1, type: "scale_up",
  questionText: "Which scale factor was used: 5 : 9 → 35 : 63?",
  visual: "sentence",
  options: ["7", "6", "8", "9"],
  correctAnswer: "7",
  hint1: "35 ÷ 5 = 7.",
  hint2: "63 ÷ 9 = 7.",
  explanation: "Scale factor is 7 (5 × 7 = 35, 9 × 7 = 63).",
});

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// District 2: Simplifying Springs (Simplest form & GCF division) — Q21 to Q30
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Q.push({
  id: "D2_001", district: 2, difficulty: 1, type: "simplify",
  questionText: "Simplify the ratio 6 : 8 to its simplest form.",
  visual: "sentence",
  options: ["3 : 4", "2 : 3", "3 : 5", "1 : 2"],
  correctAnswer: "3 : 4",
  hint1: "Divide both 6 and 8 by their greatest common factor, 2.",
  hint2: "6 ÷ 2 = 3, and 8 ÷ 2 = 4.",
  explanation: "6 : 8 ÷ 2 = 3 : 4.",
});

Q.push({
  id: "D2_002", district: 2, difficulty: 1, type: "simplify",
  questionText: "Simplify the ratio 10 : 15 to simplest form.",
  visual: "sentence",
  options: ["2 : 3", "1 : 3", "2 : 5", "5 : 7"],
  correctAnswer: "2 : 3",
  hint1: "Divide both terms by 5.",
  hint2: "10 ÷ 5 = 2 and 15 ÷ 5 = 3.",
  explanation: "10 : 15 ÷ 5 = 2 : 3.",
});

Q.push({
  id: "D2_003", district: 2, difficulty: 1, type: "simplify",
  questionText: "What is 12 : 18 in simplest form?",
  visual: "sentence",
  options: ["2 : 3", "3 : 4", "4 : 6", "1 : 2"],
  correctAnswer: "2 : 3",
  hint1: "Divide both 12 and 18 by 6.",
  hint2: "12 ÷ 6 = 2, 18 ÷ 6 = 3.",
  explanation: "12 : 18 ÷ 6 = 2 : 3.",
});

Q.push({
  id: "D2_004", district: 2, difficulty: 1, type: "simplify",
  questionText: "Simplify the ratio 14 : 21.",
  visual: "sentence",
  options: ["2 : 3", "7 : 10", "2 : 7", "1 : 3"],
  correctAnswer: "2 : 3",
  hint1: "Both 14 and 21 are in the 7 times table.",
  hint2: "14 ÷ 7 = 2 and 21 ÷ 7 = 3.",
  explanation: "14 : 21 ÷ 7 = 2 : 3.",
});

Q.push({
  id: "D2_005", district: 2, difficulty: 1, type: "simplify",
  questionText: "What is 20 : 25 in simplest form?",
  visual: "sentence",
  options: ["4 : 5", "2 : 5", "4 : 6", "5 : 6"],
  correctAnswer: "4 : 5",
  hint1: "Divide both terms by 5.",
  hint2: "20 ÷ 5 = 4, 25 ÷ 5 = 5.",
  explanation: "20 : 25 ÷ 5 = 4 : 5.",
});

Q.push({
  id: "D2_006", district: 2, difficulty: 1, type: "simplify",
  questionText: "Simplify the ratio 16 : 24.",
  visual: "sentence",
  options: ["2 : 3", "4 : 5", "1 : 2", "3 : 4"],
  correctAnswer: "2 : 3",
  hint1: "The highest common factor of 16 and 24 is 8.",
  hint2: "16 ÷ 8 = 2, 24 ÷ 8 = 3.",
  explanation: "16 : 24 ÷ 8 = 2 : 3.",
});

Q.push({
  id: "D2_007", district: 2, difficulty: 1, type: "simplify",
  questionText: "What is 9 : 27 in simplest form?",
  visual: "sentence",
  options: ["1 : 3", "3 : 9", "1 : 9", "2 : 6"],
  correctAnswer: "1 : 3",
  hint1: "Divide both 9 and 27 by 9.",
  hint2: "9 ÷ 9 = 1, 27 ÷ 9 = 3.",
  explanation: "9 : 27 ÷ 9 = 1 : 3.",
});

Q.push({
  id: "D2_008", district: 2, difficulty: 1, type: "simplify",
  questionText: "Simplify the ratio 35 : 42.",
  visual: "sentence",
  options: ["5 : 6", "7 : 6", "5 : 7", "6 : 7"],
  correctAnswer: "5 : 6",
  hint1: "Divide both numbers by 7.",
  hint2: "35 ÷ 7 = 5, 42 ÷ 7 = 6.",
  explanation: "35 : 42 ÷ 7 = 5 : 6.",
});

Q.push({
  id: "D2_009", district: 2, difficulty: 1, type: "simplify",
  questionText: "Which ratio is ALREADY in simplest form?",
  visual: "sentence",
  options: ["3 : 5", "4 : 8", "6 : 9", "10 : 15"],
  correctAnswer: "3 : 5",
  hint1: "Check which pair shares no common factor other than 1.",
  hint2: "3 and 5 are both prime numbers.",
  explanation: "3 : 5 cannot be simplified further.",
});

Q.push({
  id: "D2_010", district: 2, difficulty: 1, type: "simplify",
  questionText: "Simplify the ratio 40 : 50.",
  visual: "sentence",
  options: ["4 : 5", "2 : 5", "8 : 10", "1 : 2"],
  correctAnswer: "4 : 5",
  hint1: "Divide both by 10.",
  hint2: "40 ÷ 10 = 4, 50 ÷ 10 = 5.",
  explanation: "40 : 50 ÷ 10 = 4 : 5.",
});

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// District 3: Missing Value Valley (a : b = c : ?) — Q31 to Q40
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Q.push({
  id: "D3_001", district: 3, difficulty: 2, type: "missing_value",
  questionText: "Find the missing value: 2 : 3  =  8 : ___",
  visual: "diagram", a: 2, b: 3, c: 8, d: 12, missingSlot: 'd', k: 4,
  options: ["12", "10", "15", "9"],
  correctAnswer: "12",
  hint1: "2 was multiplied by 4 to get 8.",
  hint2: "Multiply 3 by 4 as well: 3 × 4 = 12.",
  explanation: "2 : 3 × 4 = 8 : 12.",
});

Q.push({
  id: "D3_002", district: 3, difficulty: 2, type: "missing_value",
  questionText: "Find the missing value: 3 : 5  =  ___ : 20",
  visual: "diagram", a: 3, b: 5, c: 12, d: 20, missingSlot: 'c', k: 4,
  options: ["12", "15", "9", "16"],
  correctAnswer: "12",
  hint1: "5 was multiplied by 4 to get 20.",
  hint2: "Multiply 3 by 4: 3 × 4 = 12.",
  explanation: "3 : 5 × 4 = 12 : 20.",
});

Q.push({
  id: "D3_003", district: 3, difficulty: 2, type: "missing_value",
  questionText: "Find the missing value: 4 : 7  =  12 : ___",
  visual: "diagram", a: 4, b: 7, c: 12, d: 21, missingSlot: 'd', k: 3,
  options: ["21", "28", "14", "18"],
  correctAnswer: "21",
  hint1: "4 × 3 = 12.",
  hint2: "7 × 3 = 21.",
  explanation: "4 : 7 × 3 = 12 : 21.",
});

Q.push({
  id: "D3_004", district: 3, difficulty: 2, type: "missing_value",
  questionText: "Find the missing value: 5 : 8  =  ___ : 24",
  visual: "diagram", a: 5, b: 8, c: 15, d: 24, missingSlot: 'c', k: 3,
  options: ["15", "20", "10", "25"],
  correctAnswer: "15",
  hint1: "8 was multiplied by 3 to get 24.",
  hint2: "5 × 3 = 15.",
  explanation: "5 : 8 × 3 = 15 : 24.",
});

Q.push({
  id: "D3_005", district: 3, difficulty: 2, type: "missing_value",
  questionText: "Find the missing value: ___ : 6  =  15 : 18",
  visual: "diagram", a: 5, b: 6, c: 15, d: 18, missingSlot: 'a', k: 3,
  options: ["5", "4", "6", "3"],
  correctAnswer: "5",
  hint1: "18 ÷ 3 = 6, so divide 15 by 3.",
  hint2: "15 ÷ 3 = 5.",
  explanation: "5 : 6 × 3 = 15 : 18.",
});

Q.push({
  id: "D3_006", district: 3, difficulty: 2, type: "missing_value",
  questionText: "Find the missing value: 7 : 9  =  21 : ___",
  visual: "diagram", a: 7, b: 9, c: 21, d: 27, missingSlot: 'd', k: 3,
  options: ["27", "18", "36", "30"],
  correctAnswer: "27",
  hint1: "7 was multiplied by 3 to get 21.",
  hint2: "9 × 3 = 27.",
  explanation: "7 : 9 × 3 = 21 : 27.",
});

Q.push({
  id: "D3_007", district: 3, difficulty: 2, type: "missing_value",
  questionText: "Find the missing value: 6 : ___  =  30 : 35",
  visual: "diagram", a: 6, b: 7, c: 30, d: 35, missingSlot: 'b', k: 5,
  options: ["7", "8", "6", "5"],
  correctAnswer: "7",
  hint1: "30 ÷ 5 = 6, so divide 35 by 5.",
  hint2: "35 ÷ 5 = 7.",
  explanation: "6 : 7 × 5 = 30 : 35.",
});

Q.push({
  id: "D3_008", district: 3, difficulty: 2, type: "missing_value",
  questionText: "Find the missing value: 8 : 11  =  ___ : 44",
  visual: "diagram", a: 8, b: 11, c: 32, d: 44, missingSlot: 'c', k: 4,
  options: ["32", "24", "40", "16"],
  correctAnswer: "32",
  hint1: "11 × 4 = 44.",
  hint2: "8 × 4 = 32.",
  explanation: "8 : 11 × 4 = 32 : 44.",
});

Q.push({
  id: "D3_009", district: 3, difficulty: 2, type: "missing_value",
  questionText: "Find the missing value: 9 : 4  =  45 : ___",
  visual: "diagram", a: 9, b: 4, c: 45, d: 20, missingSlot: 'd', k: 5,
  options: ["20", "25", "16", "30"],
  correctAnswer: "20",
  hint1: "9 was multiplied by 5 to reach 45.",
  hint2: "4 × 5 = 20.",
  explanation: "9 : 4 × 5 = 45 : 20.",
});

Q.push({
  id: "D3_010", district: 3, difficulty: 2, type: "missing_value",
  questionText: "Find the missing value: 10 : 13  =  50 : ___",
  visual: "diagram", a: 10, b: 13, c: 50, d: 65, missingSlot: 'd', k: 5,
  options: ["65", "60", "55", "70"],
  correctAnswer: "65",
  hint1: "10 × 5 = 50.",
  hint2: "13 × 5 = 65.",
  explanation: "10 : 13 × 5 = 50 : 65.",
});

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// District 4: Recipe Ridge (Word problems & kitchen proportions) — Q41 to Q50
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Q.push({
  id: "D4_001", district: 4, difficulty: 2, type: "word_problem",
  questionText: "Zara mixes 2 cups of lemon juice 🍋 with 5 cups of water 💧. If she uses 8 cups of lemon juice, how much water does she need?",
  visual: "diagram", a: 2, b: 5, c: 8, d: 20, missingSlot: 'd', k: 4,
  options: ["20 cups", "15 cups", "16 cups", "25 cups"],
  correctAnswer: "20 cups",
  hint1: "8 ÷ 2 = 4 (scale factor is 4).",
  hint2: "Multiply 5 cups of water by 4.",
  explanation: "2 : 5 × 4 = 8 : 20. Zara needs 20 cups of water.",
});

Q.push({
  id: "D4_002", district: 4, difficulty: 2, type: "word_problem",
  questionText: "In a cookie recipe, the ratio of sugar 🍬 to butter 🧈 is 3 : 4. If the baker uses 12 spoons of sugar, how much butter is needed?",
  visual: "diagram", a: 3, b: 4, c: 12, d: 16, missingSlot: 'd', k: 4,
  options: ["16 spoons", "15 spoons", "12 spoons", "18 spoons"],
  correctAnswer: "16 spoons",
  hint1: "12 ÷ 3 = 4.",
  hint2: "Multiply 4 spoons of butter by 4 = 16.",
  explanation: "3 : 4 × 4 = 12 : 16.",
});

Q.push({
  id: "D4_003", district: 4, difficulty: 2, type: "word_problem",
  questionText: "A salad dressing uses olive oil 🫒 and vinegar 🍾 in ratio 3 : 1. If 9 tablespoons of oil are used, how much vinegar is needed?",
  visual: "sentence",
  options: ["3 tablespoons", "4 tablespoons", "6 tablespoons", "2 tablespoons"],
  correctAnswer: "3 tablespoons",
  hint1: "3 × 3 = 9 tablespoons of oil.",
  hint2: "1 × 3 = 3 tablespoons of vinegar.",
  explanation: "3 : 1 × 3 = 9 : 3.",
});

Q.push({
  id: "D4_004", district: 4, difficulty: 2, type: "word_problem",
  questionText: "To make orange paint 🎨, Leo mixes red paint 🔴 and yellow paint 🟡 in a ratio of 2 : 3. If he uses 15 cans of yellow, how many cans of red does he need?",
  visual: "diagram", a: 2, b: 3, c: 10, d: 15, missingSlot: 'c', k: 5,
  options: ["10 cans", "8 cans", "12 cans", "6 cans"],
  correctAnswer: "10 cans",
  hint1: "15 ÷ 3 = 5.",
  hint2: "Multiply 2 cans of red by 5 = 10.",
  explanation: "2 : 3 × 5 = 10 : 15.",
});

Q.push({
  id: "D4_005", district: 4, difficulty: 2, type: "word_problem",
  questionText: "A smoothie recipe calls for 4 strawberries 🍓 for every 1 banana 🍌. For a party with 6 bananas, how many strawberries are needed?",
  visual: "sentence",
  options: ["24 strawberries", "20 strawberries", "18 strawberries", "12 strawberries"],
  correctAnswer: "24 strawberries",
  hint1: "Ratio is 4 : 1.",
  hint2: "Multiply 4 by 6 = 24.",
  explanation: "4 : 1 × 6 = 24 : 6.",
});

Q.push({
  id: "D4_006", district: 4, difficulty: 2, type: "word_problem",
  questionText: "In a fruit punch, the ratio of apple juice 🧃 to sparkling water 💧 is 5 : 2. If 10 cups of sparkling water are used, how much apple juice is needed?",
  visual: "diagram", a: 5, b: 2, c: 25, d: 10, missingSlot: 'c', k: 5,
  options: ["25 cups", "20 cups", "30 cups", "15 cups"],
  correctAnswer: "25 cups",
  hint1: "10 ÷ 2 = 5.",
  hint2: "5 × 5 = 25 cups.",
  explanation: "5 : 2 × 5 = 25 : 10.",
});

Q.push({
  id: "D4_007", district: 4, difficulty: 2, type: "word_problem",
  questionText: "A concrete mix uses cement to sand in a ratio of 1 : 4. If a builder uses 28 bags of sand, how many bags of cement are needed?",
  visual: "sentence",
  options: ["7 bags", "6 bags", "8 bags", "5 bags"],
  correctAnswer: "7 bags",
  hint1: "28 ÷ 4 = 7.",
  hint2: "1 × 7 = 7 bags of cement.",
  explanation: "1 : 4 × 7 = 7 : 28.",
});

Q.push({
  id: "D4_008", district: 4, difficulty: 2, type: "word_problem",
  questionText: "Zara packs snack boxes with granola bars and juice boxes in ratio 3 : 2. If she packs 30 granola bars, how many juice boxes does she pack?",
  visual: "diagram", a: 3, b: 2, c: 30, d: 20, missingSlot: 'd', k: 10,
  options: ["20", "15", "25", "18"],
  correctAnswer: "20",
  hint1: "30 ÷ 3 = 10.",
  hint2: "2 × 10 = 20 juice boxes.",
  explanation: "3 : 2 × 10 = 30 : 20.",
});

Q.push({
  id: "D4_009", district: 4, difficulty: 2, type: "word_problem",
  questionText: "A baker uses 5 eggs 🥚 for every 2 cakes 🎂. How many eggs are needed to bake 10 cakes?",
  visual: "sentence",
  options: ["25 eggs", "20 eggs", "15 eggs", "30 eggs"],
  correctAnswer: "25 eggs",
  hint1: "10 cakes ÷ 2 cakes = 5 batches.",
  hint2: "5 eggs × 5 = 25 eggs.",
  explanation: "5 : 2 × 5 = 25 : 10.",
});

Q.push({
  id: "D4_010", district: 4, difficulty: 2, type: "word_problem",
  questionText: "The ratio of boys 👦 to girls 👧 in a club is 4 : 5. If there are 24 boys, how many girls are in the club?",
  visual: "diagram", a: 4, b: 5, c: 24, d: 30, missingSlot: 'd', k: 6,
  options: ["30 girls", "25 girls", "35 girls", "28 girls"],
  correctAnswer: "30 girls",
  hint1: "24 ÷ 4 = 6.",
  hint2: "5 × 6 = 30 girls.",
  explanation: "4 : 5 × 6 = 24 : 30.",
});

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// District 5: Double Line Dunes (Double number lines) — Q51 to Q60
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Q.push({
  id: "D5_001", district: 5, difficulty: 2, type: "double_line",
  questionText: "Look at the double number line. What is the missing number?",
  visual: "double_line",
  labelA: "Cups of Flour", labelB: "Cups of Sugar",
  ticks: [{ a: 2, b: 3 }, { a: 4, b: 6 }, { a: 6, b: '?' }],
  options: ["9", "8", "10", "12"],
  correctAnswer: "9",
  hint1: "Notice the pattern on top: 2, 4, 6 (adding 2 or × 3).",
  hint2: "Pattern on bottom: 3, 6, 9 (adding 3 or × 3).",
  explanation: "2 : 3 scaled by 3 gives 6 : 9.",
});

Q.push({
  id: "D5_002", district: 5, difficulty: 2, type: "double_line",
  questionText: "On this double number line, find the missing value for 12 miles.",
  visual: "double_line",
  labelA: "Hours Walked", labelB: "Miles Covered",
  ticks: [{ a: 1, b: 4 }, { a: 2, b: 8 }, { a: '?', b: 12 }],
  options: ["3", "4", "2.5", "5"],
  correctAnswer: "3",
  hint1: "Every 1 hour is 4 miles.",
  hint2: "12 ÷ 4 = 3 hours.",
  explanation: "1 : 4 = 3 : 12.",
});

Q.push({
  id: "D5_003", district: 5, difficulty: 2, type: "double_line",
  questionText: "What number completes the double number line at 20 pencils?",
  visual: "double_line",
  labelA: "Boxes", labelB: "Pencils",
  ticks: [{ a: 1, b: 5 }, { a: 2, b: 10 }, { a: '?', b: 20 }],
  options: ["4", "3", "5", "6"],
  correctAnswer: "4",
  hint1: "Each box contains 5 pencils.",
  hint2: "20 ÷ 5 = 4 boxes.",
  explanation: "1 : 5 = 4 : 20.",
});

Q.push({
  id: "D5_004", district: 5, difficulty: 2, type: "double_line",
  questionText: "Find the missing value on the double number line below.",
  visual: "double_line",
  labelA: "Peanuts (cups)", labelB: "Raisins (cups)",
  ticks: [{ a: 3, b: 5 }, { a: 6, b: 10 }, { a: 9, b: '?' }],
  options: ["15", "12", "14", "18"],
  correctAnswer: "15",
  hint1: "3 : 5 is scaled by 3.",
  hint2: "5 × 3 = 15.",
  explanation: "3 : 5 × 3 = 9 : 15.",
});

Q.push({
  id: "D5_005", district: 5, difficulty: 2, type: "double_line",
  questionText: "What value belongs at 16 cups of water?",
  visual: "double_line",
  labelA: "Juice Concentrate", labelB: "Water",
  ticks: [{ a: 1, b: 4 }, { a: 2, b: 8 }, { a: 4, b: '?' }],
  options: ["16", "12", "14", "18"],
  correctAnswer: "16",
  hint1: "Multiply 1 : 4 by 4.",
  hint2: "4 × 4 = 16.",
  explanation: "1 : 4 × 4 = 4 : 16.",
});

Q.push({
  id: "D5_006", district: 5, difficulty: 2, type: "double_line",
  questionText: "Find the missing tick value on the top line.",
  visual: "double_line",
  labelA: "Oats (cups)", labelB: "Milk (cups)",
  ticks: [{ a: 2, b: 7 }, { a: '?', b: 14 }, { a: 6, b: 21 }],
  options: ["4", "3", "5", "8"],
  correctAnswer: "4",
  hint1: "Look at the bottom line: 7, 14 (× 2).",
  hint2: "2 × 2 = 4.",
  explanation: "2 : 7 × 2 = 4 : 14.",
});

Q.push({
  id: "D5_007", district: 5, difficulty: 2, type: "double_line",
  questionText: "What is the missing value for 5 batches?",
  visual: "double_line",
  labelA: "Batches", labelB: "Cookies",
  ticks: [{ a: 1, b: 12 }, { a: 2, b: 24 }, { a: 5, b: '?' }],
  options: ["60", "50", "48", "72"],
  correctAnswer: "60",
  hint1: "1 batch makes 12 cookies.",
  hint2: "5 × 12 = 60.",
  explanation: "1 : 12 × 5 = 5 : 60.",
});

Q.push({
  id: "D5_008", district: 5, difficulty: 2, type: "double_line",
  questionText: "Find the missing value for 8 tables.",
  visual: "double_line",
  labelA: "Tables", labelB: "Chairs",
  ticks: [{ a: 2, b: 8 }, { a: 4, b: 16 }, { a: 8, b: '?' }],
  options: ["32", "24", "28", "36"],
  correctAnswer: "32",
  hint1: "Ratio is 1 table : 4 chairs.",
  hint2: "8 × 4 = 32 chairs.",
  explanation: "2 : 8 × 4 = 8 : 32.",
});

Q.push({
  id: "D5_009", district: 5, difficulty: 2, type: "double_line",
  questionText: "What is the missing value at the third position?",
  visual: "double_line",
  labelA: "Red Beads", labelB: "Green Beads",
  ticks: [{ a: 5, b: 6 }, { a: 10, b: 12 }, { a: 15, b: '?' }],
  options: ["18", "16", "20", "24"],
  correctAnswer: "18",
  hint1: "Top line increases by 5: 5, 10, 15 (× 3).",
  hint2: "Bottom line: 6 × 3 = 18.",
  explanation: "5 : 6 × 3 = 15 : 18.",
});

Q.push({
  id: "D5_010", district: 5, difficulty: 2, type: "double_line",
  questionText: "Find the missing value on this double line.",
  visual: "double_line",
  labelA: "Days", labelB: "Pages Read",
  ticks: [{ a: 1, b: 15 }, { a: 3, b: 45 }, { a: '?', b: 75 }],
  options: ["5", "4", "6", "7"],
  correctAnswer: "5",
  hint1: "75 ÷ 15 = 5.",
  hint2: "1 × 5 = 5 days.",
  explanation: "1 : 15 × 5 = 5 : 75.",
});

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// District 6: Ratio Table Towers (Completing ratio tables) — Q61 to Q70
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Q.push({
  id: "D6_001", district: 6, difficulty: 2, type: "ratio_table",
  questionText: "Complete the ratio table. What number replaces the question mark?",
  visual: "table",
  labelA: "Apples 🍎", labelB: "Cost ($) 💵",
  rows: [{ a: 3, b: 2 }, { a: 6, b: 4 }, { a: 9, b: '?' }],
  options: ["6", "5", "8", "7"],
  correctAnswer: "6",
  hint1: "Look at the column ratio: 3 apples cost $2.",
  hint2: "9 is 3 × 3, so multiply $2 by 3 = $6.",
  explanation: "3 : 2 × 3 = 9 : 6.",
});

Q.push({
  id: "D6_002", district: 6, difficulty: 2, type: "ratio_table",
  questionText: "What number replaces the question mark in the table?",
  visual: "table",
  labelA: "Team A", labelB: "Team B",
  rows: [{ a: 2, b: 5 }, { a: 4, b: 10 }, { a: '?', b: 15 }],
  options: ["6", "5", "8", "7"],
  correctAnswer: "6",
  hint1: "15 is 5 × 3.",
  hint2: "2 × 3 = 6.",
  explanation: "2 : 5 × 3 = 6 : 15.",
});

Q.push({
  id: "D6_003", district: 6, difficulty: 2, type: "ratio_table",
  questionText: "Find the missing value in the ratio table.",
  visual: "table",
  labelA: "Liters of Fuel", labelB: "Kilometers",
  rows: [{ a: 1, b: 12 }, { a: 3, b: 36 }, { a: 5, b: '?' }],
  options: ["60", "50", "48", "72"],
  correctAnswer: "60",
  hint1: "Multiply 12 km by 5 liters.",
  hint2: "5 × 12 = 60.",
  explanation: "1 : 12 × 5 = 5 : 60.",
});

Q.push({
  id: "D6_004", district: 6, difficulty: 2, type: "ratio_table",
  questionText: "Complete the table: What value belongs in the blank?",
  visual: "table",
  labelA: "Rows", labelB: "Plants",
  rows: [{ a: 4, b: 7 }, { a: 8, b: 14 }, { a: 12, b: '?' }],
  options: ["21", "20", "28", "18"],
  correctAnswer: "21",
  hint1: "12 is 4 × 3.",
  hint2: "7 × 3 = 21.",
  explanation: "4 : 7 × 3 = 12 : 21.",
});

Q.push({
  id: "D6_005", district: 6, difficulty: 2, type: "ratio_table",
  questionText: "What number completes the ratio table?",
  visual: "table",
  labelA: "Blue Paint (L)", labelB: "White Paint (L)",
  rows: [{ a: 5, b: 3 }, { a: '?', b: 6 }, { a: 15, b: 9 }],
  options: ["10", "8", "12", "7"],
  correctAnswer: "10",
  hint1: "Look at white paint: 3 × 2 = 6.",
  hint2: "5 × 2 = 10.",
  explanation: "5 : 3 × 2 = 10 : 6.",
});

Q.push({
  id: "D6_006", district: 6, difficulty: 2, type: "ratio_table",
  questionText: "Find the missing term in the sequence table.",
  visual: "table",
  labelA: "Minutes", labelB: "Words Typed",
  rows: [{ a: 2, b: 80 }, { a: 4, b: 160 }, { a: 6, b: '?' }],
  options: ["240", "200", "220", "280"],
  correctAnswer: "240",
  hint1: "Rate is 40 words per minute.",
  hint2: "6 × 40 = 240 words.",
  explanation: "2 : 80 × 3 = 6 : 240.",
});

Q.push({
  id: "D6_007", district: 6, difficulty: 2, type: "ratio_table",
  questionText: "What is the missing value in the ratio table?",
  visual: "table",
  labelA: "Ribbon (m)", labelB: "Bow",
  rows: [{ a: 3, b: 1 }, { a: 9, b: 3 }, { a: '?', b: 5 }],
  options: ["15", "12", "18", "20"],
  correctAnswer: "15",
  hint1: "3 meters per bow.",
  hint2: "5 bows × 3 = 15 meters.",
  explanation: "3 : 1 × 5 = 15 : 5.",
});

Q.push({
  id: "D6_008", district: 6, difficulty: 2, type: "ratio_table",
  questionText: "Complete the table: What is the missing number?",
  visual: "table",
  labelA: "Eggs", labelB: "Pancakes",
  rows: [{ a: 2, b: 8 }, { a: 3, b: 12 }, { a: 5, b: '?' }],
  options: ["20", "16", "18", "24"],
  correctAnswer: "20",
  hint1: "Each egg makes 4 pancakes.",
  hint2: "5 eggs × 4 = 20 pancakes.",
  explanation: "2 : 8 = 5 : 20.",
});

Q.push({
  id: "D6_009", district: 6, difficulty: 2, type: "ratio_table",
  questionText: "Find the missing entry in the ratio table.",
  visual: "table",
  labelA: "Coins", labelB: "Points",
  rows: [{ a: 4, b: 10 }, { a: 8, b: 20 }, { a: 12, b: '?' }],
  options: ["30", "25", "35", "40"],
  correctAnswer: "30",
  hint1: "Multiply 4 : 10 by 3.",
  hint2: "10 × 3 = 30.",
  explanation: "4 : 10 × 3 = 12 : 30.",
});

Q.push({
  id: "D6_010", district: 6, difficulty: 2, type: "ratio_table",
  questionText: "What value completes the top row?",
  visual: "table",
  labelA: "Hours", labelB: "Pay ($)",
  rows: [{ a: 1, b: 15 }, { a: '?', b: 45 }, { a: 5, b: 75 }],
  options: ["3", "2", "4", "6"],
  correctAnswer: "3",
  hint1: "45 ÷ 15 = 3.",
  hint2: "1 × 3 = 3 hours.",
  explanation: "1 : 15 × 3 = 3 : 45.",
});

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// District 7: Proportion Peaks (True/False & Equivalence Checks) — Q71 to Q80
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Q.push({
  id: "D7_001", district: 7, difficulty: 2, type: "true_false",
  questionText: "Is this statement True or False? 3 : 5 = 9 : 15",
  visual: "sentence",
  options: ["True", "False"],
  correctAnswer: "True",
  hint1: "Check if both 3 and 5 are multiplied by 3.",
  hint2: "3 × 3 = 9 and 5 × 3 = 15.",
  explanation: "True! Both parts are multiplied by 3.",
});

Q.push({
  id: "D7_002", district: 7, difficulty: 2, type: "true_false",
  questionText: "Is this statement True or False? 2 : 7 = 6 : 20",
  visual: "sentence",
  options: ["True", "False"],
  correctAnswer: "False",
  hint1: "2 × 3 = 6, but 7 × 3 = 21 (not 20).",
  hint2: "The second term does not match.",
  explanation: "False! 2 : 7 scaled by 3 is 6 : 21.",
});

Q.push({
  id: "D7_003", district: 7, difficulty: 2, type: "true_false",
  questionText: "Is 4 : 9 equivalent to 12 : 27?",
  visual: "sentence",
  options: ["True", "False"],
  correctAnswer: "True",
  hint1: "4 × 3 = 12 and 9 × 3 = 27.",
  hint2: "Both terms multiplied by 3.",
  explanation: "True! 4 : 9 × 3 = 12 : 27.",
});

Q.push({
  id: "D7_004", district: 7, difficulty: 2, type: "true_false",
  questionText: "Is this statement True or False? 5 : 8 = 15 : 25",
  visual: "sentence",
  options: ["True", "False"],
  correctAnswer: "False",
  hint1: "5 × 3 = 15, but 8 × 3 = 24.",
  hint2: "15 : 25 is not equivalent to 5 : 8.",
  explanation: "False! 5 : 8 × 3 = 15 : 24.",
});

Q.push({
  id: "D7_005", district: 7, difficulty: 2, type: "true_false",
  questionText: "Is 6 : 11 equivalent to 24 : 44?",
  visual: "sentence",
  options: ["True", "False"],
  correctAnswer: "True",
  hint1: "6 × 4 = 24 and 11 × 4 = 44.",
  hint2: "Both are multiplied by 4.",
  explanation: "True! 6 : 11 × 4 = 24 : 44.",
});

Q.push({
  id: "D7_006", district: 7, difficulty: 2, type: "true_false",
  questionText: "Is 8 : 10 equivalent to 4 : 5?",
  visual: "sentence",
  options: ["True", "False"],
  correctAnswer: "True",
  hint1: "Divide both 8 and 10 by 2.",
  hint2: "8 ÷ 2 = 4 and 10 ÷ 2 = 5.",
  explanation: "True! Simplifying 8 : 10 gives 4 : 5.",
});

Q.push({
  id: "D7_007", district: 7, difficulty: 2, type: "true_false",
  questionText: "Is 7 : 12 equivalent to 14 : 20?",
  visual: "sentence",
  options: ["True", "False"],
  correctAnswer: "False",
  hint1: "7 × 2 = 14, but 12 × 2 = 24.",
  hint2: "14 : 20 is not equal to 7 : 12.",
  explanation: "False! 7 : 12 × 2 = 14 : 24.",
});

Q.push({
  id: "D7_008", district: 7, difficulty: 2, type: "true_false",
  questionText: "Is 10 : 16 equivalent to 15 : 24?",
  visual: "sentence",
  options: ["True", "False"],
  correctAnswer: "True",
  hint1: "Simplify both: 10:16 ÷ 2 = 5:8, and 15:24 ÷ 3 = 5:8.",
  hint2: "Both simplify to 5 : 8.",
  explanation: "True! Both are equivalent to 5 : 8.",
});

Q.push({
  id: "D7_009", district: 7, difficulty: 2, type: "true_false",
  questionText: "Is 1 : 7 equivalent to 5 : 30?",
  visual: "sentence",
  options: ["True", "False"],
  correctAnswer: "False",
  hint1: "1 × 5 = 5, but 7 × 5 = 35.",
  hint2: "5 : 30 simplifies to 1 : 6.",
  explanation: "False! 1 : 7 × 5 = 5 : 35.",
});

Q.push({
  id: "D7_010", district: 7, difficulty: 2, type: "true_false",
  questionText: "Is 9 : 13 equivalent to 27 : 39?",
  visual: "sentence",
  options: ["True", "False"],
  correctAnswer: "True",
  hint1: "9 × 3 = 27 and 13 × 3 = 39.",
  hint2: "Both terms are multiplied by 3.",
  explanation: "True! 9 : 13 × 3 = 27 : 39.",
});

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// District 8: Speed & Rate Rapids (Rates, speeds, unit ratios) — Q81 to Q90
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Q.push({
  id: "D8_001", district: 8, difficulty: 3, type: "rate",
  questionText: "A car travels 60 miles in 2 hours. At the same speed, how far does it travel in 5 hours?",
  visual: "sentence",
  options: ["150 miles", "120 miles", "180 miles", "140 miles"],
  correctAnswer: "150 miles",
  hint1: "Unit speed = 60 ÷ 2 = 30 miles per hour.",
  hint2: "In 5 hours: 5 × 30 = 150 miles.",
  explanation: "Speed is 30 mph. 5 × 30 = 150 miles.",
});

Q.push({
  id: "D8_002", district: 8, difficulty: 3, type: "rate",
  questionText: "3 notebooks cost $12. How much do 7 notebooks cost?",
  visual: "sentence",
  options: ["$28", "$24", "$30", "$21"],
  correctAnswer: "$28",
  hint1: "Find the cost of 1 notebook: $12 ÷ 3 = $4.",
  hint2: "7 notebooks × $4 = $28.",
  explanation: "$4 per notebook. 7 × $4 = $28.",
});

Q.push({
  id: "D8_003", district: 8, difficulty: 3, type: "rate",
  questionText: "A runner completes 4 laps in 8 minutes. How long will 10 laps take at the same pace?",
  visual: "sentence",
  options: ["20 minutes", "16 minutes", "24 minutes", "18 minutes"],
  correctAnswer: "20 minutes",
  hint1: "Pace is 8 ÷ 4 = 2 minutes per lap.",
  hint2: "10 laps × 2 minutes = 20 minutes.",
  explanation: "2 min/lap. 10 × 2 = 20 minutes.",
});

Q.push({
  id: "D8_004", district: 8, difficulty: 3, type: "rate",
  questionText: "5 pens cost $15. How much do 8 pens cost?",
  visual: "sentence",
  options: ["$24", "$20", "$25", "$30"],
  correctAnswer: "$24",
  hint1: "1 pen = $15 ÷ 5 = $3.",
  hint2: "8 pens × $3 = $24.",
  explanation: "$3 per pen. 8 × $3 = $24.",
});

Q.push({
  id: "D8_005", district: 8, difficulty: 3, type: "rate",
  questionText: "A machine prints 100 pages in 4 minutes. How many pages does it print in 7 minutes?",
  visual: "sentence",
  options: ["175 pages", "150 pages", "200 pages", "160 pages"],
  correctAnswer: "175 pages",
  hint1: "100 ÷ 4 = 25 pages per minute.",
  hint2: "7 × 25 = 175 pages.",
  explanation: "25 pages/min. 7 × 25 = 175 pages.",
});

Q.push({
  id: "D8_006", district: 8, difficulty: 3, type: "rate",
  questionText: "6 bottles of juice cost $18. How much do 11 bottles cost?",
  visual: "sentence",
  options: ["$33", "$30", "$36", "$28"],
  correctAnswer: "$33",
  hint1: "$18 ÷ 6 = $3 per bottle.",
  hint2: "11 × $3 = $33.",
  explanation: "11 × $3 = $33.",
});

Q.push({
  id: "D8_007", district: 8, difficulty: 3, type: "rate",
  questionText: "A cyclist rides 45 km in 3 hours. How far does she ride in 4 hours?",
  visual: "sentence",
  options: ["60 km", "55 km", "50 km", "65 km"],
  correctAnswer: "60 km",
  hint1: "45 ÷ 3 = 15 km/h.",
  hint2: "4 × 15 = 60 km.",
  explanation: "Speed is 15 km/h. 4 × 15 = 60 km.",
});

Q.push({
  id: "D8_008", district: 8, difficulty: 3, type: "rate",
  questionText: "8 tickets cost $96. How much do 5 tickets cost?",
  visual: "sentence",
  options: ["$60", "$55", "$50", "$65"],
  correctAnswer: "$60",
  hint1: "$96 ÷ 8 = $12 per ticket.",
  hint2: "5 × $12 = $60.",
  explanation: "5 × $12 = $60.",
});

Q.push({
  id: "D8_009", district: 8, difficulty: 3, type: "rate",
  questionText: "A faucet drips 20 mL in 5 minutes. How much does it drip in 15 minutes?",
  visual: "sentence",
  options: ["60 mL", "50 mL", "75 mL", "40 mL"],
  correctAnswer: "60 mL",
  hint1: "20 ÷ 5 = 4 mL per minute.",
  hint2: "15 × 4 = 60 mL.",
  explanation: "15 × 4 = 60 mL.",
});

Q.push({
  id: "D8_010", district: 8, difficulty: 3, type: "rate",
  questionText: "If 4 workers build 12 birdhouses in a day, how many can 6 workers build at the same rate?",
  visual: "sentence",
  options: ["18 birdhouses", "16 birdhouses", "20 birdhouses", "15 birdhouses"],
  correctAnswer: "18 birdhouses",
  hint1: "12 ÷ 4 = 3 birdhouses per worker.",
  hint2: "6 × 3 = 18 birdhouses.",
  explanation: "6 × 3 = 18 birdhouses.",
});

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// District 9: Grand Ratio Palace (Mastery Challenge) — Q91 to Q100
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Q.push({
  id: "D9_001", district: 9, difficulty: 3, type: "mastery",
  questionText: "In a class of 35 students, the ratio of boys to girls is 3 : 4. How many girls are in the class?",
  visual: "sentence",
  options: ["20 girls", "15 girls", "18 girls", "21 girls"],
  correctAnswer: "20 girls",
  hint1: "Total ratio parts = 3 + 4 = 7 parts.",
  hint2: "Each part = 35 ÷ 7 = 5 students. Girls = 4 × 5 = 20.",
  explanation: "3 + 4 = 7 parts. 35 ÷ 7 = 5. Girls = 4 × 5 = 20.",
});

Q.push({
  id: "D9_002", district: 9, difficulty: 3, type: "mastery",
  questionText: "Which ratio is equivalent to 18 : 24 : 30 in simplest three-part form?",
  visual: "sentence",
  options: ["3 : 4 : 5", "2 : 3 : 4", "6 : 8 : 10", "4 : 5 : 6"],
  correctAnswer: "3 : 4 : 5",
  hint1: "Divide all three numbers by their greatest common factor, 6.",
  hint2: "18 ÷ 6 = 3, 24 ÷ 6 = 4, 30 ÷ 6 = 5.",
  explanation: "18 : 24 : 30 ÷ 6 = 3 : 4 : 5.",
});

Q.push({
  id: "D9_003", district: 9, difficulty: 3, type: "mastery",
  questionText: "Zara shares 48 candies between Mia and Leo in the ratio 5 : 3. How many candies does Mia get?",
  visual: "sentence",
  options: ["30 candies", "18 candies", "24 candies", "32 candies"],
  correctAnswer: "30 candies",
  hint1: "Total parts = 5 + 3 = 8 parts.",
  hint2: "48 ÷ 8 = 6 candies per part. Mia gets 5 × 6 = 30.",
  explanation: "48 ÷ 8 = 6. Mia gets 5 × 6 = 30 candies.",
});

Q.push({
  id: "D9_004", district: 9, difficulty: 3, type: "mastery",
  questionText: "If a : b = 3 : 4 and b : c = 4 : 7, what is the ratio a : c?",
  visual: "sentence",
  options: ["3 : 7", "4 : 7", "3 : 4", "7 : 3"],
  correctAnswer: "3 : 7",
  hint1: "Since b is 4 in both ratios, combine them into a : b : c = 3 : 4 : 7.",
  hint2: "Therefore, a : c is 3 : 7.",
  explanation: "a : b : c = 3 : 4 : 7, so a : c = 3 : 7.",
});

Q.push({
  id: "D9_005", district: 9, difficulty: 3, type: "mastery",
  questionText: "Two numbers are in the ratio 4 : 9. If their sum is 65, what is the larger number?",
  visual: "sentence",
  options: ["45", "20", "40", "50"],
  correctAnswer: "45",
  hint1: "Total parts = 4 + 9 = 13.",
  hint2: "65 ÷ 13 = 5. Larger number = 9 × 5 = 45.",
  explanation: "13 parts = 65, so 1 part = 5. Larger number = 9 × 5 = 45.",
});

Q.push({
  id: "D9_006", district: 9, difficulty: 3, type: "mastery",
  questionText: "If 15 : x = 25 : 35, what is the value of x?",
  visual: "diagram", a: 15, b: 'x', c: 25, d: 35, missingSlot: 'b',
  options: ["21", "20", "18", "24"],
  correctAnswer: "21",
  hint1: "Simplify 25 : 35 ÷ 5 = 5 : 7.",
  hint2: "15 : x = 5 : 7. 5 × 3 = 15, so 7 × 3 = 21.",
  explanation: "25:35 = 5:7. 5:7 × 3 = 15:21, so x = 21.",
});

Q.push({
  id: "D9_007", district: 9, difficulty: 3, type: "mastery",
  questionText: "A 60 cm ribbon is cut into two pieces in ratio 2 : 3. What is the length of the shorter piece?",
  visual: "sentence",
  options: ["24 cm", "36 cm", "20 cm", "30 cm"],
  correctAnswer: "24 cm",
  hint1: "Total parts = 2 + 3 = 5.",
  hint2: "60 ÷ 5 = 12 cm per part. Shorter piece = 2 × 12 = 24 cm.",
  explanation: "Shorter piece = 2 × (60 ÷ 5) = 24 cm.",
});

Q.push({
  id: "D9_008", district: 9, difficulty: 3, type: "mastery",
  questionText: "The ratio of red to green to yellow marbles is 2 : 3 : 5. If there are 50 marbles in total, how many are yellow?",
  visual: "sentence",
  options: ["25", "20", "15", "30"],
  correctAnswer: "25",
  hint1: "Total parts = 2 + 3 + 5 = 10.",
  hint2: "50 ÷ 10 = 5. Yellow = 5 × 5 = 25.",
  explanation: "Yellow = 5 × (50 ÷ 10) = 25 marbles.",
});

Q.push({
  id: "D9_009", district: 9, difficulty: 3, type: "mastery",
  questionText: "If the ratio of length to width of a rectangle is 5 : 3 and the perimeter is 48 cm, what is the length?",
  visual: "sentence",
  options: ["15 cm", "18 cm", "12 cm", "20 cm"],
  correctAnswer: "15 cm",
  hint1: "Perimeter = 2 × (length + width) = 48, so length + width = 24 cm.",
  hint2: "Ratio parts = 5 + 3 = 8. 24 ÷ 8 = 3. Length = 5 × 3 = 15 cm.",
  explanation: "Length + width = 24. 8 parts = 24 → 1 part = 3. Length = 5 × 3 = 15 cm.",
});

Q.push({
  id: "D9_010", district: 9, difficulty: 3, type: "mastery",
  questionText: "Mastery Crown Challenge: Which pair of ratios are NOT equivalent?",
  visual: "sentence",
  options: ["6 : 9 and 8 : 14", "3 : 4 and 9 : 12", "5 : 7 and 15 : 21", "2 : 5 and 6 : 15"],
  correctAnswer: "6 : 9 and 8 : 14",
  hint1: "6 : 9 simplifies to 2 : 3. 8 : 14 simplifies to 4 : 7.",
  hint2: "2 : 3 is not equal to 4 : 7.",
  explanation: "6 : 9 = 2 : 3, but 8 : 14 = 4 : 7. They are not equivalent!",
});

export default Q;
