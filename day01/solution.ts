import { readFileSync } from 'fs';

const file = readFileSync('./day01/input.txt', 'utf-8');

// Day one goal: Get a txt with ids (each line is an id), find the 3 most recurring ids, and multiply them
// Second deal: find the 3 that appears the least and do the same

interface ResultsStore { [key: string]: number }
type OrdenedArray = Array<[string, number]>

// Const to store the results
const results: ResultsStore = {}

// Order the ids by ocurrency
function orderIds(file: string): OrdenedArray {
    const lines = file.split('\n')

    for (const line of lines) {
        if (!!line) {
            if (results[line]) {
                results[line]++
            } else {
                results[line] = 1
            }
        }
    }

    return Object.entries(results).sort((a, b) => b[1] - a[1])
    // return Object.entries(results).sort((a, b) => b[1] - a[1])
}

// Get the top 3
function getTop3(results: OrdenedArray): OrdenedArray {
    return results.slice(0, 3)
}

// Get the bottom 3
function getBottom3(results: OrdenedArray): OrdenedArray {
    return results.slice(results.length - 3, results.length)
}

// Multiple 3 ids together
function doTheCalc(ids: OrdenedArray): number {
    return ids.reduce((acc, [id]) => {
        return acc * Number(id)
    }, 1)
}

const idsInOrder = orderIds(file)

const top3 = getTop3(idsInOrder)
const bottom3 = getBottom3(idsInOrder)

const finalResult = {
    top3: doTheCalc(top3),
    bottom3: doTheCalc(bottom3)
}

console.log(finalResult)