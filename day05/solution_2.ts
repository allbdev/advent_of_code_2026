import { readFileSync } from 'fs';

// What each button does:
// A is placeholder for a unkown number

// [A]: appends A to the value. 
// E.g: considering 0: [3] 0 results in 3, then [3] again results in 33

// [*A]: multiplies the displayed value. 
// E.g: considering 0 [*3] results in 0, considering 3 results in 9

// [/A]: divides the displayed value, rounded down
// E.g: considering 0 [/3] results in 0, considering 10 results in 3

// [A->B]: Replace all intances of A with value B
// E.g: considering 101 [10->9] result in 909

// [oct]: When pressed, replaces the displayed value with the digits of its octal representation
// E.g: considering 8 [oct] results in 10, considering 10 results in 12, considering 64 results in 100
// How to get there: divide by 8 repeatedly, keep each remainder, then read the remainders bottom-up
//   8  / 8 = 1 r 0  ->  1 / 8 = 0 r 1                    -> remainders 0, 1    -> read bottom-up: 10
//   10 / 8 = 1 r 2  ->  1 / 8 = 0 r 1                    -> remainders 2, 1    -> read bottom-up: 12
//   64 / 8 = 8 r 0  ->  8 / 8 = 1 r 0  ->  1 / 8 = 0 r 1 -> remainders 0, 0, 1 -> read bottom-up: 100
// Check (reverse): 12 in octal = 1*8 + 2 = 10; 100 in octal = 1*64 + 0*8 + 0 = 64

// [bksp]: When pressed, removes the rightmost digit of the value
// E.g: considering 74 [bksp] results 7, 7 [bksp] results in 0

// goal: Considering just the buttons on the Elves' fancy microwave, 
// what is the sum of every number reachable in any number of button press
// Considering the value could never exceed four digit, if it happens the 
// button does nothign. E.g: 4096 * 2 = 8192, but 8192 * 2 = 8192

// Parse the button to an action
function parseButton({ input, button }: { input: number, button: string }): number {
    // Remove brackets from string
    const clean = button.replace(/[\[\]]/g, "")

    if (isNaN(Number(clean))) {
        if (clean.includes('*')) {
            const number = Number(clean.replace('*', ''))

            return input * number
        }
        if (clean.includes('/')) {
            const number = Number(clean.replace('/', ''))

            return Math.floor(input / number)
        }
        if (clean.includes('->')) {
            const [toReplace, replaceWith] = clean.split('->')

            return Number(String(input).replaceAll(toReplace!, replaceWith!));
        }
        if (clean === 'oct') {
            return Number(input.toString(8));
        }
        if (clean === 'bksp') {
            if (input < 10) {
                return 0
            }
            return Math.floor(input / 10)
        }
    }

    if (input === 0) {
        return Number(clean)
    }

    return Number(`${input}${clean}`)
}

function checkLimit(input: number): boolean {
    if (String(input).length > 4) {
        return true
    }

    return false
}

// Find the sum of all numbers
function findSum(input: string) {
    let buttons = input.split(' ')
    const seen: Set<number> = new Set([0])
    const line: Array<number> = [0]

    while (line.length > 0) {
        const input = line.shift()!

        for (const button of buttons) {
            const result = parseButton({ input, button })

            if (checkLimit(result)) {
                continue
            }

            if (!seen.has(result)) {
                line.push(result)
                seen.add(result)
            }
        }
    }

    return [...seen].reduce(((prev, current) => prev + current), 0)
}

const result = findSum(readFileSync('./day05/input.txt', 'utf-8'));

console.log({ result });