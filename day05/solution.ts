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
// what is the sum of every number reachable in at most three button presses?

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
            const numberAsArray = String(input).split('')
            return Number(numberAsArray.slice(0, numberAsArray.length - 1))
        }
    }

    if (input === 0) {
        return Number(clean)
    }

    return Number(`${input}${clean}`)
}

// Find the sum of all numbers
function findSum(input: string) {
    let buttons = input.split(' ')
    const results: Array<number> = [0]

    for (const button of buttons) {
        // One touch
        const firstTouch = parseButton({ input: 0, button })

        if (results.indexOf(firstTouch) === -1) results.push(firstTouch)

        for (const secondButton of buttons) {
            // Two touch
            const secondTouch = parseButton({ input: firstTouch, button: secondButton })

            if (results.indexOf(secondTouch) === -1) results.push(secondTouch)


            for (const thirdButton of buttons) {
                // Three touch
                const thirdTouch = parseButton({ input: secondTouch, button: thirdButton })

                if (results.indexOf(thirdTouch) === -1) results.push(thirdTouch)
            }
        }
    }

    return results.reduce(((prev, current) => prev + current), 0)
}

const result = findSum(readFileSync('./day05/input.txt', 'utf-8'));

// 0: (no buttons pushed)
// 1: [9][oct][bksp]
// 2: [9][/2][/2]
// 4: [9][/2]
// 5: [9][oct][/2]
// 8: [9][*9][bksp]
// 9: [9]
// 11: [9][oct]
// 13: [9][oct][oct]
// 36: [9][/2][*9]
// 40: [9][*9][/2]
// 49: [9][9][/2]
// 81: [9][*9]
// 89: [9][*9][1->9]
// 99: [9][9]
// 119: [9][oct][9]
// 121: [9][*9][oct]
// 143: [9][9][oct]
// 729: [9][*9][*9]
// 819: [9][*9][9]
// 891: [9][9][*9]
// 999: [9][9][9]

// expected result for example: 4268

console.log({ result });