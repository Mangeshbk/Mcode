# Python Notes --- Lecture 1: Variables & Data Types

**Course:** Python Full Course --- Apna College (Shradha Khapra)\
**Lecture:** 1 --- Variables & Data Types\
**Video:** https://www.youtube.com/watch?v=t2_Q2BRzeEE\
**Purpose:** Beginner-friendly revision notes with examples and
practice.

> **Scope note:** These notes are a structured study guide for the
> lecture topic, _Variables & Data Types_. I could verify the video
> title and course context, but could not retrieve a complete
> word-for-word transcript. The notes therefore explain the core
> concepts covered by this topic rather than claiming to be a verbatim
> transcript.

---

## 1. What is a variable?

A **variable** is a named reference used to store a value so that the
program can use it later.

```python
name = "Mangesh"
age = 27
height = 173.5

print(name)
print(age)
print(height)
```

Output:

```text
Mangesh
30
173.5
```

Think of a variable as a labelled container. `name` refers to the text
`"Mangesh"`.

### Assigning values

Python uses `=` for assignment.

```python
score = 100
score = 150       # The variable now refers to 150
```

`=` means **assign**, not "is equal to" in the mathematical sense. For
comparison, Python uses `==` (covered in a later topic).

### Multiple assignments

```python
x, y, z = 10, 20, 30
print(x, y, z)

first = second = 0
```

Use multiple assignment when it makes the code easier to read. Avoid
packing unrelated assignments into one line.

---

## 2. Rules for naming variables

Valid examples:

```python
name = "Asha"
user_age = 25
_marks = 90
total2 = 150
```

Important rules:

1.  A name may contain letters, digits, and underscores (`_`).
2.  A name cannot start with a digit.
3.  A name cannot contain spaces or hyphens.
4.  Python keywords such as `if`, `for`, and `class` cannot be used as
    variable names.
5.  Names are case-sensitive: `age`, `Age`, and `AGE` are different
    variables.

Invalid examples:

```python
# 2name = "Asha"     # Cannot start with a digit
# user-name = "Asha" # Hyphen is not allowed
# user name = "Asha" # Spaces are not allowed
# class = "Python"   # 'class' is a keyword
```

### Naming convention

Python commonly uses **snake_case** for variable names:

```python
student_name = "Ravi"
total_price = 499
is_logged_in = True
```

Choose descriptive names. `total_price` is clearer than `tp`.

---

## 3. What is a data type?

A **data type** describes the kind of value a variable refers to. It
determines what operations make sense for that value.

Common built-in types:

Type Meaning Example

---

`int` Whole number `25`, `-10`, `0`
`float` Number with a decimal part `3.14`, `80.5`
`str` Text (string) `"Python"`
`bool` Boolean truth value `True`, `False`
`NoneType` Absence of a value `None`

Example:

```python
age = 30                 # int
weight = 80.5            # float
language = "Python"      # str
is_learning = True       # bool
middle_name = None       # NoneType

print(type(age))
print(type(weight))
print(type(language))
print(type(is_learning))
print(type(middle_name))
```

`type(value)` returns the type of a value.

---

## 4. Numeric data types

### Integer (`int`)

An integer is a whole number without a decimal part.

```python
students = 45
temperature = -3
zero = 0

print(type(students))  # <class 'int'>
```

### Floating-point (`float`)

A float represents a number with a decimal part.

```python
price = 99.50
height = 173.5
percentage = 87.25

print(type(price))  # <class 'float'>
```

A calculation involving division with `/` normally produces a float:

```python
result = 10 / 2
print(result)        # 5.0
print(type(result))  # <class 'float'>
```

---

## 5. Strings (`str`)

A string is a sequence of text characters. Put text inside matching
single or double quotes.

```python
first_name = "Mangesh"
city = 'Bengaluru'

print(first_name)
print(city)
```

Both quote styles are valid. Use the style that keeps the text readable:

```python
message = "It's a Python lesson"
quote = 'She said, "Hello!"'
```

### Joining strings

The `+` operator concatenates (joins) strings:

```python
first = "Python"
second = "Programming"

full_text = first + " " + second
print(full_text)  # Python Programming
```

You cannot directly concatenate a string and an integer:

```python
age = 30

# print("Age: " + age)  # TypeError
print("Age: " + str(age))
```

### f-strings --- recommended for readable output

Prefix a string with `f` and place variable expressions inside `{}`.

```python
name = "Mangesh"
age = 30

print(f"My name is {name} and I am {age} years old.")
```

f-strings are usually clearer than manually joining many strings.

---

## 6. Boolean (`bool`)

A Boolean has only two values: `True` or `False`. Note the capital first
letter.

```python
is_active = True
has_paid = False

print(type(is_active))  # <class 'bool'>
```

Booleans are commonly used for decisions and conditions:

```python
is_adult = True

if is_adult:
    print("Adult")
```

The `if` statement is included here only as a small illustration;
control flow is a separate topic.

---

## 7. The `None` value

`None` represents the absence of a value. It is not the same as `0`,
`False`, or an empty string.

```python
result = None

print(result)        # None
print(type(result))  # <class 'NoneType'>
```

A variable can start with `None` when its real value will be assigned
later.

```python
selected_user = None

# Later, after selecting a user:
selected_user = "Asha"
```

---

## 8. Checking a variable's type with `type()`

Use `type()` when you want to inspect a value:

```python
value1 = 42
value2 = 42.0
value3 = "42"

print(type(value1))  # int
print(type(value2))  # float
print(type(value3))  # str
```

Even though the values look similar, they have different types. `"42"`
is text, not a number.

---

## 9. Type conversion (type casting)

Type conversion changes a value from one type to another when the
conversion is valid.

Common conversion functions:

Function Converts to Example

---

`int()` Integer `int("25")` → `25`
`float()` Float `float("3.5")` → `3.5`
`str()` String `str(25)` → `"25"`
`bool()` Boolean `bool(1)` → `True`

Examples:

```python
age_text = "30"
age_number = int(age_text)

price_text = "99.50"
price = float(price_text)

quantity = 5
quantity_text = str(quantity)

print(age_number + 5)       # 35
print(price + 0.50)         # 100.0
print("Quantity: " + quantity_text)
```

### Conversion can fail

```python
# int("hello")  # ValueError
# int("3.5")    # ValueError
```

`int()` cannot directly convert arbitrary text or a decimal-formatted
string. Convert `"3.5"` to a float first if a decimal is intended:

```python
number = float("3.5")
print(number)  # 3.5
```

### Important: `input()` returns a string

Even if the user types digits, `input()` returns text.

```python
age = input("Enter your age: ")
print(type(age))  # str
```

Convert it before doing arithmetic:

```python
age = int(input("Enter your age: "))
print(f"Next year you will be {age + 1}.")
```

For decimal input, use `float()`:

```python
weight = float(input("Enter your weight in kg: "))
print(f"Your weight is {weight} kg.")
```

---

## 10. Comments

Comments are notes for people reading the code. Python ignores them when
executing the program.

```python
# Store the user's age
age = 30

# Calculate the age next year
next_year_age = age + 1
```

Use comments to explain _why_ something is done when the code alone is
not obvious. Avoid comments that merely repeat every line.

---

## 11. A practical example: simple profile

This example combines variables, types, input, conversion, and
f-strings.

```python
name = input("Enter your name: ")
age = int(input("Enter your age: "))
height = float(input("Enter your height in cm: "))

is_learning_python = True

print("\n--- Profile ---")
print(f"Name: {name}")
print(f"Age: {age}")
print(f"Height: {height} cm")
print(f"Learning Python: {is_learning_python}")
print(f"Age next year: {age + 1}")
```

**Try it:** Add a variable called `city` and print it in the profile.

---

## 12. Common beginner mistakes

### Mistake 1: Using `=` instead of `==` for comparison

```python
age = 30       # Assignment
# age == 30    # Comparison; evaluates to True
```

### Mistake 2: Forgetting that input is a string

```python
# Incorrect for numeric addition:
# number = input("Enter a number: ")
# print(number + 10)

# Correct:
number = int(input("Enter a number: "))
print(number + 10)
```

### Mistake 3: Mixing incompatible types

```python
age = 30
# print("Age: " + age)  # TypeError

print(f"Age: {age}")    # Correct
```

### Mistake 4: Incorrect variable names

```python
# 1st_name = "Ravi"  # Invalid
first_name = "Ravi"  # Valid
```

### Mistake 5: Confusing text with numbers

```python
a = "10"
b = "20"

print(a + b)  # 1020: joins strings

print(int(a) + int(b))  # 30: adds integers
```

---

## 13. Quick revision sheet

- A **variable** is a name that refers to a value.
- `=` assigns a value to a variable.
- Python variable names are case-sensitive.
- Use `snake_case` for ordinary variable names.
- `int` = whole number; `float` = decimal number.
- `str` = text; strings need quotes.
- `bool` = `True` or `False`.
- `None` represents no value.
- `type(x)` checks the type of `x`.
- `int()`, `float()`, `str()`, and `bool()` perform type conversions.
- `input()` returns a string.
- Use f-strings (`f"..."`) to format output.
- A comment starts with `#`.

---

## 14. Practice questions

Try these without looking at the solutions first.

1.  Create variables for your name, age, height, and whether you are
    learning Python. Print each variable and its type.

2.  What is the difference between `25`, `25.0`, and `"25"`?

3.  What does this print, and why?

    ```python
    a = "10"
    b = "5"
    print(a + b)
    ```

4.  Ask the user for two numbers and print their sum.

5.  Ask the user for their birth year and calculate an approximate age
    using the current year.

6.  Create a variable `price = "149.99"`. Convert it to a float and add
    `10`.

7.  Identify the invalid variable names: `user_name`, `2score`,
    `total-price`, `_count`, `class`.

8.  Create a profile program that asks for a name, age, and city, then
    displays them using an f-string.

### Suggested solutions

**1. Variables and types**

```python
name = "Mangesh"
age = 30
height = 173.0
is_learning_python = True

print(name, type(name))
print(age, type(age))
print(height, type(height))
print(is_learning_python, type(is_learning_python))
```

**2. Difference**

- `25` is an `int`.
- `25.0` is a `float`.
- `"25"` is a `str`.

**3. Output**

```text
105
```

Both values are strings, so `+` joins them instead of adding them
numerically.

**4. Sum of two user-entered numbers**

```python
first = float(input("First number: "))
second = float(input("Second number: "))

print(f"Sum: {first + second}")
```

**5. Approximate age**

```python
birth_year = int(input("Enter your birth year: "))
current_year = 2026

print(f"Approximate age: {current_year - birth_year}")
```

This is an approximation because it does not check whether the birthday
has occurred yet this year.

**6. Convert a price**

```python
price = "149.99"
total = float(price) + 10
print(total)
```

**7. Invalid names**

- `2score` --- starts with a digit.
- `total-price` --- contains a hyphen.
- `class` --- Python keyword.

The other names are valid.

**8. Profile program**

```python
name = input("Name: ")
age = int(input("Age: "))
city = input("City: ")

print(f"{name} is {age} years old and lives in {city}.")
```

---

## 15. Mini challenge: Personal expense calculator

Build a small program using only the concepts from this lesson.

**Requirements:**

1.  Ask for the user's name.
2.  Ask for the price of three items.
3.  Convert each price to `float`.
4.  Calculate the total.
5.  Print a neat bill using f-strings.

Starter code:

```python
name = input("Your name: ")

item1 = float(input("Price of item 1: "))
item2 = float(input("Price of item 2: "))
item3 = float(input("Price of item 3: "))

total = item1 + item2 + item3

print("\n--- Expense Summary ---")
print(f"Customer: {name}")
print(f"Total: ₹{total:.2f}")
```

**Extension:** Add a discount percentage and calculate the final amount.
(You may need arithmetic operators, which are usually taught in the next
lesson.)

---

## 16. Learning checklist

Use this checklist to decide whether you are ready to move on.

- [ ] I can create and update variables.
- [ ] I understand valid and invalid variable names.
- [ ] I can identify `int`, `float`, `str`, `bool`, and `None`.
- [ ] I can use `type()` to inspect values.
- [ ] I can convert between common data types.
- [ ] I understand that `input()` returns a string.
- [ ] I can format output using f-strings.
- [ ] I completed the practice questions.
- [ ] I built the mini expense calculator without copying the
      solution.

**Recommended study method:** Watch the lecture, read these notes, type
every code example yourself, then solve the practice questions from a
blank file. Understanding why the output occurs is more valuable than
memorising the syntax.

---

_End of Lecture 1 notes._
