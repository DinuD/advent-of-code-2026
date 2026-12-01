import { expect } from "bun:test";

function solve(input: string[], part: number): number {
    const ids = input.map(Number);
    const freq = new Map();
    for (const id of ids) {
        freq.set(id, (freq.get(id) ?? 0) + 1);
    }
    const sortOrder = part === 1 ? -1 : 1;
    const top3 = freq.entries().toArray().sort((e1, e2) => -sortOrder * e2[1] + sortOrder * e1[1]).slice(0, 3);
    return top3.reduce((a, b) => a * b[0], 1);
}

const input = (await Bun.file("input.txt").text()).split("\n");
const example = (await Bun.file("example.txt").text()).split("\n");

expect(solve(example, 1)).toBe(186276);
console.log(solve(input, 1));
expect(solve(example, 2)).toBe(193050);
console.log(solve(input, 2));
