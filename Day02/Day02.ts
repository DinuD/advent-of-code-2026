import { expect } from "bun:test";

const pattern = "roygbv";

const distanceFn = (currIndex: number, waypointIndex: number) => {
    if (currIndex < waypointIndex) {
        return waypointIndex - currIndex;
    } else if (currIndex > waypointIndex) {
        return pattern.length - currIndex + waypointIndex
    } else {
        return pattern.length
    }
}

function part1(input: string[]): number {
    const program = [...input[0]!];
    let currIndex = 0;
    let distance = 0;
    for (const c of program) {
        const waypointIndex = pattern.indexOf(c);
        distance += distanceFn(currIndex, waypointIndex);
        console.log(pattern.charAt(currIndex), c, distance);
        console.log(currIndex, waypointIndex);
        currIndex = waypointIndex;
    }
    return distance;
}

function part2(input: string[]): number {
    const program = [...input[0]!];
    let currIndex = 0;
    let distance = 0;
    program.sort((a, b) => {
        if (a === 'r')
            return -1;
        if (b === 'r')
            return 1;
        return pattern.indexOf(b) - pattern.indexOf(a);
    });
    console.log(program);
    for (const c of program) {
        const waypointIndex = pattern.indexOf(c);
        distance += distanceFn(currIndex, waypointIndex);
        console.log(pattern.charAt(currIndex), c, distance);
        console.log(currIndex, waypointIndex);
        currIndex = waypointIndex;
    }
    return distance;
}

const input = (await Bun.file("input.txt").text()).split("\n");
const example = (await Bun.file("example.txt").text()).split("\n");
const example2 = (await Bun.file("example2.txt").text()).split("\n");

expect(part1(example)).toBe(16);
console.log(part1(input));
expect(part2(example2)).toBe(32);
console.log(part2(input));
