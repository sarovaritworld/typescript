# Find Smallest and Second Smallest Distinct Numbers (TypeScript)

## 1. Problem statement

Find the smallest and second-smallest **distinct** numbers in an array.

The function returns an object:

- `smallest`: the smallest number, or `null` if the array has no valid number.
- `secondSmallest`: the second-smallest distinct number, or `null` if one does not exist.

Example:

```typescript
[50, -10, -20, -30, -40]
```

Output:

```typescript
{
  smallest: -40,
  secondSmallest: -30
}
```

## 2. Program

```typescript
function secondSmallest(numArr: number[]): {
    smallest: number | null;
    secondSmallest: number | null;
} {
    let smallest: number = Infinity;
    let secondSmallest = Infinity;

    for (const num of numArr) {
        if (num < smallest) {
            secondSmallest = smallest;
            smallest = num;
        } else if (num < secondSmallest && smallest !== num) {
            secondSmallest = num;
        }
    }

    return {
        smallest: smallest === Infinity ? null : smallest,
        secondSmallest: secondSmallest === Infinity ? null : secondSmallest
    };
}

const numArr: number[] = [50, -10, -20, -30, -40];

console.log(secondSmallest(numArr));
console.log("smallest", secondSmallest(numArr).smallest);
console.log("secondSmallest", secondSmallest(numArr).secondSmallest);
```

Expected output:

```text
{ smallest: -40, secondSmallest: -30 }
smallest -40
secondSmallest -30
```

## 3. Explanation of the logic

### Step 1: Initialize both variables

```typescript
let smallest = Infinity;
let secondSmallest = Infinity;
```

- `smallest` stores the smallest number found so far.
- `secondSmallest` stores the second-smallest distinct number found so far.
- `Infinity` is used so negative and positive numbers can be compared correctly.

For example, if the input is `[10, 20, 30]`, the smallest number should be `10`, not an initial value such as `0`.

### Step 2: Iterate through the array

```typescript
for (const num of numArr)
```

The loop visits each number exactly once.

### Step 3: Check whether the current number is the new smallest

```typescript
if (num < smallest) {
    secondSmallest = smallest;
    smallest = num;
}
```

If the current number is smaller than `smallest`:

1. Move the old `smallest` into `secondSmallest`.
2. Set the current number as the new `smallest`.

### Step 4: Check whether it is the second smallest

```typescript
else if (num < secondSmallest && smallest !== num) {
    secondSmallest = num;
}
```

If the current number is not the smallest, check that:

- It is smaller than the current `secondSmallest`.
- It is not equal to `smallest`, so duplicate smallest values are ignored.

If both conditions are true, update `secondSmallest`.

### Step 5: Convert sentinel values to null

```typescript
return {
    smallest: smallest === Infinity ? null : smallest,
    secondSmallest: secondSmallest === Infinity ? null : secondSmallest
};
```

If a value is still `Infinity`, no corresponding number was found, so return `null` for that field.

This handles empty arrays and arrays with fewer than two distinct numbers.

## 4. Dry run

Input:

```typescript
[50, -10, -20, -30, -40]
```

| Step | Current number | Smallest | Second smallest | Explanation |
|---:|---:|---:|---:|---|
| Initial | — | Infinity | Infinity | Initial values |
| 1 | 50 | 50 | Infinity | 50 becomes smallest |
| 2 | -10 | -10 | 50 | -10 becomes smallest; old smallest moves to second |
| 3 | -20 | -20 | -10 | -20 becomes smallest; -10 moves to second |
| 4 | -30 | -30 | -20 | -30 becomes smallest; -20 moves to second |
| 5 | -40 | -40 | -30 | -40 becomes smallest; -30 moves to second |

Final result:

```typescript
{
    smallest: -40,
    secondSmallest: -30
}
```

## 5. Edge cases

The following results apply to the program as written, assuming ordinary finite numeric inputs.

| Edge case | Input | Expected output |
|---|---|---|
| Normal array | `[1, 2, 3, 4]` | `{ smallest: 1, secondSmallest: 2 }` |
| Empty array | `[]` | `{ smallest: null, secondSmallest: null }` |
| One element | `[10]` | `{ smallest: 10, secondSmallest: null }` |
| All duplicates | `[5, 5, 5, 5]` | `{ smallest: 5, secondSmallest: null }` |
| Duplicate smallest | `[1, 1, 2, 3]` | `{ smallest: 1, secondSmallest: 2 }` |
| Negative numbers | `[-10, -20, -30]` | `{ smallest: -30, secondSmallest: -20 }` |
| Mixed positive and negative | `[50, -10, -20, -30]` | `{ smallest: -30, secondSmallest: -20 }` |
| Zero values | `[0, 0, 1]` | `{ smallest: 0, secondSmallest: 1 }` |
| Unsorted array | `[8, 2, 10, 4, 6]` | `{ smallest: 2, secondSmallest: 4 }` |
| Decimal numbers | `[1.5, 3.5, 2.5]` | `{ smallest: 1.5, secondSmallest: 2.5 }` |
| Two distinct numbers | `[10, 20]` | `{ smallest: 10, secondSmallest: 20 }` |

## 6. Important limitation: NaN and Infinity

**The current program does not validate `NaN` or Infinity.**

- `NaN` is silently ignored by comparisons because comparisons with `NaN` are false.
- Negative `Infinity` is accepted as the smallest value.
- Positive `Infinity` is not handled as an ordinary array value because it is also used as the initial sentinel.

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

Only two variables are used (`smallest` and `secondSmallest`). No additional array, map, or set is created.

## 8. Interview-ready explanation

“I initialize the smallest and second-smallest values to positive infinity so both positive and negative numbers are handled correctly. I traverse the array once. If I find a new smallest number, I move the previous smallest into second smallest. Otherwise, I update second smallest only when the current number is distinct from the smallest and smaller than the current second smallest. Finally, I convert values that were never found into null. The solution takes O(n) time and O(1) extra space.”

## 9. Quick revision

- `Infinity`: allows comparisons with positive and negative finite numbers.
- `num < smallest`: found a new smallest; shift the previous smallest down.
- `num < secondSmallest && smallest !== num`: update second smallest without accepting a duplicate of the smallest.
- `null`: indicates that no value was found for that position.
- Time: **O(n)**.
- Extra space: **O(1)**.
- The program finds the two smallest **distinct** values.
- Add `Number.isFinite()` validation if `NaN` and Infinity must be rejected.
