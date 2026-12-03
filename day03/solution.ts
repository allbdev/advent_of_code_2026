import { readFileSync } from 'fs';

const file = readFileSync('./day03/input.txt', 'utf-8');

// Given a matrix of ground (.), and trees (#), count the number of times
// that four trees occur exactly at the four corners of a grid-aligned square.

// E.g: 5 squares (four small and one large)
// #.#.#
// .....
// #.#.#
// .....
// #.#.#

type ArrayMatrix = Array<Array<string>>
interface SavedPoint {
    verticalIndex: string,
    horizontalIndex: string
}

const inputAsMatrix = file
    .trim()               // Removes any trailing empty lines at the end of the file
    .split(/\r?\n/)       // Splits into rows (handles both Windows \r\n and Unix \n)
    .map(line => line.split('')); // Splits each row string into an array of characters


// Find the indexes of the trees and save it in a new array
function fromMatrixToIndexes(matrix: ArrayMatrix): ArrayMatrix {
    const indexesArray: ArrayMatrix = []

    // search on the matrix for the trees, we only want to save indexes of tree, grounds can be discarded
    matrix.forEach((matrixValue) => {
        // Array to save this row of the matrix
        const thisValueAsIndex: Array<string> = []
        matrixValue.forEach((value, index) => {
            // Only save the indexes of trees
            if (value === '#') {
                thisValueAsIndex.push(String(index))
            }
        })
        indexesArray.push(thisValueAsIndex)
    })

    return indexesArray
}

// Receive the array of matrixes and search for each line their paralel/perpendicular
// Sibilings, to see if a tree is there, if it matches in each corner, its a square,
// so we count
function countSquares(matrix: ArrayMatrix) {
    // search on the matrix for a existing index in the row,
    // if it exists we want to find their siblings, first bellow
    // and then by the right. Only search for the right if a bottom one exists,
    // if both exists then search for one bellow the right one
    const test = matrix.reduce((acc, thisMatrix, currentIndex, original) => {
        let toSum = 0
        thisMatrix.forEach((value, thisValueIndex) => {
            const treesInVerticalIndex: Array<Array<string>> = []

            // Store the next line we find a bottom sibling tree
            // So far we found just one square / index, lets make it find
            // every square for that given index
            let counter = 0
            // go over original array to find a sibling at the bottom
            for (const originalValue of original) {
                if (currentIndex < counter) {
                    const bottomIndex = originalValue.find(thisValue => thisValue === value)

                    if (bottomIndex) {
                        treesInVerticalIndex.push([bottomIndex, String(counter)])
                    }
                }
                counter++
            }

            if (treesInVerticalIndex.length > 0) {
                // Since we have the bottom sibling, we need:
                // A: MAP TROUGH ALL RIGHT siblings
                // B: FIND ALL BOTTOM SIBLINGS FOR EACH RIGHT ONE
                const treesInHorizontalIndex: Array<Array<string>> = []

                let counterH = 0
                for (const horizontalValue of thisMatrix) {
                    if (counterH > thisValueIndex) {
                        treesInHorizontalIndex.push([horizontalValue, String(thisValueIndex)])
                    }
                    counterH++
                }

                // Mapping trough all bottom simblings
                for (const nextBottom of treesInVerticalIndex) {
                    // X is the vertical value
                    // Y is the vertical index
                    const [_, bottomY] = nextBottom

                    const distance = Number(bottomY) - currentIndex
                    const xTarget = Number(value) + distance

                    const bottomLine = original[Number(bottomY)]

                    // By distance found the diagonals that make the square
                    const isInThisMatrix = thisMatrix?.some(bottomLineValue => bottomLineValue === String(xTarget))
                    const isInBottomLine = bottomLine?.some(bottomLineValue => bottomLineValue === String(xTarget))

                    if (isInThisMatrix && isInBottomLine) {
                        toSum += 1
                    }
                }
            }
        })

        return acc + toSum
    }, 0)

    console.log({ test })
}

const indexes = fromMatrixToIndexes(inputAsMatrix)

const result = countSquares(indexes)
