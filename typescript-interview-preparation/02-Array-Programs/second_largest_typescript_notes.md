# Find Largest and Second Largest Distinct Numbers (TypeScript)

## 1. Problem statement

Find the largest and second-largest **distinct** numbers in an array.

The function returns an object:

- `largest`: the largest number, or `null` if the array has no valid number.
- `secondLargest`: the second-largest distinct number, or `null` if one does not exist.

For example:

```typescript
[50, -10, -20, -30, -40]
```

Output:

```typescript
{
  largest: 50,
  secondLargest: -10
}
```

## 2. Program

```typescript
function secondLargest(numArr: number[]): {
    largest: number | null;
    secondLargest: number | null;
} {
    let largest: number = -Infinity;
    let secondLargest = -Infinity;

    for (const num of numArr) {
        if (num > largest) {
            secondLargest = largest;
            largest = num;
        } else if (num > secondLargest && largest !== num) {
            secondLargest = num;
        }
    }

    return {
        largest: largest === -Infinity ? null : largest,
        secondLargest: secondLargest === -Infinity ? null : secondLargest
    };
}

const numArr: number[] = [50, -10, -20, -30, -40];

console.log(secondLargest(numArr));
console.log("largest", secondLargest(numArr).largest);
console.log("secondLargest", secondLargest(numArr).secondLargest);
```

Expected output:

```text
{ largest: 50, secondLargest: -10 }
largest 50
secondLargest -10
```

## 3. Explanation of the logic

### Step 1: Initialize both variables

```typescript
let largest = -Infinity;
let secondLargest = -Infinity;
```

- `largest` stores the largest number found so far.
- `secondLargest` stores the second-largest distinct number found so far.
- `-Infinity` is used so that negative numbers can also be compared correctly.

For example, if the input is `[-10, -20, -30]`, the largest number should be `-10`, not `0`.

### Step 2: Iterate through the array

```typescript
for (const num of numArr)
```

The loop visits each number in the array exactly once.

### Step 3: Check whether the current number is the new largest

```typescript
if (num > largest) {
    secondLargest = largest;
    largest = num;
}
```

If the current number is greater than `largest`:

1. Move the old `largest` into `secondLargest`.
2. Set the current number as the new `largest`.

### Step 4: Check whether it is the second largest

```typescript
else if (num > secondLargest && largest !== num) {
    secondLargest = num;
}
```

If the current number is not the largest, check that:

- It is greater than the current `secondLargest`.
- It is not equal to `largest`, so duplicate largest values are ignored.

If both conditions are true, update `secondLargest`.

### Step 5: Convert the sentinel values to null

```typescript
return {
    largest: largest === -Infinity ? null : largest,
    secondLargest: secondLargest === -Infinity ? null : secondLargest
};
```

If a value is still `-Infinity`, no corresponding number was found, so return `null` for that field.

This gives a clear result for empty arrays and arrays with fewer than two distinct numbers.

## 4. Dry run

Input:

```typescript
[50, -10, -20, -30, -40]
```

| Step | Current number | Largest | Second largest | Explanation |
|---:|---:|---:|---:|---|
| Initial | — | -Infinity | -Infinity | Initial values |
| 1 | 50 | 50 | -Infinity | 50 becomes largest |
| 2 | -10 | 50 | -10 | -10 becomes second largest |
| 3 | -20 | 50 | -10 | -20 is smaller than second largest |
| 4 | -30 | 50 | -10 | No change |
| 5 | -40 | 50 | -10 | No change |

Final result:

```typescript
{
    largest: 50,
    secondLargest: -10
}
```

## 5. Edge cases

The following results apply to the program as written, assuming ordinary finite numeric inputs.

| Edge case | Input | Expected output |
|---|---|---|
| Normal array | `[1, 2, 3, 4]` | `{ largest: 4, secondLargest: 3 }` |
| Empty array | `[]` | `{ largest: null, secondLargest: null }` |
| One element | `[10]` | `{ largest: 10, secondLargest: null }` |
| All duplicates | `[5, 5, 5, 5]` | `{ largest: 5, secondLargest: null }` |
| Duplicate largest | `[5, 5, 4, 3]` | `{ largest: 5, secondLargest: 4 }` |
| Negative numbers | `[-10, -20, -30]` | `{ largest: -10, secondLargest: -20 }` |
| Mixed positive and negative | `[50, -10, -20, -30]` | `{ largest: 50, secondLargest: -10 }` |
| Zero values | `[0, 0, -1]` | `{ largest: 0, secondLargest: -1 }` |
| Unsorted array | `[8, 2, 10, 4, 6]` | `{ largest: 10, secondLargest: 8 }` |
| Decimal numbers | `[1.5, 3.5, 2.5]` | `{ largest: 3.5, secondLargest: 2.5 }` |
| Two distinct numbers | `[10, 20]` | `{ largest: 20, secondLargest: 10 }` |

## 6. Important limitation: NaN and Infinity

**The current program does not validate `NaN` or Infinity.** Be clear about this in an interview.

- `NaN` is silently ignored by the comparisons because comparisons with `NaN` are false.
- Positive `Infinity` is accepted as the largest value.
- Negative `Infinity` is not handled as an ordinary array value because it is also used as the initial sentinel.

If the requirement is to accept only finite numbers, add this validation inside the loop, before the comparisons:

```typescript
if (!Number.isFinite(num)) {
    throw new Error("Array must contain only finite numbers");
}
```

This rejects `NaN`, `Infinity`, and `-Infinity`.

## 7. Time and space complexity

### Time complexity: O(n)

The function loops through the array once. Each number is processed a constant number of times.

### Space complexity: O(1)

Only two variables are used (`largest` and `secondLargest`). No additional array, map, or set is created.

## 8. Interview-ready explanation

“I initialize the largest and second-largest values to negative infinity so negative numbers are handled correctly. I traverse the array once. If I find a new largest number, I move the previous largest into second largest. Otherwise, I update second largest only when the current number is distinct from the largest and greater than the current second largest. Finally, I convert values that were never found into null. The solution takes O(n) time and O(1) extra space.”

## 9. Quick revision

- `-Infinity`: allows comparisons with negative numbers.
- `num > largest`: found a new largest; shift the previous largest down.
- `num > secondLargest && largest !== num`: update second largest without accepting a duplicate of the largest.
- `null`: indicates that no value was found for that position.
- Time: **O(n)**.
- Extra space: **O(1)**.
- The shown program finds the two largest **distinct** values.
- Add `Number.isFinite()` validation if `NaN` and Infinity must be rejected.
