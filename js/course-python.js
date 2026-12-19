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
        "definition": "Installing Python means adding the interpreter and pip to your system so .py files can run from any terminal. On Windows you must tick 'Add python.exe to PATH' during setup. An editor like VS Code with the Python extension gives highlighting and debugging. Getting PATH and the editor interpreter right at the start prevents most beginner \"module not found\" confusion.",
        "points": [
          "Download only from python.org; choose a stable 3.x version",
          "Verify with python --version and pip --version",
          "On some systems the command is python3, not python",
          "Keep one editor and one terminal workflow to avoid confusion",
          "A virtual environment per project keeps each project's packages separate from the system Python"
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
        "title": "Variables",
        "definition": "A variable is a name that refers to a value stored in memory, created simply by assigning with the equals sign. Python needs no declaration and no type keyword, so x = 10 creates the variable x in one step. Names should describe the data, use lowercase with underscores, and cannot start with a digit or be a keyword like class. Reassigning a name points it at a new value; the old value is forgotten if nothing else refers to it.",
        "points": [
          "Assignment creates a variable: name = \"Asha\", marks = 92",
          "No type declaration: the type comes from the value assigned",
          "Naming style is snake_case: total_marks, student_name",
          "Names are case-sensitive: Marks and marks are different variables",
          "Multiple assignment works: a, b = 1, 2 and x = y = 0"
        ],
        "code": "student_name = \"Asha\"\nmarks = 92\nmarks = marks + 3\na, b = 10, 20\na, b = b, a\nprint(student_name, marks)\nprint(a, b)",
        "output": "Asha 95\n20 10",
        "exercise": "Store your name, course and semester in variables, swap two number variables without a third variable, and print everything.",
        "mistake": "Using a variable before assigning it, which raises NameError, or naming it 1marks, which is a syntax error.",
        "interview": {
          "q": "Do you declare variable types in Python?",
          "a": "No. Python is dynamically typed: the variable takes the type of the value assigned, and can later hold a value of another type."
        }
      },
      {
        "title": "Data Types",
        "definition": "A data type tells Python what kind of value something is and what operations make sense on it. The basic types are int for whole numbers, float for decimals, str for text, and bool for True or False. Collections include list, tuple, set and dict, and None means \"no value\". You can check any value with type(), and choosing the right type matters: \"5\" + \"5\" joins text, while 5 + 5 adds numbers.",
        "points": [
          "int: whole numbers, unlimited size; float: decimals like 3.14",
          "str: text in quotes; bool: True or False (note the capital letters)",
          "list is ordered and changeable; tuple is ordered and fixed; set holds unique items; dict holds key-value pairs",
          "None is the special \"nothing here\" value, checked with is None",
          "type(value) reports the type; isinstance(value, int) checks it safely"
        ],
        "code": "values = [42, 3.14, \"MCA\", True, None, [1, 2]]\nfor v in values:\n    print(v, type(v).__name__)\nprint(\"5\" + \"5\", 5 + 5)",
        "output": "42 int\n3.14 float\nMCA str\nTrue bool\nNone NoneType\n[1, 2] list\n55 10",
        "exercise": "Create one variable of each basic type and print its value with type(). Then show why \"10\" + 5 fails but int(\"10\") + 5 works.",
        "mistake": "Expecting True to be written true like JavaScript, or adding a string and a number without converting first.",
        "interview": {
          "q": "What is the difference between int and float division results?",
          "a": "In Python 3, / always gives a float (7 / 2 is 3.5), while // gives floor division (7 // 2 is 3)."
        }
      },
      {
        "title": "Input",
        "definition": "The input() function pauses the program, shows an optional prompt message, and returns whatever the user types as a string. Because it always returns text, numeric input must be converted with int() or float() before maths. Real programs also guard against bad input, because int(\"abc\") raises ValueError and crashes the program. In automated tests and scripts, input may come from files or arguments instead, but the conversion rule stays the same.",
        "points": [
          "input(\"Enter name: \") shows a prompt and returns a string",
          "Convert with int() or float() before arithmetic",
          "input().strip() removes accidental spaces; .split() reads several values",
          "map(int, input().split()) reads a line of numbers into values",
          "Wrap conversion in try/except to handle invalid typing gracefully"
        ],
        "code": "name = input(\"Enter your name: \")\nmarks = int(input(\"Enter marks: \"))\nprint(name, \"scored\", marks, \"-> next year target\", marks + 5)",
        "output": "If the user types Asha and 92: Asha scored 92 -> next year target 97",
        "exercise": "Take price and quantity as input, convert both, and print the total bill with GST added.",
        "mistake": "Forgetting int() conversion, so marks + 5 fails with TypeError because marks is still a string.",
        "interview": {
          "q": "What type does input() always return?",
          "a": "Always str, even if the user types digits. Convert explicitly with int() or float() when you need numbers."
        }
      },
      {
        "title": "Output",
        "definition": "The print() function displays values on the screen, converting them to text automatically. It can print several values separated by commas, which inserts spaces between them. The sep argument changes that separator and end changes what comes after, instead of the default newline. F-strings are the modern, readable way to build messages with values inside, and formatting like {price:.2f} controls decimal places.",
        "points": [
          "print(a, b) prints values separated by a space",
          "sep=\"-\" changes the separator; end=\"\" stays on the same line",
          "F-strings: f\"{name} scored {marks}\" inserts values into text",
          "Format numbers with {value:.2f} for two decimals, {value:,} for commas",
          "print() with no argument prints a blank line"
        ],
        "code": "name, marks, price = \"Asha\", 92, 499.5\nprint(name, marks)\nprint(f\"{name} scored {marks} marks\")\nprint(f\"Price: Rs {price:.2f}\")\nprint(\"A\", \"B\", \"C\", sep=\"-\", end=\"!\\n\")",
        "output": "Asha 92\nAsha scored 92 marks\nPrice: Rs 499.50\nA-B-C!",
        "exercise": "Print a small bill using f-strings: item, quantity, price per item and total formatted to two decimals.",
        "mistake": "Joining text and numbers with + without str() conversion, like \"Marks: \" + 92, which raises TypeError.",
        "interview": {
          "q": "Why are f-strings preferred over + joining and % formatting?",
          "a": "They are readable, fast, and support inline formatting, and they convert values to text automatically."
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
        "title": "Indexing",
        "definition": "Indexing means picking one item from a sequence such as a string, list or tuple using its position in square brackets. Positions start at 0, so the first item is index 0 and the last is len(sequence) - 1. Negative indexes count from the end: -1 is the last item, which saves calculating the length. Asking for a position outside the range raises IndexError.",
        "points": [
          "First item is index 0, second is 1, and so on",
          "Negative indexes: -1 last, -2 second last",
          "Works the same for strings, lists and tuples",
          "Out-of-range index raises IndexError",
          "Strings and tuples are immutable: indexing reads, but assignment fails"
        ],
        "code": "subjects = [\"CN\", \"DBMS\", \"Java\", \"OS\"]\nprint(subjects[0], subjects[2])\nprint(subjects[-1], subjects[-2])\nword = \"Python\"\nprint(word[0], word[-1])",
        "output": "CN Java\nOS Java\nP n",
        "exercise": "Print the first, middle and last character of your name using positive and negative indexes.",
        "mistake": "Using index len(subjects) for the last item; valid indexes stop at len(subjects) - 1.",
        "interview": {
          "q": "What does sequence[-1] give you?",
          "a": "The last item. Negative indexes count backwards from the end, so -1 is last and -len(sequence) is first."
        }
      },
      {
        "title": "Slicing",
        "definition": "Slicing extracts a part of a sequence using start, stop and step inside square brackets, written as sequence[start:stop:step]. The stop position is not included, which is the most important rule to remember. Leaving start or stop empty means \"from the beginning\" or \"to the end\", and a negative step walks backwards, which is how [::-1] reverses a sequence. Slicing never raises IndexError; out-of-range bounds are simply adjusted.",
        "points": [
          "seq[start:stop] includes start, excludes stop",
          "seq[:3] first three items; seq[2:] from index 2 to the end",
          "seq[::2] every second item; seq[::-1] reverses the sequence",
          "Slicing a list returns a new list; the original is unchanged",
          "Out-of-range slice bounds are clipped, no IndexError"
        ],
        "code": "nums = [10, 20, 30, 40, 50, 60]\nprint(nums[1:4])\nprint(nums[:3], nums[3:])\nprint(nums[::2])\nprint(nums[::-1])\nprint(\"Python\"[1:4])",
        "output": "[20, 30, 40]\n[10, 20, 30] [40, 50, 60]\n[10, 30, 50]\n[60, 50, 40, 30, 20, 10]\nyth",
        "exercise": "From the list of marks [55, 72, 88, 91, 64], print the first three, the last two, and the list reversed, using slices only.",
        "mistake": "Expecting nums[1:4] to include index 4; the stop index is always excluded, giving indexes 1, 2 and 3.",
        "interview": {
          "q": "How do you reverse a string or list with slicing?",
          "a": "Use [::-1]: empty start and stop with step -1 walks from the end to the beginning."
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
        "title": "List Comprehensions",
        "definition": "A list comprehension builds a new list in one readable line by describing what each item should be and where items come from. The pattern is [expression for item in iterable], with an optional if condition to filter items. It replaces a loop that creates an empty list and appends repeatedly. Comprehensions are faster and clearer for simple transforms, but if the logic needs several steps, a normal loop is better.",
        "points": [
          "Pattern: [expr for item in iterable if condition]",
          "The if part filters; the expression part transforms",
          "Nested loops work too: [x for row in grid for x in row]",
          "Equivalent loop with append gives the same result, just longer",
          "Keep it to one condition; complex logic belongs in a loop or function"
        ],
        "code": "marks = [45, 82, 67, 91, 38]\npassed = [m for m in marks if m >= 40]\ndoubled = [m * 2 for m in marks]\nsquares = [n * n for n in range(1, 6)]\nprint(passed)\nprint(doubled)\nprint(squares)",
        "output": "[45, 82, 67, 91]\n[90, 164, 134, 182, 76]\n[1, 4, 9, 16, 25]",
        "exercise": "From a list of names, build a list of names longer than 4 letters, converted to uppercase, in one comprehension.",
        "mistake": "Writing the condition before the for, or making a comprehension so nested that nobody can read it.",
        "interview": {
          "q": "When should you avoid a list comprehension?",
          "a": "When the logic is complex, has side effects like printing, or needs multiple statements — a plain loop is clearer then."
        }
      },
      {
        "title": "Dictionary Comprehensions",
        "definition": "A dictionary comprehension builds a dict in one line using the pattern {key_expr: value_expr for item in iterable}. It is ideal for turning two related lists into a mapping, transforming values, or inverting a dictionary. An optional if condition filters which pairs are included. If two items produce the same key, the later one overwrites the earlier, just like normal dict assignment.",
        "points": [
          "Pattern: {key: value for item in iterable if condition}",
          "zip() pairs two lists so one becomes keys and the other values",
          "Transform values: {k: v * 2 for k, v in prices.items()}",
          "Invert a dict: {v: k for k, v in d.items()} if values are unique",
          "Duplicate keys: the last value wins"
        ],
        "code": "subjects = [\"CN\", \"DBMS\", \"Java\"]\nmarks = [78, 88, 92]\nresult = {s: m for s, m in zip(subjects, marks)}\npassed = {s: m for s, m in result.items() if m >= 80}\nprint(result)\nprint(passed)\nprint({m: s for s, m in result.items()})",
        "output": "{'CN': 78, 'DBMS': 88, 'Java': 92}\n{'DBMS': 88, 'Java': 92}\n{78: 'CN', 88: 'DBMS', 92: 'Java'}",
        "exercise": "Given a price dict, build a new dict with 10% discount applied, keeping only items priced above 100 after discount.",
        "mistake": "Forgetting the colon between key and value, which creates a set comprehension instead of a dict.",
        "interview": {
          "q": "List comprehension vs dictionary comprehension syntax difference?",
          "a": "List uses [expr for ...]; dictionary uses {key: value for ...} with a colon separating key and value expressions."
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
        "definition": "A function is a reusable block of code defined with def, a name, brackets and an indented body. Defining only registers it; calling by name with brackets executes it. Functions avoid repetition and make programs modular. Keeping definition and call separate lets you reuse the same logic many times with different arguments.",
        "points": [
          "def name(): defines; name() calls",
          "Docstring in triple quotes documents the function",
          "Function must be defined before it is called",
          "Good names use verbs: calculate_total()",
          "Defining only registers the function; nothing inside runs until the function is called"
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
        "title": "Parameters",
        "definition": "Parameters are the names listed in a function definition; they are placeholders that receive values when the function is called. Inside the function they behave like local variables, and they disappear when the function returns. Python lets you mix kinds: normal positional parameters, parameters with defaults, and keyword-only parameters after a bare *. Giving parameters clear names makes calls readable, especially when arguments are passed by keyword.",
        "points": [
          "Parameters live in the definition: def area(length, width):",
          "They are local variables inside the function body",
          "A parameter without a default must receive a value in every call",
          "Parameters after * are keyword-only: def f(a, *, tax): needs tax=...",
          "Type hints like def area(length: float) document expected types"
        ],
        "code": "def area(length, width, unit=\"sq units\"):\n    return f\"{length * width} {unit}\"\n\nprint(area(5, 4))\nprint(area(5, 4, \"sq cm\"))",
        "output": "20 sq units\n20 sq cm",
        "exercise": "Define a function bill(price, qty, gst) with clear parameter names and call it twice with different values.",
        "mistake": "Naming parameters vaguely like a, b, c in real code, making keyword calls unreadable and error-prone.",
        "interview": {
          "q": "What is a keyword-only parameter?",
          "a": "A parameter after a bare * in the definition; callers must pass it by name, which prevents positional mix-ups."
        }
      },
      {
        "title": "Arguments",
        "definition": "Arguments are the actual values you pass in a function call, matched to parameters by position or by name. Positional arguments fill parameters in order, while keyword arguments use parameter names and can be given in any order. You can unpack a list into positional arguments with * and a dict into keyword arguments with **. Passing the wrong number of arguments, or the same parameter twice, raises TypeError immediately.",
        "points": [
          "Positional: area(5, 4) matches by order",
          "Keyword: area(width=4, length=5) matches by name, any order",
          "Mixing is allowed, but positional arguments must come first",
          "*list unpacks into positional arguments; **dict into keyword arguments",
          "Wrong count or duplicate value raises TypeError"
        ],
        "code": "def introduce(name, course, semester):\n    return f\"{name} - {course} Sem {semester}\"\n\nprint(introduce(\"Asha\", \"MCA\", 1))\nprint(introduce(semester=1, name=\"Ravi\", course=\"MCA\"))\ndata = [\"Meena\", \"MCA\", 2]\nprint(introduce(*data))\nprint(introduce(**{\"name\": \"Kiran\", \"course\": \"MCA\", \"semester\": 1}))",
        "output": "Asha - MCA Sem 1\nRavi - MCA Sem 1\nMeena - MCA Sem 2\nKiran - MCA Sem 1",
        "exercise": "Call a three-parameter function four ways: positional, keyword, unpacked list, and unpacked dict.",
        "mistake": "Putting a keyword argument before a positional one, like f(name=\"Asha\", \"MCA\"), which is a syntax error.",
        "interview": {
          "q": "Parameters vs arguments: what is the difference?",
          "a": "Parameters are the names in the function definition. Arguments are the actual values supplied in a call."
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
        "title": "Default Arguments",
        "definition": "A default argument value is written in the function definition and is used when the caller does not pass that argument. Defaults make functions flexible: common cases need fewer arguments, special cases can override. Parameters with defaults must come after parameters without defaults. One famous trap: never use a mutable default like [] or {}, because the same object is shared across all calls; use None and create the object inside instead.",
        "points": [
          "def greet(name=\"Guest\"): works with or without an argument",
          "Defaults are evaluated once, when the function is defined",
          "Non-default parameters cannot follow default parameters",
          "Mutable default trap: def add(item, box=[]) shares one list forever",
          "Safe pattern: def add(item, box=None): create [] inside if box is None"
        ],
        "code": "def greet(name=\"Guest\", greeting=\"Hello\"):\n    return f\"{greeting}, {name}!\"\n\nprint(greet())\nprint(greet(\"Asha\"))\nprint(greet(\"Ravi\", \"Welcome\"))\n\ndef add_task(task, tasks=None):\n    if tasks is None:\n        tasks = []\n    tasks.append(task)\n    return tasks\n\nprint(add_task(\"Revise\"), add_task(\"Practice\"))",
        "output": "Hello, Guest!\nHello, Asha!\nWelcome, Ravi!\n['Revise'] ['Practice']",
        "exercise": "Write a discount(price, percent=10) function and call it with and without the percent argument.",
        "mistake": "Using def f(items=[]) as a default; the list keeps growing across calls because it is created only once.",
        "interview": {
          "q": "Why is a mutable default argument dangerous?",
          "a": "The default object is created once at definition time and shared by every call, so changes leak between calls."
        }
      },
      {
        "title": "Keyword Arguments",
        "definition": "Keyword arguments pass values by parameter name, written as name=value in the call. They make calls self-explanatory when a function has several options, and they let you skip defaulted parameters in the middle. Order does not matter for keyword arguments, but they must come after any positional arguments. Misspelling a parameter name raises TypeError, which actually helps catch mistakes early.",
        "points": [
          "Call by name: connect(host=\"localhost\", port=5432)",
          "Order is free among keyword arguments",
          "You can set only the options you care about; others keep defaults",
          "Positional arguments must come before keyword arguments",
          "Unknown or repeated keyword raises TypeError"
        ],
        "code": "def connect(host=\"localhost\", port=5432, timeout=30):\n    return f\"Connecting to {host}:{port} (timeout {timeout}s)\"\n\nprint(connect())\nprint(connect(port=3306))\nprint(connect(timeout=5, host=\"db.example.com\"))",
        "output": "Connecting to localhost:5432 (timeout 30s)\nConnecting to localhost:3306 (timeout 30s)\nConnecting to db.example.com:5432 (timeout 5s)",
        "exercise": "Define a send_email(to, subject=\"No subject\", priority=\"normal\") function and call it setting only priority by keyword.",
        "mistake": "Passing the same parameter positionally and by keyword, like connect(\"h\", host=\"x\"), which raises TypeError.",
        "interview": {
          "q": "Why use keyword arguments instead of positional?",
          "a": "Readability and safety: names show what each value means, order mistakes disappear, and defaults can be skipped selectively."
        }
      },
      {
        "title": "*args",
        "definition": "*args lets a function accept any number of positional arguments, collecting them into a tuple named args. It is used when you cannot know in advance how many values will come, such as a sum or average of any count of numbers. The name args is a convention; the star is what matters, and *numbers works too. Regular parameters can come before *args and receive the first values normally.",
        "points": [
          "def total(*args): args is a tuple of all positional arguments",
          "Zero arguments is allowed: args is then an empty tuple",
          "Named parameters before *args take the first values",
          "Callers can unpack a list into it: total(*[1, 2, 3])",
          "The name is convention; *values or *numbers mean the same"
        ],
        "code": "def total(*args):\n    return sum(args)\n\ndef describe(subject, *marks):\n    return f\"{subject}: {len(marks)} tests, best {max(marks)}\"\n\nprint(total(10, 20, 30))\nprint(total())\nprint(describe(\"Java\", 78, 92, 85))",
        "output": "60\n0\nJava: 3 tests, best 92",
        "exercise": "Write an average(*args) function that returns 0 for no arguments, and test it with 0, 2 and 5 numbers.",
        "mistake": "Trying to modify args like a list; it is a tuple, so convert with list(args) if you must change it.",
        "interview": {
          "q": "What type is args inside the function?",
          "a": "A tuple containing all extra positional arguments, in the order they were passed."
        }
      },
      {
        "title": "**kwargs",
        "definition": "**kwargs lets a function accept any number of keyword arguments, collecting them into a dictionary named kwargs. It is perfect for flexible options, such as building a profile or configuring a connection where callers pass only the settings they need. Keys are always strings, matching the names used in the call. Combined with *args, a function can accept anything, which is how decorators forward arguments.",
        "points": [
          "def profile(**kwargs): kwargs is a dict of name=value pairs",
          "Keys are strings; access with kwargs[\"city\"] or kwargs.get(\"city\")",
          "Use .get(key, default) for optional settings",
          "Callers can unpack a dict into it: profile(**{\"name\": \"Asha\"})",
          "Order in a definition: normal params, *args, keyword-only, **kwargs"
        ],
        "code": "def profile(name, **kwargs):\n    details = \", \".join(f\"{k}={v}\" for k, v in kwargs.items())\n    return f\"{name} ({details})\" if details else name\n\nprint(profile(\"Asha\"))\nprint(profile(\"Ravi\", course=\"MCA\", semester=1, city=\"Delhi\"))",
        "output": "Asha\nRavi (course=MCA, semester=1, city=Delhi)",
        "exercise": "Write a build_url(base, **params) function that joins keyword arguments into a query string like ?page=2&sort=name.",
        "mistake": "Expecting **kwargs to accept positional values; extra positional arguments without *args raise TypeError.",
        "interview": {
          "q": "*args vs **kwargs difference?",
          "a": "*args collects extra positional arguments into a tuple. **kwargs collects extra keyword arguments into a dict."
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
        "title": "Modules",
        "definition": "A module is a single Python file containing functions, classes and variables that other files can reuse through import. Python ships with a huge standard library of modules such as math, random, os and json, so you rarely start from zero. You can import the whole module, import specific names with from module import name, or give it a short alias with as. Code under if __name__ == \"__main__\": runs only when the file is executed directly, not when imported.",
        "points": [
          "import math, then math.sqrt(16); or from math import sqrt",
          "import numpy as np style alias keeps long names short",
          "Your own .py file is a module: save helpers.py, then import helpers",
          "if __name__ == \"__main__\": guards demo/test code from running on import",
          "Avoid from module import * — it hides where names came from"
        ],
        "code": "import math\nfrom random import randint\n\nprint(math.sqrt(144), math.pi)\nprint(randint(1, 6))  # a dice roll: 1 to 6",
        "output": "12.0 3.141592653589793\n(any number from 1 to 6)",
        "exercise": "Create a helpers.py module with a percentage function, import it in main.py, and use it. Add a __main__ guard demo in helpers.py.",
        "mistake": "Naming your file math.py or random.py, which shadows the standard library module and breaks imports.",
        "interview": {
          "q": "What does if __name__ == \"__main__\": do?",
          "a": "It runs the block only when the file is executed directly. When the file is imported as a module, __name__ is the module name, so the block is skipped."
        }
      },
      {
        "title": "Packages",
        "definition": "A package is a folder of related modules grouped together, traditionally marked by an __init__.py file. Packages let large projects stay organised: for example, a shop package can contain products.py, orders.py and payments.py. You import from them with dotted paths like from shop.orders import create_order. Installed third-party libraries are packages too, which is why pip installs folders into site-packages.",
        "points": [
          "A package is a directory of modules, usually with __init__.py",
          "Dotted imports: from package.module import name",
          "Relative imports inside a package: from . import helpers",
          "__init__.py can expose a clean public API for the package",
          "pip-installed libraries like flask and requests are packages"
        ],
        "code": "# Project layout:\n# shop/\n#   __init__.py\n#   products.py   (defines list_products)\n#   orders.py     (defines create_order)\n#\n# Usage in main.py:\n# from shop.products import list_products\n# from shop import orders\nprint(\"Package = folder of modules, imported with dotted paths\")",
        "output": "Package = folder of modules, imported with dotted paths",
        "exercise": "Organise a student project into a package with students.py and marks.py modules, then import one function from each in main.py.",
        "mistake": "Forgetting __init__.py in older setups, or running a module inside a package directly and breaking relative imports.",
        "interview": {
          "q": "Module vs package difference?",
          "a": "A module is one .py file. A package is a directory containing modules (and possibly sub-packages), imported with dotted names."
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
        "title": "Classes",
        "definition": "A class is a blueprint that defines what data and behaviour things of that kind will have. You define it once with the class keyword, describing attributes and methods, and then create as many objects from it as you need. The __init__ method runs automatically for each new object and sets up its starting data. Classes are how Python models real things like Student, Account or Product in object-oriented programs.",
        "points": [
          "class Student: starts a blueprint; methods are functions inside it",
          "__init__(self, ...) is the constructor, run for every new object",
          "self refers to the particular object being created or used",
          "Class names use PascalCase: Student, BankAccount",
          "A class itself holds shared class attributes and method definitions"
        ],
        "code": "class Student:\n    def __init__(self, name, marks):\n        self.name = name\n        self.marks = marks\n\n    def grade(self):\n        return \"A\" if self.marks >= 90 else \"B\"\n\ns1 = Student(\"Asha\", 92)\nprint(s1.name, s1.grade())",
        "output": "Asha A",
        "exercise": "Define a Book class with title, author and price, plus a method that returns a formatted description.",
        "mistake": "Forgetting self as the first parameter of methods, which raises TypeError when the method is called.",
        "interview": {
          "q": "What is a class in simple words?",
          "a": "A blueprint or template. It defines the attributes and methods that objects created from it will have."
        }
      },
      {
        "title": "Objects",
        "definition": "An object is a concrete instance created from a class, with its own copy of the instance data. Calling the class like Student(\"Asha\", 92) creates one object; calling it again creates a separate object that does not share instance attributes. You read data and call methods through dot notation, such as s1.marks and s1.grade(). In Python everything is an object, including numbers, strings and functions.",
        "points": [
          "Object = instance: s1 = Student(\"Asha\", 92)",
          "Each object has its own instance attribute values",
          "Dot notation accesses data and methods: s1.marks, s1.grade()",
          "isinstance(s1, Student) checks an object's class",
          "Changing one object never changes another object's instance data"
        ],
        "code": "class Student:\n    def __init__(self, name, marks):\n        self.name = name\n        self.marks = marks\n\ns1 = Student(\"Asha\", 92)\ns2 = Student(\"Ravi\", 75)\ns1.marks = 95\nprint(s1.name, s1.marks)\nprint(s2.name, s2.marks)\nprint(isinstance(s1, Student))",
        "output": "Asha 95\nRavi 75\nTrue",
        "exercise": "Create three Student objects, store them in a list, and print the name of the student with the highest marks.",
        "mistake": "Thinking objects share instance data, or calling methods on the class without an object when they need self.",
        "interview": {
          "q": "Class vs object difference?",
          "a": "The class is the blueprint defined once. Objects are the individual instances created from it, each with its own data."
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
        "title": "Instance Variables",
        "definition": "Instance variables belong to one particular object and are usually created inside __init__ using self, such as self.name and self.marks. Every object gets its own separate copy, so changing one student's marks never affects another student. They hold the data that makes each object different. You can also add a new instance variable later with obj.new_attr = value, though defining all of them in __init__ is cleaner.",
        "points": [
          "Created with self.x inside __init__ (or any method)",
          "Each object has its own copy with its own value",
          "Accessed through the object: s1.marks",
          "Changing one object's variable does not affect others",
          "Define them all in __init__ so every object has the same shape"
        ],
        "code": "class Student:\n    def __init__(self, name, marks):\n        self.name = name\n        self.marks = marks\n\ns1 = Student(\"Asha\", 92)\ns2 = Student(\"Ravi\", 75)\ns1.marks += 3\nprint(s1.name, s1.marks)\nprint(s2.name, s2.marks)",
        "output": "Asha 95\nRavi 75",
        "exercise": "Create a BankAccount class with instance variables holder and balance; deposit into one account and show the other is unchanged.",
        "mistake": "Forgetting self. when assigning in __init__, creating a local variable that vanishes instead of object data.",
        "interview": {
          "q": "Where are instance variables stored?",
          "a": "In each object's own __dict__, separate from every other object of the same class."
        }
      },
      {
        "title": "Class Variables",
        "definition": "Class variables are defined directly inside the class body, outside any method, and are shared by the class and all its objects. They suit data common to everyone, such as a college name, a tax rate, or a counter of how many objects were created. Reading through an object works, but assigning through an object creates a separate instance variable that shadows the class one. To change the shared value for everyone, assign through the class name.",
        "points": [
          "Defined in the class body: college = \"ABC Institute\"",
          "One shared copy for the class and all objects",
          "Read via object or class: s1.college, Student.college",
          "Assign via the class to change it for all: Student.college = \"...\"",
          "Assigning via an object shadows it with an instance variable instead"
        ],
        "code": "class Student:\n    college = \"ABC Institute\"\n    count = 0\n\n    def __init__(self, name):\n        self.name = name\n        Student.count += 1\n\ns1 = Student(\"Asha\")\ns2 = Student(\"Ravi\")\nprint(s1.college, s2.college)\nprint(\"Total students:\", Student.count)\nStudent.college = \"XYZ Institute\"\nprint(s1.college, s2.college)",
        "output": "ABC Institute ABC Institute\nTotal students: 2\nXYZ Institute XYZ Institute",
        "exercise": "Add a class variable interest_rate to BankAccount, create two accounts, change the rate via the class, and show both see the new rate.",
        "mistake": "Using a mutable class variable like students = [] and appending through objects, so all objects share one list unexpectedly.",
        "interview": {
          "q": "Instance variable vs class variable?",
          "a": "Instance variables are per-object copies set with self. Class variables are one shared value defined in the class body."
        }
      },
      {
        "title": "Instance class and static methods",
        "definition": "Instance methods take self and work on object data. Class methods take cls with @classmethod and work on class data, often as alternative constructors. Static methods with @staticmethod take neither and are utility functions grouped in the class. The three kinds differ only in their first argument: self, cls, or nothing at all.",
        "points": [
          "Instance: def show(self)",
          "Class: @classmethod def from_string(cls, text)",
          "Static: @staticmethod def is_valid(x)",
          "Call static/class methods via class name",
          "Choose by what data the method needs: instance data, class data, or neither"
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
        "definition": "Syntax errors are caught before execution, while exceptions occur at runtime like dividing by zero or missing keys. Common exceptions: ValueError, TypeError, IndexError, KeyError, FileNotFoundError, ZeroDivisionError. The traceback shows where and why the program failed. That timing difference is why try/except can catch exceptions but never syntax errors in the same file.",
        "points": [
          "SyntaxError: code structure is wrong",
          "Runtime exception can be handled with try-except",
          "Exception hierarchy: most inherit from Exception",
          "Read last traceback line first for error type",
          "Syntax errors stop the program before it starts; exceptions happen while it runs and can be handled"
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
        "definition": "try holds risky code, except handles specific failures, else runs only if no exception occurred, and finally always runs for cleanup like closing files. Multiple except blocks handle different errors differently. Order matters: specific exceptions before general ones. Together the four blocks cover the full story: try the risky code, handle failures, run success code, and always clean up.",
        "points": [
          "try: risky code",
          "except ValueError: handle that type",
          "else: success-only code",
          "finally: cleanup, runs even after return",
          "Order matters: except blocks are checked top to bottom, so put specific exceptions before general ones"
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
        "title": "File Reading",
        "definition": "File reading loads data saved in a file into your program. You open the file in read mode \"r\" and use read() for the whole content, readline() for one line, or simply loop over the file line by line, which is memory-friendly for big files. The with statement is the right way to open files because it closes them automatically, even if an error occurs. Text files need an encoding, usually utf-8.",
        "points": [
          "with open(\"data.txt\", \"r\", encoding=\"utf-8\") as f: is the standard pattern",
          "f.read() whole file, f.readlines() list of lines, or for line in f",
          "line.strip() removes the trailing newline from each line",
          "Opening a missing file in \"r\" mode raises FileNotFoundError",
          "Mode \"rb\" reads bytes for images and other binary files"
        ],
        "code": "# First create a small file to read\nwith open(\"students.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"Asha,92\\nRavi,75\\nMeena,88\\n\")\n\nwith open(\"students.txt\", \"r\", encoding=\"utf-8\") as f:\n    for line in f:\n        name, marks = line.strip().split(\",\")\n        print(name, \"scored\", marks)",
        "output": "Asha scored 92\nRavi scored 75\nMeena scored 88",
        "exercise": "Read a marks file, convert marks to int, and print the average and the topper.",
        "mistake": "Forgetting strip(), so values keep \"\\n\" and int conversion or comparisons behave strangely.",
        "interview": {
          "q": "Why use with open(...) instead of open() and close()?",
          "a": "The with block guarantees the file is closed when the block ends, even if an exception happens inside."
        }
      },
      {
        "title": "File Writing",
        "definition": "File writing saves program data into a file so it survives after the program ends. Mode \"w\" creates the file or erases its old content, while mode \"a\" appends to the end without deleting. You write text with write(), remembering to add your own newline characters, or writelines() for a list of strings. Always use the with statement so the file is flushed and closed properly.",
        "points": [
          "\"w\" overwrites from scratch; \"a\" appends; \"x\" fails if file exists",
          "f.write(text) writes exactly what you give, no automatic newline",
          "Add \"\\n\" yourself at the end of each line",
          "writelines(list_of_strings) writes many lines at once",
          "Writing numbers needs str() or an f-string first"
        ],
        "code": "students = [(\"Asha\", 92), (\"Ravi\", 75)]\nwith open(\"report.txt\", \"w\", encoding=\"utf-8\") as f:\n    for name, marks in students:\n        f.write(f\"{name}: {marks}\\n\")\n\nwith open(\"report.txt\", \"a\", encoding=\"utf-8\") as f:\n    f.write(\"Meena: 88\\n\")\n\nwith open(\"report.txt\", encoding=\"utf-8\") as f:\n    print(f.read(), end=\"\")",
        "output": "Asha: 92\nRavi: 75\nMeena: 88",
        "exercise": "Write your five subjects and marks to a file, then append a total line using append mode, and print the file.",
        "mistake": "Opening with \"w\" when you meant to keep old data — \"w\" erases the file immediately, before you write anything.",
        "interview": {
          "q": "\"w\" vs \"a\" mode difference?",
          "a": "\"w\" truncates the file to empty and writes fresh. \"a\" keeps existing content and writes at the end."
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
        "title": "CSV Handling",
        "definition": "CSV is a plain-text table format where each line is a row and commas separate the columns, used by Excel and data exports. Python's csv module reads and writes it correctly, handling quoted fields that themselves contain commas. csv.DictReader gives each row as a dictionary keyed by the header names, which is much easier than remembering column positions. Always open CSV files with newline=\"\" as the documentation requires.",
        "points": [
          "import csv; csv.reader(f) gives rows as lists",
          "csv.DictReader(f) gives rows as dicts using the header row",
          "csv.writer(f).writerow([...]) writes one row; DictWriter writes dicts",
          "Open with newline=\"\" and encoding=\"utf-8\"",
          "All values read from CSV are strings; convert numbers yourself"
        ],
        "code": "import csv, io\n\ndata = \"name,marks\\nAsha,92\\nRavi,75\\n\"\nrows = list(csv.DictReader(io.StringIO(data)))\nfor row in rows:\n    print(row[\"name\"], int(row[\"marks\"]))\n\nout = io.StringIO()\nwriter = csv.writer(out)\nwriter.writerow([\"name\", \"marks\"])\nwriter.writerow([\"Meena\", 88])\nprint(out.getvalue(), end=\"\")",
        "output": "Asha 92\nRavi 75\nname,marks\nMeena,88",
        "exercise": "Write three students to a CSV file with DictWriter, read it back with DictReader, and print the average marks.",
        "mistake": "Splitting lines on commas manually with split(\",\"), which breaks when a field contains a quoted comma.",
        "interview": {
          "q": "Why use csv.DictReader instead of csv.reader?",
          "a": "Rows become dictionaries keyed by header names, so code reads row[\"marks\"] instead of fragile numeric indexes."
        }
      },
      {
        "title": "JSON Handling",
        "definition": "JSON is a text format for structured data — objects, arrays, strings, numbers, booleans and null — used by almost every web API. Python's json module converts between JSON text and Python objects: json.loads() parses text into dicts and lists, and json.dumps() turns Python data back into JSON text. For files, json.load() and json.dump() do the same with file objects. Python dicts, lists, strings, numbers, True/False and None map neatly to JSON types.",
        "points": [
          "json.loads(text) parses JSON text into Python objects",
          "json.dumps(obj) creates JSON text; indent=2 makes it readable",
          "json.load(f) and json.dump(obj, f) work directly with files",
          "True/False/None become true/false/null in JSON",
          "Tuples become arrays; dict keys must be strings in JSON"
        ],
        "code": "import json\n\nstudent = {\"name\": \"Asha\", \"marks\": [92, 88], \"passed\": True}\ntext = json.dumps(student, indent=2)\nprint(text)\n\ndata = json.loads('{\"city\": \"Delhi\", \"temp\": 41}')\nprint(data[\"city\"], data[\"temp\"])",
        "output": "{\n  \"name\": \"Asha\",\n  \"marks\": [\n    92,\n    88\n  ],\n  \"passed\": true\n}\nDelhi 41",
        "exercise": "Save a student dict to a JSON file with json.dump, load it back, add a new subject mark, and save again.",
        "mistake": "Using single quotes in JSON text; JSON requires double quotes, so json.loads fails on Python-style dict text.",
        "interview": {
          "q": "json.load vs json.loads difference?",
          "a": "json.load reads from a file object. json.loads (load string) parses JSON text already in a string."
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
        "title": "Iterators",
        "definition": "An iterator is an object that gives values one at a time when you ask with next(), remembering where it stopped. Lists, strings and dicts are iterable, and iter() turns them into an iterator; a for loop does this automatically behind the scenes. When no values remain, next() raises StopIteration, which is how loops know to finish. Iterators are lazy and one-way: once consumed, they cannot restart.",
        "points": [
          "iter(iterable) creates an iterator; next(it) gets each value",
          "StopIteration signals the end; for loops catch it silently",
          "next(it, default) returns default instead of raising at the end",
          "An iterator can be consumed only once",
          "Iterable vs iterator: a list is iterable; iter(list) is the iterator"
        ],
        "code": "subjects = [\"CN\", \"DBMS\", \"Java\"]\nit = iter(subjects)\nprint(next(it))\nprint(next(it))\nprint(next(it))\nprint(next(it, \"Done\"))",
        "output": "CN\nDBMS\nJava\nDone",
        "exercise": "Create an iterator over your subjects, pull two values with next(), then loop over the rest and observe only the remaining items print.",
        "mistake": "Trying to loop over an iterator a second time and getting nothing, because it was already exhausted.",
        "interview": {
          "q": "Iterable vs iterator difference?",
          "a": "An iterable can produce an iterator (list, str, dict). An iterator is the object that actually yields values one by one via next()."
        }
      },
      {
        "title": "Generators",
        "definition": "A generator is a function that uses yield instead of return, producing values one at a time and pausing between them. Each next() call resumes the function exactly where it paused, with all local variables intact. Because values are made on demand, generators can represent huge or even infinite sequences without using much memory. Generator expressions like (n*n for n in range(10)) are the one-line version.",
        "points": [
          "yield pauses the function and sends out one value",
          "State is preserved between next() calls",
          "Lazy: values are computed only when requested, saving memory",
          "Generator expression: (expr for item in iterable) with round brackets",
          "A generator is an iterator: it works in for loops and next()"
        ],
        "code": "def countdown(n):\n    while n > 0:\n        yield n\n        n -= 1\n\nprint(list(countdown(5)))\n\nsquares = (n * n for n in range(1, 6))\nprint(sum(squares))",
        "output": "[5, 4, 3, 2, 1]\n55",
        "exercise": "Write a generator that yields even numbers up to a limit, and another that yields Fibonacci numbers; print the first 8 of each.",
        "mistake": "Using return inside a generator expecting it to yield a final value; return simply ends the generator.",
        "interview": {
          "q": "Why use a generator instead of returning a list?",
          "a": "Memory and speed: values are produced lazily one at a time, so huge or infinite sequences work without building a big list."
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
        "title": "itertools",
        "definition": "The itertools module provides fast, memory-efficient building blocks for working with iterators. count() makes an endless counter, cycle() repeats a sequence, and chain() joins several iterables into one stream. Combinations and permutations generate selections and orderings, which is useful in testing and maths problems. Because everything is lazy, you combine these tools and only pull the values you actually need, often with islice().",
        "points": [
          "count(start, step) counts forever; pair with islice to stop",
          "cycle(iterable) repeats it endlessly",
          "chain(a, b) streams items from several iterables in order",
          "combinations(items, r) and permutations(items, r) generate selections",
          "groupby() groups consecutive items sharing a key (sort first)"
        ],
        "code": "from itertools import count, islice, chain, combinations\n\nprint(list(islice(count(10, 5), 4)))\nprint(list(chain([1, 2], \"ab\", (9,))))\nprint(list(combinations([\"A\", \"B\", \"C\"], 2)))",
        "output": "[10, 15, 20, 25]\n[1, 2, 'a', 'b', 9]\n[('A', 'B'), ('A', 'C'), ('B', 'C')]",
        "exercise": "Use combinations to list all pairs of your five subjects, and chain to merge three mark lists into one stream.",
        "mistake": "Converting an infinite iterator like count() directly to a list, which never finishes and hangs the program.",
        "interview": {
          "q": "What does itertools.chain do?",
          "a": "It treats several iterables as one continuous stream, yielding items from each in turn without building a combined list."
        }
      },
      {
        "title": "functools",
        "definition": "The functools module provides tools for working with functions themselves. reduce() folds a sequence into one value by repeatedly applying a two-argument function. lru_cache() memoizes function results, which makes recursive functions like Fibonacci dramatically faster. partial() creates a new function with some arguments pre-filled, and wraps() preserves a wrapped function's name and docstring inside decorators.",
        "points": [
          "reduce(func, iterable) folds values into a single result",
          "@lru_cache remembers results for repeated arguments",
          "partial(func, arg) pre-fills arguments to make a specialised function",
          "@wraps(original) keeps name/docstring in decorators",
          "total_ordering fills in comparison methods from __eq__ and __lt__"
        ],
        "code": "from functools import reduce, lru_cache, partial\n\nprint(reduce(lambda a, b: a * b, [1, 2, 3, 4]))\n\n@lru_cache(maxsize=None)\ndef fib(n):\n    return n if n < 2 else fib(n - 1) + fib(n - 2)\n\nprint(fib(30))\n\npower_of_two = partial(pow, 2)\nprint(power_of_two(10))",
        "output": "24\n832040\n1024",
        "exercise": "Use reduce to find the product of marks, lru_cache to speed a recursive factorial, and partial to make a gst18(price) helper.",
        "mistake": "Using reduce for simple sums where sum() is clearer, or caching a function whose result depends on changing external state.",
        "interview": {
          "q": "What does lru_cache do?",
          "a": "It stores results for arguments already seen and returns them instantly on repeat calls, trading memory for speed."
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
        "definition": "sqlite3 module in standard library connects Python to SQLite file database without server setup. Steps: connect, create cursor, execute SQL, commit changes, close. Parameterized queries with ? placeholders prevent SQL injection. SQLite needs no server, which makes it perfect for learning and small applications before moving to bigger databases.",
        "points": [
          "sqlite3.connect('app.db') creates file if missing",
          "cursor.execute(sql, params) runs query",
          "commit() saves INSERT/UPDATE/DELETE",
          "Use ? placeholders, never f-string SQL with user input",
          "Always use parameterised queries with ? placeholders instead of formatting SQL strings"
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
        "title": "Flask Routing",
        "definition": "Routing in Flask connects a URL path to the Python function that should handle it, using the @app.route decorator. When a browser requests that URL, Flask calls the matching function and sends back its return value as the response. Routes can capture parts of the URL, like /student/<name>, and pass them as arguments, with converters such as <int:id> to enforce types. The methods argument controls which HTTP methods, such as GET or POST, a route accepts.",
        "points": [
          "@app.route(\"/\") maps the home URL to the function below it",
          "Dynamic parts: @app.route(\"/student/<name>\") passes name as an argument",
          "Converters: <int:id>, <float:price>, <path:rest>",
          "methods=[\"GET\", \"POST\"] allows form submissions to the same route",
          "url_for(\"function_name\") builds URLs safely instead of hardcoding"
        ],
        "code": "from flask import Flask\n\napp = Flask(__name__)\n\n@app.route(\"/\")\ndef home():\n    return \"Welcome to MCA Study Wala\"\n\n@app.route(\"/student/<name>\")\ndef student(name):\n    return f\"Profile of {name}\"\n\n@app.route(\"/marks/<int:score>\")\ndef marks(score):\n    return \"Pass\" if score >= 40 else \"Fail\"\n\nif __name__ == \"__main__\":\n    app.run(debug=True)",
        "output": "Visiting / shows \"Welcome to MCA Study Wala\", /student/Asha shows \"Profile of Asha\", and /marks/92 shows \"Pass\".",
        "exercise": "Create routes for /, /about and /subject/<name> in a small Flask app and test each URL in the browser.",
        "mistake": "Forgetting the leading slash in a route, or naming two view functions the same, which Flask rejects.",
        "interview": {
          "q": "What does <int:id> in a route do?",
          "a": "It captures that URL part, converts it to an int, and only matches if the text is a valid integer; otherwise Flask returns 404."
        }
      },
      {
        "title": "Flask Templates",
        "definition": "Templates are HTML files with placeholders that Flask fills with data using the Jinja2 engine, keeping design separate from Python logic. render_template(\"index.html\", name=name) loads a file from the templates folder and passes variables into it. Inside the template, {{ name }} prints a value, and {% for %} and {% if %} provide loops and conditions. Template inheritance with {% extends \"base.html\" %} lets every page share one common layout.",
        "points": [
          "Templates live in a templates/ folder next to your app",
          "render_template(\"page.html\", key=value) passes data in",
          "{{ variable }} prints; {% if %} / {% for %} control flow",
          "{% extends \"base.html\" %} plus {% block %} shares layout across pages",
          "Jinja auto-escapes HTML in variables, protecting against XSS"
        ],
        "code": "# app.py\nfrom flask import Flask, render_template\n\napp = Flask(__name__)\n\n@app.route(\"/result\")\ndef result():\n    student = {\"name\": \"Asha\", \"marks\": 92}\n    return render_template(\"result.html\", student=student)\n\n# templates/result.html\n# <h1>{{ student.name }}</h1>\n# <p>Marks: {{ student.marks }}</p>\n# {% if student.marks >= 40 %}<p>Pass</p>{% endif %}",
        "output": "Visiting /result shows a page with heading \"Asha\", \"Marks: 92\" and \"Pass\".",
        "exercise": "Build a subjects page: pass a list of subjects from the route and loop over it in the template with {% for %}.",
        "mistake": "Putting templates in the project root instead of a templates/ folder, so Flask raises TemplateNotFound.",
        "interview": {
          "q": "Why use templates instead of returning HTML strings from routes?",
          "a": "Separation of concerns: designers edit HTML, logic stays in Python, layouts are shared, and escaping is handled automatically."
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
        "definition": "pip installs packages from PyPI: pip install flask, pip list shows installed, pip freeze > requirements.txt records versions for reproducibility. Pin versions for stable deployment. Use pip install -r requirements.txt to recreate environment elsewhere. pip is the installer; package management is the wider discipline of versions, environments and reproducibility.",
        "points": [
          "pip install package==version pins version",
          "requirements.txt lists dependencies",
          "pip uninstall removes package",
          "Upgrade carefully: pip install --upgrade pkg",
          "requirements.txt records exact versions so the same environment can be recreated anywhere"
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
        "title": "Unit Testing with unittest",
        "definition": "unittest is Python's built-in testing framework, inspired by Java's JUnit. Tests are written as methods inside a class that inherits from unittest.TestCase, using assertion methods like assertEqual and assertRaises. setUp() runs before each test to prepare fresh data, and tearDown() cleans up after. You run everything with python -m unittest, and no installation is needed because it ships with Python.",
        "points": [
          "Class inherits unittest.TestCase; test methods start with test_",
          "Assertions: assertEqual, assertTrue, assertIn, assertRaises",
          "setUp() prepares state before each test; tearDown() cleans up",
          "Run with: python -m unittest test_module.py",
          "Built into Python: nothing to install"
        ],
        "code": "import unittest\n\ndef add(a, b):\n    return a + b\n\nclass TestAdd(unittest.TestCase):\n    def test_positive(self):\n        self.assertEqual(add(2, 3), 5)\n\n    def test_negative(self):\n        self.assertEqual(add(-1, 1), 0)\n\nif __name__ == \"__main__\":\n    unittest.main(verbosity=2)",
        "output": "test_negative ... ok\ntest_positive ... ok\nRan 2 tests in 0.001s\nOK",
        "exercise": "Write unittest tests for a percentage(marks, total) function, including the zero-total edge case with assertRaises.",
        "mistake": "Naming test methods without the test_ prefix, so unittest silently never runs them.",
        "interview": {
          "q": "What is setUp() in unittest?",
          "a": "A method run before every test method, used to create fresh objects or data so tests do not affect each other."
        }
      },
      {
        "title": "Unit Testing with pytest",
        "definition": "pytest is the most popular external testing framework for Python, loved for its simplicity. Tests are plain functions starting with test_, and you check results with the normal assert statement instead of special assertion methods. When an assert fails, pytest shows the actual values involved, making debugging fast. Fixtures provide shared setup, parametrize runs one test with many inputs, and it can also run existing unittest tests unchanged.",
        "points": [
          "Plain functions: def test_add(): assert add(2, 3) == 5",
          "Install with pip install pytest; run with the pytest command",
          "Rich failure output shows the values inside failed asserts",
          "@pytest.mark.parametrize runs one test over many input rows",
          "Fixtures (@pytest.fixture) provide reusable setup and teardown"
        ],
        "code": "# Save as test_calc.py and run: pytest test_calc.py\nimport pytest\n\ndef divide(a, b):\n    return a / b\n\ndef test_divide():\n    assert divide(10, 2) == 5\n\ndef test_divide_by_zero():\n    with pytest.raises(ZeroDivisionError):\n        divide(10, 0)\n\n@pytest.mark.parametrize(\"a,b,expected\", [(2, 3, 5), (-1, 1, 0)])\ndef test_add(a, b, expected):\n    assert a + b == expected",
        "output": "pytest reports: 4 passed (test_divide, test_divide_by_zero, and test_add run twice via parametrize).",
        "exercise": "Write pytest tests for is_prime using parametrize with primes, non-primes, 0, 1 and a negative number.",
        "mistake": "Naming the file or function without the test_ prefix, so pytest collects zero tests and reports success misleadingly.",
        "interview": {
          "q": "unittest vs pytest: which should a beginner choose?",
          "a": "pytest for new projects: simpler syntax and better failure messages. unittest needs no install and is common in older codebases."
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
        "definition": "Git tracks code versions locally; GitHub hosts repositories for collaboration and portfolio. Workflow: git init, add, commit with clear message, branch for features, push to GitHub, pull request for review. .gitignore excludes venv, __pycache__, secrets. Git works fully offline on your machine, while GitHub adds hosting, collaboration and portfolio visibility.",
        "points": [
          "git status, add, commit, push, pull",
          "Branch: git checkout -b feature-name",
          "Commit messages: short imperative summary",
          "Never commit passwords or .env secrets",
          "Pull requests on GitHub are where code review and discussion happen before merging"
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
