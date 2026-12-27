/**
 * AlgoRecall 2.0 - CSS Integrity & Parity Verifier
 * Verifies css/styles.css brace balance, non-emptiness, and key selectors across modular files.
 * Note: css/styles.css is canonical; modular css/*.css fragments are historical references
 * (do NOT blindly concatenate them until they are cleanly re-sliced on rule boundaries).
 */

const fs = require('fs');
const path = require('path');

const CSS_DIR = path.join(__dirname, '..', 'css');
const MASTER_FILE = path.join(CSS_DIR, 'styles.css');

const MODULAR_FILES = [
  'tokens.css',
  'base.css',
  'layout.css',
  'components.css',
  'views.css'
];

function checkBraceBalance(cssText) {
  let depth = 0;
  let minDepth = 0;
  let line = 1;
  let firstNegativeLine = -1;
  let inComment = false;
  for (let i = 0; i < cssText.length; i++) {
    const ch = cssText[i];
    const next = cssText[i + 1];
    if (ch === '\n') line++;
    if (!inComment && ch === '/' && next === '*') { inComment = true; i++; continue; }
    if (inComment && ch === '*' && next === '/') { inComment = false; i++; continue; }
    if (inComment) continue;
    if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth < minDepth) {
        minDepth = depth;
        firstNegativeLine = line;
      }
    }
  }
  return { depth, minDepth, firstNegativeLine };
}

function verifyParity() {
  if (!fs.existsSync(MASTER_FILE)) {
    throw new Error('css/styles.css not found');
  }
  const masterContent = fs.readFileSync(MASTER_FILE, 'utf8');
  const balance = checkBraceBalance(masterContent);
  if (balance.depth !== 0 || balance.minDepth !== 0) {
    throw new Error(`css/styles.css has unbalanced braces (finalDepth=${balance.depth}, minDepth=${balance.minDepth}, line=${balance.firstNegativeLine})`);
  }

  for (const mod of MODULAR_FILES) {
    const modPath = path.join(CSS_DIR, mod);
    if (!fs.existsSync(modPath)) {
      throw new Error(`Modular CSS file missing: ${mod}`);
    }
    const modContent = fs.readFileSync(modPath, 'utf8');
    if (modContent.trim().length === 0) {
      throw new Error(`Modular CSS file empty: ${mod}`);
    }
  }

  // Verify key selector presence across both master and modular files
  const sampleSelectors = [
    { selector: ':root', file: 'tokens.css' },
    { selector: '--bg-main', file: 'tokens.css' },
    { selector: 'body', file: 'base.css' },
    { selector: '.app-container', file: 'layout.css' },
    { selector: '.btn-primary', file: 'components.css' },
    { selector: '.dashboard-overview-grid', file: 'views.css' },
    { selector: '.mock-cockpit-bar', file: 'views.css' },
    { selector: '.analytics-stat-card', file: 'views.css' },
    { selector: '.standalone-subview', file: 'views.css' },
    { selector: '.rev-summary-card', file: 'views.css' },
    { selector: '.dash-consistency-section', file: 'views.css' },
    { selector: '.heatmap-monthly', file: 'views.css' },
    { selector: '.dash-forest-wrap', file: 'views.css' },
    { selector: '.header-roadmap-btn', file: 'layout.css' }
  ];

  for (const sample of sampleSelectors) {
    if (!masterContent.includes(sample.selector)) {
      throw new Error(`Master stylesheet missing selector: ${sample.selector}`);
    }
    const modContent = fs.readFileSync(path.join(CSS_DIR, sample.file), 'utf8');
    if (!modContent.includes(sample.selector)) {
      throw new Error(`Modular file ${sample.file} missing selector: ${sample.selector}`);
    }
  }

  return true;
}

if (require.main === module) {
  try {
    verifyParity();
    console.log('✓ CSS Parity & Brace Balance Verified: css/styles.css is intact and synchronized.');
  } catch (err) {
    console.error('✗ CSS Parity Failure:', err.message);
    process.exit(1);
  }
}

module.exports = { verifyParity, checkBraceBalance, MODULAR_FILES };
