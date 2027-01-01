const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'omr-sheet.html'), 'utf8');

test('question booklet serial has ten printable boxes in the OMR sheet', () => {
    const sheet = html.match(/<article\b[^>]*id="omr-sheet"[\s\S]*?<\/article>/)?.[0];
    assert.ok(sheet, 'OMR sheet must exist');
    const grid = sheet.match(/Question Booklet Serial Number\)<svg\b[^>]*class="booklet-serial-grid"[\s\S]*?<\/svg>/)?.[0];
    assert.ok(grid, 'Serial grid must appear directly below its label');
    assert.equal((grid.match(/<rect\b/g) || []).length, 10);
    assert.match(grid, /stroke="black"/);
    assert.match(html, /@media print\s*\{[^}]*\.sheet \.booklet-serial-grid\s*\{[^}]*display:block!important/);
});
