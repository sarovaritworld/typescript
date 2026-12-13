# Character Frequency Program – TypeScript Notes

## 1. Problem statement

Count how many times each character appears in a string.

**Example input:**

```text
missisippi
```

**Expected frequency:**

| Character | Count |
|---|---:|
| m | 1 |
| i | 4 |
| s | 3 |
| p | 2 |

## 2. Basic program

```typescript
let inputString = "missisippi";

function charFrequency(str: string): Map<string, number> {
    let charCount = new Map<string, number>();

    for (const char of str) {
        charCount.set(char, (charCount.get(char) || 0) + 1);
    }

    return charCount;
}

console.log(charFrequency(inputString));
```

## 3. Explanation, step by step

1. `new Map<string, number>()` creates a Map where each key is a character and each value is its count.
2. `for (const char of str)` visits each character in the input string.
3. `charCount.get(char)` retrieves the character's current count.
4. `|| 0` uses `0` when the current value is falsy. For a character not yet in the Map, `get()` returns `undefined`, so the starting count is `0`.
5. `+ 1` increments the count.
6. `charCount.set(char, ...)` stores the updated count.
7. `return charCount` returns the completed Map.

### What does `|| 0` mean?

`||` is the logical OR operator. It returns the right-hand operand when the left-hand operand is falsy.

```typescript
console.log(undefined || 0); // 0
console.log(5 || 0);         // 5
console.log(0 || 0);         // 0
```

For this program, nullish coalescing (`??`) is also suitable:

```typescript
charCount.set(char, (charCount.get(char) ?? 0) + 1);
```

`??` uses the fallback only when the left side is `null` or `undefined`; `||` uses it for any falsy value.

## 4. Dry run

Input: `missisippi`

| Iteration | Character | Frequency after processing |
|---:|:---:|---|
| 1 | m | m: 1 |
| 2 | i | m: 1, i: 1 |
| 3 | s | m: 1, i: 1, s: 1 |
| 4 | s | m: 1, i: 1, s: 2 |
| 5 | i | m: 1, i: 2, s: 2 |
| 6 | s | m: 1, i: 2, s: 3 |
| 7 | i | m: 1, i: 3, s: 3 |
| 8 | p | m: 1, i: 3, s: 3, p: 1 |
| 9 | p | m: 1, i: 3, s: 3, p: 2 |
| 10 | i | m: 1, i: 4, s: 3, p: 2 |

Final result:

```text
m => 1
i => 4
s => 3
p => 2
```

## 5. Time complexity

**O(n)**, where `n` is the number of characters in the input string.

- The loop visits every character once.
- Each Map `get()` and `set()` operation takes O(1) average time.
- Therefore, the overall average time complexity is O(n).

**Interview answer:** "The time complexity is O(n) because I traverse the input string once and perform average constant-time Map operations for each character."

## 6. Space complexity

**O(k)**, where `k` is the number of unique characters.

- The Map stores one entry per unique character.
- Repeated characters update an existing entry rather than creating another one.
- In the worst case, every character is unique, so `k = n` and space complexity becomes O(n).

Examples:

| Input | Unique characters | Map entries |
|---|---:|---:|
| `aaaaaa` | 1 | 1 |
| `missisippi` | 4 | 4 |
| `abcdef` | 6 | 6 |

**Interview answer:** "The space complexity is O(k), where k is the number of unique characters. In the worst case, it is O(n)."

## 7. Edge cases and expected results

| Test case | Input | Expected result |
|---|---|---|
| Empty string | `""` | Empty Map |
| One character | `"a"` | a: 1 |
| Repeated character | `"aaaa"` | a: 4 |
| All unique characters | `"abcd"` | a:1, b:1, c:1, d:1 |
| Mixed case | `"AaAa"` | A:2, a:2 |
| Spaces | `"a a"` | a:2, space:1 |
| Numbers | `"a12a"` | a:2, 1:1, 2:1 |
| Special characters | `"@#$@"` | @:2, #:1, $:1 |
| Null | `null` | Empty Map with the guarded version |
| Undefined | `undefined` | Empty Map with the guarded version |

### Important behavior

- The basic function accepts a string, not `null` or `undefined`.
- It is case-sensitive: `A` and `a` are counted separately.
- Spaces and special characters are counted too.
- `for...of` handles Unicode code points better than basic index-based iteration. Some visible characters, such as combined emoji or accented letters, can contain multiple code points and may need grapheme segmentation if they must count as one user-perceived character.

## 8. Version with null, undefined, and empty-string handling

```typescript
function charFrequency(str: string | null | undefined): Map<string, number> {
    const charCount = new Map<string, number>();

    if (!str) {
        return charCount;
    }

    for (const char of str) {
        charCount.set(char, (charCount.get(char) ?? 0) + 1);
    }

    return charCount;
}

console.log(charFrequency("missisippi"));
console.log(charFrequency(""));
console.log(charFrequency(null));
console.log(charFrequency(undefined));
```

This version returns an empty Map for an empty string, `null`, or `undefined`.

It still counts uppercase/lowercase separately and includes spaces and special characters.

## 9. Common interview follow-up questions

### Q1. Why use Map instead of an object?

Map provides convenient `get()` and `set()` methods, supports keys of different data types, and preserves insertion order. A plain object can also solve this character-counting problem.

### Q2. Can you solve it without Map?

Yes. A normal object or an array can be used to store counts. The best choice depends on the input and requirements.

### Q3. How can you make it case-insensitive?

Convert the string to lowercase before counting:

```typescript
str = str.toLowerCase();
```

### Q4. How can you ignore spaces?

Skip spaces inside the loop:

```typescript
for (const char of str) {
    if (char === " ") continue;

    charCount.set(char, (charCount.get(char) ?? 0) + 1);
}
```

### Q5. How can you find the most frequent character?

One approach is to scan the Map entries and keep track of the highest count. This takes O(k) additional time after the frequency calculation.

### Q6. What happens if the string contains emojis?

`for...of` iterates Unicode code points. Some emojis are made of multiple code points, so a user-perceived character may be split into more than one Map key. Use `Intl.Segmenter` with grapheme segmentation when the requirement is to count visible characters.

## 10. Quick interview revision

| Concept | Answer |
|---|---|
| Data structure | `Map<string, number>` |
| Loop | `for...of` |
| Time complexity | O(n) average |
| Space complexity | O(k), worst case O(n) |
| `get()` | Retrieves the current count |
| `set()` | Inserts or updates a count |
| `|| 0` | Uses 0 when the current value is falsy |
| `?? 0` | Uses 0 only for null or undefined |
| Duplicate character | Increments its existing count |
| Empty string | Returns an empty Map |
| Null handling | Requires input validation |

## 11. Ready-to-say interview explanation

"I used a Map to store each unique character and its frequency. I traverse the string once using a `for...of` loop. For each character, I retrieve its existing count; if it is not present, I start from zero, then increment and update the Map. The average time complexity is O(n), and the space complexity is O(k), where k is the number of unique characters."
