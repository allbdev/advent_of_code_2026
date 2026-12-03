import { readFileSync } from 'fs';

const file = readFileSync('./day02/input.txt', 'utf-8');

// Second day goal: A robot that always start at r position in a pattern of six colour
// represented by letters: red (r), orange (o), yellow (y), green (g), blue (b), and violet (v).
// A input of those colours where starting at R we need to dicover how much it walk
// E.g: rrovbg starting at r, moves 6 to the next r, then 6 again to the next r
// then 1 to o, then 4 to the v, then 5 to the b, and finally 5 to the g. Summing all steps gives 27.

const colorsInOrder = ['r', 'o', 'y', 'g', 'b', 'v'];

function solve() {
    const letters = file.split('');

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

        console.log({ nextIndex, distance, currentIndex, letter })

        total += distance
        currentIndex = nextIndex
    }

    return total
}


const finalResult = solve()
console.log(finalResult)