#!/usr/bin/env node
/**
 * generate_audio.js — Pre-generates all narration .mp3 files via ElevenLabs API
 * Run: node scripts/generate_audio.js
 * Output: public/assets/audio/*.mp3  +  updates src/utils/audioMap.js
 */

import fs from 'fs';
import path from 'path';
import https from 'https';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT      = path.join(__dirname, '..');
const AUDIO_DIR = path.join(ROOT, 'public', 'assets', 'audio');
const AUDIO_MAP = path.join(ROOT, 'src', 'utils', 'audioMap.js');

// Load API key from env or .env.local
let API_KEY = process.env.VITE_ELEVENLABS_API_KEY || '';
if (!API_KEY) {
  try {
    const envFile = fs.readFileSync(path.join(ROOT, '.env.local'), 'utf-8');
    const match = envFile.match(/VITE_ELEVENLABS_API_KEY=(.+)/);
    if (match) API_KEY = match[1].trim();
  } catch {}
}

const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2'; // Alice (Clear, Engaging Educator)
const MODEL_ID = 'eleven_multilingual_v2';

const VOICE_SETTINGS = {
  celebration:   { stability: 0.12, similarity_boost: 0.45, style: 0.75, use_speaker_boost: true },
  encouragement: { stability: 0.16, similarity_boost: 0.50, style: 0.65, use_speaker_boost: true },
  question:      { stability: 0.20, similarity_boost: 0.55, style: 0.55, use_speaker_boost: true },
  emphasis:      { stability: 0.16, similarity_boost: 0.50, style: 0.60, use_speaker_boost: true },
  thinking:      { stability: 0.24, similarity_boost: 0.60, style: 0.35, use_speaker_boost: true },
  statement:     { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
  instruction:   { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
};

// ── All phrases to pre-generate ─────────────────────────────────────────────
const PHRASES = [
  // Wonder
  { file: 'wonder_title',       style: 'celebration',   text: "The Big Mystery!" },
  { file: 'wonder_hook',        style: 'question',      text: "If a recipe uses 2 cups of peanuts for every 3 cups of raisins, how would you scale that ratio to make a huge batch of 100 cups with the exact same taste?" },
  { file: 'wonder_investigate', style: 'encouragement', text: "Let's investigate how multiplying both parts by the same number creates equal ratios!" },

  // Story panels
  { file: 'story_panel_0', style: 'statement',   text: "Zara is making delicious trail mix for the school fair. Her special recipe uses a ratio of 2 cups of peanuts for every 3 cups of raisins. The school manager asked: 'Can we make a huge batch for all 100 students?'" },
  { file: 'story_panel_1', style: 'statement',   text: "Zara discovered the magic rule: If she multiplies both parts of her ratio by the same number, the trail mix tastes identical! 2 : 3 multiplied by 3 gives 6 cups of peanuts and 9 cups of raisins. This is called an equivalent ratio!" },
  { file: 'story_panel_2', style: 'instruction', text: "Zara drew a scaling table on her kitchen chalkboard. Whether she multiplies by 2, 3, 4, or 5, multiplying both parts by the same scale factor keeps the ratio in perfect balance. 'Whatever you do to one part, do to the other!' Zara said." },
  { file: 'story_panel_3', style: 'celebration', text: "With giant jars of freshly packed trail mix, Zara's school fair booth was a huge hit! Everyone loved the delicious snack. Now Zara wants you to explore interactive simulations and practice scaling ratios together!" },

  // Simulate
  { file: 'sim_station_a_intro', style: 'instruction',   text: "Station A: Pack ingredient batches into snack bags to match the target recipe. Watch the live count and ratio scale up as you build!" },
  { file: 'sim_station_b_intro', style: 'instruction',   text: "Station B: Adjust the scale multiplier lever to scale both ingredients simultaneously. Watch the columns rise in perfect proportion!" },
  { file: 'sim_station_c_intro', style: 'instruction',   text: "Station C: Drag the slider across the double number line to find matching proportional pairs and solve missing values!" },
  { file: 'sim_station_d_intro', style: 'question',      text: "Station D: One of the recipe jars has an incorrect ratio! Spot the imposter and fix the recipe card." },
  { file: 'sim_correct',         style: 'celebration',   text: "Amazing! You scaled the ratio in perfect proportion!" },
  { file: 'sim_wrong',           style: 'encouragement', text: "Look closely! Remember to multiply both parts by the same scale factor." },

  // Play
  { file: 'play_correct_1',         style: 'celebration',   text: "Amazing! You scaled it perfectly!" },
  { file: 'play_correct_2',         style: 'celebration',   text: "Brilliant! That ratio is exactly equivalent!" },
  { file: 'play_correct_3',         style: 'celebration',   text: "Superb! You know your proportions!" },
  { file: 'play_correct_4',         style: 'celebration',   text: "Excellent! Well done!" },
  { file: 'play_correct_5',         style: 'celebration',   text: "Perfect! You are a Ratio Master!" },
  { file: 'play_streak',            style: 'celebration',   text: "Fantastic streak! Keep going!" },
  { file: 'play_wrong',             style: 'encouragement', text: "Let's check the scaling rule again!" },
  { file: 'play_hint1',             style: 'thinking',      text: "Hint: Find what number both terms are multiplied or divided by." },
  { file: 'play_hint2',             style: 'thinking',      text: "Hint: Whatever you do to the first term, do the exact same to the second term." },
  { file: 'play_district_complete', style: 'celebration',   text: "Excellent work! You completed this district!" },
  { file: 'play_district_unlock',   style: 'celebration',   text: "You unlocked a new district! Well done!" },

  // Reflect
  { file: 'reflect_prompt',     style: 'question',    text: "Tell me one ratio and two equivalent ratios you can now build!" },
  { file: 'reflect_complete_1', style: 'celebration', text: "Congratulations! You have mastered equivalent ratios and proportional reasoning!" },
  { file: 'reflect_complete_2', style: 'celebration', text: "You are now a Grand Ratio Master! Great work today!" },
];

async function generate() {
  if (!fs.existsSync(AUDIO_DIR)) fs.mkdirSync(AUDIO_DIR, { recursive: true });

  const existingMap = {};
  if (fs.existsSync(AUDIO_MAP)) {
    try {
      const content = fs.readFileSync(AUDIO_MAP, 'utf-8');
      const jsonMatch = content.match(/export const audioMap = ({[\s\S]*?});/);
      if (jsonMatch) {
        const parsed = (new Function(`return ${jsonMatch[1]}`))();
        Object.assign(existingMap, parsed);
      }
    } catch {}
  }

  if (!API_KEY) {
    console.log('⚠️  No VITE_ELEVENLABS_API_KEY found. Generated audioMap placeholder.');
    fs.writeFileSync(AUDIO_MAP, `export const audioMap = ${JSON.stringify(existingMap, null, 2)};\nexport default audioMap;\n`);
    return;
  }

  console.log(`🎙️ Generating ${PHRASES.length} phrases using ElevenLabs (${VOICE_ID})...`);

  for (const item of PHRASES) {
    const outPath = path.join(AUDIO_DIR, `${item.file}.mp3`);
    if (fs.existsSync(outPath)) {
      existingMap[item.text] = `/assets/audio/${item.file}.mp3`;
      continue;
    }

    try {
      const settings = VOICE_SETTINGS[item.style] || VOICE_SETTINGS.statement;
      const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
        method: 'POST',
        headers: {
          'xi-api-key': API_KEY,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text: item.text,
          model_id: MODEL_ID,
          voice_settings: settings,
        }),
      });

      if (!res.ok) {
        console.error(`❌ Failed: ${item.file} - Status ${res.status}`);
        continue;
      }

      const buffer = Buffer.from(await res.arrayBuffer());
      fs.writeFileSync(outPath, buffer);
      existingMap[item.text] = `/assets/audio/${item.file}.mp3`;
      console.log(`✅ Saved: ${item.file}.mp3`);
      await new Promise(r => setTimeout(r, 250));
    } catch (e) {
      console.error(`❌ Error on ${item.file}:`, e.message);
    }
  }

  fs.writeFileSync(AUDIO_MAP, `export const audioMap = ${JSON.stringify(existingMap, null, 2)};\nexport default audioMap;\n`);
  console.log(`🎉 Audio map updated at src/utils/audioMap.js`);
}

generate();
