import { expect } from "bun:test";

const checkSquare = (i: number, j: number, grid: string[][]) => {
    let squares = 0;
    for (let k = 1; k < grid.length; k++) {
        if (i + k >= grid.length || j + k >= grid.length) {
            break;
        }
        if (grid[i]![j+k] !== '#') continue;
        if (grid[i+k]![j] !== '#') continue;
        if (grid[i+k]![j+k] !== '#') continue;
        squares++;
    }
    return squares;
}

const checkSquare2 = (i: number, j: number, grid: string[][]) => {
    let squares = 0;
    for (let k = i; k < grid.length; k++) {
        for (let l = j; l <= grid.length; l++) {
            if (k === i && l === j) continue;
            if (grid[k]![l] === '.') continue;
            const distI = Math.abs(k - i);
            const distJ = Math.abs(l - j);
            // console.log(i, j, k, l, distI, distJ);
            if (k + distJ >= grid.length || l - distI < 0) continue;
            if (i + distJ >= grid.length || j - distI < 0) continue;
            console.log(i, j, grid[i]![j],
                k, l, grid[k]![l],
                k + distJ, l - distI, grid[k + distJ]![l - distI],
                i + distJ, j - distI, grid[i + distJ]![j - distI]
            );
            if (grid[k + distJ]![l - distI] !== '#') continue;
            if (grid[i + distJ]![j - distI] !== '#') continue;
            squares++;
        }
    }
    return squares;
}

function part1(input: string[]): number {
    const grid = input.map(line => [...line]);
    const gridSize = grid.length;
    let squares = 0;
    for (let i = 0; i < gridSize; i++) {
        for (let j = 0; j < gridSize; j++) {
            if (grid[i]![j] === '#')
                squares += checkSquare(i, j, grid);
        }
    }
    return squares;
}

function part2(input: string[]): number {
    const grid = input.map(line => [...line]);
    const gridSize = grid.length;
    let squares = 0;
    for (let i = 0; i < gridSize; i++) {
        for (let j = 0; j < gridSize; j++) {
            if (grid[i]![j] === '#')
                squares += checkSquare2(i, j, grid);
        }
    }
    return squares;
}

const input = (await Bun.file("input.txt").text()).split("\n");
const example = (await Bun.file("example.txt").text()).split("\n");
const example2 = (await Bun.file("example2.txt").text()).split("\n");

expect(part1(example)).toBe(30);
console.log(part1(input));
expect(part2(example2)).toBe(196);
console.log(part2(input));
