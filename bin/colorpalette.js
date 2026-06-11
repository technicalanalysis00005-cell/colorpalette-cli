#!/usr/bin/env node

const { generatePalette, formatColors } = require('../index.js');

const args = process.argv.slice(2);
const command = args[0];

function printHelp() {
  console.log(`
🎨 ColorPalette CLI - Generate beautiful color palettes

Usage:
  colorpalette generate <color> [options]
  colorpalette random [options]
  colorpalette help

Commands:
  generate <color>  Generate palette from a base color (hex format)
  random            Generate random palette
  help              Show this help message

Options:
  --type <type>     Palette type: complementary, analogous, triadic, tetradic, monochromatic
                    (default: complementary)
  --format <fmt>    Output format: terminal, css, scss, json
                    (default: terminal)

Examples:
  colorpalette generate "#3498db"
  colorpalette generate "#e74c3c" --type triadic
  colorpalette generate "#2ecc71" --format css
  colorpalette random --type analogous
`);
}

function parseArgs(args) {
  const options = {
    type: 'complementary',
    format: 'terminal'
  };

  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--type' && args[i + 1]) {
      options.type = args[i + 1];
      i++;
    } else if (args[i] === '--format' && args[i + 1]) {
      options.format = args[i + 1];
      i++;
    }
  }

  return options;
}

function randomColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

function main() {
  if (!command || command === 'help') {
    printHelp();
    return;
  }

  try {
    let baseColor;
    const options = parseArgs(args.slice(1));

    if (command === 'generate') {
      baseColor = args[1];
      if (!baseColor) {
        console.error('❌ Error: Base color required\n');
        printHelp();
        process.exit(1);
      }

      // Validate hex format
      if (!/^#?[0-9A-Fa-f]{6}$/.test(baseColor)) {
        console.error('❌ Error: Invalid hex color format. Use #RRGGBB format');
        process.exit(1);
      }

      if (!baseColor.startsWith('#')) {
        baseColor = '#' + baseColor;
      }

    } else if (command === 'random') {
      baseColor = randomColor();
      console.log(`🎲 Random base color: ${baseColor}\n`);
    } else {
      console.error(`❌ Error: Unknown command: ${command}\n`);
      printHelp();
      process.exit(1);
    }

    // Generate palette
    const palette = generatePalette(baseColor, options.type);
    const output = formatColors(palette, options.format);

    // Print output
    if (options.format === 'terminal') {
      const typeNames = {
        complementary: 'Complementary',
        analogous: 'Analogous',
        triadic: 'Triadic',
        tetradic: 'Tetradic',
        monochromatic: 'Monochromatic'
      };
      console.log(`🎨 ${typeNames[options.type]} Palette from ${baseColor}\n`);
      console.log(output);
      console.log('');
    } else {
      console.log(output);
    }

  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
    process.exit(1);
  }
}

main();
