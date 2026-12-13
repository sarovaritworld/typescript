# Extracting Unique Numbers from an Array in TypeScript – Interview Notes

## 1. Problem statement

Given an array of numbers, return an array containing each distinct number only once.

**Example input:**

```typescript
[1, 2, 1, 1, 2, 4, 6, 7, 8, 8]
```

**Expected output:**

```text
[1, 2, 4, 6, 7, 8]
```

The output preserves the order in which each number first appears.

## 2. Your program

```typescript
function numFrequency(numArr: number[]): number[] {
    let uniArr: number[] = [];
    let numCount = new Map<number, number>();

    for (const num of numArr) {
        numCount.set(num, (numCount.get(num) || 0) + 1);
    }

    for (const [num, count] of numCount) {
        uniArr.push(num);
    }

    return uniArr;
}

const numArr = [1, 2, 1, 1, 2, 4, 6, 7, 8, 8];

console.log("Original Array", numArr);
console.log("Unique Array:", numFrequency(numArr));
```

**Output:**

```text
Original Array [1, 2, 1, 1, 2, 4, 6, 7, 8, 8]
Unique Array: [1, 2, 4, 6, 7, 8]
```

## 3. Line-by-line explanation

1. `numArr: number[]` means the function accepts an array of numbers.
2. `: number[]` after the function parameters means the function returns an array of numbers.
3. `uniArr` stores the unique numbers that will be returned.
4. `new Map<number, number>()` creates a Map with number keys and number values.
5. The first `for...of` loop visits each number in the input.
6. `numCount.get(num)` retrieves the current frequency of that number.
7. `|| 0` provides a default value of zero if the number is not in the Map yet.
8. `+ 1` increments the frequency, and `set()` stores the updated count.
9. The second loop uses `for...of` to iterate over the Map entries.
10. `for (const [num, count] of numCount)` uses array destructuring to get the key (`num`) and value (`count`) from each Map entry.
11. `uniArr.push(num)` adds each Map key to the result array.
12. `return uniArr` returns the unique numbers.

## 4. Important observation: frequency is being calculated but not used

Your program counts every number in the Map, but the second loop only uses `num`. The `count` variable is not used.

That means the Map's frequency values are unnecessary if the only requirement is to extract unique numbers.

### Cleaner solution using Set

```typescript
function uniqueNumbers(numArr: number[]): number[] {
    return [...new Set(numArr)];
}

const numArr = [1, 2, 1, 1, 2, 4, 6, 7, 8, 8];

console.log("Original Array:", numArr);
console.log("Unique Array:", uniqueNumbers(numArr));
```

**Output:**

```text
Original Array: [1, 2, 1, 1, 2, 4, 6, 7, 8, 8]
Unique Array: [1, 2, 4, 6, 7, 8]
```

### How does `[...new Set(numArr)]` work?

- `new Set(numArr)` creates a Set containing only unique values.
- A Set automatically ignores duplicate values.
- `[...set]` uses the spread operator to convert the Set into an array.
- Set preserves insertion order, so the first occurrence order is retained.

## 5. Dry run of your Map approach

Input:

```text
[1, 2, 1, 1, 2, 4, 6, 7, 8, 8]
```

After the first loop, the Map contains:

| Number (key) | Frequency (value) |
|---:|---:|
| 1 | 3 |
| 2 | 2 |
| 4 | 1 |
| 6 | 1 |
| 7 | 1 |
| 8 | 2 |

The second loop reads each Map entry and pushes its key into `uniArr`.

| Map key | Map value | Action | Result array |
|---:|---:|---|---|
| 1 | 3 | Push 1 | `[1]` |
| 2 | 2 | Push 2 | `[1, 2]` |
| 4 | 1 | Push 4 | `[1, 2, 4]` |
| 6 | 1 | Push 6 | `[1, 2, 4, 6]` |
| 7 | 1 | Push 7 | `[1, 2, 4, 6, 7]` |
| 8 | 2 | Push 8 | `[1, 2, 4, 6, 7, 8]` |

Final result: `[1, 2, 4, 6, 7, 8]`

## 6. Time and space complexity

Let:
- `n` = total number of elements in the input array.
- `k` = number of unique numbers.

### Your Map approach

| Operation | Complexity |
|---|---|
| Build the frequency Map | O(n) average |
| Iterate through Map entries | O(k) |
| Overall time | **O(n)** average |
| Space | **O(k)** |

In the worst case, every input number is unique, so `k = n` and space complexity is O(n).

### Set approach

| Operation | Complexity |
|---|---|
| Create Set from input | O(n) average |
| Convert Set to array | O(k) |
| Overall time | **O(n)** average |
| Space | **O(k)** for the Set and returned array |

The Set approach is simpler and avoids storing frequency counts.

## 7. Edge cases and expected results

| Test case | Input | Expected unique array |
|---|---|---|
| Normal input | `[1, 2, 1, 2, 3]` | `[1, 2, 3]` |
| All repeated | `[5, 5, 5, 5]` | `[5]` |
| All unique | `[1, 2, 3, 4]` | `[1, 2, 3, 4]` |
| Empty array | `[]` | `[]` |
| One element | `[7]` | `[7]` |
| Zero values | `[0, 0, 1, 0]` | `[0, 1]` |
| Negative values | `[-1, 2, -1, 3]` | `[-1, 2, 3]` |

Both the Map and Set versions handle these examples.

## 8. Common interview follow-up questions

### Q1. What is the difference between unique numbers and duplicate numbers?

- Unique-number extraction returns every distinct number once.
- Duplicate-number detection returns only numbers that occur more than once.

Example input: `[1, 2, 1, 3, 2, 4]`

- Unique numbers: `[1, 2, 3, 4]`
- Duplicate numbers: `[1, 2]`

### Q2. Why does Map return only unique keys?

A Map can contain only one entry per key. When the same key is set again, its value is updated rather than creating another entry.

### Q3. Why is `count` not needed in the second loop?

The goal is to collect each Map key once. The count is useful for frequency analysis, but it does not affect unique-number extraction.

### Q4. Why use Set instead of Map here?

Set is designed to store unique values. It directly removes duplicates without the extra step of counting frequencies.

### Q5. What does the spread operator do?

The spread operator (`...`) expands an iterable's values. In `[...new Set(numArr)]`, it copies the Set's values into a new array.

### Q6. Does the result preserve the original order?

Yes. JavaScript Map and Set preserve insertion order. The result contains values in the order of their first appearance in the input.

### Q7. What if the input is `null` or `undefined`?

The declared function expects a number array. Passing `null` or `undefined` will cause a runtime error. If the function must accept these values, validate the input or widen its TypeScript parameter type and return an empty array for missing input.

## 9. Quick interview revision

| Concept | Key point |
|---|---|
| Problem | Extract distinct numbers from an array |
| Map | Stores unique keys and associated values |
| Set | Stores unique values directly |
| `Map.set()` | Inserts or updates a key |
| `Map.get()` | Retrieves the value for a key |
| `for...of` | Iterates over iterable values |
| `[num, count]` | Destructures a Map entry |
| `push()` | Adds an element to an array |
| Spread operator | Expands iterable values |
| Map time complexity | O(n) average |
| Map space complexity | O(k) |
| Set time complexity | O(n) average |
| Set space complexity | O(k), plus the returned array |

## 10. Ready-to-say interview explanation

"I used a Map to store each number as a unique key. In the first loop, I count how many times each number appears. In the second loop, I iterate over the Map keys and add each key to the result array. Since Map keys are unique, the result contains every number only once and preserves the order of first appearance. The average time complexity is O(n), and the space complexity is O(k), where k is the number of unique numbers. If the requirement is only to extract unique values, I can simplify this further using a Set."
