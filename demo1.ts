export {}

function findLargestAndSecondLargest(
    numArr: number[]
): { largest: number; secondLargest: number } | null {

    let largest: number | null = null;
    let secondLargest: number | null = null;

    if (numArr.length === 0) {
        return null;
    }

    for (const num of numArr) {

        if (!Number.isFinite(num)) {
            throw new Error("Array must contain only finite numbers");
        }

        if (largest === null || num > largest) {
            secondLargest = largest;
            largest = num;
        }
        else if (
            num !== largest &&
            (secondLargest === null || num > secondLargest)
        ) {
            secondLargest = num;
        }
    }

    if (secondLargest === null) {
        return null;
    }

    return { largest, secondLargest };
}

const numArr = [1, 2, 1, 1, 2, 4, 6, 7, 8, 8];

const result = findLargestAndSecondLargest(numArr);

if (result !== null) {
    console.log("Largest:", result.largest);
    console.log("Second largest:", result.secondLargest);
} else {
    console.log("At least two distinct numbers are required.");
}
