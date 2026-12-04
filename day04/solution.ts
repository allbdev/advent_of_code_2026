import { readFileSync } from 'fs';

// Possible letters on the bar code: red (r), orange (o),
// yellow (y), green (g), blue (b), and violet (v)

// the goal: to get a bar code with missing pieces 
// and find the letter to replace the pieces in the 
// smaller input possible

// e.g: ??r??g? Can be printed with just rg -> rgrgrgr
// ?????? cab be done with just r -> rrrrrr
// o??v???y needs at minimum five instructions to be read, ovyvo -> ovyvoovy

const PLACEHOLDER = '?';
const COLORS = ['r', 'o', 'y', 'g', 'b', 'v'];

// We need to find the minimum viable K caracteres
// That solve the problem, we will be using K as references 
// to the caracteres
function findMinimum(file: string) {
    const lines = file.split('\n')

    let tempResult = 0

    for (const line of lines) {
        const splitLine = line.split('')
        // check all caracteres existing in the string
        let lettersInLine = [... new Set(splitLine.filter(letter => COLORS.includes(letter)))]
        let k = lettersInLine.length

        // If no letter at all, it doesnt metter which to use
        // Result always one
        if (lettersInLine.length < 1) {
            tempResult++
            continue
        }

        let tempLine = ''
        let mapping: { [key: string]: string } = {}

        let counter = 0
        while (counter < splitLine.length) {
            const position = counter % k
            const letter = splitLine[counter]!;
            if (letter !== PLACEHOLDER) {
                const positionInMapping = String(position)
                const letterInMapping = mapping[positionInMapping]

                if (!letterInMapping) {
                    mapping[String(position)] = letter
                    tempLine += letter
                } else if (mapping[positionInMapping] !== letter) {
                    k++
                    tempLine = ''
                    counter = -1
                    mapping = {}
                    // restart loop
                } else {
                    tempLine += letter
                }
            }
            counter++
        }

        tempResult += k
    }

    return tempResult
}

const result = findMinimum(readFileSync('./day04/input.txt', 'utf-8'));

console.log({ result });