# TypeScript Coding Practice Notes for Senior SDET Interviews

A structured collection of array, string, Map, Set, searching, sorting, and number-based coding problems based on the practice programs provided.

> **Language:** TypeScript  
> **Level:** Beginner to intermediate  
> **Focus:** Interview-ready logic, readable code, edge cases, complexity, and common follow-up questions.

---

## Contents

1. Character frequency in a string
2. Number frequency in an array
3. Find all duplicate numbers
4. Remove duplicate numbers
5. Find largest and second-largest distinct numbers
6. Find the first repeated number
7. Find the first repeated number and its index
8. Find the first non-repeating number and its index
9. Find one missing number from a range
10. Find all missing numbers in a range
11. Count occurrences of a particular number
12. Find all pairs for a target sum
13. Find the smallest and largest digits in a number
14. Find prime numbers in a range
15. Quick interview revision: data structures and complexity
16. Common interview follow-up questions

---

## General TypeScript reminders

- Use `number[]` for an array of numbers, not `number`.
- Use `string` for a string.
- Use `===` for strict equality.
- `Map<K, V>` stores key-value pairs. Use it when you need counts or values associated with keys.
- `Set<T>` stores unique values. Use it when you only need to track whether a value has appeared.
- `Map.get(key)` can return `undefined`; `map.get(key) ?? 0` is a clear default when counting.
- Array indexes start at `0`.
- `findIndex()` returns `-1` when no matching element is found.
- JavaScript's default `.sort()` compares values as strings. For numeric ascending order, use `.sort((a, b) => a - b)`.

---

# P1. Count character frequency in a string

### Problem

Count how many times each character appears in a string.

**Input**

```typescript
const inputStr = "Apple";
```

**Expected frequency**

```text
A = 1
p = 2
l = 1
e = 1
```

### Recommended program

```typescript
function countCharFrequency(str: string): Map<string, number> {
    const freqMap = new Map<string, number>();

    for (const char of str) {
        freqMap.set(char, (freqMap.get(char) ?? 0) + 1);
    }

    return freqMap;
}

const inputStr = "Apple";
console.log(countCharFrequency(inputStr));
```

### Explanation

1. Create an empty Map.
2. Loop through each character in the string.
3. Read the current count from the Map. If the character is not present, use `0`.
4. Increase the count and store it back in the Map.

### Important detail

This solution is case-sensitive. Therefore, `A` and `a` are treated as different characters.

To make it case-insensitive:

```typescript
const result = countCharFrequency(inputStr.toLowerCase());
```

### Edge cases

| Input | Expected behavior |
|---|---|
| `""` | Empty Map |
| `"aaaa"` | `a = 4` |
| `"Apple"` | `A = 1`, `p = 2`, `l = 1`, `e = 1` |
| `"Aa"` | `A = 1`, `a = 1` with the original case-sensitive program |
| `"a a"` | Space is also counted as a character |

### Complexity

- **Time:** O(n), where n is the number of characters.
- **Space:** O(k), where k is the number of distinct characters.

### Interview questions

- Why use a Map?
- What does `map.get(char) ?? 0` do?
- How would you make the count case-insensitive?
- Would spaces and special characters be counted?

---

# P2. Count number frequency in an array

### Problem

Count how many times each number appears.

**Input**

```typescript
const numArr = [1, 3, 5, 6, 6, 7];
```

**Expected frequency**

```text
1 -> 1
3 -> 1
5 -> 1
6 -> 2
7 -> 1
```

### Recommended program

```typescript
function countNumFrequency(numArr: number[]): Map<number, number> {
    const freqMap = new Map<number, number>();

    for (const num of numArr) {
        freqMap.set(num, (freqMap.get(num) ?? 0) + 1);
    }

    return freqMap;
}

const numArr = [1, 3, 5, 6, 6, 7];
console.log(countNumFrequency(numArr));
```

### Explanation

The logic is the same as character frequency, but the Map uses numbers as keys.

- Key: number from the array.
- Value: number of times that number appears.

### Edge cases

| Input | Expected behavior |
|---|---|
| `[]` | Empty Map |
| `[5]` | `5 -> 1` |
| `[2, 2, 2]` | `2 -> 3` |
| `[0, -1, 0]` | `0 -> 2`, `-1 -> 1` |

### Complexity

- **Time:** O(n) average.
- **Space:** O(k), where k is the number of distinct numbers.

### Interview questions

- Why is a Map suitable for frequency counting?
- What happens when a key is not present?
- Can you solve this using a plain object?
- How would you find the number with the highest frequency?

---

# P3. Find all duplicate numbers in an array

### Problem

Return each number that appears more than once. Return each duplicate value only once.

**Input**

```typescript
const numArr = [1, 3, 5, 6, 6, 7, 1, 1];
```

**Output**

```text
[1, 6]
```

### Recommended program: Map

```typescript
function findDuplicateNumbers(numArr: number[]): number[] {
    const freqMap = new Map<number, number>();
    const duplicates: number[] = [];

    for (const num of numArr) {
        freqMap.set(num, (freqMap.get(num) ?? 0) + 1);
    }

    for (const [num, count] of freqMap) {
        if (count > 1) {
            duplicates.push(num);
        }
    }

    return duplicates;
}

const numArr = [1, 3, 5, 6, 6, 7, 1, 1];
console.log(findDuplicateNumbers(numArr));
```

### Explanation

1. Count the frequency of every number using a Map.
2. Traverse the Map.
3. If a number's count is greater than `1`, add it to the duplicate array.

### Alternative: Set

If you only need duplicate values and do not need frequency counts, a Set-based solution is shorter:

```typescript
function findDuplicateNumbers(numArr: number[]): number[] {
    const seen = new Set<number>();
    const duplicates = new Set<number>();

    for (const num of numArr) {
        if (seen.has(num)) {
            duplicates.add(num);
        } else {
            seen.add(num);
        }
    }

    return [...duplicates];
}
```

### Edge cases

| Input | Output |
|---|---|
| `[]` | `[]` |
| `[1, 2, 3]` | `[]` |
| `[5, 5]` | `[5]` |
| `[1, 1, 1, 1]` | `[1]` |
| `[0, -1, 0, -1]` | `[0, -1]` |

### Complexity

- **Map approach:** O(n) average time and O(k) space.
- **Set approach:** O(n) average time and O(k) space.

### Interview questions

- What is the difference between Map and Set?
- How would you return the frequency as well as the duplicate values?
- How would you find only the first duplicate?

---

# P4. Remove duplicate numbers from an array

### Problem

Return an array containing each distinct number once, preserving the original order of first appearance.

**Input**

```typescript
const numArr = [1, 3, 5, 6, 6, 7, 1, 1];
```

**Output**

```text
[1, 3, 5, 6, 7]
```

### Recommended program: Set

```typescript
function removeDuplicates(numArr: number[]): number[] {
    return [...new Set(numArr)];
}

const numArr = [1, 3, 5, 6, 6, 7, 1, 1];

console.log("Original array:", numArr);
console.log("After removing duplicates:", removeDuplicates(numArr));
```

### Explanation

- A Set stores only unique values.
- Adding an existing value does not create another entry.
- The spread operator `...` converts the Set back into an array.
- Set preserves insertion order.

### Alternative: Map

A Map can also be used, but it is unnecessary when only unique values are needed:

```typescript
function removeDuplicates(numArr: number[]): number[] {
    const uniqueMap = new Map<number, boolean>();

    for (const num of numArr) {
        uniqueMap.set(num, true);
    }

    return [...uniqueMap.keys()];
}
```

### Edge cases

| Input | Output |
|---|---|
| `[]` | `[]` |
| `[1, 1, 1]` | `[1]` |
| `[1, 2, 3]` | `[1, 2, 3]` |
| `[0, 0, -1, -1]` | `[0, -1]` |

### Complexity

- **Time:** O(n) average.
- **Space:** O(k), where k is the number of unique values.

### Interview questions

- What does `new Set(array)` do?
- Does Set preserve insertion order?
- What is the difference between removing duplicates and finding duplicates?

---

# P5. Find the largest and second-largest distinct numbers

### Problem

Find the largest and second-largest **distinct** values in an array.

**Input**

```typescript
const numArr = [1, 3, 5, 6, 6, 7, 1, 1];
```

**Output**

```text
largest: 7
secondLargest: 6
```

### Recommended optimized program: One pass

```typescript
function findLargest(numArr: number[]): {
    largest: number | null;
    secondLargest: number | null;
} {
    let largest = -Infinity;
    let secondLargest = -Infinity;

    for (const num of numArr) {
        if (!Number.isFinite(num)) {
            continue;
        }

        if (num > largest) {
            secondLargest = largest;
            largest = num;
        } else if (num > secondLargest && num < largest) {
            secondLargest = num;
        }
    }

    return {
        largest: largest === -Infinity ? null : largest,
        secondLargest: secondLargest === -Infinity ? null : secondLargest
    };
}

const numArr = [1, 3, 5, 6, 6, 7, 1, 1];
console.log(findLargest(numArr));
```

### Explanation

Maintain two variables:

- `largest`: the largest number found so far.
- `secondLargest`: the second-largest distinct number found so far.

For every number:

1. If it is greater than `largest`, move the old largest into `secondLargest`, then update `largest`.
2. Otherwise, if it is smaller than `largest` but greater than `secondLargest`, update `secondLargest`.
3. Equal values do not replace the second-largest value.

`Number.isFinite()` skips `NaN`, `Infinity`, and `-Infinity`. If the interview problem guarantees ordinary finite numbers, this validation can be omitted.

### Dry run

Input: `[1, 3, 5, 6, 6, 7]`

| Number | Largest | Second largest |
|---:|---:|---:|
| 1 | 1 | Not found |
| 3 | 3 | 1 |
| 5 | 5 | 3 |
| 6 | 6 | 5 |
| 6 | 6 | 5 |
| 7 | 7 | 6 |

### Edge cases

| Input | Largest | Second largest |
|---|---:|---:|
| `[1, 3, 5]` | 5 | 3 |
| `[5, 5, 5]` | 5 | `null` |
| `[10]` | 10 | `null` |
| `[]` | `null` | `null` |
| `[-10, -5, -20]` | -5 | -10 |
| `[0, -1, -2]` | 0 | -1 |

### Complexity

- **Time:** O(n).
- **Extra space:** O(1).

### Alternative: Set + sorting

This is easier to understand but less efficient:

```typescript
function findLargestBySorting(numArr: number[]): {
    largest: number | null;
    secondLargest: number | null;
} {
    const uniqueNumbers = [...new Set(numArr.filter(Number.isFinite))];
    uniqueNumbers.sort((a, b) => a - b);

    return {
        largest: uniqueNumbers[uniqueNumbers.length - 1] ?? null,
        secondLargest: uniqueNumbers[uniqueNumbers.length - 2] ?? null
    };
}
```

- **Time:** O(n + k log k).
- **Extra space:** O(k).

### Interview questions

- What if all numbers are the same?
- What if the array has only one element?
- What if all numbers are negative?
- Why use `-Infinity` as the initial value?
- How can you solve this without sorting?
- What is the difference between second-largest and second-largest distinct?

---

# P6. Find the first repeated element

### Problem

Return the first number encountered during traversal that has already appeared earlier.

**Input**

```typescript
const numArr = [1, 3, 5, 6, 1, 7, 1, 1];
```

**Output**

```text
1
```

### Recommended program: Set

```typescript
function findFirstDuplicate(numArr: number[]): number | null {
    const numSet = new Set<number>();

    for (const num of numArr) {
        if (numSet.has(num)) {
            return num;
        }

        numSet.add(num);
    }

    return null;
}

const numArr = [1, 3, 5, 6, 1, 7, 1, 1];
console.log("First duplicate:", findFirstDuplicate(numArr));
```

### Explanation

1. Create an empty Set.
2. Traverse the array.
3. If the current number is already in the Set, return it.
4. Otherwise, add it to the Set.
5. If no duplicate is found, return `null`.

### Important distinction

This finds the first duplicate **encountered while scanning from left to right**. It does not necessarily find the value whose first occurrence is at the smallest index among all duplicated values.

### Edge cases

| Input | Output |
|---|---|
| `[]` | `null` |
| `[1, 2, 3]` | `null` |
| `[5, 5]` | `5` |
| `[1, 2, 1, 2]` | `1` |
| `[0, 1, 0]` | `0` |

### Complexity

- **Time:** O(n) average.
- **Space:** O(n).

### Interview questions

- Why use a Set instead of nested loops?
- What does `Set.has()` return?
- What should the function return if there is no duplicate?
- How would you return the index as well?

---

# P7. Find the first repeated element and its index

### Problem

Return the first repeated number and the index where its repeated occurrence is found.

**Input**

```typescript
const numArr = [1, 3, 5, 6, 1, 7, 1, 1];
```

**Output**

```text
{ duplicate: 1, index: 4 }
```

### Recommended program: Set + entries()

```typescript
function findFirstDuplicate(numArr: number[]): {
    duplicate: number | null;
    index: number | null;
} {
    const numSet = new Set<number>();

    for (const [index, num] of numArr.entries()) {
        if (numSet.has(num)) {
            return { duplicate: num, index: index };
        }

        numSet.add(num);
    }

    return { duplicate: null, index: null };
}

const numArr = [1, 3, 5, 6, 1, 7, 1, 1];
console.log(findFirstDuplicate(numArr));
```

### Explanation

- `entries()` provides both the index and value.
- The first item in the pair is the index.
- The second item is the value.
- When the value is already in the Set, return the current index. This is the index of the repeated occurrence.

### Alternative: Traditional for loop

```typescript
for (let i = 0; i < numArr.length; i++) {
    const num = numArr[i];

    if (numSet.has(num)) {
        return { duplicate: num, index: i };
    }

    numSet.add(num);
}
```

### Which index method should you choose?

| Method | Use |
|---|---|
| `entries()` | Best when you need index and value together |
| Traditional `for` | Best when you need full control over the index |
| `forEach()` | Useful for processing all items, but cannot stop the outer function with `break` |
| `findIndex()` | Useful when you need the first index matching a condition |

### Edge cases

| Input | Output |
|---|---|
| `[]` | `{ duplicate: null, index: null }` |
| `[1, 2, 3]` | `{ duplicate: null, index: null }` |
| `[5, 5]` | `{ duplicate: 5, index: 1 }` |
| `[1, 2, 1]` | `{ duplicate: 1, index: 2 }` |

### Complexity

- **Time:** O(n) average.
- **Space:** O(n).

### Interview questions

- Does the returned index represent the first or second occurrence?
- What does `entries()` return?
- What is the difference between `find()` and `findIndex()`?
- Why is `forEach()` less convenient when you need to return early?

---

# P8. Find the first non-repeating element and its index

### Problem

Find the first number that appears exactly once and return its index.

**Input**

```typescript
const numArr = [1, 3, 5, 6, 1, 7, 1, 1];
```

**Output**

```text
{ number: 3, index: 1 }
```

### Recommended program: Map + entries()

```typescript
function firstNonRepeating(numArr: number[]): {
    number: number | null;
    index: number | null;
} {
    const numMap = new Map<number, number>();

    // Step 1: Count frequency
    for (const num of numArr) {
        numMap.set(num, (numMap.get(num) ?? 0) + 1);
    }

    // Step 2: Find the first number with frequency 1
    for (const [index, num] of numArr.entries()) {
        if (numMap.get(num) === 1) {
            return { number: num, index: index };
        }
    }

    return { number: null, index: null };
}

const numArr = [1, 3, 5, 6, 1, 7, 1, 1];
console.log(firstNonRepeating(numArr));
```

### Explanation

This requires two passes:

1. The first pass counts how often each number appears.
2. The second pass checks the original array from left to right.
3. The first number with a frequency of exactly `1` is returned with its index.

The second pass is important because it preserves the original array order.

### Alternative: Map + findIndex()

```typescript
const index = numArr.findIndex(num => numMap.get(num) === 1);

return {
    number: index === -1 ? null : numArr[index],
    index: index === -1 ? null : index
};
```

Use `findIndex()` when the main goal is to find the first index that satisfies a condition.

### Edge cases

| Input | Output |
|---|---|
| `[]` | `{ number: null, index: null }` |
| `[1, 1, 2, 2]` | `{ number: null, index: null }` |
| `[5]` | `{ number: 5, index: 0 }` |
| `[1, 2, 2, 3]` | `{ number: 1, index: 0 }` |
| `[0, 1, 0, 2]` | `{ number: 1, index: 1 }` |

### Complexity

- **Time:** O(n).
- **Space:** O(k), where k is the number of distinct values.

### Interview questions

- What is the difference between repeated and non-repeating elements?
- Why do we need two loops?
- Why not return the first Map entry with count 1?
- How can you get the index using `findIndex()`?
- What should happen if every number repeats?

---

# P9. Find one missing number from a range

### Problem

An array contains numbers from `1` to `N`, with exactly one number missing. Find the missing number.

**Input**

```typescript
const numArr = [1, 2, 3, 5, 6];
```

**Output**

```text
4
```

### Recommended program: Sum formula

```typescript
function findMissingNumber(numArr: number[]): number {
    const n = numArr.length + 1;

    const expectedSum = (n * (n + 1)) / 2;

    const actualSum = numArr.reduce((sum, num) => sum + num, 0);

    return expectedSum - actualSum;
}

const numArr = [1, 2, 3, 5, 6];
console.log("Missing number:", findMissingNumber(numArr));
```

### Explanation

The sum of numbers from `1` to `N` is:

```text
N * (N + 1) / 2
```

1. Since one number is missing, calculate N as `array.length + 1`.
2. Calculate the expected sum.
3. Calculate the actual sum of the array.
4. Subtract actual sum from expected sum.

### Dry run

Input: `[1, 2, 3, 5, 6]`

- Array length = 5
- N = 6
- Expected sum = `6 * 7 / 2 = 21`
- Actual sum = `1 + 2 + 3 + 5 + 6 = 17`
- Missing number = `21 - 17 = 4`

### Edge cases under the same assumptions

| Input | Output |
|---|---:|
| `[1, 2, 4, 5]` | 3 |
| `[2, 3, 4, 5]` | 1 |
| `[1, 2, 3, 4]` | 5 |
| `[1]` | 2 |
| `[]` | 1 |

### Important assumptions

The sum formula above assumes:

- The intended range starts at `1`.
- The range ends at `N = array.length + 1`.
- Exactly one number is missing.
- There are no duplicates or out-of-range values.

It does **not** correctly solve an arbitrary range such as `[0, 1, 2, 3, 5, 6, 7, 8, 9]` using `N = length + 1`, because that input has a different range definition.

### XOR alternative

XOR can find the missing value without adding all numbers:

```typescript
function findMissingNumberXOR(numArr: number[]): number {
    const n = numArr.length + 1;
    let result = 0;

    for (let i = 1; i <= n; i++) {
        result ^= i;
    }

    for (const num of numArr) {
        result ^= num;
    }

    return result;
}
```

XOR properties used:

- `x ^ x = 0`
- `x ^ 0 = x`
- XOR is order-independent.

### Complexity

- **Sum formula:** O(n) time, O(1) extra space.
- **XOR:** O(n) time, O(1) extra space.

### Interview questions

- What if the range starts at zero?
- What if two numbers are missing?
- What if duplicates exist?
- Why can integer overflow matter with the sum formula?
- Can you solve it using XOR?

---

# P10. Find all missing numbers in a range

### Problem

Find every missing number between the minimum and maximum values in the array.

**Input**

```typescript
const numArr = [0, 1, 1, 2, 2, 2, 3, 5, 6, 7, 8, 9, 15];
```

**Output**

```text
[4, 10, 11, 12, 13, 14]
```

### Simple program: includes()

```typescript
function findMissingNumbers(numArr: number[]): number[] {
    if (numArr.length === 0) {
        return [];
    }

    const min = Math.min(...numArr);
    const max = Math.max(...numArr);
    const missingNumbers: number[] = [];

    for (let i = min; i <= max; i++) {
        if (!numArr.includes(i)) {
            missingNumbers.push(i);
        }
    }

    return missingNumbers;
}

const numArr = [0, 1, 1, 2, 2, 2, 3, 5, 6, 7, 8, 9, 15];
console.log(findMissingNumbers(numArr));
```

### Optimized program: Set

The `includes()` approach searches the array again for every candidate number. A Set makes membership checks faster on average.

```typescript
function findMissingNumbers(numArr: number[]): number[] {
    if (numArr.length === 0) {
        return [];
    }

    const numSet = new Set(numArr);
    const min = Math.min(...numArr);
    const max = Math.max(...numArr);
    const missingNumbers: number[] = [];

    for (let i = min; i <= max; i++) {
        if (!numSet.has(i)) {
            missingNumbers.push(i);
        }
    }

    return missingNumbers;
}

const numArr = [0, 1, 1, 2, 2, 2, 3, 5, 6, 7, 8, 9, 15];
console.log(findMissingNumbers(numArr));
```

### Explanation

1. Find the minimum and maximum values.
2. Put the array values into a Set.
3. Loop from minimum to maximum.
4. If a number is not in the Set, add it to the missing-number array.

### Edge cases

| Input | Output |
|---|---|
| `[]` | `[]` |
| `[1, 2, 3]` | `[]` |
| `[1, 3]` | `[2]` |
| `[5, 5, 5]` | `[]` |
| `[0, 2, 4]` | `[1, 3]` |

### Complexity

Let n be the input length and R be the size of the range from minimum to maximum.

- **With `includes()`:** O(R × n) time.
- **With Set:** O(n + R) average time.
- **Space:** O(n + m), where m is the number of missing values returned.

### Important distinction

This program finds gaps only between the minimum and maximum values. It does not report values outside that range. If the interviewer gives an expected range such as `1` to `N`, use those explicit boundaries instead of calculating min and max from the array.

### Interview questions

- Why is Set faster than repeatedly using `includes()`?
- What if the range is very large?
- What if the expected range is supplied separately?
- Does this program detect duplicates?

---

# P11. Count occurrences of a particular number

### Problem

Count how many times a selected number appears in an array.

**Input**

```typescript
const numArr = [1, 3, 5, 6, 6, 7, 1, 1];
const target = 1;
```

**Output**

```text
1 repeated 3 times
```

### Recommended program

```typescript
function countOccurrence(numArr: number[], target: number): number {
    const freqMap = new Map<number, number>();

    for (const num of numArr) {
        freqMap.set(num, (freqMap.get(num) ?? 0) + 1);
    }

    return freqMap.get(target) ?? 0;
}

const numArr = [1, 3, 5, 6, 6, 7, 1, 1];

console.log(`1 repeated ${countOccurrence(numArr, 1)} times`);
```

### Simpler alternative: filter()

If you only need the count of one target number, `filter()` is shorter:

```typescript
function countOccurrence(numArr: number[], target: number): number {
    return numArr.filter(num => num === target).length;
}
```

### Which should you use?

- Use `filter()` for a quick count of one target.
- Use a Map when you need frequency counts for many or all values.

### Edge cases

| Array | Target | Output |
|---|---:|---:|
| `[1, 1, 2]` | 1 | 2 |
| `[1, 2, 3]` | 5 | 0 |
| `[]` | 1 | 0 |
| `[0, 0, 0]` | 0 | 3 |

### Complexity

- **Map:** O(n) time and O(k) space.
- **Filter:** O(n) time and O(n) space for the filtered result in typical implementations.

### Interview questions

- When would you use Map instead of filter?
- What should be returned when the target is absent?
- How would you return the frequency of every number?

---

# P12. Find all pairs whose sum equals a target

### Problem

Find all pairs of elements whose sum equals the target. Each array position can be used only once in a pair.

**Input**

```typescript
const numArr = [1, 2, 3, 5, 6, 6, 7, 1, 1];
const target = 9;
```

**Output**

```text
[[3, 6], [3, 6], [2, 7]]
```

There are two occurrences of `6`, so both pairs `[3, 6]` are valid.

### Standard program: Nested loops

```typescript
function targetSum(numArr: number[], target: number): number[][] {
    const targetArr: number[][] = [];

    for (let i = 0; i < numArr.length; i++) {
        for (let j = i + 1; j < numArr.length; j++) {
            if (numArr[i] + numArr[j] === target) {
                targetArr.push([numArr[i], numArr[j]]);
            }
        }
    }

    return targetArr;
}

const numArr = [1, 2, 3, 5, 6, 6, 7, 1, 1];
console.log(targetSum(numArr, 9));
```

### Explanation

1. The outer loop selects the first number.
2. The inner loop checks only the elements after it.
3. If the sum equals the target, store the pair.
4. Starting `j` at `i + 1` prevents using the same array position twice and avoids reversed duplicate pairs.

### Optimized program: Map, returning unique value pairs

If the interviewer wants each **value pair only once**, regardless of repeated occurrences, use a Set to avoid duplicate pair values:

```typescript
function targetSumUniquePairs(numArr: number[], target: number): number[][] {
    const seen = new Set<number>();
    const pairKeys = new Set<string>();
    const result: number[][] = [];

    for (const num of numArr) {
        const complement = target - num;

        if (seen.has(complement)) {
            const pair = [Math.min(num, complement), Math.max(num, complement)];
            const key = `${pair[0]},${pair[1]}`;

            if (!pairKeys.has(key)) {
                pairKeys.add(key);
                result.push(pair);
            }
        }

        seen.add(num);
    }

    return result;
}
```

For the sample input, this returns:

```text
[[3, 6], [2, 7]]
```

### Important distinction

There are two possible requirements:

- **All index combinations / all occurrences:** use nested loops. The sample produces `[3, 6]` twice.
- **Unique value pairs:** use the Set-based optimized version. The sample produces `[3, 6]` once.

Always clarify this with the interviewer.

### Complexity

- **Nested loops:** O(n²) time; O(p) space for p returned pairs.
- **Set-based unique pairs:** O(n) average time; O(n) extra space.

### Edge cases

| Input | Target | Expected result |
|---|---:|---|
| `[1, 2, 3, 4]` | 5 | `[[1, 4], [2, 3]]` |
| `[5, 5]` | 10 | `[[5, 5]]` |
| `[1, 2, 3]` | 20 | `[]` |
| `[0, 0, 0]` | 0 | Three occurrence pairs with nested loops |
| `[]` | 9 | `[]` |

### Interview questions

- Return indices instead of values.
- Return only the first matching pair.
- Return all pairs.
- Return unique value pairs only.
- Optimize O(n²) to O(n).
- What if negative numbers are present?
- Can the same array position be used twice?

---

# P13. Find the smallest and largest digits in a number

### Problem

Find the smallest and largest digits in a positive integer.

**Input**

```typescript
const num = 102345;
```

**Output**

```text
Smallest: 0
Largest: 5
```

### Recommended program

```typescript
function findSmallestLargestDigit(num: number): {
    smallest: number;
    largest: number;
} {
    const digits = Math.abs(num).toString().split("").map(Number);

    return {
        smallest: Math.min(...digits),
        largest: Math.max(...digits)
    };
}

const num = 102345;
console.log(findSmallestLargestDigit(num));
```

### Explanation

1. Convert the number to a string.
2. Split it into individual digit characters.
3. Convert each character back to a number.
4. Use `Math.min()` and `Math.max()` to get the smallest and largest digits.

### Alternative: Sorting

```typescript
const num = 102345;
const digits = Math.abs(num).toString().split("").map(Number);
digits.sort((a, b) => a - b);

console.log("Smallest:", digits[0]);
console.log("Largest:", digits[digits.length - 1]);
```

### Edge cases

| Input | Smallest | Largest |
|---:|---:|---:|
| `102345` | 0 | 5 |
| `999` | 9 | 9 |
| `123` | 1 | 3 |
| `0` | 0 | 0 |
| `-582` | 2 | 8 |

### Complexity

For d digits:

- **Math.min/Math.max:** O(d) time and O(d) space for digit conversion.
- **Sorting:** O(d log d) time.

### Interview questions

- How do you handle a negative number?
- Can you solve this without converting the number to a string?
- What if the input is zero?
- Why is a numeric sort comparator needed?

---

# P14. Find prime numbers in a range

### Problem

Return all prime numbers between `min` and `max`, inclusive.

A prime number is a number greater than `1` that has exactly two positive divisors: `1` and itself.

**Input**

```typescript
primeNumber(1, 20);
```

**Output**

```text
[2, 3, 5, 7, 11, 13, 17, 19]
```

### Recommended optimized program: Check up to square root

```typescript
function primeNumber(min: number, max: number): number[] {
    const primeNums: number[] = [];

    for (let i = min; i <= max; i++) {
        if (i < 2) {
            continue;
        }

        let isPrime = true;

        for (let j = 2; j <= Math.sqrt(i); j++) {
            if (i % j === 0) {
                isPrime = false;
                break;
            }
        }

        if (isPrime) {
            primeNums.push(i);
        }
    }

    return primeNums;
}

console.log(primeNumber(1, 20));
```

### Explanation

1. Loop through each number in the requested range.
2. Skip numbers below `2`, because they are not prime.
3. Assume the current number is prime.
4. Test divisors from `2` up to the square root of the current number.
5. If a divisor is found, mark it as not prime and stop checking.
6. If no divisor is found, add the number to the result.

### Why check only up to `Math.sqrt(i)`?

If a number has a factor greater than its square root, it must also have a corresponding factor smaller than its square root.

For example, for `36`, the factor pairs include:

```text
2 × 18
3 × 12
4 × 9
6 × 6
```

Checking beyond `6` is unnecessary because the factor pairs repeat in reverse order.

### Edge cases

| Input | Output |
|---|---|
| `(1, 20)` | `[2, 3, 5, 7, 11, 13, 17, 19]` |
| `(2, 10)` | `[2, 3, 5, 7]` |
| `(1, 1)` | `[]` |
| `(10, 10)` | `[]` |
| `(0, 5)` | `[2, 3, 5]` |
| `(20, 30)` | `[23, 29]` |

### Complexity

Let n be the number of candidates in the range.

- **Time:** O(n × √max) as a simple upper-bound description.
- **Extra space:** O(k), where k is the number of prime numbers returned.

### Interview questions

- Why is `1` not a prime number?
- Why do we check only up to the square root?
- Why use `break`?
- What is the time complexity?
- Can you optimize the process further when finding all primes in a large range?

---

# 15. Quick interview revision

## When should you use Map, Set, or an array method?

| Requirement | Recommended technique |
|---|---|
| Count character frequency | Map |
| Count number frequency | Map |
| Find all duplicate values | Map or Set |
| Remove duplicates | Set |
| Find first duplicate | Set |
| Find first duplicate with index | Set + `entries()` |
| Find first non-repeating value | Map + second traversal |
| Find first non-repeating value with index | Map + `entries()` or `findIndex()` |
| Find largest and second largest | One-pass variables |
| Find missing number in `1..N` | Sum formula or XOR |
| Find all gaps in a range | Set |
| Count one target value | `filter()` or Map |
| Find all target-sum pairs | Nested loops; Set/Map for optimization |
| Find smallest/largest digit | `Math.min()` / `Math.max()` |
| Find prime numbers in a range | Divisor check up to square root |

## Complexity cheat sheet

| Operation / approach | Typical complexity |
|---|---:|
| Traverse an array | O(n) |
| Map `set()` / `get()` | O(1) average |
| Set `add()` / `has()` | O(1) average |
| `filter()` | O(n) time |
| `findIndex()` | O(n) time |
| `includes()` | O(n) time |
| Numeric sorting | O(n log n) time |
| Nested-loop pair search | O(n²) time |
| One-pass largest/second-largest | O(n) time, O(1) extra space |

---

# 16. Common interview follow-up questions

Prepare short explanations for these:

### Arrays and strings

1. What is the difference between an array and a string?
2. How do you reverse a string?
3. How do you check whether two strings are anagrams?
4. How do you find the first non-repeating character?
5. How do you remove duplicate characters from a string?

### Map and Set

1. What is the difference between Map and Set?
2. When would you use an object instead of a Map?
3. What does `Map.get()` return if a key does not exist?
4. Does Set preserve insertion order?
5. Why is Set useful for duplicate detection?

### Searching and sorting

1. What is the difference between `find()` and `findIndex()`?
2. What is the difference between `filter()` and `find()`?
3. Why do we use `(a, b) => a - b` for numeric sorting?
4. What is the difference between linear search and binary search?
5. What is the time complexity of sorting?

### Problem-solving and optimization

1. Can you reduce O(n²) to O(n)?
2. Can you solve the problem without extra space?
3. How do you handle empty arrays?
4. How do you handle null or undefined input?
5. How do you handle duplicate values and negative numbers?
6. What is the difference between time complexity and space complexity?

---

## Final interview strategy

For every coding problem, follow this sequence:

1. **Clarify the requirement:** Are duplicates allowed? Should you return values or indexes? Should you return one result or all results?
2. **Explain the approach:** Describe the logic before writing code.
3. **Write a simple solution:** Start with readable code.
4. **Dry run:** Test the given input manually.
5. **Check edge cases:** Empty input, one element, duplicates, negative values, and no result.
6. **Optimize:** Explain whether a Map, Set, or one-pass approach can improve performance.
7. **State complexity:** Give time and auxiliary space complexity.

> **Key principle:** A correct and readable O(n) solution is generally preferable to complicated code that is difficult to explain. Always clarify the expected output before choosing the algorithm.
