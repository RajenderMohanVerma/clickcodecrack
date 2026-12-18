/* ClickCodeCrack extra tutorials (catalog 3) - original concise notes. */
window.CCC_EXTRA_3 = [
  {
    "id": "c",
    "name": "C",
    "icon": "C",
    "color": "#00599c",
    "desc": "Learn the language behind operating systems: memory, pointers, functions and fast, close-to-the-hardware programs.",
    "topics": [
      {
        "title": "Program Structure and printf",
        "definition": "A C program starts running from the main function. The stdio.h header gives access to printf, which prints formatted text to the screen.",
        "points": [
          "#include <stdio.h> brings in input and output declarations.",
          "main returns an int; return 0 means the program ended successfully.",
          "Every statement ends with a semicolon.",
          "\\n inside a string moves the cursor to a new line."
        ],
        "code": "#include <stdio.h>\nint main(void) {\n    printf(\"Hello, C!\\n\");\n    return 0;\n}",
        "output": "Hello, C!",
        "exercise": "Print your name and city on two separate lines using one printf.",
        "mistake": "Forgetting the semicolon after printf, which makes the compiler point at the next line.",
        "interview": {
          "q": "Why does main return int in C?",
          "a": "The returned value is the exit status given to the operating system; 0 conventionally means success."
        }
      },
      {
        "title": "Variables and Data Types",
        "definition": "Variables reserve named memory for values. C is statically typed, so each variable is declared with a fixed type such as int, float, double or char.",
        "points": [
          "int stores whole numbers, double stores precise decimal numbers.",
          "char stores one character in single quotes, like 'A'.",
          "printf needs matching format specifiers: %d, %f, %c, %s.",
          "const marks a value that must not change after initialisation."
        ],
        "code": "#include <stdio.h>\nint main(void) {\n    int age = 21;\n    double cgpa = 8.75;\n    printf(\"Age %d, CGPA %.2f\\n\", age, cgpa);\n    return 0;\n}",
        "output": "Age 21, CGPA 8.75",
        "exercise": "Store the price and quantity of a book and print the total cost.",
        "mistake": "Using %d for a double value, which prints garbage instead of the number.",
        "interview": {
          "q": "What is the difference between float and double?",
          "a": "Double uses 8 bytes and about 15 decimal digits of precision; float uses 4 bytes and about 7 digits."
        }
      },
      {
        "title": "Taking Input with scanf",
        "definition": "scanf reads typed input from the keyboard and stores it into variables. It needs the address of each variable, written with the & operator.",
        "points": [
          "%d reads an int, %f reads a float and %lf reads a double.",
          "Always pass &variable so scanf knows where to store the value.",
          "Check scanf's return value to confirm input was read.",
          "For text with spaces, fgets is safer than scanf with %s."
        ],
        "code": "#include <stdio.h>\nint main(void) {\n    int n;\n    printf(\"Enter a number: \");\n    scanf(\"%d\", &n);\n    printf(\"Square = %d\\n\", n * n);\n    return 0;\n}",
        "output": "Enter a number: 7\nSquare = 49",
        "exercise": "Read length and breadth, then print the area of a rectangle.",
        "mistake": "Writing scanf(\"%d\", n) without &, which usually crashes the program.",
        "interview": {
          "q": "Why does scanf need & but printf does not?",
          "a": "scanf must modify the variable, so it needs its address; printf only reads values, so it receives copies."
        }
      },
      {
        "title": "Operators and if-else",
        "definition": "Operators compute and compare values, while if-else lets the program choose a path based on a condition that is true or false.",
        "points": [
          "Use == to compare and = to assign; mixing them is a classic bug.",
          "&& means AND, || means OR and ! means NOT.",
          "Integer division drops the fraction: 7 / 2 is 3 in C.",
          "The % operator gives the remainder, useful for even-odd checks."
        ],
        "code": "#include <stdio.h>\nint main(void) {\n    int marks = 72;\n    if (marks >= 40) printf(\"Pass\\n\");\n    else printf(\"Fail\\n\");\n    return 0;\n}",
        "output": "Pass",
        "exercise": "Print the largest of three numbers using if-else.",
        "mistake": "Writing if (marks = 40), which assigns 40 and is always true.",
        "interview": {
          "q": "What does the ternary operator do?",
          "a": "condition ? a : b returns a when the condition is true and b otherwise, in one expression."
        }
      },
      {
        "title": "Loops: for, while and do-while",
        "definition": "Loops repeat a block of code. Use for when the count is known, while when it depends on a condition, and do-while when the body must run at least once.",
        "points": [
          "A for loop packs initialisation, condition and update in one line.",
          "break exits a loop early; continue skips to the next round.",
          "Make sure the loop variable changes, or the loop never ends.",
          "Nested loops run the inner loop fully for every outer round."
        ],
        "code": "#include <stdio.h>\nint main(void) {\n    int sum = 0;\n    for (int i = 1; i <= 5; i++) sum += i;\n    printf(\"Sum = %d\\n\", sum);\n    return 0;\n}",
        "output": "Sum = 15",
        "exercise": "Print the multiplication table of a number up to 10.",
        "mistake": "Using <= with an array size and reading one element past the end.",
        "interview": {
          "q": "When is do-while better than while?",
          "a": "When the body must execute once before the condition is checked, such as showing a menu first."
        }
      },
      {
        "title": "Functions",
        "definition": "A function is a named, reusable block that can take parameters and return a value. Splitting code into functions keeps main short and logic testable.",
        "points": [
          "Declare the return type, name and parameter types in the signature.",
          "Arguments are passed by value, so the function gets copies.",
          "A prototype above main lets you define the function later.",
          "void means the function returns nothing."
        ],
        "code": "#include <stdio.h>\nint square(int n) { return n * n; }\nint main(void) {\n    printf(\"%d\\n\", square(9));\n    return 0;\n}",
        "output": "81",
        "exercise": "Write a function isPrime that returns 1 for prime numbers and 0 otherwise.",
        "mistake": "Forgetting return in a non-void function, giving an undefined result.",
        "interview": {
          "q": "What is pass by value in C?",
          "a": "The function receives a copy of each argument, so changing a parameter does not change the caller's variable."
        }
      },
      {
        "title": "Arrays, Strings and Pointers",
        "definition": "An array stores many values of one type in consecutive memory, indexed from 0. A pointer stores the address of a variable, and a C string is a char array ending with '\\0'.",
        "points": [
          "arr[i] and *(arr + i) access the same element.",
          "&x gives the address of x; *p reads the value at that address.",
          "Strings need one extra byte for the null terminator.",
          "Passing an array to a function really passes a pointer to its first element."
        ],
        "code": "#include <stdio.h>\nint main(void) {\n    int marks[] = {80, 90, 70};\n    int *p = &marks[1];\n    printf(\"%d %d\\n\", marks[0], *p);\n    return 0;\n}",
        "output": "80 90",
        "exercise": "Find the maximum value in an array of 6 integers using a pointer.",
        "mistake": "Reading arr[size] instead of arr[size - 1] for the last element.",
        "interview": {
          "q": "Why do C arrays start at index 0?",
          "a": "The index is an offset from the starting address, so the first element is 0 steps away."
        }
      }
    ]
  },
  {
    "id": "cpp",
    "name": "C++",
    "icon": "C++",
    "color": "#659ad2",
    "desc": "C with classes, templates and a rich standard library — the language of games, browsers and competitive programming.",
    "topics": [
      {
        "title": "First Program with iostream",
        "definition": "C++ uses the iostream library and std::cout to print output. The << operator sends values to the output stream, and std::endl or '\\n' ends the line.",
        "points": [
          "#include <iostream> provides cin and cout.",
          "std::cout << value prints without format specifiers.",
          "using namespace std is handy in practice code, risky in headers.",
          "Compile with g++ program.cpp -o program."
        ],
        "code": "#include <iostream>\nint main() {\n    std::cout << \"Hello, C++!\" << std::endl;\n    return 0;\n}",
        "output": "Hello, C++!",
        "exercise": "Print three lines: your name, course and favourite subject.",
        "mistake": "Forgetting std:: before cout when there is no using namespace std.",
        "interview": {
          "q": "What does << mean with cout?",
          "a": "It is the stream insertion operator; it sends the value on its right into the output stream."
        }
      },
      {
        "title": "Variables, auto and const",
        "definition": "C++ variables have fixed types, but auto lets the compiler deduce the type from the initial value. const and constexpr mark values that never change.",
        "points": [
          "Brace initialisation int x{5}; rejects narrowing conversions.",
          "auto is ideal for long iterator and lambda types.",
          "constexpr values are computed at compile time.",
          "bool holds true or false and prints as 1 or 0 by default."
        ],
        "code": "#include <iostream>\nint main() {\n    const double pi = 3.14159;\n    auto radius = 2.0;\n    std::cout << pi * radius * radius << \"\\n\";\n}",
        "output": "12.5664",
        "exercise": "Store a student's name, roll number and marks, then print a report line.",
        "mistake": "Using auto without an initial value, so the compiler cannot deduce a type.",
        "interview": {
          "q": "What is the difference between const and constexpr?",
          "a": "const promises no change after initialisation; constexpr also guarantees the value is known at compile time."
        }
      },
      {
        "title": "Input, Conditions and References",
        "definition": "std::cin reads input with >>. A reference is an alias for an existing variable, written with &, and it must be initialised when declared.",
        "points": [
          "cin >> a >> b reads two values separated by spaces.",
          "References cannot be null and cannot be reseated.",
          "if (int x = read(); x > 0) scopes x to the if statement (C++17).",
          "Switch cases need break, or execution falls through."
        ],
        "code": "#include <iostream>\nint main() {\n    int age;\n    std::cout << \"Age: \";\n    std::cin >> age;\n    std::cout << (age >= 18 ? \"Adult\" : \"Minor\") << \"\\n\";\n}",
        "output": "Age: 20\nAdult",
        "exercise": "Read two numbers and print the bigger one using a reference variable.",
        "mistake": "Comparing strings with == on char arrays instead of std::string.",
        "interview": {
          "q": "How is a reference different from a pointer?",
          "a": "A reference is a non-null alias needing no dereferencing; a pointer stores an address and can be null or reassigned."
        }
      },
      {
        "title": "Loops and Range-based for",
        "definition": "Besides classic for and while loops, C++ has a range-based for that visits every element of a container cleanly, without index bookkeeping.",
        "points": [
          "for (int x : v) copies each element.",
          "for (int& x : v) can modify elements in place.",
          "Use size_t or auto for indexes to avoid sign warnings.",
          "break and continue work as in C."
        ],
        "code": "#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> v = {3, 5, 8};\n    int sum = 0;\n    for (int x : v) sum += x;\n    std::cout << sum << \"\\n\";\n}",
        "output": "16",
        "exercise": "Double every element of a vector in place and print the result.",
        "mistake": "Modifying a copy in for (int x : v) and expecting the vector to change.",
        "interview": {
          "q": "Why prefer range-based for over an index loop?",
          "a": "It cannot go out of bounds and states the intent — visit every element — directly."
        }
      },
      {
        "title": "Functions, Overloading and Lambdas",
        "definition": "C++ functions can be overloaded: several functions share a name but differ in parameters. Lambdas are small unnamed functions defined where they are used.",
        "points": [
          "Default arguments let callers omit trailing parameters.",
          "Pass large objects by const reference to avoid copies.",
          "A lambda looks like [capture](params) { body }.",
          "Inline hints are mostly handled by the compiler now."
        ],
        "code": "#include <iostream>\nint add(int a, int b) { return a + b; }\ndouble add(double a, double b) { return a + b; }\nint main() {\n    std::cout << add(2, 3) << \" \" << add(2.5, 1.5) << \"\\n\";\n}",
        "output": "5 4",
        "exercise": "Overload area() for a square and a rectangle, and write a lambda that squares a number.",
        "mistake": "Overloading only by return type, which the compiler cannot distinguish.",
        "interview": {
          "q": "What does a lambda capture list do?",
          "a": "It brings outside variables into the lambda, by copy with [=] or by reference with [&]."
        }
      },
      {
        "title": "Strings and Vectors",
        "definition": "std::string manages text safely and knows its length. std::vector is a dynamic array that grows as you push_back elements.",
        "points": [
          "s.size() gives length; s + t joins strings.",
          "v.push_back(x) appends; v[i] and v.at(i) access elements.",
          "at() throws on a bad index, operator[] does not check.",
          "sort(v.begin(), v.end()) orders a vector ascending."
        ],
        "code": "#include <iostream>\n#include <string>\n#include <vector>\nint main() {\n    std::vector<std::string> names = {\"Asha\", \"Ravi\"};\n    names.push_back(\"Meera\");\n    std::cout << names.size() << \" \" << names.back() << \"\\n\";\n}",
        "output": "3 Meera",
        "exercise": "Read 5 marks into a vector and print the average.",
        "mistake": "Using v[v.size()] for the last element instead of v.back().",
        "interview": {
          "q": "Why is vector usually preferred over a raw array?",
          "a": "It manages its own memory, knows its size, and grows safely without manual new and delete."
        }
      },
      {
        "title": "Classes and Objects",
        "definition": "A class bundles data and the functions that act on it. Objects are instances of a class; constructors initialise them and destructors clean up automatically (RAII).",
        "points": [
          "Members are private by default in a class, public in a struct.",
          "A constructor has the class name and no return type.",
          "this points to the current object inside member functions.",
          "Mark member functions const when they do not modify the object."
        ],
        "code": "#include <iostream>\n#include <string>\nclass Student {\npublic:\n    std::string name;\n    Student(std::string n) : name(n) {}\n    void greet() const { std::cout << \"Hi \" << name << \"\\n\"; }\n};\nint main() { Student s(\"Asha\"); s.greet(); }",
        "output": "Hi Asha",
        "exercise": "Create a BankAccount class with deposit and balance display.",
        "mistake": "Forgetting the semicolon after the closing brace of a class definition.",
        "interview": {
          "q": "What is RAII?",
          "a": "Resource Acquisition Is Initialisation: resources are tied to object lifetime, so destructors release them automatically."
        }
      }
    ]
  },
  {
    "id": "csharp",
    "name": "C#",
    "icon": "C#",
    "color": "#512bd4",
    "desc": "Microsoft's modern language for Windows apps, Unity games, ASP.NET web APIs and cross-platform .NET development.",
    "topics": [
      {
        "title": "First Program and Console",
        "definition": "A C# program runs from a Main method, or with top-level statements directly from the file. Console.WriteLine prints a line to the terminal.",
        "points": [
          "using System; imports the core namespace.",
          "Statements end with semicolons; blocks use braces.",
          "dotnet new console creates a starter project.",
          "String interpolation $\"Hi {name}\" embeds values in text."
        ],
        "code": "using System;\nclass Program {\n    static void Main() {\n        Console.WriteLine(\"Hello, C#!\");\n    }\n}",
        "output": "Hello, C#!",
        "exercise": "Print your name and the current year using string interpolation.",
        "mistake": "Writing console.writeline in lowercase — C# is case-sensitive.",
        "interview": {
          "q": "What are top-level statements?",
          "a": "They let a file contain executable statements directly, with the compiler generating the Main method for you."
        }
      },
      {
        "title": "Variables, var and Value Types",
        "definition": "C# is statically typed. var asks the compiler to infer the type from the assigned value, while int, double, bool and char are value types stored directly.",
        "points": [
          "var still has a fixed type after inference.",
          "decimal is used for money because it avoids binary rounding.",
          "const values are fixed at compile time; readonly at construction.",
          "Nullable int? can also hold null."
        ],
        "code": "using System;\nclass Program {\n    static void Main() {\n        var city = \"Delhi\";\n        int pin = 110001;\n        Console.WriteLine($\"{city} - {pin}\");\n    }\n}",
        "output": "Delhi - 110001",
        "exercise": "Declare price as decimal and quantity as int, then print the bill total.",
        "mistake": "Expecting var to change type later, like a dynamic variable.",
        "interview": {
          "q": "What is the difference between value and reference types?",
          "a": "Value types hold the data itself and copy on assignment; reference types hold a reference to an object on the heap."
        }
      },
      {
        "title": "Input and Parsing",
        "definition": "Console.ReadLine always returns a string (or null). Convert it with int.Parse, or safer int.TryParse, before doing arithmetic.",
        "points": [
          "TryParse returns false instead of throwing on bad input.",
          "Convert.ToInt32(null) gives 0; int.Parse(null) throws.",
          "Use CultureInfo when parsing decimals from other locales.",
          "Console.ReadKey reads a single key press."
        ],
        "code": "using System;\nclass Program {\n    static void Main() {\n        Console.Write(\"Age: \");\n        int age = int.Parse(Console.ReadLine());\n        Console.WriteLine(age >= 18 ? \"Adult\" : \"Minor\");\n    }\n}",
        "output": "Age: 21\nAdult",
        "exercise": "Read two numbers safely with TryParse and print their sum.",
        "mistake": "Adding two ReadLine strings and getting \"23\" instead of 5.",
        "interview": {
          "q": "Why prefer TryParse over Parse for user input?",
          "a": "TryParse reports failure with a bool instead of throwing an exception, so invalid input is handled without try-catch."
        }
      },
      {
        "title": "Conditions, Loops and switch",
        "definition": "C# has if-else, switch expressions, for, foreach, while and do-while. foreach is the natural way to walk a collection without indexes.",
        "points": [
          "switch expressions use => and return a value.",
          "foreach variables are read-only inside the loop.",
          "break exits; continue skips to the next item.",
          "Conditions must be bool — numbers are not truthy in C#."
        ],
        "code": "using System;\nclass Program {\n    static void Main() {\n        string[] days = {\"Mon\", \"Tue\", \"Wed\"};\n        foreach (string d in days) Console.Write(d + \" \");\n        Console.WriteLine();\n    }\n}",
        "output": "Mon Tue Wed",
        "exercise": "Print numbers 1 to 20, marking multiples of 3 with an asterisk.",
        "mistake": "Writing if (x = 5) — C# rejects it because the result is not bool.",
        "interview": {
          "q": "What is a switch expression?",
          "a": "A compact switch that returns a value, using patterns like 1 => \"One\", _ => \"Other\"."
        }
      },
      {
        "title": "Methods and Parameters",
        "definition": "Methods group reusable logic. Parameters can be passed by value, by ref, by out, or as params arrays; named and optional arguments improve readability.",
        "points": [
          "out parameters let a method return extra values.",
          "ref requires the variable to be initialised before the call.",
          "Optional parameters need default values and come last.",
          "Expression-bodied methods use => for one-liners."
        ],
        "code": "using System;\nclass Program {\n    static int Square(int n) => n * n;\n    static void Main() => Console.WriteLine(Square(12));\n}",
        "output": "144",
        "exercise": "Write a method that returns both quotient and remainder using out parameters.",
        "mistake": "Forgetting ref or out at the call site — C# requires it there too.",
        "interview": {
          "q": "When would you use an out parameter?",
          "a": "When a method must produce an extra result, like TryParse returning success plus the parsed value."
        }
      },
      {
        "title": "Arrays, Lists and LINQ",
        "definition": "Arrays have fixed size; List<T> grows dynamically. LINQ adds query operators such as Where, Select and Sum over any collection.",
        "points": [
          "new List<int> {1, 2, 3} uses a collection initializer.",
          "list.Add, Remove and Count cover everyday work.",
          "LINQ needs using System.Linq;",
          "Queries are lazy until enumerated with ToList or foreach."
        ],
        "code": "using System;\nusing System.Collections.Generic;\nusing System.Linq;\nclass Program {\n    static void Main() {\n        var marks = new List<int> {70, 85, 90};\n        Console.WriteLine(marks.Where(m => m >= 80).Count());\n    }\n}",
        "output": "2",
        "exercise": "From a list of prices, print those above 500 sorted ascending using LINQ.",
        "mistake": "Modifying a list inside foreach over the same list, which throws.",
        "interview": {
          "q": "What does deferred execution mean in LINQ?",
          "a": "The query is only a recipe; it runs when you enumerate it, so it sees the collection's latest data."
        }
      },
      {
        "title": "Classes, Properties and Inheritance",
        "definition": "Classes model objects with fields, properties and methods. Properties use get and set accessors; inheritance with : reuses a base class, and interfaces define contracts.",
        "points": [
          "Auto-properties look like public string Name { get; set; }.",
          "override replaces a virtual base method.",
          "sealed prevents further inheritance.",
          "Records give value equality for data-carrying types."
        ],
        "code": "using System;\nclass Student {\n    public string Name { get; set; }\n    public Student(string name) => Name = name;\n}\nclass Program {\n    static void Main() => Console.WriteLine(new Student(\"Asha\").Name);\n}",
        "output": "Asha",
        "exercise": "Create a Shape base class and a Circle subclass overriding Area().",
        "mistake": "Making fields public everywhere instead of properties with controlled access.",
        "interview": {
          "q": "What is the difference between a class and a record?",
          "a": "Records compare by value and are immutable-friendly; classes compare by reference unless you override equality."
        }
      }
    ]
  },
  {
    "id": "php",
    "name": "PHP",
    "icon": "PHP",
    "color": "#777bb4",
    "desc": "The server-side language behind WordPress and millions of websites — HTML-friendly, database-ready and quick to deploy.",
    "topics": [
      {
        "title": "First Script and echo",
        "definition": "PHP code runs on the server inside <?php ?> tags and sends HTML to the browser. echo prints text and values into the page.",
        "points": [
          "Files use the .php extension and need a PHP server.",
          "echo can print several comma-separated values.",
          "Single-quoted strings are literal; double quotes expand variables.",
          "The closing ?> is optional in pure PHP files."
        ],
        "code": "<?php\n$name = \"Asha\";\necho \"Hello, $name!\";\n?>",
        "output": "Hello, Asha!",
        "exercise": "Print a heading and a paragraph using echo with a variable inside.",
        "mistake": "Forgetting the semicolon, PHP's most common parse error.",
        "interview": {
          "q": "Is PHP compiled or interpreted?",
          "a": "PHP is interpreted by the Zend engine, which compiles scripts to opcodes and can cache them with OPcache."
        }
      },
      {
        "title": "PHP Variables and Data Types",
        "definition": "PHP variables start with $ and need no type declaration; the type comes from the assigned value. Common types are int, float, string, bool, array and null.",
        "points": [
          "Variable names are case-sensitive: $name and $Name differ.",
          ". joins strings; + always means arithmetic.",
          "var_dump shows type and value for debugging.",
          "(int) casts a value to an integer."
        ],
        "code": "<?php\n$price = 499;\n$qty = 3;\necho \"Total: \" . ($price * $qty);\n?>",
        "output": "Total: 1497",
        "exercise": "Store a product name, price and discount percent, then print the final price.",
        "mistake": "Using + to join strings, which adds numbers instead of concatenating.",
        "interview": {
          "q": "What does == check versus === in PHP?",
          "a": "== compares values after type juggling; === also requires the same type, so \"5\" === 5 is false."
        }
      },
      {
        "title": "Conditions and Operators",
        "definition": "if, elseif and else choose code paths, while switch and match handle many cases. PHP's loose comparisons make strict === the safer habit.",
        "points": [
          "?? gives a default when a value is null or unset.",
          "The spaceship operator <=> returns -1, 0 or 1.",
          "match compares strictly and returns a value.",
          "empty() is true for 0, \"\", null and false."
        ],
        "code": "<?php\n$marks = 72;\nif ($marks >= 90) echo \"A\";\nelseif ($marks >= 60) echo \"B\";\nelse echo \"C\";\n?>",
        "output": "B",
        "exercise": "Print whether a year is a leap year using modulo checks.",
        "mistake": "Writing if ($x = 5) and assigning instead of comparing.",
        "interview": {
          "q": "When is match better than switch?",
          "a": "Match uses strict comparison, needs no break, and returns a value, removing fall-through bugs."
        }
      },
      {
        "title": "Arrays and Loops",
        "definition": "PHP arrays are ordered maps: they can be indexed lists or key-value pairs. foreach is the standard way to walk them.",
        "points": [
          "$a = [1, 2, 3]; creates a list; $a[] = 4; appends.",
          "Associative arrays use \"key\" => value pairs.",
          "count() gives the number of elements.",
          "array_map and array_filter transform lists functionally."
        ],
        "code": "<?php\n$marks = [\"Maths\" => 90, \"English\" => 85];\nforeach ($marks as $subject => $score) {\n    echo \"$subject: $score\\n\";\n}\n?>",
        "output": "Maths: 90\nEnglish: 85",
        "exercise": "Find the highest mark and its subject from an associative array.",
        "mistake": "Using count() inside a for condition on a huge array repeatedly instead of caching it.",
        "interview": {
          "q": "What is the difference between array_merge and + for arrays?",
          "a": "array_merge renumbers numeric keys and overwrites string keys; + keeps the left value for duplicate keys."
        }
      },
      {
        "title": "Functions and Scope",
        "definition": "Functions are declared with the function keyword and can have typed parameters and return types. Variables inside a function are local unless passed in.",
        "points": [
          "Default parameter values make arguments optional.",
          "Type declarations like function add(int $a, int $b): int catch errors early.",
          "Anonymous functions and arrow functions fn($x) => $x * 2 are values.",
          "global is a smell — pass data as parameters instead."
        ],
        "code": "<?php\nfunction area(float $r): float {\n    return 3.14159 * $r * $r;\n}\necho area(2);\n?>",
        "output": "12.56636",
        "exercise": "Write a function that returns the factorial of a number recursively.",
        "mistake": "Expecting a function to see an outside variable without passing it in.",
        "interview": {
          "q": "What does declare(strict_types=1) do?",
          "a": "It makes scalar type declarations strict for calls from that file, so \"5\" is not silently accepted as int."
        }
      },
      {
        "title": "Forms and Superglobals",
        "definition": "Superglobals like $_GET, $_POST and $_SERVER carry request data. Always validate and escape user input before using or printing it.",
        "points": [
          "$_GET reads the query string; $_POST reads the request body.",
          "htmlspecialchars() prevents XSS when echoing input.",
          "Check isset($_POST['name']) before reading a field.",
          "Use POST for changes, GET for safe, repeatable reads."
        ],
        "code": "<?php\n$name = $_GET[\"name\"] ?? \"Guest\";\necho \"Welcome, \" . htmlspecialchars($name);\n?>",
        "output": "Welcome, Guest",
        "exercise": "Build a form that posts two numbers and prints their sum after validation.",
        "mistake": "Echoing $_GET directly, opening the page to cross-site scripting.",
        "interview": {
          "q": "Why escape output instead of only filtering input?",
          "a": "Data can come from many sources; escaping at output guarantees the browser treats it as text, not markup."
        }
      },
      {
        "title": "Classes, Objects and PDO",
        "definition": "PHP supports classes with public, private and protected members, constructors and inheritance. PDO is the standard, safe way to query databases with prepared statements.",
        "points": [
          "__construct runs when an object is created.",
          "$this refers to the current object.",
          "Prepared statements separate SQL from data, stopping injection.",
          "Namespaces organise classes in larger projects."
        ],
        "code": "<?php\nclass Student {\n    public function __construct(private string $name) {}\n    public function greet(): string { return \"Hi \" . $this->name; }\n}\necho (new Student(\"Asha\"))->greet();\n?>",
        "output": "Hi Asha",
        "exercise": "Create a Product class with price and a discountedPrice method.",
        "mistake": "Building SQL by concatenating user input instead of using PDO prepared statements.",
        "interview": {
          "q": "Why use PDO prepared statements?",
          "a": "The database receives the query structure and data separately, so input can never change the SQL itself."
        }
      }
    ]
  },
  {
    "id": "go",
    "name": "Go",
    "icon": "Go",
    "color": "#00add8",
    "desc": "Google's simple, fast language for servers and tools — goroutines and channels make concurrency feel easy.",
    "topics": [
      {
        "title": "First Program and Packages",
        "definition": "Every Go file belongs to a package, and an executable starts at func main in package main. fmt.Println prints values with spaces and a newline.",
        "points": [
          "Imports are grouped in parentheses and must all be used.",
          "go run main.go compiles and runs in one step.",
          "Exported names start with a capital letter.",
          "gofmt formats code the one standard way."
        ],
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"Hello, Go!\")\n}",
        "output": "Hello, Go!",
        "exercise": "Print your name, city and course using one Println with three values.",
        "mistake": "Leaving an unused import, which Go treats as a compile error.",
        "interview": {
          "q": "Why does Go forbid unused variables and imports?",
          "a": "It keeps code clean and catches typos early; unused code usually signals a bug."
        }
      },
      {
        "title": "Variables and Short Declaration",
        "definition": "var declares a variable with a type; := declares and infers the type inside functions. Go has no implicit numeric conversions.",
        "points": [
          "const values must be known at compile time.",
          "Zero values: 0 for numbers, \"\" for string, false for bool.",
          "Convert explicitly: float64(count).",
          "iota generates sequences of constants."
        ],
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n    city := \"Delhi\"\n    population := 32\n    fmt.Println(city, population)\n}",
        "output": "Delhi 32",
        "exercise": "Store price and quantity, convert to float, and print the total with two decimals.",
        "mistake": "Using := outside a function, where only var is allowed.",
        "interview": {
          "q": "What is a zero value in Go?",
          "a": "The default value a variable gets when declared without initialisation, so variables are never undefined."
        }
      },
      {
        "title": "Conditions and the for Loop",
        "definition": "Go has if-else and switch, but only one loop keyword: for. It covers counting, condition-only and infinite loops, plus range over collections.",
        "points": [
          "Braces are required even for one-line if bodies.",
          "if init; condition scopes a variable to the if-else chain.",
          "switch cases do not fall through by default.",
          "for range gives index and value for slices and maps."
        ],
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n    sum := 0\n    for i := 1; i <= 5; i++ {\n        sum += i\n    }\n    fmt.Println(sum)\n}",
        "output": "15",
        "exercise": "Print FizzBuzz for numbers 1 to 20 using a for loop and switch.",
        "mistake": "Writing while — Go has no while keyword; use for with a condition.",
        "interview": {
          "q": "How do you write a while loop in Go?",
          "a": "Use for condition { ... }, or for { ... } with a break for an infinite loop."
        }
      },
      {
        "title": "Functions and Multiple Returns",
        "definition": "Go functions can return several values, which is how errors are reported: a result plus an error. defer schedules a call for when the function returns.",
        "points": [
          "func add(a, b int) int shares one type for both parameters.",
          "Named return values document what is returned.",
          "defer runs last-in, first-out.",
          "Functions are values and can be passed around."
        ],
        "code": "package main\n\nimport \"fmt\"\n\nfunc divide(a, b float64) (float64, error) {\n    if b == 0 {\n        return 0, fmt.Errorf(\"division by zero\")\n    }\n    return a / b, nil\n}\n\nfunc main() {\n    result, err := divide(10, 4)\n    fmt.Println(result, err)\n}",
        "output": "2.5 <nil>",
        "exercise": "Write a function returning the min and max of two integers together.",
        "mistake": "Ignoring the error return with _ everywhere, hiding real failures.",
        "interview": {
          "q": "Why does Go return errors instead of throwing exceptions?",
          "a": "Errors as values force callers to handle failure explicitly at the point it can occur."
        }
      },
      {
        "title": "Arrays, Slices and Maps",
        "definition": "Arrays have fixed length; slices are flexible views over arrays and are what you use daily. Maps store key-value pairs with fast lookup.",
        "points": [
          "append grows a slice and returns the new slice.",
          "make([]int, 0, 10) pre-allocates capacity.",
          "The comma-ok idiom checks map key presence.",
          "Slicing s[1:3] shares the underlying array."
        ],
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n    marks := []int{80, 90}\n    marks = append(marks, 70)\n    scores := map[string]int{\"Asha\": 95}\n    fmt.Println(marks, scores[\"Asha\"])\n}",
        "output": "[80 90 70] 95",
        "exercise": "Count word frequencies in a slice of words using a map.",
        "mistake": "Forgetting to assign append's result back to the slice variable.",
        "interview": {
          "q": "What is the difference between len and cap of a slice?",
          "a": "len is the number of elements in use; cap is how many fit before the backing array must grow."
        }
      },
      {
        "title": "Structs, Methods and Interfaces",
        "definition": "A struct groups fields; methods attach behaviour to a type. Interfaces are satisfied implicitly — a type implements one just by having its methods.",
        "points": [
          "Pointer receivers can modify the struct; value receivers copy it.",
          "Embedded structs promote fields and methods.",
          "The empty interface any holds any value.",
          "Small interfaces like io.Reader are idiomatic."
        ],
        "code": "package main\n\nimport \"fmt\"\n\ntype Student struct {\n    Name  string\n    Marks int\n}\n\nfunc (s Student) Grade() string {\n    if s.Marks >= 90 {\n        return \"A\"\n    }\n    return \"B\"\n}\n\nfunc main() {\n    fmt.Println(Student{\"Asha\", 95}.Grade())\n}",
        "output": "A",
        "exercise": "Add a method that increases marks, using a pointer receiver, and prove it persists.",
        "mistake": "Using a value receiver when the method must change the struct.",
        "interview": {
          "q": "What makes Go interfaces different from Java's?",
          "a": "Implementation is implicit: no implements keyword, so types can satisfy interfaces defined later."
        }
      },
      {
        "title": "Goroutines and Channels",
        "definition": "A goroutine is a lightweight concurrent function started with go. Channels pass values safely between goroutines, following Go's share-by-communicating idea.",
        "points": [
          "go f() runs f concurrently; main exiting kills all goroutines.",
          "ch := make(chan int); send with ch <- v, receive with <-ch.",
          "Unbuffered channels synchronise sender and receiver.",
          "Use sync.WaitGroup to wait for goroutines to finish."
        ],
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n    ch := make(chan string)\n    go func() { ch <- \"done\" }()\n    fmt.Println(<-ch)\n}",
        "output": "done",
        "exercise": "Launch three goroutines that each send their square number on a channel and collect all results.",
        "mistake": "Starting a goroutine but letting main return before it runs.",
        "interview": {
          "q": "What is a data race and how do channels help?",
          "a": "A race is unsynchronised concurrent access to shared memory; channels hand ownership of values between goroutines instead."
        }
      }
    ]
  },
  {
    "id": "kotlin",
    "name": "Kotlin",
    "icon": "Kt",
    "color": "#7f52ff",
    "desc": "JetBrains' concise language for Android and beyond — null-safe, expressive and fully interoperable with Java.",
    "topics": [
      {
        "title": "First Program and println",
        "definition": "Kotlin programs start at fun main(). println prints a line, and string templates like \"$name\" embed values directly in text.",
        "points": [
          "No semicolons needed at line ends.",
          "${expression} embeds any expression in a string.",
          "fun declares a function; Unit is the no-value type.",
          "Kotlin compiles to JVM bytecode and runs anywhere Java does."
        ],
        "code": "fun main() {\n    val name = \"Asha\"\n    println(\"Hello, $name!\")\n}",
        "output": "Hello, Asha!",
        "exercise": "Print a receipt line with item, quantity and total using a string template.",
        "mistake": "Writing System.out.println out of Java habit — println is enough.",
        "interview": {
          "q": "What does Kotlin compile to?",
          "a": "Primarily JVM bytecode, and also JavaScript and native binaries with Kotlin Multiplatform."
        }
      },
      {
        "title": "val, var and Null Safety",
        "definition": "val is read-only, var can be reassigned. Kotlin's type system separates nullable types like String? from non-null String, preventing most null crashes.",
        "points": [
          "Prefer val; use var only when reassignment is needed.",
          "?. calls safely and yields null instead of crashing.",
          "?: (Elvis) supplies a fallback for null.",
          "!! forces non-null and can throw — avoid it."
        ],
        "code": "fun main() {\n    var city: String? = null\n    println(city?.length ?: 0)\n    city = \"Delhi\"\n    println(city.length)\n}",
        "output": "0\n5",
        "exercise": "Read a nullable nickname and print its uppercase form or \"Guest\" using Elvis.",
        "mistake": "Sprinkling !! to silence the compiler, reintroducing NullPointerExceptions.",
        "interview": {
          "q": "How does Kotlin prevent null pointer errors?",
          "a": "Nullability is part of the type, so the compiler forces a check before a nullable value is used."
        }
      },
      {
        "title": "if and when Expressions",
        "definition": "In Kotlin, if and when are expressions that return values. when replaces long if-else chains and switch, matching values, ranges and types.",
        "points": [
          "val max = if (a > b) a else b needs no ternary operator.",
          "when branches use -> and need no break.",
          "in checks membership in a range or collection.",
          "Smart casts refine a type after an is check."
        ],
        "code": "fun main() {\n    val marks = 72\n    val grade = when {\n        marks >= 90 -> \"A\"\n        marks >= 60 -> \"B\"\n        else -> \"C\"\n    }\n    println(grade)\n}",
        "output": "B",
        "exercise": "Classify a temperature as Cold, Pleasant or Hot using when with ranges.",
        "mistake": "Forgetting else in a when used as an expression, which must be exhaustive.",
        "interview": {
          "q": "Why is when better than a Java switch?",
          "a": "It matches ranges, types and conditions, returns a value, and the compiler checks exhaustiveness."
        }
      },
      {
        "title": "Loops and Ranges",
        "definition": "for iterates over ranges and collections; 1..5 includes both ends, while 1 until 5 excludes the last. step and downTo control direction and stride.",
        "points": [
          "repeat(3) { } runs a block a fixed number of times.",
          "withIndex() gives index and value together.",
          "while and do-while work as in Java.",
          "break and continue support labels for nested loops."
        ],
        "code": "fun main() {\n    var sum = 0\n    for (i in 1..5) sum += i\n    println(sum)\n    for (i in 10 downTo 8) print(\"$i \")\n}",
        "output": "15\n10 9 8 ",
        "exercise": "Print even numbers from 2 to 20 using a range with step.",
        "mistake": "Writing 1..list.size and indexing past the last element.",
        "interview": {
          "q": "What is the difference between .. and until?",
          "a": ".. includes the end value; until excludes it, matching how indexes and sizes work."
        }
      },
      {
        "title": "Functions and Lambdas",
        "definition": "Functions have default and named arguments, single-expression bodies with =, and lambdas that make collection operations readable.",
        "points": [
          "fun greet(name: String = \"Guest\") has a default value.",
          "Named arguments clarify calls: greet(name = \"Asha\").",
          "it refers to a lambda's single parameter.",
          "Higher-order functions accept other functions as parameters."
        ],
        "code": "fun square(n: Int) = n * n\n\nfun main() {\n    val numbers = listOf(1, 2, 3, 4)\n    println(numbers.map { square(it) })\n}",
        "output": "[1, 4, 9, 16]",
        "exercise": "Write a function with a default tax rate and call it with named arguments.",
        "mistake": "Declaring a return type and using = body without actually returning a value.",
        "interview": {
          "q": "What is a higher-order function?",
          "a": "A function that takes another function as a parameter or returns one, like map taking a lambda."
        }
      },
      {
        "title": "Collections: List, Set and Map",
        "definition": "Kotlin separates read-only collections (listOf, mapOf) from mutable ones (mutableListOf). Rich operations like filter, map and groupBy process them without manual loops.",
        "points": [
          "listOf is read-only; mutableListOf can grow.",
          "mapOf(\"a\" to 1) builds a map with to pairs.",
          "firstOrNull() avoids crashes on empty lists.",
          "Sequences make chained operations lazy for big data."
        ],
        "code": "fun main() {\n    val marks = listOf(70, 85, 90, 60)\n    val passed = marks.filter { it >= 65 }\n    println(passed)\n    println(passed.average())\n}",
        "output": "[70, 85, 90]\n81.66666666666667",
        "exercise": "Group a list of names by their first letter using groupBy.",
        "mistake": "Casting a read-only list to MutableList to force-add an element.",
        "interview": {
          "q": "Why separate read-only and mutable collections?",
          "a": "It communicates intent and prevents accidental modification through an interface that promises stability."
        }
      },
      {
        "title": "Classes and Data Classes",
        "definition": "Classes are final by default and open only when you allow inheritance. Data classes auto-generate equals, hashCode, toString and copy for value holders.",
        "points": [
          "Primary constructor parameters can be val or var properties.",
          "init blocks run during construction.",
          "object declares a singleton.",
          "Sealed classes restrict subclasses for exhaustive when."
        ],
        "code": "data class Student(val name: String, val marks: Int)\n\nfun main() {\n    val s = Student(\"Asha\", 95)\n    println(s)\n    println(s.copy(marks = 98))\n}",
        "output": "Student(name=Asha, marks=95)\nStudent(name=Asha, marks=98)",
        "exercise": "Model a Book data class and create a discounted copy of it.",
        "mistake": "Expecting a plain class to compare by value like a data class does.",
        "interview": {
          "q": "What does a data class generate for you?",
          "a": "equals, hashCode, toString, copy and destructuring component functions based on constructor properties."
        }
      }
    ]
  },
  {
    "id": "swift",
    "name": "Swift",
    "icon": "Sw",
    "color": "#f05138",
    "desc": "Apple's safe, fast language for iOS, macOS and beyond — optionals, value types and expressive syntax.",
    "topics": [
      {
        "title": "First Program and print",
        "definition": "Swift code runs top to bottom in a playground or from an @main entry point. print writes values separated by spaces, ending with a newline.",
        "points": [
          "No semicolons or main function needed in simple scripts.",
          "String interpolation uses \\(value) inside quotes.",
          "import Foundation brings in core types and utilities.",
          "Comments use // and nested /* */ blocks."
        ],
        "code": "let name = \"Asha\"\nprint(\"Hello, \\(name)!\")",
        "output": "Hello, Asha!",
        "exercise": "Print a shopping line with item, quantity and total using interpolation.",
        "mistake": "Forgetting the backslash in interpolation, printing (name) literally.",
        "interview": {
          "q": "Why does Swift not need a main function in scripts?",
          "a": "Top-level code in main.swift is the entry point; larger apps use @main on a type instead."
        }
      },
      {
        "title": "let, var and Optionals",
        "definition": "let creates constants, var variables. Optionals, written Type?, represent a value that may be missing, and must be unwrapped safely before use.",
        "points": [
          "Prefer let; the compiler warns when var never changes.",
          "if let unwraps an optional only when it has a value.",
          "?? supplies a default for nil.",
          "Force-unwrapping with ! crashes on nil — use sparingly."
        ],
        "code": "var nickname: String? = nil\nprint(nickname ?? \"Guest\")\nnickname = \"Ash\"\nif let name = nickname {\n    print(name.count)\n}",
        "output": "Guest\n3",
        "exercise": "Store an optional email and print its domain or \"No email\" safely.",
        "mistake": "Force-unwrapping user input that can be nil and crashing the app.",
        "interview": {
          "q": "How do optionals improve safety?",
          "a": "Absence of a value is explicit in the type, so the compiler forces handling instead of a surprise nil crash."
        }
      },
      {
        "title": "Conditions and switch",
        "definition": "if-else works as expected, but switch in Swift is powerful: it matches ranges, tuples and patterns, and never falls through by accident.",
        "points": [
          "Conditions must be Bool; numbers are not truthy.",
          "switch must be exhaustive — add default when needed.",
          "case 90...100 matches a closed range.",
          "where adds an extra condition to a case."
        ],
        "code": "let marks = 72\nswitch marks {\ncase 90...100: print(\"A\")\ncase 60..<90: print(\"B\")\ndefault: print(\"C\")\n}",
        "output": "B",
        "exercise": "Classify a day number as Weekday or Weekend with switch.",
        "mistake": "Expecting fallthrough between cases; Swift requires the fallthrough keyword.",
        "interview": {
          "q": "Why must Swift switch be exhaustive?",
          "a": "So every possible value is handled deliberately, catching forgotten cases at compile time."
        }
      },
      {
        "title": "Swift Loops and Ranges",
        "definition": "for-in loops over ranges and collections. 1...5 includes 5, while 1..<5 stops at 4 — matching array indexes perfectly.",
        "points": [
          "stride(from:to:by:) steps by custom amounts.",
          "enumerated() gives offset and element pairs.",
          "while checks first; repeat-while runs once minimum.",
          "_ ignores a loop variable you do not need."
        ],
        "code": "var sum = 0\nfor i in 1...5 { sum += i }\nprint(sum)\nfor i in stride(from: 10, through: 6, by: -2) {\n    print(i, terminator: \" \")\n}",
        "output": "15\n10 8 6 ",
        "exercise": "Print the 7 times table using a for-in loop over 1...10.",
        "mistake": "Using 0...array.count and indexing one past the end.",
        "interview": {
          "q": "What is the difference between ... and ..< ?",
          "a": "... is a closed range including both ends; ..< is half-open and excludes the upper bound."
        }
      },
      {
        "title": "Functions and Closures",
        "definition": "Functions have labelled arguments that read like sentences. Closures are unnamed function values, with shorthand argument names $0, $1.",
        "points": [
          "func greet(name: String) -> String declares a return type.",
          "_ removes an argument label at the call site.",
          "Closures capture variables from their surroundings.",
          "Trailing closure syntax cleans up calls like sorted { }."
        ],
        "code": "func area(radius: Double) -> Double {\n    return 3.14159 * radius * radius\n}\nprint(area(radius: 2))\nlet doubled = [1, 2, 3].map { $0 * 2 }\nprint(doubled)",
        "output": "12.56636\n[2, 4, 6]",
        "exercise": "Write a function with a default greeting and call it two ways.",
        "mistake": "Omitting argument labels that the function declaration requires.",
        "interview": {
          "q": "What is a trailing closure?",
          "a": "When a function's last parameter is a closure, it can be written after the parentheses for readability."
        }
      },
      {
        "title": "Arrays and Dictionaries",
        "definition": "Arrays are ordered lists; dictionaries map keys to values and return optionals on lookup, because a key might be missing.",
        "points": [
          "[Int] and [String: Int] are the type spellings.",
          "append adds; count and isEmpty describe size.",
          "dict[key] returns an optional — handle nil.",
          "map, filter and reduce transform collections functionally."
        ],
        "code": "var marks = [80, 90, 70]\nmarks.append(85)\nprint(marks.count, marks.max() ?? 0)\nlet scores = [\"Asha\": 95, \"Ravi\": 88]\nprint(scores[\"Asha\"] ?? 0)",
        "output": "4 95\n95",
        "exercise": "Count how often each word appears using a dictionary.",
        "mistake": "Assuming dictionary lookup always succeeds and force-unwrapping it.",
        "interview": {
          "q": "Why does dictionary access return an optional?",
          "a": "The key may not exist, so nil is a legitimate answer the type must represent."
        }
      },
      {
        "title": "Structs, Classes and Protocols",
        "definition": "Structs are value types that copy on assignment; classes are reference types that share. Protocols define capabilities any type can adopt.",
        "points": [
          "Prefer structs for models; classes for shared identity.",
          "Memberwise initialisers come free with structs.",
          "mutating marks struct methods that change properties.",
          "Protocol extensions provide default implementations."
        ],
        "code": "struct Student {\n    var name: String\n    var marks: Int\n    var grade: String { marks >= 90 ? \"A\" : \"B\" }\n}\nvar s = Student(name: \"Asha\", marks: 95)\nprint(s.grade)",
        "output": "A",
        "exercise": "Model a Rectangle struct with computed area and perimeter properties.",
        "mistake": "Expecting two struct copies to share changes like class references.",
        "interview": {
          "q": "When should you choose a struct over a class?",
          "a": "For independent values like models and points; choose a class when shared identity or inheritance matters."
        }
      }
    ]
  },
  {
    "id": "rust",
    "name": "Rust",
    "icon": "Rs",
    "color": "#dea584",
    "desc": "Memory-safe systems programming without a garbage collector — ownership and borrowing checked at compile time.",
    "topics": [
      {
        "title": "First Program and Cargo",
        "definition": "Cargo is Rust's build tool and package manager. Programs start at fn main, and println! is a macro — note the exclamation mark — that prints formatted text.",
        "points": [
          "cargo new app creates a project; cargo run builds and runs.",
          "{} placeholders are filled by arguments in order.",
          "Statements end with semicolons; expressions do not.",
          "rustfmt and clippy keep code idiomatic."
        ],
        "code": "fn main() {\n    let name = \"Asha\";\n    println!(\"Hello, {}!\", name);\n}",
        "output": "Hello, Asha!",
        "exercise": "Print a line with your name, age and city using three placeholders.",
        "mistake": "Forgetting the ! after println, which the compiler reports as an unknown function.",
        "interview": {
          "q": "Why is println! a macro and not a function?",
          "a": "Macros can accept a variable number of arguments and check the format string at compile time."
        }
      },
      {
        "title": "Variables and Mutability",
        "definition": "Variables are immutable by default with let; add mut to allow change. Shadowing lets you reuse a name with a new value or even a new type.",
        "points": [
          "Types are inferred but can be annotated: let x: i32 = 5.",
          "const values need explicit types and constant expressions.",
          "Integer types encode size and sign: u8, i64, usize.",
          "Underscores in numbers like 1_000_000 aid readability."
        ],
        "code": "fn main() {\n    let mut score = 80;\n    score += 15;\n    let score = score * 2;\n    println!(\"{}\", score);\n}",
        "output": "190",
        "exercise": "Use shadowing to turn a string \"42\" into a number and double it.",
        "mistake": "Trying to reassign an immutable variable instead of adding mut.",
        "interview": {
          "q": "What is shadowing in Rust?",
          "a": "Declaring a new variable with the same name, hiding the old one — allowed even with a different type."
        }
      },
      {
        "title": "Control Flow: if, loop and match",
        "definition": "if is an expression that returns a value. loop runs until break, while checks a condition, and for iterates over ranges and collections.",
        "points": [
          "let x = if cond { 1 } else { 2 }; needs matching types.",
          "break can return a value from loop.",
          "for i in 1..=5 includes 5; 1..5 excludes it.",
          "match must cover every case, using _ as catch-all."
        ],
        "code": "fn main() {\n    let mut sum = 0;\n    for i in 1..=5 {\n        sum += i;\n    }\n    println!(\"{}\", sum);\n}",
        "output": "15",
        "exercise": "Print FizzBuzz for 1 to 20 using match on a tuple of remainders.",
        "mistake": "Writing if (condition) with parentheses out of C habit — Rust warns.",
        "interview": {
          "q": "Why must match be exhaustive?",
          "a": "So no input slips through unhandled; the compiler verifies every variant is covered."
        }
      },
      {
        "title": "Functions and Expressions",
        "definition": "Functions declare parameter and return types with ->. The last expression without a semicolon is the return value — a small detail with big effects.",
        "points": [
          "fn add(a: i32, b: i32) -> i32 is a full signature.",
          "return exits early; the final expression returns implicitly.",
          "Blocks { } are expressions and can yield values.",
          "Closures look like |x| x + 1."
        ],
        "code": "fn square(n: i32) -> i32 {\n    n * n\n}\n\nfn main() {\n    println!(\"{}\", square(9));\n}",
        "output": "81",
        "exercise": "Write a function returning the larger of two numbers as an expression.",
        "mistake": "Adding a semicolon after the final expression, turning the return into ().",
        "interview": {
          "q": "What does the unit type () mean?",
          "a": "It represents no meaningful value, like void — functions without -> return it."
        }
      },
      {
        "title": "Ownership and Borrowing",
        "definition": "Each value has one owner; when the owner goes out of scope the value is dropped. Borrowing with & lets code use a value without taking ownership.",
        "points": [
          "Assigning a String moves it; the old name becomes invalid.",
          "&T is a shared borrow; &mut T is an exclusive borrow.",
          "Many readers or one writer — never both at once.",
          "Copy types like integers duplicate instead of moving."
        ],
        "code": "fn greet(name: &String) {\n    println!(\"Hi {}\", name);\n}\n\nfn main() {\n    let name = String::from(\"Asha\");\n    greet(&name);\n    println!(\"Still mine: {}\", name);\n}",
        "output": "Hi Asha\nStill mine: Asha",
        "exercise": "Write a function that borrows a vector and returns its largest value.",
        "mistake": "Using a value after moving it into a function that takes ownership.",
        "interview": {
          "q": "How does ownership prevent memory bugs without a GC?",
          "a": "The compiler tracks lifetimes and drops values deterministically, so no dangling pointers or double frees can occur."
        }
      },
      {
        "title": "Structs, Enums and match",
        "definition": "Structs group named fields; enums represent one of several variants, each possibly carrying data. match destructures them safely.",
        "points": [
          "impl blocks add methods; &self borrows the instance.",
          "Option<T> is an enum: Some(value) or None.",
          "Result<T, E> models success or failure.",
          "if let handles a single pattern concisely."
        ],
        "code": "enum Shape {\n    Circle(f64),\n    Square(f64),\n}\n\nfn area(shape: &Shape) -> f64 {\n    match shape {\n        Shape::Circle(r) => 3.14159 * r * r,\n        Shape::Square(s) => s * s,\n    }\n}\n\nfn main() {\n    println!(\"{}\", area(&Shape::Square(4.0)));\n}",
        "output": "16",
        "exercise": "Add a Rectangle variant and handle it in the match.",
        "mistake": "Forgetting a variant in match — the compiler refuses until it is covered.",
        "interview": {
          "q": "Why does Rust have no null?",
          "a": "Option<T> makes absence explicit, so missing values must be handled instead of crashing at runtime."
        }
      },
      {
        "title": "Vectors, Strings and Error Handling",
        "definition": "Vec<T> is a growable list; String is owned, growable text while &str is a borrowed slice. The ? operator propagates errors from functions returning Result.",
        "points": [
          "vec![1, 2, 3] builds a vector quickly.",
          "push appends; indexing panics out of bounds, get returns Option.",
          "String::from and .to_string() create owned strings.",
          "unwrap panics on Err — reserve it for prototypes."
        ],
        "code": "fn main() {\n    let mut marks = vec![80, 90];\n    marks.push(70);\n    let total: i32 = marks.iter().sum();\n    println!(\"{} {}\", marks.len(), total);\n}",
        "output": "3 240",
        "exercise": "Parse a list of numeric strings into integers, skipping invalid ones with filter_map.",
        "mistake": "Indexing a vector with a computed position that may exceed its length.",
        "interview": {
          "q": "What does the ? operator do?",
          "a": "It returns the error early from the current function, or unwraps the success value — replacing repetitive match code."
        }
      }
    ]
  },
  {
    "id": "dart",
    "name": "Dart",
    "icon": "Dart",
    "color": "#0175c2",
    "desc": "Google's language for Flutter apps — null-safe, fast to learn and able to compile to native code and JavaScript.",
    "topics": [
      {
        "title": "Dart First Program and print",
        "definition": "Dart programs start at void main(). print writes a line, and string interpolation with $name or ${expression} embeds values in text.",
        "points": [
          "Statements end with semicolons.",
          "dart run app.dart executes a file directly.",
          "Single and double quotes both make strings.",
          "Comments use // and /* */."
        ],
        "code": "void main() {\n  var name = \"Asha\";\n  print(\"Hello, $name!\");\n}",
        "output": "Hello, Asha!",
        "exercise": "Print a bill line with item, quantity and total using interpolation.",
        "mistake": "Forgetting semicolons, which Dart requires unlike Kotlin.",
        "interview": {
          "q": "Where is Dart mainly used today?",
          "a": "Flutter apps for mobile, web and desktop from one codebase, plus server and CLI tools."
        }
      },
      {
        "title": "Variables, final and const",
        "definition": "var infers a type; final sets a value once at runtime; const fixes it at compile time. Dart is null-safe: types are non-nullable unless marked with ?.",
        "points": [
          "int, double, bool and String are core types.",
          "num is the parent of int and double.",
          "late promises a non-null value will be set before use.",
          "final lists can still grow; const lists cannot change."
        ],
        "code": "void main() {\n  final city = \"Delhi\";\n  const pi = 3.14159;\n  String? nickname;\n  print(\"$city $pi ${nickname ?? \"none\"}\");\n}",
        "output": "Delhi 3.14159 none",
        "exercise": "Declare a final joining date and a const tax rate, then compute a price.",
        "mistake": "Assigning null to a String instead of String? under null safety.",
        "interview": {
          "q": "What is the difference between final and const?",
          "a": "final is assigned once at runtime; const must be a compile-time constant and is deeply immutable."
        }
      },
      {
        "title": "Conditions and Loops",
        "definition": "if-else, switch and ternary ?: choose paths; for, for-in, while and do-while repeat work. Dart conditions must be bool.",
        "points": [
          "for (var item in list) walks a collection.",
          "switch cases need break or an empty case to fall through.",
          "?. calls safely on null; ?? gives a default.",
          "Cascade notation .. chains calls on one object."
        ],
        "code": "void main() {\n  var sum = 0;\n  for (var i = 1; i <= 5; i++) {\n    sum += i;\n  }\n  print(sum);\n}",
        "output": "15",
        "exercise": "Print a multiplication table and mark even results.",
        "mistake": "Using a number as a condition, like if (count) — Dart rejects it.",
        "interview": {
          "q": "What does the cascade operator .. do?",
          "a": "It performs several operations on the same object without repeating its name, returning the object."
        }
      },
      {
        "title": "Functions and Named Parameters",
        "definition": "Functions can use arrow syntax for one expression, optional positional parameters in [], and named parameters in {} — the style Flutter widgets use everywhere.",
        "points": [
          "required marks a named parameter as mandatory.",
          "Default values follow = in the parameter list.",
          "Functions are values and can be passed as callbacks.",
          "Anonymous functions look like (x) => x * 2."
        ],
        "code": "int square(int n) => n * n;\n\nString greet({required String name, String city = \"Delhi\"}) {\n  return \"Hi $name from $city\";\n}\n\nvoid main() {\n  print(square(9));\n  print(greet(name: \"Asha\"));\n}",
        "output": "81\nHi Asha from Delhi",
        "exercise": "Write a function with named width and height returning rectangle area.",
        "mistake": "Calling a named parameter positionally without its label.",
        "interview": {
          "q": "Why does Flutter favour named parameters?",
          "a": "Widget trees stay readable: each property is labelled, and optional ones can be omitted."
        }
      },
      {
        "title": "Lists, Maps and Sets",
        "definition": "List is an ordered collection, Map holds key-value pairs, and Set keeps unique values. Collection-if and spread ... build them declaratively.",
        "points": [
          "[1, 2, 3] is a list; {\"a\": 1} a map; {1, 2} a set.",
          "map, where and fold transform collections lazily or eagerly.",
          "Spread ... inserts another collection's elements.",
          "Collection for builds elements inside a literal."
        ],
        "code": "void main() {\n  var marks = [70, 85, 90];\n  var passed = marks.where((m) => m >= 80).toList();\n  print(passed);\n  var scores = {\"Asha\": 95};\n  print(scores[\"Asha\"]);\n}",
        "output": "[85, 90]\n95",
        "exercise": "Remove duplicates from a list using a Set, keeping first-seen order.",
        "mistake": "Expecting map lookup of a missing key to throw — it returns null.",
        "interview": {
          "q": "What is collection-if in Dart?",
          "a": "An if inside a list literal that conditionally includes an element, common in Flutter UI code."
        }
      },
      {
        "title": "Classes and Constructors",
        "definition": "Classes bundle fields and methods. Named constructors, factory constructors and initializer lists cover flexible object creation.",
        "points": [
          "this.name in a constructor assigns the field directly.",
          "Getters and setters look like properties.",
          "extends inherits; implements adopts an interface.",
          "Mixins with with reuse behaviour without inheritance."
        ],
        "code": "class Student {\n  final String name;\n  int marks;\n  Student(this.name, this.marks);\n  String get grade => marks >= 90 ? \"A\" : \"B\";\n}\n\nvoid main() {\n  var s = Student(\"Asha\", 95);\n  print(\"${s.name}: ${s.grade}\");\n}",
        "output": "Asha: A",
        "exercise": "Create a BankAccount class with deposit and a balance getter.",
        "mistake": "Forgetting to initialise a non-nullable field in the constructor.",
        "interview": {
          "q": "What is a factory constructor?",
          "a": "A constructor that can return an existing or subclass instance instead of always creating a new one."
        }
      },
      {
        "title": "Async, Future and await",
        "definition": "Dart is single-threaded with an event loop. Future represents a value arriving later; async and await make asynchronous code read like synchronous code.",
        "points": [
          "An async function always returns a Future.",
          "await pauses only that function, not the whole app.",
          "Use try-catch around await for errors.",
          "Streams deliver many values over time; listen to consume."
        ],
        "code": "Future<String> fetchName() async {\n  await Future.delayed(Duration(seconds: 1));\n  return \"Asha\";\n}\n\nvoid main() async {\n  print(\"Loading...\");\n  print(await fetchName());\n}",
        "output": "Loading...\nAsha",
        "exercise": "Simulate downloading marks with a delay, then print the average.",
        "mistake": "Forgetting await and printing the Future object instead of its value.",
        "interview": {
          "q": "How does Dart handle async without threads?",
          "a": "An event loop processes queued tasks; await suspends a function and resumes it when its Future completes."
        }
      }
    ]
  },
  {
    "id": "bash",
    "name": "Bash",
    "icon": "$_",
    "color": "#4eaa25",
    "desc": "The shell language of Linux terminals and automation scripts — files, pipes, loops and glue between programs.",
    "topics": [
      {
        "title": "Bash First Script and echo",
        "definition": "A Bash script is a text file of commands, starting with the shebang #!/bin/bash so the system knows which interpreter to run. echo prints text.",
        "points": [
          "Make it executable with chmod +x script.sh.",
          "Run it as ./script.sh from its folder.",
          "# starts a comment.",
          "printf gives precise formatting when echo is not enough."
        ],
        "code": "#!/bin/bash\necho \"Hello, Bash!\"",
        "output": "Hello, Bash!",
        "exercise": "Write a script that prints today's date and your username.",
        "mistake": "Forgetting chmod +x and getting Permission denied.",
        "interview": {
          "q": "What does the shebang line do?",
          "a": "It tells the kernel which interpreter to launch for the script, here /bin/bash."
        }
      },
      {
        "title": "Variables and Quoting",
        "definition": "Variables are assigned with no spaces around =. Reference them as $name, and quote expansions as \"$name\" to survive spaces and empty values.",
        "points": [
          "name=value assigns; $name reads; ${name} is explicit.",
          "Single quotes are literal; double quotes expand variables.",
          "$(command) captures a command's output.",
          "export shares a variable with child processes."
        ],
        "code": "#!/bin/bash\nname=\"Asha Verma\"\ncity=\"Delhi\"\necho \"$name lives in $city\"",
        "output": "Asha Verma lives in Delhi",
        "exercise": "Store a file name with spaces and print it safely quoted.",
        "mistake": "Writing name = value with spaces, which Bash reads as a command.",
        "interview": {
          "q": "Why quote variable expansions?",
          "a": "Unquoted values split on spaces and expand globs, so a name like \"My File\" becomes two arguments."
        }
      },
      {
        "title": "Input and Arguments",
        "definition": "read takes a line from the user. Script arguments arrive as $1, $2 and so on, with $# counting them and \"$@\" expanding them all safely.",
        "points": [
          "read -p \"Prompt: \" var shows a prompt first.",
          "$0 is the script's own name.",
          "shift drops the first argument.",
          "Check $# before using $1 to avoid empty values."
        ],
        "code": "#!/bin/bash\necho \"Script: $0\"\necho \"First argument: $1\"\necho \"Total arguments: $#\"",
        "output": "Script: ./greet.sh\nFirst argument: Asha\nTotal arguments: 1",
        "exercise": "Accept a name as an argument, or ask with read if none is given.",
        "mistake": "Using $* unquoted, which mangles arguments containing spaces.",
        "interview": {
          "q": "What is the difference between \"$@\" and \"$*\"?",
          "a": "\"$@\" keeps each argument separate; \"$*\" joins them into one string."
        }
      },
      {
        "title": "Conditions and test",
        "definition": "if runs a command and checks its exit status: 0 means success. The [ ] test builtin compares strings, numbers and files.",
        "points": [
          "-f file tests existence; -d tests a directory.",
          "Use -eq, -lt, -gt for numbers; = and != for strings.",
          "[[ ]] is Bash's safer, more powerful test.",
          "&& and || chain commands by success or failure."
        ],
        "code": "#!/bin/bash\nmarks=72\nif [ \"$marks\" -ge 40 ]; then\n  echo \"Pass\"\nelse\n  echo \"Fail\"\nfi",
        "output": "Pass",
        "exercise": "Check whether a given file exists and print its size if it does.",
        "mistake": "Writing [ $marks -ge 40] without a space before ], breaking the test.",
        "interview": {
          "q": "Why does if check exit status instead of a boolean?",
          "a": "In shell, every command reports success or failure by exit code, so conditions are just commands."
        }
      },
      {
        "title": "Loops over Lists and Files",
        "definition": "for loops over words, numbers and file globs; while reads lines or repeats until a condition fails. Globs like *.txt expand to matching file names.",
        "points": [
          "for i in {1..5} generates a number range.",
          "Quote \"$file\" so names with spaces survive.",
          "while IFS= read -r line reads a file line by line.",
          "break and continue control loop flow."
        ],
        "code": "#!/bin/bash\nfor i in 1 2 3; do\n  echo \"Round $i\"\ndone",
        "output": "Round 1\nRound 2\nRound 3",
        "exercise": "Rename every .txt file in a folder by adding a backup prefix in the printed plan.",
        "mistake": "Looping over $(ls) output, which breaks on file names with spaces.",
        "interview": {
          "q": "Why avoid parsing ls in scripts?",
          "a": "ls output is for humans; spaces and special characters in names get mangled — use globs instead."
        }
      },
      {
        "title": "Functions and Exit Status",
        "definition": "Functions group commands under a name and receive arguments like scripts. return sets the function's exit status, 0 for success.",
        "points": [
          "Define with name() { ...; } before calling it.",
          "local keeps variables inside the function.",
          "$? holds the last command's exit status.",
          "set -e exits the script on the first failure."
        ],
        "code": "#!/bin/bash\ngreet() {\n  local name=\"$1\"\n  echo \"Hello, $name\"\n}\ngreet \"Asha\"\necho \"Status: $?\"",
        "output": "Hello, Asha\nStatus: 0",
        "exercise": "Write a function that checks if a directory exists and returns 0 or 1.",
        "mistake": "Using return to send back a string — it only carries a status code.",
        "interview": {
          "q": "How do you return a value from a Bash function?",
          "a": "Echo it and capture with $(func), or set a global variable; return only sets the exit status."
        }
      },
      {
        "title": "Pipes, Redirection and Text Tools",
        "definition": "Pipes | send one command's output into the next. > writes to a file, >> appends, and tools like grep, sort, wc and cut slice text quickly.",
        "points": [
          "2> redirects errors; 2>&1 merges them into output.",
          "grep -i searches case-insensitively; grep -c counts matches.",
          "sort | uniq -c counts repeated lines.",
          "head and tail show the start or end of a file."
        ],
        "code": "#!/bin/bash\necho -e \"banana\\napple\\nbanana\" | sort | uniq -c",
        "output": "      1 apple\n      2 banana",
        "exercise": "Count how many lines in a log file contain the word error, ignoring case.",
        "mistake": "Using > on an important file and wiping it instead of >> to append.",
        "interview": {
          "q": "What is the difference between > and >>?",
          "a": "'>' truncates the file before writing; '>>' appends to the existing content."
        }
      }
    ]
  }
];
