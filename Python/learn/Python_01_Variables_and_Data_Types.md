# Python — Lecture 01: Variables & Data Types

**Course:** Python Full Course — Shradha Khapra  
**Video:** [Lecture 1](https://www.youtube.com/watch?v=t2_Q2BRzeEE)  
**Duration:** 1 hour 22 minutes  
**Prerequisite:** None

These notes follow the lecture's chapter order. Explanations are rewritten for quick revision. Code demonstrations are reconstructed from the public spoken transcript, using its variable names and example values wherever identifiable. Automatic captions sometimes omit text or misrecognize code; punctuation, capitalization of strings, filenames and prompts may therefore differ from the screen. Small technical clarifications are marked where useful.

## Contents

| Time | Topic |
|---|---|
| 00:00 | Introduction |
| 00:41 | Introduction to Python |
| 08:01 | Python setup (Windows) |
| 09:26 | Python setup (Mac) |
| 10:26 | VS Code setup |
| 12:38 | First program and output |
| 17:10 | Character set and printing |
| 20:50 | Variables |
| 30:02 | Identifiers |
| 33:25 | Data types |
| 39:56 | Keywords and case sensitivity |
| 42:51 | Sum of two numbers |
| 45:12 | Comments |
| 47:13 | Operators |
| 1:02:24 | Type conversion and casting |
| 1:08:41 | User input |
| 1:15:52 | Four practice problems |

---

## 1. Introduction to Python (00:00–08:01)

Programming means writing instructions that a computer can execute to perform a task. A program may take input, process it, and produce output.

```text
Input → Program / Processing → Output
```

Humans prefer readable languages, while hardware operates on binary representations. A programming language such as Python lets us write instructions at a higher level of abstraction. The Python implementation handles the details of executing those instructions.

The lecturer uses the analogy of a traveler needing a translator in a country where they do not speak the local language.

### Why Python?

- Readable syntax and relatively easy to learn.
- Free and open-source implementations are available.
- High-level language: low-level hardware details are largely abstracted away.
- Portable across Windows, macOS and Linux when compatible dependencies are available.
- Used in automation, AI, machine learning, data analysis, and backend development (for example, Django).

**Technical clarification:** Python is commonly called an interpreted language. CPython normally compiles source into bytecode and executes that bytecode in its virtual machine.

---

## 2. Installing Python and VS Code (08:01–12:38)

### Windows

1. Download Python 3 from [python.org](https://www.python.org/downloads/).
2. Run the installer. Enable the option to add Python to PATH if shown.
3. Finish installation and open a terminal.
4. Confirm Python is installed:

```bash
python --version
```

If necessary, Windows may also support `py --version`.

### macOS

1. Download the macOS Python 3 installer from python.org.
2. Open the package and follow installation prompts.
3. Verify in Terminal:

```bash
python3 --version
```

### VS Code

1. Install [Visual Studio Code](https://code.visualstudio.com/).
2. Open Extensions and install the Microsoft Python extension.
3. Open a project folder and select the Python interpreter using the command palette (Python: Select Interpreter).
4. Create and save a file ending in `.py`, such as `first_program.py`.
5. Run the Python file via the editor's Run Python File button or terminal.

```bash
# macOS
python3 first_program.py

# Windows
python first_program.py
```

**Note:** The installer version in the recording may be old; a supported Python 3 version is suitable for these basics. Since you already use JavaScript and Node.js on a Mac, Python's terminal workflow is similar to running a JS file with Node.

---

## 3. First Python program (12:38)

`print()` is a built-in function that sends text or values to the output stream, normally the terminal.

```python
print("Hello World")
```

Output:

```text
Hello World
```

Other demonstrations using the instructor's name and course name:

```python
print("Shradha")
print("Apna College")
```

Output:

```text
Shradha
Apna College
```

- Parentheses delimit the arguments to the function.
- Quotes indicate a string literal; they are not part of the displayed text.
- The default behavior is to place each separate print call on a new line.

Compared with JavaScript: `print("Hello World")` is similar to `console.log("Hello World")`.

## 4. Python character set and printing (17:10)

Python source includes letters, digits, punctuation and operators, whitespace, and Unicode characters.

| Category | Examples |
|---|---|
| Letters | A–Z, a–z |
| Digits | 0–9 |
| Symbols | +, -, *, /, %, #, = |
| Whitespace | space, tab, newline |

**Clarification:** Python 3 supports Unicode strings and many Unicode letters in identifiers. It is not limited to English letters, though ASCII names are a practical convention for collaborative code.

### Separate print calls

```python
print("Shradha is my name")
print("My age is 23")
```

Output:

```text
Shradha is my name
My age is 23
```

### Multiple arguments in one call

```python
print("Shradha is my name", "My age is 23")
```

Output:

```text
Shradha is my name My age is 23
```

By default, Python inserts one space between the arguments and a newline at the end.

### Printing numbers and expressions

```python
print(23)
print(35)
print(35 + 23)
```

Output:

```text
23
35
58
```

Numbers do not require quotation marks. Python evaluates an arithmetic expression before printing its result.

---

## 5. Variables (20:50)

A variable is a name bound to an object (a value) that a program can use and later reassign.

Mathematical analogy from the lecture:

- Rectangle area: `a * b`
- Rectangle perimeter: `2 * (a + b)`
- Square area: `a * a`

The formula remains the same even when the values of the variables change.

### Declaring and assigning values

```python
name = "Shradha"
age = 23
price = 25.99
```

| Variable | Value | Type |
|---|---|---|
| name | Shradha | str |
| age | 23 | int |
| price | 25.99 | float |

In Python, no `let`, `const` or explicit type declaration is necessary to assign a value.

### Print the value rather than the variable's name

```python
name = "Shradha"
age = 23
price = 25.99

print("name")
print("age")
print(name)
print(age)
print(price)
```

Output:

```text
name
age
Shradha
23
25.99
```

With quotes, the literal text is printed. Without quotes, Python looks up the variable.

### Print labels with values

```python
print("My name is:", name)
print("My age is:", age)
```

Output:

```text
My name is: Shradha
My age is: 23
```

### Reassignment and assignment direction

```python
age = 23
age = 24
age = 26
age = 25
age2 = age

print(age2)
```

Output:

```text
25
```

The right-hand expression is evaluated first, then the resulting object is bound to the name on the left. Here `age2` is assigned the same integer value that `age` refers to at assignment time. The equals sign is assignment, not a test of equality.

**Clarification:** Think of a variable as a label pointing to an object, not necessarily a fixed memory box whose contents are overwritten. Reassignment changes the binding.

## 6. Identifier rules (30:02)

An identifier is a name used to refer to a variable, function or another named object.

- It can begin with a letter or underscore.
- Digits are allowed after the first character.
- Spaces and punctuation such as @, %, ! and $ are not valid identifier characters.
- Python keywords cannot be used as ordinary variable names.
- Identifiers are case-sensitive.
- Prefer short but meaningful names.

Examples of the types of identifiers discussed:

| Valid | Invalid |
|---|---|
| myVariable | 1variable |
| variable_1 | variable@ |
| variable1 | my variable |
| variable_for_print | variable% |
| age, name, count | True |

Prefer Python's conventional `snake_case` style, e.g. `my_variable`. Avoid naming variables after built-in functions, such as `sum` or `str`, in real projects.

---

## 7. Data types (33:25)

Python is dynamically typed: a value's type is determined at runtime. Use `type()` to inspect it.

```python
name = "Shradha"
age = 25
price = 25.99

print(type(name))
print(type(age))
print(type(price))
```

Output:

```text
<class 'str'>
<class 'int'>
<class 'float'>
```

Changing age to `-25` still produces `<class 'int'>`.

### Five introductory types covered

| Type | Python name | Example values |
|---|---|---|
| Integer | int | 25, -25, 0 |
| String | str | "Shradha", "Hello" |
| Floating-point number | float | 3.99, 2.5, 99.0 |
| Boolean | bool | True, False |
| None | NoneType | None |

These are not the only Python types; collections are covered later.

### 7.1 Integers

Whole numbers, including negatives and zero.

```python
print(type(25))
print(type(-25))
print(type(0))
```

All three produce `<class 'int'>`. A decimal value such as `-5.9` is a float rather than an integer.

### 7.2 Strings

Text values may use matching single quotes, double quotes, or triple quotes. Triple-quoted strings can span multiple lines.

```python
name1 = "SK"
name2 = 'SK'
name3 = """SK"""

print(name1)
print(name2)
print(name3)
```

Output:

```text
SK
SK
SK
```

The lecture uses double quotes as its convention. A bare name without quotes is looked up as an identifier; an undefined one raises `NameError`.

### 7.3 Floating-point numbers

```python
print(type(3.99))
print(type(2.5))
print(type(99.0))
```

All produce `<class 'float'>`, including `99.0`.

### 7.4 Boolean and None

```python
age = 23
old = False
a = None

print(type(old))
print(type(a))
```

Output:

```text
<class 'bool'>
<class 'NoneType'>
```

Replacing `old = False` with `old = True` still gives the same type. Lowercase `false` and `true` are not Python boolean literals.

`None` represents the absence of a meaningful value. It is not zero, an empty string or False, and is itself an object.

**JS comparison:** Python uses `True`, `False`, and `None`; JavaScript uses `true`, `false`, and has both `null` and `undefined`. There is no direct undefined literal in Python.

---

## 8. Keywords and case sensitivity (39:56)

Keywords are reserved words in Python syntax. Examples include `and`, `as`, `assert`, `break`, `if`, `else`, `for`, `while`, `def`, `return`, `import`, `True`, `False` and `None`.

You do not need to memorize the full list now. Learn each keyword as you encounter it.

Python distinguishes uppercase and lowercase letters. `Apple` and `apple` are two different identifiers. The precise capitalization of `True`, `False` and `None` matters.

---

## 9. Find the sum of two numbers (42:51)

### Initial example

```python
a = 2
b = 5
sum = a + b
print(sum)
```

Output: `7`

### Change the values

```python
a = 1000
b = 500
sum = a + b
print(sum)
```

Output: `1500`

### Find the difference

```python
a = 1000
b = 500
diff = a - b
print(diff)
```

Output: `500`

The calculation is evaluated before printing. In production prefer a name like `total` over `sum` so you do not hide Python's built-in `sum()` function. The lecture's `sum` variable is kept here for continuity.

---

## 10. Comments (45:12)

Comments document code for readers and are ignored by the Python parser.

### Single-line comments

```python
print("Hello World")
# print("Hello World")
# Hi, I am a comment
```

Output: `Hello World` (once).

### Comment several lines

```python
# Multi-line
# comment

print("Hello World")
```

The lecture also demonstrates triple quotes:

```python
"""
Multi-line
comment
"""
print("Hello World")
```

**Important clarification:** Triple-quoted text is actually a string literal, not comment syntax. A standalone string often has no visible effect, and in specific positions it becomes a docstring. Use `#` on each line for normal multi-line comments.

VS Code shortcuts:

- macOS: Cmd + /
- Windows/Linux: Ctrl + /

Select the lines to toggle comments on or off.

---

## 11. Operators (47:13)

An operator performs an operation on operands. In `a + b`, the operands are `a` and `b`, and the operator is `+`.

The lecture covers four groups.

### 11.1 Arithmetic operators

```python
a = 5
b = 2

print(a + b)
print(a - b)
print(a * b)
print(a / b)
print(a % b)
print(a ** b)
```

| Operator | Expression | Meaning | Output |
|---|---|---|---|
| + | 5 + 2 | addition | 7 |
| - | 5 - 2 | subtraction | 3 |
| * | 5 * 2 | multiplication | 10 |
| / | 5 / 2 | true division | 2.5 |
| % | 5 % 2 | modulo | 1 |
| ** | 5 ** 2 | exponentiation | 25 |

In true division with integers, even an exact result is a float.

```python
a = 4
b = 2
print(a / b)
```

Output: `2.0`

**Small clarification:** Python also provides `//` for floor division. It is not one of the six arithmetic operators demonstrated in this segment.

### 11.2 Relational/comparison operators

Comparing these numeric values produces Boolean results.

```python
a = 50
b = 20

print(a == b)
print(a != b)
print(a >= b)
print(a > b)
print(a <= b)
print(a < b)
```

| Expression | Result |
|---|---|
| a == b | False |
| a != b | True |
| a >= b | True |
| a > b | True |
| a <= b | False |
| a < b | False |

Remember: `=` assigns a value, whereas `==` checks equality. Python has no JavaScript-style `===` operator.

### 11.3 Assignment operators

```python
num = 10
num = num + 10
print("num:", num)
```

Output: `num: 20`

The shorter form:

```python
num = 10
num += 10
print("num:", num)
```

Output: `num: 20`

Each row below begins independently with `num = 10`, as in the lecture's individual demonstrations.

| Statement | Equivalent calculation for this number | Result |
|---|---|---|
| num += 10 | num = num + 10 | 20 |
| num -= 10 | num = num - 10 | 0 |
| num *= 5 | num = num * 5 | 50 |
| num /= 5 | num = num / 5 | 2.0 |
| num %= 5 | num = num % 5 | 0 |
| num **= 5 | num = num ** 5 | 100000 |

Do not run those operations consecutively expecting the tabulated outputs; reset `num` to 10 before each one.

### 11.4 Logical operators

Python uses `not`, `and`, and `or`.

#### NOT

```python
print(not False)
print(not True)

a = 50
b = 30
print(a > b)
print(not (a > b))
```

Output:

```text
True
False
True
False
```

#### AND and OR

```python
val1 = True
val2 = True
print("AND operator:", val1 and val2)

val1 = True
val2 = False
print("AND operator:", val1 and val2)
print("OR operator:", val1 or val2)

val1 = False
val2 = False
print("OR operator:", val1 or val2)
```

Output:

```text
AND operator: True
AND operator: False
OR operator: True
OR operator: False
```

| A | B | A and B | A or B |
|---|---|---|---|
| True | True | True | True |
| True | False | False | True |
| False | True | False | True |
| False | False | False | False |

#### Combining comparisons

```python
a = 50
b = 30

print("OR operator:", (a == b) or (a > b))
```

Output: `OR operator: True`

The first comparison is false; the second is true. At least one is true, so the OR expression is true.

**JS comparison:** `not` ≈ `!`, `and` ≈ `&&`, `or` ≈ `||`. In Python, `and` and `or` can also return operands themselves when used with non-Boolean values; the truth table above applies to Boolean operands.

---

## 12. Type conversion and type casting (1:02:24)

Conversion means representing a value using a different type.

| Kind | Who performs it? |
|---|---|
| Implicit conversion | Python automatically, where supported |
| Explicit conversion (casting) | Programmer, using a constructor such as int(), float(), str() |

### 12.1 Implicit conversion

```python
a = 2
b = 4.25
sum = a + b
print(sum)
```

Output: `6.25`

The mixed int/float operation yields a float. This does not change the original variable `a` into a float. Floats also have finite precision; they are not universally more precise than integers.

### 12.2 Incompatible operands

```python
a = "2"
b = 4.25
print(a + b)
```

Result: `TypeError`. Python does not automatically combine a string and a float using addition.

### 12.3 Explicitly convert to int or float

```python
a = int("2")
b = 4.25

print(type(a))
print(a + b)
```

Output:

```text
<class 'int'>
6.25
```

```python
a = float("2")
b = 4.25

print(type(a))
print(a + b)
```

Output:

```text
<class 'float'>
6.25
```

### 12.4 Invalid conversion

```python
a = float("Shradha")
```

Result: `ValueError`, because the text cannot be parsed as a floating-point number.

### 12.5 Convert number to string

```python
a = 3.14
a = str(a)
print(type(a))
```

Output: `<class 'str'>`

Now a refers to the text "3.14", not the floating-point number.

---

## 13. Taking inputs (1:08:41)

`input()` asks the user for a line of text and waits for Enter. Its return type is always `str`.

### 13.1 Greeting

```python
name = input("Enter your name: ")
print("Welcome", name)
```

Example interaction:

```text
Enter your name: Shradha
Welcome Shradha
```

### 13.2 Entering an age

```python
age = input("Enter your age: ")
print("You entered", age)
```

Example interaction:

```text
Enter your age: 45
You entered 45
```

Despite its appearance, age is currently a string.

### 13.3 Checking input types

```python
val = input("Enter some value: ")
print(type(val), val)
```

Three separate test runs:

| Typed value | Type reported |
|---|---|
| Apna College | str |
| 25 | str |
| 99.99 | str |

### 13.4 Convert input to int

```python
val = int(input("Enter some value: "))
print(type(val), val)
```

For input `25`, output: `<class 'int'> 25`

### 13.5 Convert input to float

```python
val = float(input("Enter some value: "))
print(type(val), val)
```

For input `25`, output: `<class 'float'> 25.0`

The inner input function runs first; the outer constructor converts its result. Invalid text may raise ValueError.

### 13.6 Read name, age and marks

Initial approach with all values as strings:

```python
name = input("Enter name: ")
age = input("Enter age: ")
marks = input("Enter marks: ")

print("Welcome", name)
print("Age =", age)
print("Marks =", marks)
```

Improved approach demonstrated in the lecture — appropriate types:

```python
name = input("Enter name: ")
age = int(input("Enter age: "))
marks = float(input("Enter marks: "))

print("Welcome", name)
print("Age =", age)
print("Marks =", marks)
```

Example:

```text
Enter name: Shradha
Enter age: 24
Enter marks: 94.4
Welcome Shradha
Age = 24
Marks = 94.4
```

---

## 14. Practice questions (1:15:52)

Try each problem before reading its answer. Run the code separately and check the example values.

### Question 1 — Sum of two input numbers

Read two integer numbers from the user and display their sum.

```python
first = int(input("Enter first: "))
second = int(input("Enter second: "))

print("Sum =", first + second)
```

Example:

```text
Enter first: 20
Enter second: 50
Sum = 70
```

### Question 2 — Area of a square

Read the side length of a square and calculate its area.

Formula: area = side × side.

```python
side = float(input("Enter square side: "))

print("Area =", side * side)
```

Example:

```text
Enter square side: 4
Area = 16.0
```

Alternative demonstrated using exponentiation:

```python
side = float(input("Enter square side: "))

print("Area =", side ** 2)
```

Example:

```text
Enter square side: 10
Area = 100.0
```

### Question 3 — Average of two floating-point numbers

Read two floating-point numbers and display the average.

```python
a = float(input("Enter first: "))
b = float(input("Enter second: "))

print("Average =", (a + b) / 2)
```

Example:

```text
Enter first: 16.5
Enter second: 3.5
Average = 10.0
```

Parentheses are necessary to add both numbers before dividing the sum by 2.

### Question 4 — Compare two integers

Read integers a and b and display True when a is greater than or equal to b; otherwise display False.

```python
a = int(input("Enter first: "))
b = int(input("Enter second: "))

print(a >= b)
```

Example run 1:

```text
Enter first: 15
Enter second: 2
True
```

Example run 2:

```text
Enter first: 2
Enter second: 15
False
```

No if/else is necessary because the comparison itself returns a Boolean.

---

## Quick revision

| Concept | Remember |
|---|---|
| Display output | print(value) |
| Read input | input(prompt), returns str |
| Assign a value | age = 23 |
| Inspect a type | type(age) |
| Text | str |
| Whole number | int |
| Decimal approximation | float |
| Logical value | bool (True / False) |
| Absent value | None |
| Arithmetic | +, -, *, /, %, ** |
| Comparison | ==, !=, >, <, >=, <= |
| Compound assignment | +=, -=, *=, /=, %=, **= |
| Boolean logic | not, and, or |
| Cast a value | int(), float(), str() |
| Comment | # |
| Case sensitivity | name and Name are different |

### Common mistakes

- Confusing assignment (`=`) with equality (`==`).
- Writing `true`, `false`, or `none` instead of their correctly capitalized Python literals.
- Forgetting that input returns a string before doing arithmetic.
- Printing quoted variable names rather than their values.
- Using `^` for exponentiation: Python uses `**`.
- Assuming `/` returns an integer when both operands are integers.
- Accidentally shadowing a built-in function by using its name as a variable.

### Completion checklist

- [ ] Run a Python file and print text and numbers.
- [ ] Create and reassign variables.
- [ ] Recognize valid identifiers, keywords, and basic types.
- [ ] Inspect data types and use arithmetic, comparison, assignment and logical operators.
- [ ] Convert string input into numbers when appropriate.
- [ ] Solve all four lecture exercises without looking at their solutions.

**Next lecture:** [Strings & Conditional Statements](https://www.youtube.com/watch?v=lIId8IDP6TU).

