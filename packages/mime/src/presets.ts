// SPDX-License-Identifier: Apache-2.0
import { preferredTypes } from "./ops.js";

/**
 * Array of image MIME types commonly supported by browsers:
 *
 * - AVIF
 * - GIF
 * - JPEG
 * - JPEG XL
 * - PNG
 * - WebP
 */
export const MIME_IMAGE_COMMON = [
	"image/jpg",
	...preferredTypes(["jpg", "jxl", "gif", "png", "webp", "avif"]),
];

/**
 * Array of ~20 MIME types for common RAW camera image formats.
 */
export const MIME_IMAGE_RAW = preferredTypes([
	"cr2",
	"cr3",
	"erf",
	"raf",
	"3fr",
	"dcr",
	"kdc",
	"rwl",
	"mrw",
	"nef",
	"nrw",
	"orf",
	"rw2",
	"pef",
	"iiq",
	"srw",
	"x3f",
	"arw",
	"sr2",
	"srf",
]);
