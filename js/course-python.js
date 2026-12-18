window.CCC_COURSE_PYTHON = [
  {
    "title": "Module 1: Python Fundamentals",
    "assignment": "Build a marks calculator: take a student name and marks in 5 subjects, print total, percentage, grade using if-elif, and list subjects below 40 using a loop. Handle wrong input with type conversion checks.",
    "test": [
      {
        "q": "Which keyword prints output in Python 3?",
        "options": [
          "echo",
          "print()",
          "cout",
          "printf only"
        ],
        "answer": 1
      },
      {
        "q": "What is type(3.0)?",
        "options": [
          "int",
          "str",
          "float",
          "bool"
        ],
        "answer": 2
      },
      {
        "q": "Which loop is best when iterations are known in advance?",
        "options": [
          "for loop",
          "while True only",
          "do-while",
          "goto"
        ],
        "answer": 0
      }
    ],
    "topics": [
      {
        "title": "Introduction to Python",
        "definition": "Python is a high-level, interpreted, general-purpose language known for readable syntax close to English. It is used for web development, data science, automation, AI, and scripting. Indentation, not braces, defines code blocks.",
        "points": [
          "Created by Guido van Rossum; first released in 1991",
          "Dynamically typed: variable type is decided at runtime",
          "Large standard library plus packages like Flask, pandas, NumPy",
          "Runs on Windows, macOS and Linux with the same code"
        ],
        "code": "print(\"Hello, Python!\")\nname = \"Asha\"\nprint(f\"Welcome {name}, let us code\")",
        "output": "Hello, Python!\nWelcome Asha, let us code",
        "exercise": "Write a program printing your name, course (MCA) and one goal in Python, each on a new line using an f-string.",
        "mistake": "Writing print without brackets like Python 2, e.g. print 'hi', gives SyntaxError in Python 3.",
        "interview": {
          "q": "Why is Python called interpreted?",
          "a": "Source code is compiled to bytecode and executed line by line by the Python virtual machine, without a separate manual compile step."
        }
      },
      {
        "title": "Installation and environment setup",
        "definition": "Installing Python means adding the interpreter and pip to your system so .py files can run from any terminal. On Windows you must tick 'Add python.exe to PATH' during setup. An editor like VS Code with the Python extension gives highlighting and debugging.",
        "points": [
          "Download only from python.org; choose a stable 3.x version",
          "Verify with python --version and pip --version",
          "On some systems the command is python3, not python",
          "Keep one editor and one terminal workflow to avoid confusion"
        ],
        "code": "import sys\nprint(sys.version)\nprint(sys.executable)",
        "output": "3.12.x (main, ...) [compiler info]\n/path/to/python",
        "exercise": "Install Python, open a terminal, run python --version, then create hello.py in VS Code and run it from the integrated terminal.",
        "mistake": "Forgetting to add Python to PATH on Windows, so 'python is not recognized' appears even after installation.",
        "interview": {
          "q": "How do you check Python is installed correctly?",
          "a": "Run python --version and pip --version; both should print version numbers without errors."
        }
      },
      {
        "title": "Python interpreter",
        "definition": "The interpreter reads Python code, converts it to bytecode, and executes it on the Python Virtual Machine (PVM). You can use it interactively in REPL mode by typing python, or run a saved file with python file.py. Errors are reported with a traceback showing the line number.",
        "points": [
          "REPL is best for quick experiments: 2+3 gives 5 instantly",
          "A .py file is used for programs you want to save and reuse",
          "Bytecode is cached in __pycache__ for imported modules",
          "Traceback's last line names the actual error type"
        ],
        "code": "x = 10\ny = 3\nprint(x + y, x // y, x % y)\nprint(type(x))",
        "output": "13 3 1\n<class 'int'>",
        "exercise": "In the REPL, try 7/2, 7//2, 2**10 and 'hi'*3, and note which results are int, float or str.",
        "mistake": "Typing a file name without .py or running from the wrong folder, causing 'can't open file' errors.",
        "interview": {
          "q": "What is the difference between REPL and running a script?",
          "a": "REPL executes one line at a time interactively; a script runs a whole saved .py file from top to bottom."
        }
      },
      {
        "title": "Variables and data types",
        "definition": "A variable is a name that refers to a value stored in memory; Python infers its type from the assigned value. Core types are int, float, str, bool, list, tuple, dict and set. Names should be meaningful, use snake_case, and cannot start with a digit.",
        "points": [
          "Assignment uses = ; comparison uses ==",
          "type() tells the type; id() gives the object's identity",
          "bool is a subclass of int: True behaves as 1",
          "None represents 'no value' and is not 0 or empty string"
        ],
        "code": "age = 21\nmarks = 87.5\nname = \"Rahul\"\nis_student = True\nprint(name, age, marks, is_student)\nprint(type(marks))",
        "output": "Rahul 21 87.5 True\n<class 'float'>",
        "exercise": "Create variables for a book: title, pages, price and available (bool), then print them with their types.",
        "mistake": "Using a keyword like class or for as a variable name, or starting a name with a number like 2marks.",
        "interview": {
          "q": "Is Python statically or dynamically typed?",
          "a": "Dynamically typed: a variable can hold an int now and a string later; the type belongs to the value, not the name."
        }
      },
      {
        "title": "Input and output",
        "definition": "input() reads a line from the user and always returns it as a string, while print() displays values on screen. f-strings embed variables inside text neatly. sep and end arguments control spacing and line endings in print().",
        "points": [
          "input() result must be converted for arithmetic: int(input())",
          "f-string: f'Total = {total}' formats values inline",
          "print(a, b, sep='-') joins with a hyphen",
          "input(prompt) shows a message before reading"
        ],
        "code": "name = input(\"Enter name: \")\nage = int(input(\"Enter age: \"))\nprint(f\"{name} will be {age + 1} next year\")",
        "output": "Enter name: Meera\nEnter age: 20\nMeera will be 21 next year",
        "exercise": "Take length and breadth as input and print area and perimeter of a rectangle using an f-string.",
        "mistake": "Adding input() strings directly: '5' + '3' gives '53', not 8, because input returns str.",
        "interview": {
          "q": "What type does input() always return?",
          "a": "str, even if the user types digits; convert with int() or float() before maths."
        }
      },
      {
        "title": "Operators",
        "definition": "Operators perform arithmetic, comparison, logical, assignment, membership and identity operations. Python has // for floor division, % for remainder and ** for power. Operator precedence decides evaluation order, and brackets override it.",
        "points": [
          "Arithmetic: + - * / // % ** ; / always gives float",
          "Comparison == != < > <= >= returns True or False",
          "Logical and, or, not combine conditions",
          "in checks membership; is checks same object identity"
        ],
        "code": "a, b = 17, 5\nprint(a / b, a // b, a % b, a ** 2)\nprint(a > b and b > 0)\nprint(\"y\" in \"python\")",
        "output": "3.4 3 2 289\nTrue\nTrue",
        "exercise": "Given a bill amount, use operators to add 18% GST and print the payable amount rounded to 2 decimals.",
        "mistake": "Confusing = (assignment) with == (comparison) inside a condition, or using ^ for power instead of **.",
        "interview": {
          "q": "Difference between / and // ?",
          "a": "/ is true division giving float (7/2=3.5); // is floor division giving the whole part (7//2=3)."
        }
      },
      {
        "title": "Type conversion",
        "definition": "Type conversion changes a value from one type to another using int(), float(), str(), bool(), list() and similar functions. Implicit conversion happens automatically, like int + float becoming float. Explicit conversion is done by the programmer and can fail with ValueError.",
        "points": [
          "int('25') works but int('25.5') raises ValueError",
          "float('3.14') and str(100) are common conversions",
          "bool(0), bool('') and bool([]) are False; most else is True",
          "int(9.99) truncates to 9, it does not round"
        ],
        "code": "price = \"499\"\nqty = 2\ntotal = int(price) * qty\nprint(total, float(total), str(total) + \" rupees\")",
        "output": "998 998.0 998 rupees",
        "exercise": "Read a temperature in Celsius as a string, convert to float, and print Fahrenheit = C*9/5+32.",
        "mistake": "Trying int('abc') or int('12.5') directly; convert to float first, then to int if needed.",
        "interview": {
          "q": "Implicit vs explicit conversion?",
          "a": "Implicit is automatic by Python (int+float); explicit is manual using functions like int() or str()."
        }
      },
      {
        "title": "Conditional statements",
        "definition": "Conditional statements run different code blocks based on True/False conditions using if, elif and else. Only the first matching branch executes. Nested conditions and logical operators handle combined decisions like grading rules.",
        "points": [
          "Indentation (4 spaces) marks the block under if",
          "elif avoids many nested ifs for multiple ranges",
          "else is optional and runs when nothing matched",
          "Conditions can combine with and/or/not"
        ],
        "code": "marks = 76\nif marks >= 90:\n    grade = \"A\"\nelif marks >= 75:\n    grade = \"B\"\nelif marks >= 50:\n    grade = \"C\"\nelse:\n    grade = \"Fail\"\nprint(\"Grade:\", grade)",
        "output": "Grade: B",
        "exercise": "Write a program that takes a number and prints Positive, Negative or Zero, plus Even or Odd.",
        "mistake": "Writing if marks = 90 with single =, or forgetting the colon after the condition.",
        "interview": {
          "q": "What happens if multiple elif conditions are true?",
          "a": "Only the first true branch runs; the rest are skipped even if they would also be true."
        }
      },
      {
        "title": "Loops",
        "definition": "Loops repeat code: for iterates over a sequence or range, while repeats until a condition becomes false. break exits a loop early, continue skips to the next iteration, and else on a loop runs if no break occurred. range(start, stop, step) generates numbers.",
        "points": [
          "for i in range(1, 6) gives 1 to 5, stop is excluded",
          "while needs a condition that eventually becomes False",
          "break and continue control flow inside loops",
          "enumerate() gives index and value together"
        ],
        "code": "total = 0\nfor i in range(1, 6):\n    total += i\nprint(\"Sum 1..5 =\", total)\nn = 3\nwhile n > 0:\n    print(n, end=\" \")\n    n -= 1",
        "output": "Sum 1..5 = 15\n3 2 1 ",
        "exercise": "Print the multiplication table of a number from 1 to 10, and separately print only even numbers up to 20 using continue.",
        "mistake": "Forgetting to update the while variable, creating an infinite loop that never ends.",
        "interview": {
          "q": "Difference between break and continue?",
          "a": "break stops the loop completely; continue skips only the current iteration and moves to the next."
        }
      }
    ]
  },
  {
    "title": "Module 2: Data Structures and Collections",
    "assignment": "Build a student record manager using a dict of lists: add students with subjects and marks, print topper using comprehensions, show unique subjects with a set, and sort by average marks.",
    "test": [
      {
        "q": "Which collection is immutable?",
        "options": [
          "list",
          "tuple",
          "dict",
          "set"
        ],
        "answer": 1
      },
      {
        "q": "What does [1,2,3][-1] give?",
        "options": [
          "1",
          "2",
          "3",
          "Error"
        ],
        "answer": 2
      },
      {
        "q": "Which removes duplicate values automatically?",
        "options": [
          "list",
          "tuple",
          "set",
          "str"
        ],
        "answer": 2
      }
    ],
    "topics": [
      {
        "title": "Strings",
        "definition": "A string is an immutable sequence of Unicode characters written in single, double or triple quotes. Strings support indexing, slicing, concatenation and many methods like upper(), split() and replace(). Since strings are immutable, methods return a new string instead of changing the original.",
        "points": [
          "'a' + 'b' joins; 'ha' * 3 repeats",
          "len() gives character count; in checks substring",
          "split() breaks into list; join() does the reverse",
          "Triple quotes allow multi-line text"
        ],
        "code": "s = \"  Python Programming  \"\nprint(s.strip().upper())\nprint(s.strip().split())\nprint(\"Python\" in s, len(s.strip()))",
        "output": "PYTHON PROGRAMMING\n['Python', 'Programming']\nTrue 18",
        "exercise": "Take a full name, print initials, reversed name, and count of vowels.",
        "mistake": "Trying s[0] = 'J' to change a character; strings are immutable, build a new string instead.",
        "interview": {
          "q": "Why are strings immutable in Python?",
          "a": "Immutability makes them safe as dict keys, hashable, and allows sharing without accidental change."
        }
      },
      {
        "title": "Lists",
        "definition": "A list is an ordered, mutable collection that can hold mixed types, written with square brackets. Lists grow and shrink with append(), insert(), remove() and pop(). They are the most used structure for ordered data like marks or names.",
        "points": [
          "append adds one item; extend adds many from iterable",
          "sort() sorts in place; sorted() returns new list",
          "Lists can nest: [[1,2],[3,4]] is a matrix",
          "copy() makes a shallow copy, not a reference"
        ],
        "code": "marks = [78, 92, 65, 88]\nmarks.append(95)\nmarks.sort(reverse=True)\nprint(marks)\nprint(\"Highest:\", marks[0], \"Count:\", len(marks))",
        "output": "[95, 92, 88, 78, 65]\nHighest: 95 Count: 5",
        "exercise": "Create a shopping list, add two items, remove one, and print the list sorted alphabetically with total items.",
        "mistake": "Using b = a thinking it copies a list; both names point to same list, so changing b changes a. Use a.copy().",
        "interview": {
          "q": "List vs tuple in one line?",
          "a": "List is mutable and uses []; tuple is immutable and uses ()."
        }
      },
      {
        "title": "Tuples",
        "definition": "A tuple is an ordered, immutable sequence written with parentheses, ideal for fixed data like coordinates or RGB colours. A single-item tuple needs a trailing comma: (5,). Tuples can be unpacked into variables in one line.",
        "points": [
          "Immutability protects data from accidental change",
          "Unpacking: x, y = (10, 20)",
          "count() and index() are the main tuple methods",
          "Tuples can be dict keys; lists cannot"
        ],
        "code": "point = (10, 20)\nx, y = point\nprint(\"x =\", x, \"y =\", y)\nprint(point + (30,), point.count(10))",
        "output": "x = 10 y = 20\n(10, 20, 30) 1",
        "exercise": "Store a student's (name, roll, course) in a tuple, unpack it, and print each field labelled.",
        "mistake": "Writing (5) expecting a tuple; it is just int 5 in brackets. Write (5,) for a one-item tuple.",
        "interview": {
          "q": "When would you choose tuple over list?",
          "a": "For fixed, unchanging data that should be protected, or as a dictionary key."
        }
      },
      {
        "title": "Sets",
        "definition": "A set is an unordered collection of unique items written with curly braces, perfect for removing duplicates and membership tests. It supports union, intersection and difference like mathematics. An empty set is set(), because {} creates a dict.",
        "points": [
          "Duplicates are removed automatically",
          "add(), remove(), discard() manage items",
          "| union, & intersection, - difference",
          "Membership test in a set is very fast"
        ],
        "code": "a = {1, 2, 3, 3, 2}\nb = {3, 4, 5}\nprint(sorted(a))\nprint(\"Union:\", sorted(a | b))\nprint(\"Common:\", sorted(a & b))",
        "output": "[1, 2, 3]\nUnion: [1, 2, 3, 4, 5]\nCommon: [3]",
        "exercise": "Given two class subject lists, find subjects common to both and subjects only in the first using sets.",
        "mistake": "Expecting set order to match insertion order for printing, or using {} for an empty set.",
        "interview": {
          "q": "How do you remove duplicates from a list?",
          "a": "Convert to set then back: list(set(items)), sorting afterwards if order matters."
        }
      },
      {
        "title": "Dictionaries",
        "definition": "A dictionary stores key-value pairs, like a real dictionary mapping words to meanings. Keys must be unique and hashable; values can be anything. Since Python 3.7 dictionaries preserve insertion order.",
        "points": [
          "Access with d['key'] or safer d.get('key', default)",
          "keys(), values(), items() iterate parts",
          "update() merges another dict",
          "Nested dicts model records like student profiles"
        ],
        "code": "student = {\"name\": \"Priya\", \"roll\": 12, \"marks\": 89}\nstudent[\"grade\"] = \"A\"\nfor k, v in student.items():\n    print(k, \":\", v)",
        "output": "name : Priya\nroll : 12\nmarks : 89\ngrade : A",
        "exercise": "Build a phonebook dict of 4 contacts, add one, delete one, and search a name using get() with a not-found message.",
        "mistake": "Accessing a missing key with d['x'] raises KeyError; use d.get('x') when the key may be absent.",
        "interview": {
          "q": "Why must dict keys be hashable?",
          "a": "Python hashes the key to find its slot quickly; mutable types like list have no stable hash."
        }
      },
      {
        "title": "Indexing and slicing",
        "definition": "Indexing picks one item by position starting at 0, with negative indexes counting from the end. Slicing [start:stop:step] extracts a sub-sequence, stop excluded. The same rules apply to strings, lists and tuples.",
        "points": [
          "s[0] first, s[-1] last item",
          "s[1:4] gives indexes 1,2,3",
          "s[::-1] reverses a sequence",
          "Out-of-range index raises IndexError, slice does not"
        ],
        "code": "word = \"Programming\"\nprint(word[0], word[-1])\nprint(word[0:4], word[4:], word[::-1])\nnums = [10, 20, 30, 40, 50]\nprint(nums[::2])",
        "output": "P g\nProg ramming gnimmargorP\n[10, 30, 50]",
        "exercise": "From the list of months, print first quarter, last month, and months in reverse order using slices.",
        "mistake": "Expecting s[1:4] to include index 4; the stop index is always excluded.",
        "interview": {
          "q": "What does s[::-1] do and why?",
          "a": "It slices with step -1, walking backwards, so it returns the reversed sequence."
        }
      },
      {
        "title": "Built-in methods",
        "definition": "Built-in methods are ready functions attached to objects, like list.append(), str.title() and dict.get(). They save writing common logic yourself. Use dir(obj) or help() to discover methods of any type.",
        "points": [
          "String: strip, upper, lower, replace, split, join, find",
          "List: append, extend, insert, pop, remove, sort, reverse",
          "Dict: get, keys, values, items, update, pop",
          "Some methods modify in place and return None, like sort()"
        ],
        "code": "text = \"hello python world\"\nprint(text.title())\nprint(text.replace(\"python\", \"MCA\"))\nnums = [3, 1, 2]\nnums.sort()\nprint(nums, nums.pop())",
        "output": "Hello Python World\nhello MCA world\n[1, 2, 3] 3",
        "exercise": "Take a sentence, print it title-cased, count words, and replace one word with another.",
        "mistake": "Writing nums = nums.sort() and getting None; sort() changes the list in place and returns nothing.",
        "interview": {
          "q": "sort() vs sorted()?",
          "a": "sort() sorts a list in place returning None; sorted() returns a new sorted list from any iterable."
        }
      },
      {
        "title": "List and dictionary comprehensions",
        "definition": "Comprehensions build a list, dict or set in one readable line using a for loop and optional if condition inside brackets. They replace multi-line append loops. Keep them simple; complex logic belongs in a normal loop.",
        "points": [
          "Pattern: [expr for item in iterable if condition]",
          "Dict: {k: v for k, v in pairs}",
          "Set comprehension uses {} with one expression",
          "Nested comprehensions flatten matrices"
        ],
        "code": "squares = [n * n for n in range(1, 6)]\nevens = [n for n in range(1, 11) if n % 2 == 0]\nmarks = {\"Asha\": 90, \"Ravi\": 72}\npassed = {k: v for k, v in marks.items() if v >= 75}\nprint(squares)\nprint(evens)\nprint(passed)",
        "output": "[1, 4, 9, 16, 25]\n[2, 4, 6, 8, 10]\n{'Asha': 90}",
        "exercise": "Using comprehensions, make a list of cubes 1-10, filter names longer than 4 letters, and build a dict of number to its square.",
        "mistake": "Making comprehensions so long and nested that nobody can read them; readability beats one-liners.",
        "interview": {
          "q": "Comprehension vs loop: which is faster?",
          "a": "Comprehensions are usually slightly faster because iteration happens in optimized bytecode, and they are shorter to read when simple."
        }
      }
    ]
  },
  {
    "title": "Module 3: Functions and Modular Programming",
    "assignment": "Create a utility module mytools.py with functions for factorial, prime check, palindrome and average, then import it in main.py and test each function with user input.",
    "test": [
      {
        "q": "Which keyword defines a function?",
        "options": [
          "func",
          "def",
          "function",
          "lambda only"
        ],
        "answer": 1
      },
      {
        "q": "*args collects extra arguments as a?",
        "options": [
          "dict",
          "list",
          "tuple",
          "set"
        ],
        "answer": 2
      },
      {
        "q": "A function with no return returns?",
        "options": [
          "0",
          "None",
          "False",
          "Error"
        ],
        "answer": 1
      }
    ],
    "topics": [
      {
        "title": "Defining and calling functions",
        "definition": "A function is a reusable block of code defined with def, a name, brackets and an indented body. Defining only registers it; calling by name with brackets executes it. Functions avoid repetition and make programs modular.",
        "points": [
          "def name(): defines; name() calls",
          "Docstring in triple quotes documents the function",
          "Function must be defined before it is called",
          "Good names use verbs: calculate_total()"
        ],
        "code": "def greet(name):\n    \"\"\"Print a greeting.\"\"\"\n    print(f\"Hello, {name}!\")\n\ngreet(\"Kiran\")\ngreet(\"MCA Student\")",
        "output": "Hello, Kiran!\nHello, MCA Student!",
        "exercise": "Define a function area_circle(r) that prints area, and call it for r=5 and r=10.",
        "mistake": "Forgetting brackets when calling, greet instead of greet(), which only references the function without running it.",
        "interview": {
          "q": "Why use functions?",
          "a": "Reusability, readability, easier testing and debugging, and avoiding repeated code."
        }
      },
      {
        "title": "Parameters and arguments",
        "definition": "Parameters are variables listed in the function definition; arguments are actual values passed during the call. Positional arguments match by order. Python passes object references, so mutable arguments can be changed inside.",
        "points": [
          "Parameter = placeholder in def; argument = real value",
          "Order matters for positional arguments",
          "Immutable args (int/str) cannot be changed inside",
          "Mutable args (list/dict) changes reflect outside"
        ],
        "code": "def add(a, b):\n    return a + b\n\nprint(add(10, 20))\nprint(add(b=5, a=7))",
        "output": "30\n12",
        "exercise": "Write power(base, exp) and call it positionally and with keyword arguments, showing both give same result.",
        "mistake": "Passing fewer or more arguments than parameters, causing TypeError about missing or extra positional arguments.",
        "interview": {
          "q": "Parameter vs argument difference?",
          "a": "Parameter is the name in the definition; argument is the value supplied in the call."
        }
      },
      {
        "title": "Return statements",
        "definition": "return sends a value back to the caller and immediately exits the function. A function can return multiple values as a tuple. Without return, or bare return, the result is None.",
        "points": [
          "return value can be stored: total = add(2,3)",
          "Multiple returns: return min, max unpacks to two vars",
          "Code after return in same block never runs",
          "print shows value; return gives it for further use"
        ],
        "code": "def stats(nums):\n    return min(nums), max(nums), sum(nums) / len(nums)\n\nlow, high, avg = stats([40, 70, 90, 60])\nprint(low, high, avg)",
        "output": "40 90 65.0",
        "exercise": "Write a function that returns quotient and remainder of division, and use both values in the caller.",
        "mistake": "Printing inside the function and expecting to use the result later; printed value cannot be stored, return it instead.",
        "interview": {
          "q": "Can a function return multiple values?",
          "a": "Yes, it returns a tuple which can be unpacked into multiple variables."
        }
      },
      {
        "title": "Default and keyword arguments",
        "definition": "Default arguments give a parameter a fallback value used when the caller omits it. Keyword arguments pass values by parameter name, making calls readable and order-free. Defaults must come after non-default parameters.",
        "points": [
          "def greet(name, msg='Hello') has a default",
          "Keyword call: greet(msg='Hi', name='Asha')",
          "Never use mutable default like def f(items=[])",
          "Defaults are evaluated once at definition time"
        ],
        "code": "def bill(item, qty=1, tax=0.18):\n    return item * qty * (1 + tax)\n\nprint(bill(1000))\nprint(bill(1000, qty=2))\nprint(bill(500, tax=0))",
        "output": "1180.0\n2360.0\n500",
        "exercise": "Create book_ticket(name, seats=1, class_type='Sleeper') and call it three ways: minimal, positional, keyword.",
        "mistake": "Using a list as default argument; it is shared across calls and keeps growing unexpectedly. Use None instead.",
        "interview": {
          "q": "Why avoid mutable default arguments?",
          "a": "The default object is created once and shared, so changes persist across calls causing surprising bugs."
        }
      },
      {
        "title": "*args and **kwargs",
        "definition": "*args collects extra positional arguments into a tuple, and **kwargs collects extra keyword arguments into a dict. They let functions accept any number of inputs. Order in definition: normal, *args, keyword-only, **kwargs.",
        "points": [
          "*args is a tuple; iterate or sum it",
          "**kwargs is a dict; access kwargs['key']",
          "Unpacking call: f(*[1,2]) and f(**{'a':1})",
          "Names args/kwargs are convention, stars matter"
        ],
        "code": "def total(*args, **kwargs):\n    print(\"Items:\", args)\n    print(\"Options:\", kwargs)\n    return sum(args)\n\nprint(total(10, 20, 30, discount=5))",
        "output": "Items: (10, 20, 30)\nOptions: {'discount': 5}\n60",
        "exercise": "Write average(*marks) returning mean of any count, and profile(**info) printing each key-value pair.",
        "mistake": "Placing **kwargs before *args in definition, which is a syntax error; keep the standard order.",
        "interview": {
          "q": "What types are args and kwargs inside function?",
          "a": "args is a tuple, kwargs is a dict."
        }
      },
      {
        "title": "Lambda functions",
        "definition": "A lambda is a small anonymous function written in one expression: lambda x: x*x. It is used where a short function is needed once, especially as key in sorted() or with map/filter. Complex logic should use def for clarity.",
        "points": [
          "Syntax: lambda parameters: expression",
          "No statements, only one expression, auto-returned",
          "sorted(data, key=lambda s: s[1]) sorts by second item",
          "map/filter apply lambda to each item"
        ],
        "code": "square = lambda x: x * x\nstudents = [(\"Asha\", 90), (\"Ravi\", 72), (\"Meera\", 85)]\nstudents.sort(key=lambda s: s[1], reverse=True)\nprint(square(6))\nprint(students)",
        "output": "36\n[('Asha', 90), ('Meera', 85), ('Ravi', 72)]",
        "exercise": "Use lambda with filter to get even numbers from a list, and sort words by length using lambda as key.",
        "mistake": "Writing multi-line logic or assignments inside lambda; it supports only a single expression.",
        "interview": {
          "q": "Lambda vs def difference?",
          "a": "Lambda is anonymous, one expression, no name/docstring; def is named, multi-line and reusable."
        }
      },
      {
        "title": "Recursion",
        "definition": "Recursion is when a function calls itself with a smaller input until a base case stops it. Classic examples are factorial, Fibonacci and traversing folders. Every recursive solution needs a base case and progress toward it, else RecursionError.",
        "points": [
          "Base case stops calls; recursive case reduces problem",
          "Call stack stores each pending call",
          "Factorial: n * factorial(n-1), base 0!=1",
          "Iteration is often more memory-efficient in Python"
        ],
        "code": "def factorial(n):\n    if n == 0:\n        return 1\n    return n * factorial(n - 1)\n\nprint(factorial(5))\nprint(factorial(0))",
        "output": "120\n1",
        "exercise": "Write recursive sum_n(n) and fibonacci(n), print first 8 Fibonacci numbers using the function.",
        "mistake": "Missing base case, causing infinite recursion and RecursionError: maximum recursion depth exceeded.",
        "interview": {
          "q": "What are the two essential parts of recursion?",
          "a": "A base case that stops, and a recursive case that moves closer to the base case."
        }
      },
      {
        "title": "Modules and packages",
        "definition": "A module is a .py file containing reusable code; a package is a folder of modules with __init__.py. import loads a module, from module import name brings specific items. The standard library provides math, random, os, datetime and many more.",
        "points": [
          "import math then math.sqrt(16)",
          "from math import sqrt, pi imports directly",
          "import module as alias shortens long names",
          "if __name__ == '__main__' runs only when file is main"
        ],
        "code": "import math\nfrom random import randint\nprint(math.sqrt(144), round(math.pi, 2))\nprint(\"Dice:\", randint(1, 6))",
        "output": "12.0 3.14\nDice: 4  (random 1-6)",
        "exercise": "Create calc.py with add/subtract functions, import it in main.py, and also use math factorial and ceil.",
        "mistake": "Naming your file math.py or random.py, which shadows the standard library module and breaks imports.",
        "interview": {
          "q": "Module vs package difference?",
          "a": "Module is a single .py file; package is a directory of modules containing __init__.py."
        }
      },
      {
        "title": "Scope",
        "definition": "Scope decides where a variable can be accessed: Local inside function, Enclosing in outer function, Global at module level, Built-in like print — the LEGB rule. Reading a global inside a function is fine; assigning creates a local unless declared global.",
        "points": [
          "LEGB: Local, Enclosing, Global, Built-in",
          "global keyword modifies module variable inside function",
          "nonlocal modifies enclosing function variable",
          "Local variables disappear after function returns"
        ],
        "code": "count = 0\ndef increment():\n    global count\n    count += 1\n    local_msg = \"inside\"\n    print(local_msg, count)\n\nincrement()\nincrement()\nprint(\"Final:\", count)",
        "output": "inside 1\ninside 2\nFinal: 2",
        "exercise": "Demonstrate local vs global: create x=10 globally, x=5 inside a function, print both, then use global to change outer x.",
        "mistake": "Assigning to a global inside function without global keyword, then getting UnboundLocalError when reading it first.",
        "interview": {
          "q": "What is LEGB rule?",
          "a": "Name lookup order: Local, Enclosing, Global, Built-in scopes."
        }
      }
    ]
  },
  {
    "title": "Module 4: Object-Oriented Programming",
    "assignment": "Design a BankAccount class hierarchy: base Account, SavingsAccount with interest, CurrentAccount with overdraft, encapsulated balance with deposit/withdraw, and a demo script showing polymorphism.",
    "test": [
      {
        "q": "Which method is the constructor?",
        "options": [
          "__str__",
          "__init__",
          "__new__ only",
          "init()"
        ],
        "answer": 1
      },
      {
        "q": "Encapsulation is mainly achieved by?",
        "options": [
          "Public everything",
          "Private names with _ and __",
          "Loops",
          "Global variables"
        ],
        "answer": 1
      },
      {
        "q": "Method overriding means?",
        "options": [
          "Same name in subclass replaces parent version",
          "Two methods same class",
          "Deleting a method",
          "Calling super only"
        ],
        "answer": 0
      }
    ],
    "topics": [
      {
        "title": "Classes and objects",
        "definition": "A class is a blueprint defining attributes and methods; an object is a real instance created from it. For example Student is the class, and one particular student is an object. OOP models real-world entities and bundles data with behaviour.",
        "points": [
          "class keyword defines; ClassName() creates object",
          "self refers to the current object",
          "Attributes store data; methods define behaviour",
          "Many objects can be made from one class"
        ],
        "code": "class Student:\n    def introduce(self):\n        print(f\"I am {self.name}, roll {self.roll}\")\n\ns1 = Student()\ns1.name = \"Asha\"\ns1.roll = 12\ns1.introduce()",
        "output": "I am Asha, roll 12",
        "exercise": "Create a Car class with brand and speed attributes set after creation, and a drive() method printing both; make two cars.",
        "mistake": "Forgetting self as first parameter of methods, causing TypeError when calling through an object.",
        "interview": {
          "q": "Class vs object difference?",
          "a": "Class is the template/blueprint; object is an instance with actual data created from it."
        }
      },
      {
        "title": "Constructors",
        "definition": "The constructor __init__ runs automatically when an object is created and initialises its attributes. It receives values passed in ClassName(...) and stores them using self. Python has no separate destructor requirement; __del__ exists but is rarely used.",
        "points": [
          "__init__ is called automatically, never manually",
          "Parameters after self become object data",
          "Default values in __init__ make arguments optional",
          "Validation can be done inside __init__"
        ],
        "code": "class Book:\n    def __init__(self, title, price=299):\n        self.title = title\n        self.price = price\n    def show(self):\n        print(self.title, \"-\", self.price)\n\nBook(\"Python Basics\", 450).show()\nBook(\"MCA Notes\").show()",
        "output": "Python Basics - 450\nMCA Notes - 299",
        "exercise": "Make Employee(name, salary) with constructor, add annual_salary() method, create two employees and compare.",
        "mistake": "Spelling __init__ wrong, like _init_ with single underscores, so it never runs automatically.",
        "interview": {
          "q": "Is __init__ a constructor or initializer?",
          "a": "Technically __new__ creates the object and __init__ initializes it; in practice __init__ is called the constructor."
        }
      },
      {
        "title": "Instance and class variables",
        "definition": "Instance variables belong to each object separately, defined with self.x in __init__. Class variables are shared by all objects, defined directly in the class body, useful for counts or common values. Changing class variable via class affects all who have not overridden it.",
        "points": [
          "self.name is per-object",
          "ClassName.count is shared",
          "Use class variable for object counter",
          "Mutable class variables are shared dangerously"
        ],
        "code": "class Student:\n    college = \"ABC Institute\"\n    total = 0\n    def __init__(self, name):\n        self.name = name\n        Student.total += 1\n\ns1, s2 = Student(\"Asha\"), Student(\"Ravi\")\nprint(s1.name, s1.college)\nprint(\"Total students:\", Student.total)",
        "output": "Asha ABC Institute\nTotal students: 2",
        "exercise": "Create a Product class with class variable GST rate and instance price; print final price for two products.",
        "mistake": "Using a shared list as class variable for each student's subjects; all students end up sharing one list.",
        "interview": {
          "q": "Instance vs class variable?",
          "a": "Instance variable is unique per object; class variable is one shared value for the whole class."
        }
      },
      {
        "title": "Instance class and static methods",
        "definition": "Instance methods take self and work on object data. Class methods take cls with @classmethod and work on class data, often as alternative constructors. Static methods with @staticmethod take neither and are utility functions grouped in the class.",
        "points": [
          "Instance: def show(self)",
          "Class: @classmethod def from_string(cls, text)",
          "Static: @staticmethod def is_valid(x)",
          "Call static/class methods via class name"
        ],
        "code": "class Temperature:\n    def __init__(self, celsius):\n        self.celsius = celsius\n    @classmethod\n    def from_fahrenheit(cls, f):\n        return cls((f - 32) * 5 / 9)\n    @staticmethod\n    def is_boiling(c):\n        return c >= 100\n\nt = Temperature.from_fahrenheit(212)\nprint(t.celsius, Temperature.is_boiling(t.celsius))",
        "output": "100.0 True",
        "exercise": "Add to a Date class a classmethod today-like factory from 'DD-MM-YYYY' string and a staticmethod is_leap(year).",
        "mistake": "Forgetting @classmethod/@staticmethod decorator, then Python passes self unexpectedly and arguments mismatch.",
        "interview": {
          "q": "When use static method?",
          "a": "For a utility logically related to class but needing neither object nor class data."
        }
      },
      {
        "title": "Inheritance",
        "definition": "Inheritance lets a child class reuse and extend a parent class, expressing an is-a relationship like Dog is an Animal. The child inherits attributes and methods and can add its own. super() calls parent methods, especially __init__.",
        "points": [
          "class Child(Parent): syntax",
          "Child inherits public and protected members",
          "super().__init__(...) reuses parent constructor",
          "Promotes code reuse and hierarchy"
        ],
        "code": "class Animal:\n    def __init__(self, name):\n        self.name = name\n    def speak(self):\n        print(self.name, \"makes a sound\")\n\nclass Dog(Animal):\n    def speak(self):\n        print(self.name, \"barks\")\n\nDog(\"Bruno\").speak()\nAnimal(\"Generic\").speak()",
        "output": "Bruno barks\nGeneric makes a sound",
        "exercise": "Create Vehicle base with start(), and Car and Bike children overriding start() with their own messages.",
        "mistake": "Not calling super().__init__() in child, so parent attributes like name are never set and later access fails.",
        "interview": {
          "q": "What is is-a relationship?",
          "a": "Inheritance models is-a: a Dog is an Animal, so Dog inherits Animal behaviour."
        }
      },
      {
        "title": "Multiple inheritance",
        "definition": "Multiple inheritance means a class inherits from more than one parent, combining their features. Python resolves method lookup using MRO (Method Resolution Order), visible via Class.__mro__. The diamond problem is handled consistently by C3 linearization.",
        "points": [
          "class C(A, B): inherits both",
          "MRO decides which parent method runs first",
          "super() follows MRO, not just direct parent",
          "Use mixins for small reusable behaviours"
        ],
        "code": "class Flyer:\n    def move(self):\n        print(\"Flying\")\nclass Swimmer:\n    def move(self):\n        print(\"Swimming\")\nclass Duck(Flyer, Swimmer):\n    pass\n\nDuck().move()\nprint([c.__name__ for c in Duck.__mro__])",
        "output": "Flying\n['Duck', 'Flyer', 'Swimmer', 'object']",
        "exercise": "Create Camera and Phone classes and a Smartphone inheriting both; call methods from each parent and print MRO.",
        "mistake": "Expecting both parents' same-named method to run; only the first in MRO runs unless you call explicitly.",
        "interview": {
          "q": "What is MRO?",
          "a": "Method Resolution Order: the order Python searches classes for a method in inheritance hierarchy."
        }
      },
      {
        "title": "Polymorphism",
        "definition": "Polymorphism means one interface, many forms: different objects respond to the same method call in their own way. Python uses duck typing — if it has the required method, it works, regardless of class. This makes code flexible and extensible.",
        "points": [
          "Same method name, different behaviour per class",
          "Duck typing: behaviour matters, not type",
          "len() works on str, list, dict polymorphically",
          "New classes can plug in without changing caller"
        ],
        "code": "class Circle:\n    def area(self):\n        return 3.14 * 5 * 5\nclass Square:\n    def area(self):\n        return 5 * 5\n\nfor shape in [Circle(), Square()]:\n    print(shape.area())",
        "output": "78.5\n25",
        "exercise": "Create UPI, Card and Cash payment classes each with pay(amount); loop over them calling pay(500).",
        "mistake": "Checking type with if isinstance everywhere instead of trusting common method, making code rigid.",
        "interview": {
          "q": "What is duck typing?",
          "a": "If an object has the needed method/attribute it is accepted, like a duck that quacks, regardless of its class."
        }
      },
      {
        "title": "Encapsulation",
        "definition": "Encapsulation hides internal data and exposes controlled access through methods or properties. Single underscore _x is protected by convention; double underscore __x triggers name mangling for stronger privacy. Getters/setters or @property validate values before storing.",
        "points": [
          "_balance: protected, internal use by convention",
          "__balance: name-mangled to _Class__balance",
          "@property gives clean getter/setter syntax",
          "Prevents invalid state like negative balance"
        ],
        "code": "class Account:\n    def __init__(self, balance):\n        self.__balance = balance\n    @property\n    def balance(self):\n        return self.__balance\n    def deposit(self, amt):\n        if amt > 0:\n            self.__balance += amt\n\na = Account(1000)\na.deposit(500)\nprint(a.balance)",
        "output": "1500",
        "exercise": "Build a Student class with private __marks, a property, and setter rejecting marks outside 0-100.",
        "mistake": "Thinking __x is fully impossible to access; it is only name-mangled, still reachable as _Class__x if truly needed.",
        "interview": {
          "q": "Protected vs private in Python?",
          "a": "_x is convention-only protected; __x is name-mangled private, harder to access accidentally."
        }
      },
      {
        "title": "Abstraction",
        "definition": "Abstraction shows only essential features and hides implementation details, using abstract base classes from abc module. An abstract method must be implemented by subclasses, enforcing a common interface. You cannot instantiate a class with unimplemented abstract methods.",
        "points": [
          "from abc import ABC, abstractmethod",
          "@abstractmethod marks must-implement method",
          "Subclass missing implementation raises TypeError",
          "Defines contract, subclasses provide details"
        ],
        "code": "from abc import ABC, abstractmethod\nclass Shape(ABC):\n    @abstractmethod\n    def area(self):\n        pass\nclass Rectangle(Shape):\n    def __init__(self, l, w):\n        self.l, self.w = l, w\n    def area(self):\n        return self.l * self.w\n\nprint(Rectangle(4, 5).area())",
        "output": "20",
        "exercise": "Make abstract Vehicle with abstract fuel_type(); implement PetrolCar and ElectricCar returning their fuel.",
        "mistake": "Trying to create object of abstract class directly, which raises TypeError about abstract methods.",
        "interview": {
          "q": "Abstraction vs encapsulation?",
          "a": "Abstraction hides complexity/what to do; encapsulation hides data/how it is stored and protected."
        }
      },
      {
        "title": "Method overriding",
        "definition": "Method overriding is when a subclass redefines a parent method with same name and signature to give specialised behaviour. The subclass version runs for subclass objects. super().method() can still call the parent version when needed.",
        "points": [
          "Same name in child replaces parent version",
          "Enables runtime polymorphism",
          "super() reuses parent logic plus extra",
          "Signature should stay compatible"
        ],
        "code": "class Employee:\n    def bonus(self):\n        return 5000\nclass Manager(Employee):\n    def bonus(self):\n        return super().bonus() + 10000\n\nprint(Employee().bonus())\nprint(Manager().bonus())",
        "output": "5000\n15000",
        "exercise": "Override greet() in Teacher subclass of Person, calling super().greet() first then adding subject line.",
        "mistake": "Changing parameter count in override so calls expecting parent signature break for subclass objects.",
        "interview": {
          "q": "Overriding vs overloading?",
          "a": "Overriding: same method redefined in subclass. Python has no true overloading; later def replaces earlier, use defaults/*args instead."
        }
      },
      {
        "title": "Magic methods",
        "definition": "Magic or dunder methods like __str__, __len__, __add__ and __eq__ let objects work with built-in operations and operators. Defining them makes custom classes feel like native types. __repr__ is for developers, __str__ for users.",
        "points": [
          "__str__: readable print output",
          "__len__: enables len(obj)",
          "__add__: enables obj1 + obj2",
          "__eq__: defines == comparison"
        ],
        "code": "class Money:\n    def __init__(self, rupees):\n        self.rupees = rupees\n    def __add__(self, other):\n        return Money(self.rupees + other.rupees)\n    def __str__(self):\n        return f\"Rs.{self.rupees}\"\n\nprint(Money(200) + Money(350))",
        "output": "Rs.550",
        "exercise": "Create Vector(x,y) with __add__, __str__ and __len__ returning magnitude rounded; test adding two vectors.",
        "mistake": "Returning a plain number from __add__ instead of same class, breaking chained additions like a+b+c.",
        "interview": {
          "q": "__str__ vs __repr__?",
          "a": "__str__ is user-friendly display; __repr__ is unambiguous developer representation, ideally recreatable."
        }
      }
    ]
  },
  {
    "title": "Module 5: Exception and File Handling",
    "assignment": "Build a notes app: save notes to a text file with timestamps, read and display them, export to JSON, handle missing file gracefully, and log every action to app.log.",
    "test": [
      {
        "q": "Which block always runs?",
        "options": [
          "try",
          "except",
          "else",
          "finally"
        ],
        "answer": 3
      },
      {
        "q": "Mode 'a' means?",
        "options": [
          "read",
          "append",
          "write truncate",
          "binary"
        ],
        "answer": 1
      },
      {
        "q": "json.load reads from?",
        "options": [
          "string",
          "file object",
          "list",
          "dict only"
        ],
        "answer": 1
      }
    ],
    "topics": [
      {
        "title": "Errors and exceptions",
        "definition": "Syntax errors are caught before execution, while exceptions occur at runtime like dividing by zero or missing keys. Common exceptions: ValueError, TypeError, IndexError, KeyError, FileNotFoundError, ZeroDivisionError. The traceback shows where and why the program failed.",
        "points": [
          "SyntaxError: code structure is wrong",
          "Runtime exception can be handled with try-except",
          "Exception hierarchy: most inherit from Exception",
          "Read last traceback line first for error type"
        ],
        "code": "nums = [10, 20, 30]\ntry:\n    print(nums[5])\nexcept IndexError as e:\n    print(\"Index problem:\", e)\nprint(\"Program continues\")",
        "output": "Index problem: list index out of range\nProgram continues",
        "exercise": "Trigger and catch ZeroDivisionError, ValueError from int('abc'), and KeyError separately, printing friendly messages.",
        "mistake": "Catching every error silently with bare except: pass, hiding real bugs and making debugging impossible.",
        "interview": {
          "q": "Error vs exception difference?",
          "a": "Syntax errors prevent program start; exceptions happen during execution and can be handled."
        }
      },
      {
        "title": "try except else finally",
        "definition": "try holds risky code, except handles specific failures, else runs only if no exception occurred, and finally always runs for cleanup like closing files. Multiple except blocks handle different errors differently. Order matters: specific exceptions before general ones.",
        "points": [
          "try: risky code",
          "except ValueError: handle that type",
          "else: success-only code",
          "finally: cleanup, runs even after return"
        ],
        "code": "try:\n    n = int(\"25\")\n    result = 100 / n\nexcept ValueError:\n    print(\"Not a number\")\nexcept ZeroDivisionError:\n    print(\"Cannot divide by zero\")\nelse:\n    print(\"Result:\", result)\nfinally:\n    print(\"Done\")",
        "output": "Result: 4.0\nDone",
        "exercise": "Write safe_divide(a,b) using try-except-else-finally and test with (10,2), (10,0) and ('x',2).",
        "mistake": "Putting success code inside try after risky line instead of else, so it may be skipped or mask errors.",
        "interview": {
          "q": "When does else in try-except run?",
          "a": "Only when try block completes without any exception."
        }
      },
      {
        "title": "Custom exceptions",
        "definition": "Custom exceptions are user-defined classes inheriting from Exception to represent domain errors like InsufficientBalance or InvalidAge. They make error handling clear and specific. Raise them with raise and catch by their own name.",
        "points": [
          "class MyError(Exception): pass is enough to start",
          "Add message via super().__init__(msg)",
          "raise MyError('details') triggers it",
          "Catch custom before generic Exception"
        ],
        "code": "class InvalidAgeError(Exception):\n    pass\n\ndef register(age):\n    if age < 18:\n        raise InvalidAgeError(\"Age must be 18+\")\n    print(\"Registered\")\n\ntry:\n    register(15)\nexcept InvalidAgeError as e:\n    print(\"Error:\", e)",
        "output": "Error: Age must be 18+",
        "exercise": "Create InsufficientBalanceError for a withdraw(amount, balance) function and handle it in caller.",
        "mistake": "Raising generic Exception with vague message everywhere, so callers cannot distinguish error types.",
        "interview": {
          "q": "Why create custom exceptions?",
          "a": "Clear domain meaning, precise catching, and better readable error handling in large programs."
        }
      },
      {
        "title": "File reading and writing",
        "definition": "Files store data permanently; open() returns a file object, read/write methods transfer text, and close() releases it. Using with open(...) as f auto-closes even on error. read() gets all, readline() one line, readlines() list of lines.",
        "points": [
          "open(path, mode) then read/write",
          "with block is the safe modern way",
          "write() does not add newline automatically",
          "Iterating file gives lines one by one"
        ],
        "code": "with open(\"notes.txt\", \"w\") as f:\n    f.write(\"Python is fun\\n\")\n    f.write(\"Practice daily\\n\")\nwith open(\"notes.txt\") as f:\n    print(f.read())",
        "output": "Python is fun\nPractice daily",
        "exercise": "Write 5 favourite subjects to subjects.txt, then read back and print numbered lines stripping newline.",
        "mistake": "Opening in 'w' mode to read, which truncates/erases the file content before you can read it.",
        "interview": {
          "q": "Why use with for files?",
          "a": "It guarantees closing the file even if an exception occurs, preventing data loss and leaks."
        }
      },
      {
        "title": "File modes",
        "definition": "File modes decide operation and type: r read, w write-truncate, a append, x exclusive create, plus b for binary and + for read-write. Choosing wrong mode can erase data. Default mode is r text.",
        "points": [
          "r: read, file must exist",
          "w: write, creates or erases existing",
          "a: append at end, keeps old data",
          "rb/wb: binary for images, PDFs"
        ],
        "code": "with open(\"log.txt\", \"w\") as f:\n    f.write(\"Start\\n\")\nwith open(\"log.txt\", \"a\") as f:\n    f.write(\"Second line\\n\")\nwith open(\"log.txt\") as f:\n    print(f.read())",
        "output": "Start\nSecond line",
        "exercise": "Create data.txt with w, append two more lines with a, then read with r and also try x mode on same file catching error.",
        "mistake": "Using w when you meant a for logs, wiping previous entries every run.",
        "interview": {
          "q": "w vs a mode difference?",
          "a": "w truncates file to empty before writing; a preserves content and writes at end."
        }
      },
      {
        "title": "Context managers",
        "definition": "A context manager sets up and cleans up a resource automatically using with statement, based on __enter__ and __exit__ methods. Files, locks and database connections use it. Cleanup happens even if exception occurs inside the block.",
        "points": [
          "with expr as name: uses context manager",
          "__enter__ returns resource, __exit__ cleans up",
          "Guarantees release: file close, lock release",
          "contextlib simplifies making your own"
        ],
        "code": "with open(\"demo.txt\", \"w\") as f:\n    f.write(\"Inside with block\")\nprint(\"File closed automatically:\", f.closed)",
        "output": "File closed automatically: True",
        "exercise": "Use with to copy contents from one file to another opening both files in a single with statement.",
        "mistake": "Opening file without with and forgetting close(), risking buffered data not being saved to disk.",
        "interview": {
          "q": "What guarantees does with give?",
          "a": "Cleanup code in __exit__ runs whether block finishes normally or raises exception."
        }
      },
      {
        "title": "CSV and JSON handling",
        "definition": "CSV stores tabular rows separated by commas using csv module reader/writer and DictReader. JSON stores structured data like dicts/lists using json.dump to file and json.load from file; dumps/loads work with strings. Both are standard for data exchange.",
        "points": [
          "csv.writer writes rows; DictReader gives dict rows",
          "json.dump(obj, file), json.load(file)",
          "JSON keys are strings; tuples become lists",
          "indent=2 makes JSON file readable"
        ],
        "code": "import json, csv\nstudent = {\"name\": \"Asha\", \"marks\": [90, 85]}\nwith open(\"student.json\", \"w\") as f:\n    json.dump(student, f, indent=2)\nwith open(\"student.json\") as f:\n    print(json.load(f))\nwith open(\"marks.csv\", \"w\", newline=\"\") as f:\n    csv.writer(f).writerows([[\"name\",\"marks\"],[\"Asha\",90]])\nprint(open(\"marks.csv\").read())",
        "output": "{'name': 'Asha', 'marks': [90, 85]}\nname,marks\nAsha,90",
        "exercise": "Save 3 students to CSV with DictWriter, read back with DictReader, and also dump same data to JSON.",
        "mistake": "Opening CSV write file without newline='' on Windows, producing blank lines between rows.",
        "interview": {
          "q": "json.load vs json.loads?",
          "a": "load reads JSON from file object; loads parses JSON from a string."
        }
      },
      {
        "title": "Logging",
        "definition": "Logging records program events with severity levels DEBUG, INFO, WARNING, ERROR, CRITICAL, better than scattered print statements. logging.basicConfig configures format, level and file. Logs help debug production issues without stopping program.",
        "points": [
          "Levels in increasing severity order",
          "basicConfig(level=logging.INFO, filename=...)",
          "Use logger per module: getLogger(__name__)",
          "Log exceptions with logging.exception()"
        ],
        "code": "import logging\nlogging.basicConfig(level=logging.INFO, format=\"%(levelname)s: %(message)s\")\nlogging.info(\"App started\")\nlogging.warning(\"Low disk space\")\nlogging.error(\"Payment failed\")",
        "output": "INFO: App started\nWARNING: Low disk space\nERROR: Payment failed",
        "exercise": "Add logging to a division program: info on start, warning on zero input, error on exception, saved to app.log.",
        "mistake": "Using print for production debugging and leaving them in, cluttering output with no level or timestamp.",
        "interview": {
          "q": "Why logging over print?",
          "a": "Levels, timestamps, file output and ability to disable debug logs without code changes."
        }
      }
    ]
  },
  {
    "title": "Module 6: Advanced Python",
    "assignment": "Build a data pipeline: generator reading large numbers lazily, decorator timing each step, dataclass for records, regex validating emails, and collections.Counter summarising words.",
    "test": [
      {
        "q": "yield makes a function a?",
        "options": [
          "decorator",
          "generator",
          "class",
          "module"
        ],
        "answer": 1
      },
      {
        "q": "@dataclass mainly auto-creates?",
        "options": [
          "__init__ and __repr__",
          "database",
          "thread",
          "file"
        ],
        "answer": 0
      },
      {
        "q": "re.search returns?",
        "options": [
          "list always",
          "match object or None",
          "bool only",
          "string"
        ],
        "answer": 1
      }
    ],
    "topics": [
      {
        "title": "Iterators and generators",
        "definition": "An iterator returns items one by one with __next__ and raises StopIteration at end; iter() creates it from iterable. A generator is a simpler iterator using yield, producing values lazily without storing all in memory. Ideal for large files and infinite sequences.",
        "points": [
          "iter([1,2]) then next() steps through",
          "yield pauses function, resumes next call",
          "Generator is exhausted after one full pass",
          "Memory efficient for big data streams"
        ],
        "code": "def count_up(n):\n    i = 1\n    while i <= n:\n        yield i\n        i += 1\n\ngen = count_up(3)\nprint(next(gen), next(gen))\nprint(list(gen))",
        "output": "1 2\n[3]",
        "exercise": "Write a generator for even numbers up to 20 and another reading lines of a file yielding stripped non-empty lines.",
        "mistake": "Calling list(gen) twice expecting same values; second time generator is exhausted and gives empty list.",
        "interview": {
          "q": "Iterator vs iterable difference?",
          "a": "Iterable can be looped (list); iterator is the object producing items one by one via next()."
        }
      },
      {
        "title": "Decorators",
        "definition": "A decorator is a function that wraps another function to add behaviour like logging, timing or authentication without changing its code. Applied with @decorator syntax above def. functools.wraps preserves original function name and docstring.",
        "points": [
          "Decorator takes function, returns wrapper",
          "@timer is same as func = timer(func)",
          "Wrapper uses *args, **kwargs for any signature",
          "Use wraps to keep metadata"
        ],
        "code": "import time\nfrom functools import wraps\ndef timer(func):\n    @wraps(func)\n    def wrapper(*args, **kwargs):\n        start = time.time()\n        result = func(*args, **kwargs)\n        print(func.__name__, \"took\", round(time.time()-start, 4), \"sec\")\n        return result\n    return wrapper\n\n@timer\ndef add(a, b):\n    return a + b\nprint(add(10, 20))",
        "output": "add took 0.0 sec\n30",
        "exercise": "Write a login_required-like decorator printing 'Checking...' before function, and a repeat(n) decorator factory.",
        "mistake": "Forgetting to return result from wrapper, so decorated function returns None instead of its value.",
        "interview": {
          "q": "What is a decorator in simple words?",
          "a": "A wrapper that adds extra behaviour around a function without modifying its body."
        }
      },
      {
        "title": "Closures",
        "definition": "A closure is an inner function that remembers variables from its enclosing scope even after outer function finished. It is created when inner function references outer variable and is returned. Closures power decorators, factories and private state.",
        "points": [
          "Inner function captures enclosing variables",
          "nonlocal allows modifying captured variable",
          "Each call to outer creates fresh closure",
          "Used for counters, multipliers, config"
        ],
        "code": "def multiplier(factor):\n    def multiply(n):\n        return n * factor\n    return multiply\n\ndouble = multiplier(2)\ntriple = multiplier(3)\nprint(double(10), triple(10))",
        "output": "20 30",
        "exercise": "Make a counter() closure with increment and reset behaviour using nonlocal, test counting to 3.",
        "mistake": "Expecting captured variable to reset each inner call; it persists as long as closure object lives.",
        "interview": {
          "q": "How is closure different from normal function?",
          "a": "It carries remembered enclosing-scope variables along with its code."
        }
      },
      {
        "title": "Regular expressions",
        "definition": "Regular expressions (regex) describe text patterns for searching, validating and extracting using re module. Patterns use symbols like \\d digit, \\w word char, + one or more, ^ start, $ end. re.search finds first match, findall gets all, sub replaces.",
        "points": [
          "r'...' raw string avoids escape issues",
          "\\d digit, \\s space, . any char",
          "search, match, findall, sub, split",
          "Groups () capture parts of match"
        ],
        "code": "import re\ntext = \"Contact: asha123@gmail.com or call 9876543210\"\nprint(re.findall(r\"[\\w.]+@[\\w.]+\", text))\nprint(re.findall(r\"\\d{10}\", text))\nprint(bool(re.match(r\"^[A-Za-z]+$\", \"Python\")))",
        "output": "['asha123@gmail.com']\n['9876543210']\nTrue",
        "exercise": "Validate Indian mobile number (10 digits starting 6-9) and extract all hashtags from a caption using regex.",
        "mistake": "Using normal string '\\d' causing escape warnings; always use raw strings r'\\d' for patterns.",
        "interview": {
          "q": "re.match vs re.search?",
          "a": "match checks only at string start; search scans whole string for first match."
        }
      },
      {
        "title": "Context managers",
        "definition": "Beyond files, you can build custom context managers with a class defining __enter__/__exit__ or with contextlib.contextmanager decorator using yield. __exit__ receives exception details and can suppress by returning True. Use for timers, database transactions, temporary settings and locks.",
        "points": [
          "Class way: __enter__ setup, __exit__ cleanup",
          "contextlib way: @contextmanager + yield in try/finally",
          "__exit__(exc_type, exc, tb) sees errors",
          "Returning True from __exit__ suppresses exception"
        ],
        "code": "from contextlib import contextmanager\nimport time\n@contextmanager\ndef timer(name):\n    start = time.time()\n    try:\n        yield\n    finally:\n        print(name, \"elapsed\", round(time.time()-start, 4))\n\nwith timer(\"Task\"):\n    total = sum(range(100000))\nprint(total)",
        "output": "Task elapsed 0.002\n4999950000",
        "exercise": "Create a custom class context manager that prints 'Opening DB' and 'Closing DB', and test exception inside block still closes.",
        "mistake": "Forgetting try/finally around yield in contextmanager, so cleanup is skipped when exception occurs.",
        "interview": {
          "q": "How does __exit__ suppress exception?",
          "a": "Returning True tells Python exception is handled; returning False/None lets it propagate."
        }
      },
      {
        "title": "Type hints",
        "definition": "Type hints annotate expected types like def add(a: int, b: int) -> int, improving readability and enabling tools like mypy to catch errors before runtime. Python does not enforce hints at runtime by itself. Modern syntax uses list[int], dict[str, int] and Optional or X | None.",
        "points": [
          "Hints are annotations, not runtime checks",
          "Variable hint: marks: int = 90",
          "Return hint after ->",
          "typing module for complex types"
        ],
        "code": "def average(marks: list[int]) -> float:\n    return sum(marks) / len(marks)\n\ndef greet(name: str) -> str:\n    return f\"Hello {name}\"\n\nprint(average([80, 90, 100]))\nprint(greet(\"Asha\"))",
        "output": "90.0\nHello Asha",
        "exercise": "Add type hints to a student record function taking dict[str, int] and returning tuple[str, float] of topper and average.",
        "mistake": "Believing type hints stop wrong-type calls at runtime; they do not, use validation or mypy for checking.",
        "interview": {
          "q": "Do type hints affect execution speed or errors?",
          "a": "No, they are metadata for readability and static checkers; runtime behaviour is unchanged."
        }
      },
      {
        "title": "Dataclasses",
        "definition": "Dataclasses auto-generate __init__, __repr__ and __eq__ from field declarations using @dataclass decorator, removing boilerplate for data-holding classes. field(default_factory=list) handles mutable defaults safely. frozen=True makes instances immutable and hashable.",
        "points": [
          "@dataclass from dataclasses module",
          "Fields declared with type hints",
          "order=True enables < comparison",
          "default_factory for list/dict defaults"
        ],
        "code": "from dataclasses import dataclass, field\n@dataclass\nclass Student:\n    name: str\n    marks: int = 0\n    subjects: list = field(default_factory=list)\n\ns = Student(\"Asha\", 92, [\"Python\"])\nprint(s)\nprint(s == Student(\"Asha\", 92, [\"Python\"]))",
        "output": "Student(name='Asha', marks=92, subjects=['Python'])\nTrue",
        "exercise": "Create a frozen Point dataclass and a Product dataclass with price, qty and a total() method.",
        "mistake": "Using subjects: list = [] in dataclass; it raises error for mutable default, use field(default_factory=list).",
        "interview": {
          "q": "Dataclass vs normal class benefit?",
          "a": "Less boilerplate: init, repr and equality generated automatically from fields."
        }
      },
      {
        "title": "Collections module",
        "definition": "collections module provides specialised containers: Counter counts items, defaultdict supplies default values, deque is fast double-ended queue, namedtuple gives tuple with field names, OrderedDict remembers order. They solve common patterns cleanly.",
        "points": [
          "Counter('banana') counts letters",
          "defaultdict(list) avoids key checks",
          "deque appendleft/popleft are O(1)",
          "namedtuple Point(x=1,y=2) readable access"
        ],
        "code": "from collections import Counter, defaultdict, deque\nwords = \"python java python c python java\".split()\nprint(Counter(words))\ngroups = defaultdict(list)\nfor w in words:\n    groups[len(w)].append(w)\nprint(dict(groups))\nq = deque([1, 2]); q.appendleft(0); print(q)",
        "output": "Counter({'python': 3, 'java': 2, 'c': 1})\n{6: ['python', 'python', 'python'], 4: ['java', 'java'], 1: ['c']}\ndeque([0, 1, 2])",
        "exercise": "Use Counter for most common word in a paragraph and deque to simulate a queue of 5 customers serving from front.",
        "mistake": "Using list pop(0) for queue repeatedly, which is slow; deque popleft is designed for that.",
        "interview": {
          "q": "When use defaultdict over dict?",
          "a": "When missing keys should auto-create default like empty list or zero, avoiding if checks."
        }
      },
      {
        "title": "itertools and functools",
        "definition": "itertools provides fast iterator tools: chain, combinations, permutations, product, groupby, islice. functools provides reduce, lru_cache for memoization, partial for preset arguments, and wraps for decorators. Both are standard library power tools.",
        "points": [
          "combinations: unordered selections",
          "permutations: ordered arrangements",
          "@lru_cache caches function results",
          "partial fixes some arguments in advance"
        ],
        "code": "from itertools import combinations\nfrom functools import lru_cache\nprint(list(combinations([\"A\",\"B\",\"C\"], 2)))\n@lru_cache(maxsize=None)\ndef fib(n):\n    return n if n < 2 else fib(n-1) + fib(n-2)\nprint(fib(20))",
        "output": "[('A', 'B'), ('A', 'C'), ('B', 'C')]\n6765",
        "exercise": "Generate all 2-member teams from 5 students with combinations, and speed up factorial recursion with lru_cache.",
        "mistake": "Converting huge combinations to list causing memory blow-up; iterate lazily instead.",
        "interview": {
          "q": "What does lru_cache do?",
          "a": "Memoizes function results for same arguments, returning cached value and avoiding recomputation."
        }
      }
    ]
  },
  {
    "title": "Module 7: Database and Backend Development",
    "assignment": "Build a Flask + SQLite student API: create students table, CRUD routes, JSON responses, simple token check for POST/DELETE, and test all endpoints with curl or browser.",
    "test": [
      {
        "q": "SQLite database is stored as?",
        "options": [
          "server process",
          "single file",
          "cloud only",
          "CSV"
        ],
        "answer": 1
      },
      {
        "q": "Flask route decorator is?",
        "options": [
          "@app.route",
          "@route.flask",
          "def route only",
          "@url"
        ],
        "answer": 0
      },
      {
        "q": "REST commonly exchanges data as?",
        "options": [
          "XML only",
          "JSON",
          "binary",
          "CSV"
        ],
        "answer": 1
      }
    ],
    "topics": [
      {
        "title": "Database concepts",
        "definition": "A database stores structured data persistently with tables, rows (records) and columns (fields), managed by a DBMS like SQLite, MySQL or PostgreSQL. Primary key uniquely identifies a row; foreign key links tables. SQL is the language to create, query and modify data.",
        "points": [
          "Table = entity, row = record, column = attribute",
          "Primary key unique and not null",
          "Foreign key maintains relation between tables",
          "ACID ensures reliable transactions"
        ],
        "code": "student = {\"id\": 1, \"name\": \"Asha\", \"course\": \"MCA\"}\nprint(\"Table: students\")\nfor col, val in student.items():\n    print(col, \"=\", val)",
        "output": "Table: students\nid = 1\nname = Asha\ncourse = MCA",
        "exercise": "Design tables for a library: books, members, issues with primary/foreign keys drawn on paper, then write CREATE TABLE statements.",
        "mistake": "Storing repeated data like course name in every student row without separate table, causing update anomalies.",
        "interview": {
          "q": "What is primary key?",
          "a": "A column (or set) uniquely identifying each row, cannot be duplicate or null."
        }
      },
      {
        "title": "SQLite and Python connectivity",
        "definition": "sqlite3 module in standard library connects Python to SQLite file database without server setup. Steps: connect, create cursor, execute SQL, commit changes, close. Parameterized queries with ? placeholders prevent SQL injection.",
        "points": [
          "sqlite3.connect('app.db') creates file if missing",
          "cursor.execute(sql, params) runs query",
          "commit() saves INSERT/UPDATE/DELETE",
          "Use ? placeholders, never f-string SQL with user input"
        ],
        "code": "import sqlite3\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT, marks INTEGER)\")\ncur.execute(\"INSERT INTO students (name, marks) VALUES (?, ?)\", (\"Asha\", 92))\nconn.commit()\nprint(cur.execute(\"SELECT * FROM students\").fetchall())\nconn.close()",
        "output": "[(1, 'Asha', 92)]",
        "exercise": "Create school.db, students table, insert 3 students with placeholders, fetch and print all rows.",
        "mistake": "Building SQL with f-strings from user input, opening SQL injection attack; always use ? placeholders.",
        "interview": {
          "q": "Why parameterized queries?",
          "a": "They separate SQL code from data, preventing injection and handling quoting automatically."
        }
      },
      {
        "title": "CRUD operations",
        "definition": "CRUD means Create (INSERT), Read (SELECT), Update (UPDATE) and Delete (DELETE), the four basic database operations in almost every app. WHERE clause targets specific rows; forgetting it updates or deletes all rows. fetchone/fetchall retrieve results.",
        "points": [
          "INSERT adds row; SELECT reads",
          "UPDATE ... SET ... WHERE id=?",
          "DELETE FROM ... WHERE id=?",
          "rowcount tells affected rows"
        ],
        "code": "import sqlite3\nconn = sqlite3.connect(\":memory:\")\nc = conn.cursor()\nc.execute(\"CREATE TABLE t (id INTEGER PRIMARY KEY, name TEXT)\")\nc.execute(\"INSERT INTO t (name) VALUES (?)\", (\"Ravi\",))\nc.execute(\"UPDATE t SET name=? WHERE id=?\", (\"Ravi Kumar\", 1))\nprint(c.execute(\"SELECT * FROM t\").fetchall())\nc.execute(\"DELETE FROM t WHERE id=?\", (1,))\nprint(c.execute(\"SELECT * FROM t\").fetchall())",
        "output": "[(1, 'Ravi Kumar')]\n[]",
        "exercise": "Implement add, view, update marks, delete functions for students table and test each operation.",
        "mistake": "Running UPDATE or DELETE without WHERE, accidentally changing or removing every row in table.",
        "interview": {
          "q": "Which SQL maps to each CRUD letter?",
          "a": "Create=INSERT, Read=SELECT, Update=UPDATE, Delete=DELETE."
        }
      },
      {
        "title": "SQL integration",
        "definition": "SQL integration means using queries like WHERE, ORDER BY, GROUP BY, JOIN and aggregate functions from Python to get exactly needed data. Filtering in SQL is faster than loading all rows into Python. Transactions group operations to succeed or fail together.",
        "points": [
          "WHERE filters, ORDER BY sorts, LIMIT caps rows",
          "COUNT, AVG, SUM, MAX are aggregates",
          "JOIN combines related tables",
          "commit on success, rollback on error"
        ],
        "code": "import sqlite3\nconn = sqlite3.connect(\":memory:\")\nc = conn.cursor()\nc.execute(\"CREATE TABLE s (name TEXT, marks INTEGER)\")\nc.executemany(\"INSERT INTO s VALUES (?,?)\", [(\"Asha\",92),(\"Ravi\",72),(\"Meera\",85)])\nfor row in c.execute(\"SELECT name, marks FROM s WHERE marks>=80 ORDER BY marks DESC\"):\n    print(row)\nprint(\"Average:\", c.execute(\"SELECT AVG(marks) FROM s\").fetchone()[0])",
        "output": "('Asha', 92)\n('Meera', 85)\nAverage: 83.0",
        "exercise": "Query top 2 students, count students above 75, and average marks using SQL aggregates from Python.",
        "mistake": "Fetching all rows and filtering in Python loops for large tables; let SQL WHERE do it efficiently.",
        "interview": {
          "q": "Why JOIN is used?",
          "a": "To combine rows from related tables using foreign key relationship in one query."
        }
      },
      {
        "title": "Flask fundamentals",
        "definition": "Flask is a lightweight Python web framework: create app, define routes, run development server. Install with pip install flask. app.run(debug=True) auto-reloads on changes during development, never use debug in production.",
        "points": [
          "from flask import Flask; app = Flask(__name__)",
          "@app.route('/') maps URL to function",
          "Return string, HTML or jsonify response",
          "debug=True only for local development"
        ],
        "code": "from flask import Flask\napp = Flask(__name__)\n\n@app.route(\"/\")\ndef home():\n    return \"Welcome to ClickCodeCrack API\"\n\nif __name__ == \"__main__\":\n    app.run(debug=True)",
        "output": "Running on http://127.0.0.1:5000\nBrowser at / shows: Welcome to ClickCodeCrack API",
        "exercise": "Install Flask, create app.py with home and about routes, run it and open both URLs in browser.",
        "mistake": "Running debug=True in production, exposing debugger and security risk to public users.",
        "interview": {
          "q": "Flask vs Django in one line?",
          "a": "Flask is micro/lightweight giving freedom; Django is full-featured with ORM, admin and auth built in."
        }
      },
      {
        "title": "Routing and templates",
        "definition": "Routing maps URLs to view functions, with variable parts like /student/<int:id> captured as arguments. Templates using Jinja2 (render_template) separate HTML from Python, with {{ variable }} and {% for %} syntax. Static files go in static folder.",
        "points": [
          "<name> captures string, <int:id> converts int",
          "methods=['GET','POST'] allows form submit",
          "render_template('page.html', data=data)",
          "Jinja loops/conditions inside HTML"
        ],
        "code": "from flask import Flask, render_template_string\napp = Flask(__name__)\n\n@app.route(\"/student/<name>\")\ndef student(name):\n    return render_template_string(\"<h1>Hello {{n}}</h1>\", n=name)\n\n# Visit /student/Asha -> Hello Asha\nprint(\"Route defined: /student/<name>\")",
        "output": "Route defined: /student/<name>\nBrowser /student/Asha shows heading Hello Asha",
        "exercise": "Create templates/students.html listing students with Jinja for loop passed from a Flask route.",
        "mistake": "Building HTML with string concatenation in Python instead of templates, making code messy and unsafe.",
        "interview": {
          "q": "What is Jinja2?",
          "a": "Flask's template engine that embeds variables, loops and conditions inside HTML files."
        }
      },
      {
        "title": "REST API basics",
        "definition": "REST API exposes resources via URLs and HTTP methods: GET read, POST create, PUT/PATCH update, DELETE remove, returning JSON with proper status codes. It is stateless; each request carries needed info. Flask jsonify builds JSON responses.",
        "points": [
          "GET /students list, GET /students/1 one",
          "POST creates, returns 201",
          "404 not found, 400 bad request",
          "JSON body read via request.get_json()"
        ],
        "code": "from flask import Flask, jsonify, request\napp = Flask(__name__)\nstudents = [{\"id\": 1, \"name\": \"Asha\"}]\n\n@app.route(\"/api/students\", methods=[\"GET\"])\ndef get_students():\n    return jsonify(students)\n\n@app.route(\"/api/students\", methods=[\"POST\"])\ndef add_student():\n    data = request.get_json()\n    students.append(data)\n    return jsonify(data), 201\nprint(\"REST routes ready: GET/POST /api/students\")",
        "output": "REST routes ready: GET/POST /api/students\nGET returns [{id:1,name:Asha}] as JSON",
        "exercise": "Add GET by id returning 404 if missing, and DELETE route, test with curl commands.",
        "mistake": "Using GET request to delete data; GET should be safe/read-only, use DELETE method for removal.",
        "interview": {
          "q": "Which status code for successful creation?",
          "a": "201 Created; 200 OK for general success, 404 not found, 400 bad request."
        }
      },
      {
        "title": "Authentication basics",
        "definition": "Authentication verifies who user is, typically login with hashed password and session or token. Never store plain passwords; use werkzeug generate_password_hash and check_password_hash. Authorization then decides what logged-in user may do.",
        "points": [
          "Hash passwords, never plain text",
          "Session cookie or JWT token after login",
          "Protect routes: check session/token first",
          "Use HTTPS so credentials are encrypted"
        ],
        "code": "from werkzeug.security import generate_password_hash, check_password_hash\nhashed = generate_password_hash(\"secret123\")\nprint(\"Stored hash starts:\", hashed[:20])\nprint(\"Correct password:\", check_password_hash(hashed, \"secret123\"))\nprint(\"Wrong password:\", check_password_hash(hashed, \"wrong\"))",
        "output": "Stored hash starts: scrypt:32768:8:1$...\nCorrect password: True\nWrong password: False",
        "exercise": "Build register/login logic storing hashed password in SQLite and verifying on login, rejecting wrong password.",
        "mistake": "Storing passwords as plain text in database; a leak exposes every user password directly.",
        "interview": {
          "q": "Authentication vs authorization?",
          "a": "Authentication is who you are (login); authorization is what you are allowed to do (permissions)."
        }
      },
      {
        "title": "Database-backed applications",
        "definition": "A database-backed app connects web routes to persistent storage so data survives restart, unlike in-memory lists. Pattern: route receives request, queries DB with parameterized SQL, returns template or JSON. Use connection per request and close it, or ORM like SQLAlchemy for larger apps.",
        "points": [
          "In-memory data lost on restart; DB persists",
          "Open connection, query, close per request",
          "Validate input before inserting",
          "Separate db helper functions from routes"
        ],
        "code": "import sqlite3\ndef get_students():\n    conn = sqlite3.connect(\":memory:\")\n    conn.row_factory = sqlite3.Row\n    conn.execute(\"CREATE TABLE s (id INTEGER, name TEXT)\")\n    conn.execute(\"INSERT INTO s VALUES (1, ?)\", (\"Asha\",))\n    rows = [dict(r) for r in conn.execute(\"SELECT * FROM s\")]\n    conn.close()\n    return rows\nprint(get_students())",
        "output": "[{'id': 1, 'name': 'Asha'}]",
        "exercise": "Convert your Flask student API from list storage to SQLite so added students remain after server restart.",
        "mistake": "Keeping one global DB connection shared across requests/threads causing locking and errors; open per request.",
        "interview": {
          "q": "Why database-backed over in-memory list?",
          "a": "Persistence across restarts, querying/filtering power, and safe multi-user data handling."
        }
      }
    ]
  },
  {
    "title": "Module 8: Professional Python Development",
    "assignment": "Professionalize a project: create venv, requirements.txt, PEP 8 cleanup, unittest+pytest tests, logging, .gitignore, and push to GitHub with meaningful commits and README.",
    "test": [
      {
        "q": "venv isolates?",
        "options": [
          "internet",
          "project dependencies",
          "CPU",
          "database"
        ],
        "answer": 1
      },
      {
        "q": "PEP 8 recommends indent of?",
        "options": [
          "2 spaces",
          "4 spaces",
          "tab always",
          "8 spaces"
        ],
        "answer": 1
      },
      {
        "q": "asyncio is best for?",
        "options": [
          "CPU heavy maths",
          "I/O bound tasks",
          "image editing",
          "sorting"
        ],
        "answer": 1
      }
    ],
    "topics": [
      {
        "title": "Virtual environments",
        "definition": "A virtual environment is an isolated folder with its own Python and packages per project, preventing version conflicts between projects. Create with python -m venv venv, activate, then pip installs stay inside. Never commit venv folder to Git.",
        "points": [
          "python -m venv venv creates environment",
          "Activate: venv\\Scripts\\activate (Windows) or source venv/bin/activate",
          "deactivate exits environment",
          "Each project gets separate dependencies"
        ],
        "code": "# Terminal commands (not Python code)\n# python -m venv venv\n# venv\\Scripts\\activate   (Windows)\n# source venv/bin/activate (macOS/Linux)\n# pip install flask\n# deactivate\nimport sys\nprint(\"Current Python:\", sys.executable)",
        "output": "Current Python: /path/to/venv/bin/python (when activated)",
        "exercise": "Create venv for a Flask project, activate it, install flask, freeze requirements, deactivate and reactivate.",
        "mistake": "Installing all packages globally, then one project's upgrade breaks another project needing old version.",
        "interview": {
          "q": "Why virtual environment needed?",
          "a": "Isolates dependencies per project so versions do not conflict across projects."
        }
      },
      {
        "title": "pip and package management",
        "definition": "pip installs packages from PyPI: pip install flask, pip list shows installed, pip freeze > requirements.txt records versions for reproducibility. Pin versions for stable deployment. Use pip install -r requirements.txt to recreate environment elsewhere.",
        "points": [
          "pip install package==version pins version",
          "requirements.txt lists dependencies",
          "pip uninstall removes package",
          "Upgrade carefully: pip install --upgrade pkg"
        ],
        "code": "# pip install requests\n# pip freeze > requirements.txt\n# pip install -r requirements.txt\nimport importlib.metadata as md\nprint(\"pip version check via terminal: pip --version\")\ntry:\n    print(\"requests:\", md.version(\"requests\"))\nexcept Exception:\n    print(\"requests not installed\")",
        "output": "pip version check via terminal: pip --version\nrequests: 2.x (or not installed message)",
        "exercise": "Install requests in venv, generate requirements.txt, delete venv, recreate and reinstall from requirements.",
        "mistake": "Committing code without requirements.txt, so others cannot recreate same package versions.",
        "interview": {
          "q": "What does pip freeze do?",
          "a": "Lists installed packages with exact versions, saved to requirements.txt for reproducible setup."
        }
      },
      {
        "title": "PEP 8",
        "definition": "PEP 8 is Python's official style guide: 4-space indent, snake_case functions/variables, CamelCase classes, UPPER_CASE constants, lines reasonably short, spaces around operators. Tools like black, flake8 and ruff auto-format/check style. Readable code is professional code.",
        "points": [
          "snake_case for functions, CamelCase for classes",
          "Two blank lines between top-level functions",
          "Imports at top, grouped stdlib/third-party/local",
          "Avoid wildcard import *"
        ],
        "code": "# Good PEP 8 style\nMAX_MARKS = 100\n\ndef calculate_percentage(obtained, total):\n    return obtained / total * 100\n\nprint(calculate_percentage(450, 500))",
        "output": "90.0",
        "exercise": "Rewrite a messy snippet with bad names/spacing into PEP 8 style and check with flake8 or ruff if available.",
        "mistake": "Mixing tabs and spaces for indentation, causing IndentationError or inconsistent blocks.",
        "interview": {
          "q": "Name a class and function per PEP 8?",
          "a": "Class: StudentRecord (CamelCase); function: calculate_total (snake_case)."
        }
      },
      {
        "title": "Debugging",
        "definition": "Debugging finds and fixes bugs using tracebacks, print/logging, breakpoints in IDE, and pdb debugger. Read traceback bottom-up, reproduce bug with smallest input, inspect variable values. Rubber-duck explaining code aloud often reveals issue.",
        "points": [
          "Traceback last line = error type and message",
          "Breakpoint pauses execution to inspect variables",
          "import pdb; pdb.set_trace() interactive debug",
          "Fix root cause, not just symptom"
        ],
        "code": "def average(nums):\n    print(\"DEBUG nums:\", nums)\n    return sum(nums) / len(nums)\n\nprint(average([10, 20, 30]))\n# average([]) would ZeroDivisionError: guard empty list",
        "output": "DEBUG nums: [10, 20, 30]\n20.0",
        "exercise": "Take a buggy factorial returning wrong result, add prints/breakpoint, find off-by-one and fix with test cases.",
        "mistake": "Changing many things at once while debugging, so you never learn which change fixed or broke it.",
        "interview": {
          "q": "First step when program crashes?",
          "a": "Read traceback last line for error type, then line number where it occurred."
        }
      },
      {
        "title": "Unit testing with unittest and pytest",
        "definition": "Unit tests verify small functions automatically with assert statements, catching regressions when code changes. unittest is built-in with TestCase classes; pytest is popular external tool with simple test_ functions and rich output. Name files test_*.py.",
        "points": [
          "Arrange, Act, Assert pattern",
          "pytest discovers test_ functions automatically",
          "unittest: self.assertEqual(result, expected)",
          "Test edge cases: empty, zero, negative"
        ],
        "code": "# Save as test_calc.py and run: pytest test_calc.py\ndef add(a, b):\n    return a + b\n\ndef test_add():\n    assert add(2, 3) == 5\n    assert add(-1, 1) == 0\n\nif __name__ == \"__main__\":\n    test_add()\n    print(\"All tests passed\")",
        "output": "All tests passed",
        "exercise": "Write pytest tests for is_prime and factorial including edge cases 0, 1 and negative input handling.",
        "mistake": "Testing only happy path values and missing edge cases where bugs actually hide.",
        "interview": {
          "q": "unittest vs pytest difference?",
          "a": "unittest is built-in class-based; pytest is external, simpler function-based with fixtures and plugins."
        }
      },
      {
        "title": "Multithreading",
        "definition": "Multithreading runs multiple threads in one process, good for I/O-bound tasks like downloading files or API calls where waiting dominates. Due to GIL, threads do not speed CPU-bound Python code much. threading.Thread with start() and join() controls execution.",
        "points": [
          "Thread shares memory of process",
          "Best for I/O-bound: network, file, API",
          "GIL allows one thread executing Python bytecode at a time",
          "join() waits for thread to finish"
        ],
        "code": "from threading import Thread\nimport time\ndef task(name):\n    time.sleep(0.5)\n    print(name, \"done\")\n\nthreads = [Thread(target=task, args=(f\"T{i}\",)) for i in range(3)]\nfor t in threads: t.start()\nfor t in threads: t.join()\nprint(\"All threads finished\")",
        "output": "T0 done\nT1 done\nT2 done\nAll threads finished",
        "exercise": "Simulate downloading 4 files with threads sleeping 1 sec each and compare time vs sequential loop.",
        "mistake": "Using threads for heavy CPU calculation expecting speedup; GIL prevents parallel Python execution, use multiprocessing.",
        "interview": {
          "q": "What is GIL?",
          "a": "Global Interpreter Lock: only one thread executes Python bytecode at a time in CPython."
        }
      },
      {
        "title": "Multiprocessing",
        "definition": "Multiprocessing runs separate processes with own memory and GIL, achieving true parallelism on multiple CPU cores for CPU-bound work. multiprocessing.Pool distributes tasks. Overhead of starting processes makes it wasteful for tiny tasks.",
        "points": [
          "Each process has separate memory",
          "Best for CPU-bound: calculations, image processing",
          "Pool.map applies function across inputs",
          "Guard entry with if __name__ == '__main__'"
        ],
        "code": "from multiprocessing import Pool\ndef square(n):\n    return n * n\n\nif __name__ == \"__main__\":\n    with Pool(2) as pool:\n        print(pool.map(square, [1, 2, 3, 4, 5]))",
        "output": "[1, 4, 9, 16, 25]",
        "exercise": "Use Pool to compute factorials of numbers 10-15 in parallel and time against normal loop.",
        "mistake": "Forgetting if __name__ == '__main__' guard, causing recursive process creation errors on Windows/macOS.",
        "interview": {
          "q": "Threading vs multiprocessing choice?",
          "a": "Threading for I/O-bound waiting tasks; multiprocessing for CPU-bound parallel computation."
        }
      },
      {
        "title": "Asyncio",
        "definition": "Asyncio handles many I/O operations concurrently in single thread using async/await and event loop. async def defines coroutine; await pauses it while waiting, letting others run. Ideal for many network requests, websockets and APIs.",
        "points": [
          "async def + await syntax",
          "asyncio.run(main()) starts event loop",
          "asyncio.gather runs coroutines concurrently",
          "Blocking time.sleep inside async blocks everything; use asyncio.sleep"
        ],
        "code": "import asyncio\nasync def fetch(name, delay):\n    await asyncio.sleep(delay)\n    print(name, \"fetched\")\n    return name\n\nasync def main():\n    results = await asyncio.gather(fetch(\"A\", 0.3), fetch(\"B\", 0.1))\n    print(results)\n\nasyncio.run(main())",
        "output": "B fetched\nA fetched\n['A', 'B']",
        "exercise": "Simulate 5 API calls with different asyncio.sleep delays using gather and observe completion order vs total time.",
        "mistake": "Calling async function without await, getting coroutine never awaited warning and no execution.",
        "interview": {
          "q": "Asyncio vs threading difference?",
          "a": "Asyncio is cooperative single-thread concurrency with await points; threading is preemptive OS threads."
        }
      },
      {
        "title": "Memory management",
        "definition": "Python manages memory automatically with reference counting and garbage collector for cycles. Objects freed when reference count reaches zero; del removes a name reference. Large data should be processed with generators, and __slots__ can reduce per-object memory.",
        "points": [
          "Reference counting frees unused objects",
          "gc module collects reference cycles",
          "Generators avoid storing huge lists",
          "sys.getsizeof checks object size"
        ],
        "code": "import sys\na = [1, 2, 3]\nprint(\"List size bytes:\", sys.getsizeof(a))\nb = a\nprint(\"Same object:\", a is b, \"refs share data\")\ndel b\nprint(\"a still works:\", a)",
        "output": "List size bytes: 88 (approx, varies)\nSame object: True refs share data\na still works: [1, 2, 3]",
        "exercise": "Compare memory of list(range(1000000)) vs generator using sys.getsizeof and explain difference.",
        "mistake": "Keeping references to huge lists in global variables forever, preventing garbage collection and bloating memory.",
        "interview": {
          "q": "How does Python free memory?",
          "a": "Reference counting deletes objects at zero references; cyclic garbage collector handles reference cycles."
        }
      },
      {
        "title": "Performance optimization",
        "definition": "Optimization starts with measuring using timeit/cProfile, not guessing. Use built-ins, comprehensions, sets for lookup, join for strings, and avoid repeated work with caching. Algorithm choice (big-O) matters more than micro tweaks.",
        "points": [
          "Profile first: cProfile, timeit",
          "Set lookup O(1) vs list search O(n)",
          "''.join(parts) faster than += in loop",
          "lru_cache memoizes repeated calls"
        ],
        "code": "import timeit\nsetup = \"data = list(range(10000))\"\nprint(\"List search:\", timeit.timeit(\"9999 in data\", setup=setup, number=1000))\nsetup2 = \"data = set(range(10000))\"\nprint(\"Set search:\", timeit.timeit(\"9999 in data\", setup=setup2, number=1000))",
        "output": "List search: higher time (approx 0.02)\nSet search: much lower time (approx 0.0001)",
        "exercise": "Time three ways to build squares list: loop append, comprehension, map, and report fastest with timeit.",
        "mistake": "Optimizing code that is not bottleneck while ignoring slow algorithm or database query causing real delay.",
        "interview": {
          "q": "First rule of optimization?",
          "a": "Measure/profile to find actual bottleneck before changing code."
        }
      },
      {
        "title": "Git and GitHub workflow",
        "definition": "Git tracks code versions locally; GitHub hosts repositories for collaboration and portfolio. Workflow: git init, add, commit with clear message, branch for features, push to GitHub, pull request for review. .gitignore excludes venv, __pycache__, secrets.",
        "points": [
          "git status, add, commit, push, pull",
          "Branch: git checkout -b feature-name",
          "Commit messages: short imperative summary",
          "Never commit passwords or .env secrets"
        ],
        "code": "# Terminal workflow\n# git init\n# git add .\n# git commit -m \"Add student CRUD module\"\n# git branch feature-login\n# git push origin main\nprint(\"Workflow: init -> add -> commit -> push\")",
        "output": "Workflow: init -> add -> commit -> push",
        "exercise": "Initialize Git in your Python project, add .gitignore for venv/__pycache__, commit, create GitHub repo and push.",
        "mistake": "Committing venv folder and secret keys to GitHub; use .gitignore and environment variables instead.",
        "interview": {
          "q": "Git vs GitHub difference?",
          "a": "Git is local version control tool; GitHub is cloud platform hosting Git repositories with collaboration features."
        }
      }
    ]
  },
  {
    "title": "Module 9: Projects and Industry Applications",
    "assignment": "Pick one project, complete it end-to-end with README, screenshots, tests and GitHub push; then present architecture, database schema and demo flow in 5 minutes like a viva.",
    "test": [
      {
        "q": "Best first step in a project?",
        "options": [
          "Write all code at once",
          "Plan features and data model",
          "Deploy first",
          "Skip testing"
        ],
        "answer": 1
      },
      {
        "q": "README should contain?",
        "options": [
          "Only title",
          "Setup, features, usage, screenshots",
          "Passwords",
          "Nothing"
        ],
        "answer": 1
      },
      {
        "q": "Portfolio project quality is judged by?",
        "options": [
          "Lines of code only",
          "Working features, clean code, documentation",
          "Copying tutorial",
          "File count"
        ],
        "answer": 1
      }
    ],
    "topics": [
      {
        "title": "Student management system",
        "definition": "Build a console or Flask app to manage students: add, view, search, update marks, delete, calculate grade and topper, stored in SQLite. Features: input validation, menu loop, CSV export, and search by roll/name. This demonstrates CRUD, OOP and file/database handling together.",
        "points": [
          "Features: add/view/search/update/delete students",
          "Store in SQLite with roll as primary key",
          "Grade calculation and topper report",
          "Export student list to CSV"
        ],
        "code": "import sqlite3\nclass StudentManager:\n    def __init__(self, db=\"students.db\"):\n        self.conn = sqlite3.connect(db)\n        self.conn.execute(\"CREATE TABLE IF NOT EXISTS students (roll INTEGER PRIMARY KEY, name TEXT, marks INTEGER)\")\n    def add(self, roll, name, marks):\n        self.conn.execute(\"INSERT INTO students VALUES (?,?,?)\", (roll, name, marks))\n        self.conn.commit()\n    def topper(self):\n        return self.conn.execute(\"SELECT * FROM students ORDER BY marks DESC LIMIT 1\").fetchone()\n\n# mgr = StudentManager(); mgr.add(1, \"Asha\", 92); print(mgr.topper())\nprint(\"StudentManager skeleton ready\")",
        "output": "StudentManager skeleton ready",
        "exercise": "Build steps: 1) Design students table 2) CRUD functions 3) Menu loop 4) Validation 5) Topper/grade report 6) CSV export 7) Test with 5 students.",
        "mistake": "Storing students only in a list, losing all data when program closes; use SQLite/JSON persistence.",
        "interview": {
          "q": "How would you extend this project for viva?",
          "a": "Add Flask web UI, login for admin, pagination, and charts of marks distribution."
        }
      },
      {
        "title": "Library management system",
        "definition": "Build a system to manage books and members: add book, issue, return, search by title/author, track due dates and fine calculation, stored in SQLite. Features: available copies count, issued books per member, overdue list. Demonstrates relational tables and date handling.",
        "points": [
          "Tables: books, members, issues with foreign keys",
          "Issue reduces available copies, return restores",
          "Fine: days overdue x rate using datetime",
          "Search with LIKE query"
        ],
        "code": "from datetime import date, timedelta\nclass Library:\n    def __init__(self):\n        self.books = {}  # isbn -> {title, copies}\n        self.issues = []  # (member, isbn, due_date)\n    def add_book(self, isbn, title, copies=1):\n        self.books[isbn] = {\"title\": title, \"copies\": copies}\n    def issue(self, member, isbn):\n        if self.books[isbn][\"copies\"] > 0:\n            self.books[isbn][\"copies\"] -= 1\n            self.issues.append((member, isbn, date.today() + timedelta(days=14)))\n            return \"Issued for 14 days\"\n        return \"No copies available\"\n\nprint(Library.__name__, \"skeleton ready\")",
        "output": "Library skeleton ready",
        "exercise": "Build steps: 1) Schema books/members/issues 2) Add/search book 3) Issue/return logic 4) Fine calc 5) Overdue report 6) Menu or Flask UI.",
        "mistake": "Not checking copies before issuing, allowing negative available count and impossible records.",
        "interview": {
          "q": "Which tables and keys for library system?",
          "a": "books(isbn PK), members(id PK), issues(id PK, member_id FK, isbn FK, issue/due/return dates)."
        }
      },
      {
        "title": "Expense tracker",
        "definition": "Build an app to record daily expenses with date, category, amount and note; show monthly total, category-wise summary and budget alert, stored in SQLite/JSON. Features: add/delete expense, filter by month/category, bar summary using Counter. Demonstrates data aggregation and reporting.",
        "points": [
          "Add expense: date, category, amount, note",
          "Monthly and category-wise totals",
          "Budget limit warning when crossed",
          "Export report to CSV"
        ],
        "code": "from collections import defaultdict\nclass ExpenseTracker:\n    def __init__(self):\n        self.expenses = []\n    def add(self, category, amount, note=\"\"):\n        self.expenses.append({\"category\": category, \"amount\": amount, \"note\": note})\n    def category_total(self):\n        totals = defaultdict(float)\n        for e in self.expenses:\n            totals[e[\"category\"]] += e[\"amount\"]\n        return dict(totals)\n\nt = ExpenseTracker(); t.add(\"Food\", 250); t.add(\"Travel\", 100); t.add(\"Food\", 150)\nprint(t.category_total())",
        "output": "{'Food': 400.0, 'Travel': 100.0}",
        "exercise": "Build steps: 1) Expense model 2) Add/list/delete 3) Month filter 4) Category summary 5) Budget alert 6) CSV export.",
        "mistake": "Using float for money in serious app causing rounding errors; use Decimal or store paise as int.",
        "interview": {
          "q": "How to show category summary efficiently?",
          "a": "GROUP BY category in SQL or defaultdict/Counter aggregation in Python."
        }
      },
      {
        "title": "Quiz application",
        "definition": "Build a quiz app loading questions from JSON with options and answer, shuffling questions, timer per question, score and result review. Features: category selection, negative marking option, leaderboard file. Demonstrates JSON, random, functions and scoring logic.",
        "points": [
          "Questions in JSON: q, options, answer index",
          "Shuffle questions and options",
          "Score, percentage and review wrong answers",
          "Save leaderboard with name and score"
        ],
        "code": "import random\nquestions = [\n    {\"q\": \"Python keyword for function?\", \"options\": [\"def\", \"func\", \"fun\", \"define\"], \"answer\": 0},\n    {\"q\": \"Which is immutable?\", \"options\": [\"list\", \"dict\", \"tuple\", \"set\"], \"answer\": 2},\n]\nrandom.shuffle(questions)\nscore = 0\nfor item in questions:\n    print(item[\"q\"], item[\"options\"])\nprint(\"Quiz skeleton: ask, check answer index, update score\")",
        "output": "Which is immutable? ['list', 'dict', 'tuple', 'set']\nPython keyword for function? ['def', 'func', 'fun', 'define']\nQuiz skeleton: ask, check answer index, update score",
        "exercise": "Build steps: 1) JSON question bank 20+ 2) Shuffle 3) Input with validation 4) Timer 5) Score/review 6) Leaderboard.",
        "mistake": "Comparing user answer text exactly with case/spaces mismatch; compare option index instead.",
        "interview": {
          "q": "How to prevent same quiz order every time?",
          "a": "random.shuffle questions and options each run, optionally seed for tests."
        }
      },
      {
        "title": "File management tool",
        "definition": "Build a CLI tool to organize a folder: list files by extension, move images/documents/videos into subfolders, find duplicates by size/hash, rename batch with prefix. Features: dry-run preview, logging actions, undo list. Demonstrates os, pathlib, shutil and hashlib.",
        "points": [
          "pathlib Path for file operations",
          "Categorize by suffix: .jpg, .pdf, .mp4",
          "shutil.move to organize folders",
          "hashlib md5 to detect duplicates"
        ],
        "code": "from pathlib import Path\ndef categorize(folder):\n    groups = {}\n    for path in Path(folder).iterdir():\n        if path.is_file():\n            groups.setdefault(path.suffix.lower(), []).append(path.name)\n    return groups\n\n# print(categorize(\"downloads\"))\nprint(\"File organizer skeleton: scan, group by extension, move\")",
        "output": "File organizer skeleton: scan, group by extension, move",
        "exercise": "Build steps: 1) Scan folder 2) Group by extension 3) Dry-run preview 4) Move with confirmation 5) Duplicate finder 6) Log file.",
        "mistake": "Moving files without preview/backup and overwriting same-name files; check existence and rename safely.",
        "interview": {
          "q": "pathlib vs os.path advantage?",
          "a": "pathlib gives object-oriented, readable path handling with / operator and methods like suffix, exists."
        }
      },
      {
        "title": "Flask web application",
        "definition": "Build a complete Flask web app like a notes or blog site: home page, add/edit/delete notes, templates with base layout, SQLite storage, flash messages and form validation. Features: search notes, timestamps, responsive CSS. Demonstrates full-stack Python basics.",
        "points": [
          "Routes: /, /add, /edit/<id>, /delete/<id>",
          "Jinja templates with base.html inheritance",
          "SQLite via sqlite3 or SQLAlchemy",
          "Forms with POST and validation"
        ],
        "code": "from flask import Flask, render_template_string, request, redirect\napp = Flask(__name__)\nnotes = []\n\n@app.route(\"/\")\ndef home():\n    return render_template_string(\"{% for n in notes %}<p>{{n}}</p>{% endfor %}\", notes=notes)\n\n@app.route(\"/add\", methods=[\"POST\"])\ndef add():\n    notes.append(request.form[\"note\"])\n    return redirect(\"/\")\nprint(\"Flask notes app skeleton ready\")",
        "output": "Flask notes app skeleton ready\nRun flask app and open http://127.0.0.1:5000",
        "exercise": "Build steps: 1) Flask setup+base template 2) Notes CRUD routes 3) SQLite storage 4) Search 5) CSS styling 6) README+screenshots.",
        "mistake": "Using GET links for delete action; delete should be POST form to avoid accidental/crawler deletions.",
        "interview": {
          "q": "How does Flask template inheritance help?",
          "a": "base.html defines common layout; child templates extend it and fill blocks, avoiding repeated HTML."
        }
      },
      {
        "title": "REST API project",
        "definition": "Build a REST API for tasks or students with Flask: GET list, GET one, POST create with validation, PUT update, DELETE, JSON errors and status codes, SQLite backend. Features: pagination, search query param, simple API key check. Demonstrates backend industry skills.",
        "points": [
          "Resource routes with correct HTTP methods",
          "Validation returns 400 with error JSON",
          "Pagination: ?page=1&limit=10",
          "Test with curl/Postman collection"
        ],
        "code": "from flask import Flask, jsonify, request\napp = Flask(__name__)\ntasks = [{\"id\": 1, \"title\": \"Learn Flask\", \"done\": False}]\n\n@app.route(\"/api/tasks\", methods=[\"GET\"])\ndef list_tasks():\n    return jsonify(tasks)\n\n@app.route(\"/api/tasks\", methods=[\"POST\"])\ndef create_task():\n    data = request.get_json()\n    if not data or \"title\" not in data:\n        return jsonify({\"error\": \"title required\"}), 400\n    task = {\"id\": len(tasks)+1, \"title\": data[\"title\"], \"done\": False}\n    tasks.append(task)\n    return jsonify(task), 201\nprint(\"REST API skeleton ready\")",
        "output": "REST API skeleton ready\nGET /api/tasks returns JSON list",
        "exercise": "Build steps: 1) Resource design 2) CRUD routes 3) Validation+status codes 4) SQLite 5) Pagination/search 6) Postman tests+docs.",
        "mistake": "Returning 200 for every response including errors; clients need correct status codes to handle failures.",
        "interview": {
          "q": "How to document your API?",
          "a": "README with endpoint table, example requests/responses, or Swagger/OpenAPI spec."
        }
      },
      {
        "title": "Database-driven dashboard",
        "definition": "Build a dashboard showing KPIs and charts from database data: total students, average marks, category counts, recent records table, using Flask + SQLite + Chart.js. Features: filters by date/category, export CSV, auto-refresh data via API. Demonstrates data visualization and full-stack integration.",
        "points": [
          "KPI cards: totals, averages, counts",
          "Chart.js bar/line/pie from JSON API",
          "Filter controls update chart data",
          "Table of recent records with search"
        ],
        "code": "import sqlite3, json\ndef dashboard_data():\n    conn = sqlite3.connect(\":memory:\")\n    conn.execute(\"CREATE TABLE sales (month TEXT, amount INTEGER)\")\n    conn.executemany(\"INSERT INTO sales VALUES (?,?)\", [(\"Jan\", 12000), (\"Feb\", 15000), (\"Mar\", 11000)])\n    rows = conn.execute(\"SELECT month, amount FROM sales\").fetchall()\n    return {\"labels\": [r[0] for r in rows], \"values\": [r[1] for r in rows], \"total\": sum(r[1] for r in rows)}\n\nprint(json.dumps(dashboard_data()))",
        "output": "{\"labels\": [\"Jan\", \"Feb\", \"Mar\"], \"values\": [12000, 15000, 11000], \"total\": 38000}",
        "exercise": "Build steps: 1) Seed database 2) Aggregation queries 3) JSON API endpoint 4) KPI cards 5) Chart.js graphs 6) Filters+export.",
        "mistake": "Hardcoding chart values in HTML instead of fetching from database API, so dashboard never updates with real data.",
        "interview": {
          "q": "How does Chart.js get Python data?",
          "a": "Flask API returns JSON labels/values; JavaScript fetch loads it and passes to Chart constructor."
        }
      }
    ]
  }
];
