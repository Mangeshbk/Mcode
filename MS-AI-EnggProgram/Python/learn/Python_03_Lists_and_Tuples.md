# Python — Lecture 03: Lists & Tuples

**Course:** Python Full Course — Shradha Khapra (Apna College)  
**Video:** [Lecture 3 — Lists & Tuples](https://www.youtube.com/watch?v=qVyvmzFxF_o&list=PLGjplNEQ1it8-0CmoljS5yeV-GlKSUEt0&index=3)  
**Duration:** Approximately 41 minutes 30 seconds  
**Prerequisites:** Variables, data types, strings, slicing, and conditional statements (Lectures 1–2).

These notes follow the supplied transcript in lecture order. The examples use the instructor's values and variable names wherever recoverable. A few values are omitted or garbled in the automatic captions; those code snippets are reconstructed to demonstrate the same operation, rather than claimed as exact screen transcriptions. Added technical clarifications are identified where needed.

## Contents

| Time | Topic |
|---|---|
| 00:00 | Introduction |
| 00:51 | Lists in Python |
| 06:34 | Strings vs lists |
| 09:09 | List slicing |
| 11:57 | List methods |
| 23:04 | Tuples in Python |
| 23:51 | Tuples vs lists and creating tuples |
| 27:45 | Tuple slicing |
| 28:10 | Tuple methods |
| 29:41 | Practice 1 — Favorite movies |
| 34:11 | Practice 2 — Palindrome list |
| 39:53 | Practice 3 — Count grades and sort grades |

---

## 1. Lists in Python (00:51)

A list is a built-in Python data type used to store an ordered collection of values in one variable.

Suppose a teacher wants to store marks for five students. One approach is to use a separate variable for each student's marks:

```python
marks1 = 94.4
marks2 = 87.0
marks3 = 95.0
marks4 = 66.0
marks5 = 45.0
```

This works for five students, but managing 50 or 100 individual variables becomes difficult.

Instead, we can store all the marks together in a list:

```python
marks = [94.4, 87.5, 95.2, 66.4, 45.1]

print(marks)
print(type(marks))
```

Output:

```text
[94.4, 87.5, 95.2, 66.4, 45.1]
<class 'list'>
```

*The second decimal value in the list is reconstructed because the transcript does not capture it clearly.*

### Properties of lists

- Lists are written using square brackets `[]` with comma-separated elements.
- Elements are ordered and their positions are preserved.
- Indexing starts at zero.
- Lists can contain repeated values.
- A list can contain elements of different types.
- Lists are mutable: elements can be changed, added, and removed.

A Python list is similar to a JavaScript array. Unlike typical typed arrays in Java or C++, it can hold objects of different types.

### 1.1 Access elements using indexes

```python
marks = [94.4, 87.5, 95.2, 66.4, 45.1]

print(marks[0])
print(marks[1])
```

Output:

```text
94.4
87.5
```

| Value | 94.4 | 87.5 | 95.2 | 66.4 | 45.1 |
|---|---|---|---|---|---|
| Index | 0 | 1 | 2 | 3 | 4 |
| Negative index | -5 | -4 | -3 | -2 | -1 |

The index indicates a position, not the value at that position.

### 1.2 Length of a list

```python
marks = [94.4, 87.5, 95.2, 66.4, 45.1]

print(len(marks))
```

Output: `5`

For a nonempty list of length n, its valid nonnegative indexes run from 0 through n - 1.

JavaScript uses `marks.length`; Python uses the built-in `len(marks)`.

### 1.3 Lists can store different types

The lecture demonstrates storing a student's name, marks, age and location in one list.

```python
student = ["Karan", 95.4, 17, "Delhi"]

print(student)
print(student[0])
```

Output:

```text
['Karan', 95.4, 17, 'Delhi']
Karan
```

| Index | Value | Type |
|---|---|---|
| 0 | Karan | str |
| 1 | 95.4 | float |
| 2 | 17 | int |
| 3 | Delhi | str |

The exact marks, age and location in this demonstration are not all audible in the supplied captions; the values above reconstruct the student example.

---

## 2. Difference between strings and lists (06:34)

Strings are **immutable**, whereas lists are **mutable**.

- Mutable: the existing object can be modified.
- Immutable: the existing object's contents cannot be modified.

### 2.1 Strings allow access but not item assignment

```python
str1 = "hello"
print(str1[0])
```

Output: `h`

Trying to replace the first character directly:

```python
str1 = "hello"
str1[0] = "y"
```

Result: `TypeError: 'str' object does not support item assignment`

To change the text, create a new string instead.

### 2.2 Lists allow item assignment

```python
student = ["Karan", 95.4, 17, "Delhi"]

print(student[0])

student[0] = "Arjun"
print(student)
```

Output:

```text
Karan
['Arjun', 95.4, 17, 'Delhi']
```

The existing list is modified; its other elements remain unchanged.

### 2.3 Index out of range

```python
student = ["Karan", 95.4, 17, "Delhi"]

print(student[5])
```

Result: `IndexError: list index out of range`

The list has only four items, at indexes 0, 1, 2 and 3.

| Operation | String | List |
|---|---|---|
| Access by index | Yes | Yes |
| Slicing | Yes | Yes |
| Modify an item directly | No | Yes |
| Change original object using methods | No | Yes, for mutating methods |
| Length using len() | Yes | Yes |

---

## 3. List slicing (09:09)

Slicing extracts part of a list, producing a new list.

Syntax: `list_name[start_index : end_index]`

- Start index is included.
- End index is excluded.
- Omitted start defaults to the beginning.
- Omitted end defaults to the end.

### Example from the lecture

```python
marks = [85, 94, 76, 63, 48]

print(marks[1:4])
```

Output: `[94, 76, 63]`

| Value | 85 | 94 | 76 | 63 | 48 |
|---|---|---|---|---|---|
| Positive index | 0 | 1 | 2 | 3 | 4 |
| Negative index | -5 | -4 | -3 | -2 | -1 |

The slice includes indexes 1, 2 and 3, but not index 4.

### 3.1 Omit the start index

```python
marks = [85, 94, 76, 63, 48]

print(marks[:4])
```

Output: `[85, 94, 76, 63]`

Equivalent to `marks[0:4]`.

### 3.2 Omit the end index

```python
marks = [85, 94, 76, 63, 48]

print(marks[1:])
```

Output: `[94, 76, 63, 48]`

Equivalent to `marks[1:len(marks)]`.

### 3.3 Negative index slicing

Negative indexes count backward from the end; -1 identifies the last element.

```python
marks = [85, 94, 76, 63, 48]

print(marks[-3:-1])
```

Output: `[76, 63]`

Index -3 is included, -1 is excluded.

### Quick reference

| Expression | Result |
|---|---|
| marks[1:4] | [94, 76, 63] |
| marks[:4] | [85, 94, 76, 63] |
| marks[1:] | [94, 76, 63, 48] |
| marks[-3:-1] | [76, 63] |

**Clarification:** Direct indexing beyond valid bounds raises IndexError, but ordinary slices with out-of-range endpoints are clipped. Slicing creates a new outer list and does not modify the original.

---

## 4. List methods (11:57)

Functions like `print()` and `len()` work with many types of objects. A method is called on an object using dot notation, for example `numbers.append(4)`.

The lecture uses a variable named list in some demonstrations; these notes use `numbers` instead to avoid hiding Python's built-in `list()` constructor.

### 4.1 append() — Add an element at the end (12:59)

```python
numbers = [2, 1, 3]

numbers.append(4)
print(numbers)
```

Output: `[2, 1, 3, 4]`

The original list changes. The method accepts one object and returns None.

JavaScript equivalent: `array.push(4)` (but push returns the new length, not None).

### 4.2 sort() — Sort ascending (14:02)

```python
numbers = [2, 1, 3]

numbers.sort()
print(numbers)
```

Output: `[1, 2, 3]`

- Ascending means smallest to largest.
- Descending means largest to smallest.
- By default, sort() uses ascending order.
- sort() modifies the original list and returns None.

The lecture explicitly compares the return values with the updated list:

```python
numbers = [2, 1, 3]

print(numbers.append(4))
print(numbers.sort())
print(numbers)
```

Output:

```text
None
None
[1, 2, 3, 4]
```

Do not write `numbers = numbers.sort()`: this would replace your variable with None.

### 4.3 sort(reverse=True) — Sort descending (16:38)

```python
numbers = [2, 1, 3, 4]

numbers.sort(reverse=True)
print(numbers)
```

Output: `[4, 3, 2, 1]`

The capital T in True is required.

### 4.4 Sort strings and characters (17:10)

The lecture demonstrates sorting fruit names.

```python
fruits = ["banana", "litchi", "apple"]

fruits.sort()
print(fruits)

fruits.sort(reverse=True)
print(fruits)
```

Output:

```text
['apple', 'banana', 'litchi']
['litchi', 'banana', 'apple']
```

Character example:

```python
letters = ["D", "E", "A", "C", "B"]
letters.sort()
print(letters)
```

Output: `['A', 'B', 'C', 'D', 'E']`

**Clarification:** Strings sort lexicographically by Unicode code points. Uppercase and lowercase characters may sort differently. Sorting arbitrary mixed types such as integers and strings together can raise TypeError.

For JavaScript developers: Python sorts numbers numerically by default, unlike JavaScript's default Array.sort(), which compares string representations unless a comparator is provided.

### 4.5 reverse() — Reverse the current order (18:29)

```python
letters = ["D", "E", "A", "C", "B"]

letters.reverse()
print(letters)
```

Output: `['B', 'C', 'A', 'E', 'D']`

The exact spelling of the middle character is unclear in the reverse demonstration; this reuses the character list from the previous example.

reverse() does not sort: it only reverses the existing order.

### 4.6 insert(index, element) — Add at a position (19:17)

```python
numbers = [2, 1, 3]

numbers.insert(1, 5)
print(numbers)
```

Output: `[2, 5, 1, 3]`

| Before | 2 | 1 | 3 |
|---|---|---|---|
| Index | 0 | 1 | 2 |

| After | 2 | 5 | 1 | 3 |
|---|---|---|---|---|
| Index | 0 | 1 | 2 | 3 |

The original element at index 1 and all subsequent items shift right.

### 4.7 remove(element) — Remove the first matching value (20:47)

```python
numbers = [2, 1, 3, 1]

numbers.remove(1)
print(numbers)
```

Output: `[2, 3, 1]`

Only the first occurrence of 1 is removed. The second 1 remains. Attempting to remove a value that isn't present raises ValueError.

### 4.8 pop(index) — Remove by index (21:11)

```python
numbers = [2, 1, 3, 1]

numbers.pop(2)
print(numbers)
```

Output: `[2, 1, 1]`

The removed element was 3, at index 2.

**Clarification:** Unlike remove(), pop() returns the removed element. Without an argument, pop() removes and returns the last element. Invalid indexes raise IndexError.

### remove() vs pop()

| Feature | remove(value) | pop(index) |
|---|---|---|
| Argument identifies | Element value | Element position |
| Removal | First matching value | Item at specified index |
| Returns | None | Removed item |
| Missing target | ValueError | IndexError |

### 4.9 copy() — Copy a list (21:58)

```python
numbers = [1, 2, 3]
copy_numbers = numbers.copy()

print(copy_numbers)
```

Output: `[1, 2, 3]`

copy() returns a shallow copy of the list. This method is used in the palindrome exercise later in this lecture.

### 4.10 count() — Count occurrences (22:05)

```python
numbers = [2, 1, 3, 1]
print(numbers.count(1))
```

Output: `2`

This short example illustrates the count method mentioned in the lecture using the previously demonstrated list.

### List method summary

Each method starts from the independent example in its row.

| Method | Starting list | Call | Resulting list | Return |
|---|---|---|---|---|
| append | [2, 1, 3] | numbers.append(4) | [2, 1, 3, 4] | None |
| sort | [2, 1, 3] | numbers.sort() | [1, 2, 3] | None |
| sort descending | [2, 1, 3] | numbers.sort(reverse=True) | [3, 2, 1] | None |
| reverse | [2, 1, 3] | numbers.reverse() | [3, 1, 2] | None |
| insert | [2, 1, 3] | numbers.insert(1, 5) | [2, 5, 1, 3] | None |
| remove | [2, 1, 3, 1] | numbers.remove(1) | [2, 3, 1] | None |
| pop | [2, 1, 3, 1] | numbers.pop(2) | [2, 1, 1] | 3 |
| copy | [1, 2, 3] | numbers.copy() | Unchanged | [1, 2, 3] |
| count | [2, 1, 3, 1] | numbers.count(1) | Unchanged | 2 |

The first seven methods above modify the existing list. copy() and count() do not.

---

## 5. Tuples in Python (23:04)

A tuple is a built-in ordered sequence type that is immutable. Like a list, it holds multiple values and supports indexing, but its elements cannot be replaced, added or deleted in place.

### 5.1 Create a tuple and inspect its type (23:51)

```python
tup = (1, 2, 3, 4)

print(tup)
print(type(tup))
print(tup[0])
print(tup[1])
```

Output:

```text
(1, 2, 3, 4)
<class 'tuple'>
1
2
```

### 5.2 Tuple immutability

```python
tup = (1, 2, 3, 4)

tup[0] = 5
```

Result: `TypeError: 'tuple' object does not support item assignment`

Tuples are immutable like strings.

**Clarification:** A tuple can contain a mutable object such as a list. The tuple's references cannot be replaced, but that referenced list may itself be modified. A tuple variable can also be reassigned to a different tuple.

### 5.3 Empty tuple

```python
tup = ()

print(tup)
print(type(tup))
```

Output:

```text
()
<class 'tuple'>
```

### 5.4 Single-element tuple — comma is necessary

```python
tup = (1,)

print(tup)
print(type(tup))
```

Output:

```text
(1,)
<class 'tuple'>
```

Without a comma, parentheses only group the expression:

```python
tup = (1)

print(tup)
print(type(tup))
```

Output:

```text
1
<class 'int'>
```

This applies to other types too:

```python
print(type((1.0)))
print(type(("hello")))
print(type((1.0,)))
print(type(("hello",)))
```

Output:

```text
<class 'float'>
<class 'str'>
<class 'tuple'>
<class 'tuple'>
```

### 5.5 Multiple-element tuple

For a tuple with multiple elements, the final comma is optional:

```python
tup1 = (1, 2, 3, 4)
tup2 = (1, 2, 3, 4,)

print(tup1 == tup2)
```

Output: `True`

The comma separates tuple elements; parentheses generally make tuples easier to read.

### List vs tuple

| Property | List | Tuple |
|---|---|---|
| Example syntax | [1, 2, 3] | (1, 2, 3) |
| Type | list | tuple |
| Empty value | [] | () |
| Single element | [1] | (1,) |
| Ordered | Yes | Yes |
| Duplicate elements | Allowed | Allowed |
| Indexing and slicing | Yes | Yes |
| Item assignment | Allowed | Not allowed |
| append(), remove(), sort() | Supported | Not supported |
| count(), index() | Supported | Supported |
| Good use case | Changing collection | Fixed collection of values |

JavaScript arrays are mutable like Python lists. A TypeScript tuple is mainly a compile-time type constraint and is not inherently immutable at runtime like a Python tuple.

---

## 6. Tuple slicing (27:45)

Tuple slicing follows the same indexing rules as strings and lists. The result is a tuple.

```python
tup = (1, 2, 3, 4)

print(tup[1:3])
```

Output: `(2, 3)`

| Value | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Index | 0 | 1 | 2 | 3 |

The start index 1 is included, and end index 3 is excluded. The source tuple remains unchanged.

---

## 7. Tuple methods (28:10)

Tuples have two commonly used methods for looking up values: index() and count(). Neither modifies the tuple.

### 7.1 index(element)

Returns the index of the first occurrence of a value.

Slide example discussed in the lecture:

```python
tup = (2, 1, 3, 1)

print(tup.index(1))
```

Output: `1`

The first 1 is at index 1. The second occurrence is ignored.

Code demonstration:

```python
tup = (1, 2, 3, 4)

print(tup.index(2))
```

Output: `1`

If the requested value does not exist, index() raises ValueError.

### 7.2 count(element)

Returns the number of occurrences of the requested value.

```python
tup = (1, 2, 3, 4)

print(tup.count(2))
```

Output: `1`

The lecture then demonstrates a tuple in which 2 occurs three times:

```python
tup = (1, 2, 3, 4, 2, 2)
print(tup.count(2))
```

Output: `3`

The placement of the repeated 2s is reconstructed; the count of three is confirmed in the transcript.

| Method | Meaning | Example output |
|---|---|---|
| tup.index(2) | First position containing 2 | 1 |
| tup.count(2) | Total occurrences of 2 | 3 for the second tuple |
| tup.count(99) | Count an absent value | 0 |

---

## 8. Practice question 1 — Favorite movies (29:41)

Ask the user to enter three favorite movie names and store them together in a list.

### Approach 1 — Three input variables

```python
movies = []

mov1 = input("Enter first movie: ")
mov2 = input("Enter second movie: ")
mov3 = input("Enter third movie: ")

movies.append(mov1)
movies.append(mov2)
movies.append(mov3)

print(movies)
```

Example input and output from the lecture:

```text
Enter first movie: Shutter Island
Enter second movie: Lucy
Enter third movie: Primer
['Shutter Island', 'Lucy', 'Primer']
```

### Approach 2 — Reuse the same variable

```python
movies = []

mov = input("Enter first movie: ")
movies.append(mov)

mov = input("Enter second movie: ")
movies.append(mov)

mov = input("Enter third movie: ")
movies.append(mov)

print(movies)
```

The list retains each movie even when the variable mov is reassigned.

### Approach 3 — Append the input directly

```python
movies = []

movies.append(input("Enter first movie: "))
movies.append(input("Enter second movie: "))
movies.append(input("Enter third movie: "))

print(movies)
```

All three approaches produce the same list for the same inputs. The direct approach is shortest; the longer approaches are equally valid.

The final version includes the input() call for the third movie, which the lecturer briefly omitted during typing before pointing out the mistake.

---

## 9. Practice question 2 — Check whether a list is a palindrome (34:11)

A palindrome reads identically forward and backward.

Examples discussed:

- `"maam"` or `"madam"` as a palindrome word (the caption does not reliably distinguish the first example).
- `"racecar"`
- `[1, 2, 3, 2, 1]`
- A mixed-element list with matching elements in reverse order.

A non-palindrome example is `[1, 2, 3]`.

### Logic

1. Create the original list.
2. Make a copy using copy().
3. Reverse the copy using reverse().
4. Compare the original with the reversed copy using ==.
5. If equal, print Palindrome; otherwise print Not palindrome.

For a palindrome:

```text
Original:      [1, 2, 3, 2, 1]
Reverse copy:  [1, 2, 3, 2, 1]
Equal?         True
```

For a non-palindrome:

```text
Original:      [1, 2, 3]
Reverse copy:  [3, 2, 1]
Equal?         False
```

### Solution demonstrated in the video

```python
list1 = [1, 2, 1]
list2 = [1, 2, 3]

copy_list1 = list1.copy()
copy_list1.reverse()

if copy_list1 == list1:
    print("palindrome")
else:
    print("not palindrome")
```

Output: `palindrome`

Test by changing list1:

| list1 value | Output |
|---|---|
| [1, 2, 1] | palindrome |
| [1, 2, 3] | not palindrome |
| ["a", "a", "a", "a"] | palindrome |
| ["a", "a", "a", "b"] | not palindrome |

The final letter examples are reconstructed from the partially captured spoken demonstration.

### Why create a copy?

If we reverse list1 directly, we lose the original ordering. Copying lets us compare two independent outer lists.

**Important clarification for JavaScript developers:** In Python, list equality using == compares elements in sequence. JavaScript array equality with === normally compares references. Also, `copy_list1 = list1` would alias the original instead of copying it.

A shallow copy duplicates the outer list, not any nested mutable objects. That is sufficient for this exercise.

---

## 10. Practice question 3 — Count students with grade A (39:53)

Given a tuple of student grades, calculate the number of occurrences of A.

```python
grades = ("C", "D", "A", "A", "B", "B", "A")

print(grades.count("A"))
```

Output: `3`

The count method is suitable because it returns how many elements match the supplied value.

### Follow-up exercise — Store the same grades in a list and sort them

The final exercise asks us to arrange the same values from A to D.

```python
grades = ["C", "D", "A", "A", "B", "B", "A"]

grades.sort()
print(grades)
```

Output:

```text
['A', 'A', 'A', 'B', 'B', 'C', 'D']
```

We sort a list rather than the original tuple because list.sort() changes its collection in place and tuples are immutable.

---

## Quick revision

| Concept | Remember |
|---|---|
| List | Mutable ordered sequence, [] |
| Tuple | Immutable ordered sequence, () |
| Empty collections | [] and () |
| Single-element tuple | (1,) |
| Length | len(sequence) |
| First element | sequence[0] |
| Last element | sequence[-1] |
| Slicing | sequence[start:end], end excluded |
| Add to end | append(value) |
| Insert at position | insert(index, value) |
| Sort ascending | sort() |
| Sort descending | sort(reverse=True) |
| Reverse existing order | reverse() |
| Remove by value | remove(value) |
| Remove by index | pop(index) |
| Copy list | copy() |
| Count matches | count(value) |
| Find first index | index(value) |

### Common mistakes

- Assuming the final index of a list equals its length.
- Treating a slice's end index as inclusive.
- Attempting to modify a string or tuple element.
- Forgetting the comma in a single-element tuple.
- Assigning the result of sort(), reverse(), or append() back to the list (these return None).
- Confusing remove() (value) with pop() (position).
- Assuming reverse() sorts descending.
- Confusing assigning a list to another variable with making a copy.
- Using lowercase true rather than True.

### Completion checklist

- [ ] Create lists with numbers and mixed types.
- [ ] Read, update, and slice lists using positive and negative indexes.
- [ ] Use every list method demonstrated in the lecture.
- [ ] Create empty, single-element and multi-element tuples.
- [ ] Use tuple slicing, index(), and count().
- [ ] Explain mutability and the difference between lists and tuples.
- [ ] Solve the movie, palindrome, grade count and grade sorting exercises independently.

**Next lecture:** Dictionary & Set in Python — Lecture 4 in the [course playlist](https://www.youtube.com/playlist?list=PLGjplNEQ1it8-0CmoljS5yeV-GlKSUEt0).

