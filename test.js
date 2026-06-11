const { generatePalette, formatColors, hexToRgb, rgbToHsl, hslToRgb, rgbToHex } = require('./index.js');

// Test color conversion functions
console.log('Testing color conversions...');

// Test HEX to RGB
const rgb = hexToRgb('#3498db');
console.assert(rgb.r === 52 && rgb.g === 152 && rgb.b === 219, 'HEX to RGB conversion failed');

// Test RGB to HEX
const hex = rgbToHex(52, 152, 219);
console.assert(hex === '#3498db', 'RGB to HEX conversion failed');

// Test RGB to HSL
const hsl = rgbToHsl(52, 152, 219);
console.assert(hsl.h === 204 && hsl.s === 70 && hsl.l === 53, 'RGB to HSL conversion failed');

// Test HSL to RGB
const rgbFromHsl = hslToRgb(204, 70, 53);
console.assert(Math.abs(rgbFromHsl.r - 52) <= 1 && Math.abs(rgbFromHsl.g - 152) <= 1 && Math.abs(rgbFromHsl.b - 219) <= 1, 'HSL to RGB conversion failed');

console.log('✓ Color conversion tests passed');

// Test palette generation
console.log('\nTesting palette generation...');

const complementary = generatePalette('#3498db', 'complementary');
console.assert(complementary.length === 2, 'Complementary palette should have 2 colors');

const triadic = generatePalette('#3498db', 'triadic');
console.assert(triadic.length === 3, 'Triadic palette should have 3 colors');

const tetradic = generatePalette('#3498db', 'tetradic');
console.assert(tetradic.length === 4, 'Tetradic palette should have 4 colors');

const analogous = generatePalette('#3498db', 'analogous');
console.assert(analogous.length === 3, 'Analogous palette should have 3 colors');

const monochromatic = generatePalette('#3498db', 'monochromatic');
console.assert(monochromatic.length >= 2, 'Monochromatic palette should have at least 2 colors');

console.log('✓ Palette generation tests passed');

// Test formatting
console.log('\nTesting output formatting...');

const cssOutput = formatColors(complementary, 'css');
console.assert(cssOutput.includes('--color-1'), 'CSS format should include CSS variables');

const scssOutput = formatColors(complementary, 'scss');
console.assert(scssOutput.includes('$color-1'), 'SCSS format should include SCSS variables');

const jsonOutput = formatColors(complementary, 'json');
console.assert(JSON.parse(jsonOutput).length === 2, 'JSON format should be valid JSON');

console.log('✓ Output formatting tests passed');

console.log('\n✅ All tests passed!');
