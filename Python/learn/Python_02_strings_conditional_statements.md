# Python Notes — Lecture 2: Strings & Conditional Statements

**Course:** Python Full Course — Apna College (Shradha Khapra)  
**Lecture:** 2  
**Video:** https://www.youtube.com/watch?v=lIId8IDP6TU  
**Source:** Notes prepared from the transcript you provided.

> **How these notes are organised:** The examples demonstrated in the lecture are retained as closely as possible, including the same sample values, strings, and outputs. Where the transcript describes code verbally rather than showing every character clearly, the code is reconstructed from the spoken explanation. A few short explanatory examples are added only where they help clarify a concept.

---

# Part 1 — Strings

## 1. What is a string?

A **string** is a data type that stores a sequence of characters. It can contain:

- A single character
- A word
- A sentence
- A complete paragraph

For example:

```python
string1 = "This is a string"
```

The value `"This is a string"` is stored as a string.

## 2. Three ways to create strings

The lecture demonstrates double quotes, single quotes, and triple quotes:

```python
string1 = "This is a string"
string2 = 'Apna College'
string3 = """This is a string"""
```

All three create strings.

The instructor generally uses double quotes in the examples. Double quotes are also convenient when the text itself contains an apostrophe or single quote.

### Why do we have different quotation styles?

Suppose the string needs to contain an apostrophe:

```python
string = "This is Apna College's tutorial"
print(string)
```

If the same text is enclosed in single quotes, the apostrophe can prematurely end the string:

```python
# Incorrect:
# string = 'This is Apna College's tutorial'
```

When the string contains double quotes, single quotes can be used around it:

```python
string = 'She said, "This is a string"'
print(string)
```

**Remember:** The opening and closing quote must match.

## 3. Escape sequence characters

Escape sequences are special characters used to apply formatting inside strings.

The lecture covers:

| Escape sequence | Meaning |
|---|---|
| `\n` | New line |
| `\t` | Tab space |

### New line — `\n`

```python
string1 = "This is a string\nWe are creating it in Python"
print(string1)
```

Output:

```text
This is a string
We are creating it in Python
```

### Tab space — `\t`

```python
string1 = "This is a string\tWe are creating it in Python"
print(string1)
```

The tab escape sequence inserts a tab-sized gap between the two parts.

Escape sequences are useful when formatting a long string or paragraph.

## 4. String concatenation

**Concatenation** means joining two strings. The `+` operator is used to concatenate strings.

The lecture's example:

```python
string1 = "Apna"
string2 = "College"

print(string1 + string2)
```

Output:

```text
ApnaCollege
```

The joined value can also be stored in another variable:

```python
final_string = string1 + string2
print(final_string)
```

To add a space between the two words, concatenate a string containing one space:

```python
final_string = string1 + " " + string2
print(final_string)
```

Output:

```text
Apna College
```

## 5. Finding the length of a string — `len()`

The built-in `len()` function returns the length of a string.

```python
string1 = "Apna"
string2 = "College"

print(len(string1))
print(len(string2))
```

Output:

```text
4
7
```

The result can also be stored in variables:

```python
len1 = len(string1)
print(len1)

len2 = len(string2)
print(len2)
```

### Length of the final string

```python
final_string = string1 + " " + string2
print(final_string)
print(len(final_string))
```

Output:

```text
Apna College
12
```

**Important:** Spaces are counted in the length of a string. Special characters, digits, and symbols are also counted.

For `"Apna College"`:

- `"Apna"` has 4 characters.
- The space has 1 character.
- `"College"` has 7 characters.
- Total = 12 characters.

## 6. String indexing

Every character in a string has an index (position number). Python string indexing starts from **0**, not 1.

Example string:

```python
str = "Apna College"
```

Its positive indexes are:

| Character | A | p | n | a | space | C | o | l | l | e | g | e |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Index | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |

Use square brackets `[]` to access a character by its index:

```python
str = "Apna College"

print(str[0])  # A
print(str[1])  # p
print(str[2])  # n
print(str[3])  # a
print(str[4])  # space
```

The lecture also demonstrates accessing a character directly:

```python
print(str[3])
```

Output:

```text
a
```

### Can we change a character using its index?

No. Strings are **immutable**, which means their characters cannot be changed in place after the string is created.

For example, this kind of assignment is not allowed:

```python
str = "Apna College"

# This causes an error:
# str[4] = "-"
```

Python raises an error similar to:

```text
TypeError: 'str' object does not support item assignment
```

Indexing lets us access characters, but it does not let us modify a character at a particular index.

## 7. String slicing

**Slicing** means accessing a part of a string.

Syntax:

```python
string[starting_index : ending_index]
```

Rules:

- The starting index is included.
- The ending index is excluded.

Example:

```python
str = "Apna College"

print(str[1:4])
```

Output:

```text
pna
```

Indexes 1, 2, and 3 are included. Index 4 is not included.

### More examples from the lecture

```python
str = "Apna College"

print(str[1:5])
print(str[0:4])
print(str[5:12])
```

Output:

```text
pna 
Apna
College
```

The first result includes the space at index 4.

The lecture also uses `len()` as the ending index:

```python
print(str[5:len(str)])
```

Output:

```text
College
```

### Omitting the ending index

If the ending index is omitted, Python slices up to the end of the string.

```python
str = "Apna College"

print(str[5:])
```

Output:

```text
College
```

### Omitting the starting index

If the starting index is omitted, Python starts from index 0.

```python
str = "Apna College"

print(str[:4])
```

Output:

```text
Apna
```

These are equivalent:

```python
str[:4]       # Same as str[0:4]
str[5:]       # Same as str[5:len(str)]
```

## 8. Negative indexing

Python also supports negative indexes. Negative indexing counts backwards from the end of the string.

For the lecture's example:

```python
str = "Apple"
```

| Character | A | p | p | l | e |
|---|---:|---:|---:|---:|---:|
| Positive index | 0 | 1 | 2 | 3 | 4 |
| Negative index | -5 | -4 | -3 | -2 | -1 |

The last character has index `-1`, the second-last has `-2`, and so on.

### Negative slicing examples

```python
str = "Apple"

print(str[-3:-1])
```

Output:

```text
pl
```

The ending index `-1` is excluded.

Another example from the lecture:

```python
print(str[-5:-2])
```

Output:

```text
App
```

Negative indexing is useful when you want to access characters from the end without first calculating the string's length.

---

## 9. Useful string functions

The lecture introduces the following string functions/methods.

### 9.1 `endswith()`

Checks whether a string ends with a particular substring. It returns `True` or `False`.

Lecture example:

```python
str = "I am studying Python from Apna College"

print(str.endswith("ege"))
print(str.endswith("app"))
```

Output:

```text
True
False
```

The first check is true because the string ends with `"ege"`. The second is false because it does not end with `"app"`.

### 9.2 `capitalize()`

Capitalises the first character of a string.

```python
str = "i am studying python from apna college"

print(str.capitalize())
```

Output:

```text
I am studying python from apna college
```

**Important point explained in the lecture:** `capitalize()` returns a new string. It does not change the original string automatically.

```python
str = "i am studying python from apna college"

print(str.capitalize())
print(str)
```

To store the returned value back in the same variable:

```python
str = str.capitalize()
print(str)
```

### 9.3 `replace()`

Replaces an old value with a new value.

Lecture example — replace every `o` with `a`:

```python
str = "I am studying Python from Apna College"

print(str.replace("o", "a"))
```

Output:

```text
I am studying Pythan fram Apna Callege
```

It can also replace a complete substring:

```python
str = "I am studying Python from Apna College"

print(str.replace("Python", "JavaScript"))
```

Output:

```text
I am studying JavaScript from Apna College
```

### 9.4 `find()`

Searches for a substring and returns the starting index of its **first occurrence**.

Lecture example:

```python
str = "I am studying Python from Apna College"

print(str.find("o"))
```

The transcript describes the first occurrence of `"o"` as being at index `18`.

If the searched substring is not present, `find()` returns `-1`.

```python
print(str.find("q"))
```

Output:

```text
-1
```

### 9.5 `count()`

Counts how many times a substring occurs in a string.

Lecture example:

```python
str = "I am studying Python from Apna College"

print(str.count("from"))
```

Output:

```text
1
```

The lecture also discusses counting the letter `"o"`:

```python
print(str.count("o"))
```

Output:

```text
4
```

**Note about the transcript:** The spoken explanation says `"from"` occurs twice, but the displayed sample sentence contains it once. The code above preserves the sentence and reflects Python's actual result.

---

## 10. String practice questions from the lecture

### Practice 1 — Input the user's first name and print its length

**Question:** Write a program to input the user's first name and print its length.

Lecture solution:

```python
name = input("Enter your name: ")

print("Length of your name is", len(name))
```

Example output shown in the lecture:

```text
Enter your name: Shradha
Length of your name is 7
```

Another name used in the explanation:

```text
Aman
```

Its length is `4`.

### Practice 2 — Count occurrences of `$` in a string

**Question:** Write a program to find the number of occurrences of `$` in a string.

Lecture solution:

```python
str = "Hi, I am the $ symbol $99.99"

print(str.count("$"))
```

Output:

```text
3
```

---

# Part 2 — Conditional Statements

## 11. What are conditional statements?

Conditional statements allow a program to make decisions based on conditions.

Examples from everyday life:

- A person can apply for a driving licence when their age is 18 or above.
- A student may receive Grade A when marks are 90 or above.
- A traffic light determines whether we should stop, go, or wait.

Python uses:

- `if`
- `elif`
- `else`

A **condition** is an expression that evaluates to either `True` or `False`.

## 12. The `if` statement

Syntax:

```python
if condition:
    statement
```

The indented statement runs only when the condition is `True`.

### Example — Voting and driving licence eligibility

Lecture example:

```python
age = 21

if age >= 18:
    print("Can vote and apply for license")
```

Output:

```text
Can vote and apply for license
```

If the age is changed to 16:

```python
age = 16

if age >= 18:
    print("Can vote and apply for license")
```

No output is printed because the condition is false.

### Multiple statements inside `if`

More than one statement can be placed inside the same `if` block:

```python
age = 21

if age >= 18:
    print("Can drive")
    print("Can vote")
```

Both statements execute when the condition is true.

The lecture also shows that `True` can be used directly as a condition:

```python
if True:
    print("This statement will always execute")
```

## 13. Indentation

**Indentation** means the spaces at the beginning of a line.

In Python, indentation defines which statements belong to an `if`, `elif`, `else`, or nested block.

The lecture uses a tab or four spaces for the indented statement.

```python
age = 21

if age >= 18:
    print("Can vote")
```

The `print()` line is indented, so it belongs to the `if` block.

Incorrect indentation can cause an `IndentationError` or change how the code behaves.

Unlike languages that use curly braces to define blocks, Python relies on indentation.

## 14. The `elif` statement

`elif` means **else if**. It checks another condition when the preceding `if` or `elif` condition was false.

Syntax:

```python
if condition1:
    statement1
elif condition2:
    statement2
elif condition3:
    statement3
```

### Example — Traffic lights

The lecture uses these meanings:

| Traffic light | Action |
|---|---|
| Red | Stop |
| Green | Go |
| Yellow | Look / Wait |

Code:

```python
light = "green"

if light == "red":
    print("Stop")
elif light == "green":
    print("Go")
elif light == "yellow":
    print("Look")
```

Output:

```text
Go
```

Python checks the conditions from top to bottom. Once one branch is true and executes, the remaining branches in that same chain are skipped.

The lecture also adds a statement after the conditional chain:

```python
print("End of code")
```

That statement runs after the conditional chain, regardless of which branch matched.

## 15. Difference between multiple `if` statements and `if` / `elif`

This distinction is important.

### Using separate `if` statements

```python
number = 5

if number > 2:
    print("Greater than 2")

if number > 3:
    print("Greater than 3")
```

Output:

```text
Greater than 2
Greater than 3
```

Both conditions are checked independently. Both can execute.

### Using `if` and `elif`

```python
number = 5

if number > 2:
    print("Greater than 2")
elif number > 3:
    print("Greater than 3")
```

Output:

```text
Greater than 2
```

Once the first condition is true, Python skips the `elif` condition.

**Key difference:**

- Separate `if` statements: each condition is checked independently.
- `if` / `elif`: only the first true branch in the chain executes.

## 16. The `else` statement

`else` runs when all preceding conditions in the conditional chain are false.

Syntax:

```python
if condition:
    statement1
else:
    statement2
```

There is no condition after `else`.

### Traffic light example with `else`

```python
light = "pink"

if light == "red":
    print("Stop")
elif light == "green":
    print("Go")
elif light == "yellow":
    print("Look")
else:
    print("Light is broken")
```

Output:

```text
Light is broken
```

If the light is changed to `"yellow"`, the output is:

```text
Look
```

The `else` block does not execute because an earlier condition was true.

### Voting example with `if` and `else`

```python
age = 24

if age >= 18:
    print("Can vote")
else:
    print("Cannot vote")
```

Output:

```text
Can vote
```

If `age = 14`, the output is:

```text
Cannot vote
```

## 17. Logical operators in conditions

The lecture uses logical operators to combine conditions when checking a range of marks.

The important operator shown is `and`.

`and` returns true only when **both** conditions are true.

For example:

```python
marks = 85

if marks >= 80 and marks < 90:
    print("Marks are between 80 and 90")
```

Both conditions must be true:

1. `marks >= 80`
2. `marks < 90`

The lecture's grade example uses this idea to check whether marks fall within a range.

## 18. Example — Assign grades based on marks

The lecture uses this grading system:

| Marks | Grade |
|---|---|
| 90 and above | A |
| 80 to less than 90 | B |
| 70 to less than 80 | C |
| Below 70 | D |

Code demonstrated:

```python
marks = 74

if marks >= 90:
    grade = "A"
elif marks >= 80 and marks < 90:
    grade = "B"
elif marks >= 70 and marks < 80:
    grade = "C"
else:
    grade = "D"

print("Grade of the student is", grade)
```

Output:

```text
Grade of the student is C
```

### Taking marks as input

The lecture then changes the marks variable to user input:

```python
marks = int(input("Enter student marks: "))

if marks >= 90:
    grade = "A"
elif marks >= 80 and marks < 90:
    grade = "B"
elif marks >= 70 and marks < 80:
    grade = "C"
else:
    grade = "D"

print("Grade of the student is", grade)
```

Example results described in the lecture:

| Input marks | Grade |
|---:|---|
| 94 | A |
| 67 | D |
| 88 | B |

This example demonstrates a common program flow:

1. Take input.
2. Perform operations / check conditions.
3. Produce output.

## 19. Nested conditionals

**Nesting** means writing one conditional statement inside another conditional statement.

Example scenario from the lecture:

- First check whether age is at least 18.
- If it is, check another condition inside that block.
- The lecture uses an imaginary upper age limit of 80 for this example.

```python
age = 34

if age >= 18:
    if age >= 80:
        print("Cannot drive")
    else:
        print("Can drive")
else:
    print("Cannot drive")
```

Example results:

- `age = 34` → `Can drive`
- `age = 95` → `Cannot drive`
- `age = 16` → `Cannot drive`

The second condition is checked only after the first condition is true.

---

# Part 3 — Practice Questions from the Lecture

## 20. Practice 1 — Check whether a number is odd or even

**Question:** Write a program to check whether a number entered by the user is odd or even.

The lecture explains:

- Even numbers are completely divisible by 2.
- When an even number is divided by 2, the remainder is 0.
- The modulo operator `%` gives the remainder.

Examples:

- `14 % 2` gives `0` → even.
- `17 % 2` gives `1` → odd.

### Solution

```python
num = int(input("Enter number: "))

if num % 2 == 0:
    print("Even")
else:
    print("Odd")
```

Example results:

```text
Enter number: 14
Even
```

```text
Enter number: 17
Odd
```

The lecture also uses 24 as an even-number example.

## 21. Practice 2 — Find the greatest of three numbers

**Question:** Write a program to find the greatest of three numbers entered by the user.

The lecture's logic:

1. Check whether `a` is greater than or equal to both `b` and `c`.
2. If not, check whether `b` is greater than or equal to `c`.
3. Otherwise, `c` is the greatest.

### Solution

```python
a = int(input("Enter first number: "))
b = int(input("Enter second number: "))
c = int(input("Enter third number: "))

if a >= b and a >= c:
    print("First number is largest", a)
elif b >= c:
    print("Second is largest", b)
else:
    print("Third is largest", c)
```

Example 1:

```text
Enter first number: 4
Enter second number: 5
Enter third number: 7
Third is largest 7
```

Example 2:

```text
Enter first number: 99
Enter second number: 201
Enter third number: 87
Second is largest 201
```

### Homework given in the lecture

Write a program to find the greatest of **four numbers**. First work out the logic using paper and pen, then convert it into Python code.

## 22. Practice 3 — Check whether a number is a multiple of 7

**Question:** Write a program to check whether a number is a multiple of 7.

A number is a multiple of 7 when dividing it by 7 gives a remainder of 0.

Examples:

- 7, 14, 21, and 28 are multiples of 7.
- `21 % 7 == 0`
- `16 % 7 != 0`

### Solution

```python
x = int(input("Enter number: "))

if x % 7 == 0:
    print("Multiple of 7")
else:
    print("Not a multiple")
```

Example results:

```text
Enter number: 21
Multiple of 7
```

```text
Enter number: 16
Not a multiple
```

The lecture then explains that the same logic can be used for another number, such as 5:

```python
x = int(input("Enter number: "))

if x % 5 == 0:
    print("Multiple of 5")
else:
    print("Not a multiple of 5")
```

Example results:

```text
Enter number: 25
Multiple of 5
```

```text
Enter number: 27
Not a multiple of 5
```

---

# Part 4 — Quick Revision

## 23. String concepts

| Concept | Meaning / syntax |
|---|---|
| String | Sequence of characters |
| Double quotes | `"text"` |
| Single quotes | `'text'` |
| Triple quotes | `"""text"""` |
| New line | `\n` |
| Tab | `\t` |
| Concatenation | `string1 + string2` |
| Length | `len(string)` |
| Indexing | `string[index]` |
| Slicing | `string[start:end]` |
| Negative index | `-1` is the last character |
| Ends with | `string.endswith("...")` |
| Capitalise | `string.capitalize()` |
| Replace | `string.replace(old, new)` |
| Find first occurrence | `string.find("...")` |
| Count occurrences | `string.count("...")` |

## 24. Conditional statement concepts

| Keyword / operator | Purpose |
|---|---|
| `if` | Runs a block when a condition is true |
| `elif` | Checks another condition if earlier branches were false |
| `else` | Runs when all earlier conditions were false |
| `and` | Both conditions must be true |
| `==` | Checks equality |
| `>=` | Greater than or equal to |
| `%` | Modulo; returns remainder |
| Indentation | Defines the body of a conditional block |
| Nesting | A conditional inside another conditional |

## 25. Common mistakes to avoid

1. **Forgetting that indexing starts at 0.** The first character is `string[0]`.
2. **Including the ending index in a slice.** In `string[1:4]`, index 4 is excluded.
3. **Trying to modify a string character by index.** Strings are immutable.
4. **Forgetting that spaces count in `len()`.**
5. **Forgetting parentheses when calling methods.** Use `str.capitalize()`, not `str.capitalize`.
6. **Using `=` instead of `==` in a condition.** `=` assigns; `==` compares.
7. **Forgetting the colon `:` after `if`, `elif`, and `else`.**
8. **Incorrect indentation.** Statements inside a conditional block must be indented consistently.
9. **Using separate `if` statements when only one branch should run.** Use an `if` / `elif` / `else` chain when appropriate.
10. **Forgetting to convert numeric input.** `input()` returns a string, so use `int()` for whole-number input in these examples.

---

# Part 5 — Self-practice Checklist

Complete these before moving to the next lecture.

- [ ] Create strings using single, double, and triple quotes.
- [ ] Use `\n` and `\t` in strings.
- [ ] Concatenate `"Apna"` and `"College"` with and without a space.
- [ ] Find the length of `"Apna College"`.
- [ ] Access characters using positive indexes.
- [ ] Try negative indexing with `"Apple"`.
- [ ] Practise slices with start and end indexes omitted.
- [ ] Test `endswith()`, `capitalize()`, `replace()`, `find()`, and `count()`.
- [ ] Write the first-name length program.
- [ ] Count `$` occurrences in a string.
- [ ] Write an `if` statement for voting eligibility.
- [ ] Build the traffic-light program.
- [ ] Practise `if` versus `elif`.
- [ ] Build the marks-to-grade program.
- [ ] Write a nested conditional.
- [ ] Solve odd/even.
- [ ] Find the greatest of three numbers.
- [ ] Check multiples of 7 and 5.
- [ ] Attempt the homework: greatest of four numbers.

## Final learning advice

The instructor emphasises that programmers do not need to memorise every function. Understand the concept, practise writing code, and look up a function when needed. Type the examples yourself instead of only reading them.

**End of Lecture 2 notes.**
