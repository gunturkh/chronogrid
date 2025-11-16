import type { ClockHandPosition } from '../types';

// 9 rows x 15 columns grid (135 clocks)
// Each digit is ~3 columns wide but uses multiple rows/cols for thickness
// Background: 8:40 (240°), Active: opposing hands for visibility

type GridPattern = ClockHandPosition[][];

const pos = (hourAngle: number, minuteAngle: number): ClockHandPosition => ({
  hourAngle,
  minuteAngle,
});

// Neutral: 8:40 position
const n = (): ClockHandPosition => pos(240, 240);

// Line directions - hands point opposite for thick lines
const H = (): ClockHandPosition => pos(90, 270);  // Horizontal
const V = (): ClockHandPosition => pos(0, 180);   // Vertical

// Based on reference image 11:08:
// Digits are thicker, with internal structure

const digit6x3: Record<number, ClockHandPosition[][]> = {
  // 0: Rectangle with vertical line in middle
  0: [
    [pos(180, 90), H(), pos(180, 270)],
    [V(), pos(180, 180), V()],  // All three create thick vertical bars
    [V(), V(), V()],
    [V(), V(), V()],
    [V(), pos(0, 0), V()],
    [pos(90, 0), H(), pos(270, 0)],
  ],
  // 1: Inverted T shape (wide base, narrow top)
  1: [
    [pos(180, 90), H(), pos(180, 270)],  // Top - shifted right
    [pos(0, 90), pos(270, 180), V()],  // Stem
    [n(), V(), V()],
    [n(), V(), V()],
    [n(), V(), V()],  // Wide base
    [n(), pos(0, 90), pos(270, 0)],  // Wide base
  ],
  // 2: S-like pattern with curves
  2: [
    [pos(180, 90), H(), pos(180, 270)],
    [pos(0, 90), pos(180, 270), V()],
    [pos(90, 180), pos(0, 270), V()],
    [V(), pos(90, 180), pos(0, 270)],
    [V(), pos(0, 90), pos(180, 270)],
    [pos(0, 90), H(), pos(270, 0)],
  ],
  // 3: Right-aligned with curves
  3: [
    [pos(180, 90), H(), pos(180, 270)],
    [pos(0, 90), pos(270, 180), V()],
    [pos(90, 180), pos(0, 270), V()],
    [pos(0, 90), pos(270, 180), V()],
    [pos(180, 90), pos(270, 0), V()],
    [pos(0, 90), H(), pos(270, 0)],
  ],
  // 4: Two verticals with bridge
  4: [
    [pos(180, 90), pos(180, 180), pos(180, 270)],
    [V(), pos(180, 180), V()],
    [V(), pos(0, 150), pos(0, 180)],
    [pos(0, 90), pos(270, 30), V()],
    [n(), pos(0, 180), V()],
    [n(), pos(0, 90), pos(270, 0)],
  ],
  // 5: Reverse S with curves
  5: [
    [pos(180, 90), H(), pos(180, 270)],
    [V(), pos(90, 180), pos(0, 270)],
    [V(), pos(0, 90), pos(180, 270)],
    [pos(0, 90), pos(180, 270), V()],
    [pos(90, 180), pos(0, 270), V()],
    [pos(0, 90), H(), pos(270, 0)],
  ],
  // 6: Like 5 with bottom closed
  6: [
    [pos(180, 90), H(), pos(180, 270)],
    [V(), pos(180, 90), pos(0, 270)],
    [V(), pos(0, 90), pos(180, 270)],
    [V(), pos(180, 180), V()],
    [V(), pos(0, 0), V()],
    [pos(0, 90), H(), pos(270, 0)],
  ],
  // 7: Top bar with right vertical
  7: [
    [pos(180, 90), H(), pos(180, 270)],
    [V(), pos(210, 180), V()],
    [pos(0, 45), V(), V()],
    [n(), V(), V()],
    [n(), V(), V()],
    [n(), pos(0, 90), pos(270, 0)],
  ],
  // 8: Like 0 but with middle horizontal creating "notches"
  8: [
    [pos(180, 90), H(), pos(180, 270)],
    [V(), pos(180, 180), V()],
    [pos(0, 150), pos(0, 0), pos(0, 210)],  // Middle notch
    [pos(180, 30), pos(180, 180), pos(180, 330)],
    [V(), pos(0, 0), V()],
    [pos(0, 90), H(), pos(272, 0)],
  ],
  // 9: Like 8 but open bottom left
  9: [
    [pos(180, 90), H(), pos(180, 270)],
    [V(), pos(180, 180), V()],
    [V(), pos(0, 0), V()],  // Middle notch
    [pos(0, 90), pos(180, 270), V()],
    [pos(90, 180), pos(0, 270), V()],
    [pos(0, 90), H(), pos(270, 0)],
  ],
};

export const generateCompactTimeGrid = (hours: number, minutes: number): GridPattern => {
  const grid: GridPattern = [];

  // Fill with neutral 8:40
  for (let row = 0; row < 9; row++) {
    grid[row] = [];
    for (let col = 0; col < 15; col++) {
      grid[row][col] = n();
    }
  }

  const h1 = Math.floor(hours / 10);
  const h2 = hours % 10;
  const m1 = Math.floor(minutes / 10);
  const m2 = minutes % 10;

  // Digits are 6 rows tall, centered vertically
  // Start at row 1 (leaving row 0 and row 7-8 as spacing)
  const startRow = 1;

  // Layout with spacing:
  // Col 0: left spacing
  // Cols 1-3: h1 (digit 1)
  // Col 4: spacing
  // Cols 5-7: h2 (digit 2)
  // Col 8: spacing (colon area)
  // Cols 9-11: m1 (digit 3)
  // Col 12: spacing
  // Cols 13-15: would be m2, but we only have 15 cols (0-14)

  // Adjusted layout for 15 columns:
  // Col 0: spacing
  // Cols 1-3: h1
  // Cols 4-6: h2
  // Col 7: colon
  // Cols 8-10: m1
  // Cols 11-13: m2
  // Col 14: spacing

  placeDigit(grid, startRow, 1, h1);
  placeDigit(grid, startRow, 4, h2);
  placeDigit(grid, startRow, 8, m1);
  placeDigit(grid, startRow, 11, m2);

  // Colon at column 7
  grid[startRow + 2][7] = n();
  grid[startRow + 4][7] = n();

  return grid;
};

function placeDigit(grid: GridPattern, startRow: number, startCol: number, digit: number) {
  const pattern = digit6x3[digit];
  for (let row = 0; row < 6; row++) {  // Changed from 5 to 6 rows
    for (let col = 0; col < 3; col++) {
      if (startRow + row < grid.length && startCol + col < grid[0].length) {
        grid[startRow + row][startCol + col] = pattern[row][col];
      }
    }
  }
}

export const getDigitPattern = (digit: number): ClockHandPosition[][] => {
  return digit6x3[digit] || digit6x3[0];
};
