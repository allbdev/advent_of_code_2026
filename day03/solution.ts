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
            // Only save the indees of trees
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
            let nextInTheBottom: string | undefined

            // Store the next line we find a bottom sibling tree
            let nextLineIndex = 0

            // gor over original array to find a sibling at the bottom
            for (const originalValue of original) {
                if (currentIndex < nextLineIndex) {
                    const bottomIndex = originalValue.find(thisValue => thisValue === value)

                    if (bottomIndex) {
                        nextInTheBottom = bottomIndex
                        break
                    }
                }
                nextLineIndex++
            }

            if (nextInTheBottom) {
                // Since we have the bottom sibling, we need: 
                // A: find a sibling in the right
                // B: if there's a right sibling we need to find 
                // The bottom sibling of that one
                let nextInTheRight: string | undefined = thisMatrix[thisValueIndex + 1]

                if (nextInTheRight) {
                    // find the one on the bottom/right
                    const bottomLine = original[nextLineIndex]

                    if (bottomLine) {
                        const diagonalPoint = bottomLine[thisValueIndex + 1]

                        if (diagonalPoint) {
                            console.log({ diagonalPoint })
                            // at this point we have the four corners so we can count this as a square
                            toSum += 1
                        }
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