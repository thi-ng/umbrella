// SPDX-License-Identifier: Apache-2.0
import { expect, test } from "bun:test";
import {
	formatCSV,
	formatCSVString,
	formatFloat,
	parseCSVFromString,
	zeroPad,
} from "../src/index.js";

test("format array header", () =>
	expect([...formatCSV({ header: ["a", "b"] }, [[1, 2]])]).toEqual([
		"a,b",
		"1,2",
	]));

test("format array no header", () =>
	expect([...formatCSV({}, [[1, 2]])]).toEqual(["1,2"]));

test("format array tx", () =>
	expect([...formatCSV({ cols: [null, formatFloat(2)] }, [[1, 2]])]).toEqual([
		"1,2.00",
	]));

test("format obj header", () =>
	expect([...formatCSV({ header: ["a", "b"] }, [{ a: 1, b: 2 }])]).toEqual([
		"a,b",
		"1,2",
	]));

test("format obj no header", () =>
	expect([...formatCSV({}, [{ a: 1, b: 2 }])]).toEqual(["a,b", "1,2"]));

test("format obj tx", () =>
	expect([
		...formatCSV({ cols: { a: zeroPad(4), b: formatFloat(2) } }, [
			{ a: 1, b: 2 },
		]),
	]).toEqual(["a,b", "0001,2.00"]));

test("quote cells with delimiter, quote or line break", () => {
	expect([
		...formatCSV({}, [["a,b", 'c "d"', "e\nf", "g\r\nh", "i;j"]]),
	]).toEqual(['"a,b","c ""d""","e\nf","g\r\nh",i;j']);
	expect([...formatCSV({ delim: ";" }, [["a,b", "i;j"]])]).toEqual([
		'a,b;"i;j"',
	]);
});

test("quote header", () =>
	expect([...formatCSV({}, [{ "a,b": 1, c: 2 }])]).toEqual([
		'"a,b",c',
		"1,2",
	]));

test("roundtrip", () => {
	const src = formatCSVString({ header: ["a,b", "c"] }, [["1,2", "x\ny"]]);
	expect([...parseCSVFromString({}, src)]).toEqual([
		{ "a,b": "1,2", c: "x\ny" },
	]);
});
