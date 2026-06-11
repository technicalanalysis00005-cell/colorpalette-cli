# 🎨 ColorPalette CLI

A command-line tool for generating beautiful color palettes for developers and designers.

## Features

- Generate harmonious color palettes from a base color
- Multiple palette types: complementary, analogous, triadic, tetradic, monochromatic
- Export to multiple formats: HEX, RGB, HSL, CSS variables
- Preview colors in the terminal with ANSI colors
- Generate random palettes for inspiration
- Copy-paste ready output formats

## Installation

```bash
npm install -g colorpalette-cli
```

Or run directly with npx:

```bash
npx colorpalette-cli generate "#3498db"
```

## Usage

### Generate a palette from a base color

```bash
colorpalette generate "#3498db"
```

### Specify palette type

```bash
colorpalette generate "#3498db" --type complementary
colorpalette generate "#3498db" --type analogous
colorpalette generate "#3498db" --type triadic
colorpalette generate "#3498db" --type tetradic
colorpalette generate "#3498db" --type monochromatic
```

### Export formats

```bash
# Export as CSS variables
colorpalette generate "#3498db" --format css

# Export as JSON
colorpalette generate "#3498db" --format json

# Export as SCSS variables
colorpalette generate "#3498db" --format scss
```

### Generate random palette

```bash
colorpalette random --type triadic
```

## Examples

### Complementary Palette
```bash
$ colorpalette generate "#3498db" --type complementary

🎨 Complementary Palette from #3498db

  ██████  #3498db  rgb(52, 152, 219)   hsl(204, 70%, 53%)
  ██████  #db7934  rgb(219, 121, 52)   hsl(24, 70%, 53%)

CSS Variables:
--color-primary: #3498db;
--color-complement: #db7934;
```

### Triadic Palette
```bash
$ colorpalette generate "#e74c3c" --type triadic

🎨 Triadic Palette from #e74c3c

  ██████  #e74c3c  rgb(231, 76, 60)    hsl(6, 78%, 57%)
  ██████  #3ce74c  rgb(60, 231, 76)    hsl(126, 78%, 57%)
  ██████  #4c3ce7  rgb(76, 60, 231)    hsl(246, 78%, 57%)
```

## Color Theory

The tool implements classic color theory relationships:

- **Complementary**: Colors opposite on the color wheel (180° apart)
- **Analogous**: Adjacent colors on the wheel (30° apart)
- **Triadic**: Three evenly-spaced colors (120° apart)
- **Tetradic**: Four colors forming a rectangle (90° and 180°)
- **Monochromatic**: Variations in lightness/saturation of one hue

## API

You can also use it programmatically:

```javascript
const { generatePalette, formatColors } = require('colorpalette-cli');

const palette = generatePalette('#3498db', 'triadic');
const css = formatColors(palette, 'css');
console.log(css);
```

## License

MIT License - feel free to use in your projects!

## Contributing

Pull requests welcome! See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

---

Made with ❤️ for developers and designers
