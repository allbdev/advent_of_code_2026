import { readFileSync } from 'fs';

const TREE = `#`

function parseGrid(input: string): string[][] {
    return input
        .trim()
        .split(/\r?\n/)
        .map(line => line.split(''));
}

function countSquares(matriz: string[][]) {
    const isTree = (row: number, col: number) => matriz[row]?.[col] === TREE;

    const rowCount = matriz.length
    let squareCount = 0

    for (let row = 0; row < rowCount; row++) {
        const colCount = matriz[row]!.length

        for (let col = 0; col < colCount; col++) {
            if (!isTree(row, col)) continue

            for (let rowB = row; rowB < rowCount; rowB++) {
                for (let colB = col + 1; colB < colCount; colB++) {
                    if (!isTree(rowB, colB)) continue

                    const goDown = rowB - row
                    const walk = colB - col

                    const hasTreeC = isTree(rowB + walk, colB - goDown);
                    const hasTreeD = isTree(row + walk, col - goDown);

                    if (hasTreeC && hasTreeD) {
                        squareCount++
                    }
                }
            }
        }
    }

    return squareCount;
}

const grid = parseGrid(readFileSync('./day03/input.txt', 'utf-8'));

console.log({ squares: countSquares(grid) });