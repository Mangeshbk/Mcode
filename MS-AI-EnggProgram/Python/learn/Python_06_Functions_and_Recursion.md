# Python — Lecture 06: Functions & Recursion

**Course:** Python Full Course — Shradha Khapra (Apna College)  
**Video:** [Lecture 6 — Functions & Recursion](https://www.youtube.com/watch?v=OvTH-7ESoRA&list=PLGjplNEQ1it8-0CmoljS5yeV-GlKSUEt0&index=6)  
**Duration:** Approximately 1 hour 1 minute 46 seconds  
**Prerequisites:** Variables, operators, conditional statements, lists, loops and range().

These notes follow the supplied lecture transcript in order. The instructor's examples, inputs, algorithms and practice questions are preserved wherever identifiable. Code formatting, capitalization and identifiers are reconstructed from the spoken captions, so they may differ slightly from the original screen code. Additional explanations, corrections and JavaScript comparisons are identified separately.

## Contents

| Time | Topic |
|---|---|
| 00:38 | Introduction to functions and code reuse |
| 03:51 | Function definition and syntax |
| 06:31 | Function calls, parameters and arguments |
| 09:11 | Returning values |
| 11:01 | Functions without parameters and return values |
| 13:08 | Average of three numbers |
| 14:48 | Built-in and user-defined functions |
| 15:14 | print(), sep and end |
| 19:06 | Default parameters |
| 21:55 | Practice 1 — Print length of a list |
| 24:01 | Practice 2 — Print list elements in a single line |
| 27:11 | Practice 3 — Find factorial of n |
| 29:19 | Practice 4 — Convert USD to INR |
| 32:06 | Homework — Odd or even |
| 32:54 | Introduction to recursion |
| 35:47 | Recursive countdown |
| 39:56 | Base case |
| 40:41 | Call stack |
| 44:46 | Executing statements after a recursive call |
| 46:16 | Missing base case and RecursionError |
| 47:14 | Factorial using recursion |
| 55:13 | Practice — Sum of first n natural numbers |
| 57:47 | Practice — Print all list elements recursively |
| 1:01:22 | Revision |

---

# Part A — Functions

## 1. Introduction to functions (00:38)

A **function** is a named, reusable block of statements that carries out a particular task.

We use loops when a task needs to repeat according to a condition or sequence. A function lets us invoke the same logic at different points in a program, potentially with different inputs.

### 1.1 Why do we need functions?

Suppose a program needs to calculate the sum of two numbers several times.

### Lecture example — Without functions

```python
a = 5
b = 10
sum = a + b
print(sum)

# More lines of code...

a = 2
b = 10
sum = a + b
print(sum)

# More lines of code...

a = 12
b = 17
sum = a + b
print(sum)
```

**Output:**

```text
15
12
29
```

The same addition and printing logic appears three times. This is redundant code. In a much larger program, such duplication makes updates and debugging difficult.

### Lecture example — Using a function

```python
def calc_sum(a, b):
    sum = a + b
    print(sum)
    return sum


calc_sum(5, 10)
calc_sum(2, 10)
calc_sum(12, 17)
```

**Output:**

```text
15
12
29
```

The behavior is the same, but the logic is defined once and reused.

**Benefits:**

- Reusability: write a task once and invoke it whenever needed.
- Readability: meaningful names explain what a block of code does.
- Maintainability: change the logic in one location.
- Modularity: divide a large problem into smaller tasks.
- Testability: test a function independently.

**Additional best practice:** The lecture uses the variable name `sum`. This works, but it shadows Python's built-in `sum()` name. Prefer `total` in new code.

---

## 2. Function definition and syntax (03:51)

General syntax:

```text
def function_name(parameter1, parameter2):
    statement1
    statement2
    return result
```

| Part | Meaning |
|---|---|
| `def` | Keyword used to define a function |
| `function_name` | Name used to identify and call the function |
| `()` | Contains the parameters, if any |
| `:` | Marks the beginning of the function body |
| Indented body | Statements executed when the function is called |
| `return` | Ends a function call and optionally sends a value back |

### Definition versus execution

```python
def calc_sum(a, b):
    return a + b


print(calc_sum(1, 2))
```

**Output:**

```text
3
```

Defining a function creates it but does not run its body. The body runs when the function is called.

Use consistent indentation (normally four spaces). Conditions and loops can also appear within the function body; their nested statements must be indented further.

## 3. Parameters, arguments and function calls (06:31)

A **parameter** is a variable named in the function definition.

An **argument** is an actual value supplied to a function call.

```python
def calc_sum(a, b):  # a and b are parameters
    return a + b


answer = calc_sum(1, 2)  # 1 and 2 are arguments
print(answer)
```

**Output:**

```text
3
```

### Dry run

| Step | Action |
|---|---|
| 1 | Call calc_sum(1, 2) |
| 2 | Bind a = 1 and b = 2 |
| 3 | Evaluate a + b = 3 |
| 4 | Return 3 to the caller |
| 5 | Store 3 in answer |
| 6 | Print answer |

For ordinary positional arguments, their order determines which parameter receives each value.

## 4. Returning values (09:11)

A function can calculate a value and return it instead of printing it.

### Lecture example — return a sum

```python
def calc_sum(a, b):
    return a + b


sum = calc_sum(1, 2)
print(sum)
```

**Output:**

```text
3
```

The lecture also demonstrates larger arguments.

```python
def calc_sum(a, b):
    return a + b


print(calc_sum(178, 221))
print(calc_sum(178, 2221))
```

**Output:**

```text
399
2399
```

### print versus return

| print() | return |
|---|---|
| Displays information | Sends a result to the caller |
| Does not exit the enclosing function by itself | Immediately exits the current function call |
| Result usually cannot be reused through its return value | Result can be assigned, compared or used in calculations |
| Built-in function | Python statement |

**Additional example — reuse the return value:**

```python
def calc_sum(a, b):
    return a + b


result = calc_sum(5, 10)
print(result * 2)
```

**Output:**

```text
30
```

---

## 5. Functions without parameters or explicit return values (11:01)

Both parameters and an explicit return value are optional.

### Lecture example — print hello five times

```python
def print_hello():
    print("hello")


print_hello()
print_hello()
print_hello()
print_hello()
print_hello()
```

**Output:**

```text
hello
hello
hello
hello
hello
```

The function needs no input and only performs a printing operation.

### What happens if the function does not return a value?

```python
def print_hello():
    print("hello")


output = print_hello()
print(output)
```

**Output:**

```text
hello
None
```

The first line is printed by the function itself. The second line is printed by the caller. Python returns `None` automatically if a function finishes without returning a value.

A bare `return` also returns `None`, while exiting immediately.

## 6. Lecture example — Average of three numbers (13:08)

Write a function that takes three numbers and calculates their average.

**Formula:**

`average = (a + b + c) / 3`

```python
def calc_avg(a, b, c):
    sum = a + b + c
    avg = sum / 3
    print(avg)
    return avg


calc_avg(1, 2, 3)
calc_avg(98, 97, 95)
```

**Output:**

```text
2.0
96.66666666666667
```

### Dry run for the marks example

| Expression | Result |
|---|---:|
| a | 98 |
| b | 97 |
| c | 95 |
| a + b + c | 290 |
| 290 / 3 | 96.66666666666667 |

Python's `/` operator produces a floating-point result even when the answer is a whole number.

---

## 7. Types of functions (14:48)

Python has two categories discussed in this lecture.

| Type | Meaning | Examples |
|---|---|---|
| Built-in | Available without writing the function implementation yourself | print(), len(), type(), range() |
| User-defined | Created by the programmer using def | calc_sum(), print_hello(), calc_avg() |

### 7.1 Built-in print() function (15:14)

Simplified practical form (the full function also accepts file and flush options):

```text
print(*objects, sep=" ", end="\n")
```

- `objects`: one or more values to display.
- `sep`: separator inserted between values in the same call; default is a space.
- `end`: string appended after all values; default is a newline.

### Lecture example — default separator

```python
print("Apna College", "Shradha Khapra")
```

**Output:**

```text
Apna College Shradha Khapra
```

### Lecture example — separate calls

```python
print("Apna College")
print("Shradha Khapra")
```

**Output:**

```text
Apna College
Shradha Khapra
```

### Lecture example — same line with end

```python
print("Apna College", end=" ")
print("Shradha Khapra")
```

**Output:**

```text
Apna College Shradha Khapra
```

### Lecture example — dollar sign as the ending

```python
print("Apna College", end="$")
print("Shradha Khapra")
```

**Output:**

```text
Apna College$Shradha Khapra
```

**Additional clarification — sep is not end:**

```python
print("Apna", "College", sep="-", end="!")
print(" Python")
```

**Output:**

```text
Apna-College! Python
```

### 7.2 Other built-ins (18:02)

| Function | Purpose | Example result |
|---|---|---|
| len() | Number of items | len([1, 2, 3]) → 3 |
| type() | Returns an object's type | type(10) → <class 'int'> |
| range() | Produces a range object representing an integer sequence | list(range(1, 5)) → [1, 2, 3, 4] |

---

## 8. Default parameters (19:06)

A default parameter has a value that is used if the caller does not provide a corresponding argument.

### Lecture example — Product of two numbers

```python
def calc_prod(a, b):
    print(a * b)
    return a * b


calc_prod(2, 4)
```

**Output:**

```text
8
```

Calling this function without either required argument produces a TypeError.

```python
# Intentional runtime error
def calc_prod(a, b):
    return a * b


calc_prod()
```

**Error (typical Python message):**

```text
TypeError: calc_prod() missing 2 required positional arguments: 'a' and 'b'
```

### Lecture example — both parameters have default values

```python
def calc_prod(a=1, b=1):
    print(a * b)
    return a * b


calc_prod()
calc_prod(2, 4)
```

**Output:**

```text
1
8
```

| Call | a | b | Product |
|---|---:|---:|---:|
| calc_prod() | 1 (default) | 1 (default) | 1 |
| calc_prod(2, 4) | 2 | 4 | 8 |

### Lecture example — one default value

```python
def calc_prod(a, b=2):
    print(a * b)
    return a * b


calc_prod(1)
```

**Output:**

```text
2
```

Here, a is required, while b automatically receives 2 if omitted.

### Important rule — required parameters before default parameters

This is valid:

```python
def calc_prod(a, b=2):
    return a * b


print(calc_prod(1))
```

This is invalid:

```python
# Intentional syntax error
def calc_prod(a=2, b):
    return a * b
```

**Error:**

```text
SyntaxError: non-default argument follows default argument
```

For ordinary positional parameters, define required parameters before parameters with default values.

**Additional clarification:** Defaults are evaluated when the function is defined, not on every call. The mutable-default pitfall (such as using a list as a default value) is a more advanced topic; the numbers used here are safe.

---

# Part B — Let's Practice: Functions

## 9. Practice 1 — Print the length of a list (21:55)

Write a function accepting a list and printing its length.

### Lecture solution

```python
cities = ["delhi", "gurgaon", "noida", "pune", "mumbai", "chennai"]
heroes = ["thor", "ironman", "captain america", "shaktiman"]


def print_len(list):
    print(len(list))


print_len(cities)
print_len(heroes)
```

**Output:**

```text
6
4
```

The same function handles lists of different lengths. It does not need to know their contents before being called.

### Dry run

| Call | Parameter contains | len() |
|---|---|---:|
| print_len(cities) | Six cities | 6 |
| print_len(heroes) | Four heroes | 4 |

**Best practice:** Prefer naming the parameter `items` or `my_list` instead of `list`, which shadows Python's built-in list type.

## 10. Practice 2 — Print elements of a list in a single line (24:01)

Write a function accepting a list that prints all its elements on one line.

### Lecture logic

Normally `print()` appends a newline. Use `end=" "` to print a space instead.

```python
heroes = ["thor", "ironman", "captain america", "shaktiman"]

print(heroes[0], end=" ")
print(heroes[1], end=" ")
print()
```

**Output:**

```text
thor ironman
```

### Lecture solution — combine functions, lists and loops

```python
cities = ["delhi", "gurgaon", "noida", "pune", "mumbai", "chennai"]
heroes = ["thor", "ironman", "captain america", "shaktiman"]


def print_list(list):
    for item in list:
        print(item, end=" ")


print_list(heroes)
print()
print_list(cities)
print()
```

**Output (trailing spaces omitted):**

```text
thor ironman captain america shaktiman
delhi gurgaon noida pune mumbai chennai
```

### Dry run for heroes

| Iteration | item | Cumulative output |
|---|---|---|
| 1 | thor | thor |
| 2 | ironman | thor ironman |
| 3 | captain america | thor ironman captain america |
| 4 | shaktiman | thor ironman captain america shaktiman |

The last call still leaves a trailing space. A standalone `print()` moves to the next line; it also avoids a shell's missing-newline indicator (for example, zsh may display a percent sign).

**Additional alternative — no trailing space:**

```python
def print_list(items):
    print(*items)


heroes = ["thor", "ironman", "captain america", "shaktiman"]
print_list(heroes)
```

**Output:**

```text
thor ironman captain america shaktiman
```

Here `*items` unpacks the list as separate arguments to print().

## 11. Practice 3 — Find factorial of n (27:11)

Write a function to find the factorial of a non-negative integer n.

### What is factorial?

`n! = 1 × 2 × 3 × ... × n`

| n | Factorial |
|---:|---:|
| 0 | 1 |
| 1 | 1 |
| 2 | 2 |
| 3 | 6 |
| 4 | 24 |
| 5 | 120 |

### Lecture solution — using a for loop

```python
def cal_fact(n):
    fact = 1
    for i in range(1, n + 1):
        fact *= i
    print(fact)


cal_fact(5)
```

**Output:**

```text
120
```

### Dry run for n = 5

| Iteration | i | fact before | fact after |
|---|---:|---:|---:|
| Initial | — | — | 1 |
| 1 | 1 | 1 | 1 |
| 2 | 2 | 1 | 2 |
| 3 | 3 | 2 | 6 |
| 4 | 4 | 6 | 24 |
| 5 | 5 | 24 | 120 |

Why initialize fact to 1? Multiplying by 0 would make every subsequent product 0. Why n + 1? Because range() excludes its stop value.

When n = 0, the loop does not execute, so fact remains 1.

**Complexity:** O(n) multiplications; O(1) auxiliary variables (ignoring integer size).

**Additional note:** The lecture assumes non-negative integers. A production implementation should reject negative values, since their ordinary integer factorial is undefined.

## 12. Practice 4 — Convert USD to INR (29:19)

Write a function that accepts an amount in US dollars and converts it to Indian rupees.

The lecture uses the fixed illustrative rate **1 USD = 83 INR**. This is an example constant, not a live exchange rate.

### Formula

`inr_val = usd_val * 83`

### Lecture solution

```python
def converter(usd_val):
    inr_val = usd_val * 83
    print(usd_val, "USD =", inr_val, "INR")


converter(100)
converter(3)
```

**Output:**

```text
100 USD = 8300 INR
3 USD = 249 INR
```

### Dry run

| USD | Calculation | INR |
|---:|---|---:|
| 1 | 1 × 83 | 83 |
| 2 | 2 × 83 | 166 |
| 3 | 3 × 83 | 249 |
| 100 | 100 × 83 | 8300 |

**Correction:** The supplied spoken transcript appears to say 156 for 2 USD. At the lecture's chosen rate, the correct value is 166.

---

## 13. Homework — Return ODD or EVEN (32:06)

Write a function that takes a number and returns the string "ODD" if it is odd, or "EVEN" if it is even.

The instructor leaves this as a homework question. The following is a worked solution, added to the notes.

### Solution

```python
def check_number(n):
    if n % 2 == 0:
        return "EVEN"
    else:
        return "ODD"


print(check_number(5))
print(check_number(8))
print(check_number(0))
print(check_number(-3))
```

**Output:**

```text
ODD
EVEN
EVEN
ODD
```

### Optional input-based version

```python
def check_number(n):
    if n % 2 == 0:
        return "EVEN"
    return "ODD"


num = int(input("Enter a number: "))
print(check_number(num))
```

**Example run:**

```text
Enter a number: 7
ODD
```

The modulo operator gives the remainder. Every integer divisible by 2 without a remainder is even. Returning the string, rather than just printing it in the function, follows the homework requirement.

---

# Part C — Recursion

## 14. What is recursion? (32:54)

Recursion occurs when a function calls itself to solve a problem, typically by reducing it to a smaller instance of the same problem.

Recursion and loops can both perform repeated tasks. Recursion is especially natural when a problem has a recursive relationship, for example traversing nested data such as a tree.

A recursive function needs:

1. **A base case:** a condition under which the function does not make another recursive call.
2. **A recursive case:** calls the function again with a smaller or otherwise closer-to-termination problem.
3. **Progress towards the base case:** each chain of calls must eventually reach it.

For simple counting in Python, a loop is often easier and uses less stack space. Recursion becomes useful when the problem itself has a recursive structure.

## 15. Lecture example — Display numbers from n down to 1 (35:47)

Start with an ordinary function.

```python
def show(n):
    print(n)


show(5)
```

**Output:**

```text
5
```

Now the goal is to print 5, 4, 3, 2 and 1 with only one initial function call.

### Step 1 — Identify the repeated task

Print n, then perform the same task for n - 1.

### Step 2 — Determine when to stop

When n reaches 0, return without printing anything.

### Lecture solution

```python
def show(n):
    if n == 0:
        return
    print(n)
    show(n - 1)


show(5)
```

**Output:**

```text
5
4
3
2
1
```

### Execution flow

```text
show(5)
  print 5
  show(4)
    print 4
    show(3)
      print 3
      show(2)
        print 2
        show(1)
          print 1
          show(0)
            return
```

### Dry run

| Call | n | Base case n == 0? | Action |
|---|---:|---|---|
| show(5) | 5 | No | Print 5, call show(4) |
| show(4) | 4 | No | Print 4, call show(3) |
| show(3) | 3 | No | Print 3, call show(2) |
| show(2) | 2 | No | Print 2, call show(1) |
| show(1) | 1 | No | Print 1, call show(0) |
| show(0) | 0 | Yes | Return without printing |

n is a separate local parameter for each call. Calling show(4) does not change the n = 5 stored in the earlier call.

## 16. Base case (39:56)

The base case is the terminating condition of a recursive function, much like the stopping condition of a loop.

In the previous function:

```text
if n == 0:
    return
```

It stops recursion when n becomes 0.

### Lecture variation — include zero

Change the base case from 0 to -1.

```python
def show(n):
    if n == -1:
        return
    print(n)
    show(n - 1)


show(5)
```

**Output:**

```text
5
4
3
2
1
0
```

**Important:** Both examples assume an appropriate starting integer (e.g. a non-negative n). For the original countdown, `if n <= 0:` is a safer base case if negative numbers might be supplied.

## 17. Understanding the call stack (40:41)

The call stack tracks active function calls. The instructor uses a stack of books as an analogy: the most recently added book is the first removed.

This is called **LIFO (Last In, First Out)**.

A function call gets its own execution frame, containing its parameters and local variables. When it calls another function, the current call waits while the new call executes.

### Lecture example — show(3)

```python
def show(n):
    if n == 0:
        return
    print(n)
    show(n - 1)


show(3)
```

**Output:**

```text
3
2
1
```

### Building the stack

```text
Step 1          Step 2          Step 3          Step 4
                                                TOP
                                                show(0)
                                show(1)         show(1)
                show(2)         show(2)         show(2)
show(3)         show(3)         show(3)         show(3)
--------        --------        --------        --------
```

- show(3) prints 3, calls show(2), then pauses.
- show(2) prints 2, calls show(1), then pauses.
- show(1) prints 1, calls show(0), then pauses.
- show(0) meets the base case and returns.

### Unwinding the stack

```text
show(0) returns
        ↓
show(1) resumes, no statements remain, returns
        ↓
show(2) resumes, no statements remain, returns
        ↓
show(3) resumes, no statements remain, returns
        ↓
Execution continues after the original show(3) call.
```

| Phase | Active call | Output | What happens next |
|---|---|---|---|
| Descend | show(3) | 3 | Push show(2) |
| Descend | show(2) | 2 | Push show(1) |
| Descend | show(1) | 1 | Push show(0) |
| Base | show(0) | — | Return |
| Unwind | show(1) | — | Return |
| Unwind | show(2) | — | Return |
| Unwind | show(3) | — | Return |

A function does not restart when another function it called returns. It resumes immediately after that call.

## 18. Statements after a recursive call (44:46)

The lecture adds another print statement after the self-call to show how unwinding works.

```python
def show(n):
    if n == 0:
        return
    print(n)
    show(n - 1)
    print("end")


show(3)
```

**Output:**

```text
3
2
1
end
end
end
```

### Detailed dry run

```text
show(3): print 3
    show(2): print 2
        show(1): print 1
            show(0): return
        show(1): print end, finish
    show(2): print end, finish
show(3): print end, finish
```

The statements before each recursive call run during descent. Statements after it execute during unwinding.

**Additional example — Print ascending numbers using the same idea**

```python
def show(n):
    if n == 0:
        return
    show(n - 1)
    print(n)


show(5)
```

**Output:**

```text
1
2
3
4
5
```

By moving print(n) after the recursive call, the printing order reverses.

## 19. What happens without a base case? (46:16)

If the function keeps calling itself without a terminating path, the calls keep accumulating.

```python
# Intentional runtime error: do not use as a normal recursive solution.
def show(n):
    print(n)
    show(n - 1)


show(5)
```

**Output (abbreviated):**

```text
5
4
3
2
1
0
-1
-2
...
RecursionError: maximum recursion depth exceeded
```

Python has a recursion depth limit. It normally raises RecursionError before unbounded recursive calls exhaust the entire call stack. The precise limit and error message depend on the runtime.

**Important:** A base case alone is not sufficient. Inputs must also move toward it. Calling show(n) again without changing n is another common mistake.

---

## 20. Factorial using recursion (47:14)

Recall that:

```text
4! = 1 × 2 × 3 × 4
3! = 1 × 2 × 3
4! = 3! × 4
5! = 4! × 5
```

### 20.1 Recurrence relation

A larger factorial can be expressed in terms of a smaller factorial.

```text
fact(n) = n × fact(n - 1), for n >= 2
fact(0) = 1
fact(1) = 1
```

This relationship is a **recurrence relation**. Whenever the result depends on smaller instances of the same problem, recursion may be a natural way to express it.

### 20.2 Lecture solution

```python
def fact(n):
    if n == 0 or n == 1:
        return 1
    return n * fact(n - 1)


print(fact(2))
print(fact(4))
print(fact(5))
print(fact(6))
```

**Output:**

```text
2
24
120
720
```

### 20.3 Dry run for fact(4)

During descent, the multiplications wait for the smaller factorial to return.

```text
fact(4) = 4 × fact(3)
                fact(3) = 3 × fact(2)
                                fact(2) = 2 × fact(1)
                                                fact(1) = 1
```

During unwinding:

```text
fact(1) returns 1
fact(2) returns 2 × 1 = 2
fact(3) returns 3 × 2 = 6
fact(4) returns 4 × 6 = 24
```

| Call | Waiting for | Returned value |
|---|---|---:|
| fact(1) | Nothing (base case) | 1 |
| fact(2) | fact(1) | 2 |
| fact(3) | fact(2) | 6 |
| fact(4) | fact(3) | 24 |

### 20.4 Stack at the base case

```text
TOP
+---------------------------+
| fact(1) -> return 1       |
+---------------------------+
| fact(2) -> 2 * fact(1)    |
+---------------------------+
| fact(3) -> 3 * fact(2)    |
+---------------------------+
| fact(4) -> 4 * fact(3)    |
+---------------------------+
BOTTOM
```

Each suspended call already knows its own n. It only needs the result from the next call.

### 20.5 Iterative vs recursive factorial

| Aspect | Iterative solution | Recursive solution |
|---|---|---|
| Technique | for loop | Self-calls |
| Initialization/base case | fact = 1 | Return 1 when n is 0 or 1 |
| Arithmetic operations | O(n) | O(n) |
| Auxiliary space | O(1) variables | O(n) call frames |
| Large inputs | No recursive depth limit | May hit recursion depth limit |
| Typical use | Simple linear multiplication | Learning recursion and recurrence relations |

Complexities count high-level arithmetic operations and auxiliary variables/frames, not the growing size of Python integers.

---

# Part D — Let's Practice: Recursion

## 21. Practice 1 — Sum of the first n natural numbers (55:13)

Write a recursive function that calculates and returns the sum of natural numbers from 1 to n.

### Recurrence relation

```text
sum(n) = n + sum(n - 1)
sum(0) = 0
```

For example:

```text
sum(5) = 5 + sum(4)
sum(4) = 4 + sum(3)
sum(3) = 3 + sum(2)
sum(2) = 2 + sum(1)
sum(1) = 1 + sum(0)
sum(0) = 0
```

### Lecture solution

```python
def calc_sum(n):
    if n == 0:
        return 0
    return calc_sum(n - 1) + n


sum = calc_sum(5)
print(sum)
print(calc_sum(10))
```

**Output:**

```text
15
55
```

### Dry run — return phase

| Call | Calculation | Result |
|---|---|---:|
| calc_sum(0) | Base case | 0 |
| calc_sum(1) | 0 + 1 | 1 |
| calc_sum(2) | 1 + 2 | 3 |
| calc_sum(3) | 3 + 3 | 6 |
| calc_sum(4) | 6 + 4 | 10 |
| calc_sum(5) | 10 + 5 | 15 |

### Why return 0?

Zero is the additive identity. Adding zero does not change a sum. Factorial instead returns 1 because 1 is the multiplicative identity.

**Complexity:** O(n) additions and O(n) stack frames.

**Additional clarification:** This code assumes n is a non-negative integer. For ordinary sum calculations a loop or the formula n * (n + 1) // 2 avoids deep recursive calls.

## 22. Practice 2 — Print all elements of a list recursively (57:47)

Write a recursive function that prints the elements of a list, one at a time. Use the list and an index as its parameters.

### Identify the recursive relationship

For a list such as ["a", "b", "c"]:

- At index 0, print "a", then call the function with index 1.
- At index 1, print "b", then call the function with index 2.
- At index 2, print "c", then call the function with index 3.
- At index 3, the index equals the length of the list. Return.

### Lecture solution

```python
def print_list(list, idx=0):
    if idx == len(list):
        return
    print(list[idx])
    print_list(list, idx + 1)


fruits = ["mango", "litchi", "apple", "banana"]
print_list(fruits)
```

**Output:**

```text
mango
litchi
apple
banana
```

The original exercise combines recursion, list indexing, len(), and default function parameters. The caller need not specify the starting index because idx defaults to 0.

### Dry run

| Call | idx | len(list) | Base case? | Action |
|---|---:|---:|---|---|
| print_list(fruits, 0) | 0 | 4 | No | Print mango; recurse |
| print_list(fruits, 1) | 1 | 4 | No | Print litchi; recurse |
| print_list(fruits, 2) | 2 | 4 | No | Print apple; recurse |
| print_list(fruits, 3) | 3 | 4 | No | Print banana; recurse |
| print_list(fruits, 4) | 4 | 4 | Yes | Return |

### Call stack

```text
print_list(fruits, 0) -> mango
    print_list(fruits, 1) -> litchi
        print_list(fruits, 2) -> apple
            print_list(fruits, 3) -> banana
                print_list(fruits, 4) -> return
```

Every call refers to the same list; the list is not copied in each call. Only the index changes.

An empty list immediately meets the base case because idx and len(list) are both 0. The condition must run before accessing list[idx]; otherwise idx == len(list) would cause IndexError.

**Complexity:** O(n) element visits, O(n) call frames.

**Additional note:** `idx >= len(items)` is safer if the caller might pass an index larger than the length. Negative starting indices need separate validation.

---

# Part E — Revision and reference

## 23. Functions vs loops vs recursion

| Feature | Function | Loop | Recursion |
|---|---|---|---|
| Main purpose | Encapsulate reusable logic | Repeat statements | Solve a problem via self-calls |
| Main syntax | def | for / while | def + call to itself |
| Repetition | Multiple calls if needed | Repeated iterations | Nested calls |
| Stopping mechanism | return or end of body | Iteration exhaustion, false condition or break | Base case |
| State | Local variables per call | Usually reused across iterations | Separate active call frames |

Functions can contain loops or recursion. These concepts are complementary, not mutually exclusive.

## 24. Common mistakes

| Mistake | Why it happens | Fix |
|---|---|---|
| Function defined but nothing printed | Function never called | Call the function with parentheses |
| Incorrect indentation | Body or nested block is improperly aligned | Indent consistently |
| Missing argument | A required parameter has no value | Supply argument or define a default |
| Required parameter after default | Invalid ordinary positional-parameter order | Put required parameters first |
| Printing when a result is needed | print() does not return the printed value | Use return |
| Getting None | Function has no value-returning path | Return the needed result |
| Shadowing built-ins | Variables named sum, list, len, etc. | Prefer total, items, length |
| Unexpected line breaks | Default print end is a newline | Use end=" " when appropriate |
| Missing base case | Recursive calls never terminate normally | Define a terminating branch |
| Base case unreachable | Input does not move toward the stopping condition | Update argument correctly |
| Forgetting to return a recursive call | The result is lost, or None is returned | Use return with recursive calculations |
| IndexError in recursive list traversal | Accessed index equal to list length | Check base case before indexing |

## 25. Quick revision — reusable Python syntax

### Function with a returned result

```python
def add(a, b):
    return a + b


print(add(2, 3))
```

### Default parameter

```python
def multiply(a, b=2):
    return a * b


print(multiply(3))
```

### Recursive countdown

```python
def countdown(n):
    if n <= 0:
        return
    print(n)
    countdown(n - 1)


countdown(3)
```

### Recursive factorial

```python
def factorial(n):
    if n == 0 or n == 1:
        return 1
    return n * factorial(n - 1)


print(factorial(5))
```

### Why the base cases differ

| Problem | Base case | Returned value |
|---|---|---|
| Countdown | n == 0 | None |
| Factorial | n == 0 or n == 1 | 1 |
| Natural number sum | n == 0 | 0 |
| Recursive list printing | idx == len(items) | None |

## 26. Python vs JavaScript — quick comparison (additional)

For a JavaScript developer, the ideas are familiar; the main differences are syntax and runtime behavior.

| Concept | Python | JavaScript |
|---|---|---|
| Define function | def add(a, b): | function add(a, b) { ... } |
| Body | Indentation | Braces |
| Return | return a + b | return a + b |
| Default arguments | def multiply(a, b=2): | function multiply(a, b=2) |
| No explicit returned value | None | undefined |
| Print | print(value) | console.log(value) |
| Length | len(items) | items.length |
| Missing required positional argument | TypeError | Typically undefined |
| Self-call | fact(n - 1) | fact(n - 1) |
| Excessive recursive depth | RecursionError | Typically RangeError (engine-dependent) |

### Equivalent recursive factorial in JavaScript

```javascript
function fact(n) {
  if (n === 0 || n === 1) {
    return 1;
  }
  return n * fact(n - 1);
}

console.log(fact(5)); // 120
```

Python does not use braces to delimit functions, and it does not have a direct equivalent of JavaScript's undefined value. None is the closest match for an implicit function result.

## 27. End-of-lecture checklist

- [ ] I can define and call a function.
- [ ] I understand parameters versus arguments.
- [ ] I know when to use print() and return.
- [ ] I understand None and default parameters.
- [ ] I can use sep and end correctly.
- [ ] I can solve all four function practice questions.
- [ ] I can solve the odd/even homework.
- [ ] I can identify a recursive case and a base case.
- [ ] I can trace calls and returns using a call stack.
- [ ] I can implement factorial and natural number sum recursively.
- [ ] I can traverse a list recursively using an index.
- [ ] I know why deep recursion can fail in Python.

---

**Next lecture:** File Input/Output.

