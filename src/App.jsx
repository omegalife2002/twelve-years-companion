import { useState } from "react";

// ─── STYLES (all font sizes +30%) ─────────────────────────────────────────
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700;900&family=IM+Fell+English:ital@0;1&family=IM+Fell+English+SC&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --ink:    #1a1008;
    --parch:  #f2e8d0;
    --parch2: #e8d9b8;
    --parch3: #d9c89e;
    --blood:  #7a1a1a;
    --gold:   #8b6914;
    --goldlt: #c9a227;
    --shadow: rgba(0,0,0,0.35);
    --bone:   #ede0c4;
    --dark:   #120d06;
    --mid:    #4a3820;
    --border: #6b4f2a;
  }

  html, body { min-height: 100%; }

  body {
    background: var(--dark);
    background-image:
      radial-gradient(ellipse at 20% 20%, #1e1408 0%, transparent 60%),
      radial-gradient(ellipse at 80% 80%, #1a1206 0%, transparent 60%);
    font-family: 'IM Fell English', Georgia, serif;
    font-size: 22px;
    color: var(--ink);
    min-height: 100vh;
  }

  #root { display: flex; flex-direction: column; min-height: 100vh; overflow: visible; }

  .app-header {
    background: var(--dark);
    border-bottom: 3px double var(--border);
    padding: 16px 24px 12px;
    text-align: center;
  }
  .app-title {
    font-family: 'Cinzel', serif;
    font-weight: 900;
    font-size: clamp(32px, 6vw, 56px);
    color: var(--parch);
    text-shadow: 0 2px 12px rgba(0,0,0,0.8), 0 0 40px rgba(139,105,20,0.3);
    letter-spacing: 2px;
    line-height: 1;
  }
  .app-subtitle {
    font-family: 'IM Fell English', serif;
    font-size: 18px;
    color: var(--parch3);
    letter-spacing: 3px;
    text-transform: uppercase;
    margin-top: 3px;
    font-style: italic;
  }
  .header-rule {
    width: 60%;
    height: 1px;
    background: linear-gradient(90deg, transparent, var(--border), transparent);
    margin: 6px auto 0;
  }

  .tab-bar {
    background: #1a1108;
    border-bottom: 2px solid var(--border);
    display: flex;
    flex-wrap: nowrap;
    padding: 0 12px;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    position: sticky;
    top: 0;
    z-index: 100;
  }
  .tab-bar::-webkit-scrollbar { display: none; }
  .tab-btn {
    font-family: 'IM Fell English SC', 'IM Fell English', serif;
    font-size: 18px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: var(--parch3);
    background: none;
    border: none;
    border-bottom: 3px solid transparent;
    padding: 14px 18px 11px;
    min-height: 44px;
    cursor: pointer;
    transition: color 0.2s, border-color 0.2s;
    white-space: nowrap;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
    flex-shrink: 0;
  }
  .tab-btn:hover { color: var(--goldlt); }
  .tab-btn.active { color: var(--goldlt); border-bottom-color: var(--goldlt); }

  .app-main {
    flex: 1;
    padding: 20px 18px 60px;
    max-width: 1100px;
    width: 100%;
    margin: 0 auto;
  }

  .panel {
    background: var(--parch);
    border: 2px solid var(--border);
    border-radius: 2px;
    box-shadow: 0 4px 24px var(--shadow), inset 0 1px 0 rgba(255,255,255,0.3);
    padding: 20px;
    margin-bottom: 16px;
  }

  .sec-title {
    font-family: 'Cinzel', serif;
    font-weight: 700;
    font-size: 38px;
    color: var(--blood);
    border-bottom: 1px solid var(--border);
    padding-bottom: 5px;
    margin-bottom: 16px;
    text-shadow: 1px 1px 0 rgba(255,255,255,0.5);
  }

  .dice-btn {
    font-family: 'IM Fell English', serif;
    font-size: 23px;
    font-style: italic;
    background: var(--blood);
    color: var(--parch);
    border: 1px solid #5a1010;
    border-radius: 2px;
    padding: 12px 22px;
    min-height: 48px;
    cursor: pointer;
    transition: background 0.15s, transform 0.1s;
    box-shadow: 0 2px 6px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
    user-select: none;
    -webkit-user-select: none;
  }
  .dice-btn:hover { background: #8f2020; }
  .dice-btn:active { transform: scale(0.97); }
  .dice-btn.secondary { background: var(--mid); border-color: #3a2810; }
  .dice-btn.secondary:hover { background: #5a3a1a; }
  .dice-btn.small { font-size: 20px; padding: 8px 16px; min-height: 40px; }
  .dice-btn.ghost { background: transparent; border: 1px solid var(--border); color: var(--mid); }
  .dice-btn.ghost:hover { background: var(--parch2); }
  .dice-btn.gen-btn { font-size: 21px; padding: 10px 18px; min-height: 44px; background: #5a4a10; border-color: #3a3008; }
  .dice-btn.gen-btn:hover { background: var(--gold); }
  .dice-btn.accept-btn { font-size: 21px; padding: 10px 18px; min-height: 44px; background: #1a5a1a; border-color: #0e3a0e; }
  .dice-btn.accept-btn:hover { background: #2d7a2d; }

  .result-box {
    background: var(--dark);
    border: 1px solid var(--border);
    border-radius: 2px;
    padding: 14px 16px;
    margin-top: 12px;
    color: var(--parch);
    font-size: 22px;
    line-height: 1.6;
    min-height: 60px;
  }
  .result-die {
    font-family: 'Cinzel', serif;
    font-weight: 900;
    font-size: 68px;
    color: var(--goldlt);
    text-align: center;
    display: block;
    text-shadow: 0 0 20px rgba(201,162,39,0.4);
    line-height: 1;
  }
  .result-label {
    font-family: 'IM Fell English SC', serif;
    font-size: 21px;
    letter-spacing: 1.5px;
    color: var(--parch3);
    text-align: center;
    display: block;
    margin-top: 2px;
  }
  .result-effect {
    font-size: 21px;
    color: var(--parch2);
    text-align: center;
    margin-top: 6px;
    font-style: italic;
    line-height: 1.5;
  }
  .result-palpable { color: #e8a030; }
  .result-hit      { color: #90d090; }
  .result-weakhit  { color: #d0c880; }
  .result-both     { color: #d09060; }
  .result-bad      { color: #e06060; }

  .ref-table { width: 100%; border-collapse: collapse; font-size: 20px; margin-top: 8px; }
  .ref-table th { background: var(--mid); color: var(--parch); text-align: left; padding: 8px 12px; font-family: 'IM Fell English SC', serif; font-size: 18px; letter-spacing: 1px; font-weight: normal; }
  .ref-table td { padding: 8px 12px; border-bottom: 1px solid var(--parch3); vertical-align: top; line-height: 1.5; }
  .ref-table tr:nth-child(even) td { background: rgba(0,0,0,0.04); }
  .ref-table td:first-child { font-weight: bold; color: var(--blood); width: 44px; text-align: center; }

  [contenteditable][data-placeholder]:empty:before {
    content: attr(data-placeholder);
    color: var(--parch3);
    font-style: italic;
    pointer-events: none;
  }

  input[type="text"], input[type="number"], textarea, select {
    font-family: 'IM Fell English', serif;
    font-size: 21px;
    background: var(--bone);
    border: 1px solid var(--border);
    border-radius: 2px;
    padding: 8px 10px;
    color: var(--ink);
    width: 100%;
    -webkit-appearance: none;
    appearance: none;
    touch-action: manipulation;
  }
  input[type="number"] { width: 72px; }
  select {
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%236b4f2a'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 10px center;
    padding-right: 28px;
  }
  input:focus, select:focus { outline: 2px solid var(--gold); outline-offset: 1px; }
  label { font-family: 'IM Fell English SC', serif; font-size: 18px; letter-spacing: 1px; color: var(--mid); display: block; margin-bottom: 4px; }

  .party-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 14px; flex-wrap: wrap; gap: 10px; }
  .party-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(380px, 1fr)); gap: 16px; font-family: 'IM Fell English', serif; font-size: 22px; font-weight: normal; }
  .member-card { background: var(--parch2); border: 1px solid var(--border); border-radius: 2px; padding: 16px; position: relative; min-width: 0; }
  .member-card.dead { opacity: 0.5; filter: grayscale(0.4); }
  .member-archetype-badge { font-family: 'Cinzel', serif; font-size: 18px; color: var(--blood); flex-shrink: 0; padding-left: 6px; line-height: 1; }
  .member-name-row {
    display: flex; align-items: center; gap: 4px;
    margin-bottom: 10px;
    border-bottom: 1px dashed var(--border);
    min-width: 0;
    overflow: hidden;
  }
  .member-name-row:focus-within { border-bottom-color: var(--blood); }
  .member-name-input {
    font-family: 'IM Fell English', serif !important;
    font-weight: bold !important;
    font-size: 16px !important;
    background: transparent !important;
    border: none !important;
    border-radius: 0 !important;
    padding: 6px 4px !important;
    color: var(--ink) !important;
    flex: 1 1 0 !important;
    min-width: 0 !important;
    width: 0 !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    white-space: nowrap !important;
    min-height: 40px;
    outline: none !important;
  }

  .hp-row { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
  .hp-bar-wrap { flex: 1; height: 12px; background: #c0a878; border-radius: 1px; overflow: hidden; border: 1px solid var(--border); }
  .hp-bar-fill { height: 100%; background: linear-gradient(90deg, var(--blood), #c04040); transition: width 0.3s; }
  .hp-bar-fill.healthy { background: linear-gradient(90deg, #2d6e2d, #4a9a4a); }
  .hp-bar-fill.wounded { background: linear-gradient(90deg, #8b6914, #c9a227); }
  .hp-num { font-family: 'IM Fell English SC', serif; font-size: 18px; color: var(--mid); white-space: nowrap; min-width: 60px; text-align: right; }

  .hp-controls { display: flex; gap: 6px; align-items: center; }
  .hp-adj-btn {
    width: 44px; height: 44px;
    border: 1px solid var(--border);
    background: var(--parch);
    color: var(--ink);
    font-size: 29px;
    line-height: 1;
    cursor: pointer;
    border-radius: 2px;
    display: flex; align-items: center; justify-content: center;
    font-family: monospace;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
    user-select: none; -webkit-user-select: none;
    flex-shrink: 0;
  }
  .hp-adj-btn:hover, .hp-adj-btn:active { background: var(--parch3); }

  .field-row { display: flex; gap: 10px; margin-bottom: 8px; flex-wrap: wrap; }
  .field-group { flex: 1; min-width: 0; overflow: hidden; }
  .field-group select { text-overflow: ellipsis; }

  .loot-list { margin-top: 8px; }
  .loot-item { display: flex; align-items: center; gap: 6px; font-size: 20px; padding: 4px 0; border-bottom: 1px dotted var(--parch3); min-height: 40px; }
  .loot-del { background: none; border: none; color: var(--blood); cursor: pointer; font-size: 26px; padding: 4px 8px; min-width: 40px; min-height: 40px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; -webkit-tap-highlight-color: transparent; touch-action: manipulation; }
  .loot-add { margin-top: 6px; display: flex; gap: 4px; }
  .loot-add input { flex: 1; }

  .status-tag { display: inline-block; font-family: 'IM Fell English SC', serif; font-size: 16px; letter-spacing: 1px; padding: 2px 8px; border-radius: 1px; border: 1px solid; white-space: nowrap; }
  .tag-dead { color: var(--blood); border-color: var(--blood); }

  .member-controls { display: flex; gap: 6px; margin-top: 12px; flex-wrap: wrap; }

  .party-meta { display: flex; gap: 16px; align-items: center; margin-bottom: 14px; flex-wrap: wrap; }
  .meta-field { display: flex; align-items: center; gap: 6px; }
  .meta-field label { display: inline; margin: 0; }
  .meta-field input[type="number"] { width: 64px; }

  .gen-strip {
    background: #1e1610;
    border: 1px solid var(--border);
    border-radius: 2px;
    padding: 12px 16px;
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
  }
  .gen-strip-label { font-family: 'IM Fell English SC', serif; font-size: 20px; color: var(--parch3); letter-spacing: 1px; }

  .gen-result-inline { background: var(--dark); border: 1px solid var(--border); padding: 14px 16px; margin-bottom: 16px; color: var(--parch); font-size: 20px; line-height: 1.6; }
  .gen-name-inline { font-family: 'Cinzel', serif; font-weight: 700; font-size: 34px; color: var(--goldlt); display: block; margin-bottom: 4px; }
  .gen-row { display: flex; flex-wrap: wrap; gap: 14px; margin-top: 8px; }
  .gen-field span { color: var(--parch3); font-size: 17px; display: block; font-style: italic; }
  .gen-field strong { color: var(--goldlt); font-size: 21px; }

  .roll-section { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 14px; margin-bottom: 16px; }
  .roll-card { background: var(--parch2); border: 1px solid var(--border); padding: 16px; text-align: center; }
  .roll-card-title { font-family: 'IM Fell English SC', serif; font-size: 18px; letter-spacing: 1.5px; color: var(--mid); margin-bottom: 12px; text-transform: uppercase; }

  .flex-row { display: flex; gap: 10px; align-items: flex-start; flex-wrap: wrap; }
  .note { font-size: 18px; font-style: italic; color: var(--mid); margin-top: 6px; }
  .mb-8 { margin-bottom: 8px; }

  input[type="checkbox"] { width: auto; accent-color: var(--blood); cursor: pointer; }

  ::-webkit-scrollbar { width: 6px; height: 6px; }
  ::-webkit-scrollbar-track { background: var(--dark); }
  ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }

  @media (max-width: 820px) {
    .party-grid   { grid-template-columns: 1fr 1fr; }
    .roll-section { grid-template-columns: 1fr 1fr; }
  }
  @media (max-width: 540px) {
    .party-grid   { grid-template-columns: 1fr; }
    .roll-section { grid-template-columns: 1fr 1fr; }
    .app-main     { padding: 12px 10px 60px; }
    .panel        { padding: 14px; }
    .member-card  { padding: 14px; }
  }
`;

// ─── DATA ──────────────────────────────────────────────────────────────────

const ARCHETYPES = [
  { id: 1, name: "Hermit",   hp: 8,  power: "Healing",       weakness: "Pacifist" },
  { id: 2, name: "Rogue",    hp: 12, power: "Disable Traps", weakness: "Self-Preservation" },
  { id: 3, name: "Fae Folk", hp: 10, power: "Lore",          weakness: "Iron Averse" },
  { id: 4, name: "Giant",    hp: 30, power: "Brute Force",   weakness: "Slow" },
];

const WEAPONS = [
  { roll: 1, name: "Axe",          die: "1d12", sides: 12, value: "10g" },
  { roll: 2, name: "Spiked Flail", die: "1d10", sides: 10, value: "8g"  },
  { roll: 3, name: "Sword",        die: "1d8",  sides: 8,  value: "6g"  },
  { roll: 4, name: "Bow",          die: "1d8",  sides: 8,  value: "6g"  },
  { roll: 5, name: "Staff",        die: "1d6",  sides: 6,  value: "1g"  },
  { roll: 6, name: "Sling",        die: "1d4",  sides: 4,  value: "1g"  },
];
const FAE_WEAPONS = [
  { rolls: [1,4], name: "Bow",   die: "1d8",  sides: 8 },
  { rolls: [2,5], name: "Staff", die: "1d6",  sides: 6 },
  { rolls: [3,6], name: "Sling", die: "1d4",  sides: 4 },
];
const GOLD_TABLE = [1, 5, 10, 20];

const LOOT_ITEMS = [
  { roll: 1,  name: "Mirror*",       value: "5g",   note: "May be unique" },
  { roll: 2,  name: "Mushroom*",     value: "0g",   note: "May be unique" },
  { roll: 3,  name: "Coin",          value: "1g",   note: "" },
  { roll: 4,  name: "Boots",         value: "2g",   note: "" },
  { roll: 5,  name: "Wooden Shield", value: "5g",   note: "+1 hp" },
  { roll: 6,  name: "Weapon",        value: "—",    note: "Roll on weapons table" },
  { roll: 7,  name: "Armor",         value: "10g",  note: "+4 hp" },
  { roll: 8,  name: "Book",          value: "5g",   note: "" },
  { roll: 9,  name: "Ring",          value: "10g",  note: "" },
  { roll: 10, name: "Coffer",        value: "50g",  note: "No quality roll" },
  { roll: 11, name: "Key*",          value: "1g",   note: "May be unique" },
  { roll: 12, name: "Crown*",        value: "100g", note: "May be unique" },
];
const LOOT_QUALITY = [
  { roll: 1, name: "Broken",     effect: "Reduce value to 1g" },
  { roll: 2, name: "Mundane",    effect: "No modifier" },
  { roll: 3, name: "Ancient",    effect: "Double the value" },
  { roll: 4, name: "Ornate",     effect: "Multiply value ×10" },
  { roll: 5, name: "Magick",     effect: "Roll on magicks table; value 0g" },
  { roll: 6, name: "Roll Twice", effect: "Combine both qualities; 2nd 6 = trap (1d12 dmg)" },
];
const MAGICKS = [
  { roll: 1, name: "Cursed",       effect: "Compelled to keep. Permanent −1 to damage rolls.",                            use: "Permanent"  },
  { roll: 2, name: "Clairvoyant",  effect: "Choose which party member takes damage rather than rolling.",                  use: "Permanent"  },
  { roll: 3, name: "Rejuvenation", effect: "Resurrect and fully heal a single party member.",                              use: "Single-Use" },
  { roll: 4, name: "Moonkissed",   effect: "In place of a successful attack, heal any member 5 hp — or fully heal party.", use: "Choose"     },
  { roll: 5, name: "Demonic",      effect: "Possesses one random party member; encountered as enemy immediately.",         use: "Permanent"  },
  { roll: 6, name: "Thorning",     effect: "+1 to damage permanently — or use once for +1 to any attack roll.",           use: "Choose"     },
  { roll: 7, name: "Fae Touched",  effect: "One enemy joins your party.",                                                  use: "Single-Use" },
  { roll: 8, name: "Death",        effect: "Instantly kills one enemy.",                                                   use: "Single-Use" },
];

const COMBAT_RESULTS = [
  { roll: 1, deals: "Enemy", takes: "Party", type: "Palpable Hit", effect: "Enemy deals double damage to party",   cls: "result-bad"      },
  { roll: 2, deals: "Enemy", takes: "Party", type: "Hit",          effect: "Enemy deals normal damage to party",   cls: "result-bad"      },
  { roll: 3, deals: "Enemy", takes: "Party", type: "Weak Hit",     effect: "Enemy deals half damage to party",     cls: "result-weakhit"  },
  { roll: 4, deals: "Both",  takes: "Both",  type: "Weak Hit",     effect: "Both deal half damage to each other",  cls: "result-both"     },
  { roll: 5, deals: "Party", takes: "Enemy", type: "Hit",          effect: "Party deals normal damage to enemy",   cls: "result-hit"      },
  { roll: 6, deals: "Party", takes: "Enemy", type: "Palpable Hit", effect: "Party deals double damage to enemy",   cls: "result-palpable" },
];
const EVASION_RESULTS = [
  { roll: 1, result: "Evasion fails",   detail: "Enemy hits the party — take damage, remain engaged." },
  { roll: 2, result: "Enemy follows",   detail: "Party escapes but enemy follows to the next room or hex." },
  { roll: 3, result: "Clean escape",    detail: "Party evades all enemies and traps but cannot retrieve any loot." },
  { roll: 4, result: "Perfect evasion", detail: "Party retrieves all loot and evades all enemies and traps." },
];

const HEX_TERRAIN = [
  { roll: 1, type: "Large Lake",   desc: "Cannot enter permanently. Return to last hex." },
  { roll: 2, type: "Quiet Forest", desc: "No encounter on first visit. Normal forest on return." },
  { roll: 3, type: "Clearing",     desc: "Always pass freely — no encounter roll needed." },
  { roll: 4, type: "Marsh",        desc: "Roll on Hexploring Encounters table." },
  { roll: 5, type: "Hills",        desc: "Roll on Hexploring Encounters table." },
  { roll: 6, type: "Forest",       desc: "Roll on Hexploring Encounters table." },
];
const HEX_ENCOUNTERS = [
  { roll: 1,  enc: "Thick of Mist",      effect: "Lost in the Fae — roll 1d4 years.",                              dur: "Passing"       },
  { roll: 2,  enc: "Creature",           effect: "Roll on Hexploring Creatures table.",                             dur: "Until Removed" },
  { roll: 3,  enc: "None",               effect: "A glimmer of something... but nothing after all.",                dur: "Passing"       },
  { roll: 4,  enc: "Creature",           effect: "Roll on Hexploring Creatures table.",                             dur: "Until Removed" },
  { roll: 5,  enc: "Friend",             effect: "Roll on the Friends table.",                                      dur: "Passing"       },
  { roll: 6,  enc: "Lost Noble",         effect: "Offers 100g for escort to nearest village. Level up available.",  dur: "Until Removed" },
  { roll: 7,  enc: "Traveling Tinker",   effect: "Buy/sell mundane loot. Offers escort trade. Level up available.", dur: "Until Removed" },
  { roll: 8,  enc: "Stone Portal",       effect: "Teleport up to 6 hex spaces.",                                   dur: "Permanent"     },
  { roll: 9,  enc: "Faerie Circle",      effect: "Fully heals the party each visit.",                               dur: "Permanent"     },
  { roll: 10, enc: "Dungeon + Creature", effect: "Roll Dungeon Entrance + Hexploring Creature. Entrance guarded.",  dur: "Permanent"     },
  { roll: 11, enc: "Dungeon + Creature", effect: "Same as 10.",                                                     dur: "Permanent"     },
  { roll: 12, enc: "Dungeon Entrance",   effect: "Roll on Dungeon Entrance table.",                                 dur: "Permanent"     },
];
const HEX_CREATURES = [
  { roll: 1,  name: "Deer",               hp: "—", dmg: "—",    special: "Always evades, always escapes." },
  { roll: 2,  name: "Sentient Vines",     hp: 20,  dmg: "1d4",  special: "Cannot be evaded." },
  { roll: 3,  name: "Treachery of Ravens",hp: 4,   dmg: "1d4",  special: "Roll 1d12 for number encountered." },
  { roll: 4,  name: "Poisonous Toad",     hp: 4,   dmg: "1d12", special: "If hit, lose 1 hp per hex/room until healed." },
  { roll: 5,  name: "Gargantuan Beetle",  hp: 24,  dmg: "1d12", special: "Deals +4 damage." },
  { roll: 6,  name: "Hill Giant",         hp: 36,  dmg: "1d12", special: "+1 damage. Won't attack/follow party with Giants." },
  { roll: 7,  name: "Pack of Wolves",     hp: 8,   dmg: "1d8",  special: "Roll 1d6 for number encountered." },
  { roll: 8,  name: "Fire Folk",          hp: 16,  dmg: "1d6",  special: "Won't attack Fae Folk parties. If hit, +1d4 dmg each hex until healed." },
  { roll: 9,  name: "Hostile Elf",        hp: 18,  dmg: "1d8",  special: "+1 dmg from metal weapons. Sets 1d12 trap on failed evasion. Won't follow Fae Folk." },
  { roll: 10, name: "Banshee",            hp: "—", dmg: "1d6",  special: "Invulnerable — cannot be damaged." },
  { roll: 11, name: "Roll Twice",         hp: "—", dmg: "—",    special: "Roll twice on this table." },
  { roll: 12, name: "Satyr",              hp: 16,  dmg: "—",    special: "On any enemy hit: offers food/drink, party falls asleep — Lost in Fae 1d6 years." },
];
const FRIENDS = [
  { roll: 1,  name: "Popplecrop Slink",   desc: "Robs party of all gold + best item. Advances 1 level per 100g stolen (round down). Always evades attacks." },
  { roll: 2,  name: "Wandering Merchant", desc: "Buys/sells mundane loot at listed prices." },
  { roll: 3,  name: "Wise Woman",         desc: "For 100g: reveals crown location 6 hexes away. First loot roll there is automatically a crown." },
  { roll: 4,  name: "Dying Adventurer",   desc: "With last breath shares a secret loot location. Next encounter = loot. Advance one level on retrieval." },
  { roll: 5,  name: "Thogwood Billiam",   desc: "Urges party to flee. Skip next encounter roll, or next door roll is automatically an exit." },
  { roll: 6,  name: "Gerhardus Zauber",   desc: "Scaly-skinned dwarf. Joins for one battle, auto-defeating next monster/creature." },
  { roll: 7,  name: "Renegade",           desc: "Joins for 50g. No level advancement. Roll new party member." },
  { roll: 8,  name: "New Party Member",   desc: "No level advancement. Roll a new party member." },
  { roll: 9,  name: "Phim Pham",          desc: "Shimmering tree-person. One plant folk joins with Fae Folk stats." },
  { roll: 10, name: "Ellas",              desc: "Fearsome Elf. Trains party one level for 50g or one bow." },
];
const DUNGEON_ENTRANCES = [
  { roll: 1, desc: "Pond reflection drags party into cavern beneath. Must enter immediately. Lost in Fae 1d6 years." },
  { roll: 2, desc: "Ground gives way into sinkhole. Each member takes 1d4 damage. Party can climb out." },
  { roll: 3, desc: "Ancient ruins surrounded by statues of ghoulish figures." },
  { roll: 4, desc: "An enormous tree with a hand-crafted door built into its trunk." },
  { roll: 5, desc: "A long-abandoned well with a rope ladder hanging down it." },
  { roll: 6, desc: "A boarded-up cave, barrier easily removed due to rot." },
];
const ROOM_SIZE = ["Claustrophobic","Small","Medium","Large"];
const ROOM_TYPE = ["Cavern","Corridor","Rectilinear","Round"];
const DOORS = [
  { roll: 1, result: "Dead End" }, { roll: 2, result: "Dead End" }, { roll: 3, result: "1 Door" },
  { roll: 4, result: "2 Doors" }, { roll: 5, result: "Stairs Down" },
  { roll: 6, result: "Roll Twice / Exit (re-roll; second 6 = safe exit)" },
];
const DELVING_ENCOUNTERS = [
  { roll: 1,  type: "Trap",              effect: "1d12 damage to a randomly rolled party member.", hasMonster: 0, hasLoot: false },
  { roll: 2,  type: "Trap",              effect: "1d12 damage to a randomly rolled party member.", hasMonster: 0, hasLoot: false },
  { roll: 3,  type: "None",              effect: "—",                                              hasMonster: 0, hasLoot: false },
  { roll: 4,  type: "None",              effect: "—",                                              hasMonster: 0, hasLoot: false },
  { roll: 5,  type: "2 Monsters",        effect: "Roll twice on Dungeon Monsters table.",          hasMonster: 2, hasLoot: false },
  { roll: 6,  type: "Monster",           effect: "Roll once on Dungeon Monsters table.",           hasMonster: 1, hasLoot: false },
  { roll: 7,  type: "2 Monsters + Loot", effect: "Roll twice on monsters; generate one loot item.",hasMonster: 2, hasLoot: true  },
  { roll: 8,  type: "1 Monster + Loot",  effect: "Roll once on monsters; generate one loot item.", hasMonster: 1, hasLoot: true  },
  { roll: 9,  type: "Loot + Trap",       effect: "Generate one trapped loot item.",                hasMonster: 0, hasLoot: true  },
  { roll: 10, type: "Monster + Friend",  effect: "Roll once on each of monsters and friends.",     hasMonster: 1, hasLoot: false },
  { roll: 11, type: "Loot",              effect: "Generate one loot item.",                        hasMonster: 0, hasLoot: true  },
  { roll: 12, type: "Secret Door",       effect: "Add one additional door to the room.",           hasMonster: 0, hasLoot: false },
];
const DUNGEON_MONSTERS = [
  { roll: 1,  name: "Skeleton",         hp: 10,  dmg: "1d4",  special: "Creates another skeleton on a Palpable Hit against the party." },
  { roll: 2,  name: "Goblin",           hp: 12,  dmg: "1d4",  special: "One additional goblin arrives each time an attack or evasion is rolled." },
  { roll: 3,  name: "Living Slime",     hp: 20,  dmg: "1d6",  special: "Cannot be evaded." },
  { roll: 4,  name: "Shade",            hp: "—", dmg: "1d8",  special: "Disappears when hit; party loses a level on a Palpable Hit." },
  { roll: 5,  name: "Ogre",             hp: 36,  dmg: "1d10", special: "Deals +2 damage." },
  { roll: 6,  name: "Two-headed Troll", hp: 40,  dmg: "1d12", special: "Can only be killed by a Palpable Hit." },
  { roll: 7,  name: "Cyclops",          hp: 48,  dmg: "1d12", special: "If attacked, all surviving party members die in one year." },
  { roll: 8,  name: "Stone Golem",      hp: 60,  dmg: "1d12", special: "Easily evaded — only fails evasion and looting on a 1." },
  { roll: 9,  name: "Zombie",           hp: 10,  dmg: "1d4",  special: "Any member dealt damage turns into a zombie on the next hex move." },
  { roll: 10, name: "Roll Twice",       hp: "—", dmg: "—",    special: "Roll twice on this table." },
  { roll: 11, name: "Roll Again ×3",    hp: "—", dmg: "—",    special: "Three of a single monster type." },
  { roll: 12, name: "Demon",            hp: 72,  dmg: "3d6",  special: "On a Palpable Hit against party: all are set aflame and die instantly." },
];

// ─── NAME GEN ──────────────────────────────────────────────────────────────
const PREFIXES = ["Aldric","Bram","Cael","Dorn","Edric","Fenn","Gael","Hadwin","Ivar","Jorn","Kael","Lorn","Maren","Nael","Oswin","Pell","Rael","Sorn","Thorn","Ulric","Vara","Wren","Aelith","Brynn","Corra","Dwyn","Elara","Fara","Gwen","Helm","Idris","Kira","Lyra","Mira","Nara","Oryn","Thea","Uma","Zara","Aldwyn","Caelith","Erryn","Fallow","Garvyn","Hilda","Isolde","Jorah","Kestrel","Liriel","Mordyn","Nessa"];
const SUFFIXES = ["stone","wood","vale","moor","wick","born","fell","mere","holm","ford","gate","bridge","haven","croft","shaw","heath","burn","glen","thorpe","ley","den","field","hull","bury","march","keep","watch","tarn","cross","hollow"];
const MIDDLES = ["of the","the","son of","daughter of",""];
const makeName = () => {
  const f = PREFIXES[Math.floor(Math.random() * PREFIXES.length)];
  const m = MIDDLES [Math.floor(Math.random() * MIDDLES.length)];
  const l = SUFFIXES[Math.floor(Math.random() * SUFFIXES.length)];
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  if (m === "")    return `${f} ${cap(l)}`;
  if (m === "the") return `${f} the ${cap(l)}`;
  return `${f} ${m} ${l}`;
};

// ─── HELPERS ───────────────────────────────────────────────────────────────
const roll = (sides) => Math.floor(Math.random() * sides) + 1;

const genLoot = () => {
  const itemR = roll(12);
  const item  = LOOT_ITEMS[itemR - 1];
  let qR      = roll(6);
  let qual    = LOOT_QUALITY[qR - 1];
  let qual2   = null; let isTrap = false; let magick = null; let weapon = null;
  if (qR === 6) { const r2 = roll(6); if (r2 === 6) { isTrap = true; qual2 = { name: "Trapped!" }; } else { qual2 = LOOT_QUALITY[r2 - 1]; } }
  if (qR === 5 || (qual2 && !isTrap && qual2.roll === 5)) magick = MAGICKS[roll(8) - 1];
  if (itemR === 6) weapon = WEAPONS[roll(6) - 1];
  const label = `${qual.name}${qual2 ? ` / ${qual2.name}` : ""} ${item.name}${isTrap ? " ⚠" : ""}${magick ? ` (${magick.name})` : ""}`;
  return { item, qual, qual2, isTrap, magick, weapon, label };
};

const genCharacter = () => {
  const archIdx = roll(4) - 1;
  const arch    = ARCHETYPES[archIdx];
  let weapon, weaponDie, weaponSides;
  if (arch.name === "Hermit") { weapon = "Staff"; weaponDie = "1d6"; weaponSides = 6; }
  else if (arch.name === "Fae Folk") { const fw = FAE_WEAPONS.find(w => w.rolls.includes(roll(6))); weapon = fw.name; weaponDie = fw.die; weaponSides = fw.sides; }
  else { const w = WEAPONS[roll(6) - 1]; weapon = w.name; weaponDie = w.die; weaponSides = w.sides; }
  const goldRoll = roll(4);
  const gold     = GOLD_TABLE[goldRoll - 1];
  const loot     = genLoot();
  const name     = makeName();
  const trapDmg  = (loot.isTrap && arch.name !== "Rogue") ? roll(12) : null;
  return { name, arch, weapon, weaponDie, weaponSides, gold, loot, trapDmg };
};

// ─── COMPONENTS ────────────────────────────────────────────────────────────

function RD({ value, label, effect, cls }) {
  return (
    <div style={{ textAlign: "center" }}>
      <span className="result-die">{value}</span>
      {label  && <span className={`result-label ${cls || ""}`}>{label}</span>}
      {effect && <p className="result-effect">{effect}</p>}
    </div>
  );
}

// ─── PARTY SHEET + GENERATOR ───────────────────────────────────────────────

const defaultMember = (id) => ({
  id, name: "", archetype: "Hermit", hp: 8, maxHp: 8, level: 0,
  weapon: "Staff", weaponDie: "1d6", weaponSides: 6,
  power: "Healing", weakness: "Pacifist",
  loot: [], lootInput: "", dead: false,
});

function PartySheet({ members, setMembers, gold, setGold, year, setYear }) {
  const [preview, setPreview] = useState(null);

  const upd = (id, field, val) =>
    setMembers(ms => ms.map(m => m.id === id ? { ...m, [field]: val } : m));

  const adjHp = (id, delta) =>
    setMembers(ms => ms.map(m => {
      if (m.id !== id) return m;
      const hp = Math.max(0, Math.min(m.maxHp, m.hp + delta));
      return { ...m, hp, dead: hp <= 0 };
    }));

  const changeArch = (id, arch) => {
    const a = ARCHETYPES.find(a => a.name === arch);
    if (!a) return;
    setMembers(ms => ms.map(m => {
      if (m.id !== id) return m;
      const baseHp = a.hp + m.level;
      return { ...m, archetype: arch, hp: baseHp, maxHp: baseHp, power: a.power, weakness: a.weakness,
        weapon:      arch === "Hermit" ? "Staff" : arch === "Fae Folk" ? "Bow"  : m.weapon,
        weaponDie:   arch === "Hermit" ? "1d6"   : arch === "Fae Folk" ? "1d8"  : m.weaponDie,
        weaponSides: arch === "Hermit" ? 6        : arch === "Fae Folk" ? 8      : m.weaponSides,
      };
    }));
  };

  const addLoot = (id) =>
    setMembers(ms => ms.map(m => {
      if (m.id !== id || !m.lootInput.trim()) return m;
      return { ...m, loot: [...m.loot, m.lootInput.trim()], lootInput: "" };
    }));

  const hpPct = (m) => m.maxHp > 0 ? (m.hp / m.maxHp) * 100 : 0;
  const hpCls = (m) => { const p = hpPct(m); if (p <= 0) return ""; if (p >= 60) return "healthy"; if (p >= 30) return "wounded"; return ""; };

  const acceptGen = () => {
    if (!preview) return;
    const nextId = Math.max(...members.map(m => m.id), 0) + 1;
    const lootStr = preview.loot.label + (preview.trapDmg ? ` [dealt ${preview.trapDmg} dmg]` : preview.arch.name === "Rogue" && preview.loot.isTrap ? " [Rogue disabled]" : "");
    setMembers(ms => [...ms, {
      id: nextId, name: preview.name, archetype: preview.arch.name,
      hp: preview.arch.hp, maxHp: preview.arch.hp, level: 0,
      weapon: preview.weapon, weaponDie: preview.weaponDie, weaponSides: preview.weaponSides,
      power: preview.arch.power, weakness: preview.arch.weakness,
      loot: [lootStr], lootInput: "", dead: false,
    }]);
    setGold(g => g + preview.gold);
    setPreview(null);
  };

  return (
    <div>
      <div className="panel">
        <div className="party-header">
          <span className="sec-title" style={{ marginBottom: 0 }}>Party Sheet</span>
          <div className="party-meta">
            <div className="meta-field">
              <label>Gold (g)</label>
              <input type="number" inputMode="numeric" min="0" value={gold} onChange={e => setGold(+e.target.value)} />
            </div>
            <div className="meta-field">
              <label>Year</label>
              <input type="number" inputMode="numeric" min="0" max="12" value={year} onChange={e => setYear(+e.target.value)} />
              <span style={{ fontSize: 20, color: year >= 10 ? "var(--blood)" : "var(--mid)", marginLeft: 4, fontStyle: "italic" }}>
                {year >= 12 ? "⚠ LOST" : `/ 12`}
              </span>
            </div>
            <button className="dice-btn small secondary" onClick={() => setMembers(ms => ms.map(m => ({ ...m, hp: m.maxHp, dead: false })))}>
              Full Heal All
            </button>
          </div>
        </div>

        {/* ── Generator strip ── */}
        <div className="gen-strip">
          <span className="gen-strip-label">Generate adventurer:</span>
          <button className="dice-btn gen-btn" onClick={() => setPreview(genCharacter())}>⚄ Roll</button>
          {preview && <>
            <button className="dice-btn accept-btn" onClick={acceptGen}>✓ Add to Party</button>
            <button className="dice-btn ghost small" onClick={() => setPreview(null)}>Discard</button>
          </>}
        </div>

        {/* ── Preview ── */}
        {preview && (
          <div className="gen-result-inline">
            <span className="gen-name-inline">{preview.name}</span>
            <div style={{ fontSize: 18, color: "var(--parch3)", fontStyle: "italic", marginBottom: 8 }}>— {preview.arch.name} —</div>
            <div className="gen-row">
              <div className="gen-field"><span>HP</span><strong>{preview.arch.hp}</strong></div>
              <div className="gen-field"><span>Weapon</span><strong>{preview.weapon} ({preview.weaponDie})</strong></div>
              <div className="gen-field"><span>Gold</span><strong style={{ color: "var(--goldlt)" }}>{preview.gold}g</strong></div>
              <div className="gen-field"><span>Power</span><strong style={{ color: "#90d090" }}>{preview.arch.power}</strong></div>
              <div className="gen-field"><span>Weakness</span><strong style={{ color: "#e06060" }}>{preview.arch.weakness}</strong></div>
              <div className="gen-field" style={{ flexBasis: "100%" }}>
                <span>Starting Loot</span>
                <strong style={{ color: preview.loot.isTrap ? "#e06060" : "var(--goldlt)" }}>{preview.loot.label}</strong>
                {preview.loot.isTrap && <span style={{ color: "#e06060", fontSize: 18, marginLeft: 8 }}>
                  {preview.arch.name === "Rogue" ? "→ Rogue auto-disables trap!" : `→ Trap deals ${preview.trapDmg} damage!`}
                </span>}
              </div>
              {preview.loot.magick && (
                <div className="gen-field" style={{ flexBasis: "100%" }}>
                  <span>Magick</span>
                  <strong style={{ color: "#c090e0" }}>{preview.loot.magick.name}: {preview.loot.magick.effect}</strong>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── Member cards ── */}
        <div className="party-grid">
          {members.map(m => (
            <div key={m.id} className={`member-card ${m.dead ? "dead" : ""}`}>
              <div style={{ display:"flex", alignItems:"center", gap:4, marginBottom:10, borderBottom:"1px dashed var(--border)", minWidth:0, overflow:"hidden" }}>
                <div
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={e => upd(m.id, "name", e.currentTarget.textContent)}
                  data-placeholder="Name thy adventurer…"
                  style={{
                    fontFamily:"'IM Fell English', serif",
                    fontWeight:"bold",
                    fontSize:"16px",
                    background:"transparent",
                    border:"none",
                    padding:"4px",
                    color:"var(--ink)",
                    flex:"1 1 0",
                    minWidth:0,
                    overflow:"hidden",
                    textOverflow:"ellipsis",
                    whiteSpace:"nowrap",
                    outline:"none",
                    cursor:"text",
                    lineHeight:"1.4",
                  }}
                >{m.name}</div>
                <span style={{ fontFamily:"'Cinzel', serif", fontSize:16, color:"var(--blood)", flexShrink:0, paddingLeft:4, lineHeight:1 }}>{m.archetype[0]}</span>
                {m.dead && <span className="status-tag tag-dead">Dead</span>}
              </div>
              <div className="hp-row">
                <div className="hp-bar-wrap">
                  <div className={`hp-bar-fill ${hpCls(m)}`} style={{ width: `${hpPct(m)}%` }} />
                </div>
                <span className="hp-num">{m.hp} / {m.maxHp} hp</span>
              </div>
              <div className="hp-controls" style={{ marginBottom: 10 }}>
                <button className="hp-adj-btn" onClick={() => adjHp(m.id, -1)}>−</button>
                <button className="hp-adj-btn" onClick={() => adjHp(m.id, 1)}>+</button>
                <button className="dice-btn ghost small" style={{ marginLeft: 4 }}
                  onClick={() => { upd(m.id, "hp", m.maxHp); upd(m.id, "dead", false); }}>Heal</button>
                <button className="dice-btn ghost small"
                  onClick={() => { upd(m.id, "hp", 0); upd(m.id, "dead", true); }}>Kill</button>
              </div>

              <div className="field-row">
                <div className="field-group" style={{ minWidth:0, flex:"1 1 0", overflow:"hidden" }}>
                  <label>Archetype</label>
                  <select value={m.archetype} onChange={e => changeArch(m.id, e.target.value)}
                    style={{ width:"100%", textOverflow:"ellipsis", overflow:"hidden" }}>
                    {ARCHETYPES.map(a => <option key={a.name}>{a.name}</option>)}
                  </select>
                </div>
                <div className="field-group" style={{ maxWidth: 90, minWidth: 70 }}>
                  <label>Level</label>
                  <input type="number" inputMode="numeric" min="0" max="20" value={m.level}
                    onChange={e => {
                      const lv = +e.target.value;
                      const arch = ARCHETYPES.find(a => a.name === m.archetype);
                      const newMax = arch ? arch.hp + lv : m.maxHp;
                      upd(m.id, "level", lv);
                      upd(m.id, "maxHp", newMax);
                      upd(m.id, "hp", Math.min(m.hp, newMax));
                    }}
                    style={{ width: "100%" }} />
                </div>
                <div className="field-group" style={{ maxWidth: 90, minWidth: 70 }}>
                  <label>Max HP</label>
                  <input type="number" inputMode="numeric" min="1" value={m.maxHp}
                    onChange={e => upd(m.id, "maxHp", +e.target.value)} style={{ width: "100%" }} />
                </div>
              </div>

              <div className="field-row">
                <div className="field-group">
                  <label>Weapon</label>
                  <select value={m.weapon}
                    onChange={e => {
                      const w = WEAPONS.find(x => x.name === e.target.value);
                      upd(m.id, "weapon", e.target.value);
                      if (w) { upd(m.id, "weaponDie", w.die); upd(m.id, "weaponSides", w.sides); }
                    }}>
                    {WEAPONS.map(w => <option key={w.name}>{w.name}</option>)}
                  </select>
                </div>
                <div className="field-group" style={{ maxWidth: 76 }}>
                  <label>Die</label>
                  <input type="text" value={m.weaponDie}
                    onChange={e => upd(m.id, "weaponDie", e.target.value)} style={{ width: "100%" }} />
                </div>
              </div>

              <div style={{ fontSize: 18, color: "var(--mid)", marginBottom: 8, fontStyle: "italic", lineHeight: 1.6 }}>
                <strong style={{ color: "var(--blood)" }}>Power:</strong> {m.power}<br />
                <strong style={{ color: "var(--blood)" }}>Weakness:</strong> {m.weakness}
              </div>

              <div className="loot-list">
                <label>Loot</label>
                {m.loot.map((l, i) => (
                  <div key={i} className="loot-item">
                    <button className="loot-del"
                      onClick={() => setMembers(ms => ms.map(x => x.id !== m.id ? x : { ...x, loot: x.loot.filter((_, j) => j !== i) }))}>×</button>
                    <span>{l}</span>
                  </div>
                ))}
                <div className="loot-add">
                  <input type="text" placeholder="Add loot…" value={m.lootInput}
                    onChange={e => upd(m.id, "lootInput", e.target.value)}
                    onKeyDown={e => e.key === "Enter" && addLoot(m.id)} />
                  <button className="dice-btn ghost small" onClick={() => addLoot(m.id)}>+</button>
                </div>
              </div>
              <div className="member-controls">
                <button className="dice-btn ghost small"
                  onClick={() => setMembers(ms => ms.filter(x => x.id !== m.id))}>Remove</button>
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 16, display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button className="dice-btn secondary" onClick={() => {
            const nextId = Math.max(...members.map(m => m.id), 0) + 1;
            setMembers(ms => [...ms, defaultMember(nextId)]);
          }}>+ Blank Member</button>
          <button className="dice-btn ghost" onClick={() => { setYear(y => Math.min(12, y + 1)); setMembers([]); }}>
            New Party (Year +1)
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── COMBAT TAB ────────────────────────────────────────────────────────────

function CombatTab({ members, houseRules }) {
  const [combatResult,  setCombatResult]  = useState(null);
  const [evasionResult, setEvasionResult] = useState(null);
  const [damageResult,  setDamageResult]  = useState(null);
  const [targetResult,  setTargetResult]  = useState(null);
  const [intention,     setIntention]     = useState("none");
  const [battleCry,     setBattleCry]     = useState("none");

  const living = members.filter(m => !m.dead);

  const rollCombat = () => {
    let r1 = roll(6), applied = [], finalRoll = r1;
    if (houseRules && battleCry === "Fae Folk") {
      const r2 = roll(6); finalRoll = Math.max(r1, r2);
      applied.push(`Fae Folk re-roll: ${r1} vs ${r2}, kept ${finalRoll}`);
    }
    let displayRoll = finalRoll;
    if (houseRules && intention !== "none") {
      if (intention === "Strike Hard"   && finalRoll === 5) { applied.push("Strike Hard: 5 → 6 (Palpable Hit)"); displayRoll = 6; }
      if (intention === "Hold the Line" && finalRoll <= 2)  { applied.push(`Hold the Line: ${finalRoll} → 3 (Weak Hit)`); displayRoll = 3; }
      if (intention === "Fight Dirty"   && finalRoll === 4) { applied.push("Fight Dirty: 4 → 5 (Party Hit only)"); displayRoll = 5; }
      if (intention === "Fight Dirty"   && finalRoll === 1) { applied.push("Fight Dirty on 1: enemy damage TRIPLED"); }
    }
    const res = COMBAT_RESULTS[displayRoll - 1];
    setCombatResult({ roll: r1, displayRoll, result: res, applied });
    setEvasionResult(null);
  };

  const rollEvasion = () => {
    const r1 = roll(4);
    setEvasionResult({ roll: r1, result: EVASION_RESULTS[r1 - 1] });
    setCombatResult(null);
  };

  const rollDmg = () => {
    if (living.length === 0) return;
    const isRogue = houseRules && battleCry === "Rogue";
    const isGiantCry = houseRules && battleCry === "Giant";
    let total = 0; let parts = [];

    living.forEach(m => {
      const sides = m.weaponSides || parseInt(m.weaponDie.replace(/\D/g,"")) || 6;
      let rolled;
      if (isRogue) {
        const a = roll(sides), b = roll(sides); rolled = Math.max(a, b);
        parts.push(`${m.name || m.archetype}:${m.weaponDie}(${a}↔${b}→${rolled})+${m.level}${m.archetype==="Giant"?"+1BF":""}`);
      } else {
        rolled = roll(sides);
        parts.push(`${m.name || m.archetype}:${m.weaponDie}(${rolled})+${m.level}${m.archetype==="Giant"?"+1BF":""}`);
      }
      total += rolled + m.level + (m.archetype === "Giant" ? 1 : 0);
    });

    if (isGiantCry) {
      const giant = living.find(m => m.archetype === "Giant");
      if (giant) {
        const sides = giant.weaponSides || 10;
        const extra = roll(sides);
        parts.push(`CRUSH!+${extra}`);
        total += extra;
      }
    }
    setDamageResult({ total, parts: parts.join(" | "), palpable: total * 2, half: Math.floor(total / 2) });
  };

  const rollTarget = () => {
    if (living.length === 0) { setTargetResult({ name: "No living members", note: "" }); return; }
    const t = living[Math.floor(Math.random() * living.length)];
    setTargetResult({ name: t.name || `(${t.archetype})`, note: `${t.hp}/${t.maxHp} hp remaining` });
  };

  return (
    <div>
      {houseRules && (
        <div className="panel" style={{ marginBottom: 16 }}>
          <div className="sec-title">House Rules: Intentions & Battle Cries</div>
          <div className="flex-row">
            <div className="field-group">
              <label>Combat Intention</label>
              <select value={intention} onChange={e => setIntention(e.target.value)}>
                <option value="none">— None —</option>
                <option value="Strike Hard">Strike Hard (5→Palpable)</option>
                <option value="Hold the Line">Hold the Line (1-2→Weak)</option>
                <option value="Fight Dirty">Fight Dirty (4→Party only; 1=×3)</option>
              </select>
            </div>
            <div className="field-group">
              <label>Battle Cry</label>
              <select value={battleCry} onChange={e => setBattleCry(e.target.value)}>
                <option value="none">— None —</option>
                <option value="Hermit">Hermit: "Stand Firm!" (1-2→3)</option>
                <option value="Rogue">Rogue: "I Know a Weakness" (roll dmg ×2)</option>
                <option value="Fae Folk">Fae Folk: "Spirits Guide Us" (re-roll)</option>
                <option value="Giant">Giant: "CRUSH" (+weapon die on hit)</option>
              </select>
            </div>
          </div>
        </div>
      )}

      <div className="roll-section">
        {/* Combat */}
        <div className="roll-card">
          <div className="roll-card-title">Combat Roll (1d6)</div>
          <button className="dice-btn" onClick={rollCombat} style={{ width: "100%" }}>⚔ Roll Combat</button>
          {combatResult && (
            <div style={{ marginTop: 10 }}>
              <RD
                value={combatResult.displayRoll !== combatResult.roll ? `${combatResult.roll}→${combatResult.displayRoll}` : combatResult.roll}
                label={combatResult.result.type} effect={combatResult.result.effect} cls={combatResult.result.cls}
              />
              {combatResult.applied.length > 0 && (
                <div style={{ fontSize: 18, color: "#c9a227", textAlign: "center", marginTop: 6, fontStyle: "italic" }}>
                  {combatResult.applied.map((a, i) => <div key={i}>{a}</div>)}
                </div>
              )}
              {combatResult.displayRoll >= 5 && <div style={{ fontSize: 18, color: "#90d090", textAlign: "center", marginTop: 4, fontStyle: "italic" }}>✦ Roll party damage →</div>}
              {combatResult.displayRoll <= 2  && <div style={{ fontSize: 18, color: "#e06060", textAlign: "center", marginTop: 4, fontStyle: "italic" }}>✦ Roll enemy damage & target member →</div>}
            </div>
          )}
        </div>

        {/* Evasion */}
        <div className="roll-card">
          <div className="roll-card-title">Evasion Roll (1d4)</div>
          <button className="dice-btn secondary" onClick={rollEvasion} style={{ width: "100%" }}>🏃 Roll Evasion</button>
          {evasionResult && (
            <div style={{ marginTop: 10 }}>
              <RD value={evasionResult.roll} label={evasionResult.result.result} effect={evasionResult.result.detail}
                cls={evasionResult.roll >= 3 ? "result-hit" : evasionResult.roll === 2 ? "result-weakhit" : "result-bad"} />
            </div>
          )}
        </div>

        {/* Damage — auto-pulled from party */}
        <div className="roll-card" style={{ textAlign: "left" }}>
          <div className="roll-card-title" style={{ textAlign: "center" }}>Party Damage Roll</div>
          {living.length > 0 ? (
            <div style={{ fontSize: 18, color: "var(--mid)", marginBottom: 10, lineHeight: 1.7 }}>
              {living.map(m => (
                <div key={m.id}>
                  <strong style={{ color: "var(--blood)" }}>{m.name || m.archetype}:</strong>{" "}
                  {m.weaponDie} + {m.level} lvl{m.archetype === "Giant" ? " +1 BF" : ""}
                </div>
              ))}
            </div>
          ) : (
            <div style={{ fontSize: 18, color: "var(--mid)", fontStyle: "italic", marginBottom: 10 }}>No living party members.</div>
          )}
          <button className="dice-btn" onClick={rollDmg} style={{ width: "100%" }}>🎲 Roll All Damage</button>
          {damageResult && (
            <div className="result-box" style={{ marginTop: 10, textAlign: "center" }}>
              <span className="result-die" style={{ fontSize: 62 }}>{damageResult.total}</span>
              <span className="result-label result-palpable">normal damage</span>
              <p className="result-effect">
                ×2 Palpable = <strong style={{ color: "#e8a030" }}>{damageResult.palpable}</strong>
                &nbsp;|&nbsp;
                ½ Weak = <strong style={{ color: "#d0c880" }}>{damageResult.half}</strong>
              </p>
              <p style={{ fontSize: 17, color: "var(--parch3)", marginTop: 8, fontStyle: "italic", wordBreak: "break-word", lineHeight: 1.5 }}>
                {damageResult.parts}
              </p>
            </div>
          )}
        </div>

        {/* Target — pulls living names */}
        <div className="roll-card">
          <div className="roll-card-title">Target Party Member</div>
          {living.length > 0 ? (
            <div style={{ fontSize: 18, color: "var(--mid)", marginBottom: 10, lineHeight: 1.8, textAlign: "left" }}>
              {living.map((m, i) => <div key={m.id}>{i + 1}. {m.name || `(${m.archetype})`} — {m.hp} hp</div>)}
            </div>
          ) : (
            <div style={{ fontSize: 18, color: "var(--mid)", fontStyle: "italic", marginBottom: 10 }}>No living members.</div>
          )}
          <button className="dice-btn secondary" onClick={rollTarget} style={{ width: "100%" }}>🎯 Roll Target</button>
          {targetResult && (
            <div className="result-box" style={{ marginTop: 10, textAlign: "center" }}>
              <span style={{ fontFamily: "'Cinzel', serif", fontSize: 36, color: "#e06060", display: "block" }}>
                {targetResult.name}
              </span>
              <span style={{ fontSize: 18, color: "var(--parch3)", fontStyle: "italic" }}>{targetResult.note}</span>
            </div>
          )}
        </div>
      </div>

      <div className="panel">
        <div className="sec-title">Combat Results Reference</div>
        <table className="ref-table">
          <thead><tr><th>d6</th><th>Deals</th><th>Takes</th><th>Type</th><th>Effect</th></tr></thead>
          <tbody>
            {COMBAT_RESULTS.map(r => (
              <tr key={r.roll}>
                <td>{r.roll}</td><td>{r.deals}</td><td>{r.takes}</td>
                <td><strong className={r.cls}>{r.type}</strong></td>
                <td>{r.effect}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="note">Successful Attack = deals damage while taking none (rolls 5–6 only).</p>
      </div>
    </div>
  );
}

// ─── HEXPLORING TAB ────────────────────────────────────────────────────────

function HexploringTab() {
  const [results, setResults] = useState({});
  const setR = (key, r1, item) => setResults(p => ({ ...p, [key]: { roll: r1, item } }));

  return (
    <div>
      <div className="roll-section">
        {[
          { key: "terrain",  label: "Hex Terrain",      emoji: "🗺", fn: () => { const r=roll(6);  setR("terrain",  r, HEX_TERRAIN[r-1]); } },
          { key: "encounter",label: "Hex Encounter",     emoji: "⚡", fn: () => { const r=roll(12); setR("encounter",r, HEX_ENCOUNTERS[r-1]); } },
          { key: "creature", label: "Hex Creature",      emoji: "🐉", fn: () => { const r=roll(12); setR("creature", r, HEX_CREATURES[r-1]); } },
          { key: "friend",   label: "Friend",            emoji: "🤝", fn: () => { const r=roll(10); setR("friend",   r, FRIENDS[r-1]); } },
          { key: "entrance", label: "Dungeon Entrance",  emoji: "🚪", fn: () => { const r=roll(6);  setR("entrance", r, DUNGEON_ENTRANCES[r-1]); } },
          { key: "fae",      label: "Lost in Fae (yrs)", emoji: "🌙", fn: () => setResults(p => ({ ...p, fae: { roll: roll(4), item: null } })) },
        ].map(({ key, label, emoji, fn }) => (
          <div key={key} className="roll-card">
            <div className="roll-card-title">{label}</div>
            <button className="dice-btn" onClick={fn} style={{ width: "100%" }}>{emoji} Roll</button>
            {results[key] && (
              <div className="result-box" style={{ marginTop: 8 }}>
                <strong style={{ color: "var(--goldlt)", fontSize: 21 }}>
                  {key === "fae" ? `${results[key].roll} year${results[key].roll !== 1 ? "s" : ""} lost` : `[${results[key].roll}]`}
                </strong>
                {results[key].item && <>
                  {" "}<strong style={{ fontSize: 21 }}>{results[key].item.type || results[key].item.name || results[key].item.enc}</strong>
                  <br />
                  <span style={{ color: "var(--parch3)", fontSize: 18 }}>{results[key].item.desc || results[key].item.effect || results[key].item.special || ""}</span>
                </>}
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="panel"><div className="sec-title">Hex Terrain</div><ST data={HEX_TERRAIN} cols={["roll","type","desc"]} /></div>
      <div className="panel"><div className="sec-title">Hexploring Encounters</div><p className="note mb-8">Roll 1d6 revisited hexes. Roll 1d12 new hexes.</p><ST data={HEX_ENCOUNTERS} cols={["roll","enc","effect","dur"]} /></div>
      <div className="panel"><div className="sec-title">Hexploring Creatures</div><ST data={HEX_CREATURES} cols={["roll","name","hp","dmg","special"]} /></div>
      <div className="panel"><div className="sec-title">Friends</div><ST data={FRIENDS} cols={["roll","name","desc"]} /></div>
      <div className="panel"><div className="sec-title">Dungeon Entrances</div><ST data={DUNGEON_ENTRANCES} cols={["roll","desc"]} /></div>
    </div>
  );
}

// ─── DELVING TAB ───────────────────────────────────────────────────────────

function DelvingTab() {
  const [results, setResults] = useState({});
  const setR = (key, r1, item) => setResults(p => ({ ...p, [key]: { roll: r1, item } }));

  const rollRoom = () => {
    const sR = roll(4), tR = roll(4), dR = roll(6), eR = roll(12);
    const enc = DELVING_ENCOUNTERS[eR - 1];

    // Auto-generate monster and loot names
    let monsters = [];
    if (enc.hasMonster > 0) {
      for (let i = 0; i < enc.hasMonster; i++) monsters.push(DUNGEON_MONSTERS[roll(12) - 1].name);
    }
    let lootLabel = null;
    if (enc.hasLoot) lootLabel = genLoot().label;

    // Also check for friend
    let friendName = null;
    if (enc.type === "Monster + Friend") friendName = FRIENDS[roll(10) - 1].name;

    setResults(p => ({
      ...p,
      room: { size: ROOM_SIZE[sR-1], type: ROOM_TYPE[tR-1], door: DOORS[dR-1], enc, monsters, lootLabel, friendName }
    }));
  };

  // Build inline summary for title
  const roomSummaryParts = [];
  if (results.room) {
    if (results.room.monsters.length > 0) roomSummaryParts.push(results.room.monsters.join(", "));
    if (results.room.lootLabel) roomSummaryParts.push(results.room.lootLabel);
    if (results.room.friendName) roomSummaryParts.push(`Friend: ${results.room.friendName}`);
  }

  return (
    <div>
      <div className="panel">
        <div className="sec-title">
          Generate Room
          {roomSummaryParts.length > 0 && (
            <span style={{ fontFamily: "'IM Fell English', serif", fontSize: 21, color: "var(--goldlt)", fontStyle: "italic", marginLeft: 10, fontWeight: "normal" }}>
              ({roomSummaryParts.join(" · ")})
            </span>
          )}
        </div>
        <button className="dice-btn" onClick={rollRoom}>🏚 Roll Full Room</button>
        {results.room && (
          <div className="result-box" style={{ marginTop: 12 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 10 }}>
              {[
                ["Size", results.room.size, "var(--goldlt)"],
                ["Type", results.room.type, "var(--goldlt)"],
                ["Doors", results.room.door.result, "var(--goldlt)"],
              ].map(([label, val, color]) => (
                <div key={label}>
                  <span style={{ color: "var(--parch3)", fontSize: 17 }}>{label}</span><br />
                  <strong style={{ color, fontSize: 23 }}>{val}</strong>
                </div>
              ))}
              <div>
                <span style={{ color: "var(--parch3)", fontSize: 17 }}>Encounter</span><br />
                <strong style={{ color: results.room.enc.type === "None" ? "#90d090" : "#e8a030", fontSize: 23 }}>
                  {results.room.enc.type}
                </strong>
                {results.room.monsters.length > 0 && (
                  <span style={{ color: "var(--parch3)", fontSize: 18 }}> ({results.room.monsters.join(", ")})</span>
                )}
                {results.room.lootLabel && (
                  <span style={{ color: "#c9a227", fontSize: 18 }}> + Loot: {results.room.lootLabel}</span>
                )}
                {results.room.friendName && (
                  <span style={{ color: "#90d090", fontSize: 18 }}> + Friend: {results.room.friendName}</span>
                )}
              </div>
            </div>
            <p style={{ fontSize: 20, fontStyle: "italic", color: "var(--parch3)" }}>{results.room.enc.effect}</p>
          </div>
        )}
      </div>

      <div className="roll-section">
        {[
          { key: "enc",     label: "Delving Encounter", emoji: "⚡", fn: () => { const r=roll(12); setR("enc",r,DELVING_ENCOUNTERS[r-1]); } },
          { key: "monster", label: "Dungeon Monster",   emoji: "👹", fn: () => { const r=roll(12); setR("monster",r,DUNGEON_MONSTERS[r-1]); } },
          { key: "size",    label: "Room Size",          emoji: "📐", fn: () => { const r=roll(4);  setR("size",r,{name:ROOM_SIZE[r-1]}); } },
          { key: "type",    label: "Room Type",          emoji: "🏛",  fn: () => { const r=roll(4);  setR("type",r,{name:ROOM_TYPE[r-1]}); } },
          { key: "door",    label: "Doors",              emoji: "🚪", fn: () => { const r=roll(6);  setR("door",r,DOORS[r-1]); } },
        ].map(({ key, label, emoji, fn }) => (
          <div key={key} className="roll-card">
            <div className="roll-card-title">{label}</div>
            <button className="dice-btn secondary" onClick={fn} style={{ width: "100%" }}>{emoji} Roll</button>
            {results[key] && (
              <div className="result-box" style={{ marginTop: 8 }}>
                <strong style={{ color: "var(--goldlt)", fontSize: 21 }}>[{results[key].roll}]</strong>{" "}
                <strong style={{ fontSize: 21 }}>{results[key].item?.name || results[key].item?.type || results[key].item?.result}</strong>
                {results[key].item?.effect  && <><br /><span style={{ color: "var(--parch3)", fontSize: 18 }}>{results[key].item.effect}</span></>}
                {results[key].item?.special && <><br /><span style={{ color: "var(--parch3)", fontSize: 18 }}>{results[key].item.special}</span></>}
                {results[key].item?.hp !== undefined && <><br /><span style={{ color: "#90d090", fontSize: 18 }}>HP: {results[key].item.hp} | DMG: {results[key].item.dmg}</span></>}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="panel">
        <div className="sec-title">Dungeon Monsters</div>
        <table className="ref-table">
          <thead><tr><th>d12</th><th>Monster</th><th>HP</th><th>DMG</th><th>Special</th></tr></thead>
          <tbody>{DUNGEON_MONSTERS.map(m => (
            <tr key={m.roll}><td>{m.roll}</td><td><strong>{m.name}</strong></td><td>{m.hp}</td><td>{m.dmg}</td><td style={{ fontSize: 18 }}>{m.special}</td></tr>
          ))}</tbody>
        </table>
      </div>
      <div className="panel"><div className="sec-title">Delving Encounters</div><ST data={DELVING_ENCOUNTERS} cols={["roll","type","effect"]} /></div>
    </div>
  );
}

// ─── LOOT TAB ──────────────────────────────────────────────────────────────

function LootTab() {
  const [loot, setLoot] = useState(null);
  return (
    <div>
      <div className="panel">
        <div className="sec-title">Loot Generator</div>
        <button className="dice-btn" onClick={() => setLoot(genLoot())} style={{ marginBottom: 14 }}>💎 Generate Loot</button>
        {loot && (
          <div className="result-box">
            <span style={{ fontFamily: "'Cinzel', serif", fontSize: 34, color: "var(--goldlt)", display: "block", marginBottom: 6 }}>{loot.label}</span>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 14, fontSize: 20 }}>
              <div><span style={{ color: "var(--parch3)", fontSize: 17 }}>Quality</span><br /><strong>{loot.qual.name}</strong> — {loot.qual.effect}</div>
              {loot.qual2 && <div><span style={{ color: "var(--parch3)", fontSize: 17 }}>Second Quality</span><br /><strong style={{ color: loot.isTrap ? "#e06060" : "var(--goldlt)" }}>{loot.qual2.name}</strong></div>}
              {loot.weapon && <div><span style={{ color: "var(--parch3)", fontSize: 17 }}>Weapon</span><br /><strong>{loot.weapon.name} ({loot.weapon.die})</strong></div>}
              {loot.magick && <div style={{ flexBasis: "100%" }}><span style={{ color: "var(--parch3)", fontSize: 17 }}>Magick Power</span><br /><strong style={{ color: "#c090e0" }}>{loot.magick.name}:</strong> {loot.magick.effect} <span style={{ color: "#9070b0", fontSize: 17 }}>[{loot.magick.use}]</span></div>}
              {loot.isTrap && <div style={{ flexBasis: "100%", color: "#e06060" }}><strong>⚠ Trapped:</strong> 1d12 damage on retrieval — needs a Rogue to disable!</div>}
            </div>
          </div>
        )}
      </div>
      <div className="panel"><div className="sec-title">Loot Items</div><ST data={LOOT_ITEMS} cols={["roll","name","value","note"]} /></div>
      <div className="panel"><div className="sec-title">Loot Quality</div><ST data={LOOT_QUALITY} cols={["roll","name","effect"]} /></div>
      <div className="panel">
        <div className="sec-title">Magick Powers</div>
        <table className="ref-table">
          <thead><tr><th>d8</th><th>Power</th><th>Effect</th><th>Use</th></tr></thead>
          <tbody>{MAGICKS.map(m => (
            <tr key={m.roll}><td>{m.roll}</td><td><strong style={{ color: "#9060c0" }}>{m.name}</strong></td><td style={{ fontSize: 18 }}>{m.effect}</td><td style={{ fontSize: 17, fontStyle: "italic" }}>{m.use}</td></tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  );
}

// ─── CASTLE TAB ────────────────────────────────────────────────────────────

function CastleTab() {
  const [skeletons, setSkeletons] = useState(null);
  const [room,      setRoom]      = useState(0);
  const [mode,      setMode]      = useState("standard");
  const dieSides   = mode === "standard" ? 6 : mode === "sword" ? 8 : mode === "flail" ? 10 : 12;
  const maxRoom    = dieSides;
  const isThroneRoom = room >= maxRoom;

  return (
    <div>
      <div className="panel">
        <div className="sec-title">The Sunken Castle of the South</div>
        <div className="flex-row" style={{ marginBottom: 16 }}>
          <div className="field-group">
            <label>Difficulty Mode</label>
            <select value={mode} onChange={e => { setMode(e.target.value); setRoom(0); setSkeletons(null); }}>
              <option value="standard">Standard (1d6 skeletons, Room 6)</option>
              <option value="sword">Sword Mode (1d8 skeletons, Room 8)</option>
              <option value="flail">Flail Mode (1d10 skeletons, Room 10)</option>
              <option value="axe">Axe Mode (1d12 skeletons, Room 12)</option>
            </select>
          </div>
          <div className="field-group">
            <label>Current Room</label>
            <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
              <button className="hp-adj-btn" onClick={() => setRoom(r => Math.max(0, r - 1))}>−</button>
              <strong style={{ fontSize: 29, color: isThroneRoom ? "var(--blood)" : "var(--ink)", minWidth: 36, textAlign: "center" }}>{room}</strong>
              <button className="hp-adj-btn" onClick={() => setRoom(r => Math.min(maxRoom, r + 1))}>+</button>
              <span style={{ fontSize: 20, fontStyle: "italic", color: "var(--mid)" }}>/ {maxRoom}</span>
            </div>
          </div>
        </div>
        {isThroneRoom ? (
          <div className="result-box" style={{ borderColor: "var(--blood)", marginBottom: 14 }}>
            <div style={{ textAlign: "center" }}>
              <span style={{ fontFamily: "'Cinzel', serif", fontSize: 44, color: "#e06060", display: "block" }}>Throne Room</span>
              <span style={{ color: "var(--parch2)", fontStyle: "italic", fontSize: 22 }}>The Lich King awaits his coronation.</span>
            </div>
          </div>
        ) : (
          <div style={{ marginBottom: 14 }}>
            <button className="dice-btn" onClick={() => setSkeletons(roll(dieSides))} style={{ marginBottom: 10 }}>
              💀 Roll Skeletons in Room
            </button>
            {skeletons !== null && (
              <div className="result-box">
                <RD value={skeletons} label={`${skeletons} skeleton${skeletons !== 1 ? "s" : ""} lurk here`} cls="result-bad" />
              </div>
            )}
          </div>
        )}
        <div className="panel" style={{ background: "var(--dark)", border: "1px solid var(--border)" }}>
          <div style={{ color: "var(--parch)", fontSize: 21, lineHeight: 1.8 }}>
            <strong style={{ color: "var(--goldlt)", fontFamily: "'IM Fell English SC', serif", letterSpacing: 1, fontSize: 22 }}>Castle Rules</strong>
            <ul style={{ marginLeft: 20, marginTop: 8, color: "var(--parch2)" }}>
              <li>All rooms contain 1d{dieSides} skeletons except the throne room.</li>
              <li>Re-roll dead-ends/exits to ensure at least {maxRoom} rooms exist.</li>
              <li>The Lich King has no HP and deals no standard damage.</li>
              <li>Lich King attacks = instant deathtouch to one random party member.</li>
              <li>Immune to all magick except magick crowns.</li>
            </ul>
            <strong style={{ color: "var(--goldlt)", fontFamily: "'IM Fell English SC', serif", letterSpacing: 1, fontSize: 22, marginTop: 14, display: "block" }}>Crowning the Lich King</strong>
            <ul style={{ marginLeft: 20, marginTop: 8, color: "var(--parch2)" }}>
              <li><strong style={{ color: "#90d090" }}>Combat roll 5 or 6</strong> — successful attack, place the crown.</li>
              <li><strong style={{ color: "#90d090" }}>Evasion roll of 4</strong> — perfect evasion, crown placed uncontested.</li>
              <li>Giants cannot successfully crown (Slow weakness).</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── SIMPLE TABLE ──────────────────────────────────────────────────────────

function ST({ data, cols }) {
  const H = { roll:"#", type:"Type", desc:"Description", enc:"Encounter", effect:"Effect", dur:"Duration", name:"Name", special:"Special", hp:"HP", dmg:"DMG", result:"Result", value:"Value", note:"Note", die:"Die" };
  return (
    <table className="ref-table">
      <thead><tr>{cols.map(c => <th key={c}>{H[c] || c}</th>)}</tr></thead>
      <tbody>{data.map((row, i) => (
        <tr key={i}>{cols.map(c => (
          <td key={c} style={["special","desc","effect","detail","note"].includes(c) ? { fontSize: 18 } : {}}>{row[c] ?? "—"}</td>
        ))}</tr>
      ))}</tbody>
    </table>
  );
}

// ─── APP ───────────────────────────────────────────────────────────────────

const TABS = [
  { id: "party",  label: "Party & Generator" },
  { id: "combat", label: "Combat" },
  { id: "hex",    label: "Hexploring" },
  { id: "delve",  label: "Delving" },
  { id: "loot",   label: "Loot" },
  { id: "castle", label: "Sunken Castle" },
];

export default function App() {
  const [tab,        setTab]        = useState("party");
  const [houseRules, setHouseRules] = useState(false);
  const [members,    setMembers]    = useState([defaultMember(1), defaultMember(2)]);
  const [gold,       setGold]       = useState(0);
  const [year,       setYear]       = useState(0);

  return (
    <>
      <style>{CSS}</style>
      <div id="root">
        <header className="app-header">
          <div className="app-title">Twelve Years</div>
          <div className="app-subtitle">Companion App — Second Edition</div>
          <div className="header-rule" />
        </header>

        <nav className="tab-bar">
          {TABS.map(t => (
            <button key={t.id} className={`tab-btn ${tab === t.id ? "active" : ""}`} onClick={() => setTab(t.id)}>
              {t.label}
            </button>
          ))}
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", padding: "0 10px", gap: 8, minHeight: 44, flexShrink: 0 }}>
            <input type="checkbox" id="hr" checked={houseRules} onChange={e => setHouseRules(e.target.checked)}
              style={{ width: 20, height: 20, cursor: "pointer", flexShrink: 0 }} />
            <label htmlFor="hr" style={{ fontSize: 17, letterSpacing: 1, color: houseRules ? "var(--goldlt)" : "var(--parch3)", cursor: "pointer", margin: 0, userSelect: "none", WebkitUserSelect: "none", whiteSpace: "nowrap" }}>
              HOUSE RULES
            </label>
          </div>
        </nav>

        <main className="app-main">
          {tab === "party"  && <PartySheet members={members} setMembers={setMembers} gold={gold} setGold={setGold} year={year} setYear={setYear} />}
          {tab === "combat" && <CombatTab  members={members} houseRules={houseRules} />}
          {tab === "hex"    && <HexploringTab />}
          {tab === "delve"  && <DelvingTab />}
          {tab === "loot"   && <LootTab />}
          {tab === "castle" && <CastleTab />}
        </main>
      </div>
    </>
  );
}
