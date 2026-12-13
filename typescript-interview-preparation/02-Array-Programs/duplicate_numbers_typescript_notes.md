# Finding Duplicate Numbers in TypeScript – Interview Notes

## 1. Problem statement

Given an array of numbers, find all numbers that appear more than once.

**Example input:**
```typescript
[1, 2, 1, 1, 2, 4, 6, 7, 8, 8]
```

**Expected output:**
```text
[1, 2, 8]
```

Each duplicate number should appear only once in the output, even if it occurs more than twice in the input.

## 2. Recommended solution: Map frequency approach

```typescript
function numFrequency(numArr: number[]): number[] {
    const dupArr: number[] = [];
    const numCount = new Map<number, number>();

    // Step 1: Count the frequency of each number
    for (const num of numArr) {
        numCount.set(num, (numCount.get(num) ?? 0) + 1);
    }

    // Step 2: Collect numbers whose frequency is greater than 1
    for (const [num, count] of numCount) {
        if (count > 1) {
            dupArr.push(num);
        }
    }

    return dupArr;
}

const numArr = [1, 2, 1, 1, 2, 4, 6, 7, 8, 8];
console.log("Duplicate numbers:", numFrequency(numArr));
```

**Output:**
```text
Duplicate numbers: [1, 2, 8]
```

### How the code works

1. `dupArr` stores numbers that occur more than once.
2. `numCount` is a Map: each number is a key and its frequency is the value.
3. The first loop visits every array element and updates its frequency.
4. `numCount.get(num)` retrieves the current count.
5. `?? 0` uses zero when the number is not yet in the Map (`get()` returns `undefined`).
6. `+ 1` increments the count, and `set()` stores it.
7. The second loop visits each Map entry.
8. If `count > 1`, the number is added to `dupArr`.
9. The function returns the duplicate numbers.

### Dry run

Input: `[1, 2, 1, 1, 2, 4, 6, 7, 8, 8]`

Frequency Map after the first loop:

| Number | Frequency |
|---:|---:|
| 1 | 3 |
| 2 | 2 |
| 4 | 1 |
| 6 | 1 |
| 7 | 1 |
| 8 | 2 |

Second loop:

| Number | Count | `count > 1`? | Action |
|---:|---:|---|---|
| 1 | 3 | Yes | Add 1 |
| 2 | 2 | Yes | Add 2 |
| 4 | 1 | No | Skip |
| 6 | 1 | No | Skip |
| 7 | 1 | No | Skip |
| 8 | 2 | Yes | Add 8 |

Final result: `[1, 2, 8]`

## 3. Alternative solution: Set approach

Use this approach when the requirement is only to find duplicates, not to calculate every number's frequency.

```typescript
function findDuplicates(arr: number[]): number[] {
    const seen = new Set<number>();
    const duplicates = new Set<number>();

    for (const num of arr) {
        if (seen.has(num)) {
            duplicates.add(num);
        } else {
            seen.add(num);
        }
    }

    return [...duplicates];
}

console.log(findDuplicates([1, 2, 1, 1, 2, 4, 6, 7, 8, 8]));
```

**Output:**
```text
[1, 2, 8]
```

### How the Set approach works

- `seen` stores numbers encountered for the first time.
- `seen.has(num)` checks whether the number has already appeared.
- If it has appeared, add it to `duplicates`.
- Otherwise, add it to `seen`.
- `duplicates` is also a Set, so each duplicate is stored only once.
- `[...duplicates]` converts the Set into an array.

### Why use two Sets?

The first Set tracks whether a number has appeared before. The second Set stores repeated numbers without storing the same duplicate more than once.

## 4. Map vs Set approach

| Point | Map approach | Set approach |
|---|---|---|
| Main purpose | Count frequency | Track whether seen before |
| Stores | Number and count | Unique values |
| Finds duplicates | Yes | Yes |
| Gives frequency | Yes | No |
| Data structures | One Map | Two Sets |
| Best use | Frequency-related questions | Duplicate-only questions |

**Interview tip:** Choose Map when the interviewer asks for counts. Choose Set when the interviewer only asks which values are duplicated.

## 5. Time and space complexity

Let:
- `n` = total number of elements in the input array.
- `k` = number of unique elements.

### Map approach

| Operation | Complexity |
|---|---|
| Build the frequency Map | O(n) average |
| Iterate over unique Map entries | O(k) |
| Overall time | **O(n)** average |
| Space | **O(k)** |

In the worst case, all numbers are unique, so `k = n` and space becomes O(n).

### Set approach

| Operation | Complexity |
|---|---|
| Traverse the input array | O(n) average |
| Set lookup and insertion | O(1) average per operation |
| Overall time | **O(n)** average |
| Space | **O(n)** |

Set operations are average O(1); pathological hash behavior can affect worst-case performance.

**Ready-to-say answer:** "The Map solution takes O(n) average time because it traverses the input to build the frequency Map and then iterates over the unique entries. Its space complexity is O(k), where k is the number of unique values. The Set solution also takes O(n) average time and O(n) space."

## 6. Edge cases and test examples

| Test case | Input | Expected duplicates |
|---|---|---|
| Normal input | `[1, 2, 1, 2, 3]` | `[1, 2]` |
| One repeated value | `[1, 1, 1, 1]` | `[1]` |
| No duplicates | `[1, 2, 3, 4]` | `[]` |
| Empty array | `[]` | `[]` |
| Zero repeated | `[0, 0, 1, 2]` | `[0]` |
| Negative values | `[-1, -1, 2, 2]` | `[-1, 2]` |
| Multiple repetitions | `[1, 2, 1, 2, 1]` | `[1, 2]` |
| One element | `[5]` | `[]` |

Both solutions handle these examples and return each duplicated number only once.

## 7. Return duplicate numbers with their frequencies

If the interviewer asks for the duplicate number and its count, return a Map containing only entries whose count is greater than one.

```typescript
function duplicateFrequency(arr: number[]): Map<number, number> {
    const numCount = new Map<number, number>();

    for (const num of arr) {
        numCount.set(num, (numCount.get(num) ?? 0) + 1);
    }

    const duplicates = new Map<number, number>();

    for (const [num, count] of numCount) {
        if (count > 1) {
            duplicates.set(num, count);
        }
    }

    return duplicates;
}

const numbers = [1, 2, 1, 1, 2, 4, 6, 7, 8, 8];
console.log(duplicateFrequency(numbers));
```

**Expected result:**
```text
1 => 3
2 => 2
8 => 2
```

- `1` appears 3 times.
- `2` appears 2 times.
- `8` appears 2 times.

## 8. Common interview follow-up questions

### Q1. Why did you use Map?

Map stores each unique number as a key and its frequency as a value. It makes frequency counting straightforward.

### Q2. Why use `?? 0`?

The first time a number is encountered, `Map.get()` returns `undefined`. The nullish coalescing operator (`??`) supplies zero so that the count can start at one.

```typescript
numCount.set(num, (numCount.get(num) ?? 0) + 1);
```

### Q3. What is the difference between `||` and `??`?

- `||` uses the right-hand value if the left side is falsy, such as `0`, `false`, `""`, `null`, or `undefined`.
- `??` uses the right-hand value only if the left side is `null` or `undefined`.

For this Map lookup, both work because a stored frequency is a positive number. `??` communicates the intended fallback more precisely.

### Q4. Why return the array instead of logging inside the function?

Returning a value makes the function reusable. The caller can log it, test it, compare it, or pass it to another function.

### Q5. Why use `const` instead of `let`?

`const` prevents reassignment of the variable. It does not prevent modifying the contents of an array, Map, or Set.

### Q6. Does the output preserve the order of first appearance?

Yes. Map and Set preserve insertion order. The Map solution returns duplicates in the order their keys first appeared in the input.

### Q7. Can we solve this using nested loops?

Yes. Compare each element with the other elements and collect repeated values. However, a straightforward nested-loop solution takes O(n²) time, so Map or Set is generally more efficient.

## 9. Quick interview revision

| Concept | Key point |
|---|---|
| Problem | Find repeated numbers in an array |
| Map | Stores each number and its frequency |
| Set | Stores unique values |
| `get()` | Retrieves a frequency |
| `set()` | Inserts or updates a frequency |
| `has()` | Checks whether a value exists |
| `?? 0` | Defaults only for null or undefined |
| `count > 1` | Identifies duplicates |
| `[...set]` | Converts a Set into an array |
| Map time complexity | O(n) average |
| Map space complexity | O(k) |
| Set time complexity | O(n) average |
| Set space complexity | O(n) |

## 10. Ready-to-say interview explanation

"I used a Map to count how many times each number appears in the input array. In the first iteration, I update the frequency of every number. In the second iteration, I check which numbers have a count greater than one and add them to the result array. This avoids returning the same duplicate multiple times. The average time complexity is O(n), and the space complexity is O(k), where k is the number of unique numbers."

**Remember:** If the requirement is to find duplicates, use Set. If the requirement is to count occurrences, use Map.
