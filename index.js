/**
 * Color conversion and manipulation utilities
 */

/**
 * Convert HEX color to RGB
 * @param {string} hex - Hex color code (e.g., "#3498db")
 * @returns {Object} RGB values {r, g, b}
 */
function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
}

/**
 * Convert RGB to HEX
 * @param {number} r - Red (0-255)
 * @param {number} g - Green (0-255)
 * @param {number} b - Blue (0-255)
 * @returns {string} Hex color code
 */
function rgbToHex(r, g, b) {
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

/**
 * Convert RGB to HSL
 * @param {number} r - Red (0-255)
 * @param {number} g - Green (0-255)
 * @param {number} b - Blue (0-255)
 * @returns {Object} HSL values {h, s, l}
 */
function rgbToHsl(r, g, b) {
  r /= 255;
  g /= 255;
  b /= 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;

  if (max === min) {
    h = s = 0; // achromatic
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100)
  };
}

/**
 * Convert HSL to RGB
 * @param {number} h - Hue (0-360)
 * @param {number} s - Saturation (0-100)
 * @param {number} l - Lightness (0-100)
 * @returns {Object} RGB values {r, g, b}
 */
function hslToRgb(h, s, l) {
  h /= 360;
  s /= 100;
  l /= 100;

  let r, g, b;

  if (s === 0) {
    r = g = b = l; // achromatic
  } else {
    const hue2rgb = (p, q, t) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1/6) return p + (q - p) * 6 * t;
      if (t < 1/2) return q;
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
      return p;
    };

    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;

    r = hue2rgb(p, q, h + 1/3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1/3);
  }

  return {
    r: Math.round(r * 255),
    g: Math.round(g * 255),
    b: Math.round(b * 255)
  };
}

/**
 * Generate color palette based on color theory
 * @param {string} baseColor - Base hex color
 * @param {string} type - Palette type (complementary, analogous, triadic, tetradic, monochromatic)
 * @returns {Array} Array of color objects
 */
function generatePalette(baseColor, type = 'complementary') {
  const rgb = hexToRgb(baseColor);
  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
  const colors = [];

  // Always include base color
  colors.push({
    hex: baseColor.toLowerCase(),
    rgb: rgb,
    hsl: hsl
  });

  switch (type) {
    case 'complementary':
      // Opposite on color wheel (180°)
      const compHsl = { ...hsl, h: (hsl.h + 180) % 360 };
      const compRgb = hslToRgb(compHsl.h, compHsl.s, compHsl.l);
      colors.push({
        hex: rgbToHex(compRgb.r, compRgb.g, compRgb.b),
        rgb: compRgb,
        hsl: compHsl
      });
      break;

    case 'analogous':
      // Adjacent colors (±30°)
      for (let offset of [-30, 30]) {
        const anaHsl = { ...hsl, h: (hsl.h + offset + 360) % 360 };
        const anaRgb = hslToRgb(anaHsl.h, anaHsl.s, anaHsl.l);
        colors.push({
          hex: rgbToHex(anaRgb.r, anaRgb.g, anaRgb.b),
          rgb: anaRgb,
          hsl: anaHsl
        });
      }
      break;

    case 'triadic':
      // Three evenly-spaced colors (120°)
      for (let offset of [120, 240]) {
        const triHsl = { ...hsl, h: (hsl.h + offset) % 360 };
        const triRgb = hslToRgb(triHsl.h, triHsl.s, triHsl.l);
        colors.push({
          hex: rgbToHex(triRgb.r, triRgb.g, triRgb.b),
          rgb: triRgb,
          hsl: triHsl
        });
      }
      break;

    case 'tetradic':
      // Four colors forming a rectangle (60°, 180°, 240°)
      for (let offset of [60, 180, 240]) {
        const tetHsl = { ...hsl, h: (hsl.h + offset) % 360 };
        const tetRgb = hslToRgb(tetHsl.h, tetHsl.s, tetHsl.l);
        colors.push({
          hex: rgbToHex(tetRgb.r, tetRgb.g, tetRgb.b),
          rgb: tetRgb,
          hsl: tetHsl
        });
      }
      break;

    case 'monochromatic':
      // Variations in lightness
      for (let lightness of [30, 50, 70, 90]) {
        if (lightness === hsl.l) continue;
        const monoHsl = { ...hsl, l: lightness };
        const monoRgb = hslToRgb(monoHsl.h, monoHsl.s, monoHsl.l);
        colors.push({
          hex: rgbToHex(monoRgb.r, monoRgb.g, monoRgb.b),
          rgb: monoRgb,
          hsl: monoHsl
        });
      }
      break;

    default:
      throw new Error(`Unknown palette type: ${type}`);
  }

  return colors;
}

/**
 * Format colors for output
 * @param {Array} colors - Array of color objects
 * @param {string} format - Output format (css, json, scss, terminal)
 * @returns {string} Formatted output
 */
function formatColors(colors, format = 'terminal') {
  switch (format) {
    case 'css':
      return colors.map((c, i) => `  --color-${i + 1}: ${c.hex};`).join('\n');
    
    case 'scss':
      return colors.map((c, i) => `$color-${i + 1}: ${c.hex};`).join('\n');
    
    case 'json':
      return JSON.stringify(colors, null, 2);
    
    case 'terminal':
    default:
      return colors.map(c => {
        const ansiCode = rgbToAnsi(c.rgb.r, c.rgb.g, c.rgb.b);
        return `  \x1b[48;5;${ansiCode}m      \x1b[0m  ${c.hex}  rgb(${c.rgb.r}, ${c.rgb.g}, ${c.rgb.b})   hsl(${c.hsl.h}, ${c.hsl.s}%, ${c.hsl.l}%)`;
      }).join('\n');
  }
}

/**
 * Convert RGB to ANSI 256 color code (approximate)
 */
function rgbToAnsi(r, g, b) {
  // Use 216-color cube (16-231)
  const rIndex = Math.round(r / 255 * 5);
  const gIndex = Math.round(g / 255 * 5);
  const bIndex = Math.round(b / 255 * 5);
  return 16 + (36 * rIndex) + (6 * gIndex) + bIndex;
}

module.exports = {
  hexToRgb,
  rgbToHex,
  rgbToHsl,
  hslToRgb,
  generatePalette,
  formatColors
};
