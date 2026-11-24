// SPDX-License-Identifier: Apache-2.0
import type { Bit } from "./api.js";

/**
 * Rotates 8bit value `x` by `n` bits to the left.
 *
 * @param x - value
 * @param n - rotation step
 */
export const rotateLeft8 = (x: number, n: Bit) => {
	n &= 0x07;
	x &= 0xff;
	return ((x << n) | (x >>> (8 - n))) & 0xff;
};

/**
 * Rotates 16bit value `x` by `n` bits to the left.
 *
 * @param x - value
 * @param n - rotation step
 */
export const rotateLeft16 = (x: number, n: Bit) => {
	n &= 0x0f;
	x &= 0xffff;
	return ((x << n) | (x >>> (16 - n))) & 0xffff;
};

/**
 * Rotates 32bit value `x` by `n` bits to the left.
 *
 * @param x - value
 * @param n - rotation step
 */
export const rotateLeft32 = (x: number, n: Bit) =>
	((x << n) | (x >>> (32 - n))) >>> 0;

/**
 * @deprecated use {@link rotateLeft32} instead.
 */
export const rotateLeft = rotateLeft32;

/**
 * Rotates 8bit value `x` by `n` bits to the right.
 *
 * @param x - value
 * @param n - rotation step
 */
export const rotateRight8 = (x: number, n: Bit) =>
	((x >>> n) | (x << (8 - n))) >>> 0;

/**
 * Rotates 16bit value `x` by `n` bits to the right.
 *
 * @param x - value
 * @param n - rotation step
 */
export const rotateRight16 = (x: number, n: Bit) =>
	((x >>> n) | (x << (16 - n))) >>> 0;

/**
 * Rotates 32bit value `x` by `n` bits to the right.
 *
 * @param x - value
 * @param n - rotation step
 */
export const rotateRight32 = (x: number, n: Bit) =>
	((x >>> n) | (x << (32 - n))) >>> 0;

/**
 * @deprecated use {@link rotateRight32} instead.
 */
export const rotateRight = rotateRight32;

/**
 * Shifts `x` by `n` bits left or right. If `n` >= 0, the value will be `>>>`
 * shifted to right, if `n` < 0 the value will be shifted left.
 *
 * @param x -
 * @param n -
 */
export const shiftRL = (x: number, n: number) => (n < 0 ? x << -n : x >>> n);
