# Python — Lecture 08: Object-Oriented Programming (OOP), Part 1

**Course:** Python Full Course — Shradha Khapra (Apna College)  
**Video:** [Lecture 8 — Object-Oriented Programming](https://www.youtube.com/watch?v=HeW-D6KpDwY&list=PLGjplNEQ1it8-0CmoljS5yeV-GlKSUEt0&index=8)  
**Duration:** Approximately 56 minutes 37 seconds  
**Prerequisites:** Variables, data types, lists, dictionaries, functions and conditional statements.

These notes follow the supplied lecture transcript in order. Original teaching examples, practice questions, and identifiable names and numbers are preserved. Code identifiers, capitalization, messages and unclear sample literals are reconstructed where necessary. Extra examples, Python-specific corrections and JavaScript comparisons are marked separately.

## Contents

| Time | Topic |
|---|---|
| 00:00 | Introduction to OOP |
| 01:37 | Procedural code, functions and object-oriented code |
| 04:18 | Real-world classes and objects |
| 05:56 | A class as a blueprint |
| 07:31 | Creating the Student class |
| 08:35 | Creating objects |
| 10:34 | Car class example |
| 11:58 | Constructors and __init__() |
| 13:08 | Define your own constructor |
| 14:31 | self parameter |
| 16:07 | Initializing individual student names |
| 19:13 | Attributes: name and marks |
| 21:34 | Default and parameterized constructors |
| 23:08 | Class and instance attributes |
| 27:57 | Instance attribute precedence |
| 29:37 | Methods |
| 31:07 | Defining and calling methods |
| 32:04 | Missing self error |
| 32:29 | Accessing instance attributes in methods |
| 34:47 | Practice 1 — Student average marks |
| 38:49 | Static methods |
| 40:24 | @staticmethod and decorators |
| 42:06 | Four pillars of OOP |
| 43:15 | Abstraction |
| 44:35 | Car start() abstraction example |
| 47:15 | Encapsulation |
| 48:58 | Practice 2 — Bank account |
| 55:01 | Organizing code using OOP |
| 56:23 | Next lecture preview |

---

# Part A — Introduction to OOP

## 1. What is Object-Oriented Programming?

Object-Oriented Programming (OOP) is a programming approach that organizes code around objects. Objects combine related state (data) with operations (behavior).

For example, a student object may have:

- Name
- Marks
- Address
- College name
- A method to calculate the average marks

A car object may have a color, brand, engine specification, and methods to start or stop.

OOP is especially useful for modeling real-world entities and organizing related information and logic.

## 2. Procedural code vs functions vs OOP (01:37)

### 2.1 Sequential / procedural code

Earlier in the course we wrote instructions in sequence.

Lecture example:

```python
a = 10
b = 20

sum = a + b
print(sum)

diff = a - b
print(diff)
```

**Output:**

```text
30
-10
```

This is simple and suitable for small tasks. But repeated logic becomes harder to maintain in larger applications.

### 2.2 Reusing code through functions

The lecture revisits how functions reduce duplication.

```python
def calc_sum(a, b):
    return a + b


print(calc_sum(10, 20))
```

**Output:**

```text
30
```

The operation can be reused by calling the function with different inputs.

### 2.3 Organizing code around objects

When we have related data and operations, we can put them together inside a class and create objects based on that class.

| Approach | Focus | Example |
|---|---|---|
| Sequential / procedural code | Steps to perform | Calculate a sum |
| Functions | Reusable operations | calc_sum(a, b) |
| OOP | Related state and behavior | Student, Car, Account |

**Terminology clarification:** The instructor describes progressing from procedural to functional and then object-oriented programming. Using ordinary functions does not by itself make a program functional in the strict programming-paradigm sense. Python supports multiple paradigms, and these approaches may be combined.

It is not mandatory to use classes for every program. Choose the simplest organization that fits the problem.

---

# Part B — Classes and Objects

## 3. Class — A blueprint (04:18)

A **class** is a blueprint for creating objects. It defines the attributes and methods available to its instances.

The lecture uses two analogies:

- A classroom may contain many individual students.
- A car factory uses a common blueprint to manufacture multiple cars.

An **object**, also called an **instance**, is an individual entity created from a class.

```text
                Student class
              /       |       \
             /        |        \
        Student 1  Student 2  Student 3
          Karan      Arjun       Tony
```

Each individual student can have their own name and marks, while all can use the same methods defined in the Student class.

### Class vs object

| Class | Object |
|---|---|
| Blueprint or definition | Individual instance |
| Defines available attributes and methods | Holds its own instance state |
| Declared using class | Usually created by calling a class |
| Student | s1 = Student() |

## 4. Creating a class in Python (07:31)

### General syntax

```text
class ClassName:
    # Attributes
    # Methods
```

Python class names conventionally use PascalCase, such as Student or BankAccount. This is a naming convention, not a language requirement.

### Lecture example — Student class

```python
class Student:
    name = "Karan"
```

Here, Student is the class name and name is a class attribute. This code only defines the class; it does not explicitly create a Student instance.

### Creating an object (08:35)

```python
class Student:
    name = "Karan"


s1 = Student()
print(s1.name)
```

**Output:**

```text
Karan
```

### Explanation

- class defines the blueprint.
- Student() creates a new instance.
- s1 references that object.
- s1.name accesses the name attribute using dot notation.

### Printing the object directly

```python
class Student:
    name = "Karan"


s1 = Student()
print(s1)
```

**Example output (the representation varies):**

```text
<__main__.Student object at 0x...>
```

This representation contains the class name and a runtime-specific identity/address-like value. It does not display the name attribute unless we explicitly access it or customize the representation.

### Create multiple objects

```python
class Student:
    name = "Karan"


s1 = Student()
s2 = Student()

print(s1.name)
print(s2.name)
print(s1 is s2)
```

**Output:**

```text
Karan
Karan
False
```

The two objects are distinct, even though both currently access the same class attribute.

## 5. Lecture example — Car class (10:34)

Suppose all cars manufactured by a factory have the color blue.

```python
class Car:
    color = "blue"


car1 = Car()
print(car1.color)
```

**Output:**

```text
blue
```

We can also define a common brand, model or specification.

**Additional illustration** (the caption does not establish the brand name selected in the lecture):

```python
class Car:
    color = "blue"
    brand = "Mercedes"


car1 = Car()
print(car1.color)
print(car1.brand)
```

**Output:**

```text
blue
Mercedes
```

The class-level data is available to the instances that do not override it.

---

# Part C — Constructors and self

## 6. Constructor — __init__() (11:58)

The lecture introduces __init__() as the constructor function that runs automatically when an instance is created.

In Python, __init__() initializes a new instance, usually by setting its initial attributes.

**Technical clarification:** Strictly speaking, __new__() creates the object, and __init__() initializes it. Calling __init__ a constructor is common beginner terminology. Classes that do not define their own __init__ generally inherit one, rather than Python generating a separate method for every class.

### General syntax

```text
class ClassName:
    def __init__(self, parameter1, parameter2):
        self.attribute1 = parameter1
        self.attribute2 = parameter2

object_name = ClassName(value1, value2)
```

### Lecture example — Automatic initialization message (13:08)

```python
class Student:
    def __init__(self):
        print("adding new student in Database..")


s1 = Student()
```

**Output:**

```text
adding new student in Database..
```

We never explicitly call the __init__ method. Creating the instance by writing Student() runs initialization automatically.

The message is only printed. No database is actually created or updated in this example.

### Creating a second object

```python
class Student:
    def __init__(self):
        print("adding new student in Database..")


s1 = Student()
s2 = Student()
```

**Output:**

```text
adding new student in Database..
adding new student in Database..
```

The initializer runs once per ordinary Student() creation.

---

## 7. What does self mean? (14:31)

self is the conventional first parameter of a normal instance method. It refers to the instance on which the method is operating.

When we call:

```text
s1 = Student()
```

Python internally passes the newly created instance into __init__ as its first argument. We do not manually provide self when creating the object.

### Lecture example — Print self and the object (15:27)

```python
class Student:
    def __init__(self):
        print(self)
        print("adding new student in Database..")


s1 = Student()
print(s1)
```

**Illustrative output:**

```text
<__main__.Student object at 0x...>
adding new student in Database..
<__main__.Student object at 0x...>
```

Both object representations refer to the same object.

### Conceptual view

```text
Student() creates a Student object
                  |
                  v
           __init__(self)
                  |
                  v
            same instance
                  ^
                  |
            s1 references it
```

### Is self a Python keyword? (17:19)

No. self is a conventional parameter name; Python does not require that exact spelling.

The lecture demonstrates that a different name can work.

```python
class Student:
    def __init__(abcd, full_name):
        abcd.name = full_name


s1 = Student("Karan")
print(s1.name)
```

**Output:**

```text
Karan
```

However, every Python developer should use self unless there is a highly unusual reason not to. It is the standard convention and improves readability.

---

## 8. Giving each object a different value (16:07)

Earlier, every instance accessed the shared class attribute name = "Karan". Now we want each student to have an individual name.

### Lecture example — Store the full name using __init__

```python
class Student:
    def __init__(self, full_name):
        self.name = full_name
        print("adding new student in Database..")


s1 = Student("Karan")
print(s1.name)

s2 = Student("Arjun")
print(s2.name)
```

**Output:**

```text
adding new student in Database..
Karan
adding new student in Database..
Arjun
```

### Dry run

| Step | Instance | Parameter full_name | Assignment |
|---|---|---|---|
| 1 | s1 | Karan | s1.name = "Karan" |
| 2 | s2 | Arjun | s2.name = "Arjun" |

Each instance has its own name attribute.

### Difference between self.name and full_name

| Expression | Meaning |
|---|---|
| full_name | Local parameter of __init__ |
| self.name | Attribute on the current object |
| s1.name | Attribute on the particular instance bound to s1 |

The local parameter exists during the initializer call. The attribute remains available through the object after the call finishes.

## 9. Attributes — name and marks (19:13)

Attributes are named data associated with an object or class.

We can initialize multiple attributes in a single method.

### Lecture example — two students with marks

```python
class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks
        print("adding new student in Database..")


s1 = Student("Karan", 97)
print(s1.name, s1.marks)

s2 = Student("Arjun", 88)
print(s2.name, s2.marks)
```

**Output:**

```text
adding new student in Database..
Karan 97
adding new student in Database..
Arjun 88
```

### Object representation

```text
Student instance s1          Student instance s2
+------------------+         +------------------+
| name  = "Karan"  |         | name  = "Arjun"  |
| marks = 97       |         | marks = 88       |
+------------------+         +------------------+
```

### Why self.name = name?

The parameter name and the instance attribute name can be spelled the same, but they refer to different things.

- Left side: self.name stores data on the instance.
- Right side: name retrieves the argument provided to the initializer.

The same applies to self.marks = marks.

---

## 10. Default and parameterized constructors (21:34)

The lecture groups initializers into two categories.

### 10.1 No-argument / default initializer

This accepts only the instance parameter self.

```python
class Student:
    def __init__(self):
        pass


s1 = Student()
print(type(s1).__name__)
```

**Output:**

```text
Student
```

A class without an explicit __init__ can usually rely on its inherited no-argument initializer.

### 10.2 Parameterized initializer

Accepts additional values when creating instances.

```python
class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks


s1 = Student("Karan", 97)
print(s1.name, s1.marks)
```

**Output:**

```text
Karan 97
```

### 10.3 Two __init__ definitions in the same Python class

The lecture defines both versions to illustrate these categories.

```python
class Student:
    # No-argument initializer
    def __init__(self):
        pass

    # Parameterized initializer
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks


s1 = Student("Karan", 97)
print(s1.name, s1.marks)
```

**Output:**

```text
Karan 97
```

**Important technical correction:** Python does not choose between these definitions based on the arguments supplied. The second definition replaces the first in the class namespace. Student() without arguments would raise TypeError in this example. This is different from constructor overloading in languages such as Java.

### Additional solution — default parameter values

Use a single initializer that supports both forms.

```python
class Student:
    def __init__(self, name="Anonymous", marks=0):
        self.name = name
        self.marks = marks


s1 = Student()
s2 = Student("Karan", 97)

print(s1.name, s1.marks)
print(s2.name, s2.marks)
```

**Output:**

```text
Anonymous 0
Karan 97
```

| Type | Parameters | Example |
|---|---|---|
| No-argument | self only | Student() |
| Parameterized | self and other required arguments | Student("Karan", 97) |
| Optional arguments (additional) | self and defaults | Student() or Student("Karan", 97) |

---

# Part D — Class and Instance Attributes

## 11. Two types of attributes (23:08)

### 11.1 Class attributes

Defined in the class body, outside ordinary instance methods. They are associated with the class and can be accessed through its instances.

### 11.2 Instance attributes

Associated with individual objects. They are commonly created using self.attribute in __init__ or in another instance method.

The lecture illustrates students with different names (Karan, Arjun, Tony and Bruce) attending a common college.

```text
                 Student class
            college_name = ABC College
               /       |       \
              /        |        \
      name = Karan  name = Arjun  name = Tony
      marks = 97    marks = 88    individual marks
```

### Lecture example — common college name (26:39)

```python
class Student:
    college_name = "ABC College"

    def __init__(self, name, marks):
        self.name = name
        self.marks = marks


s1 = Student("Karan", 97)
s2 = Student("Arjun", 88)

print(s1.name, s1.marks)
print(s2.name, s2.marks)
print(s2.college_name)
print(Student.college_name)
```

**Output:**

```text
Karan 97
Arjun 88
ABC College
ABC College
```

### Attribute comparison

| Feature | Class attribute | Instance attribute |
|---|---|---|
| Definition | Class body | Usually self.attribute in __init__ |
| Belongs to | Class | Particular instance |
| Intended use | Shared values / defaults | Individual state |
| Access | Student.college_name or s1.college_name | s1.name |
| Example | College name | Name and marks |

### Memory clarification

The shared attribute is defined once on the class rather than separately assigned as an attribute to every instance. Instance attributes are stored on individual objects. This does not necessarily mean Python duplicates the underlying string objects in memory: object references, interning and implementation details affect storage.

## 12. Accessing class attributes (27:33)

Class attributes can be accessed directly through the class.

```python
class Student:
    college_name = "ABC College"

    def __init__(self, name):
        self.name = name


s1 = Student("Karan")

print(Student.college_name)
print(s1.college_name)
print(s1.name)
```

**Output:**

```text
ABC College
ABC College
Karan
```

However, Student.name would not work here because name exists only on the instances, not on the class.

### Additional example — change a shared attribute

```python
class Student:
    college_name = "ABC College"


s1 = Student()
s2 = Student()

Student.college_name = "XYZ College"

print(s1.college_name)
print(s2.college_name)
```

**Output:**

```text
XYZ College
XYZ College
```

Changing the class attribute affects lookups for both objects, assuming neither has an overriding instance attribute.

## 13. Instance attribute precedence (27:57)

What if the class and an instance have an ordinary attribute with the same name?

### Lecture example — Anonymous vs Karan

```python
class Student:
    college_name = "ABC College"
    name = "Anonymous"

    def __init__(self, name):
        self.name = name


s1 = Student("Karan")
print(s1.name)
print(Student.name)
```

**Output:**

```text
Karan
Anonymous
```

For these ordinary attributes, instance attributes take precedence over class attributes when accessed through the instance.

### Lookup diagram

```text
s1.name
   |
   v
Does s1 have a name attribute?
   | yes                     | no
   v                         v
Return "Karan"           Look on the class
                          |
                          v
                      "Anonymous"
```

**Clarification:** This is the normal rule for ordinary data attributes shown here. Python descriptors such as properties can affect lookup precedence; that is a more advanced topic.

### Additional example — assignment shadows a class attribute

```python
class Student:
    college_name = "ABC College"


s1 = Student()
s2 = Student()

s1.college_name = "XYZ College"

print(s1.college_name)
print(s2.college_name)
print(Student.college_name)
```

**Output:**

```text
XYZ College
ABC College
ABC College
```

The assignment creates an instance attribute on s1. It does not change the class attribute.

### Additional pitfall — shared mutable class data

Avoid using a class-level list for data that should be unique to each student.

```python
class Student:
    marks = []


s1 = Student()
s2 = Student()

s1.marks.append(97)
print(s2.marks)
```

**Output:**

```text
[97]
```

Both objects access the same shared list. Prefer creating self.marks = [] inside __init__ when each object should own a separate list.

---

# Part E — Methods

## 14. What are methods? (29:37)

Methods are functions associated with classes or their objects. They define behavior.

The lecture contrasts:

| Attributes — What an object has | Methods — What an object does |
|---|---|
| Car color | Start the car |
| Car mileage | Stop the car |
| Engine specification | Perform an operation |
| Student marks | Calculate average marks |
| Bank balance | Debit or credit money |

We have already used methods in previous lectures:

```python
items = [1, 2, 3]
items.append(4)
print(items)

text = "python"
print(text.upper())
```

**Output:**

```text
[1, 2, 3, 4]
PYTHON
```

list and str are built-in types; their instances provide methods such as append() and upper().

## 15. Defining and calling instance methods (31:07)

### General syntax

```text
class ClassName:
    def method_name(self):
        # statements

object_name = ClassName()
object_name.method_name()
```

### Lecture example — welcome()

```python
class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    def welcome(self):
        print("welcome student")


s1 = Student("Karan", 97)
s1.welcome()
```

**Output:**

```text
welcome student
```

Notice that the method accepts self even though it does not use the value.

### Common error — forgetting self (32:04)

```python
# Intentional runtime error
class Student:
    def welcome():
        print("welcome student")


s1 = Student()
s1.welcome()
```

**Typical error:**

```text
TypeError: Student.welcome() takes 0 positional arguments but 1 was given
```

When an ordinary instance method is called through an instance, Python automatically supplies that instance as the first positional argument.

To fix the error, include self in the method definition, or use a static method when an instance is not required.

## 16. Accessing attributes inside methods (32:29)

A method can read or modify the instance's attributes through self.

### Lecture example — welcome and get_marks

```python
class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    def welcome(self):
        print("welcome student,", self.name)

    def get_marks(self):
        return self.marks


s1 = Student("Karan", 97)
s1.welcome()
print(s1.get_marks())
```

**Output:**

```text
welcome student, Karan
97
```

### How self is supplied

```python
class Student:
    def __init__(self, name):
        self.name = name

    def welcome(self):
        print("welcome student,", self.name)


s1 = Student("Karan")
s1.welcome()
Student.welcome(s1)
```

**Output:**

```text
welcome student, Karan
welcome student, Karan
```

For this ordinary method, calling s1.welcome() is equivalent to supplying s1 explicitly to Student.welcome(s1).

### Method vs function

| Function | Instance method |
|---|---|
| Can exist independently of a class | Defined within a class |
| Called by function name | Commonly called through an instance |
| Only explicit arguments are passed | Instance is bound and supplied automatically |
| calc_sum(1, 2) | s1.get_marks() |

---

# Part F — Let's Practice

## 17. Practice 1 — Student class and average marks (34:47)

Create a Student class that takes a student's name and marks of three subjects as arguments in the initializer. Create a method that prints the average marks.

The lecture passes the marks as a list rather than using three separate parameters.

### Lecture solution

```python
class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    def get_avg(self):
        sum = 0
        for val in self.marks:
            sum += val
        print("hi", self.name, "your avg score is:", sum / 3)


s1 = Student("Tony Stark", [99, 98, 97])
s1.get_avg()
```

**Output:**

```text
hi Tony Stark your avg score is: 98.0
```

**Transcript correction:** The spoken captions identify the marks as 99, 98 and 97 but appear to report an average of 98.3. The correct arithmetic for those three marks is 98.0; the actual screen literals may differ.

### Dry run

| Iteration | val | sum before | sum after |
|---|---:|---:|---:|
| Initial | — | — | 0 |
| 1 | 99 | 0 | 99 |
| 2 | 98 | 99 | 197 |
| 3 | 97 | 197 | 294 |

Average = 294 / 3 = 98.0.

### Why self.marks instead of marks?

The constructor parameter marks is local to __init__. Its value is stored as self.marks so that get_avg() can access it later.

### Updating an attribute (38:08)

The lecture changes the student's name to Ironman.

```python
class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    def get_avg(self):
        sum = 0
        for val in self.marks:
            sum += val
        print("hi", self.name, "your avg score is:", sum / 3)


s1 = Student("Tony Stark", [99, 98, 97])
s1.get_avg()

s1.name = "Ironman"
s1.get_avg()
```

**Output:**

```text
hi Tony Stark your avg score is: 98.0
hi Ironman your avg score is: 98.0
```

The name changes, but the student's marks remain unchanged.

### Additional improved version — return average and support arbitrary subject counts

```python
class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = list(marks)

    def get_avg(self):
        if not self.marks:
            return None
        return sum(self.marks) / len(self.marks)


s1 = Student("Tony Stark", [99, 98, 97])
print(s1.get_avg())
```

**Output:**

```text
98.0
```

Differences from the lecture:

- Uses the built-in sum() instead of a loop.
- Avoids shadowing the built-in name sum.
- Uses len() instead of hard-coding three.
- Returns the result so it can be reused.
- Makes a shallow copy of the supplied marks to avoid unintentionally sharing the input list.
- Handles an empty marks list by returning None.

---

# Part G — Static Methods and Decorators

## 18. Static methods (38:49)

Sometimes a method belongs logically to a class but does not require information about a particular object.

For example, printing hello does not need a student name or marks.

### Lecture example — incorrect ordinary method

```python
# Intentional runtime error
class Student:
    def hello():
        print("hello")


s1 = Student()
s1.hello()
```

**Typical error:**

```text
TypeError: Student.hello() takes 0 positional arguments but 1 was given
```

Python attempts to pass the instance automatically because hello is an ordinary method, but the method does not declare any parameter.

### Lecture solution — @staticmethod (40:24)

```python
class Student:
    @staticmethod
    def hello():
        print("hello")


s1 = Student()
s1.hello()
```

**Output:**

```text
hello
```

A static method receives neither self nor cls automatically. It is useful for utility behavior that does not depend on a particular object.

### Calling through the class (additional clarification)

```python
class Student:
    @staticmethod
    def hello():
        print("hello")


Student.hello()
```

**Output:**

```text
hello
```

There is no need to create an object to call a static method.

### Instance method vs static method

| Feature | Instance method | Static method |
|---|---|---|
| Decorator | None ordinarily | @staticmethod |
| First implicit parameter | self | None |
| Uses individual object attributes | Typically yes | No implicit instance |
| Called using | s1.method() | Student.method() or s1.method() |
| Example | get_marks() | hello() |

**Clarification:** Static methods are not the same as class methods. Python has a separate @classmethod decorator whose first implicit parameter is cls (the class). This distinction will be useful in later learning.

### Additional example — static method with arguments

```python
class Student:
    @staticmethod
    def is_pass(marks):
        return marks >= 35


print(Student.is_pass(97))
print(Student.is_pass(20))
```

**Output:**

```text
True
False
```

The method takes explicit arguments, but does not need an instance.

## 19. Decorators (41:05)

A decorator takes a definition and returns something that changes or wraps its behavior.

The @staticmethod decorator converts a function in a class into a static-method descriptor. It changes the way the function is accessed so that Python does not automatically bind an instance to it.

### Syntax

```text
@decorator
def function_name():
    ...
```

### Equivalent form (additional)

```python
class Student:
    def hello():
        print("hello")

    hello = staticmethod(hello)


Student().hello()
```

**Output:**

```text
hello
```

The decorated syntax is usually preferred because it communicates the intended method behavior immediately.

---

# Part H — Four Pillars of OOP

## 20. Overview (42:06)

The four commonly taught principles of object-oriented programming are:

| Pillar | Meaning |
|---|---|
| Abstraction | Expose essential behavior while hiding implementation details |
| Encapsulation | Combine state and behavior, and control how state is accessed or modified |
| Inheritance | Derive behavior from an existing class |
| Polymorphism | Support a common interface with different implementations |

This lecture focuses on abstraction and encapsulation. Inheritance and polymorphism are introduced as upcoming topics.

## 21. Abstraction (43:15)

Abstraction means presenting the important features of a system while hiding unnecessary internal implementation details.

### Real-world analogy — start a car

A driver uses a simple interface to start a vehicle. They do not need to manually carry out every internal engine operation.

```text
Driver
  |
  | Start request
  v
Car's start interface
  |
  +-- Internal step A
  +-- Internal step B
  +-- Internal step C
  |
  v
Car started
```

The essential interface is visible. The internal details are organized within the implementation.

### Lecture example — Car class (44:35)

```python
class Car:
    def __init__(self):
        self.acc = False
        self.brk = False
        self.clutch = False

    def start(self):
        self.clutch = True
        self.acc = True
        print("car started..")


car1 = Car()
car1.start()
```

**Output:**

```text
car started..
```

### Dry run

| Attribute | Initially | After start() |
|---|---|---|
| acc | False | True |
| brk | False | False |
| clutch | False | True |

The user calls one method and does not need to separately change each attribute.

**Important:** This is a simplified software model from the lecture, not instructions for physically starting or driving a car.

### Why brk instead of break?

break is a reserved keyword in Python, so the lecture uses brk as the attribute name.

### Without abstraction (additional comparison)

```python
class Car:
    def __init__(self):
        self.acc = False
        self.brk = False
        self.clutch = False


car1 = Car()
car1.clutch = True
car1.acc = True
print("car started..")
```

The caller has to know and repeat the implementation steps. Using start() provides a single operation, and the implementation can change without requiring every caller to change.

**Clarification:** Abstraction does not necessarily make implementation details inaccessible. Public attributes in the lecture remain readable and writable. The abstraction is the interface that lets callers avoid dealing with them directly.

## 22. Encapsulation (47:15)

The lecture uses a capsule analogy: place the data and the functions that operate on it together in one unit.

```text
+---------------------------------+
|             Student             |
|---------------------------------|
| Attributes                      |
|   name                          |
|   marks                         |
|---------------------------------|
| Methods                         |
|   __init__()                    |
|   get_avg()                     |
+---------------------------------+
```

The capsule represents the object containing related state and behavior.

Encapsulation also helps control access to state and maintain valid state via methods. The examples here bundle data and methods; their public attributes are not yet protected against direct modification. Private attributes and related conventions are addressed in the next lecture.

### Abstraction vs encapsulation

| Abstraction | Encapsulation |
|---|---|
| Focus on what the object does | Focus on how data and methods are organized and accessed |
| Hide unnecessary implementation details | Bundle related state and behavior |
| Example: start() | Example: Car contains state and start() |
| Caller uses a simple interface | Class manages its own state |

They often work together in a class.

---

# Part I — Let's Practice: Bank Account

## 23. Practice 2 — Account class (48:58)

Create an Account class with two attributes:

1. balance
2. account number

Create methods to:

- Debit an amount from the account.
- Credit an amount to the account.
- Retrieve the account balance.

This is a simulated beginner exercise using integer amounts, not a real banking implementation.

### 23.1 Step 1 — Define the class and attributes

```python
class Account:
    def __init__(self, bal, acc):
        self.balance = bal
        self.account_no = acc


acc1 = Account(10000, 12345)
print(acc1.balance)
print(acc1.account_no)
```

**Output:**

```text
10000
12345
```

The starting balance is 10000. The sample account number 12345 is reconstructed from the unclear spoken captions.

### 23.2 Step 2 — Debit method (51:10)

Debiting decreases the balance by the requested amount.

```python
class Account:
    def __init__(self, bal, acc):
        self.balance = bal
        self.account_no = acc

    def debit(self, amount):
        self.balance -= amount
        print("Rs.", amount, "was debited")


acc1 = Account(10000, 12345)
acc1.debit(1000)
print(acc1.balance)
```

**Output:**

```text
Rs. 1000 was debited
9000
```

### 23.3 Step 3 — Credit method (52:16)

Crediting increases the balance by the supplied amount.

```python
class Account:
    def __init__(self, bal, acc):
        self.balance = bal
        self.account_no = acc

    def credit(self, amount):
        self.balance += amount
        print("Rs.", amount, "was credited")


acc1 = Account(10000, 12345)
acc1.credit(500)
print(acc1.balance)
```

**Output:**

```text
Rs. 500 was credited
10500
```

This isolated sub-example starts from a fresh 10000 balance; the complete lecture example below credits 500 after the debit.

### 23.4 Step 4 — get_balance() (52:41)

```python
class Account:
    def __init__(self, bal, acc):
        self.balance = bal
        self.account_no = acc

    def get_balance(self):
        return self.balance


acc1 = Account(10000, 12345)
print(acc1.get_balance())
```

**Output:**

```text
10000
```

The method returns the stored value rather than printing it directly.

### 23.5 Complete lecture solution (53:39)

```python
class Account:
    def __init__(self, bal, acc):
        self.balance = bal
        self.account_no = acc

    def debit(self, amount):
        self.balance -= amount
        print("Rs.", amount, "was debited")
        print("total balance =", self.get_balance())

    def credit(self, amount):
        self.balance += amount
        print("Rs.", amount, "was credited")
        print("total balance =", self.get_balance())

    def get_balance(self):
        return self.balance


acc1 = Account(10000, 12345)

acc1.debit(1000)
acc1.credit(500)
acc1.credit(40000)
acc1.debit(10000)
```

**Output:**

```text
Rs. 1000 was debited
total balance = 9000
Rs. 500 was credited
total balance = 9500
Rs. 40000 was credited
total balance = 49500
Rs. 10000 was debited
total balance = 39500
```

### Complete dry run

| Step | Operation | Previous balance | Updated balance |
|---|---|---:|---:|
| 0 | Create account | — | 10000 |
| 1 | Debit 1000 | 10000 | 9000 |
| 2 | Credit 500 | 9000 | 9500 |
| 3 | Credit salary 40000 | 9500 | 49500 |
| 4 | Debit rent 10000 | 49500 | 39500 |

### How the class organizes the account

```text
                Account instance
              balance = 10000
              account_no = 12345
                      |
               +------+------+
               |             |
            debit()       credit()
               |             |
            subtract         add
               |             |
               +------+------+
                      |
                 get_balance()
```

### Why use self.get_balance() inside debit() and credit()?

The current account is already represented by self. Calling self.get_balance() accesses the same instance's balance, allowing both methods to reuse the balance retrieval logic.

### 23.6 Additional example — multiple accounts

```python
class Account:
    def __init__(self, bal, acc):
        self.balance = bal
        self.account_no = acc

    def debit(self, amount):
        self.balance -= amount

    def credit(self, amount):
        self.balance += amount

    def get_balance(self):
        return self.balance


acc1 = Account(10000, 12345)
acc2 = Account(20000, 67890)

acc1.debit(1000)
acc2.credit(500)

print(acc1.get_balance())
print(acc2.get_balance())
```

**Output:**

```text
9000
20500
```

The two objects contain independent balances and reuse the same method definitions.

### 23.7 Additional improvement — validate amounts

The lecture's simple account accepts invalid values (a negative debit would add to the balance, for example). The following is a beginner extension that checks whole-rupee positive amounts and available balance.

```python
class Account:
    def __init__(self, bal, acc):
        if type(bal) is not int or bal < 0:
            raise ValueError("Initial balance must be a non-negative integer")
        self.balance = bal
        self.account_no = acc

    def debit(self, amount):
        if type(amount) is not int or amount <= 0:
            raise ValueError("Amount must be a positive integer")
        if amount > self.balance:
            raise ValueError("Insufficient balance")
        self.balance -= amount

    def credit(self, amount):
        if type(amount) is not int or amount <= 0:
            raise ValueError("Amount must be a positive integer")
        self.balance += amount

    def get_balance(self):
        return self.balance


acc1 = Account(10000, 12345)
acc1.debit(1000)
acc1.credit(500)
print(acc1.get_balance())
```

**Output:**

```text
9500
```

This remains an educational model. A real accounting or banking system needs stronger data integrity, access controls, transaction handling, audit logs, persistence, appropriate monetary representation, and concurrency management. Public balance attributes can still be modified directly in this example.

---

# Part J — Revision and Reference

## 24. OOP terminology

| Term | Meaning | Example |
|---|---|---|
| Class | Blueprint for creating objects | class Student |
| Object / instance | Individual object created from a class | s1 = Student() |
| Attribute | Data associated with a class or instance | self.name |
| Class attribute | Data on a class shared via lookup | Student.college_name |
| Instance attribute | Data on a specific object | s1.marks |
| Initializer | Initializes a newly created object | __init__() |
| self | Current object in an ordinary instance method | self.name |
| Instance method | Function bound to an instance | s1.get_marks() |
| Static method | Function without implicit instance or class | @staticmethod |
| Decorator | Transforms a definition or its behavior | @staticmethod |
| Abstraction | Essential interface, fewer internal details | car.start() |
| Encapsulation | Organize state and behavior together | Account class |

## 25. Common mistakes

| Mistake | Reason | Fix |
|---|---|---|
| Student instead of Student() | Referenced the class rather than creating an instance | Call the class |
| Misspelled __init__ | Special initializer name not recognized | Two underscores on both sides |
| Missing self | Instance automatically passed to an ordinary method | Declare self first |
| Passing self manually during instance call | Python already supplies it | Supply only required user arguments |
| name = name instead of self.name = name | Does not store data on the instance | Assign using self |
| Missing constructor arguments | Required parameters not supplied | Supply values or define defaults |
| Defining multiple __init__ methods | Later definition replaces earlier one | Use one initializer, optionally with defaults |
| Student.name when name exists only on instances | No class-level attribute | Use s1.name |
| Assuming s1.name always reads class name | Instance attribute may shadow class attribute | Use Student.name for class value |
| Shared class-level mutable list | Instances refer to same list | Initialize separate lists on each object |
| Calling method without parentheses | Obtains method object instead of executing | Use s1.get_marks() |
| Using static method for instance-specific logic | self is not available automatically | Use an instance method |
| Assuming public attributes are private | Python permits ordinary attribute access | Learn properties and access conventions |
| Invalid debit amount | No validation | Check amount and balance |

## 26. Quick reference — Python class structure

```python
class Student:
    college_name = "ABC College"

    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    def welcome(self):
        print("welcome student,", self.name)

    def get_marks(self):
        return self.marks

    @staticmethod
    def hello():
        print("hello")


s1 = Student("Karan", 97)

s1.welcome()
print(s1.get_marks())
print(Student.college_name)
Student.hello()
```

**Output:**

```text
welcome student, Karan
97
ABC College
hello
```

## 27. Python vs JavaScript — quick comparison (additional)

For a JavaScript developer, classes, objects and constructors are familiar. Python makes the current instance explicit in its method parameters.

| Concept | Python | JavaScript |
|---|---|---|
| Define class | class Student: | class Student { ... } |
| Create instance | Student("Karan", 97) | new Student("Karan", 97) |
| Initialize instance | __init__(self, name, marks) | constructor(name, marks) |
| Current instance | self (conventional explicit parameter) | this |
| Assign property | self.name = name | this.name = name |
| Instance method | def get_marks(self): | getMarks() { ... } |
| Static method | @staticmethod | static hello() { ... } |
| Class attribute | college_name = "ABC College" | static collegeName = "ABC College" |
| Access class attribute | Student.college_name | Student.collegeName |
| Return without value | None | undefined |

JavaScript static fields are accessed through the class and not normally through its instance. Ordinary Python class attributes may also be accessed through instance lookup. JavaScript's this binding behaves differently when methods are extracted, whereas Python's normal instance method access produces a bound method.

### Equivalent JavaScript Student class

```javascript
class Student {
  static collegeName = "ABC College";

  constructor(name, marks) {
    this.name = name;
    this.marks = marks;
  }

  welcome() {
    console.log("welcome student,", this.name);
  }

  getMarks() {
    return this.marks;
  }

  static hello() {
    console.log("hello");
  }
}

const s1 = new Student("Karan", 97);

s1.welcome();
console.log(s1.getMarks());
console.log(Student.collegeName);
Student.hello();
```

Both implementations organize the same data and related behavior in a class.

## 28. End-of-lecture checklist

- [ ] I understand why OOP helps organize code.
- [ ] I know the difference between a class and an object.
- [ ] I can define a class and create multiple objects.
- [ ] I know when __init__() executes.
- [ ] I understand the self parameter.
- [ ] I can initialize individual attributes.
- [ ] I understand the difference between no-argument and parameterized initializers.
- [ ] I know Python does not overload multiple __init__ definitions by signature.
- [ ] I can distinguish class and instance attributes.
- [ ] I understand ordinary attribute lookup and shadowing.
- [ ] I know the danger of shared mutable class attributes.
- [ ] I can define and invoke instance methods.
- [ ] I can implement a student average marks method.
- [ ] I understand static methods and @staticmethod.
- [ ] I can explain abstraction and encapsulation.
- [ ] I can implement debit, credit and balance retrieval in the Account exercise.
- [ ] I know that inheritance and polymorphism are the next major topics.

---

**Next lecture:** Lecture 9 — Object-Oriented Programming, Part 2 (private attributes and methods, inheritance and polymorphism).

