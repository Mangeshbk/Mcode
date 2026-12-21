# Python — Lecture 04: Dictionaries & Sets

**Course:** Python Full Course — Shradha Khapra (Apna College)  
**Video:** [Lecture 4 — Dictionary & Set](https://www.youtube.com/watch?v=078tYSD7K8E&list=PLGjplNEQ1it8-0CmoljS5yeV-GlKSUEt0&index=4)  
**Duration:** Approximately 54 minutes 30 seconds  
**Prerequisites:** Python variables, data types, strings, conditional statements, lists and tuples.

These notes follow the attached transcript in chronological order. The examples retain the instructor's values and variable names wherever the spoken captions make them identifiable. Some on-screen literals, marks and exact spellings are not captured in the transcript; those are reconstructed and identified. Technical clarifications correct misleading or garbled statements without changing the teaching intent.

## Contents

| Time | Topic |
|---|---|
| 00:00 | Introduction |
| 00:55 | Dictionaries in Python |
| 03:38 | Dictionary key and value types |
| 06:18 | Dictionary properties |
| 07:49 | Access, modify and add dictionary entries |
| 10:43 | Empty dictionaries |
| 11:36 | Nested dictionaries |
| 14:19 | keys(), values(), items() |
| 19:07 | get() and handling missing keys |
| 24:22 | update() |
| 26:54 | Sets in Python |
| 29:08 | Create sets, duplicates and length |
| 31:54 | Empty sets |
| 32:52 | Set methods: add(), remove() |
| 35:23 | Hashable and unhashable elements |
| 37:49 | clear() and pop() |
| 39:38 | Union and intersection |
| 43:04 | Practice 1 — Word meanings |
| 44:40 | Practice 2 — Classrooms |
| 48:22 | Practice 3 — Marks dictionary |
| 50:05 | Practice 4 — Store 9 and 9.0 separately |

---

## 1. Dictionaries in Python (00:55)

A dictionary is a built-in data type used to associate keys with values.

Think of a real-world dictionary: the word is the key, and its meaning is the value. To find a meaning, you look up its word.

In Python, dictionaries use curly braces, colons and commas:

```python
info = {
    "name": "Apna College",
    "marks": 94.4
}

print(info)
print(type(info))
```

Output:

```text
{'name': 'Apna College', 'marks': 94.4}
<class 'dict'>
```

- `{}` encloses the entries.
- `:` separates a key from its value.
- `,` separates key-value pairs.
- Each key identifies one associated value.

The example above reconstructs the initial illustration using values confirmed later in the transcript.

### 1.1 Dictionaries with different value types (03:38)

```python
info = {
    "name": "Apna College",
    "age": 35,
    "is_adult": True,
    "marks": 94.4
}

print(info)
```

Output:

```text
{'name': 'Apna College', 'age': 35, 'is_adult': True, 'marks': 94.4}
```

| Key | Value | Value type |
|---|---|---|
| name | Apna College | str |
| age | 35 | int |
| is_adult | True | bool |
| marks | 94.4 | float |

Dictionary values may also be lists, tuples, other dictionaries or other Python objects.

```python
info = {
    "name": "Apna College",
    "subjects": ["python", "c", "java"],
    "topics": ("dict", "set"),
    "age": 35,
    "is_adult": True,
    "marks": 94.4
}

print(info)
```

Output:

```text
{'name': 'Apna College', 'subjects': ['python', 'c', 'java'], 'topics': ('dict', 'set'), 'age': 35, 'is_adult': True, 'marks': 94.4}
```

The subjects and topics are the values described by the instructor; the exact on-screen capitalization and abbreviations may differ.

### 1.2 Valid dictionary keys (05:00)

Dictionary keys must be hashable.

Common valid key types:

| Key type | Example |
|---|---|
| String | "name" |
| Integer | 12 |
| Float | 3.14 |
| Boolean | True |
| Tuple of hashable elements | (1, 2) |

Example of the different key types discussed:

```python
info = {
    12: "integer key",
    3.14: "float key",
    True: "boolean key",
    (1, 2): "tuple key"
}

print(info)
```

Output:

```text
{12: 'integer key', 3.14: 'float key', True: 'boolean key', (1, 2): 'tuple key'}
```

The values are illustrative labels for the key-type demonstration.

Lists, dictionaries and ordinary sets cannot be keys because they are unhashable.

```python
info = {[1, 2]: "value"}
```

Result: `TypeError: unhashable type: 'list'`

**Clarification:** Hashability is the precise requirement, not simply immutability. A tuple is hashable only if all of its elements are hashable. String keys are the most common choice for named properties.

### 1.3 Properties of dictionaries (06:18)

- A dictionary is mutable: entries can be added, changed and deleted.
- Keys are unique; assigning the same key again overwrites its previous value.
- Multiple keys may have equal values.
- Access is by key, not by a positional index.
- Values can have different data types.

**Important clarification:** The lecture describes dictionaries as unordered because they do not have positional indexes. In modern Python (3.7 onward), dictionaries guarantee insertion order. This does not make them positional sequences like lists.

For JavaScript developers: a Python dictionary resembles a JavaScript object or Map. Ordinary JS object keys are strings or symbols, while Python dictionaries accept hashable keys. Unlike JavaScript Maps, Python dictionaries compare keys by value equality and hash rather than object identity for ordinary immutable values.

---

## 2. Access, modify and add entries (07:49)

### 2.1 Access a value using its key

```python
info = {
    "name": "Apna College",
    "subjects": ["python", "c", "java"],
    "topics": ("dict", "set"),
    "age": 35
}

print(info["name"])
print(info["topics"])
print(info["subjects"])
print(info["age"])
```

Output:

```text
Apna College
('dict', 'set')
['python', 'c', 'java']
35
```

With lists, `items[0]` means the first element. With dictionaries, `info[0]` means the value for the integer key 0, if that key exists.

### 2.2 Accessing a missing key

```python
info = {"name": "Apna College"}

print(info["surname"])
```

Result: `KeyError: 'surname'`

The surname key does not exist. This is similar to an invalid list index, but a dictionary raises KeyError instead of IndexError.

### 2.3 Modify an existing value (09:14)

```python
info = {"name": "Apna College"}
info["name"] = "Shradha"

print(info)
```

Output: `{'name': 'Shradha'}`

### 2.4 Add a new key-value pair (09:40)

```python
info = {"name": "Apna College"}
info["name"] = "Shradha"
info["surname"] = "Khapra"

print(info)
```

Output: `{'name': 'Shradha', 'surname': 'Khapra'}`

The replacement name and surname are reconstructed; the transcript describes the assignment but does not clearly capture the exact newly typed literals.

The same assignment syntax handles both updating and adding:

- If a key exists, its value changes.
- If a key is new, a new pair is inserted.

### 2.5 Duplicate keys overwrite previous values (10:20)

```python
info = {"name": "Apna College"}

info["name"] = 23
print(info)
```

Output: `{'name': 23}`

The old value is replaced, and its type does not constrain the new value. Python dictionaries do not retain two entries with the same key.

## 3. Empty dictionaries (10:43)

```python
null_dict = {}
print(null_dict)
print(type(null_dict))
```

Output:

```text
{}
<class 'dict'>
```

Add information later:

```python
null_dict = {}
null_dict["name"] = "Apna College"

print(null_dict)
```

Output: `{'name': 'Apna College'}`

An empty dictionary is useful when a program collects values gradually, for example from user input.

---

## 4. Nested dictionaries (11:36)

A dictionary can contain another dictionary as a value.

The lecture stores a student's name and the marks for multiple subjects.

```python
student = {
    "name": "Rahul Kumar",
    "subjects": {
        "phy": 97,
        "chem": 98,
        "math": 95
    }
}

print(student)
```

Output:

```text
{'name': 'Rahul Kumar', 'subjects': {'phy': 97, 'chem': 98, 'math': 95}}
```

The name and three subjects (physics, chemistry, math) are confirmed by the transcript. The exact marks and abbreviated key spellings are reconstructed and reused consistently below.

### Structure

```text
student
├── name: Rahul Kumar
└── subjects
    ├── phy: 97
    ├── chem: 98
    └── math: 95
```

### Access the inner dictionary

```python
student = {
    "name": "Rahul Kumar",
    "subjects": {"phy": 97, "chem": 98, "math": 95}
}

print(student["subjects"])
```

Output: `{'phy': 97, 'chem': 98, 'math': 95}`

### Access one inner value

```python
student = {
    "name": "Rahul Kumar",
    "subjects": {"phy": 97, "chem": 98, "math": 95}
}

print(student["subjects"]["chem"])
```

Output: `98`

The first lookup returns the inner dictionary. The second lookup returns the chemistry marks.

This is similar to accessing nested JavaScript objects using `student.subjects.chem`.

---

## 5. Dictionary methods (14:19)

All examples in this section use the same student's dictionary unless otherwise noted.

### 5.1 keys() — View all keys (14:19)

```python
student = {
    "name": "Rahul Kumar",
    "subjects": {"phy": 97, "chem": 98, "math": 95}
}

print(student.keys())
```

Output: `dict_keys(['name', 'subjects'])`

Only the top-level keys are returned, not the nested subject keys.

Convert the view to a list:

```python
student = {
    "name": "Rahul Kumar",
    "subjects": {"phy": 97, "chem": 98, "math": 95}
}

print(list(student.keys()))
print(len(student))
print(len(list(student.keys())))
```

Output:

```text
['name', 'subjects']
2
2
```

The dictionary has two top-level entries. The two ways of counting its keys give the same result, but len(student) is simpler.

**Clarification:** keys() returns a dynamic view, not a list. A list conversion makes a separate snapshot of the viewed entries.

JS equivalent for string-keyed objects: `Object.keys(student)`.

### 5.2 values() — View all values (16:55)

```python
student = {
    "name": "Rahul Kumar",
    "subjects": {"phy": 97, "chem": 98, "math": 95}
}

print(student.values())
print(list(student.values()))
```

Output:

```text
dict_values(['Rahul Kumar', {'phy': 97, 'chem': 98, 'math': 95}])
['Rahul Kumar', {'phy': 97, 'chem': 98, 'math': 95}]
```

The inner dictionary is returned as one value rather than flattened into three entries.

JS equivalent: `Object.values(student)`.

### 5.3 items() — View key-value pairs (17:45)

```python
student = {
    "name": "Rahul Kumar",
    "subjects": {"phy": 97, "chem": 98, "math": 95}
}

print(student.items())
```

Output:

```text
dict_items([('name', 'Rahul Kumar'), ('subjects', {'phy': 97, 'chem': 98, 'math': 95})])
```

Each entry is represented as a two-element tuple: (key, value).

Convert the view to a list and use indexing:

```python
student = {
    "name": "Rahul Kumar",
    "subjects": {"phy": 97, "chem": 98, "math": 95}
}

pairs = list(student.items())

print(pairs)
print(pairs[0])
print(pairs[1])
```

Output:

```text
[('name', 'Rahul Kumar'), ('subjects', {'phy': 97, 'chem': 98, 'math': 95})]
('name', 'Rahul Kumar')
('subjects', {'phy': 97, 'chem': 98, 'math': 95})
```

JS equivalent: `Object.entries(student)`, except Python returns tuples within the view.

### 5.4 get(key) — Retrieve a value (19:07)

Two ways to retrieve an existing key:

```python
student = {"name": "Rahul Kumar"}

print(student["name"])
print(student.get("name"))
```

Output:

```text
Rahul Kumar
Rahul Kumar
```

Difference when the key does not exist:

```python
student = {"name": "Rahul Kumar"}

print(student.get("name2"))
```

Output: `None`

```python
student = {"name": "Rahul Kumar"}

print(student["name2"])
```

Result: `KeyError: 'name2'`

| Operation | Existing key | Missing key |
|---|---|---|
| student["name"] | Returns the value | Raises KeyError |
| student.get("name") | Returns the value | Returns None by default |

**Small clarification:** get() also supports a custom fallback such as `student.get("name2", "Unknown")`. If name2 exists with a value of None, get() returns that stored None; it does not replace it with the fallback.

### Why missing-key handling matters (21:05)

The lecture shows that a failing lookup can interrupt an otherwise valid program:

```python
student = {"name": "Rahul Kumar"}

print("BEFORE")
print(student["name2"])
print("AFTER")
```

Result:

```text
BEFORE
KeyError: 'name2'
```

The AFTER statement is never executed because the exception is unhandled.

A longer demonstration has otherwise valid statements after the failing line:

```python
student = {"name": "Rahul Kumar"}

print(student["name2"])
print("Hi")
print("Welcome to")
print("Apna College")
print("We are learning coding")

a = 1
b = 2
total = a + b
print(total)
```

Result: KeyError; the remaining statements are not reached.

The print statements and numbers are reconstructed from the instructor's spoken example. The variable total avoids shadowing Python's built-in sum() function.

Using get() when absence is an acceptable condition:

```python
student = {"name": "Rahul Kumar"}

print("BEFORE")
print(student.get("name2"))
print("AFTER")
```

Output:

```text
BEFORE
None
AFTER
```

In a real application, external API data can omit fields. Use get() for genuinely optional fields and validate required fields. An absent required key should not be silently ignored. Python's exception-handling syntax is try/except.

### 5.5 update() — Merge entries into an existing dictionary (24:22)

```python
student = {
    "name": "Rahul Kumar",
    "subjects": {"phy": 97, "chem": 98, "math": 95}
}

student.update({"city": "Delhi"})
print(student)
```

Output:

```text
{'name': 'Rahul Kumar', 'subjects': {'phy': 97, 'chem': 98, 'math': 95}, 'city': 'Delhi'}
```

The new city key is added to the original dictionary.

We can also put new information in a separate dictionary and pass it to update():

```python
student = {
    "name": "Rahul Kumar",
    "subjects": {"phy": 97, "chem": 98, "math": 95}
}

new_dict = {"city": "Delhi", "age": 16}
student.update(new_dict)

print(student)
```

Output:

```text
{'name': 'Rahul Kumar', 'subjects': {'phy': 97, 'chem': 98, 'math': 95}, 'city': 'Delhi', 'age': 16}
```

If the new dictionary includes an existing key, the existing value is overwritten:

```python
student = {
    "name": "Rahul Kumar",
    "subjects": {"phy": 97, "chem": 98, "math": 95}
}

new_dict = {"city": "Delhi", "age": 16, "name": "Neha Kumar"}

student.update(new_dict)
print(student)
```

Output:

```text
{'name': 'Neha Kumar', 'subjects': {'phy': 97, 'chem': 98, 'math': 95}, 'city': 'Delhi', 'age': 16}
```

update() modifies the existing dictionary and returns None. It performs a shallow update, not a recursive merge of nested dictionaries.

### Dictionary methods — summary

| Method | Purpose | Returns | Mutates dictionary? |
|---|---|---|---|
| keys() | View all keys | dict_keys view | No |
| values() | View all values | dict_values view | No |
| items() | View key-value pairs | dict_items view | No |
| get(key) | Retrieve value with fallback | Value or None/default | No |
| update(other) | Add or overwrite entries | None | Yes |

---

## 6. Sets in Python (26:54)

A set is a built-in collection of unique, hashable elements.

Think of mathematical sets: repeated values are represented only once.

### Properties

- Sets contain unique elements.
- Sets have no guaranteed iteration or display order.
- Sets do not support positional indexing or slicing.
- A regular set is mutable: elements can be added or removed.
- Its elements must be hashable.

The most common use cases are deduplication, membership checks, and set operations such as union and intersection.

### 6.1 Create a set (29:08)

```python
collection = {1, 2, 3, 4}

print(collection)
print(type(collection))
```

Example output:

```text
{1, 2, 3, 4}
<class 'set'>
```

Sets and dictionaries both use curly braces. The difference is that a dictionary contains key-value pairs, whereas a set contains individual elements.

### 6.2 Multiple types and duplicate values (29:57)

```python
collection = {1, 2, 2, 2, "hello", "world", "world"}

print(collection)
print(len(collection))
```

Possible output (order may vary):

```text
{1, 2, 'hello', 'world'}
4
```

Duplicates disappear automatically. Adding one more unique number:

```python
collection = {1, 2, 2, 2, "hello", "world", "world", 4}

print(collection)
print(len(collection))
```

Possible output:

```text
{1, 2, 4, 'hello', 'world'}
5
```

The ordering of the displayed elements is not a guarantee. These literals retain the values and repeated elements discussed in the transcript.

### 6.3 Valid set elements

| Type | Can it be a set element? |
|---|---|
| int | Yes |
| float | Yes |
| str | Yes |
| bool | Yes |
| tuple | Yes, if every element is hashable |
| list | No |
| dict | No |
| set | No, ordinary mutable sets are unhashable |

Equal values can collapse into a single element even if their types differ (for example, 9 and 9.0). This is covered in the last practice exercise.

### 6.4 Empty set (31:54)

An empty pair of curly braces creates a dictionary, not a set.

```python
collection = {}
print(type(collection))
```

Output: `<class 'dict'>`

The correct way to create an empty set:

```python
collection = set()

print(collection)
print(type(collection))
```

Output:

```text
set()
<class 'set'>
```

JavaScript comparison: Python's set is similar to new Set() in JavaScript, but JS Set preserves insertion order; Python set does not guarantee it. Python also does not accept unhashable lists as elements.

---

## 7. Set methods (32:52)

A regular set can be modified. Its elements must satisfy Python's hashability requirement.

### 7.1 add(element) — Add one element (34:14)

```python
collection = set()

collection.add(1)
collection.add(2)
collection.add(2)

print(collection)
```

Output: `{1, 2}`

The duplicate 2 is ignored. add() modifies the set and returns None.

### 7.2 remove(element) — Remove an existing element (34:38)

```python
collection = {1, 2}

collection.remove(1)
print(collection)
```

Output: `{2}`

If the element is absent:

```python
collection = {1, 2}
collection.remove(7)
```

Result: `KeyError: 7`

**Small clarification:** discard(7) is an alternative method that does nothing if 7 is not present. remove() is the method demonstrated in the lecture.

### 7.3 Hashable and unhashable elements (35:23)

Strings and suitable tuples can be added along with integers:

```python
collection = set()

collection.add(1)
collection.add(2)
collection.add("Apna College")
collection.add((1, 2, 3))

print(collection)
print(len(collection))
```

Possible output:

```text
{1, 2, 'Apna College', (1, 2, 3)}
4
```

The string and exact tuple contents are reconstructed for the example described in the transcript.

Attempting to add a list:

```python
collection = {1, 2}
collection.add([1, 2, 3])
```

Result: `TypeError: unhashable type: 'list'`

A hash is a value used to support efficient lookup in sets and dictionaries.

- A hashable object's hash remains stable during its lifetime.
- Objects that compare equal must have equal hashes.
- Equal hashes alone do not guarantee equal objects (hash collisions are possible).
- A list can change after it is created, so Python makes lists unhashable.
- Strings, numbers and suitable tuples are hashable.

The lecture uses the analogy of two equal lists that might later differ after one has been modified. If mutable list contents determined their hash, changing them could interfere with hash-based lookup.

**Important clarification:** A normal set itself is mutable and unhashable; its elements must be hashable. A frozenset is the immutable, hashable counterpart of a set (additional clarification, not needed for the lecture exercises).

### 7.4 clear() — Remove all elements (37:49)

```python
collection = {1, 2, "Apna College", (1, 2, 3)}

print(len(collection))

collection.clear()

print(collection)
print(len(collection))
```

Output:

```text
4
set()
0
```

clear() modifies the set in place and returns None.

### 7.5 pop() — Remove and return an arbitrary element (38:27)

```python
collection = {"hello", "apna college", "world", "coding", "python"}

print(collection.pop())
print(collection.pop())
```

Possible output:

```text
python
hello
```

The lecture shows different values being removed on different runs. After two successful calls, three elements remain.

**Important clarification:** set.pop() selects an arbitrary element, not necessarily a uniformly random element. Do not use it as a random-number generator or as a replacement for random sampling. Unlike list.pop(index), set.pop() accepts no index. Calling it on an empty set raises KeyError.

---

## 8. Union and intersection (39:38)

Both operations combine information from two sets and return a new set. They do not modify the original sets.

### 8.1 union(other_set) — All distinct elements (39:47)

Mathematical illustration from the lecture:

```text
Set A: {1, 2, 3}
Set B: {3, 4, 5}

A only: {1, 2}
Common: {3}
B only: {4, 5}

Union: {1, 2, 3, 4, 5}
```

Code:

```python
set1 = {1, 2, 3}
set2 = {3, 4, 5}

print(set1.union(set2))
```

Output: `{1, 2, 3, 4, 5}`

The common element 3 occurs only once.

Second example demonstrated:

```python
set1 = {1, 2, 3}
set2 = {2, 3, 4}

print(set1.union(set2))
print(set1)
print(set2)
```

Output:

```text
{1, 2, 3, 4}
{1, 2, 3}
{2, 3, 4}
```

The original sets are unchanged.

### 8.2 intersection(other_set) — Common elements (41:59)

Mathematical illustration:

```python
set1 = {1, 2, 3}
set2 = {3, 4, 5}

print(set1.intersection(set2))
```

Output: `{3}`

Second example demonstrated:

```python
set1 = {1, 2, 3}
set2 = {2, 3, 4}

print(set1.intersection(set2))
```

Output: `{2, 3}`

### Visualize the second example

```text
 Set 1 only       Common        Set 2 only
     {1}          {2, 3}            {4}
      └─────────────┼────────────────┘
            Union = {1, 2, 3, 4}
       Intersection = {2, 3}
```

| Operation | Meaning | set1 = {1, 2, 3}, set2 = {2, 3, 4} |
|---|---|---|
| set1.union(set2) | All unique elements from both | {1, 2, 3, 4} |
| set1.intersection(set2) | Elements present in both | {2, 3} |

**Small clarification:** Python also supports the operators `|` for set union and `&` for set intersection. The lecture's examples use the named methods.

### Set method summary

| Method | Purpose | Returns | Mutates original? |
|---|---|---|---|
| add(value) | Add element if not present | None | Yes |
| remove(value) | Remove element; error if missing | None | Yes |
| clear() | Remove all elements | None | Yes |
| pop() | Remove an arbitrary element | Removed element | Yes |
| union(other) | Combine unique elements | New set | No |
| intersection(other) | Find shared elements | New set | No |

---

## 9. Practice questions (43:04)

Try each exercise independently before looking at the solution.

### Question 1 — Store word meanings in a dictionary (43:04)

Store these words and their meanings:

| Word | Meaning(s) |
|---|---|
| table | a piece of furniture; list of facts & figures |
| cat | a small animal |

The word table has two meanings, so use a list as its value. Do not create duplicate table keys.

```python
dictionary = {
    "cat": "a small animal",
    "table": ["a piece of furniture", "list of facts & figures"]
}

print(dictionary)
```

Output:

```text
{'cat': 'a small animal', 'table': ['a piece of furniture', 'list of facts & figures']}
```

The list can be used as a dictionary value even though it cannot be a dictionary key.

### Question 2 — Count classrooms needed (44:40)

Each distinct subject needs one classroom. Any number of students taking the same subject can share that classroom.

The sequence of subjects read in the lecture is:

```text
python, java, C++, python, javascript,
java, python, java, C++, c
```

Choose a set to remove duplicates. Count the elements remaining.

```python
subjects = {
    "python", "java", "C++", "python", "javascript",
    "java", "python", "java", "C++", "c"
}

print(subjects)
print(len(subjects))
```

Possible output:

```text
{'python', 'java', 'C++', 'javascript', 'c'}
5
```

Answer: **5 classrooms**.

| Unique subject | Classrooms |
|---|---:|
| python | 1 |
| java | 1 |
| C++ | 1 |
| javascript | 1 |
| c | 1 |
| **Total** | **5** |

The instructor also demonstrates a capitalization issue. Python strings are case-sensitive: the strings "C++" and "c++" are different values.

```python
subjects = {
    "python", "java", "C++", "python", "javascript",
    "java", "python", "java", "c++", "c"
}

print(len(subjects))
```

Output: `6`

This incorrectly counts C++ as two subjects. Once the spelling and capitalization match, the answer returns to 5. The transcript does not establish which capitalization the lecturer used first, so the example illustrates the same mistake with both spellings.

### Question 3 — Enter marks for three subjects (48:22)

Start with an empty dictionary. Ask the user for physics, math and chemistry marks, and store each mark under its subject key.

Solution using update(), as demonstrated:

```python
marks = {}

x = int(input("Enter physics marks: "))
marks.update({"phy": x})

x = int(input("Enter math marks: "))
marks.update({"math": x})

x = int(input("Enter chemistry marks: "))
marks.update({"chem": x})

print(marks)
```

Illustrative run (actual input marks were not captured by the transcript):

```text
Enter physics marks: 97
Enter math marks: 95
Enter chemistry marks: 98
{'phy': 97, 'math': 95, 'chem': 98}
```

- input() returns a string, so convert it with int().
- x is reused as a temporary variable.
- Each update adds a new subject and its marks.
- The final dictionary contains all three entries.

### Question 4 — Store 9 and 9.0 separately in a set (50:05)

Try to represent the integer 9 and the floating-point number 9.0 as separate set entries.

**Transcript correction:** Some auto-generated captions say 99.0, but the explanation clearly concerns 9 and 9.0 being numerically equal. 99.0 would not equal 9.

Initial attempt:

```python
values = {9, 9.0}

print(values)
print(len(values))
```

Output:

```text
{9}
1
```

Python considers these values equal, even though their types are different.

```python
print(9 == 9.0)
print(hash(9) == hash(9.0))

print({8, 8.0})
print({9, 9.25})
```

Output:

```text
True
True
{8}
{9, 9.25}
```

9.25 is numerically different from 9, so it is retained. The same equality principle applies to 8 and 8.0.

#### Solution 1 — Represent one number as text (51:29)

```python
values = {9, "9.0"}

print(values)
print(len(values))
```

Possible output:

```text
{9, '9.0'}
2
```

The string "9.0" is not equal to the integer 9. Both are now retained as separate items.

The reverse representation also works:

```python
values = {"9", 9.0}
print(values)
print(len(values))
```

Possible output:

```text
{'9', 9.0}
2
```

The drawback is that one number is now represented as text.

#### Solution 2 — Use tagged tuples (52:18)

Store each number with its type label.

```python
values = {
    ("float", 9.0),
    ("int", 9)
}

print(values)
print(len(values))
```

Possible output:

```text
{('float', 9.0), ('int', 9)}
2
```

The two tuples differ because their first elements are different. They are both hashable.

This preserves the original numeric types inside the tuples, unlike the first solution. A dictionary of type and value cannot be a set element, because dictionaries are unhashable.

| Approach | Both represented? | Original numeric types preserved inside representation? |
|---|---|---|
| {9, 9.0} | No | No |
| {9, "9.0"} | Yes | No |
| {("float", 9.0), ("int", 9)} | Yes | Yes |

A regular set cannot retain the two equal bare numeric values as distinct elements. The representations must differ in equality.

---

## Quick revision — Dictionary vs Set

| Property | Dictionary | Set |
|---|---|---|
| Syntax | {"name": "Rahul"} | {1, 2, 3} |
| Empty | {} | set() |
| Type | dict | set |
| Contents | Key-value pairs | Individual elements |
| Unique | Keys | Elements |
| Mutability | Mutable | Mutable |
| Hashability | Keys must be hashable | Elements must be hashable |
| Ordering | Insertion order guaranteed in Python 3.7+ | No guaranteed order |
| Positional indexing | Not supported | Not supported |
| Lookup | By key | Membership |
| Typical use | Structured data and mappings | Deduplication and set operations |

### Which collection should I use?

| Need | Use |
|---|---|
| Ordered, changeable sequence | list |
| Ordered, fixed sequence | tuple |
| Key-value lookups | dict |
| Unique values | set |

### Common mistakes

- Using {} when an empty set is intended; use set().
- Assuming dictionary keys are positional indexes.
- Assuming modern dictionaries have no insertion order.
- Trying to use a list or dictionary as a key or set element.
- Expecting duplicate dictionary keys to be retained.
- Accessing an optional missing property with square brackets when get() is appropriate.
- Assuming keys(), values() or items() return ordinary lists.
- Assigning the result of update(), add() or clear() to the same variable; these return None.
- Expecting a set to maintain insertion or sorted order.
- Assuming set.pop() provides statistically random sampling.
- Forgetting that equal numeric types such as int 9 and float 9.0 can collapse into one set element.
- Mixing capitalization when deduplicating subjects.

### Completion checklist

- [ ] Create dictionaries containing scalars and nested collections.
- [ ] Access, update and add keys.
- [ ] Create and access a nested dictionary.
- [ ] Explain keys(), values(), items(), get() and update().
- [ ] Handle optional missing keys correctly.
- [ ] Create empty and nonempty sets.
- [ ] Explain uniqueness, mutability and hashability.
- [ ] Use add(), remove(), clear(), pop(), union() and intersection().
- [ ] Solve all four practice questions independently.
- [ ] Explain both solutions to the 9 and 9.0 problem.

**Next lecture:** [Loops in Python — Lecture 5](https://www.youtube.com/watch?v=S73thl0AyFU).

