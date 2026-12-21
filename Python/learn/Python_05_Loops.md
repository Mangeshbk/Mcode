# Python — Lecture 05: Loops

**Course:** Python Full Course — Shradha Khapra (Apna College)  
**Video:** [Lecture 5 — While & For Loops](https://www.youtube.com/watch?v=S73thl0AyFU&list=PLGjplNEQ1it8-0CmoljS5yeV-GlKSUEt0&index=5)  
**Duration:** Approximately 1 hour 3 minutes 46 seconds  
**Prerequisites:** Variables, operators, conditional statements, strings, lists, tuples, dictionaries and sets.

These notes follow the supplied transcript in lecture order and preserve the instructor's example numbers, algorithms and practice questions wherever identifiable. Code spelling and prompts are reconstructed from spoken captions where necessary. A few unclear example literals and technical corrections are marked. Outputs are shown compactly for long sequences; each ordinary print() call actually produces its own line.

## Contents

| Time | Topic |
|---|---|
| 00:00 | Introduction to loops |
| 03:02 | While loop |
| 03:48 | Infinite loop and stopping condition |
| 06:21 | Iteration and loop variables |
| 09:08 | Ascending and descending loops |
| 12:48 | While practice 1 — Print 1 to 100 |
| 14:08 | While practice 2 — Print 100 to 1 |
| 15:11 | While practice 3 — Multiplication table |
| 19:37 | While practice 4 — Traverse a list |
| 26:08 | While practice 5 — Search a tuple |
| 30:52 | break |
| 33:37 | continue |
| 36:57 | for loops |
| 40:48 | Loop else |
| 43:26 | For practice — Print and search elements |
| 45:55 | range() |
| 51:50 | Linear search terminology |
| 52:22 | For and range practice |
| 54:15 | pass |
| 57:10 | Sum of first n natural numbers |
| 1:00:09 | Factorial using while and for |
| 1:03:13 | Summary |

---

## 1. Introduction to loops (00:00)

A loop repeats a block of code. Instead of writing the same instructions repeatedly, we describe the task once and specify how often or under what condition it should run.

The lecture uses two analogies: repeating a song, and processing a list of 100,000 website users. A developer would not write identical processing code for each user individually.

For example, to print Hello five times:

```python
print("hello")
print("hello")
print("hello")
print("hello")
print("hello")
```

This works, but repeating the code 100 or 100,000 times makes it difficult to maintain. A loop solves the same task with a few instructions.

Python provides two loop statements:

- **while:** repeats a block while a condition remains truthy.
- **for:** iterates over items supplied by an iterable, such as a string, list, tuple or range.

---

## 2. While loop (03:02)

The while keyword tests a condition before executing its body. If the condition is true, the body executes; afterward the condition is tested again. When the condition is false, control moves to the statement after the loop.

General structure:

```text
initialize a loop variable

while condition:
    perform work
    update the loop variable
```

Indentation identifies the loop body. Initialization, condition and update are common parts of a counting while loop.

### 2.1 Infinite loop demonstration (03:48)

```python
while True:
    print("hello")
```

**Do not run this example unattended.** The condition is always True and there is no break, so it keeps printing indefinitely. Press Ctrl+C in the terminal to interrupt it (or use the editor's stop control).

### 2.2 Print hello five times (04:22)

```python
count = 1

while count <= 5:
    print("hello")
    count += 1

print(count)
```

Output:

```text
hello
hello
hello
hello
hello
6
```

count starts at 1. Each successful iteration prints the message and increases count by 1.

### Dry run

| Iteration | count before condition | count <= 5 | Action | count after body |
|---|---:|---|---|---:|
| 1 | 1 | True | print hello | 2 |
| 2 | 2 | True | print hello | 3 |
| 3 | 3 | True | print hello | 4 |
| 4 | 4 | True | print hello | 5 |
| 5 | 5 | True | print hello | 6 |
| Exit | 6 | False | No body execution | 6 |

Although the final counter is 6, the loop body runs only five times.

```text
Initialize count = 1
      ↓
Test count <= 5 ── False ──→ Exit
      │ True
      ↓
Print hello
      ↓
count += 1
      │
      └──→ Test condition again
```

### 2.3 Iteration and loop variable (06:21)

- **Iteration:** one execution or traversal of the loop body.
- **Loop variable/counter:** keeps track of which iteration or position is being processed.
- **Stopping condition:** determines when the loop should stop.

The instructor calls the counter an iterator. Technically, a Python iterator is an object implementing the iterator protocol; a counter like i is simply an integer used as a loop variable.

Same example using a shorter variable name:

```python
i = 1

while i <= 5:
    print("hello")
    i += 1
```

Output: hello printed five times.

### 2.4 Repeat another message (07:57)

```python
i = 1

while i <= 100:
    print("Apna College")
    i += 1
```

Output: Apna College printed 100 times.

The lecture also changes the upper limit to 100,000 (one lakh) and prints the counter alongside the message:

```python
i = 1

while i <= 100000:
    print("Apna College", i)
    i += 1
```

Output starts with Apna College 1 and ends with Apna College 100000. This demonstration produces 100,000 lines; avoid running it unnecessarily.

Only the limit changes; the loop logic remains the same.

### 2.5 Print 1 to 5 (09:08)

```python
i = 1

while i <= 5:
    print(i)
    i += 1

print("loop ended")
```

Output:

```text
1
2
3
4
5
loop ended
```

### 2.6 Print 5 to 1 (09:58)

```python
i = 5

while i >= 1:
    print(i)
    i -= 1

print("loop ended")
```

Output:

```text
5
4
3
2
1
loop ended
```

| Direction | Initial value | Condition | Update |
|---|---:|---|---|
| Ascending | 1 | i <= 5 | i += 1 |
| Descending | 5 | i >= 1 | i -= 1 |

### 2.7 Wrong stopping condition (11:02)

```python
i = 5

while i < 6:
    print(i)
    i -= 1

print("loop ended")
```

**Intentional infinite loop; do not execute normally.**

i decreases from 5 to 4, 3, 2, 1, 0, -1 and so on. Every value is still less than 6. The final print statement is never reached unless the loop is interrupted.

Always check that the counter moves toward the stopping boundary, including on branches containing continue.

**Clarification:** Intentional long-running loops can be useful in event-processing programs or servers when they have appropriate waiting, shutdown and error-handling mechanisms. The problem here is an accidental unbounded loop.

JavaScript comparison: Python's while loop behaves like JavaScript's while loop, but Python uses indentation and colons rather than braces.

---

## 3. While loop practice questions (12:48)

### Question 1 — Print numbers from 1 to 100

```python
i = 1

while i <= 100:
    print(i)
    i += 1
```

Output: 1, 2, 3, ..., 99, 100.

After printing 100, i becomes 101 and the condition fails.

### Question 2 — Print numbers from 100 to 1 (14:08)

```python
i = 100

while i >= 1:
    print(i)
    i -= 1
```

Output: 100, 99, 98, ..., 2, 1.

After printing 1, i becomes 0 and the loop stops.

### Question 3 — Multiplication table of n (15:11)

For a number n, calculate n × 1, n × 2, and so on up to n × 10.

The number n remains fixed during the loop. The multiplier i changes.

Initial example for 3:

```python
i = 1

while i <= 10:
    print(3 * i)
    i += 1
```

Output:

```text
3
6
9
12
15
18
21
24
27
30
```

The same algorithm works for 4 or 17 by changing the fixed number.

Generalize using n:

```python
n = 17
i = 1

while i <= 10:
    print(n * i)
    i += 1
```

Output: 17, 34, 51, 68, 85, 102, 119, 136, 153, 170.

Read n from the user:

```python
n = int(input("Enter number: "))
i = 1

while i <= 10:
    print(n * i)
    i += 1
```

Lecture inputs: 15 and 21.

| i | n = 15 | n = 21 |
|---:|---:|---:|
| 1 | 15 | 21 |
| 2 | 30 | 42 |
| 3 | 45 | 63 |
| 4 | 60 | 84 |
| 5 | 75 | 105 |
| 6 | 90 | 126 |
| 7 | 105 | 147 |
| 8 | 120 | 168 |
| 9 | 135 | 189 |
| 10 | 150 | 210 |

### Question 4 — Print all elements in a list (19:37)

Given the squares of numbers from 1 to 10:

```python
nums = [1, 4, 9, 16, 25, 36, 49, 64, 81, 100]

print(nums[0])
print(nums[1])
print(nums[2])
print(nums[9])
```

Output: 1, 4, 9, 100.

Printing each element through separate statements is repetitive. Instead, iterate over the indexes.

| Index | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|---|
| Value | 1 | 4 | 9 | 16 | 25 | 36 | 49 | 64 | 81 | 100 |

len(nums) is 10; the final valid index is 9.

First, print the index values:

```python
nums = [1, 4, 9, 16, 25, 36, 49, 64, 81, 100]
idx = 0

while idx < len(nums):
    print(idx)
    idx += 1
```

Output: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9.

Now print the value at each index:

```python
nums = [1, 4, 9, 16, 25, 36, 49, 64, 81, 100]
idx = 0

while idx < len(nums):
    print(nums[idx])
    idx += 1
```

Output:

```text
1
4
9
16
25
36
49
64
81
100
```

idx < len(nums) is equivalent to idx <= len(nums) - 1 for integer indexes.

Do not use idx <= len(nums): at idx = 10, nums[10] would raise IndexError.

#### Another list example — superheroes (24:35)

```python
heroes = ["iron man", "thor", "superman", "batman"]
idx = 0

while idx < len(heroes):
    print(heroes[idx])
    idx += 1
```

Output:

```text
iron man
thor
superman
batman
```

This process is called **traversal** — visiting collection elements one by one, optionally performing operations on each element.

### Question 5 — Search for a number x in a tuple (26:08)

We have a tuple of square numbers and want to find x = 36.

First, traverse the tuple in exactly the same manner as the list:

```python
nums = (1, 4, 9, 16, 25, 36, 49, 64, 81, 100)
i = 0

while i < len(nums):
    print(nums[i])
    i += 1
```

Output: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100.

Next, replace printing every element with an equality check:

```python
nums = (1, 4, 9, 16, 25, 36, 49, 64, 81, 100)
x = 36
i = 0

while i < len(nums):
    if nums[i] == x:
        print("found at idx", i)
    i += 1
```

Output: found at idx 5

#### Dry run

| Index | nums[i] | nums[i] == 36 | Action |
|---:|---:|---|---|
| 0 | 1 | False | Move forward |
| 1 | 4 | False | Move forward |
| 2 | 9 | False | Move forward |
| 3 | 16 | False | Move forward |
| 4 | 25 | False | Move forward |
| 5 | 36 | True | Print found |
| 6–9 | 49, 64, 81, 100 | False | Finish traversal |

Without a break statement, the loop continues after finding the target.

The lecture demonstrates this with a second occurrence at index 10, and a finding message for nonmatching values:

```python
nums = (1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 36)
x = 36
i = 0

while i < len(nums):
    if nums[i] == x:
        print("found at idx", i)
    else:
        print("finding...")
    i += 1
```

Output:

```text
finding...
finding...
finding...
finding...
finding...
found at idx 5
finding...
finding...
finding...
finding...
found at idx 10
```

This is useful when we want all matching positions. If we only need the first match, we can stop sooner using break.

---

## 4. break keyword (30:52)

break immediately exits the innermost loop in which it executes. The remaining statements in that iteration and all future iterations are skipped. Execution continues after the loop.

### 4.1 Print numbers until 3

```python
i = 1

while i <= 5:
    print(i)
    if i == 3:
        break
    i += 1

print("end of loop")
```

Output:

```text
1
2
3
end of loop
```

The print statement happens before the break test, so 3 is printed. If the test were placed before print(i), 3 would not be printed.

### 4.2 Stop searching at the first match (32:27)

```python
nums = (1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 36)
x = 36
i = 0

while i < len(nums):
    if nums[i] == x:
        print("found at idx", i)
        break
    else:
        print("finding...")
    i += 1

print("end of loop")
```

Output:

```text
finding...
finding...
finding...
finding...
finding...
found at idx 5
end of loop
```

The loop stops at index 5. The duplicate at index 10 is never visited.

If x is absent, the loop reaches the end naturally without printing found.

---

## 5. continue keyword (33:37)

continue skips the remaining statements of the current iteration and proceeds to the next iteration. It does not terminate the entire loop.

### 5.1 Skip the number 3

```python
i = 0

while i <= 5:
    if i == 3:
        i += 1
        continue
    print(i)
    i += 1
```

Output:

```text
0
1
2
4
5
```

When i is 3, it is increased to 4 before continue. Both the print and the normal increment at the end of the body are skipped.

| i at start | Branch | Output | Next i |
|---:|---|---|---:|
| 0 | Normal | 0 | 1 |
| 1 | Normal | 1 | 2 |
| 2 | Normal | 2 | 3 |
| 3 | continue | Nothing | 4 |
| 4 | Normal | 4 | 5 |
| 5 | Normal | 5 | 6 |

Without the increment in the continue branch, i would remain at 3 forever.

### 5.2 Print odd numbers from 1 to 10 (36:05)

Skip each even number.

```python
i = 1

while i <= 10:
    if i % 2 == 0:
        i += 1
        continue
    print(i)
    i += 1
```

Output: 1, 3, 5, 7, 9.

The modulo operator % gives the remainder. A number divisible by 2 has remainder 0 and is even.

### 5.3 Print even numbers from 1 to 10

Skip each odd number.

```python
i = 1

while i <= 10:
    if i % 2 != 0:
        i += 1
        continue
    print(i)
    i += 1
```

Output: 2, 4, 6, 8, 10.

### break vs continue

| Keyword | Current iteration | Future iterations | Use case |
|---|---|---|---|
| break | Stops immediately | All skipped | Search until first match |
| continue | Skips remaining body | Proceed normally | Skip selected elements |

---

## 6. For loop (36:57)

A for loop is used to iterate over the items of an iterable, including lists, tuples and strings. Python assigns the next item to the loop variable automatically.

General syntax:

```text
for item in iterable:
    perform work
```

Unlike a counting while loop, for does not require manual counter initialization or increment merely to visit the elements.

### 6.1 Traverse a list of numbers

```python
nums = [1, 2, 3, 4, 5]

for val in nums:
    print(val)
```

Output: 1, 2, 3, 4, 5.

In each iteration, val refers to the next list element rather than its index.

### 6.2 Traverse a list of vegetables (38:58)

```python
veggies = ["potato", "brinjal", "ladyfinger", "cucumber"]

for val in veggies:
    print(val)
```

Output:

```text
potato
brinjal
ladyfinger
cucumber
```

The names are from the transcript; ladyfinger spacing may differ.

### 6.3 Traverse a tuple (39:43)

```python
tup = (1, 2, 3, 4, 5)

for num in tup:
    print(num)
```

Output: 1, 2, 3, 4, 5.

The transcript describes a tuple of arbitrary numbers without clearly capturing its exact values; this reconstructs the example using the preceding number sequence.

### 6.4 Traverse a string (40:24)

```python
str1 = "apnacollege"

for char in str1:
    print(char)
```

Output:

```text
a
p
n
a
c
o
l
l
e
g
e
```

The exact casing and spacing of the string are reconstructed from the described character sequence.

Python for is similar to JavaScript for...of, not for...in (which enumerates property names). Python also supports iteration over other iterables, including sets and dictionaries.

### while vs for

| Feature | while | for |
|---|---|---|
| Control | Condition | Iterable |
| Manual counting update | Needed for typical counting while | Not needed for traversal |
| Common use | Repeat until a condition changes | Visit collection items or iterate over a range |
| Can use break/continue? | Yes | Yes |

Both can perform many of the same tasks; choose the clearer expression of your algorithm.

---

## 7. Loop else (40:48)

A for or while loop may have an optional else block. It executes when the loop finishes normally, including when the condition is initially false or the iterable is empty. It is skipped if the loop exits via break.

### 7.1 Normal loop completion

```python
str1 = "apnacollege"

for char in str1:
    print(char)
else:
    print("END")
```

Output: all 11 characters, followed by END.

### 7.2 Searching for the character o (41:57)

```python
str1 = "apnacollege"

for char in str1:
    if char == "o":
        print("o found")
        break
    print(char)
else:
    print("END")
```

Output:

```text
a
p
n
a
c
o found
```

END is not printed, since the loop exits via break.

### 7.3 Compare with ordinary code after a loop

```python
str1 = "apnacollege"

for char in str1:
    if char == "o":
        print("o found")
        break
    print(char)

print("END")
```

Output:

```text
a
p
n
a
c
o found
END
```

| Loop outcome | Loop else executes? | Ordinary following print executes? |
|---|---|---|
| Normal completion | Yes | Yes |
| break | No | Yes |

A loop else is especially useful for reporting that a search finished without finding a match. An unhandled exception or return can also prevent the else and following code from executing; the table assumes ordinary control flow.

---

## 8. For loop practice (43:26)

### Question 1 — Print the elements of the square-number list

```python
nums = [1, 4, 9, 16, 25, 36, 49, 64, 81, 100]

for el in nums:
    print(el)
```

Output: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100.

This is shorter than the while-based indexing version.

### Question 2 — Search for x = 49 in a tuple (44:20)

The number 49 occurs at two indexes, 6 and 10. Track the index independently, because the for variable contains the value.

```python
nums = (1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 49)
x = 49
idx = 0

for el in nums:
    if el == x:
        print("number found at idx", idx)
    idx += 1
```

Output:

```text
number found at idx 6
number found at idx 10
```

To find only the first occurrence:

```python
nums = (1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 49)
x = 49
idx = 0

for el in nums:
    if el == x:
        print("number found at idx", idx)
        break
    idx += 1
```

Output: number found at idx 6

**Small clarification:** Python has enumerate() for obtaining indexes and values together. These examples keep the manual index counter from the lecture.

---

## 9. range() (45:55)

range() creates an immutable sequence of integers described by start, stop and step. It does not create a materialized list.

- start: first value (default 0).
- stop: required boundary; not included.
- step: change between successive values (default 1).
- The step must be a nonzero integer and can be negative.

### 9.1 Inspect range(5)

```python
seq = range(5)

print(seq)
print(seq[0])
print(seq[1])
print(seq[2])
print(seq[3])
```

Output:

```text
range(0, 5)
0
1
2
3
```

The sequence also contains 4. The stop value 5 is excluded.

### 9.2 Iterate over range

```python
seq = range(5)

for i in seq:
    print(i)
```

Output: 0, 1, 2, 3, 4.

Use range directly:

```python
for i in range(10):
    print(i)
```

Output: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9.

### 9.3 Three forms of range (48:41)

**Form 1 — range(stop)**

```python
for i in range(10):
    print(i)
```

Output: 0 through 9.

**Form 2 — range(start, stop)**

```python
for i in range(2, 10):
    print(i)
```

Output: 2, 3, 4, 5, 6, 7, 8, 9.

**Form 3 — range(start, stop, step)**

```python
for i in range(2, 10, 2):
    print(i)
```

Output: 2, 4, 6, 8.

| Expression | Start | Excluded stop | Step | Values |
|---|---:|---:|---:|---|
| range(5) | 0 | 5 | 1 | 0, 1, 2, 3, 4 |
| range(10) | 0 | 10 | 1 | 0–9 |
| range(2, 10) | 2 | 10 | 1 | 2–9 |
| range(2, 10, 2) | 2 | 10 | 2 | 2, 4, 6, 8 |

### 9.4 Print even numbers up to 100 (50:40)

```python
for i in range(2, 101, 2):
    print(i)
```

Output: 2, 4, 6, ..., 98, 100.

Stop must be 101 to include 100. With stop = 100, the final printed element would be 98.

### 9.5 Print odd numbers up to 100

```python
for i in range(1, 101, 2):
    print(i)
```

Output: 1, 3, 5, ..., 97, 99.

No continue or modulo check is needed when the step already selects the required numbers.

### 9.6 Linear search terminology (51:50)

The earlier tuple-search examples use **linear search**: visit values in sequence and compare each with the target.

```text
Start → Compare current value with target
          ├── Match → Report index (stop if only first match is needed)
          └── No match → Move to next element
```

Linear search is not restricted to sorted collections. At worst, it examines every element; for n elements this is O(n) time (brief additional terminology). With break, the best case is the first element.

---

## 10. Practice using for and range (52:22)

### Question 1 — Print 1 to 100

```python
for i in range(1, 101):
    print(i)
```

Output: 1, 2, 3, ..., 100.

### Question 2 — Print 100 to 1 (52:54)

```python
for i in range(100, 0, -1):
    print(i)
```

Output: 100, 99, 98, ..., 1.

Negative step means counting downward. The excluded stop is 0 so that 1 is included.

### Question 3 — Multiplication table of n (53:32)

```python
n = int(input("Enter number: "))

for i in range(1, 11):
    print(n * i)
```

The instructor enters 12.

Output:

```text
12
24
36
48
60
72
84
96
108
120
```

The range provides the 10 multipliers, so we no longer manually increment i.

---

## 11. pass statement (54:15)

pass is a null statement: it performs no action. Python requires a statement in a compound statement's body, so pass is useful as a temporary placeholder.

The instructor first shows an empty for body:

```text
for i in range(5):

print("some useful work")
```

This is invalid Python and raises IndentationError because the loop requires an indented body.

Correct version:

```python
for i in range(5):
    pass

print("some useful work")
```

Output: some useful work

The loop still iterates five times. It simply performs no work in its body.

pass can also serve as a placeholder in a conditional block:

```python
i = 6

if i > 5:
    pass

print("some useful work")
```

Output: some useful work

The value 6 is added to make the instructor's conditional placeholder example independently runnable.

### pass vs continue vs break

| Keyword | Behavior |
|---|---|
| pass | Does nothing; execution continues to the following statement |
| continue | Skips remaining statements in the current iteration |
| break | Ends the loop immediately |

pass is not the same as continue. It does not jump to another iteration.

---

## 12. Sum of the first n natural numbers (57:10)

The first problem asks for the sum of integers from 1 through n.

For n = 5, the result is 1 + 2 + 3 + 4 + 5 = 15.

### 12.1 For loop solution

First, generate the numbers from 1 to n:

```python
n = 5

for i in range(1, n + 1):
    print(i)
```

Output: 1, 2, 3, 4, 5.

Now introduce an accumulator, initialized to zero.

```python
n = 5
total = 0

for i in range(1, n + 1):
    total += i

print("total sum =", total)
```

Output: total sum = 15

The lecture names the accumulator sum. These notes use total to avoid shadowing Python's built-in sum() function.

### Dry run

| i | total before addition | total after addition |
|---:|---:|---:|
| 1 | 0 | 1 |
| 2 | 1 | 3 |
| 3 | 3 | 6 |
| 4 | 6 | 10 |
| 5 | 10 | 15 |

Change n to 6 or 7, as the lecturer does:

| n | Sum |
|---:|---:|
| 5 | 15 |
| 6 | 21 |
| 7 | 28 |

### 12.2 While loop solution (59:20)

```python
n = 7
total = 0
i = 1

while i <= n:
    total += i
    i += 1

print("total sum =", total)
```

Output: total sum = 28

The instructor briefly omits the increment before correcting it. Keep i += 1; otherwise the loop will not terminate for positive n.

The accumulator is initialized to zero because adding zero preserves the result. For n = 0, both versions produce 0. These programs assume a nonnegative integer n.

---

## 13. Factorial of n (1:00:09)

Factorial is the product of positive integers from 1 through n:

```text
n! = 1 × 2 × 3 × ... × n
```

| n | n! |
|---:|---:|
| 0 | 1 |
| 1 | 1 |
| 2 | 2 |
| 3 | 6 |
| 4 | 24 |
| 5 | 120 |

**Transcript correction:** The automatic captions render 5! as 1120 in multiple places. The correct result is 120 = 24 × 5.

### 13.1 While loop solution (1:01:30)

```python
n = 5
fact = 1
i = 1

while i <= n:
    fact *= i
    i += 1

print("factorial =", fact)
```

Output: factorial = 120

Initialize fact to 1, not 0. Multiplying by zero would cause every later product to remain zero.

### Dry run

| i | fact before multiplication | fact after multiplication |
|---:|---:|---:|
| 1 | 1 | 1 |
| 2 | 1 | 2 |
| 3 | 2 | 6 |
| 4 | 6 | 24 |
| 5 | 24 | 120 |

The lecture also tests n = 4 (24) and n = 3 (6).

### 13.2 For loop solution (1:02:32)

```python
n = 5
fact = 1

for i in range(1, n + 1):
    fact *= i

print("factorial =", fact)
```

Output: factorial = 120

Both solutions have the same multiplication logic. With n = 0, neither loop executes, and fact remains 1, which is the definition of 0!.

Factorials are defined for nonnegative integers. Negative inputs require validation. Python can represent integers beyond 64-bit limits, so factorials above 9 are possible, though the values grow rapidly.

### Sum vs factorial

| Concept | Sum | Factorial |
|---|---|---|
| Accumulator starts at | 0 | 1 |
| Update | total += i | fact *= i |
| Result for n = 5 | 15 | 120 |
| Result for n = 0 | 0 | 1 |

---

## Quick revision

| Concept | Remember |
|---|---|
| while | Repeat while a condition is truthy |
| for | Iterate over values from an iterable |
| Iteration | One execution of the loop body |
| Traversal | Visit elements in a collection |
| Loop counter | Variable tracking iteration or index |
| Infinite loop | Loop that fails to exit normally |
| break | Exit innermost loop |
| continue | Skip rest of current iteration |
| pass | Do nothing |
| loop else | Runs on normal completion, not break |
| range(n) | 0 through n - 1 |
| range(a, b) | a through b - 1 with default step |
| range(a, b, s) | Start a, excluded stop b, step s |
| Linear search | Check elements sequentially for a target |

### Exercise index

| Exercise | While version | For version |
|---|---|---|
| Print 1 to 100 | Section 3, Q1 | Section 10, Q1 |
| Print 100 to 1 | Section 3, Q2 | Section 10, Q2 |
| Multiplication table | Section 3, Q3 | Section 10, Q3 |
| Traverse square-number list | Section 3, Q4 | Section 8, Q1 |
| Find target in tuple | Section 3, Q5 / Section 4 | Section 8, Q2 |
| Sum first n numbers | Section 12.2 | Section 12.1 |
| Factorial | Section 13.1 | Section 13.2 |

### Common mistakes

- Forgetting to initialize or update a while-loop counter.
- Using the wrong comparison direction for a descending loop.
- Forgetting that range excludes its stop argument.
- Using a step of zero or a positive step for an intended descending range.
- Confusing a list index with the value stored at that index.
- Using i <= len(nums) for zero-based indexing.
- Forgetting to update the counter before continue in a while loop.
- Expecting break to skip just one iteration.
- Confusing pass with continue.
- Assuming loop else executes after break.
- Initializing a factorial accumulator to zero.
- Printing intermediate accumulator values instead of moving the final print outside the loop.

### Completion checklist

- [ ] Explain initialization, condition, body and update.
- [ ] Write ascending and descending while loops.
- [ ] Avoid and interrupt accidental infinite loops.
- [ ] Traverse a list, tuple and string using for.
- [ ] Perform linear search with and without break.
- [ ] Use break, continue, pass and loop else properly.
- [ ] Use all three forms of range(), including negative steps.
- [ ] Solve every lecture exercise with the specified loop type.
- [ ] Explain the sum and factorial accumulator patterns.

**Next lecture:** [Functions & Recursion — Lecture 6](https://www.youtube.com/watch?v=OvTH-7ESoRA).

