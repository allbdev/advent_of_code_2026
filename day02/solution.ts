import { readFileSync } from 'fs';

const file = readFileSync('./day02/input.txt', 'utf-8');

// Second day goal: A robot that always start at r position in a pattern of six colour
// represented by letters: red (r), orange (o), yellow (y), green (g), blue (b), and violet (v).
// A input of those colours where starting at R we need to dicover how much it walk
// E.g: rrovbg starting at r, moves 6 to the next r, then 6 again to the next r
// then 1 to o, then 4 to the v, then 5 to the b, and finally 5 to the g. Summing all steps gives 27.

// Second goal: reorder the input in the way the robot could wlak the longest distance

const colorsInOrder = ['r', 'o', 'y', 'g', 'b', 'v'];

function solve(input: string) {
    const letters = input.split('');

    let total = 0;
    let currentIndex = 0;

    for (const letter of letters) {
        const nextIndex = colorsInOrder.indexOf(letter!);
        let distance = 0

        if (nextIndex > currentIndex) {
            distance = nextIndex - currentIndex
        } else {
            distance = nextIndex + 6 - currentIndex
        }

        total += distance
        currentIndex = nextIndex
    }

    return total
}

function reorderFile(input: string): Array<string> {
    const letters = input.split('');

    let tempOriginal = [...letters]

    const reordered = letters.reduce((acc, currentValue, currentIndex) => {
        if (currentIndex === 0) {
            const findR = tempOriginal.findIndex((value) => value === 'r')
            if (findR > -1) {
                const letter = tempOriginal.splice(findR, 1)[0]!
                return [letter]
            }
        }

        const currentTrueLetter = acc[acc.length - 1]!

        const currentValueInOrderIndex = colorsInOrder.indexOf(currentTrueLetter)

        const rotate = Array.from(colorsInOrder, (_, index) => colorsInOrder[(index + currentValueInOrderIndex) % colorsInOrder.length])

        const mapper = rotate.map((rotateValue, rotateIndex) => {
            const find = tempOriginal.findIndex((value) => value === rotateValue)

            return { key: tempOriginal[find], index: rotateIndex, originalIndex: find }
        }).filter((value) => value.originalIndex !== -1)

        const findEqual = mapper.find((value) => value.key === currentTrueLetter)

        if (findEqual !== undefined) {
            const letter = tempOriginal.splice(findEqual.originalIndex, 1)[0]!
            return [...acc, letter]
        }

        const findBiggest = mapper.sort((a, b) => a.index - b.index)[mapper.length - 1]

        if (findBiggest !== undefined) {
            const letter = tempOriginal.splice(findBiggest.originalIndex, 1)[0]!
            return [...acc, letter]
        }

        return acc
    }, [] as Array<string>)

    return reordered
}

const firstChallenge = solve(file)
const secondChallengeEntry = reorderFile(file).join('')


const secondChallenge = solve(secondChallengeEntry)

console.log({
    firstChallenge,
    secondChallenge
})