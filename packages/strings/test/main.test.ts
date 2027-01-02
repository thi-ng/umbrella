// SPDX-License-Identifier: Apache-2.0
import { expect, test } from "bun:test";
import * as str from "../src/index.js";

test("padLeft", () => {
	expect(str.padLeft(4)(undefined)).toBe("    ");
	expect(str.padLeft(4, "0")(null)).toBe("0000");
	expect(str.padLeft(4)(1)).toBe("   1");
	expect(str.padLeft(4)(12)).toBe("  12");
	expect(str.padLeft(4)(123)).toBe(" 123");
	expect(str.padLeft(4)(1234)).toBe("1234");
	expect(str.padLeft(4)(12345)).toBe("12345");
	expect(str.padLeft(5)).toBe(str.padLeft(5));
});

test("padRight", () => {
	expect(str.padRight(4)(undefined)).toBe("    ");
	expect(str.padRight(4, "0")(null)).toBe("0000");
	expect(str.padRight(4)(1)).toBe("1   ");
	expect(str.padRight(4)(12)).toBe("12  ");
	expect(str.padRight(4)(123)).toBe("123 ");
	expect(str.padRight(4)(1234)).toBe("1234");
	expect(str.padRight(4)(12345)).toBe("12345");
	expect(str.padRight(5)).toBe(str.padRight(5));
});

test("units round up to the next unit", () => {
	expect(str.bytes(1023)).toBe("1023 bytes");
	expect(str.bytes(1030)).toBe("1.01 KB");
	expect(str.bytes(1536)).toBe("1.50 KB");
	expect(str.bytes(1048575)).toBe("1.00 MB");
	expect(str.bytes(-1048575)).toBe("-1.00 MB");
	expect(str.bytes(1048570)).toBe("1023.99 KB");
	expect(str.seconds(59.9996)).toBe("1.000 mins");
	expect(str.meters(0.99996)).toBe("1.00 m");
	expect(str.unitless(999.96)).toBe("1.0k");
	expect(str.grams(999999)).toBe("1.00 t");
});

test("unitless promotes both signs at a rounding boundary", () => {
	expect(str.unitless(999.4)).toBe("999");
	expect(str.unitless(-999.4)).toBe("-999");
	expect(str.unitless(999.5)).toBe("1.0k");
	expect(str.unitless(-999.5)).toBe("-1.0k");
	expect(str.unitless(999.6)).toBe("1.0k");
	expect(str.unitless(-999.6)).toBe("-1.0k");
});
