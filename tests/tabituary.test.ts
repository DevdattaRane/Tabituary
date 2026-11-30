import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  getFunerals,
  getMemorial,
  newDraft,
  saveDraft,
  complete,
  visit,
  getTabs,
  closeTab,
  elegy,
  coffins,
  allowed,
  prices
} from '../data.ts';

test('Data Model & Lifecycle: Funeral Draft & Pricing', () => {
  const draft = newDraft();
  assert.ok(draft.id, 'Draft has an id');
  assert.ok(draft.graveId.startsWith('TB-'), 'Grave ID follows TB- format');
  assert.equal(draft.status, 'draft', 'Status begins as draft');
  assert.equal(prices.economy, 0, 'Economy price is ₹0');
  assert.equal(prices.premium, 499, 'Premium Gold is ₹499');
  assert.equal(prices.enterprise, 4999, 'Enterprise is ₹4,999');
});

test('Coffin Selection: Verification of Packages', () => {
  assert.deepEqual(allowed.economy, ['cardboard'], 'Economy allows only cardboard');
  assert.ok(allowed.premium.includes('gold'), 'Premium includes gold coffin');
  assert.equal(allowed.enterprise.length, 4, 'Enterprise includes all 4 coffins');
});

test('Eulogy Generator: Deterministic & Personalized', () => {
  const draft = newDraft();
  draft.title = 'Learn Python in 10 Hours';
  draft.ageValue = 183;
  draft.ageUnit = 'days';
  draft.estimatedRamMB = 247;
  draft.causeOfDeath = 'Academic procrastination';
  draft.lastWords = 'I thought you would come back.';
  draft.tone = 'Emotional';

  const generated = elegy(draft);
  assert.ok(generated.includes('Learn Python in 10 Hours'), 'Eulogy mentions title');
  assert.ok(generated.includes('183 days'), 'Eulogy mentions lifespan');
  assert.ok(generated.includes('247 MB'), 'Eulogy mentions RAM');
  assert.ok(generated.includes('academic procrastination'), 'Eulogy mentions cause of death');
});

test('Simulated Browser Tabs & Casualty Flow', () => {
  const tabs = getTabs();
  assert.ok(tabs.length >= 8, 'Sample tabs exist');
  const first = tabs[0];
  closeTab(first.id, 'test-funeral');
  const updated = getTabs().find(t => t.id === first.id);
  assert.equal(updated?.status, 'closed', 'Tab status transitions to closed');
});

test('Memorial Interactions & Respects Counter', () => {
  const draft = newDraft();
  saveDraft(draft);
  const memInitial = getMemorial(draft.id);
  assert.equal(memInitial.respects, 0);

  visit(draft.id, 'respects');
  visit(draft.id, 'flowers');
  visit(draft.id, 'candles');
  
  const memAfter = getMemorial(draft.id);
  assert.equal(memAfter.respects, 1, 'Respect count incremented');
  assert.equal(memAfter.flowers, 1, 'Flowers count incremented');
  assert.equal(memAfter.candles, 1, 'Candles count incremented');
});

test('Audio Assets Verification: Exact Filenames & Existence', () => {
  const publicAudioDir = path.resolve(process.cwd(), 'public/audio');
  assert.ok(fs.existsSync(publicAudioDir), 'public/audio directory exists');

  const requiredFiles = [
    'Crowd crying - sound effect #paracetamolsounds.mp3',
    'star-wars-death.mp3',
    '🥀 Funeral (Free Music) - MEMORIAL DAY by Alex Productions 🇮🇹.mp3'
  ];

  for (const filename of requiredFiles) {
    const filePath = path.join(publicAudioDir, filename);
    assert.ok(fs.existsSync(filePath), `Audio file exists: ${filename}`);
    const stats = fs.statSync(filePath);
    assert.ok(stats.size > 0, `Audio file has content: ${filename}`);
  }
});
