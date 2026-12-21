# Python — Lecture 07: File Input/Output

**Course:** Python Full Course — Shradha Khapra (Apna College)  
**Video:** [Lecture 7 — File Input/Output](https://www.youtube.com/watch?v=jU0cndZziO0&list=PLGjplNEQ1it8-0CmoljS5yeV-GlKSUEt0&index=7)  
**Duration:** Approximately 50 minutes 42 seconds  
**Prerequisites:** Variables, strings, conditionals, loops, lists and functions.

These notes follow the supplied transcript in lecture order. The instructor's demonstrated algorithms, file names, practice questions and identifiable input values are retained. Sample text whose exact spelling or content is unclear in the spoken captions is reconstructed and marked. Additional best practices and technical corrections are distinguished from lecture content.

**Before you begin:** Create a separate practice folder. The examples deliberately overwrite and delete files within it. Run the snippets in lecture order, using the sample file contents provided before each demonstration. Do not use a folder containing important files.

## Contents

| Time | Topic |
|---|---|
| 00:43 | Introduction to file I/O |
| 02:08 | RAM and persistent storage |
| 04:13 | Text files and binary files |
| 05:45 | Opening, reading and closing files |
| 07:30 | First demo.txt example |
| 11:11 | File opening modes |
| 13:35 | read() and read(n) |
| 14:17 | readline() |
| 15:31 | File pointer and end of file |
| 17:53 | Writing and overwriting files |
| 19:01 | Appending data |
| 20:04 | Creating files using w and a |
| 21:01 | Combined read/write modes |
| 22:02 | r+ mode |
| 23:47 | w+ mode |
| 24:22 | a+ mode |
| 25:01 | Comparison of modes |
| 26:40 | with syntax |
| 29:42 | Deleting files, modules and imports |
| 32:55 | Practice 1 — Create practice.txt |
| 34:29 | Practice 2 — Replace Java with Python |
| 36:59 | Practice 3 — Search for learning |
| 39:15 | Practice 4 — Find first matching line |
| 44:06 | Practice 5 — Count even numbers |
| 46:39 | Manual string splitting |
| 48:46 | split() and integer conversion |
| 50:27 | Revision |

---

# Part A — File I/O Fundamentals

## 1. Introduction to file I/O (00:43)

**I/O** stands for **Input/Output**. File I/O refers to operations that allow a program to interact with files stored on a computer.

Python can:

- Open existing files.
- Read the contents of a file.
- Write new information.
- Update or overwrite existing contents.
- Append information to the end.
- Create new files.
- Close files after completing operations.
- Delete files.

For example, an application may read a configuration file, write user-generated content to a text file, or append activity information to a log.

## 2. RAM vs persistent storage (02:08)

When a Python program executes, its variables and runtime objects normally exist in memory (RAM).

**RAM** stands for Random Access Memory. It provides relatively fast access to information but is generally volatile, meaning its contents do not persist when power is removed.

Files stored on an SSD, hard drive or other persistent storage normally survive program termination and computer restarts.

| Feature | RAM | Persistent storage |
|---|---|---|
| Main purpose | Working memory for running programs | Retaining files and data |
| Volatility | Generally volatile | Non-volatile |
| Speed | Usually faster | Usually slower |
| Examples | In-memory Python objects | Photos, videos, source code, documents |
| After program exits | Program's temporary objects are no longer available | Saved files remain |

### Data flow

```text
             read()
File on disk -------> Python program / RAM
             <-------
             write()
```

### Why do we need files?

Suppose you write a Python program that keeps track of users. If those users exist only in a list in memory, the data is no longer available after the program exits. Saving them in a file or database allows another execution to retrieve them.

---

## 3. Types of files (04:13)

### 3.1 Text files

Text files contain data represented as characters using a character encoding.

Examples:

- .txt — plain text
- .py — Python source code
- .log — text logs
- .csv — comma-separated values
- .json — structured text data

Python normally opens text files in text mode and produces strings when reading them.

### 3.2 Binary files

Binary files contain bytes organized according to a particular file format. They may require special software or a library to interpret them.

Examples:

- .png, .jpg — images
- .mp4 — video
- .mp3 — audio
- .zip — compressed archives

**Technical correction:** The lecture mentions .docx alongside text-oriented documents. A modern .docx file is actually a ZIP-based binary container containing XML and other resources; it should not be read as ordinary plain text.

| Feature | Text file | Binary file |
|---|---|---|
| Common contents | Characters, source code, logs | Images, audio, compressed data |
| Python read result | str | bytes |
| Mode | r, w, a (text by default) | rb, wb, ab |
| Encoding | Decoded/encoded through character encoding | Raw bytes |
| Example | demo.txt | image.png |

Ultimately, both types are stored as bits. The difference is how the bytes are interpreted and processed.

---

## 4. Opening and closing files (05:45)

Python provides the built-in open() function.

### General syntax

```text
file_object = open("file_name", "mode")
# Perform operations
file_object.close()
```

| Component | Meaning |
|---|---|
| open() | Opens a file and returns a file object |
| file_name | File name or path |
| mode | Operation permitted on the file |
| file_object | Object used to access the open file |
| close() | Releases the open file and flushes buffered writes |

The default mode is r (read-only text mode).

### First lecture demonstration (07:30)

The instructor creates a Python file and a text file named demo.txt in the same folder.

```text
chapter7/
    python.py
    demo.txt
```

Create demo.txt with the following two lines.

```text
I am learning Python.
I am learning File I/O.
```

*Reconstructed sample text:* the transcript confirms the opening "I am learning" and a two-line demonstration, but not the full exact text of both lines.

Run the following code from the practice folder.

```python
f = open("demo.txt", "r")
data = f.read()
print(data)
f.close()
```

**Output:**

```text
I am learning Python.
I am learning File I/O.
```

### Step-by-step execution

1. open("demo.txt", "r") opens the existing file for reading.
2. f references the file object.
3. f.read() retrieves all remaining characters as a string.
4. print(data) displays the string.
5. f.close() closes the file.

### Relative vs absolute paths (additional clarification)

A relative path is resolved against the process's current working directory, not necessarily the directory containing the Python script.

```text
demo.txt                 Relative path
./demo.txt               Relative path
data/demo.txt            Relative path in a subfolder
/Users/mangesh/demo.txt  Example absolute path on macOS
```

Open the terminal in the correct practice folder before running your examples. A missing or incorrect path in read mode causes FileNotFoundError.

### Why close files?

- Release operating system resources.
- Flush buffered write operations.
- Avoid accumulating unused open file handles.

Closing a file does not delete it. It remains stored on disk. Later in the lecture we learn the safer with statement, which closes files automatically.

---

## 5. File opening modes (11:11)

Modes determine whether the file may be read or written, whether existing data is erased, and whether a missing file may be created.

| Mode | Operation |
|---|---|
| r | Read an existing file (default) |
| w | Write; erase existing contents or create a new file |
| x | Exclusive creation; fail if the file already exists |
| a | Append; add at the end, creating the file if missing |
| t | Text mode (default) |
| b | Binary mode |
| + | Allow reading and writing (combine with r, w, a or x) |

Examples of combinations:

| Combined mode | Meaning |
|---|---|
| rt | Read text |
| rb | Read bytes |
| wt | Write text |
| wb | Write bytes |
| r+ | Read and write an existing file without truncating it |
| w+ | Read and write; truncate existing file first |
| a+ | Read and append; retain existing file contents |
| x+ | Exclusively create and open for reading and writing |

The letters t and b modify the primary opening mode. The plus sign adds read/write capability. Do not combine incompatible primary modes such as rw.

**Warning:** Opening in w or w+ erases existing contents immediately, even if no write() call follows.

---

# Part B — Reading Files

## 6. read() — Read the remaining data (13:35)

Use read() without an argument to read from the current position to the end of the file.

```python
f = open("demo.txt", "r")
data = f.read()
print(data)
print(type(data))
f.close()
```

**Output (blank line may appear if the file ends with a newline):**

```text
I am learning Python.
I am learning File I/O.
<class 'str'>
```

The result is a string, so we can apply previously learned string operations such as find(), replace(), split() and len().

## 7. read(n) — Read a specified number of characters (13:43)

The optional size argument controls how much data is read.

### Lecture example — read five characters

```python
f = open("demo.txt", "r")
data = f.read(5)
print(data)
f.close()
```

**Output (includes a trailing space):**

```text
I am 
```

### Character positions

| Index | Character |
|---:|---|
| 0 | I |
| 1 | space |
| 2 | a |
| 3 | m |
| 4 | space |

Spaces and newline characters count as characters in text mode.

**Additional example — successive reads**

```python
f = open("demo.txt", "r")
print(repr(f.read(5)))
print(repr(f.read(8)))
f.close()
```

**Output:**

```text
'I am '
'learning'
```

The second read begins at the position where the first read finished. repr() is used here to make spaces visible.

**Clarification:** In binary mode, read(n) reads up to n bytes rather than n text characters.

## 8. readline() — Read one line at a time (14:17)

readline() reads from the current position up to and including the next newline, or to the end of the file.

### Lecture example

```python
f = open("demo.txt", "r")
line1 = f.readline()
print(line1)

line2 = f.readline()
print(line2)
f.close()
```

**Typical output:**

```text
I am learning Python.

I am learning File I/O.
```

### Why does an extra blank line appear?

The string returned by readline() includes the newline character if one is present. print() then appends its own newline.

```text
Line in file:       I am learning Python.\n
print's ending:     \n
Combined:           I am learning Python.\n\n
```

**Additional solution — suppress the extra newline**

```python
f = open("demo.txt", "r")
line1 = f.readline()
print(line1, end="")
line2 = f.readline()
print(line2, end="")
f.close()
```

**Output:**

```text
I am learning Python.
I am learning File I/O.
```

## 9. File pointer / stream position (15:31)

An open file object maintains a current position. The lecture describes this as a cursor moving through the file.

### Conceptual illustration

```text
Initial position:
| A B C X Y Z

After reading ABC:
A B C | X Y Z

After reading XYZ:
A B C X Y Z |
```

Reading or writing advances the position. The next operation normally starts from the current position, not automatically from the beginning.

### Lecture example — read() followed by readline()

```python
f = open("demo.txt", "r")
data = f.read()
print(data)

line1 = f.readline()
print(repr(line1))
f.close()
```

**Output:**

```text
I am learning Python.
I am learning File I/O.
''
```

After read() consumes the remaining file contents, the stream reaches EOF (end of file). The next readline() returns an empty string.

### Lecture example — read beyond the last line

```python
f = open("demo.txt", "r")
print(f.readline(), end="")
print(f.readline(), end="")
print()
print(repr(f.readline()))
f.close()
```

**Output:**

```text
I am learning Python.
I am learning File I/O.
''
```

Depending on the sample file's final newline, a blank line can also appear before the empty-string representation.

### Empty line vs end of file

| Return value | Meaning |
|---|---|
| "hello\n" | A line containing hello followed by newline |
| "\n" | A blank line in the file |
| "" | No more data (end of file) |

An empty line is not the same as EOF. A blank line still contains a newline character.

### Additional — reset the pointer using seek()

The lecture suggests closing and reopening the file to start again. Python also provides seek(0), which moves the stream back to the beginning.

```python
f = open("demo.txt", "r")
print(repr(f.read(5)))
f.seek(0)
print(repr(f.read(5)))
f.close()
```

**Output:**

```text
'I am '
'I am '
```

tell() reports the current stream position. In text mode this can be an opaque position value rather than a simple character index; use seek(0) to safely return to the beginning.

### Reading methods comparison

| Method | Returns |
|---|---|
| read() | Entire remaining file as a string |
| read(n) | Up to n characters |
| readline() | The next line, including its newline if present |
| readlines() | A list of remaining lines (additional method) |
| for line in f | Iterates over remaining lines |

For very large text files, line-by-line iteration is often preferable to reading everything into memory at once.

---

# Part C — Writing and Appending

## 10. Writing files — w mode (17:53)

Opening a file in w mode truncates (empties) its existing contents before writing. If the file is missing, Python creates it, assuming its parent directory exists and the process has permission.

### Lecture example

```python
f = open("demo.txt", "w")
f.write("I want to learn JavaScript tomorrow.123")
f.close()
```

**Content of demo.txt after execution:**

```text
I want to learn JavaScript tomorrow.123
```

The original Python learning text is erased. The new text replaces it. The punctuation and spacing in the lecture's JavaScript sentence are reconstructed from the captions.

### Important properties

- write() does not automatically add a newline.
- A text file's write() method accepts a string.
- write() returns the number of characters written in text mode.
- close() or a with block ensures buffered output is flushed.

**Additional example — write numbers**

```python
f = open("number.txt", "w")
f.write(str(123))
f.close()
```

**File content:**

```text
123
```

Writing the integer directly instead of converting it to a string would raise TypeError.

## 11. Appending files — a mode (19:01)

Append means add new information at the end without deleting existing contents.

### Lecture example — add React JS

Continue from the demo.txt created in section 10.

```python
f = open("demo.txt", "a")
f.write("Then I'll move to ReactJS")
f.close()
```

**Content of demo.txt:**

```text
I want to learn JavaScript tomorrow.123Then I'll move to ReactJS
```

The text appears on the same line because no newline was added.

### Lecture example — add Node JS on the next line

```python
f = open("demo.txt", "a")
f.write("\nAfter that NodeJS")
f.close()
```

**Content of demo.txt:**

```text
I want to learn JavaScript tomorrow.123Then I'll move to ReactJS
After that NodeJS
```

### w vs a

| Behavior | w | a |
|---|---|---|
| Existing file | Clear contents | Preserve contents |
| Missing file | Create | Create |
| Writing location | Beginning of newly empty file | End |
| Reading allowed | No | No |
| Typical use | Replace a report | Add activity to logs |

## 12. Creating files (20:04)

If a file does not exist, both w and a modes can create it.

### Lecture example — sample.txt

```python
f = open("sample.txt", "w")
f.close()
```

An empty file named sample.txt is created if missing.

```python
f = open("sample.txt", "a")
f.close()
```

This also creates the file if it does not exist and preserves it if it already exists.

**Additional — exclusive creation**

```python
f = open("exclusive.txt", "x")
f.write("New file")
f.close()
```

The first execution succeeds; running this again raises FileExistsError. Use x when you must prevent accidental overwriting.

---

# Part D — Reading and Writing Together

## 13. r+ mode (22:02)

r+ opens an existing file for both reading and writing.

- The file must already exist.
- Existing contents are not cleared.
- The initial stream position is the beginning.
- Writing overwrites data at the current position, rather than inserting it.

### Lecture example — overwrite the first three characters

Before running the example, replace demo.txt with the following content:

```text
This is a sample file
```

Run:

```python
f = open("demo.txt", "r+")
f.write("abc")
f.close()
```

**Content of demo.txt:**

```text
abcs is a sample file
```

### Why does s remain?

```text
Original:    T h i s   i s   a   s a m p l e   f i l e
Replacement: a b c
Result:      a b c s   i s   a   s a m p l e   f i l e
                   ^
              new position
```

Only the first three ASCII characters were replaced. The remaining characters were retained.

### Lecture example — write, then read

Run this on the same demo.txt:

```python
f = open("demo.txt", "r+")
f.write("abc")
print(f.read())
f.close()
```

**Output:**

```text
s is a sample file
```

The first three characters are not printed because the stream position has advanced beyond them.

### Additional — read from the beginning after writing

```python
f = open("demo.txt", "r+")
f.write("abc")
f.seek(0)
print(f.read())
f.close()
```

**Output:**

```text
abcs is a sample file
```

**Technical clarification:** The ASCII demonstration is straightforward; overwriting arbitrary Unicode text using r+ is not the same as replacing character positions in a string. For ordinary text replacement, read the string, replace the text in memory, and rewrite it, as shown in the practice section.

## 14. w+ mode (23:47)

w+ opens a file for reading and writing, but truncates its existing contents immediately.

### Lecture example

```python
f = open("demo.txt", "w+")
print(repr(f.read()))
f.write("abc")
f.close()
```

**Console output:**

```text
''
```

**File content:**

```text
abc
```

The initial read returns an empty string because the file has already been emptied when it was opened.

**Additional demonstration — read back written data:**

```python
f = open("demo.txt", "w+")
f.write("abc")
f.seek(0)
print(f.read())
f.close()
```

**Output:**

```text
abc
```

## 15. a+ mode (24:22)

a+ allows reading and appending in the same open file.

- Preserves existing contents.
- Creates the file if missing.
- The stream initially points to the end.
- Writes append at the end.

### Lecture example

Continue with demo.txt containing abc.

```python
f = open("demo.txt", "a+")
print(repr(f.read()))
f.write("abc")
f.close()
```

**Console output:**

```text
''
```

**File content:**

```text
abcabc
```

The initial read returns an empty string even though the file was not empty. The position is already at the end.

**Additional demonstration — read existing content:**

```python
f = open("demo.txt", "a+")
f.seek(0)
print(f.read())
f.close()
```

**Output:**

```text
abcabc
```

Moving to the start enables reading. In append mode, writes still append at the end rather than overwriting the start.

## 16. Complete comparison of opening modes (25:01)

| Mode | Read | Write | Create if absent | Truncate existing | Initial position |
|---|---|---|---|---|---|
| r | Yes | No | No | No | Beginning |
| w | No | Yes | Yes | Yes | Beginning |
| a | No | Yes (append) | Yes | No | End |
| x | No | Yes | Yes (only new) | Never | Beginning |
| r+ | Yes | Yes | No | No | Beginning |
| w+ | Yes | Yes | Yes | Yes | Beginning |
| a+ | Yes | Yes (append) | Yes | No | End |
| x+ | Yes | Yes | Yes (only new) | Never | Beginning |

### Visual summary

```text
Start with file: HELLO

r       : HELLO        -> can read, cannot write
w       : (empty)      -> write ABC -> ABC
a       : HELLO        -> write ABC -> HELLOABC

r+      : HELLO        -> write ABC -> ABCLO
w+      : (empty)      -> write ABC -> ABC
a+      : HELLO        -> write ABC -> HELLOABC
```

Mnemonic:

- r — Read.
- w — Wipe existing content, then Write.
- a — Add at the end.
- x — Exclusive creation.
- + — Both reading and writing.

---

# Part E — with Syntax and File Deletion

## 17. The with statement (26:40)

Python provides a cleaner, safer syntax for working with files: the with statement, which uses a context manager.

### General syntax

```text
with open("file_name", "mode") as f:
    # Read or write using f
```

- with starts a managed context.
- open() opens the file.
- as f binds the file object to the name f.
- The indented body contains operations on the open file.
- The file closes automatically when execution leaves the block, including when an exception occurs in it.

### Lecture example — reading using with

```python
with open("demo.txt", "r") as f:
    data = f.read()
    print(data)
```

**Output:**

```text
abcabc
```

### Lecture example — writing using with

```python
with open("demo.txt", "w") as f:
    f.write("new data")
```

**Content of demo.txt:**

```text
new data
```

### Traditional syntax vs with

| Traditional | with statement |
|---|---|
| Explicit open() and close() | Automatic close |
| Must ensure closing even on errors | Context manager handles cleanup |
| More boilerplate | Shorter and clearer |
| Easy to forget close() | Recommended for ordinary file handling |

**Additional example — confirm automatic close:**

```python
with open("demo.txt", "r") as f:
    print(f.closed)

print(f.closed)
```

**Output:**

```text
False
True
```

The name f remains accessible after the block in Python, but it refers to a closed file object. Reading or writing it then raises ValueError.

### Encoding (additional best practice)

Specify UTF-8 when reading or writing UTF-8 text to avoid platform-dependent defaults.

```python
with open("unicode.txt", "w", encoding="utf-8") as f:
    f.write("Hello — नमस्ते")

with open("unicode.txt", "r", encoding="utf-8") as f:
    print(f.read())
```

---

## 18. Modules and imports (29:42)

A module supplies reusable Python definitions and functionality. To use a module's functions, first import it.

### Built-in standard library example

```python
import os

print(os.path.exists("demo.txt"))
```

**Output:**

```text
True
```

Python's standard library includes os, which provides operating system and filesystem operations.

### Third-party modules

The lecture uses TensorFlow as an example of an external package that may not already be installed. Importing an unavailable package causes ModuleNotFoundError.

The usual shell command to install a package is:

```bash
python -m pip install tensorflow
```

On systems using python3:

```bash
python3 -m pip install tensorflow
```

**Clarification:** These commands run in the terminal, not inside a Python file. TensorFlow is only an example from the lecture; it is not required for file I/O or these exercises. Compatibility depends on the Python version and system.

## 19. Deleting a file using os.remove() (32:06)

The os module provides a remove() function to delete a file.

### Lecture example — delete sample.txt

```python
import os

os.remove("sample.txt")
```

After the command finishes, sample.txt no longer exists.

### Additional safer variation

```python
import os

filename = "sample.txt"

if os.path.exists(filename):
    os.remove(filename)
    print("File deleted")
else:
    print("File does not exist")
```

**Output if run immediately after the previous example:**

```text
File does not exist
```

For deleting only regular files, os.path.isfile() is more specific. A direct remove() call on a missing file raises FileNotFoundError. Removing a file usually does not send it to the normal desktop recycle bin/trash, so use only disposable practice files.

---

# Part F — Let's Practice

## 20. Practice 1 — Create a new file with specific text (32:55)

Create a new file named practice.txt using Python and add the following text.

```text
Hi everyone
we are learning File I/O
using Java.
I like programming in Java.
```

### Lecture solution

```python
with open("practice.txt", "w") as f:
    f.write("Hi everyone\nwe are learning File I/O\n")
    f.write("using Java.\nI like programming in Java.")
```

### Expected file content

```text
Hi everyone
we are learning File I/O
using Java.
I like programming in Java.
```

The four lines and learning/Java/programming examples are retained from the transcript. Capitalization and punctuation are reconstructed.

### Explanation

- w creates practice.txt or clears its previous contents.
- Each \n starts a new line.
- Multiple write() calls add their strings at the current position.
- with automatically closes the file.

---

## 21. Practice 2 — Replace all occurrences of Java with Python (34:29)

Write a function that replaces every occurrence of Java in practice.txt with Python.

### Lecture's approach

1. Open the file in read mode.
2. Read all contents into a string.
3. Replace Java with Python using replace().
4. Open the file in write mode.
5. Write the updated contents.

```python
with open("practice.txt", "r") as f:
    data = f.read()

new_data = data.replace("Java", "Python")
print(new_data)

with open("practice.txt", "w") as f:
    f.write(new_data)
```

**Output and updated file content:**

```text
Hi everyone
we are learning File I/O
using Python.
I like programming in Python.
```

### Function version — completes the question's requirement

```python
def replace_java():
    with open("practice.txt", "r") as f:
        data = f.read()

    new_data = data.replace("Java", "Python")

    with open("practice.txt", "w") as f:
        f.write(new_data)


replace_java()
```

The function is safe to call again on this sample: because the original occurrences are gone, there is no further change.

### Dry run

| Step | Value / result |
|---|---|
| Read | Original four lines containing Java |
| replace() | New string containing Python |
| Original data variable | Still contains original Java text |
| Open w | Old file contents erased |
| write(new_data) | Updated string stored in the file |

Strings are immutable. replace() returns a new string; it does not modify the original string or file by itself.

**Important:** Do not open the file in w before reading its original contents; they would be erased first.

---

## 22. Practice 3 — Check if a word exists in a file (36:59)

Search for the word "learning" in practice.txt.

### Lecture solution — find()

```python
def check_for_word():
    word = "learning"

    with open("practice.txt", "r") as f:
        data = f.read()
        if data.find(word) != -1:
            print("Found")
        else:
            print("Not Found")


check_for_word()
```

**Output:**

```text
Found
```

find() returns the lowest matching character index, or -1 if the substring is absent.

### Lecture variation — use in

```python
def check_for_word():
    word = "learning"

    with open("practice.txt", "r") as f:
        data = f.read()
        if word in data:
            print("Found")
        else:
            print("Not Found")


check_for_word()
```

**Output:**

```text
Found
```

### Example of a missing word (additional test)

```python
with open("practice.txt", "r") as f:
    data = f.read()

print("xlearning" in data)
```

**Output:**

```text
False
```

### find() vs in

| Method | Result | Appropriate use |
|---|---|---|
| data.find(word) | Integer index or -1 | Need the first match position |
| word in data | True or False | Only need to know whether it exists |

Both are case-sensitive substring searches, not whole-word linguistic matching. "learn" also matches "learning".

---

## 23. Practice 4 — Find the line where a word first occurs (39:15)

Write a function to find the first line containing "learning". Return -1 if the word does not exist.

Current practice.txt:

```text
Hi everyone
we are learning File I/O
using Python.
I like programming in Python.
```

### Lecture solution — while and readline()

```python
def check_for_line():
    word = "learning"
    data = True
    line_no = 1

    with open("practice.txt", "r") as f:
        while data:
            data = f.readline()
            if word in data:
                print(line_no)
                return line_no
            line_no += 1

    return -1


check_for_line()
```

**Output:**

```text
2
```

The lecture prints the line number on a match and returns from the function. Here return carries the matching number as well so that the caller can reuse it.

### Why initialize data to True?

The loop needs to execute at least once before the first readline(). True is an initial truthy value. Every non-empty string is also truthy, while the empty string at EOF is falsy.

### Dry run for learning

| Iteration | line_no | data | Match? |
|---:|---:|---|---|
| Initial | 1 | True | Not checked yet |
| 1 | 1 | Hi everyone | No |
| 2 | 2 | we are learning File I/O | Yes → return 2 |

### Lecture variations

| Search | First matching line |
|---|---:|
| learning | 2 |
| programming | 4 |
| A missing word such as xyz | -1 |

### Additional reusable solution with explicit return values

```python
def check_for_line(word):
    line_no = 1
    with open("practice.txt", "r") as f:
        while True:
            data = f.readline()
            if data == "":
                return -1
            if word in data:
                return line_no
            line_no += 1


print(check_for_line("learning"))
print(check_for_line("programming"))
print(check_for_line("xyz"))
```

**Output:**

```text
2
4
-1
```

### Additional shorter solution — enumerate()

```python
def check_for_line(word):
    with open("practice.txt", "r") as f:
        for line_no, line in enumerate(f, start=1):
            if word in line:
                return line_no
    return -1


print(check_for_line("learning"))
```

**Output:**

```text
2
```

enumerate() supplies both a counter and the current item. Starting at 1 makes the result a human-readable line number instead of a zero-based index.

---

## 24. Practice 5 — Count even numbers in a file (44:06)

Given a file containing comma-separated integers, print how many are even.

Replace practice.txt with the following numerical content:

```text
1, 2, 76, 84, 90
```

*Reconstruction note:* The transcript's final verification explicitly names 2, 76, 84 and 90 as the four even integers and also mentions 1 in the demonstration. The complete screen list is not available from the captions; this is the identifiable subset, consistent with the lecture's final count. The instructor separately gives illustrative numbers 45, 55 and 86 when introducing the problem.

### Step 1 — Read the file (45:02)

```python
with open("practice.txt", "r") as f:
    data = f.read()

print(data)
print(type(data))
```

**Output:**

```text
1, 2, 76, 84, 90
<class 'str'>
```

Although the characters represent numbers, the data is still a single string.

### Step 2 — Separate individual values

We need to convert:

```text
"1, 2, 76, 84, 90"
        ↓ split
["1", " 2", " 76", " 84", " 90"]
        ↓ int()
[1, 2, 76, 84, 90]
        ↓ check value % 2 == 0
[2, 76, 84, 90]
        ↓ count
4
```

### 24.1 Lecture's manual parsing approach (46:39)

The instructor demonstrates how to split the string manually: collect characters until a comma is found, then print or convert the completed number.

```python
with open("practice.txt", "r") as f:
    data = f.read()

num = ""
for i in range(len(data)):
    if data[i] == ",":
        print(int(num))
        num = ""
    else:
        num += data[i]

# Flush the last number, which has no comma after it.
if num.strip():
    print(int(num))
```

**Output:**

```text
1
2
76
84
90
```

**Technical correction:** The comma-triggered loop shown in the captions needs to process any final token after the loop if the file does not end with a comma. Otherwise it misses the last number. The final if handles that case.

### Manual parsing dry run — substring "76,"

| Current character | num before | Action | num after |
|---|---|---|---|
| 7 | "" | Append 7 | "7" |
| 6 | "7" | Append 6 | "76" |
| , | "76" | Convert and print 76; reset | "" |

This approach develops loop and string manipulation skills, but Python already provides a simpler method.

### 24.2 Lecture's split() approach (48:46)

split() breaks a string into a list using a given separator.

```python
with open("practice.txt", "r") as f:
    data = f.read()

nums = data.split(",")
print(nums)
```

**Output (for the shown sample without a final newline):**

```text
['1', ' 2', ' 76', ' 84', ' 90']
```

The list items are still strings. Leading spaces are valid when using int(), but you may also strip them explicitly.

### Final lecture solution — count even numbers (49:10)

```python
count = 0

with open("practice.txt", "r") as f:
    data = f.read()

    nums = data.split(",")
    for val in nums:
        if int(val) % 2 == 0:
            count += 1

print(count)
```

**Output:**

```text
4
```

### Complete dry run

| val (string) | int(val) | Remainder / 2 | Even? | count |
|---|---:|---:|---|---:|
| "1" | 1 | 1 | No | 0 |
| " 2" | 2 | 0 | Yes | 1 |
| " 76" | 76 | 0 | Yes | 2 |
| " 84" | 84 | 0 | Yes | 3 |
| " 90" | 90 | 0 | Yes | 4 |

### Additional robust version — handle empty fields

```python
def count_even_numbers(filename):
    count = 0
    with open(filename, "r", encoding="utf-8") as f:
        data = f.read()

    for val in data.split(","):
        val = val.strip()
        if val and int(val) % 2 == 0:
            count += 1

    return count


print(count_even_numbers("practice.txt"))
```

**Output:**

```text
4
```

This version skips empty fields, including a trailing comma. It assumes non-empty fields contain valid integer strings. A malformed non-empty value, such as "hello", raises ValueError.

### Key concepts combined in this exercise

- open() and with
- read()
- Strings and split()
- Lists and for loops
- Type conversion using int()
- Modulo operator %
- Conditional statements
- Counter variable

---

# Part G — Revision and Reference

## 25. Essential methods at a glance

| Method / function | Purpose |
|---|---|
| open(path, mode) | Open a file |
| f.read() | Read remaining data |
| f.read(n) | Read up to n characters or bytes |
| f.readline() | Read one line |
| f.readlines() | Read remaining lines into a list |
| f.write(text) | Write a string in text mode |
| f.close() | Close the file |
| f.seek(0) | Move back to the beginning |
| f.tell() | Get the stream position |
| os.remove(path) | Delete a file |
| os.path.exists(path) | Test whether a path exists |
| str.replace(old, new) | Return updated text |
| str.find(word) | Find substring index or -1 |
| str.split(separator) | Split a string into a list |

## 26. Common errors and mistakes

| Error or behavior | Reason | Fix |
|---|---|---|
| FileNotFoundError | Missing file or wrong path in r mode | Check file name and working directory |
| FileExistsError | x mode used on an existing path | Choose a new filename |
| UnsupportedOperation: not writable | Tried writing in r mode | Use appropriate write-capable mode |
| UnsupportedOperation: not readable | Tried reading in w or a | Choose a suitable + mode |
| ValueError: I/O operation on closed file | Used a closed file object | Perform operation inside with |
| UnicodeDecodeError | File bytes do not match selected encoding | Use correct encoding or binary mode |
| TypeError: write() argument must be str | Passed an integer to a text file's write() | Convert with str() |
| ValueError from int() | Invalid numeric string | Validate or handle malformed values |
| Old file content unexpectedly lost | Opened using w or w+ | Use a, r+ or another suitable approach |
| read() returns empty string | Cursor already at EOF | Reopen file or seek(0) |
| Double line breaks | File line and print() both include newline | Use print(line, end="") |
| replace() does not update file | String operation returns new value | Store result and write it back |
| Last number missing during manual parsing | No comma after last token | Process final token after loop |
| Words found inside longer words | in and find() perform substring matching | Use whole-word matching if required |

## 27. Additional — Python vs JavaScript (Node.js)

For a JavaScript / Node.js developer, Python's file I/O concepts are similar to the Node filesystem module.

| Operation | Python | Node.js (synchronous) |
|---|---|---|
| Read text | f.read() | fs.readFileSync(path, "utf8") |
| Overwrite file | open(path, "w") | fs.writeFileSync(path, text) |
| Append text | open(path, "a") | fs.appendFileSync(path, text) |
| Delete file | os.remove(path) | fs.unlinkSync(path) |
| Check existence | os.path.exists(path) | fs.existsSync(path) |
| Read binary data | open(path, "rb") | fs.readFileSync(path) (Buffer) |
| Split string | data.split(",") | data.split(",") |
| Convert integer string | int(value) | Number(value) (validate as needed) |

### Python example

```python
with open("demo.txt", "r", encoding="utf-8") as f:
    data = f.read()

print(data)
```

### Equivalent Node.js example

```javascript
import fs from "node:fs";

const data = fs.readFileSync("demo.txt", "utf8");
console.log(data);
```

The Node example uses ES modules and synchronous APIs for comparison. Servers often prefer asynchronous file APIs to avoid blocking their event loop.

## 28. Quick decision guide

```text
What do I need to do?
|
+-- Read only -------------------------- r
+-- Replace an existing file ----------- w
+-- Append a record -------------------- a
+-- Create only if not already present - x
+-- Read and overwrite in place -------- r+
+-- Read and write from an empty file -- w+
+-- Read and append -------------------- a+
+-- Access raw bytes ------------------- add b to the mode
+-- Delete a file ---------------------- os.remove()
```

Prefer using with when opening files.

## 29. End-of-lecture checklist

- [ ] I understand RAM vs persistent storage.
- [ ] I can distinguish text and binary files.
- [ ] I can open, read and close a file.
- [ ] I know the difference between read(), read(n) and readline().
- [ ] I understand file pointers and EOF.
- [ ] I know when to use r, w, a and x.
- [ ] I understand r+, w+ and a+.
- [ ] I can use with to close files automatically.
- [ ] I can import os and delete a disposable file.
- [ ] I can create practice.txt with multiple lines.
- [ ] I can replace text in a file.
- [ ] I can search for a word and its first line number.
- [ ] I can parse comma-separated numbers.
- [ ] I can count even numbers in a file.

---

**Next lecture:** Lecture 8 — Object-Oriented Programming (OOP).

