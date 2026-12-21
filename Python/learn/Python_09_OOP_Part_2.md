# Python — Lecture 09: Object-Oriented Programming (OOP), Part 2

**Course:** Python Full Course — Shradha Khapra (Apna College)  
**Video:** [Lecture 9 — OOP Part 2](https://www.youtube.com/watch?v=bAwmZVJeO5s&list=PLGjplNEQ1it8-0CmoljS5yeV-GlKSUEt0&index=9)  
**Duration:** Approximately 1 hour 9 minutes 2 seconds  
**Prerequisites:** Lecture 8 — classes, objects, self, __init__, class/instance attributes, static methods, abstraction and encapsulation.

These notes follow the supplied transcript in lecture order. Demonstrated algorithms, examples, practice questions and identifiable values are preserved. Some exact code spelling, messages and input literals are reconstructed from spoken captions and marked where uncertain. Additional explanations, homework solutions, technical corrections and JavaScript comparisons are labeled.

## Contents

| Time | Topic |
|---|---|
| 00:00 | Introduction |
| 00:56 | del keyword |
| 02:35 | Public and private attributes |
| 03:56 | Account example — private password |
| 08:06 | Private attributes and methods |
| 09:26 | Calling private methods internally |
| 11:00 | Inheritance |
| 14:22 | Car and ToyotaCar |
| 16:23 | Types of inheritance |
| 17:34 | Multilevel inheritance |
| 20:28 | Multiple inheritance |
| 22:29 | super() method |
| 26:13 | Class methods |
| 27:33 | Instance assignment vs class attribute |
| 29:38 | Updating class attributes |
| 31:04 | @classmethod |
| 33:07 | Three types of methods |
| 34:10 | Student percentage example |
| 36:54 | Recalculating derived attributes |
| 37:25 | @property decorator |
| 39:43 | Polymorphism |
| 40:32 | Getter and setter homework |
| 41:19 | Operator overloading |
| 45:50 | Complex numbers |
| 49:12 | Complex class |
| 51:33 | Dunder methods |
| 52:30 | Adding complex numbers |
| 55:11 | __add__() |
| 55:50 | __sub__() |
| 57:17 | Other special methods |
| 58:53 | Practice 1 — Circle |
| 1:01:27 | Practice 2 — Employee and Engineer |
| 1:05:20 | Practice 3 — Order comparison |
| 1:08:17 | Revision and next lecture |

---

# Part A — Deletion and Access Conventions

## 1. The del keyword (00:56)

Python's del statement removes names, attributes or items from containers.

In OOP, it can remove an instance attribute or unbind a variable that refers to an object.

### Lecture example — create a student

```python
class Student:
    def __init__(self, name):
        self.name = name


s1 = Student("Shradha")
print(s1.name)
```

**Output:**

```text
Shradha
```

### 1.1 Delete the object reference

```python
# Intentional runtime error
class Student:
    def __init__(self, name):
        self.name = name


s1 = Student("Shradha")
del s1
print(s1)
```

**Error:**

```text
NameError: name 's1' is not defined
```

del s1 removes the binding of the name s1. Attempting to access it afterwards causes NameError.

### 1.2 Delete a specific attribute

```python
# Intentional runtime error
class Student:
    def __init__(self, name):
        self.name = name


s1 = Student("Shradha")
print(s1.name)

del s1.name
print(s1.name)
```

**Output before the error:**

```text
Shradha
```

**Error:**

```text
AttributeError: 'Student' object has no attribute 'name'
```

The instance still exists, but its name attribute has been removed.

### Difference

| Statement | Effect |
|---|---|
| del s1 | Removes the variable binding |
| del s1.name | Deletes the instance's name attribute |
| del items[0] | Removes an item from a list |

**Technical clarification:** del does not necessarily destroy an object immediately. Python objects can have several references. An object is generally eligible for reclamation once it is no longer reachable.

Additional example:

```python
class Student:
    def __init__(self, name):
        self.name = name


s1 = Student("Shradha")
s2 = s1
del s1
print(s2.name)
```

**Output:**

```text
Shradha
```

s2 still refers to the object, so removing s1 does not make the object inaccessible.

---

## 2. Public and private attributes (02:35)

Public attributes and methods can ordinarily be accessed outside their class.

Python also has naming conventions that indicate implementation details should not be accessed directly.

### Lecture example — Public account attributes

```python
class Account:
    def __init__(self, acc_no, acc_pass):
        self.acc_no = acc_no
        self.acc_pass = acc_pass


acc1 = Account("12345", "abcde")
print(acc1.acc_no)
print(acc1.acc_pass)
```

**Output:**

```text
12345
abcde
```

Both attributes are publicly accessible. This illustrates why internal information often should not be exposed through public interfaces.

**Security clarification:** This is a toy example with a fake password. A real application must not store or display plaintext passwords. Python attribute naming does not provide a security boundary.

### 2.1 Double underscore — name mangling

The lecture makes the password attribute private by giving its name a leading double underscore.

```python
# Intentional runtime error
class Account:
    def __init__(self, acc_no, acc_pass):
        self.acc_no = acc_no
        self.__acc_pass = acc_pass


acc1 = Account("12345", "abcde")
print(acc1.acc_no)
print(acc1.__acc_pass)
```

**Output before the error:**

```text
12345
```

**Error:**

```text
AttributeError: 'Account' object has no attribute '__acc_pass'
```

Python transforms names such as __acc_pass inside the Account class to a name that includes the class name. This mechanism is called **name mangling**.

### 2.2 Access private attributes inside the class (06:27)

The instructor demonstrates an internal method called reset_pass() that accesses the private password.

```python
class Account:
    def __init__(self, acc_no, acc_pass):
        self.acc_no = acc_no
        self.__acc_pass = acc_pass

    def reset_pass(self):
        print(self.__acc_pass)


acc1 = Account("12345", "abcde")
acc1.reset_pass()
```

**Output (fake tutorial value):**

```text
abcde
```

The method belongs to the class, so the mangled attribute can be resolved through self.__acc_pass there.

Despite its name, this lecture method only prints the fake value, rather than resetting it. Never print actual passwords or expose them through getter methods.

### 2.3 Python's access naming conventions

| Name style | Meaning |
|---|---|
| name | Public attribute |
| _name | Conventionally internal / non-public; still directly accessible |
| __name | Class-name mangling; reduces accidental clashes and direct access |
| __name__ | Special Python protocol name (dunder), not private-name mangling |

**Important:** Python does not enforce private access in the same way as Java's private keyword or JavaScript's #private fields. Name mangling is primarily intended to reduce accidental name collisions, especially across subclasses. It is not a mechanism to secure sensitive data.

## 3. Private methods (08:06)

The same double-underscore naming mechanism applies to method names.

### Lecture example — private class attribute

```python
# Intentional runtime error
class Person:
    __name = "Anonymous"


p1 = Person()
print(p1.__name)
```

**Error:**

```text
AttributeError: 'Person' object has no attribute '__name'
```

### Lecture example — private method

```python
# Intentional runtime error
class Person:
    __name = "Anonymous"

    def __hello(self):
        print("hello person!")


p1 = Person()
p1.__hello()
```

**Error:**

```text
AttributeError: 'Person' object has no attribute '__hello'
```

### Lecture solution — public method calling private method (09:26)

```python
class Person:
    __name = "Anonymous"

    def __hello(self):
        print("hello person!")

    def welcome(self):
        self.__hello()


p1 = Person()
p1.welcome()
```

**Output:**

```text
hello person!
```

### Execution flow

```text
Outside the class
   p1.welcome()
        |
        v
Public welcome()
        |
        v
Internal __hello()
        |
        v
Print message
```

This allows a caller to use a public operation without depending on internal implementation methods.

---

# Part B — Inheritance

## 4. What is inheritance? (11:00)

Inheritance allows a child class to reuse attributes and methods from a parent class.

For example, different brands of cars may all support common behavior such as starting and stopping. Instead of rewriting that behavior for every brand, we can define it in a base Car class.

| Term | Alternative names |
|---|---|
| Parent class | Base class, superclass |
| Child class | Derived class, subclass |

### General syntax

```text
class Parent:
    # shared attributes and methods

class Child(Parent):
    # child-specific attributes and methods
```

The class in parentheses is the base class from which behavior is inherited.

### Benefits

- Reuse common logic.
- Avoid redundant implementations.
- Extend or specialize behavior in child classes.
- Organize related types into a hierarchy.

## 5. Single inheritance — Car and ToyotaCar (14:22)

The lecture defines a common Car class with start() and stop() methods. Both are static methods because they only print messages and do not use instance state.

### Lecture example

```python
class Car:
    @staticmethod
    def start():
        print("car started..")

    @staticmethod
    def stop():
        print("car stopped.")


class ToyotaCar(Car):
    def __init__(self, name):
        self.name = name


car1 = ToyotaCar("fortuner")
car2 = ToyotaCar("prius")

print(car1.name)
car1.start()
car2.stop()
```

**Output:**

```text
fortuner
car started..
car stopped.
```

The model names are reconstructed from the lecture's Toyota/Fortuner/Prius examples, as the caption has missing segments around the first object creation.

### Why does start() work?

ToyotaCar does not define its own start() method. Python searches its base class Car and finds the inherited implementation.

```text
               Car
         start(), stop()
                |
                v
            ToyotaCar
              name
                |
                v
         car1 = ToyotaCar(...)
```

### Lecture variation — inherit a class attribute (16:07)

```python
class Car:
    color = "black"

    @staticmethod
    def start():
        print("car started..")

    @staticmethod
    def stop():
        print("car stopped.")


class ToyotaCar(Car):
    def __init__(self, name):
        self.name = name


car1 = ToyotaCar("fortuner")
print(car1.color)
car1.start()
```

**Output:**

```text
black
car started..
```

Inheritance works for both methods and attributes accessible through class lookup.

## 6. Types of inheritance (16:23)

The instructor covers three forms.

| Type | Structure |
|---|---|
| Single inheritance | One child derives from one parent |
| Multilevel inheritance | A class derives from another derived class |
| Multiple inheritance | A child derives from more than one parent |

### 6.1 Single inheritance

```text
Parent A
   |
   v
Child B
```

One base class and one derived class, as in the Car and ToyotaCar example.

### 6.2 Multilevel inheritance (17:34)

A child inherits from a parent, and another child inherits from that first child.

```text
        Car
         |
         v
     ToyotaCar
         |
         v
      Fortuner
```

### Lecture example

```python
class Car:
    @staticmethod
    def start():
        print("car started..")

    @staticmethod
    def stop():
        print("car stopped.")


class ToyotaCar(Car):
    def __init__(self, brand):
        self.brand = brand


class Fortuner(ToyotaCar):
    def __init__(self, type):
        self.type = type


car1 = Fortuner("diesel")
car1.start()
```

**Output:**

```text
car started..
```

The Fortuner class can access the start() behavior defined in Car through its inheritance chain.

### Important technical correction — initializer chaining

The original simplified Fortuner example defines its own __init__, without invoking ToyotaCar.__init__. Consequently it does not automatically have the instance attribute brand.

```python
# Intentional runtime error
class Car:
    pass


class ToyotaCar(Car):
    def __init__(self, brand):
        self.brand = brand


class Fortuner(ToyotaCar):
    def __init__(self, type):
        self.type = type


car1 = Fortuner("diesel")
print(car1.brand)
```

**Error:**

```text
AttributeError: 'Fortuner' object has no attribute 'brand'
```

Inherited methods are available, but instance attributes only exist if they have been initialized. Later in this lecture we use super() to solve that.

### 6.3 Multiple inheritance (20:28)

A child class can inherit from more than one base class.

```text
       A             B
        \           /
         \         /
          v       v
              C
```

### Lecture example

```python
class A:
    varA = "welcome to class A"


class B:
    varB = "welcome to class B"


class C(A, B):
    varC = "welcome to class C"


c1 = C()

print(c1.varC)
print(c1.varB)
print(c1.varA)
```

**Output:**

```text
welcome to class C
welcome to class B
welcome to class A
```

C can access the attributes from A and B, as well as its own attribute.

### Additional clarification — Method Resolution Order (MRO)

What happens if both parents contain a method with the same name?

```python
class A:
    def hello(self):
        print("A")


class B:
    def hello(self):
        print("B")


class C(A, B):
    pass


c1 = C()
c1.hello()
print([cls.__name__ for cls in C.mro()])
```

**Output:**

```text
A
['C', 'A', 'B', 'object']
```

Python follows a deterministic method resolution order based on the class hierarchy. Do not assume it always uses the nearest parent in a simple tree; multiple inheritance may involve more complex hierarchies.

---

# Part C — super()

## 7. The super() function (22:29)

super() gives access to behavior in the next class along the method resolution order. In single inheritance, this typically means the immediate parent.

A common use is calling the parent's initializer from a child's initializer.

### Lecture example — Parent Car and child ToyotaCar

```python
class Car:
    def __init__(self, type):
        self.type = type

    @staticmethod
    def start():
        print("car started..")

    @staticmethod
    def stop():
        print("car stopped.")


class ToyotaCar(Car):
    def __init__(self, name, type):
        super().__init__(type)
        self.name = name


car1 = ToyotaCar("prius", "electric")
print(car1.type)
```

**Output:**

```text
electric
```

The type value is part of the lecture's hypothetical car example, not a claim about the specifications of a particular Prius model.

### Dry run

| Step | Action |
|---|---|
| 1 | Instantiate ToyotaCar("prius", "electric") |
| 2 | ToyotaCar.__init__ receives name and type |
| 3 | super().__init__(type) invokes Car.__init__ |
| 4 | Car.__init__ assigns self.type = "electric" |
| 5 | ToyotaCar.__init__ assigns self.name = "prius" |
| 6 | Instance now has name and type |

### Call another inherited method using super() (25:49)

```python
class Car:
    def __init__(self, type):
        self.type = type

    @staticmethod
    def start():
        print("car started..")


class ToyotaCar(Car):
    def __init__(self, name, type):
        super().__init__(type)
        self.name = name
        super().start()


car1 = ToyotaCar("prius", "electric")
print(car1.type)
```

**Output:**

```text
car started..
electric
```

### Additional best practice — fix the Fortuner initializer

```python
class Car:
    @staticmethod
    def start():
        print("car started..")


class ToyotaCar(Car):
    def __init__(self, brand):
        self.brand = brand


class Fortuner(ToyotaCar):
    def __init__(self, type):
        super().__init__("Toyota")
        self.type = type


car1 = Fortuner("diesel")
print(car1.brand)
print(car1.type)
car1.start()
```

**Output:**

```text
Toyota
diesel
car started..
```

### super() vs explicitly naming the base class

```text
super().__init__(value)        # preferred in cooperative inheritance
Parent.__init__(self, value)   # explicitly selects Parent
```

super() is not limited to constructors. It can call other methods, including overridden methods.

---

# Part D — Class Methods

## 8. Understanding class attributes (26:13)

Recall that a class attribute belongs to the class, while an instance attribute belongs to an object.

A normal instance method uses self. Assigning self.name does not directly update the class attribute of the same name.

### Lecture example — Person class (27:33)

```python
class Person:
    name = "anonymous"

    def changeName(self, name):
        self.name = name


p1 = Person()
p1.changeName("Rahul Kumar")

print(p1.name)
print(Person.name)
```

**Output:**

```text
Rahul Kumar
anonymous
```

### Why did Person.name not change?

Before calling changeName():

```text
Person.name = "anonymous"
p1 has no own name attribute
```

After calling changeName():

```text
Person.name = "anonymous"
p1.name     = "Rahul Kumar"
```

The method creates an instance attribute that shadows the class attribute.

## 9. Updating the class attribute (29:38)

The lecture demonstrates several valid approaches.

### 9.1 Explicitly refer to the class

```python
class Person:
    name = "anonymous"

    def changeName(self, name):
        Person.name = name


p1 = Person()
p1.changeName("Rahul Kumar")

print(p1.name)
print(Person.name)
```

**Output:**

```text
Rahul Kumar
Rahul Kumar
```

### 9.2 Use self.__class__ (30:13)

```python
class Person:
    name = "anonymous"

    def changeName(self, name):
        self.__class__.name = name


p1 = Person()
p1.changeName("Rahul Kumar")

print(p1.name)
print(Person.name)
```

**Output:**

```text
Rahul Kumar
Rahul Kumar
```

self.__class__ returns the class of the instance. This may also be written as type(self).

## 10. @classmethod (31:04)

A class method is bound to the class rather than an instance. Python passes the class as the first argument, conventionally named cls.

### Lecture solution

```python
class Person:
    name = "anonymous"

    @classmethod
    def changeName(cls, name):
        cls.name = name


p1 = Person()
p1.changeName("Rahul Kumar")

print(p1.name)
print(Person.name)
```

**Output:**

```text
Rahul Kumar
Rahul Kumar
```

### Why cls?

- self refers to an instance.
- cls refers to the class.
- class is a reserved keyword, so cls is the usual name.
- @classmethod ensures Python binds the class automatically.

### Additional example — call directly through the class

```python
class Person:
    name = "anonymous"

    @classmethod
    def changeName(cls, name):
        cls.name = name


Person.changeName("Rahul Kumar")
p1 = Person()
p2 = Person()

print(p1.name)
print(p2.name)
```

**Output:**

```text
Rahul Kumar
Rahul Kumar
```

All instances that do not override name read the updated class attribute. Existing instance attributes of the same name would still shadow it.

## 11. Three types of methods (33:07)

| Feature | Instance method | Class method | Static method |
|---|---|---|---|
| Decorator | None typically | @classmethod | @staticmethod |
| Implicit first parameter | self | cls | None |
| Main purpose | Operate on instance state | Operate on class state | Utility behavior |
| Common call | obj.method() | Class.method() | Class.method() |
| Example | get_marks() | changeName() | hello() |

### Additional example combining all three

```python
class Student:
    college = "ABC College"

    def __init__(self, name):
        self.name = name

    def show_name(self):
        return self.name

    @classmethod
    def change_college(cls, college):
        cls.college = college

    @staticmethod
    def is_pass(marks):
        return marks >= 35


s1 = Student("Karan")
Student.change_college("XYZ College")

print(s1.show_name())
print(s1.college)
print(Student.is_pass(97))
```

**Output:**

```text
Karan
XYZ College
True
```

**Clarification:** A static method can still access class attributes if it explicitly names the class. It simply does not receive the class or instance automatically.

---

# Part E — Property Decorator

## 12. The problem with stored derived attributes (34:10)

The lecture creates a Student class storing marks for physics, chemistry, and mathematics, plus an additional percentage calculated from those marks.

Assume each subject is out of 100.

The transcript reports approximately 98.7% initially and 94% after revising physics to 86, but the exact initial three scores are not audible in the provided captions. The examples below reconstruct them as 99, 98, 99, consistent with those rounded percentages.

### Lecture approach — calculate percentage inside __init__

```python
class Student:
    def __init__(self, phy, chem, math):
        self.phy = phy
        self.chem = chem
        self.math = math
        self.percentage = str((self.phy + self.chem + self.math) / 3) + "%"


stu1 = Student(99, 98, 99)
print(stu1.percentage)

stu1.phy = 86
print(stu1.phy)
print(stu1.percentage)
```

**Output:**

```text
98.66666666666667%
86
98.66666666666667%
```

### Why is the percentage now wrong?

The percentage attribute was calculated once during initialization. Changing phy modifies the physics score, but does not run the previous calculation again.

| Attribute | Initially | After update |
|---|---:|---:|
| phy | 99 | 86 |
| chem | 98 | 98 |
| math | 99 | 99 |
| Stored percentage | 98.6667% | 98.6667% (stale) |
| Correct percentage | 98.6667% | 94.3333% |

## 13. Lecture solution 1 — explicitly recalculate (36:54)

```python
class Student:
    def __init__(self, phy, chem, math):
        self.phy = phy
        self.chem = chem
        self.math = math
        self.percentage = str((self.phy + self.chem + self.math) / 3) + "%"

    def calcPercentage(self):
        self.percentage = str((self.phy + self.chem + self.math) / 3) + "%"


stu1 = Student(99, 98, 99)
print(stu1.percentage)

stu1.phy = 86
stu1.calcPercentage()
print(stu1.percentage)
```

**Output:**

```text
98.66666666666667%
94.33333333333333%
```

This approach works, but the caller must remember to recalculate after each update.

## 14. Lecture solution 2 — @property (37:25)

A property lets a method be accessed like an attribute.

Instead of permanently storing the percentage, calculate it from the current scores whenever it is requested.

```python
class Student:
    def __init__(self, phy, chem, math):
        self.phy = phy
        self.chem = chem
        self.math = math

    @property
    def percentage(self):
        return str((self.phy + self.chem + self.math) / 3) + "%"


stu1 = Student(99, 98, 99)
print(stu1.percentage)

stu1.phy = 86
print(stu1.percentage)
```

**Output:**

```text
98.66666666666667%
94.33333333333333%
```

### How it works

```text
stu1.percentage
        |
        v
@property invokes the getter
        |
        v
Read current phy, chem and math
        |
        v
Calculate and return latest percentage
```

The getter executes when the property is accessed. It does not run immediately upon every change to the underlying scores, and the result is not automatically cached.

### Stored attribute vs property

| Stored attribute | Computed property |
|---|---|
| Value assigned once unless explicitly updated | Getter runs on access |
| May become stale | Can use the latest state |
| Fast direct lookup | Calculation may have a cost |
| self.percentage = ... | @property def percentage(self): ... |

Call a property without parentheses: stu1.percentage, not stu1.percentage().

### Additional — formatted percentage

```python
class Student:
    def __init__(self, phy, chem, math):
        self.phy = phy
        self.chem = chem
        self.math = math

    @property
    def percentage(self):
        return (self.phy + self.chem + self.math) / 3


stu1 = Student(99, 98, 99)
print(f"{stu1.percentage:.2f}%")

stu1.phy = 86
print(f"{stu1.percentage:.2f}%")
```

**Output:**

```text
98.67%
94.33%
```

Returning a number is useful when the percentage will be used in further calculations. Formatting it as text can be done separately.

---

## 15. Homework — Getters and setters (40:32)

The instructor recommends independently learning getter and setter decorators. This section provides an additional worked solution.

### Getter

The @property decorator creates a getter that exposes a method through attribute-style access.

### Setter

The @attribute.setter decorator defines what happens when an assignment is made to that property.

### Example — validate marks

```python
class Student:
    def __init__(self, marks):
        self.marks = marks

    @property
    def marks(self):
        return self._marks

    @marks.setter
    def marks(self, value):
        if not 0 <= value <= 100:
            raise ValueError("Marks must be between 0 and 100")
        self._marks = value


s1 = Student(97)
print(s1.marks)

s1.marks = 86
print(s1.marks)
```

**Output:**

```text
97
86
```

### Invalid value demonstration

```python
# Intentional runtime error
class Student:
    def __init__(self, marks):
        self.marks = marks

    @property
    def marks(self):
        return self._marks

    @marks.setter
    def marks(self, value):
        if not 0 <= value <= 100:
            raise ValueError("Marks must be between 0 and 100")
        self._marks = value


s1 = Student(97)
s1.marks = 150
```

**Error:**

```text
ValueError: Marks must be between 0 and 100
```

### Why use _marks?

The setter must store the value under a separate internal attribute. Assigning self.marks = value inside the marks setter would invoke itself again recursively.

A property without a setter is normally read-only through that public attribute. This is useful for a derived value such as percentage.

---

# Part F — Polymorphism and Operator Overloading

## 16. The fourth pillar: Polymorphism (39:43)

Polymorphism means many forms. In programming it allows the same interface or operation to behave differently depending on the objects involved.

Recall the four pillars:

| Principle | Meaning |
|---|---|
| Abstraction | Expose essential behavior |
| Encapsulation | Bundle state and behavior and manage access |
| Inheritance | Reuse and extend existing class behavior |
| Polymorphism | Use a common interface with different implementations |

### Operator overloading (41:19)

A good Python example is the plus operator, whose meaning depends on the operand types.

### Lecture examples

```python
print(1 + 2)
print("apna" + "college")
print([1, 2, 3] + [4, 5, 6])
```

**Output:**

```text
3
apnacollege
[1, 2, 3, 4, 5, 6]
```

| Expression | Operand types | Meaning of + |
|---|---|---|
| 1 + 2 | int | Arithmetic addition |
| "apna" + "college" | str | String concatenation |
| [1, 2, 3] + [4, 5, 6] | list | List concatenation |

The same operator has different implementations for different types. List addition does not sum element-by-element.

### Additional — method polymorphism

```python
class Dog:
    def speak(self):
        return "Woof"


class Cat:
    def speak(self):
        return "Meow"


for animal in [Dog(), Cat()]:
    print(animal.speak())
```

**Output:**

```text
Woof
Meow
```

The caller uses the same speak() interface, regardless of the concrete object. Python often uses this style of duck typing without needing a common parent class.

---

## 17. Complex numbers (45:50)

The instructor uses a custom complex number class to demonstrate operator overloading.

A complex number has:

- A real part.
- An imaginary part.

Mathematical notation:

```text
z = a + bi

a = real part
b = imaginary coefficient
i = imaginary unit, where i² = -1
```

### Example

```text
z1 = 1 + 3i
z2 = 4 + 6i
```

For addition, add the real parts and imaginary coefficients separately.

```text
z1 + z2 = (1 + 4) + (3 + 6)i
        = 5 + 9i
```

For subtraction:

```text
z1 - z2 = (1 - 4) + (3 - 6)i
        = -3 - 3i
```

**Clarification:** Python already provides a built-in complex type, using j in numeric literals. This exercise implements a custom class to learn how operators work.

## 18. Create a custom Complex class (49:12)

### Lecture example — constructor and showNumber()

```python
class Complex:
    def __init__(self, real, img):
        self.real = real
        self.img = img

    def showNumber(self):
        print(self.real, "i +", self.img, "j")


num1 = Complex(1, 3)
num1.showNumber()
```

**Output (following the lecture-style display):**

```text
1 i + 3 j
```

**Notation correction:** A conventional complex number should be displayed as 1 + 3i (or 1 + 3j in Python notation), not as 1 i + 3 j. The lecture-style display above is retained for continuity; the arithmetic still uses separate real and imaginary coefficients.

### Create a second complex number

```python
class Complex:
    def __init__(self, real, img):
        self.real = real
        self.img = img

    def showNumber(self):
        print(self.real, "i +", self.img, "j")


num1 = Complex(1, 3)
num2 = Complex(4, 6)

num1.showNumber()
num2.showNumber()
```

**Output:**

```text
1 i + 3 j
4 i + 6 j
```

---

## 19. Add complex numbers with an ordinary method (52:30)

Before overloading the operator, implement an add() method.

### Lecture solution

```python
class Complex:
    def __init__(self, real, img):
        self.real = real
        self.img = img

    def showNumber(self):
        print(self.real, "i +", self.img, "j")

    def add(self, num2):
        newReal = self.real + num2.real
        newImg = self.img + num2.img
        return Complex(newReal, newImg)


num1 = Complex(1, 3)
num2 = Complex(4, 6)

num3 = num1.add(num2)
num3.showNumber()
```

**Output:**

```text
5 i + 9 j
```

### Dry run

| Variable | real | img |
|---|---:|---:|
| num1 | 1 | 3 |
| num2 | 4 | 6 |
| num3 | 5 | 9 |

The add() method returns a new object. It does not modify the original complex numbers.

## 20. Dunder methods (51:33)

Special Python methods use double underscores on both ends of a name. They are commonly called dunder methods (double underscore).

Examples include __init__, __add__, and __sub__.

Python syntax invokes many of these methods behind the scenes.

| Operator / operation | Special method |
|---|---|
| a + b | __add__ |
| a - b | __sub__ |
| a * b | __mul__ |
| a / b | __truediv__ |
| a // b | __floordiv__ |
| a % b | __mod__ |
| a ** b | __pow__ |
| a > b | __gt__ |
| a < b | __lt__ |
| a == b | __eq__ |
| abs(a) | __abs__ |
| len(a) | __len__ |
| str(a) | __str__ |

Python's complete operator dispatch can also involve reflected methods such as __radd__, subtype priority, and NotImplemented. The simple mapping is sufficient for the examples in this lecture.

## 21. Overload + using __add__() (55:11)

Trying to add two custom objects without appropriate operator support causes a TypeError.

```python
# Intentional runtime error
class Complex:
    def __init__(self, real, img):
        self.real = real
        self.img = img


num1 = Complex(1, 3)
num2 = Complex(4, 6)
num3 = num1 + num2
```

**Error:**

```text
TypeError: unsupported operand type(s) for +: 'Complex' and 'Complex'
```

### Lecture solution — rename add() to __add__()

```python
class Complex:
    def __init__(self, real, img):
        self.real = real
        self.img = img

    def showNumber(self):
        print(self.real, "i +", self.img, "j")

    def __add__(self, num2):
        newReal = self.real + num2.real
        newImg = self.img + num2.img
        return Complex(newReal, newImg)


num1 = Complex(1, 3)
num2 = Complex(4, 6)

num3 = num1 + num2
num3.showNumber()
```

**Output:**

```text
5 i + 9 j
```

### Before and after

| Ordinary method | Overloaded operator |
|---|---|
| num1.add(num2) | num1 + num2 |
| Explicit domain-specific operation | Natural arithmetic notation |

For these operands, the + operation invokes the custom __add__ method.

## 22. Overload - using __sub__() (55:50)

### Complete lecture example — addition and subtraction

```python
class Complex:
    def __init__(self, real, img):
        self.real = real
        self.img = img

    def showNumber(self):
        print(self.real, "i +", self.img, "j")

    def __add__(self, num2):
        newReal = self.real + num2.real
        newImg = self.img + num2.img
        return Complex(newReal, newImg)

    def __sub__(self, num2):
        newReal = self.real - num2.real
        newImg = self.img - num2.img
        return Complex(newReal, newImg)


num1 = Complex(1, 3)
num2 = Complex(4, 6)

num3 = num1 + num2
num3.showNumber()

num4 = num1 - num2
num4.showNumber()
```

**Output:**

```text
5 i + 9 j
-3 i + -3 j
```

### Dry run for subtraction

| Calculation | Value |
|---|---:|
| self.real - num2.real | 1 - 4 = -3 |
| self.img - num2.img | 3 - 6 = -3 |
| Returned object | Complex(-3, -3) |

### Additional improved example — conventional formatting

```python
class Complex:
    def __init__(self, real, img):
        self.real = real
        self.img = img

    def __add__(self, other):
        if not isinstance(other, Complex):
            return NotImplemented
        return Complex(self.real + other.real, self.img + other.img)

    def __sub__(self, other):
        if not isinstance(other, Complex):
            return NotImplemented
        return Complex(self.real - other.real, self.img - other.img)

    def __str__(self):
        sign = "+" if self.img >= 0 else "-"
        return f"{self.real} {sign} {abs(self.img)}i"


num1 = Complex(1, 3)
num2 = Complex(4, 6)

print(num1 + num2)
print(num1 - num2)
```

**Output:**

```text
5 + 9i
-3 - 3i
```

The improved class checks the operand type and returns NotImplemented for unsupported operands. __str__ allows print() to show a readable representation without explicitly calling showNumber().

**Additional contrast — Python built-in complex numbers:**

```python
num1 = 1 + 3j
num2 = 4 + 6j

print(num1 + num2)
print(num1 - num2)
```

**Output:**

```text
(5+9j)
(-3-3j)
```

---

# Part G — Let's Practice

## 23. Practice 1 — Circle class (58:53)

Define a Circle class with radius r passed through the constructor. Define Area() and Perimeter() methods that return the area and circumference.

### Formula

```text
Area          = π × r²
Circumference = 2 × π × r
```

The lecture initially considers radius 4, then uses radius 21 for easier arithmetic. It first uses 3.14 and later changes π to 22/7.

### Lecture solution — use 3.14

```python
class Circle:
    def __init__(self, radius):
        self.radius = radius

    def area(self):
        return 3.14 * self.radius ** 2

    def perimeter(self):
        return 2 * 3.14 * self.radius


c1 = Circle(21)
print(c1.area())
print(c1.perimeter())
```

**Output (rounded for readability):**

```text
1384.74
131.88
```

### Lecture solution — use 22/7

```python
class Circle:
    def __init__(self, radius):
        self.radius = radius

    def area(self):
        return (22 / 7) * self.radius ** 2

    def perimeter(self):
        return 2 * (22 / 7) * self.radius


c1 = Circle(21)
print(c1.area())
print(c1.perimeter())
```

**Output:**

```text
1386.0
132.0
```

### Dry run

| Quantity | Calculation | Result |
|---|---|---:|
| Radius | r | 21 |
| Radius squared | 21 × 21 | 441 |
| Area | (22/7) × 441 | 1386 |
| Circumference | 2 × (22/7) × 21 | 132 |

If r is measured in meters, area is measured in square meters and circumference in meters.

### Additional best practice — math.pi

22/7 and 3.14 are approximations of π. For ordinary floating-point computations, Python supplies a more precise value via math.pi.

```python
import math


class Circle:
    def __init__(self, radius):
        self.radius = radius

    def area(self):
        return math.pi * self.radius ** 2

    def perimeter(self):
        return 2 * math.pi * self.radius


c1 = Circle(21)
print(f"{c1.area():.2f}")
print(f"{c1.perimeter():.2f}")
```

**Output:**

```text
1385.44
131.95
```

---

## 24. Practice 2 — Employee and Engineer classes (1:01:27)

Define an Employee class having:

- role
- department
- salary
- showDetails() method

Then create an Engineer class inheriting from Employee, with additional name and age attributes.

### 24.1 Lecture solution — Employee

```python
class Employee:
    def __init__(self, role, dept, salary):
        self.role = role
        self.dept = dept
        self.salary = salary

    def showDetails(self):
        print("role =", self.role)
        print("dept =", self.dept)
        print("salary =", self.salary)


emp1 = Employee("Accountant", "Finance", "60,000")
emp1.showDetails()
```

**Output:**

```text
role = Accountant
dept = Finance
salary = 60,000
```

The lecture uses a salary string in this demonstration. For actual calculations, numeric amounts are generally preferable.

### 24.2 Lecture solution — Engineer inherits from Employee

```python
class Employee:
    def __init__(self, role, dept, salary):
        self.role = role
        self.dept = dept
        self.salary = salary

    def showDetails(self):
        print("role =", self.role)
        print("dept =", self.dept)
        print("salary =", self.salary)


class Engineer(Employee):
    def __init__(self, name, age):
        self.name = name
        self.age = age
        super().__init__("Engineer", "IT", "75,000")


engg1 = Engineer("Elon Musk", 40)
engg1.showDetails()
```

**Output:**

```text
role = Engineer
dept = IT
salary = 75,000
```

The name, age and salary are hypothetical lecture sample values, not statements of real-world age, employment or compensation.

### Class relationship

```text
           Employee
       role, dept, salary
          showDetails()
                |
                v
            Engineer
            name, age
```

### Dry run

| Attribute | Value | Initialized by |
|---|---|---|
| name | Elon Musk | Engineer.__init__ |
| age | 40 | Engineer.__init__ |
| role | Engineer | Employee.__init__ |
| dept | IT | Employee.__init__ |
| salary | 75,000 | Employee.__init__ |

The inherited showDetails() method prints only the fields it was originally designed to print. It does not automatically print the child's additional fields.

### Additional solution — method overriding and super()

```python
class Employee:
    def __init__(self, role, dept, salary):
        self.role = role
        self.dept = dept
        self.salary = salary

    def showDetails(self):
        print("role =", self.role)
        print("dept =", self.dept)
        print("salary =", self.salary)


class Engineer(Employee):
    def __init__(self, name, age):
        super().__init__("Engineer", "IT", 75000)
        self.name = name
        self.age = age

    def showDetails(self):
        super().showDetails()
        print("name =", self.name)
        print("age =", self.age)


engg1 = Engineer("Elon Musk", 40)
engg1.showDetails()
```

**Output:**

```text
role = Engineer
dept = IT
salary = 75000
name = Elon Musk
age = 40
```

Overriding defines a new implementation of an inherited method. super().showDetails() reuses the parent's implementation before printing the extra details.

---

## 25. Practice 3 — Compare order prices (1:05:20)

Create an Order class that stores an item name and its price. Overload the greater-than operator so that:

```text
order1 > order2
```

returns True if order1 has a higher price than order2.

### Lecture sample values

| Order | Item | Price |
|---|---|---:|
| order1 | chips | 20 |
| order2 | tea | 15 |

### Lecture solution

```python
class Order:
    def __init__(self, item, price):
        self.item = item
        self.price = price

    def __gt__(self, order2):
        return self.price > order2.price


order1 = Order("chips", 20)
order2 = Order("tea", 15)

print(order1 > order2)
```

**Output:**

```text
True
```

### Dry run

```text
order1 > order2
       |
       v
order1.__gt__(order2)
       |
       v
20 > 15
       |
       v
True
```

### Additional test cases

```python
class Order:
    def __init__(self, item, price):
        self.item = item
        self.price = price

    def __gt__(self, other):
        if not isinstance(other, Order):
            return NotImplemented
        return self.price > other.price


order1 = Order("chips", 20)
order2 = Order("tea", 15)
order3 = Order("juice", 20)

print(order1 > order2)
print(order2 > order1)
print(order1 > order3)
```

**Output:**

```text
True
False
False
```

Equal prices do not satisfy the strict greater-than comparison.

### What happens without __gt__?

```python
# Intentional runtime error
class Order:
    def __init__(self, item, price):
        self.item = item
        self.price = price


order1 = Order("chips", 20)
order2 = Order("tea", 15)
print(order1 > order2)
```

**Error:**

```text
TypeError: '>' not supported between instances of 'Order' and 'Order'
```

Python does not automatically know that orders should be compared by price. The class must supply that behavior.

---

# Part H — Revision and Reference

## 26. Inheritance vs operator overloading vs method overriding

| Concept | Purpose | Example |
|---|---|---|
| Inheritance | Reuse behavior from base classes | ToyotaCar(Car) |
| Method overriding | Redefine an inherited method | Engineer.showDetails() |
| Operator overloading | Define an operator's behavior for a type | Complex.__add__() |
| Polymorphism | Common operation across different implementations | + on int, str and list |

## 27. Decorator quick reference

| Decorator | First implicit argument | Result |
|---|---|---|
| @staticmethod | None | Utility method |
| @classmethod | cls | Method bound to class |
| @property | self | Getter accessed as an attribute |
| @name.setter | self | Handles property assignment |

### Additional demonstration

```python
class Product:
    tax_rate = 0.1

    def __init__(self, price):
        self.price = price

    @classmethod
    def change_tax(cls, rate):
        cls.tax_rate = rate

    @property
    def total(self):
        return self.price * (1 + self.tax_rate)

    @staticmethod
    def valid_price(price):
        return price >= 0


p1 = Product(100)
print(f"{p1.total:.2f}")

Product.change_tax(0.2)
print(f"{p1.total:.2f}")
print(Product.valid_price(100))
```

**Output:**

```text
110.00
120.00
True
```

The tax rates here are arbitrary tutorial constants, not real tax rates.

## 28. Common mistakes

| Mistake | Explanation | Fix |
|---|---|---|
| Access after del object reference | Name was unbound | Use another valid reference or create instance |
| Access deleted attribute | Attribute no longer exists | Reinitialize it if needed |
| Expecting del to destroy shared object immediately | Other references may remain | Understand object lifetime |
| Direct access to __private | Name mangling changes lookup | Use intended public behavior |
| Treating __private as secure storage | Not enforced security | Use appropriate security design |
| Forgetting parent initialization | Parent instance attributes are never set | Call super().__init__() |
| Assuming all inheritance follows one parent | Multiple inheritance uses MRO | Understand method resolution order |
| self.name = name to change a class value | Creates instance attribute | Use cls.name in a classmethod |
| Using self in static method without passing it | No implicit instance | Use an instance method instead |
| Using property with parentheses | Getter is accessed as an attribute | Use obj.percentage |
| Assuming property caches its value | Getter normally executes on access | Cache explicitly when appropriate |
| Recursion in setter | Setter assigns to same property | Store into a separate internal field |
| + on unsupported objects | Operator behavior not defined | Implement __add__ |
| > on unsupported objects | Comparison behavior not defined | Implement __gt__ |
| Forgetting return in special methods | Operation returns None unexpectedly | Return appropriate result |
| Returning an unrelated object type | Violates expected operation semantics | Return correct type or NotImplemented |

## 29. Python vs JavaScript (additional)

For a JavaScript developer, inheritance and access patterns are similar at the conceptual level but differ in syntax and runtime behavior.

| Concept | Python | JavaScript |
|---|---|---|
| Inheritance | class Child(Parent): | class Child extends Parent { ... } |
| Parent initializer | super().__init__(...) | super(...) |
| Override method | def method(self): | method() { ... } |
| Private naming | __name (mangling) | #name (language-enforced privacy) |
| Internal naming convention | _name | _name (convention) |
| Class-level method | @classmethod | static method() (this can refer to the class) |
| Static utility method | @staticmethod | static method() |
| Computed property | @property | get property() |
| Property setter | @property_name.setter | set property(value) |
| Custom + or > operator | __add__, __gt__ | No general user-defined operator overloading |
| Multiple class inheritance | Supported | Not directly supported by class extends |

### JavaScript equivalent — property example

```javascript
class Student {
  constructor(phy, chem, math) {
    this.phy = phy;
    this.chem = chem;
    this.math = math;
  }

  get percentage() {
    return (this.phy + this.chem + this.math) / 3;
  }
}

const stu1 = new Student(99, 98, 99);
console.log(stu1.percentage.toFixed(2));

stu1.phy = 86;
console.log(stu1.percentage.toFixed(2));
```

**Output:**

```text
98.67
94.33
```

## 30. Quick revision — core patterns

```text
Delete a binding:              del s1
Internal attribute:            self.__name
Subclass:                      class Child(Parent):
Call parent initializer:       super().__init__(...)
Update class state:            @classmethod / cls.attribute
Computed property:             @property / def percentage(self):
Set a property:                @marks.setter
Customize addition:            def __add__(self, other):
Customize subtraction:         def __sub__(self, other):
Customize greater-than:        def __gt__(self, other):
```

## 31. End-of-lecture checklist

- [ ] I understand del and object references.
- [ ] I can distinguish public naming, internal naming and name mangling.
- [ ] I can call an internal method through a public method.
- [ ] I can implement single inheritance.
- [ ] I can implement multilevel inheritance.
- [ ] I understand multiple inheritance and basic MRO.
- [ ] I know how and when to call super().
- [ ] I understand self vs cls.
- [ ] I can distinguish instance, class and static methods.
- [ ] I can create a computed property.
- [ ] I understand getters and setters.
- [ ] I can explain all four pillars of OOP.
- [ ] I can overload + and - for complex number objects.
- [ ] I can implement the Circle class.
- [ ] I can implement the Employee and Engineer classes.
- [ ] I can overload > to compare two orders.
- [ ] I can distinguish method overriding and operator overloading.

---

**Next lecture:** Lecture 10 — Project-oriented Python implementation (the final project lecture announced at the end of the video).

