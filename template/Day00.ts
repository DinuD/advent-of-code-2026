import { expect } from "bun:test";

function part1(input: string[]): number {
    return -1;
}

function part2(input: string[]): number {
    return -1;
}

const input = (await Bun.file("input.txt").text()).split("\n");
const example = (await Bun.file("example.txt").text()).split("\n");

expect(part1(example)).toBe(0);
console.log(part1(input));
expect(part2(example)).toBe(0);
console.log(part2(input));
