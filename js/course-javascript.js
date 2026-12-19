window.CCC_COURSE_JAVASCRIPT = [
  {
    "title": "Module 1: JavaScript Fundamentals",
    "assignment": "Build a marks calculator page: take a student name and marks in three subjects, then show total, percentage, grade and pass or fail using variables, operators, conditions and a loop. Test it with at least five different students.",
    "test": [
      {
        "q": "Which keyword creates a variable whose value cannot be reassigned?",
        "options": [
          "var",
          "let",
          "const",
          "static"
        ],
        "answer": 2
      },
      {
        "q": "What does typeof null return in JavaScript?",
        "options": [
          "null",
          "undefined",
          "object",
          "boolean"
        ],
        "answer": 2
      },
      {
        "q": "Which loop is best when you do not know in advance how many times it will run?",
        "options": [
          "for",
          "while",
          "for...of",
          "forEach"
        ],
        "answer": 1
      }
    ],
    "topics": [
      {
        "title": "Introduction to JavaScript",
        "definition": "JavaScript is the programming language of the web browser. HTML gives a page structure and CSS gives it style, but JavaScript makes it react, for example when a button click shows a message or a price updates without reloading the page. It also runs outside browsers, such as on servers with Node.js.",
        "points": [
          "Runs in every modern browser without installation",
          "Makes pages interactive: clicks, forms, animations, live data",
          "Code can be written inside a script tag or a separate .js file",
          "It is case-sensitive: Name and name are different"
        ],
        "code": "<button onclick=\"greet()\">Click me</button>\n<p id=\"msg\"></p>\n<script>\nfunction greet() {\n  document.getElementById('msg').textContent = 'Welcome to JavaScript!';\n}\n</script>",
        "output": "Clicking the button shows: Welcome to JavaScript!",
        "exercise": "Make a button that changes a paragraph from 'Not started' to your name and today's date.",
        "mistake": "Writing JavaScript inside a style tag or forgetting the closing script tag, so nothing runs.",
        "interview": {
          "q": "Is JavaScript the same as Java?",
          "a": "No. They are different languages with different syntax and uses; the similar name was mainly for marketing."
        }
      },
      {
        "title": "JavaScript engines and execution",
        "definition": "A JavaScript engine is the part of the browser that reads and runs your code, like V8 in Chrome and SpiderMonkey in Firefox. It first parses the code, then compiles frequently used parts into fast machine code while the program runs. Think of it as a translator who gets faster at sentences you repeat often. Understanding this pipeline explains why syntax errors stop a whole script and why long tasks freeze the page.",
        "points": [
          "V8 powers Chrome and Node.js; other browsers have their own engines",
          "Parsing checks syntax before execution begins",
          "Just-in-time compilation makes repeated code faster",
          "JavaScript runs on a single main thread in the browser",
          "The call stack and event loop decide the order code actually runs in"
        ],
        "code": "console.log('Step 1: parse');\nlet total = 0;\nfor (let i = 1; i <= 3; i++) total += i;\nconsole.log('Step 2: total =', total);",
        "output": "Step 1: parse\nStep 2: total = 6",
        "exercise": "Run a loop that adds numbers 1 to 100 and print the result; note how quickly it finishes.",
        "mistake": "Assuming a syntax error later in the file still lets earlier lines run — parsing fails for the whole script block first.",
        "interview": {
          "q": "What does JIT compilation mean?",
          "a": "Code is compiled to machine code during execution, so hot, frequently run parts become faster."
        }
      },
      {
        "title": "Variables var let const",
        "definition": "Variables are named boxes that store values. Use const for values that should not be reassigned, let for values that change, and avoid var in new code because it ignores block scope. For example, a shop's GST rate is const, but the items in your cart keep changing, so that count is let. Choosing the right keyword prevents accidental reassignment and confusing scope bugs.",
        "points": [
          "const: cannot be reassigned, and must be given a value at once",
          "let: block-scoped, can be reassigned",
          "var: function-scoped and hoisted; avoid in modern code",
          "Names can contain letters, digits, _ and $, but cannot start with a digit",
          "Prefer const by default, let when reassignment is needed, and avoid var in new code"
        ],
        "code": "const gstRate = 0.18;\nlet cartItems = 2;\ncartItems = cartItems + 1;\nconsole.log('Items:', cartItems, 'GST rate:', gstRate);",
        "output": "Items: 3 GST rate: 0.18",
        "exercise": "Store your name in const, your age in let, increase age by 1, and print both.",
        "mistake": "Trying to reassign a const, or thinking const makes an object's properties unchangeable — it only fixes the reference.",
        "interview": {
          "q": "Can you change a property of a const object?",
          "a": "Yes. const prevents reassigning the variable, not mutating the object it points to."
        }
      },
      {
        "title": "Data types",
        "definition": "Every value in JavaScript has a type. The main primitive types are string, number, boolean, undefined, null, bigint and symbol, while objects, arrays and functions are reference types. A form field always gives a string, even if the user typed digits, so knowing types prevents calculation surprises.",
        "points": [
          "typeof tells you the type of a value",
          "Numbers cover both integers and decimals; there is no separate int",
          "undefined means declared but not given a value; null means intentionally empty",
          "Arrays and functions are special kinds of objects"
        ],
        "code": "console.log(typeof 'hello');\nconsole.log(typeof 42);\nconsole.log(typeof true);\nconsole.log(typeof undefined);\nconsole.log(typeof [1, 2, 3]);",
        "output": "string\nnumber\nboolean\nundefined\nobject",
        "exercise": "Create one variable of each primitive type and print its value with typeof.",
        "mistake": "Expecting typeof null to be 'null' — it returns 'object', a famous historical bug.",
        "interview": {
          "q": "What is the difference between null and undefined?",
          "a": "undefined is the default for a variable with no value; null is a value a programmer sets to mean 'empty on purpose'."
        }
      },
      {
        "title": "Operators",
        "definition": "Operators perform actions on values: arithmetic (+, -, *, /, %), comparison (===, !==, >, <) and logical (&&, ||, !). In a shopping app, multiplication finds the bill, comparison checks if the bill crosses the free-delivery limit, and logical operators combine conditions.",
        "points": [
          "% gives the remainder, useful for even/odd checks",
          "=== compares value and type; prefer it over ==",
          "&& needs both sides true; || needs at least one true",
          "++ and -- increase or decrease a value by one"
        ],
        "code": "let price = 499, qty = 3;\nlet bill = price * qty;\nconsole.log('Bill:', bill);\nconsole.log('Free delivery:', bill >= 999);\nconsole.log('Even qty:', qty % 2 === 0);",
        "output": "Bill: 1497\nFree delivery: true\nEven qty: false",
        "exercise": "For a number stored in a variable, print whether it is divisible by both 3 and 5.",
        "mistake": "Using a single = for comparison, which assigns a value instead of comparing.",
        "interview": {
          "q": "What does 5 + '5' give, and 5 - '5'?",
          "a": "'55' because + joins strings, but 0 because - forces both sides to numbers."
        }
      },
      {
        "title": "Type conversion and coercion",
        "definition": "Conversion is when you deliberately change a type, such as Number('42'). Coercion is when JavaScript changes types automatically during an operation, such as '5' * 2 becoming 10. Automatic changes save typing but can cause bugs, so convert input values yourself before calculating. The safe habit is to convert values explicitly and compare with === so JavaScript never guesses for you.",
        "points": [
          "Number(), String() and Boolean() convert explicitly",
          "+ with a string joins text; -, *, / convert to numbers",
          "Falsy values: false, 0, '', null, undefined, NaN",
          "parseInt and parseFloat read numbers from the start of a string",
          "Strict equality === compares without coercion; loose equality == coerces first, so prefer ==="
        ],
        "code": "let input = '250';\nconsole.log(input + 50);\nconsole.log(Number(input) + 50);\nconsole.log(Boolean(''), Boolean('hi'));",
        "output": "25050\n300\nfalse true",
        "exercise": "Take the string '72.5' and print it as a number plus 10, then as a whole number using parseInt.",
        "mistake": "Adding form input directly without Number(), so '10' + '20' becomes '1020' instead of 30.",
        "interview": {
          "q": "Why is [] + [] an empty string?",
          "a": "Arrays are converted to strings first; an empty array becomes '', so '' + '' is ''."
        }
      },
      {
        "title": "Input",
        "definition": "Input means data that comes into your program from the user or from the page. In a browser the common ways are prompt(), which pops up a small box asking for text, and reading the value of a form field such as an input element. Whatever the user types always arrives as a string, even if they typed digits. So before doing maths with input, you normally convert it with Number().",
        "points": [
          "prompt() shows a popup and returns the typed text, or null if the user presses Cancel",
          "document.getElementById('name').value reads what is typed in a form field",
          "Input is always a string: '25' is text, not the number 25",
          "Convert numeric input with Number(), parseInt() or parseFloat() before calculating",
          "Always check for empty or invalid input, because users can type anything"
        ],
        "code": "let ageText = prompt('Enter your age');\nlet age = Number(ageText);\nconsole.log('Age next year:', age + 1);",
        "output": "If the user types 20, the console shows: Age next year: 21",
        "exercise": "Take a price and quantity with two prompt() calls, convert both to numbers, and print the total bill.",
        "mistake": "Adding prompt() values directly: '10' + '20' gives the text '1020', not 30, because prompt returns strings.",
        "interview": {
          "q": "What does prompt() return when the user clicks Cancel?",
          "a": "It returns null. So check for null or empty text before converting and using the value."
        }
      },
      {
        "title": "Output",
        "definition": "Output means showing a result to the user or to yourself while testing. console.log() prints in the browser developer console and is best for debugging, because normal users never see it. To show something on the page itself, you change the textContent of an element, and alert() shows a popup that blocks the page until it is closed. Template literals with backticks make it easy to mix text and values in one message.",
        "points": [
          "console.log() is for developers; check it in DevTools (F12), Console tab",
          "element.textContent = value shows the result on the page for users",
          "alert() shows a popup; use it rarely because it blocks the page",
          "Template literals: `Total is ${total}` inserts a value inside text",
          "console.table() prints arrays and objects in a neat table for debugging"
        ],
        "code": "let name = 'Asha';\nlet marks = 92;\nconsole.log(`Student ${name} scored ${marks}`);\ndocument.getElementById('result').textContent = `${name}: ${marks}`;",
        "output": "Console shows: Student Asha scored 92, and the page element with id \"result\" shows: Asha: 92",
        "exercise": "Show a shopping total three ways: in the console, in a paragraph on the page, and with console.table() for the items array.",
        "mistake": "Using alert() for every message, or forgetting that console.log output is invisible to normal page visitors.",
        "interview": {
          "q": "What is the difference between textContent and innerHTML for output?",
          "a": "textContent inserts plain text safely. innerHTML parses HTML tags, so putting user input into innerHTML can allow script injection (XSS)."
        }
      },
      {
        "title": "Conditional statements",
        "definition": "Conditions let a program choose different paths, like a traffic signal deciding stop or go. Use if and else if for ranges, else for the remaining case, and switch when one value has many fixed options such as day names. A ternary operator gives a short two-way choice.",
        "points": [
          "Only the first true branch runs; the rest are skipped",
          "switch needs break, otherwise execution falls through",
          "Ternary: condition ? valueIfTrue : valueIfFalse",
          "Order conditions from most specific to most general"
        ],
        "code": "let marks = 78;\nlet grade;\nif (marks >= 90) grade = 'A';\nelse if (marks >= 75) grade = 'B';\nelse if (marks >= 50) grade = 'C';\nelse grade = 'Fail';\nconsole.log('Grade:', grade);",
        "output": "Grade: B",
        "exercise": "Print 'Child', 'Teen', 'Adult' or 'Senior' based on an age variable.",
        "mistake": "Writing if (marks = 90) with one equals sign, which assigns 90 and is always truthy.",
        "interview": {
          "q": "When is switch better than if-else?",
          "a": "When comparing one value against many fixed options, switch is cleaner and easier to scan."
        }
      },
      {
        "title": "Loops",
        "definition": "Loops repeat work without copying code, like printing roll numbers 1 to 30. A for loop suits a known count, while suits an unknown count, and for...of walks through array items directly. Every loop needs a way to finish, otherwise the page freezes.",
        "points": [
          "for: start, condition and update in one line",
          "while checks the condition before each round",
          "do...while runs at least once",
          "break stops a loop; continue skips to the next round"
        ],
        "code": "let sum = 0;\nfor (let i = 1; i <= 5; i++) sum += i;\nconsole.log('Sum 1 to 5:', sum);\nfor (let fruit of ['mango', 'banana']) console.log(fruit);",
        "output": "Sum 1 to 5: 15\nmango\nbanana",
        "exercise": "Print the multiplication table of 7 from 7 x 1 to 7 x 10 using a loop.",
        "mistake": "Forgetting to update the loop variable in a while loop, creating an infinite loop.",
        "interview": {
          "q": "Difference between for...in and for...of?",
          "a": "for...in gives keys or indexes; for...of gives the values of an iterable like an array."
        }
      }
    ]
  },
  {
    "title": "Module 2: Functions and Scope",
    "assignment": "Write a small library of helper functions: isEven, factorial, countVowels, reverseText and a bill calculator with discount. Use a closure-based counter to track how many times the bill calculator was called, and print results for sample inputs.",
    "test": [
      {
        "q": "What does a function return if it has no return statement?",
        "options": [
          "0",
          "null",
          "undefined",
          "false"
        ],
        "answer": 2
      },
      {
        "q": "Which feature lets an inner function remember variables from its outer function?",
        "options": [
          "Hoisting",
          "Closure",
          "Recursion",
          "Coercion"
        ],
        "answer": 1
      },
      {
        "q": "Arrow functions differ from normal functions mainly because they...",
        "options": [
          "run faster",
          "cannot return values",
          "cannot take parameters",
          "have no own this"
        ],
        "answer": 3
      }
    ],
    "topics": [
      {
        "title": "Function Declarations",
        "definition": "A function declaration creates a named function using the function keyword followed by a name. Because declarations are hoisted, JavaScript knows about them before the code runs, so you can call the function even above the place where it is written. This makes declarations a good choice for main helper functions in a script. The name also appears in error stack traces, which makes debugging easier.",
        "points": [
          "Syntax: function name(parameters) { ... } — the name is compulsory",
          "Hoisted completely: callable before its definition line",
          "Creates a binding in the current scope, like a variable holding the function",
          "Good default choice for named, reusable helper functions",
          "In strict mode, declarations inside blocks are scoped to that block"
        ],
        "code": "console.log(greet('Ravi'));\n\nfunction greet(name) {\n  return 'Hello, ' + name;\n}",
        "output": "Hello, Ravi",
        "exercise": "Declare a function areaOfCircle(radius) and call it before its definition to prove hoisting works.",
        "mistake": "Expecting a function declaration inside an if block to be available everywhere; in strict mode it is block-scoped.",
        "interview": {
          "q": "Why can you call a function declaration before it appears in the code?",
          "a": "Declarations are hoisted: the engine registers the whole function during the creation phase, before executing lines top to bottom."
        }
      },
      {
        "title": "Function Expressions",
        "definition": "A function expression creates a function as a value and usually stores it in a variable. The function itself can be anonymous, or it can have its own internal name. Unlike declarations, expressions are not hoisted with their value, so calling the variable before the assignment line gives an error. Expressions are the natural way to pass a function as an argument, return it from another function, or store it in an array or object.",
        "points": [
          "Syntax: const add = function (a, b) { return a + b; };",
          "Not usable before the assignment line: the variable is in the temporal dead zone for let/const",
          "The function is a value, so it can be passed, returned and stored like data",
          "An optional inner name helps recursion and stack traces",
          "Arrow functions are a shorter form of function expression"
        ],
        "code": "const square = function (n) {\n  return n * n;\n};\nconsole.log(square(6));\n\nconst ops = [square, function (n) { return n + 10; }];\nconsole.log(ops[1](5));",
        "output": "36\n15",
        "exercise": "Store three function expressions in an array (double, triple, square) and call each with the number 4 in a loop.",
        "mistake": "Calling the variable before the expression line runs, expecting hoisting like a declaration — it throws a ReferenceError.",
        "interview": {
          "q": "Function declaration vs function expression: what is the key difference?",
          "a": "A declaration is hoisted with its body and needs a name. An expression is created when that line runs and is treated as a value."
        }
      },
      {
        "title": "Parameters",
        "definition": "Parameters are the names written inside the brackets when you define a function, and arguments are the actual values you pass when you call it. Parameters act like local variables that receive those argument values in order. If you pass fewer arguments than parameters, the missing ones become undefined, and extra arguments are simply ignored unless you collect them with a rest parameter. You can also give a parameter a default value that is used when no argument is passed.",
        "points": [
          "Parameters are in the definition; arguments are in the call",
          "Values are matched by position: first argument goes to first parameter",
          "Missing arguments become undefined; extra arguments are ignored",
          "Default values: function greet(name = 'Guest') uses Guest if nothing is passed",
          "Primitive arguments are copied; objects are passed by reference, so changes inside can affect the original"
        ],
        "code": "function bill(price, qty = 1, gstRate = 0.18) {\n  return price * qty * (1 + gstRate);\n}\nconsole.log(bill(500));\nconsole.log(bill(500, 2));\nconsole.log(bill(500, 2, 0.05));",
        "output": "590\n1180\n1050",
        "exercise": "Write a function discount(price, percent = 10) and call it with one argument and with two arguments.",
        "mistake": "Confusing parameters with arguments, or expecting JavaScript to error when argument counts do not match — it silently uses undefined or ignores extras.",
        "interview": {
          "q": "What happens if a function is called with fewer arguments than parameters?",
          "a": "The remaining parameters become undefined, unless they have default values, in which case the defaults are used."
        }
      },
      {
        "title": "Return Values",
        "definition": "The return statement sends a value back from a function to the place that called it, and immediately stops the function. That returned value can be stored in a variable, printed, or used inside a bigger expression. If a function has no return statement, or return with nothing after it, it returns undefined. A function returns only one value, but that value can be an array or object holding many pieces of data.",
        "points": [
          "return value; ends the function and hands the value to the caller",
          "No return statement means the function returns undefined",
          "Code written after return in the same block never runs",
          "Return an object or array when you need to send back several values",
          "console.log inside a function is not a return; the caller gets undefined"
        ],
        "code": "function stats(a, b) {\n  return { sum: a + b, product: a * b };\n}\nconst result = stats(4, 5);\nconsole.log(result.sum, result.product);\n\nfunction noReturn() { console.log('hi'); }\nconsole.log(noReturn());",
        "output": "9 20\nhi\nundefined",
        "exercise": "Write a function that returns an object with min, max and average of three numbers, then print each property.",
        "mistake": "Printing a value inside the function but forgetting return, then wondering why the caller receives undefined.",
        "interview": {
          "q": "Can a function return more than one value?",
          "a": "Directly, no — only one value. But that value can be an array or object containing many values, which the caller can destructure."
        }
      },
      {
        "title": "Arrow functions",
        "definition": "Arrow functions are a shorter way to write functions, using => between parameters and body. With one parameter the brackets are optional, and a single expression can be returned without braces or the return keyword. They are very common in array methods and event handlers.",
        "points": [
          "const add = (a, b) => a + b; returns the sum directly",
          "Braces in the body mean you must write return yourself",
          "Arrow functions do not have their own this or arguments",
          "They cannot be used as constructors with new"
        ],
        "code": "const double = n => n * 2;\nconst greet = name => 'Hello ' + name;\nconsole.log(double(21));\nconsole.log(greet('Ravi'));",
        "output": "42\nHello Ravi",
        "exercise": "Convert a normal function that finds the larger of two numbers into an arrow function.",
        "mistake": "Writing () => { n * 2 } and expecting a value back — braces need an explicit return.",
        "interview": {
          "q": "Why do arrow functions help inside setTimeout in objects?",
          "a": "They keep the surrounding this, so this still points to the object instead of the global scope."
        }
      },
      {
        "title": "Callback functions",
        "definition": "A callback is a function passed into another function, to be called later when some work finishes. It is like leaving your phone number at a shop so they call you when your order is ready. Callbacks power button clicks, timers and array methods.",
        "points": [
          "You pass the function itself, not its result: fn, not fn()",
          "The receiving function decides when to call it",
          "Callbacks can receive data, such as the clicked event",
          "Too many nested callbacks create hard-to-read 'callback hell'"
        ],
        "code": "function processOrder(item, done) {\n  console.log('Preparing', item);\n  done(item);\n}\nprocessOrder('pizza', function (item) {\n  console.log(item, 'is ready!');\n});",
        "output": "Preparing pizza\npizza is ready!",
        "exercise": "Write a function repeat(times, action) that calls action with the current count.",
        "mistake": "Writing setTimeout(sayHi(), 1000), which calls sayHi immediately instead of after one second.",
        "interview": {
          "q": "How is a callback different from a normal function call?",
          "a": "You hand the function over and the other code calls it later, often after an event or async task."
        }
      },
      {
        "title": "Scope and lexical scope",
        "definition": "Scope decides where a variable can be used. Variables declared inside a block or function stay inside it, while outer variables are visible to inner code. Lexical scope means this visibility is decided by where code is written, like nested rooms where inner rooms can see out but outsiders cannot see in. This written-position rule is exactly what makes closures possible, because inner functions remember their birthplace scope.",
        "points": [
          "Global scope: visible everywhere; use sparingly",
          "Function scope: var lives here",
          "Block scope: let and const live inside { }",
          "Inner code can read outer variables, not the reverse",
          "Lexical scope is fixed by where code is written, not by where a function is called from"
        ],
        "code": "let school = 'City School';\nfunction classroom() {\n  let bench = 12;\n  console.log(school, 'bench', bench);\n}\nclassroom();\nconsole.log(school);",
        "output": "City School bench 12\nCity School",
        "exercise": "Create a block with a let variable inside and try printing it outside; observe the error.",
        "mistake": "Declaring a variable inside an if block and using it after the block ends.",
        "interview": {
          "q": "What is the scope chain?",
          "a": "The chain of nested scopes JavaScript searches, from innermost to global, to find a variable."
        }
      },
      {
        "title": "Hoisting",
        "definition": "Hoisting means declarations are lifted to the top of their scope before code runs. Function declarations arrive ready to call, var variables arrive as undefined, and let or const variables exist but cannot be touched until their line, which is called the temporal dead zone.",
        "points": [
          "Only declarations are hoisted, not assignments",
          "var gives undefined before its line; let/const throw an error",
          "Function declarations are fully hoisted",
          "Declare variables at the top to avoid confusion"
        ],
        "code": "console.log(a);\nvar a = 10;\nsayHi();\nfunction sayHi() { console.log('Hi!'); }",
        "output": "undefined\nHi!",
        "exercise": "Predict, then run: print a let variable before declaring it and read the error message.",
        "mistake": "Assuming hoisting moves the assigned value up too, so a var prints its final value early.",
        "interview": {
          "q": "What is the temporal dead zone?",
          "a": "The period from the start of a block until a let/const declaration runs, during which using it throws a ReferenceError."
        }
      },
      {
        "title": "Closures",
        "definition": "A closure forms when an inner function remembers variables from the outer function, even after the outer function has finished. It works like a backpack: the inner function carries the variables it needs wherever it goes. Closures power private counters, memoisation and many library patterns.",
        "points": [
          "The inner function keeps a live link, not a copy",
          "Each call to the outer function creates fresh private variables",
          "Closures give data privacy without classes",
          "Event handlers often close over loop variables"
        ],
        "code": "function makeCounter() {\n  let count = 0;\n  return function () {\n    count++;\n    return count;\n  };\n}\nconst next = makeCounter();\nconsole.log(next(), next(), next());",
        "output": "1 2 3",
        "exercise": "Make a closure that remembers a starting balance and returns deposit(amount) behaviour.",
        "mistake": "Using var in a loop with timers, so every callback shares the same final value instead of its own.",
        "interview": {
          "q": "Why does the counter not reset on each call?",
          "a": "count lives in the closure environment created once by makeCounter, and the returned function keeps updating it."
        }
      },
      {
        "title": "Recursion",
        "definition": "Recursion is when a function calls itself with a smaller input until it reaches a simple stopping case, called the base case. It suits problems that contain smaller copies of themselves, like folders inside folders or calculating factorial.",
        "points": [
          "Every recursive function needs a base case",
          "Each call must move closer to the base case",
          "Calls stack up in memory until the base case returns",
          "Deep recursion can cause a stack overflow"
        ],
        "code": "function factorial(n) {\n  if (n <= 1) return 1;\n  return n * factorial(n - 1);\n}\nconsole.log(factorial(5));",
        "output": "120",
        "exercise": "Write a recursive function that returns the sum of numbers from 1 to n.",
        "mistake": "Forgetting the base case, so the function calls itself forever and crashes with a stack overflow.",
        "interview": {
          "q": "Recursion or loop — which is better for factorial?",
          "a": "A loop uses less memory; recursion is clearer for tree-like data such as nested folders or menus."
        }
      },
      {
        "title": "Higher-order functions",
        "definition": "A higher-order function either takes another function as input or returns one. Array methods like map and filter are everyday examples, and a function that builds custom greeters is another. This style lets you reuse the 'how to loop' part and only supply the 'what to do' part.",
        "points": [
          "map, filter and reduce are higher-order functions",
          "Returning functions enables closures and configuration",
          "They reduce repeated loop code",
          "Keep the passed function small and focused"
        ],
        "code": "function applyToAll(list, fn) {\n  let result = [];\n  for (let item of list) result.push(fn(item));\n  return result;\n}\nconsole.log(applyToAll([1, 2, 3], n => n * 10));",
        "output": "[10, 20, 30]",
        "exercise": "Write a higher-order function that keeps only items passing a test function you pass in.",
        "mistake": "Passing fn() instead of fn, so the result value is passed where a function is expected.",
        "interview": {
          "q": "Name two built-in higher-order functions.",
          "a": "map and filter (also reduce, forEach, setTimeout and addEventListener). "
        }
      }
    ]
  },
  {
    "title": "Module 3: Arrays and Objects",
    "assignment": "Build a student record manager in the console: an array of student objects with name and marks, then use map, filter and reduce to print names in uppercase, students scoring 75+, class average, and the topper. Save the data as JSON and read it back.",
    "test": [
      {
        "q": "Which method returns a new array of the same length with transformed items?",
        "options": [
          "map",
          "filter",
          "reduce",
          "forEach"
        ],
        "answer": 0
      },
      {
        "q": "What does JSON.parse do?",
        "options": [
          "Turns an object into text",
          "Deletes keys",
          "Sorts an array",
          "Turns JSON text into a JavaScript value"
        ],
        "answer": 3
      },
      {
        "q": "Which structure stores unique values only?",
        "options": [
          "Map",
          "Array",
          "Set",
          "Object"
        ],
        "answer": 2
      }
    ],
    "topics": [
      {
        "title": "Array Creation",
        "definition": "An array is an ordered list of values stored in one variable, written with square brackets. You create one with an array literal like [10, 20, 30], or build it from something else using Array.from(). Arrays can hold mixed types, but in practice one array usually holds one kind of item, such as marks or names. Every item has an index starting from 0, and the length property tells you how many items there are.",
        "points": [
          "Array literal [] is the normal way: const marks = [80, 90, 75];",
          "Indexes start at 0, so the last item is at length - 1",
          "Array.from('abc') makes ['a', 'b', 'c']; Array.from({length: 3}, (_, i) => i) makes [0, 1, 2]",
          "new Array(3) creates 3 empty slots, not [3] — a common surprise",
          "Array.isArray(value) checks whether something is really an array"
        ],
        "code": "const marks = [80, 90, 75];\nconst letters = Array.from('MCA');\nconst numbers = Array.from({ length: 5 }, (_, i) => i + 1);\nconsole.log(marks.length, marks[0], marks[marks.length - 1]);\nconsole.log(letters);\nconsole.log(numbers);",
        "output": "3 80 75\n[ 'M', 'C', 'A' ]\n[ 1, 2, 3, 4, 5 ]",
        "exercise": "Create an array of your five subjects, an array of numbers 1 to 10 with Array.from, and print both lengths.",
        "mistake": "Writing new Array(5) expecting [5]; it creates an array of length 5 with empty slots.",
        "interview": {
          "q": "What is the difference between [3] and new Array(3)?",
          "a": "[3] is an array containing the number 3. new Array(3) is an array of length 3 with empty slots and no values."
        }
      },
      {
        "title": "Array Manipulation",
        "definition": "Manipulating an array means adding, removing or changing its items after creation. push() and pop() work at the end, unshift() and shift() work at the start, and splice() can insert or delete anywhere. These methods change the original array, which is called mutation. When you must not disturb the original, copy it first with slice() or the spread operator and change the copy.",
        "points": [
          "push(item) adds at the end; pop() removes and returns the last item",
          "unshift(item) adds at the start; shift() removes and returns the first item",
          "splice(index, deleteCount, ...items) inserts or removes in the middle",
          "slice(start, end) copies a part without changing the original",
          "sort() changes the original and sorts as text by default: pass (a, b) => a - b for numbers"
        ],
        "code": "const cart = ['pen', 'book'];\ncart.push('bag');\ncart.unshift('pencil');\nconsole.log(cart);\nconsole.log(cart.pop());\ncart.splice(1, 1, 'notebook');\nconsole.log(cart);",
        "output": "[ 'pencil', 'pen', 'book', 'bag' ]\nbag\n[ 'pencil', 'notebook', 'book' ]",
        "exercise": "Start with an empty to-do array, add three tasks, remove the first, insert one in the middle, and print after each step.",
        "mistake": "Using sort() on numbers without a compare function, so [10, 9, 80] sorts as [10, 80, 9] because it compares as strings.",
        "interview": {
          "q": "Which array methods mutate the original array?",
          "a": "push, pop, shift, unshift, splice, sort and reverse mutate. slice, map, filter and concat return new arrays."
        }
      },
      {
        "title": "Array methods map filter reduce",
        "definition": "map transforms every item into a new array, filter keeps only items passing a test, and reduce combines all items into one value such as a total. Together they replace many manual loops and read like a sentence: take prices, keep costly ones, add them up. Together they replace most manual loops with short, readable data pipelines.",
        "points": [
          "None of the three changes the original array",
          "map: same length out as in",
          "filter: same or fewer items out",
          "reduce takes an accumulator and a starting value",
          "These three chain together: filter first, then map, then reduce to a single value"
        ],
        "code": "let prices = [100, 250, 80, 400];\nlet costly = prices.filter(p => p >= 200);\nlet total = prices.reduce((sum, p) => sum + p, 0);\nconsole.log(costly);\nconsole.log('Total:', total);",
        "output": "[250, 400]\nTotal: 830",
        "exercise": "From marks [45, 78, 32, 90], use filter for pass marks and map to add 5 grace marks to each.",
        "mistake": "Forgetting the starting value in reduce on an empty array, which throws an error.",
        "interview": {
          "q": "map vs forEach — what is the key difference?",
          "a": "map returns a new array; forEach returns undefined and is only for side effects."
        }
      },
      {
        "title": "Object Properties",
        "definition": "An object groups related data as key-value pairs, called properties, inside curly braces. You read a property with dot notation like student.name, or bracket notation like student['name'] when the key is stored in a variable or contains spaces. Properties can be added, changed and deleted at any time unless the object is frozen. Object.keys(), Object.values() and Object.entries() let you list what is inside.",
        "points": [
          "Dot notation for fixed names; bracket notation for dynamic keys",
          "Adding is simple assignment: student.city = 'Delhi';",
          "delete student.city removes a property completely",
          "Reading a missing property gives undefined, not an error",
          "Object.keys / values / entries convert an object into arrays for looping"
        ],
        "code": "const student = { name: 'Asha', marks: 92 };\nstudent.city = 'Delhi';\nconst key = 'marks';\nconsole.log(student.name, student[key]);\nconsole.log(Object.keys(student));\ndelete student.city;\nconsole.log(student);",
        "output": "Asha 92\n[ 'name', 'marks', 'city' ]\n{ name: 'Asha', marks: 92 }",
        "exercise": "Create a book object with title, author and price; add a discount property, print all keys, then delete discount.",
        "mistake": "Using dot notation with a variable key, like student.key, which looks for a property literally named \"key\".",
        "interview": {
          "q": "When must you use bracket notation instead of dot notation?",
          "a": "When the key is dynamic (stored in a variable), or is not a valid identifier, such as containing spaces or starting with a digit."
        }
      },
      {
        "title": "Object Methods",
        "definition": "A method is a function stored as a property of an object, so the object can do actions, not just hold data. Inside a method, the keyword this refers to the object the method was called on, letting it read that object's own properties. The short syntax greet() { ... } inside an object literal is the modern way to write methods. Arrow functions should not be used as methods when you need this, because they take this from the surrounding scope instead.",
        "points": [
          "Method = function property: const obj = { greet() { ... } };",
          "this inside a normal method is the object before the dot at call time",
          "Methods can read and update the object's own properties through this",
          "Arrow function methods do not get their own this — avoid them here",
          "Extracting a method into a variable loses this unless you bind() it"
        ],
        "code": "const account = {\n  holder: 'Ravi',\n  balance: 1000,\n  deposit(amount) {\n    this.balance += amount;\n    return this.balance;\n  }\n};\nconsole.log(account.deposit(250));\nconsole.log(account.holder, account.balance);",
        "output": "1250\nRavi 1250",
        "exercise": "Make a rectangle object with width and height properties and area() and perimeter() methods using this.",
        "mistake": "Using an arrow function as a method and finding this is undefined or the global object instead of your object.",
        "interview": {
          "q": "What does this refer to inside an object method?",
          "a": "The object the method was called on — the value before the dot, decided at call time, not where the method was written."
        }
      },
      {
        "title": "Destructuring",
        "definition": "Destructuring unpacks values from arrays or objects into variables in one line, like taking items out of a bag and naming each one. It makes code shorter when a function receives a big object but needs only two fields.",
        "points": [
          "Object destructuring matches by property name",
          "Array destructuring matches by position",
          "Rename with colon: const {name: studentName} = obj",
          "Default values fill in when a property is missing"
        ],
        "code": "let user = { name: 'Kiran', city: 'Pune', age: 21 };\nlet { name, city } = user;\nlet [first, second] = [10, 20, 30];\nconsole.log(name, city, first, second);",
        "output": "Kiran Pune 10 20",
        "exercise": "Destructure a product object into title and price, and swap two variables using array destructuring.",
        "mistake": "Using the wrong property name in object destructuring, which silently gives undefined.",
        "interview": {
          "q": "How do you swap two variables without a third one?",
          "a": "[a, b] = [b, a] using array destructuring."
        }
      },
      {
        "title": "Spread Operator",
        "definition": "The spread operator, written as three dots, expands an array or object into individual items where separate values are expected. It is the easiest way to copy an array, merge two arrays, or pass array items as separate function arguments. With objects it copies properties into a new object, which is how you update state without mutating the original. The copy is shallow: nested objects inside are still shared.",
        "points": [
          "[...arr] makes a shallow copy of an array",
          "[...a, ...b] merges arrays; {...obj, city: 'Pune'} copies and updates an object",
          "Math.max(...numbers) passes each array item as an argument",
          "Spread works on any iterable, including strings: [...'abc'] gives ['a','b','c']",
          "Copies are shallow: nested arrays/objects are shared, not cloned"
        ],
        "code": "const base = [1, 2, 3];\nconst extended = [...base, 4, 5];\nconsole.log(extended);\nconsole.log(Math.max(...extended));\n\nconst user = { name: 'Asha', city: 'Delhi' };\nconst moved = { ...user, city: 'Pune' };\nconsole.log(user.city, moved.city);",
        "output": "[ 1, 2, 3, 4, 5 ]\n5\nDelhi Pune",
        "exercise": "Merge two subject arrays with spread, copy an object while changing one property, and check the originals are unchanged.",
        "mistake": "Thinking spread makes a deep copy; changing a nested object in the copy also changes it in the original.",
        "interview": {
          "q": "Spread vs rest: how do you tell them apart?",
          "a": "Same three dots, opposite jobs. Spread expands values out in a call or literal; rest collects values together in parameters or destructuring."
        }
      },
      {
        "title": "Rest Operator",
        "definition": "The rest operator also uses three dots, but it collects many values into one array. In a function definition, a rest parameter gathers all remaining arguments, so the function can accept any number of inputs. In destructuring, rest gathers the properties or items you did not name separately. A rest parameter must be the last one, and there can be only one.",
        "points": [
          "function sum(...nums) collects every argument into the array nums",
          "Rest parameter must be last: function f(first, ...others) {}",
          "const [head, ...tail] = [1, 2, 3] gives head 1 and tail [2, 3]",
          "const { name, ...rest } = user separates name from the remaining properties",
          "Rest gives a real array, unlike the old arguments object"
        ],
        "code": "function total(...nums) {\n  return nums.reduce((sum, n) => sum + n, 0);\n}\nconsole.log(total(10, 20, 30));\nconsole.log(total(5));\n\nconst [first, ...others] = ['gold', 'silver', 'bronze'];\nconsole.log(first, others);",
        "output": "60\n5\ngold [ 'silver', 'bronze' ]",
        "exercise": "Write an average(...nums) function and test it with 2, 3 and 5 numbers.",
        "mistake": "Putting a parameter after the rest parameter, which is a syntax error because rest must collect everything remaining.",
        "interview": {
          "q": "Why is rest preferred over the arguments object?",
          "a": "Rest is a real array, so map/filter/reduce work directly, and it only collects the arguments you choose, keeping named parameters clear."
        }
      },
      {
        "title": "Optional chaining",
        "definition": "Optional chaining with ?. safely reads nested properties that might not exist. Instead of crashing when an intermediate value is null or undefined, the whole expression becomes undefined. It is handy for API data where some fields are sometimes missing, like a user without an address.",
        "points": [
          "user?.address?.city never throws for missing parts",
          "Also works for methods: obj.method?.()",
          "Combine with ?? to supply a fallback value",
          "Use it where data is genuinely optional, not everywhere"
        ],
        "code": "let user = { name: 'Asha' };\nconsole.log(user.address?.city);\nconsole.log(user.address?.city ?? 'City not given');",
        "output": "undefined\nCity not given",
        "exercise": "Given an order object that may or may not have a coupon, print the discount safely with a fallback of 0.",
        "mistake": "Writing user.address.city without checking, so one missing address crashes the whole script.",
        "interview": {
          "q": "Difference between ?? and || for fallbacks?",
          "a": "|| also replaces 0 and empty string; ?? only replaces null and undefined."
        }
      },
      {
        "title": "Sets",
        "definition": "A Set is a collection that stores only unique values, so adding the same value twice keeps just one copy. It is perfect for removing duplicates from an array and for fast checking whether a value exists with has(). Sets remember insertion order, and you can loop over them with for...of or convert them back to an array with spread. Values are compared with SameValueZero, so NaN counts as equal to NaN inside a Set.",
        "points": [
          "new Set([1, 2, 2, 3]) keeps [1, 2, 3] — duplicates removed",
          "add(value), delete(value), has(value), clear() and size are the main tools",
          "[...new Set(arr)] is the standard duplicate-removal trick",
          "has() is faster than array includes() for large collections",
          "Objects are stored by reference: two equal-looking objects are both kept"
        ],
        "code": "const tags = new Set(['js', 'css', 'js', 'html', 'css']);\nconsole.log(tags.size);\nconsole.log([...tags]);\nconsole.log(tags.has('css'), tags.has('python'));\ntags.add('react');\nconsole.log(tags.size);",
        "output": "3\n[ 'js', 'css', 'html' ]\ntrue false\n4",
        "exercise": "Remove duplicates from [5, 3, 5, 8, 3, 9] using a Set, then check whether 8 and 7 are present.",
        "mistake": "Expecting set[0] to work like an array index; Sets have no indexes, so convert to an array first if you need positions.",
        "interview": {
          "q": "When would you choose a Set over an array?",
          "a": "When uniqueness matters or you frequently test membership with has(); arrays are better when order, indexes and duplicates matter."
        }
      },
      {
        "title": "Maps",
        "definition": "A Map stores key-value pairs like an object, but the key can be any type: a string, a number, or even an object or function. It remembers the order keys were inserted and gives you a size property directly. You use set() to add, get() to read, has() to check and delete() to remove. Maps are ideal for caches and for counting things, where keys are not just strings.",
        "points": [
          "new Map() then map.set(key, value) and map.get(key)",
          "Keys can be objects, functions or numbers — not only strings like plain objects",
          "size gives the count; objects need Object.keys(obj).length",
          "Loop with for (const [key, value] of map) in insertion order",
          "map.get(missingKey) returns undefined; use has() to test existence"
        ],
        "code": "const marks = new Map();\nmarks.set('Asha', 92);\nmarks.set('Ravi', 85);\nmarks.set('Asha', 95);\nconsole.log(marks.get('Asha'), marks.size);\nfor (const [name, score] of marks) {\n  console.log(name, score);\n}",
        "output": "95 2\nAsha 95\nRavi 85",
        "exercise": "Build a word-count Map from the sentence \"js is fun and js is easy\" and print each word with its count.",
        "mistake": "Using map.key or map['key'] like an object; Maps only work through get() and set().",
        "interview": {
          "q": "Map vs plain object: when is a Map better?",
          "a": "When keys are not strings, when you add/remove entries often, or when you need size and guaranteed insertion order."
        }
      },
      {
        "title": "JSON",
        "definition": "JSON is a text format for exchanging data between a browser and a server, shaped like JavaScript objects but stricter: keys need double quotes and functions are not allowed. JSON.stringify turns a value into JSON text, and JSON.parse turns text back into a value.",
        "points": [
          "APIs almost always send and receive JSON",
          "stringify drops functions and undefined values",
          "parse throws an error on invalid JSON text",
          "Dates become strings in JSON and need converting back"
        ],
        "code": "let student = { name: 'Rohan', marks: 76 };\nlet text = JSON.stringify(student);\nconsole.log(text);\nlet back = JSON.parse(text);\nconsole.log(back.name, back.marks);",
        "output": "{\"name\":\"Rohan\",\"marks\":76}\nRohan 76",
        "exercise": "Convert an array of two product objects to JSON text, parse it back, and print the second product's name.",
        "mistake": "Sending a raw object in a fetch body without JSON.stringify, so the server receives '[object Object]'.",
        "interview": {
          "q": "Is JSON the same as a JavaScript object?",
          "a": "No. JSON is text with strict rules; an object is a live value in memory. parse and stringify convert between them."
        }
      }
    ]
  },
  {
    "title": "Module 4: DOM and Browser Programming",
    "assignment": "Build an interactive notice board: an input and Add button create notice cards, each card has a delete button handled through event delegation, and a counter shows how many notices exist. Style new cards differently when they contain the word 'urgent'.",
    "test": [
      {
        "q": "Which method selects the first element matching a CSS selector?",
        "options": [
          "getElementById",
          "querySelectorAll",
          "getElementsByClassName",
          "querySelector"
        ],
        "answer": 3
      },
      {
        "q": "Event delegation works because events...",
        "options": [
          "are copied",
          "bubble up to ancestors",
          "run twice",
          "skip the target"
        ],
        "answer": 1
      },
      {
        "q": "Which property sets plain text safely without parsing HTML?",
        "options": [
          "textContent",
          "innerHTML",
          "outerHTML",
          "value"
        ],
        "answer": 0
      }
    ],
    "topics": [
      {
        "title": "DOM structure",
        "definition": "The DOM is the browser's tree-shaped model of your page: html at the top, head and body below it, and every element, text and attribute as a node. JavaScript reads and changes this tree, and the browser immediately repaints the page. It is like a family tree where each element has a parent and children.",
        "points": [
          "document is the entry point to the whole tree",
          "Elements, text and comments are all nodes",
          "parentElement, children and nextElementSibling navigate the tree",
          "Changing the DOM changes what the user sees, not the HTML file"
        ],
        "code": "<div id=\"box\"><p>First</p><p>Second</p></div>\n<script>\nlet box = document.getElementById('box');\nconsole.log(box.children.length);\nconsole.log(box.children[0].textContent);\n</script>",
        "output": "2\nFirst",
        "exercise": "Print the tag names of all children of a list element on your page.",
        "mistake": "Trying to select elements before they exist because the script sits in head without defer.",
        "interview": {
          "q": "What is the difference between HTML and the DOM?",
          "a": "HTML is the original text file; the DOM is the live object tree the browser builds from it, which scripts can change."
        }
      },
      {
        "title": "Selecting HTML elements",
        "definition": "Before changing anything, JavaScript must find the element. getElementById finds one element by id, while querySelector and querySelectorAll use familiar CSS selectors. Think of querySelector as asking for 'the first red button' and querySelectorAll as collecting every matching button.",
        "points": [
          "querySelector returns the first match or null",
          "querySelectorAll returns a NodeList you can loop with forEach",
          "IDs should be unique on a page",
          "Cache selections in variables instead of searching repeatedly"
        ],
        "code": "<p class=\"note\">One</p>\n<p class=\"note\">Two</p>\n<script>\nlet notes = document.querySelectorAll('.note');\nnotes.forEach(n => console.log(n.textContent));\n</script>",
        "output": "One\nTwo",
        "exercise": "Select all list items in a menu and print how many there are.",
        "mistake": "Using querySelector for many elements and wondering why only the first one changed.",
        "interview": {
          "q": "NodeList vs array?",
          "a": "A NodeList is array-like with forEach, but methods like map need converting first with [...list]."
        }
      },
      {
        "title": "Changing Content",
        "definition": "Changing content means updating what text or HTML an element shows after the page has loaded. textContent sets or reads the plain text inside an element, which is safe because any tags in the value are shown as text, not run. innerHTML sets actual HTML markup, which is powerful for building lists but dangerous with user input. Changing content this way is how counters, messages and results update without reloading the page.",
        "points": [
          "element.textContent = '...' sets plain text safely",
          "element.innerHTML = '<b>Hi</b>' inserts real HTML elements",
          "Reading textContent gives the visible text; innerHTML gives the markup",
          "Never put untrusted user input into innerHTML — it enables XSS attacks",
          "value is for form fields; textContent is for normal elements"
        ],
        "code": "// Page has: <p id=\"msg\">Waiting</p> and <ul id=\"list\"></ul>\nconst msg = document.getElementById('msg');\nmsg.textContent = 'Result: Pass';\n\nconst items = ['HTML', 'CSS', 'JS'];\ndocument.getElementById('list').innerHTML =\n  items.map(item => '<li>' + item + '</li>').join('');",
        "output": "The paragraph shows \"Result: Pass\" and the list shows three bullet items: HTML, CSS, JS.",
        "exercise": "Build a marks list on the page from an array using innerHTML, and show the average in a paragraph with textContent.",
        "mistake": "Setting innerHTML with user-typed text, allowing injected tags or scripts to run in the page (XSS).",
        "interview": {
          "q": "textContent vs innerHTML: which should you use for user input?",
          "a": "Always textContent for user input. innerHTML only for markup you created yourself and trust."
        }
      },
      {
        "title": "Changing Styles",
        "definition": "JavaScript can change how an element looks by setting its style property, which applies inline CSS. Style names are written in camelCase, so background-color becomes backgroundColor. For bigger changes, toggling CSS classes with classList is cleaner, because the design stays in your stylesheet and JavaScript only switches state. classList.add(), remove(), toggle() and contains() are the four methods you will use most.",
        "points": [
          "element.style.color = 'red' sets one inline style",
          "CSS names become camelCase: font-size becomes fontSize",
          "classList.toggle('dark') adds the class if absent, removes it if present",
          "Prefer classes for themes and states; inline styles for computed values",
          "Reading element.style only shows inline styles, not stylesheet values"
        ],
        "code": "// Page has: <p id=\"box\">Hello</p> and CSS class .highlight { background: yellow; }\nconst box = document.getElementById('box');\nbox.style.color = 'darkgreen';\nbox.style.fontSize = '20px';\nbox.classList.add('highlight');\nconsole.log(box.classList.contains('highlight'));",
        "output": "The paragraph text becomes dark green, 20px, with a yellow highlight background. Console shows: true",
        "exercise": "Make a button that toggles a dark theme class on the body, and another that increases a heading font size each click.",
        "mistake": "Writing element.style.background-color, which JavaScript reads as subtraction; it must be backgroundColor.",
        "interview": {
          "q": "Why prefer classList over setting many inline styles?",
          "a": "Classes keep design in CSS where it belongs, are reusable, and one toggle can change many properties at once."
        }
      },
      {
        "title": "Creating Elements",
        "definition": "Creating elements means building new HTML nodes with JavaScript and inserting them into the page. document.createElement('li') makes an element in memory, you set its text and classes, and then appendChild() or append() puts it into the document where users can see it. This is how dynamic lists, cards and messages are built from data. Building with createElement and textContent is safer than innerHTML because user text cannot inject markup.",
        "points": [
          "document.createElement(tag) creates a node not yet on the page",
          "Set textContent, className and attributes before inserting",
          "parent.appendChild(child) adds at the end; prepend() adds at the start",
          "insertBefore(newNode, referenceNode) places it at an exact position",
          "A DocumentFragment batches many inserts for better performance"
        ],
        "code": "// Page has: <ul id=\"tasks\"></ul>\nconst list = document.getElementById('tasks');\n['Revise JS', 'Practice DOM'].forEach(text => {\n  const li = document.createElement('li');\n  li.textContent = text;\n  list.appendChild(li);\n});\nconsole.log(list.children.length);",
        "output": "The list shows two items, \"Revise JS\" and \"Practice DOM\". Console shows: 2",
        "exercise": "Create product cards (name and price) from an array of objects and append them to a div.",
        "mistake": "Creating an element but forgetting to append it, so nothing appears on the page.",
        "interview": {
          "q": "createElement + textContent vs innerHTML for building lists?",
          "a": "createElement with textContent is safe against HTML injection and lets you attach listeners directly; innerHTML is shorter but risky with user data."
        }
      },
      {
        "title": "Removing Elements",
        "definition": "Removing elements deletes nodes from the page, for example deleting a to-do item or closing a notification. The modern way is element.remove(), which removes the element itself. The older way is parent.removeChild(child), which needs a reference to the parent. To clear a container completely, set its innerHTML to an empty string or loop removing firstChild. Remember that event listeners on removed elements are cleaned up with them, but references in your variables still keep them in memory.",
        "points": [
          "element.remove() is the simplest modern removal",
          "parent.removeChild(child) is the older equivalent",
          "container.innerHTML = '' clears all children at once",
          "element.replaceWith(newElement) swaps one node for another",
          "Removing while looping a live HTMLCollection skips items — convert to an array first"
        ],
        "code": "// Page has: <ul id=\"tasks\"><li>Old task</li><li>Keep me</li></ul>\nconst list = document.getElementById('tasks');\nlist.firstElementChild.remove();\nconsole.log(list.children.length, list.textContent.trim());",
        "output": "Only \"Keep me\" remains in the list. Console shows: 1 Keep me",
        "exercise": "Add a delete button to each to-do item that removes its own list item when clicked.",
        "mistake": "Looping forward over list.children while removing items, which skips every second item because indexes shift.",
        "interview": {
          "q": "What is the difference between remove() and removeChild()?",
          "a": "remove() is called on the element itself. removeChild() is called on the parent and takes the child as an argument; both detach the node."
        }
      },
      {
        "title": "Event handling",
        "definition": "Events are things that happen: clicks, typing, form submission, page load. addEventListener registers a function to run when an event occurs on an element, and the function receives an event object describing what happened. One element can have several listeners for the same event.",
        "points": [
          "addEventListener('click', handler) is the standard way",
          "The event object gives target, type and more",
          "removeEventListener needs the same named function",
          "preventDefault stops the browser's default action"
        ],
        "code": "<button id=\"btn\">Count clicks</button>\n<p id=\"out\">0</p>\n<script>\nlet count = 0;\ndocument.getElementById('btn').addEventListener('click', function () {\n  count++;\n  document.getElementById('out').textContent = count;\n});\n</script>",
        "output": "The number increases by one on every click.",
        "exercise": "Show the live character count as the user types in a textarea.",
        "mistake": "Writing addEventListener('click', handler()) with brackets, which runs the handler immediately.",
        "interview": {
          "q": "onclick attribute vs addEventListener?",
          "a": "addEventListener allows multiple handlers and keeps JavaScript out of HTML; onclick allows only one."
        }
      },
      {
        "title": "Event bubbling and capturing",
        "definition": "When you click a button inside a div, the event travels down from the document to the button (capturing), hits the target, then travels back up (bubbling). By default handlers run during bubbling, so a parent div also 'hears' clicks on its children. stopPropagation halts this journey. Bubbling is the useful default because it enables event delegation, while capturing is rarely needed outside special cases.",
        "points": [
          "Order: capture down, target, bubble up",
          "Most events bubble; focus and blur do not",
          "event.target is where it started; currentTarget is whose handler runs",
          "Pass true as third argument to listen during capture",
          "stopPropagation() halts the journey; event.target is the clicked element, currentTarget is the listening one"
        ],
        "code": "<div id=\"outer\"><button id=\"inner\">Click</button></div>\n<script>\ndocument.getElementById('outer').addEventListener('click', () => console.log('outer'));\ndocument.getElementById('inner').addEventListener('click', () => console.log('inner'));\n</script>",
        "output": "inner\nouter",
        "exercise": "Add click handlers to a card and a button inside it; make the button stop the card handler from running.",
        "mistake": "Being surprised that clicking a child also triggers the parent's handler and toggling something twice.",
        "interview": {
          "q": "How do you stop an event from reaching parent handlers?",
          "a": "Call event.stopPropagation() inside the child handler."
        }
      },
      {
        "title": "Event delegation",
        "definition": "Event delegation puts one listener on a parent instead of many listeners on children, using bubbling to catch events from any child. It works even for elements added later, which makes it perfect for to-do lists and tables. The handler checks event.target to see what was actually clicked.",
        "points": [
          "One listener handles current and future children",
          "Check event.target or closest() to identify the clicked item",
          "Saves memory on long lists",
          "The parent must exist when the listener is attached"
        ],
        "code": "<ul id=\"menu\">\n  <li>Home</li><li>About</li><li>Contact</li>\n</ul>\n<script>\ndocument.getElementById('menu').addEventListener('click', function (e) {\n  if (e.target.tagName === 'LI') console.log('Clicked:', e.target.textContent);\n});\n</script>",
        "output": "Clicking About prints: Clicked: About",
        "exercise": "Build a list where clicking any item marks it with a line-through, using one parent listener.",
        "mistake": "Attaching listeners to items that do not exist yet instead of delegating to their parent.",
        "interview": {
          "q": "Why is delegation better for dynamic lists?",
          "a": "New items work automatically because the listener lives on the stable parent, not on each item."
        }
      },
      {
        "title": "Browser events",
        "definition": "Beyond clicks, the browser fires events for the keyboard, mouse movement, scrolling, resizing, form input and page loading. Choosing the right event matters: input fires on every keystroke, while change fires only when the field loses focus. DOMContentLoaded signals the HTML is ready for scripts.",
        "points": [
          "keydown gives the pressed key in event.key",
          "input fires immediately; change fires on blur",
          "scroll and resize fire rapidly — keep handlers light",
          "DOMContentLoaded waits for HTML, load waits for images too"
        ],
        "code": "<input id=\"search\" placeholder=\"Type here\">\n<p id=\"echo\"></p>\n<script>\ndocument.getElementById('search').addEventListener('input', function (e) {\n  document.getElementById('echo').textContent = 'You typed: ' + e.target.value;\n});\n</script>",
        "output": "The paragraph updates live with every keystroke.",
        "exercise": "Show a 'Back to top' button only after the user scrolls down 300 pixels.",
        "mistake": "Running heavy work directly in a scroll handler, making the page feel laggy.",
        "interview": {
          "q": "DOMContentLoaded vs window load?",
          "a": "DOMContentLoaded fires when HTML is parsed; load waits for images and stylesheets as well."
        }
      }
    ]
  },
  {
    "title": "Module 5: Advanced JavaScript",
    "assignment": "Simulate ordering food: a function returns a Promise that resolves after 2 seconds or rejects randomly, consumed with async/await and try/catch. Log the order of synchronous logs, the promise result and a setTimeout(0) to prove how the event loop schedules work.",
    "test": [
      {
        "q": "Which runs first: a resolved Promise's then callback or setTimeout with 0 ms?",
        "options": [
          "setTimeout",
          "Whichever was written first",
          "Promise then",
          "They run together"
        ],
        "answer": 2
      },
      {
        "q": "What does await do inside an async function?",
        "options": [
          "Blocks the whole browser",
          "Pauses only that function until the promise settles",
          "Makes code synchronous everywhere",
          "Cancels the promise"
        ],
        "answer": 1
      },
      {
        "q": "A stack overflow usually means...",
        "options": [
          "Recursion without a stopping case",
          "Too many variables",
          "A slow network",
          "A missing semicolon"
        ],
        "answer": 0
      }
    ],
    "topics": [
      {
        "title": "Execution context",
        "definition": "An execution context is the environment JavaScript creates to run a piece of code, holding its variables, functions and this value. There is one global context, plus a new one for every function call. Picture each context as a desk with its own papers, set up when the function starts and cleared when it ends.",
        "points": [
          "Creation phase: memory is set aside for declarations",
          "Execution phase: code runs line by line",
          "Each function call gets its own context",
          "The global context is created first and removed last"
        ],
        "code": "let shop = 'City Store';\nfunction bill() {\n  let total = 500;\n  console.log(shop, total);\n}\nbill();",
        "output": "City Store 500",
        "exercise": "Write two functions each declaring a variable with the same name but different values, and print both.",
        "mistake": "Thinking variables from a finished function call are still available afterwards.",
        "interview": {
          "q": "What are the two phases of an execution context?",
          "a": "Memory creation (hoisting declarations) and code execution."
        }
      },
      {
        "title": "Call stack",
        "definition": "The call stack tracks which function is currently running. Calling a function pushes it on top; returning pops it off. It works like a stack of plates: only the top one is active. If functions keep calling each other without returning, the stack overflows and the script crashes.",
        "points": [
          "Last in, first out order",
          "The top frame is the code running right now",
          "Error messages show the stack as a trace",
          "Endless recursion causes 'Maximum call stack size exceeded'"
        ],
        "code": "function first() { second(); }\nfunction second() { third(); }\nfunction third() { console.log('Reached third'); }\nfirst();",
        "output": "Reached third",
        "exercise": "Call a function that throws an error three levels deep and read the stack trace in the console.",
        "mistake": "Writing mutual recursion with no exit condition, overflowing the stack.",
        "interview": {
          "q": "Why does long synchronous code freeze the page?",
          "a": "It occupies the single call stack, so clicks and rendering cannot be processed until it finishes."
        }
      },
      {
        "title": "Event loop",
        "definition": "The event loop is the traffic controller that lets JavaScript handle timers, clicks and network replies without blocking. Synchronous code runs first; then the loop takes callbacks from queues and puts them on the empty call stack. Promise callbacks (microtasks) get priority over timer callbacks (macrotasks).",
        "points": [
          "Call stack must be empty before queued callbacks run",
          "Microtasks (promises) run before macrotasks (timers)",
          "setTimeout delay is a minimum, not a guarantee",
          "Web APIs handle timers and fetch outside the main thread"
        ],
        "code": "console.log('A');\nsetTimeout(() => console.log('B'), 0);\nPromise.resolve().then(() => console.log('C'));\nconsole.log('D');",
        "output": "A\nD\nC\nB",
        "exercise": "Predict the output order of three logs mixed with a promise and two timers, then run to verify.",
        "mistake": "Expecting setTimeout(fn, 0) to run immediately, before the rest of the current code.",
        "interview": {
          "q": "Microtask queue vs callback queue?",
          "a": "Microtasks (promise handlers) are drained completely after each task; macrotasks like timers run one per loop turn."
        }
      },
      {
        "title": "Synchronous and asynchronous programming",
        "definition": "Synchronous code runs line by line, each step waiting for the previous one, like a single queue at a ticket counter. Asynchronous code starts a slow job, such as fetching data, and moves on, handling the result when it arrives. This keeps the page responsive while waiting for the network. So async code never truly runs in parallel with your JavaScript, it simply resumes later when results arrive.",
        "points": [
          "Sync: predictable order, but blocks everything",
          "Async: callbacks, promises or async/await handle results later",
          "Network, timers and file reading are naturally async",
          "JavaScript itself is single-threaded; the browser helps with async work",
          "Asynchronous code still runs on the single main thread; only waiting happens outside it"
        ],
        "code": "console.log('Order placed');\nsetTimeout(() => console.log('Food delivered'), 1000);\nconsole.log('Watching TV while waiting');",
        "output": "Order placed\nWatching TV while waiting\nFood delivered (after 1 second)",
        "exercise": "Print 'Start', schedule 'Middle' after 500 ms, print 'End', and explain the order.",
        "mistake": "Writing code after a fetch call that expects the data to already be there.",
        "interview": {
          "q": "Is setTimeout part of JavaScript itself?",
          "a": "No, it is provided by the browser (or Node) environment; the language core has no timers."
        }
      },
      {
        "title": "Promises",
        "definition": "A Promise represents a value that will arrive later, like a token at a food counter: pending while waiting, fulfilled when ready, rejected if something fails. then handles success, catch handles failure, and finally runs either way. Promises replaced deeply nested callbacks with a readable chain.",
        "points": [
          "Three states: pending, fulfilled, rejected",
          "then returns a new promise, enabling chains",
          "One catch at the end handles errors from earlier steps",
          "Promise.all waits for many promises together"
        ],
        "code": "let order = new Promise(function (resolve, reject) {\n  setTimeout(() => resolve('Pizza ready'), 500);\n});\norder.then(msg => console.log(msg))\n     .catch(err => console.log('Failed:', err));",
        "output": "Pizza ready (after half a second)",
        "exercise": "Create a promise that resolves with a random number after 1 second, or rejects if it is below 0.5.",
        "mistake": "Forgetting to return the inner promise in a then chain, so the next step runs too early with undefined.",
        "interview": {
          "q": "What does Promise.all do if one promise rejects?",
          "a": "It rejects immediately with that error, without waiting for the rest."
        }
      },
      {
        "title": "Async and await",
        "definition": "async/await is a cleaner syntax over promises. Marking a function async makes it return a promise, and await pauses that function until a promise settles, letting asynchronous code read like normal step-by-step code. Errors are handled with ordinary try/catch. Used together they make promise-based code read like normal top-to-bottom code, with try/catch for errors.",
        "points": [
          "await works only inside async functions (or top-level modules)",
          "The pause affects only that function, not the whole page",
          "try/catch replaces .catch for errors",
          "Independent awaits can run in parallel with Promise.all",
          "await only pauses that one async function, never the whole page or other functions"
        ],
        "code": "function wait(ms) {\n  return new Promise(resolve => setTimeout(resolve, ms));\n}\nasync function demo() {\n  console.log('Start');\n  await wait(500);\n  console.log('After wait');\n}\ndemo();",
        "output": "Start\nAfter wait (half a second later)",
        "exercise": "Write an async function that waits 1 second, then prints a fetched-style message inside try/catch.",
        "mistake": "Awaiting independent tasks one by one in sequence, making the total wait unnecessarily long.",
        "interview": {
          "q": "Does await block the browser thread?",
          "a": "No. It suspends only the async function; the event loop keeps handling clicks and rendering."
        }
      },
      {
        "title": "Error handling",
        "definition": "Errors will happen: bad input, failed network, missing data. try/catch lets you attempt risky code and recover gracefully instead of crashing, and throw lets you raise your own errors with clear messages. Like a safety net, it should catch problems at a level where you can actually respond.",
        "points": [
          "Code in try runs; if it throws, catch receives the error",
          "finally runs whether or not an error occurred",
          "throw new Error('message') creates a proper error",
          "Never swallow errors silently with an empty catch"
        ],
        "code": "function divide(a, b) {\n  if (b === 0) throw new Error('Cannot divide by zero');\n  return a / b;\n}\ntry {\n  console.log(divide(10, 0));\n} catch (err) {\n  console.log('Caught:', err.message);\n}",
        "output": "Caught: Cannot divide by zero",
        "exercise": "Wrap JSON.parse of invalid text in try/catch and print a friendly message.",
        "mistake": "Wrapping huge blocks in one try, so you cannot tell which line actually failed.",
        "interview": {
          "q": "When does finally run if try returns a value?",
          "a": "Finally still runs before the function actually returns."
        }
      },
      {
        "title": "Modules and imports/exports",
        "definition": "Modules split code into files that share only what they export, keeping names from colliding. A file exports functions or values, and other files import them by name. It is like a library where each book is separate and you borrow only the chapters you need. Modules also run in strict mode automatically and keep their top-level variables private unless exported.",
        "points": [
          "Named exports: export function add() {} and import { add }",
          "Default export: one main value per file",
          "Browser scripts need type='module' to use imports",
          "Modules run in strict mode and have their own scope",
          "Named exports can be many per file; a default export is one per file and can be renamed on import"
        ],
        "code": "// math.js\nexport function add(a, b) { return a + b; }\nexport const PI = 3.14;\n\n// main.js\nimport { add, PI } from './math.js';\nconsole.log(add(2, 3), PI);",
        "output": "5 3.14",
        "exercise": "Split a string-helper file exporting capitalize and reverse, then import both in a main file.",
        "mistake": "Forgetting the .js extension or ./ in a browser import path, so the module fails to load.",
        "interview": {
          "q": "Named export vs default export?",
          "a": "Named exports are many per file and imported with braces and exact names; a default export is one per file and can be named freely on import."
        }
      }
    ]
  },
  {
    "title": "Module 6: Web APIs and Data Handling",
    "assignment": "Build a mini notes app: a form with validation saves notes to localStorage, notes render as cards with delete buttons, and a counter plus a 'clear all' option persist across reloads. Show a friendly message when storage is empty.",
    "test": [
      {
        "q": "Which HTTP method is used to create a new resource on a server?",
        "options": [
          "POST",
          "GET",
          "DELETE",
          "HEAD"
        ],
        "answer": 0
      },
      {
        "q": "localStorage data survives...",
        "options": [
          "Until the tab closes",
          "Until the browser closes",
          "Until it is explicitly cleared",
          "For one hour"
        ],
        "answer": 2
      },
      {
        "q": "fetch rejects its promise mainly when...",
        "options": [
          "The server returns 404",
          "The JSON is large",
          "The URL has parameters",
          "The network request itself fails"
        ],
        "answer": 3
      }
    ],
    "topics": [
      {
        "title": "Fetch API",
        "definition": "The Fetch API loads data from a server without reloading the page, returning a promise for the response. You then read the body, commonly with response.json(). It is how a weather widget quietly updates temperatures in the background.",
        "points": [
          "fetch returns a promise; use await or then",
          "Check response.ok before trusting the data",
          "response.json() itself returns a promise",
          "Network failure rejects; HTTP error codes do not"
        ],
        "code": "async function loadUser() {\n  let res = await fetch('https://jsonplaceholder.typicode.com/users/1');\n  if (!res.ok) throw new Error('HTTP ' + res.status);\n  let user = await res.json();\n  console.log(user.name, user.email);\n}\nloadUser();",
        "output": "Leanne Graham Sincere@april.biz",
        "exercise": "Fetch a list of posts from a public test API and print the first three titles.",
        "mistake": "Assuming a 404 response rejects the promise — fetch resolves, so check response.ok yourself.",
        "interview": {
          "q": "Why do you need two awaits with fetch?",
          "a": "The first waits for response headers; the second waits for the body to download and parse as JSON."
        }
      },
      {
        "title": "HTTP requests",
        "definition": "HTTP is the request-response language between browser and server. Methods describe intent: GET reads, POST creates, PUT/PATCH updates and DELETE removes. Status codes report the result, such as 200 OK, 404 Not Found and 500 Server Error, like a courier confirming delivery or reporting a wrong address.",
        "points": [
          "GET requests should not change server data",
          "Headers carry metadata like Content-Type and tokens",
          "2xx success, 4xx client error, 5xx server error",
          "Query strings pass small options in the URL"
        ],
        "code": "async function createPost() {\n  let res = await fetch('https://jsonplaceholder.typicode.com/posts', {\n    method: 'POST',\n    headers: { 'Content-Type': 'application/json' },\n    body: JSON.stringify({ title: 'Hello', body: 'First post', userId: 1 })\n  });\n  console.log('Status:', res.status);\n  console.log(await res.json());\n}\ncreatePost();",
        "output": "Status: 201\n{ title: 'Hello', body: 'First post', userId: 1, id: 101 }",
        "exercise": "Send a DELETE request to a test API and print the status code you receive.",
        "mistake": "Forgetting the Content-Type header, so the server cannot understand the JSON body.",
        "interview": {
          "q": "PUT vs PATCH?",
          "a": "PUT replaces the whole resource; PATCH updates only the fields you send."
        }
      },
      {
        "title": "REST API integration",
        "definition": "A REST API exposes resources through predictable URLs, such as /users and /users/5, combined with HTTP methods. Integrating one means fetching collections, showing loading and error states, and rendering results into the page. Good integration always plans for slow networks and empty results.",
        "points": [
          "URLs name resources; methods name actions",
          "Show a loading indicator while waiting",
          "Handle empty lists and errors with friendly messages",
          "Keep API base URL in one constant for easy changes"
        ],
        "code": "const API = 'https://jsonplaceholder.typicode.com';\nasync function showTodos() {\n  let res = await fetch(API + '/todos?userId=1');\n  let todos = await res.json();\n  let done = todos.filter(t => t.completed);\n  console.log('Total:', todos.length, 'Done:', done.length);\n}\nshowTodos();",
        "output": "Total: 20 Done: 11",
        "exercise": "Fetch albums from a test API and render the first five titles as list items with a loading message first.",
        "mistake": "Building the UI only for the success case, leaving a blank page when the request fails.",
        "interview": {
          "q": "What makes an API RESTful?",
          "a": "Resource-based URLs, standard HTTP methods, stateless requests and JSON responses are the main traits."
        }
      },
      {
        "title": "LocalStorage",
        "definition": "LocalStorage is browser storage that keeps small amounts of text data even after the tab or browser is closed. It is used for things like theme preference, a saved draft, or a to-do list that should survive reloads. Data is stored per website origin and only as strings, so objects must be converted with JSON.stringify() before saving and JSON.parse() after reading. The limit is roughly 5 MB, and it is synchronous, so it suits small data only.",
        "points": [
          "localStorage.setItem(key, value), getItem(key), removeItem(key), clear()",
          "Data survives reloads and browser restarts until explicitly removed",
          "Only strings are stored: use JSON.stringify / JSON.parse for objects and arrays",
          "getItem for a missing key returns null",
          "Never store passwords or tokens here; any script on the page can read it"
        ],
        "code": "localStorage.setItem('theme', 'dark');\nconst todos = ['Revise JS', 'Build project'];\nlocalStorage.setItem('todos', JSON.stringify(todos));\n\nconsole.log(localStorage.getItem('theme'));\nconsole.log(JSON.parse(localStorage.getItem('todos')));",
        "output": "dark\n[ 'Revise JS', 'Build project' ]",
        "exercise": "Save a name and favourite subject to localStorage, reload the page, and read them back and display them.",
        "mistake": "Saving an object directly without JSON.stringify, which stores the useless text \"[object Object]\".",
        "interview": {
          "q": "How long does localStorage data live?",
          "a": "Until it is removed by code or the user clears site data. Closing the tab or browser does not delete it."
        }
      },
      {
        "title": "SessionStorage",
        "definition": "SessionStorage works exactly like LocalStorage, with the same setItem and getItem methods, but the data lasts only for one tab session. When the tab is closed, the data is deleted, and each tab has its own separate copy even for the same website. It suits temporary state such as a half-filled multi-step form or a one-time message. Reloading the same tab keeps the data; opening a new tab starts fresh.",
        "points": [
          "Same API as localStorage: setItem, getItem, removeItem, clear",
          "Data is deleted when the tab is closed",
          "Each tab has its own sessionStorage, even on the same site",
          "Reloading the tab keeps the data; duplicating a tab copies it",
          "Also string-only and about 5 MB, so JSON conversion rules apply"
        ],
        "code": "sessionStorage.setItem('step', '2');\nsessionStorage.setItem('draft', JSON.stringify({ title: 'Notes' }));\n\nconsole.log(sessionStorage.getItem('step'));\nconsole.log(JSON.parse(sessionStorage.getItem('draft')).title);",
        "output": "2\nNotes",
        "exercise": "Store the current quiz question number in sessionStorage so a page reload resumes the same question.",
        "mistake": "Expecting sessionStorage data to be shared between tabs or to survive closing the tab, like localStorage does.",
        "interview": {
          "q": "LocalStorage vs SessionStorage: what is the difference?",
          "a": "Lifetime and scope: localStorage persists across tabs and restarts; sessionStorage is per-tab and cleared when the tab closes."
        }
      },
      {
        "title": "Cookies basics",
        "definition": "Cookies are small pieces of text the browser stores and automatically sends with requests to the same site. They remember logins and preferences across visits. Unlike localStorage, cookies travel to the server, have size limits near 4 KB, and can expire on a set date.",
        "points": [
          "document.cookie reads and writes cookies as one string",
          "Set expiry with expires or max-age; otherwise it is a session cookie",
          "HttpOnly cookies cannot be read by JavaScript (safer for sessions)",
          "path=/ makes a cookie available across the whole site"
        ],
        "code": "document.cookie = 'username=Asha; max-age=86400; path=/';\nconsole.log(document.cookie);",
        "output": "username=Asha (plus any other cookies for this site)",
        "exercise": "Set a cookie for a preferred language, then read document.cookie and extract its value.",
        "mistake": "Expecting document.cookie assignment to replace all cookies — each assignment adds or updates one cookie.",
        "interview": {
          "q": "Why are session cookies often HttpOnly?",
          "a": "So JavaScript cannot read them, reducing damage if a page is attacked with injected scripts."
        }
      },
      {
        "title": "Form validation",
        "definition": "Form validation checks user input before it is submitted, catching empty fields, wrong email formats and short passwords early. Built-in attributes like required and type='email' help, but JavaScript adds custom rules and friendly inline messages. Always validate again on the server too.",
        "points": [
          "preventDefault stops submission while you check",
          "Show errors next to fields, not only in an alert",
          "Trim spaces before checking emptiness",
          "Client validation is for experience; server validation is for safety"
        ],
        "code": "<form id=\"signup\">\n  <input id=\"email\" placeholder=\"Email\">\n  <button>Sign up</button>\n  <p id=\"err\"></p>\n</form>\n<script>\ndocument.getElementById('signup').addEventListener('submit', function (e) {\n  let email = document.getElementById('email').value.trim();\n  if (!email.includes('@')) {\n    e.preventDefault();\n    document.getElementById('err').textContent = 'Enter a valid email';\n  }\n});\n</script>",
        "output": "Submitting without @ in the email shows: Enter a valid email",
        "exercise": "Validate a password field: at least 8 characters with one digit, with a live message as the user types.",
        "mistake": "Relying only on browser validation, which an attacker can bypass by sending requests directly.",
        "interview": {
          "q": "Why validate on both client and server?",
          "a": "Client checks give instant feedback; server checks cannot be bypassed and protect the data."
        }
      },
      {
        "title": "File handling basics",
        "definition": "Browsers let users pick files through an input of type file, and JavaScript can read them with FileReader, for example to preview an image before upload. The file object gives name, size and type. Reading is asynchronous because files can be large.",
        "points": [
          "input.files[0] is the selected file",
          "FileReader.readAsDataURL suits image previews",
          "Check file size and type before uploading",
          "URL.createObjectURL makes a quick temporary preview link"
        ],
        "code": "<input type=\"file\" id=\"picker\" accept=\"image/*\">\n<img id=\"preview\" width=\"200\">\n<script>\ndocument.getElementById('picker').addEventListener('change', function (e) {\n  let file = e.target.files[0];\n  if (file) document.getElementById('preview').src = URL.createObjectURL(file);\n});\n</script>",
        "output": "Choosing an image instantly previews it on the page.",
        "exercise": "Let the user pick a text file and display its name, size in KB and first line.",
        "mistake": "Trying to read a file path directly from the user's disk — browsers block this for security; the user must pick the file.",
        "interview": {
          "q": "readAsDataURL vs createObjectURL?",
          "a": "readAsDataURL produces a base64 string you can store or send; createObjectURL makes a lightweight temporary link for display."
        }
      },
      {
        "title": "Browser storage",
        "definition": "Browsers offer several storage options with different strengths: cookies for small server-shared data, localStorage for simple persistence, sessionStorage for tab-only data, and IndexedDB for large structured data like offline app records. Choosing well is like picking between a pocket, a drawer and a warehouse.",
        "points": [
          "Cookies: ~4 KB, sent to server, can expire",
          "localStorage: ~5 MB, synchronous, strings only",
          "IndexedDB: large, structured, asynchronous, more complex",
          "Cache Storage powers offline support in service workers"
        ],
        "code": "let choice = {\n  theme: 'localStorage',\n  sessionId: 'HttpOnly cookie',\n  offlineNotes: 'IndexedDB'\n};\nfor (let key in choice) console.log(key, '->', choice[key]);",
        "output": "theme -> localStorage\nsessionId -> HttpOnly cookie\nofflineNotes -> IndexedDB",
        "exercise": "List three features of an app you use and decide which storage each feature should use, with reasons.",
        "mistake": "Storing large or sensitive data in localStorage, which is small, synchronous and readable by any script on the page.",
        "interview": {
          "q": "When would you choose IndexedDB over localStorage?",
          "a": "For large or structured data, offline apps, or when you need queries and indexes without blocking the main thread."
        }
      }
    ]
  },
  {
    "title": "Module 7: Object-Oriented and Functional JavaScript",
    "assignment": "Model a small bank with classes: an Account base class with a private balance, SavingsAccount and CurrentAccount subclasses with different withdrawal rules, plus a pure function that calculates interest without changing the account. Print a short statement for each account.",
    "test": [
      {
        "q": "Which keyword creates a subclass that inherits from a parent class?",
        "options": [
          "implements",
          "inherits",
          "extends",
          "prototype"
        ],
        "answer": 2
      },
      {
        "q": "A private class field is written with which symbol?",
        "options": [
          "_name",
          "#name",
          "$name",
          "@name"
        ],
        "answer": 1
      },
      {
        "q": "A pure function is one that...",
        "options": [
          "is very short",
          "uses classes",
          "runs asynchronously",
          "always returns the same output for the same input and has no side effects"
        ],
        "answer": 3
      }
    ],
    "topics": [
      {
        "title": "Objects and prototypes",
        "definition": "Every JavaScript object links to a prototype object it can borrow properties and methods from, forming a chain that ends at Object.prototype. When you call arr.push, JavaScript finds push on Array.prototype. This sharing saves memory because methods exist once, not inside every object. So objects and prototypes are one mechanism: every object delegates missing properties to its prototype chain.",
        "points": [
          "Property lookup walks up the prototype chain",
          "Object.create makes an object with a chosen prototype",
          "hasOwnProperty checks the object itself, not the chain",
          "Classes are friendly syntax over prototypes",
          "Object.create(proto) makes an object with a chosen prototype; class syntax is built on this same system"
        ],
        "code": "let animal = { eats: true };\nlet dog = Object.create(animal);\ndog.barks = true;\nconsole.log(dog.barks, dog.eats);\nconsole.log(dog.hasOwnProperty('eats'));",
        "output": "true true\nfalse",
        "exercise": "Create a vehicle prototype with a start method and two objects that inherit from it.",
        "mistake": "Modifying built-in prototypes like Array.prototype, which can break libraries and future language features.",
        "interview": {
          "q": "What is the prototype chain?",
          "a": "The linked list of prototypes JavaScript searches, from the object up to Object.prototype and then null."
        }
      },
      {
        "title": "Constructor functions",
        "definition": "Before classes, JavaScript used constructor functions with the new keyword to create many similar objects. new creates a fresh object, points this at it, links its prototype, and returns it. Shared methods belong on the prototype so every instance reuses one copy.",
        "points": [
          "Constructor names start with a capital letter by convention",
          "new is essential; without it this points elsewhere",
          "Methods on Constructor.prototype are shared",
          "instanceof checks the prototype link"
        ],
        "code": "function Student(name, marks) {\n  this.name = name;\n  this.marks = marks;\n}\nStudent.prototype.result = function () {\n  return this.marks >= 40 ? 'Pass' : 'Fail';\n};\nlet s = new Student('Asha', 72);\nconsole.log(s.name, s.result());",
        "output": "Asha Pass",
        "exercise": "Write a Book constructor with title and price, plus a prototype method applying a discount.",
        "mistake": "Defining methods inside the constructor, creating a separate copy for every object.",
        "interview": {
          "q": "What four things does new do?",
          "a": "Creates an object, links its prototype, binds this, and returns the object unless the constructor returns another object."
        }
      },
      {
        "title": "Classes",
        "definition": "Classes, added in ES6, give a clean syntax for creating objects with a constructor and methods. A class is a blueprint: define it once, then create many instances with new. Under the surface it still uses prototypes.",
        "points": [
          "constructor runs when new creates an instance",
          "Methods are shared through the prototype automatically",
          "static methods belong to the class, not instances",
          "Getters and setters look like properties but run code"
        ],
        "code": "class Circle {\n  constructor(radius) { this.radius = radius; }\n  area() { return Math.PI * this.radius * this.radius; }\n}\nlet c = new Circle(7);\nconsole.log(c.area().toFixed(2));",
        "output": "153.94",
        "exercise": "Create a Rectangle class with width, height, area() and perimeter() methods.",
        "mistake": "Calling a class without new, which throws an error unlike old constructor functions.",
        "interview": {
          "q": "Are classes hoisted like function declarations?",
          "a": "No. Classes are in the temporal dead zone until their definition runs."
        }
      },
      {
        "title": "Inheritance",
        "definition": "Inheritance lets a class reuse and extend another class with extends. The child calls super() to run the parent constructor, then adds its own features. A savings account inherits deposit behaviour from a general account and adds interest, avoiding duplicated code.",
        "points": [
          "extends sets up the prototype chain",
          "super() must run before using this in a child constructor",
          "Child methods can override parent methods",
          "Prefer shallow hierarchies; deep ones get fragile"
        ],
        "code": "class Account {\n  constructor(owner) { this.owner = owner; this.balance = 0; }\n  deposit(amount) { this.balance += amount; }\n}\nclass Savings extends Account {\n  addInterest() { this.balance += this.balance * 0.04; }\n}\nlet acc = new Savings('Meera');\nacc.deposit(1000);\nacc.addInterest();\nconsole.log(acc.owner, acc.balance);",
        "output": "Meera 1040",
        "exercise": "Make a Vehicle class and a Bike subclass that adds a helmet-reminder method.",
        "mistake": "Using this before calling super() in a subclass constructor, which throws a ReferenceError.",
        "interview": {
          "q": "Inheritance vs composition?",
          "a": "Inheritance models 'is-a' and couples classes tightly; composition builds from parts ('has-a') and is often more flexible."
        }
      },
      {
        "title": "Encapsulation",
        "definition": "Encapsulation hides internal data and exposes only safe operations. In modern JavaScript, fields starting with # are truly private to the class. A bank account keeps its balance private so outside code must use deposit and withdraw, which can validate amounts.",
        "points": [
          "#field syntax creates private fields and methods",
          "Public methods act as controlled doors to private data",
          "Validation inside methods protects invariants",
          "Closures are the older way to hide data"
        ],
        "code": "class Wallet {\n  #money = 0;\n  add(amount) { if (amount > 0) this.#money += amount; }\n  show() { return this.#money; }\n}\nlet w = new Wallet();\nw.add(500);\nw.add(-50);\nconsole.log(w.show());",
        "output": "500",
        "exercise": "Build a Counter class with a private count and increment, decrement and value methods.",
        "mistake": "Thinking an underscore prefix like _balance makes a field private — it is only a convention.",
        "interview": {
          "q": "Why encapsulate instead of public fields?",
          "a": "It prevents invalid states, because all changes pass through methods that can validate them."
        }
      },
      {
        "title": "Polymorphism",
        "definition": "Polymorphism means different objects respond to the same method call in their own way. A circle, square and triangle each have an area() method with different formulas, yet code can treat them uniformly in one list. It keeps growing code flexible without long if-else chains.",
        "points": [
          "Same method name, different behaviour per class",
          "Works through overriding in subclasses",
          "Duck typing: if it has the method, it fits",
          "Loops over mixed objects stay simple"
        ],
        "code": "class Square {\n  constructor(side) { this.side = side; }\n  area() { return this.side * this.side; }\n}\nclass Triangle {\n  constructor(base, height) { this.base = base; this.height = height; }\n  area() { return 0.5 * this.base * this.height; }\n}\nlet shapes = [new Square(4), new Triangle(6, 5)];\nshapes.forEach(s => console.log(s.area()));",
        "output": "16\n15",
        "exercise": "Create Email and SMS notifier classes with a send() method and call both in one loop.",
        "mistake": "Writing type-checking if-else chains everywhere instead of letting each object handle its own behaviour.",
        "interview": {
          "q": "What is duck typing?",
          "a": "Judging an object by the methods it has rather than its class: if it walks and quacks like a duck, treat it as one."
        }
      },
      {
        "title": "Functional programming",
        "definition": "Functional programming builds software from small pure functions that transform data without changing it. map, filter and reduce are its everyday tools, and functions can be composed like pipeline stages. The result is predictable code that is easy to test.",
        "points": [
          "Pure functions: same input, same output, no side effects",
          "Prefer transforming data over mutating it",
          "Function composition chains small steps",
          "Avoid shared changing state where possible"
        ],
        "code": "let orders = [120, 450, 80, 300];\nlet bigWithTax = orders\n  .filter(amount => amount >= 200)\n  .map(amount => amount * 1.18);\nconsole.log(bigWithTax);",
        "output": "[531, 354]",
        "exercise": "From a list of names, use filter and map to get uppercase names longer than four letters.",
        "mistake": "Calling a function pure while it secretly modifies a global variable or its argument.",
        "interview": {
          "q": "Why are pure functions easy to test?",
          "a": "They depend only on their inputs, so a test needs no setup of outside state."
        }
      },
      {
        "title": "Immutability",
        "definition": "Immutability means data is never changed in place; instead you create updated copies. Spread syntax makes this easy for arrays and objects. It prevents spooky bugs where one part of an app changes data another part still relies on, and it is central to libraries like React.",
        "points": [
          "Copy with spread, then change the copy",
          "Object.freeze blocks changes to an object",
          "Immutable updates make change detection easy",
          "Shallow copies still share nested objects"
        ],
        "code": "let user = { name: 'Kiran', city: 'Pune' };\nlet moved = { ...user, city: 'Mumbai' };\nconsole.log(user.city);\nconsole.log(moved.city);",
        "output": "Pune\nMumbai",
        "exercise": "Add an item to a cart array immutably and show the original array is unchanged.",
        "mistake": "Using push on state arrays in React-style code, so the UI does not notice the change.",
        "interview": {
          "q": "Does Object.freeze make nested objects immutable?",
          "a": "No, freeze is shallow; nested objects need freezing separately."
        }
      }
    ]
  },
  {
    "title": "Module 8: Professional JavaScript Development",
    "assignment": "Take a messy 50-line script you wrote earlier and professionalise it: enable strict mode, rename variables clearly, split it into small functions, add three unit tests for its core logic, and note one performance and one security improvement you made.",
    "test": [
      {
        "q": "Which line enables strict mode?",
        "options": [
          "'strict';",
          "'use strict';",
          "strict = true;",
          "mode: strict"
        ],
        "answer": 1
      },
      {
        "q": "What does npm install do with no package name?",
        "options": [
          "Installs everything in package.json",
          "Deletes node_modules",
          "Publishes your package",
          "Updates Node"
        ],
        "answer": 0
      },
      {
        "q": "The safest way to insert user text into a page is...",
        "options": [
          "innerHTML",
          "document.write",
          "textContent",
          "eval"
        ],
        "answer": 2
      }
    ],
    "topics": [
      {
        "title": "ES6+ features",
        "definition": "ES6 (2015) and later yearly updates modernised JavaScript with let/const, arrow functions, classes, template literals, destructuring and modules. Newer additions include optional chaining, nullish coalescing and logical assignment. Writing modern syntax makes code shorter and clearer, and tools can transpile it for older browsers.",
        "points": [
          "Template literals embed values with ${ } and allow multi-line text",
          "Default parameters and rest/spread simplify functions",
          "Modules organise code across files",
          "Check browser support for the newest features"
        ],
        "code": "let name = 'Asha', score = 92;\nconsole.log(`${name} scored ${score} marks`);\nlet { length } = 'hello';\nconsole.log('Length:', length);",
        "output": "Asha scored 92 marks\nLength: 5",
        "exercise": "Rewrite an old-style string joining and var-based function using template literals, const and an arrow function.",
        "mistake": "Using a brand-new feature without checking support, breaking the page for users on older browsers.",
        "interview": {
          "q": "What is transpiling?",
          "a": "Converting modern JavaScript into older equivalent code, for example with Babel, so older browsers can run it."
        }
      },
      {
        "title": "Strict mode",
        "definition": "Strict mode, enabled with 'use strict', makes JavaScript stricter: silent mistakes become errors. Assigning to an undeclared variable, which normally creates a global, throws instead. Modules and classes are strict automatically. It is like a careful teacher who points out errors early.",
        "points": [
          "Catches accidental globals and duplicate parameter names",
          "Makes this undefined in plain function calls",
          "Forbids deleting variables and using reserved words",
          "Enable it at the top of a file or function"
        ],
        "code": "'use strict';\nfunction demo() {\n  let total = 10;\n  console.log(total);\n}\ndemo();",
        "output": "10",
        "exercise": "In strict mode, assign to an undeclared variable inside try/catch and print the error name.",
        "mistake": "Adding 'use strict' in the middle of a file where it is just a useless string, not a directive.",
        "interview": {
          "q": "Name two things strict mode forbids.",
          "a": "Accidental global variables and duplicate parameter names (also deleting variables, octal literals)."
        }
      },
      {
        "title": "Debugging",
        "definition": "Debugging is finding why code misbehaves. Browser DevTools let you set breakpoints, step line by line, inspect variables and read the call stack. console.log is quick, but breakpoints show the full picture without editing code. Reproduce the bug first, then narrow it down.",
        "points": [
          "Breakpoints pause execution for inspection",
          "console.table displays arrays of objects neatly",
          "The Sources panel shows scope variables live",
          "Read the first error in the console; later ones may be side effects"
        ],
        "code": "function average(marks) {\n  let total = marks.reduce((s, m) => s + m, 0);\n  console.log('Total:', total, 'Count:', marks.length);\n  return total / marks.length;\n}\nconsole.log(average([80, 90, 70]));",
        "output": "Total: 240 Count: 3\n80",
        "exercise": "Introduce a bug into a marks average function, then find it using a breakpoint and the scope panel.",
        "mistake": "Changing random lines hoping the bug disappears, instead of reproducing and observing it first.",
        "interview": {
          "q": "console.log vs breakpoint — when is each better?",
          "a": "Logs suit quick checks and timing; breakpoints suit inspecting state and stepping through logic."
        }
      },
      {
        "title": "Unit testing",
        "definition": "Unit tests check small pieces of code automatically: give a function an input, assert the expected output. Frameworks like Jest or Vitest run hundreds of tests in seconds. Tests act as a safety net, so refactoring does not silently break working features.",
        "points": [
          "Test one behaviour per test with a clear name",
          "Cover edge cases: empty, zero, negative, very large",
          "Arrange, act, assert is a clean structure",
          "Run tests before every commit or deploy"
        ],
        "code": "function add(a, b) { return a + b; }\nfunction check(actual, expected, label) {\n  console.log(label, actual === expected ? 'PASS' : 'FAIL');\n}\ncheck(add(2, 3), 5, 'adds positives');\ncheck(add(-1, 1), 0, 'handles negatives');",
        "output": "adds positives PASS\nhandles negatives PASS",
        "exercise": "Write three checks for an isEven function, including zero and a negative number.",
        "mistake": "Testing only the happy path, so edge cases break in production.",
        "interview": {
          "q": "What is a mock in testing?",
          "a": "A fake replacement for a dependency, such as an API call, so the unit can be tested in isolation."
        }
      },
      {
        "title": "Performance optimization",
        "definition": "Performance work makes pages load and respond faster. Common wins: avoid unnecessary DOM updates, batch changes, debounce search input, lazy-load heavy content and keep loops efficient. Measure first with DevTools so you fix the real bottleneck, not a guess.",
        "points": [
          "DOM access is slow; cache elements and batch updates",
          "Debounce rapid events like typing and resizing",
          "Avoid layout thrashing: do not read and write styles in a loop",
          "Ship less JavaScript; every kilobyte must be parsed"
        ],
        "code": "let input = document.querySelector('#search');\nlet timer;\ninput.addEventListener('input', function (e) {\n  clearTimeout(timer);\n  timer = setTimeout(() => console.log('Search:', e.target.value), 300);\n});",
        "output": "The search log appears once, 300 ms after typing stops.",
        "exercise": "Render 500 list items twice — once appending one by one, once with a fragment — and compare timings.",
        "mistake": "Optimising code that is not the bottleneck while a huge image or script dominates load time.",
        "interview": {
          "q": "Debounce vs throttle?",
          "a": "Debounce waits until activity stops; throttle limits how often a handler runs during continuous activity."
        }
      },
      {
        "title": "Security basics",
        "definition": "Front-end security protects users from attacks like cross-site scripting (XSS), where injected script runs in a victim's browser. The core rules: never insert untrusted text with innerHTML, never use eval on input, and validate on the server. Treat all user input as hostile until proven safe.",
        "points": [
          "Use textContent for user-provided text",
          "Avoid eval and Function with dynamic strings",
          "Keep tokens out of localStorage where possible",
          "Content Security Policy headers add a strong safety layer"
        ],
        "code": "let userComment = '<img src=x onerror=alert(1)>';\nlet box = document.createElement('div');\nbox.textContent = userComment;\ndocument.body.append(box);\nconsole.log('Shown as plain text, not executed');",
        "output": "The comment appears as visible text; no script runs.",
        "exercise": "Find an innerHTML usage with user input in a practice page and replace it with safe DOM methods.",
        "mistake": "Believing front-end validation alone stops attackers, who can send requests directly to the server.",
        "interview": {
          "q": "What is XSS in one line?",
          "a": "An attacker injects script into a page so it runs in other users' browsers with their session."
        }
      },
      {
        "title": "Memory management",
        "definition": "JavaScript automatically frees memory through garbage collection when objects are no longer reachable. Leaks happen when references linger: forgotten event listeners, timers that never stop, or growing global arrays. Like a room slowly filling with boxes, the page gets slower until it crashes.",
        "points": [
          "Unreachable objects are collected automatically",
          "Remove listeners and clear intervals when done",
          "Detached DOM nodes kept in variables leak memory",
          "DevTools Memory panel helps find leaks"
        ],
        "code": "let cache = [];\nfunction remember(item) {\n  cache.push(item);\n  if (cache.length > 100) cache.shift();\n}\nremember('first');\nconsole.log('Cache size:', cache.length);",
        "output": "Cache size: 1",
        "exercise": "Write a timer that stops itself after five ticks using clearInterval.",
        "mistake": "Keeping every result forever in a global array in a long-lived single-page app.",
        "interview": {
          "q": "How does garbage collection decide what to free?",
          "a": "It frees objects no longer reachable from roots such as globals and the call stack (mark-and-sweep)."
        }
      },
      {
        "title": "Clean code",
        "definition": "Clean code is code other humans can read and change safely. Meaningful names, small functions, consistent formatting and comments that explain why (not what) make a huge difference. You will read your code far more often than you write it, so optimise for the reader.",
        "points": [
          "Names should reveal purpose: totalPrice, not tp",
          "Functions should do one thing and stay short",
          "Remove dead code instead of commenting it out",
          "Formatters like Prettier end style arguments"
        ],
        "code": "function calculateBill(price, quantity, discountPercent) {\n  const subtotal = price * quantity;\n  const discount = subtotal * discountPercent / 100;\n  return subtotal - discount;\n}\nconsole.log(calculateBill(500, 2, 10));",
        "output": "900",
        "exercise": "Refactor a function with single-letter names and nested conditions into clear, small steps.",
        "mistake": "Writing comments that repeat the code ('// add 1') instead of explaining the reason.",
        "interview": {
          "q": "What makes a good function name?",
          "a": "A verb phrase describing what it does, such as fetchUserProfile, without needing to read its body."
        }
      },
      {
        "title": "npm and package management",
        "definition": "npm is the package manager for JavaScript, giving access to millions of libraries. package.json records your project's dependencies and scripts, and node_modules holds the installed code. Installing a library is like borrowing a tested tool instead of building one from scratch. npm is the tool and registry together: it downloads packages, records them in package.json, and runs project scripts.",
        "points": [
          "npm init creates package.json",
          "npm install package adds a dependency",
          "package-lock.json pins exact versions for the team",
          "Audit dependencies; every package is code you trust",
          "package-lock.json pins exact versions so every machine installs identical dependencies"
        ],
        "code": "// package.json (excerpt)\n{\n  \"name\": \"my-app\",\n  \"scripts\": { \"start\": \"node index.js\" },\n  \"dependencies\": { \"lodash\": \"^4.17.21\" }\n}\n// Terminal: npm install   then   npm start",
        "output": "Dependencies install into node_modules and the start script runs.",
        "exercise": "Create a folder, run npm init -y, install a small package and use one of its functions.",
        "mistake": "Committing node_modules to Git instead of package.json and the lock file.",
        "interview": {
          "q": "dependencies vs devDependencies?",
          "a": "dependencies are needed to run the app; devDependencies are only for development, like test tools."
        }
      }
    ]
  },
  {
    "title": "Module 9: Projects and Interview Preparation",
    "assignment": "Pick any two projects from this module, finish them completely with polished UI and error handling, deploy them, and prepare a two-minute explanation of each: problem, features, hardest bug and what you learned. These become your interview portfolio pieces.",
    "test": [
      {
        "q": "In a to-do app, the safest way to render a user-typed task is...",
        "options": [
          "innerHTML with the task text",
          "document.write",
          "textContent on a created element",
          "eval"
        ],
        "answer": 2
      },
      {
        "q": "A weather app should handle which case explicitly?",
        "options": [
          "City not found",
          "Slow network",
          "Missing API key",
          "All of these"
        ],
        "answer": 3
      },
      {
        "q": "For an expense tracker that survives reloads, store data in...",
        "options": [
          "localStorage as JSON",
          "A global variable",
          "A cookie for every expense",
          "The page title"
        ],
        "answer": 0
      }
    ],
    "topics": [
      {
        "title": "Calculator",
        "definition": "Build a working calculator with a display, digit and operator buttons, clear and equals. Features: chained operations, decimal support, keyboard input and safe evaluation without eval. It practises event delegation, state variables and careful number handling.",
        "points": [
          "Keep current value, previous value and operator in variables",
          "One delegated listener handles all buttons",
          "Guard against divide-by-zero and double decimals",
          "Format long results instead of overflowing the display"
        ],
        "code": "let current = '', previous = '', operator = null;\nfunction pressDigit(d) { current += d; render(); }\nfunction pressOperator(op) {\n  previous = current; operator = op; current = '';\n}\nfunction equals() {\n  let a = Number(previous), b = Number(current), result;\n  if (operator === '+') result = a + b;\n  if (operator === '-') result = a - b;\n  if (operator === '*') result = a * b;\n  if (operator === '/') result = b === 0 ? 'Error' : a / b;\n  current = String(result); operator = null; render();\n}\nfunction render() { console.log('Display:', current || '0'); }\npressDigit('1'); pressDigit('2'); pressOperator('+');\npressDigit('3'); equals();",
        "output": "Display: 1\nDisplay: 12\nDisplay: 3\nDisplay: 15",
        "exercise": "Build steps: 1) HTML grid of buttons and display. 2) Delegated click handler. 3) Digit, operator, equals, clear logic. 4) Decimal and backspace. 5) Keyboard support and styling.",
        "mistake": "Using eval on the display string, which is unsafe and breaks on inputs like '5++3'.",
        "interview": {
          "q": "How would you evaluate '2+3*4' with correct precedence?",
          "a": "Use a parser or the shunting-yard algorithm; simple left-to-right gives 20 instead of 14."
        }
      },
      {
        "title": "To-do application",
        "definition": "Build a to-do app where users add tasks, mark them complete, delete them and filter by all/active/done. Persist tasks in localStorage so they survive reloads. This single project practises DOM creation, delegation, arrays of objects and storage together.",
        "points": [
          "Model each task as {id, text, done}",
          "Render the list from state after every change",
          "Save state to localStorage on each update",
          "Use textContent for task text to stay safe"
        ],
        "code": "let tasks = JSON.parse(localStorage.getItem('tasks') || '[]');\nfunction addTask(text) {\n  tasks.push({ id: Date.now(), text: text, done: false });\n  save(); render();\n}\nfunction toggleTask(id) {\n  let t = tasks.find(task => task.id === id);\n  if (t) t.done = !t.done;\n  save(); render();\n}\nfunction save() { localStorage.setItem('tasks', JSON.stringify(tasks)); }\nfunction render() { console.log(tasks); }\naddTask('Learn closures');",
        "output": "[{ id: <timestamp>, text: 'Learn closures', done: false }]",
        "exercise": "Build steps: 1) Input, button and list markup. 2) State array plus render function. 3) Add, toggle and delete with delegation. 4) Filters. 5) localStorage persistence and empty-state message.",
        "mistake": "Editing the DOM directly without updating state, so the saved data and screen drift apart.",
        "interview": {
          "q": "Why render from state instead of patching DOM nodes?",
          "a": "One source of truth keeps UI, filters and storage consistent and makes bugs easier to trace."
        }
      },
      {
        "title": "Weather application using API",
        "definition": "Build a weather app: the user types a city, you fetch current weather from a public API, and show temperature, condition, humidity and an icon. Features include loading and error states, remembering the last searched city, and a Celsius/Fahrenheit toggle.",
        "points": [
          "Use async/await with try/catch around fetch",
          "Show a spinner while loading and a message on failure",
          "Never expose a private API key in front-end code for real apps",
          "Convert units locally instead of refetching"
        ],
        "code": "async function getWeather(city, apiKey) {\n  let url = 'https://api.openweathermap.org/data/2.5/weather?q=' +\n    encodeURIComponent(city) + '&units=metric&appid=' + apiKey;\n  let res = await fetch(url);\n  if (!res.ok) throw new Error('City not found');\n  let data = await res.json();\n  console.log(city, data.main.temp + ' C', data.weather[0].description);\n}\n// getWeather('Pune', 'YOUR_API_KEY');",
        "output": "Pune 29.4 C clear sky (with a valid API key)",
        "exercise": "Build steps: 1) Search form and result card. 2) Fetch with loading state. 3) Render temperature, humidity, wind. 4) Error handling for unknown cities. 5) Save last city and add unit toggle.",
        "mistake": "Forgetting encodeURIComponent, so city names with spaces break the request URL.",
        "interview": {
          "q": "How do you hide an API key in a front-end app?",
          "a": "You cannot fully; route requests through your own small backend that holds the key."
        }
      },
      {
        "title": "Quiz application",
        "definition": "Build a quiz app that shows one question at a time from a data array, tracks the score, gives instant feedback and ends with a result screen and restart. Add a per-question timer and shuffled options for replay value.",
        "points": [
          "Questions as objects: text, options, correct index",
          "State: current index, score, answered flag",
          "Disable options after answering to prevent double scoring",
          "Shuffle a copy of options, tracking the correct answer"
        ],
        "code": "let questions = [\n  { q: '2 + 2 = ?', options: ['3', '4', '5'], answer: 1 },\n  { q: 'Capital of India?', options: ['Mumbai', 'Delhi', 'Pune'], answer: 1 }\n];\nlet index = 0, score = 0;\nfunction answer(choice) {\n  if (choice === questions[index].answer) score++;\n  index++;\n  console.log(index < questions.length ? questions[index].q : 'Score: ' + score);\n}\nconsole.log(questions[0].q);\nanswer(1); answer(0);",
        "output": "2 + 2 = ?\nCapital of India?\nScore: 1",
        "exercise": "Build steps: 1) Question data and start screen. 2) Render question and options. 3) Answer handling with feedback colours. 4) Progress bar and timer. 5) Result screen with restart.",
        "mistake": "Letting users click multiple options for one question and inflating the score.",
        "interview": {
          "q": "How do you shuffle options without losing the correct answer?",
          "a": "Shuffle objects carrying an isCorrect flag, or remember the correct text and find its new index."
        }
      },
      {
        "title": "Expense tracker",
        "definition": "Build an expense tracker to add income and expense entries with amount, category and date, show the running balance and totals, and list history with delete options. Persist everything in localStorage and summarise spending by category.",
        "points": [
          "Entries as objects with type, amount, category, date",
          "Balance and totals computed with reduce",
          "Validate amount is a positive number",
          "Format money with toLocaleString or Intl.NumberFormat"
        ],
        "code": "let entries = [\n  { type: 'income', amount: 5000, category: 'Salary' },\n  { type: 'expense', amount: 1200, category: 'Food' },\n  { type: 'expense', amount: 800, category: 'Travel' }\n];\nlet balance = entries.reduce(function (sum, e) {\n  return e.type === 'income' ? sum + e.amount : sum - e.amount;\n}, 0);\nconsole.log('Balance:', balance);",
        "output": "Balance: 3000",
        "exercise": "Build steps: 1) Form for type, amount, category. 2) State array with render and totals. 3) Delete entries. 4) Category summary. 5) localStorage persistence and month filter.",
        "mistake": "Storing amounts as strings from input, so totals concatenate instead of adding.",
        "interview": {
          "q": "Why store amounts as integer paise/cents in serious apps?",
          "a": "Floating point makes 0.1 + 0.2 inaccurate; integers keep money exact."
        }
      },
      {
        "title": "Form validation system",
        "definition": "Build a reusable validation system for a signup form: name, email, password strength, confirm password and phone, with inline errors, success states and a submit button enabled only when valid. Rules live in a config object so new fields are easy to add.",
        "points": [
          "Validate on input for feedback and on submit for safety",
          "Each rule returns an error message or empty string",
          "Show errors beside fields and summarise accessibly",
          "Password strength: length, cases, digit, symbol"
        ],
        "code": "const rules = {\n  email: v => v.includes('@') && v.includes('.') ? '' : 'Invalid email',\n  password: v => v.length >= 8 ? '' : 'At least 8 characters'\n};\nfunction validate(field, value) {\n  let error = rules[field](value.trim());\n  console.log(field, error || 'OK');\n  return error === '';\n}\nvalidate('email', 'asha@mail.com');\nvalidate('password', 'short');",
        "output": "email OK\npassword At least 8 characters",
        "exercise": "Build steps: 1) Form markup with error placeholders. 2) Rules config per field. 3) Live validation on input/blur. 4) Cross-field confirm-password check. 5) Submit handling with success message.",
        "mistake": "Showing all errors before the user has typed anything, which feels hostile.",
        "interview": {
          "q": "When should validation messages appear?",
          "a": "On blur or after first submit attempt, then live while fixing — not before the user interacts."
        }
      },
      {
        "title": "Interactive dashboard",
        "definition": "Build a dashboard that fetches data from an API and shows stat cards, a searchable table and a simple chart drawn with canvas or a chart library. Add filters, sorting and a dark-mode toggle. It combines fetching, rendering and state management like a real product.",
        "points": [
          "Fetch once, then filter and sort locally for speed",
          "Stat cards computed from the same dataset",
          "Debounce the search box",
          "Keep chart updates in one render function"
        ],
        "code": "let users = [\n  { name: 'Asha', score: 92 },\n  { name: 'Rohan', score: 64 },\n  { name: 'Meera', score: 88 }\n];\nlet average = users.reduce((s, u) => s + u.score, 0) / users.length;\nlet top = [...users].sort((a, b) => b.score - a.score)[0];\nconsole.log('Average:', average.toFixed(1), 'Top:', top.name);",
        "output": "Average: 81.3 Top: Asha",
        "exercise": "Build steps: 1) Layout with stat cards and table. 2) Fetch sample data with loading state. 3) Search, sort and filter. 4) Canvas bar chart. 5) Dark mode saved to localStorage.",
        "mistake": "Refetching from the API on every keystroke instead of filtering already-loaded data.",
        "interview": {
          "q": "How do you keep a dashboard fast with 10,000 rows?",
          "a": "Paginate or virtualise the table, debounce search, and render only visible rows."
        }
      },
      {
        "title": "Full frontend project",
        "definition": "Build one complete front-end project that combines everything: multiple views or pages, API data, forms with validation, localStorage persistence, responsive design and polished loading/error states. Examples: a recipe finder, movie explorer or study planner. This is your portfolio centrepiece for interviews.",
        "points": [
          "Plan features and data model before coding",
          "Split code into modules: api, state, ui, utils",
          "Handle loading, empty and error states everywhere",
          "Deploy it and write a clear README with screenshots"
        ],
        "code": "// Project structure\n// index.html      - markup and templates\n// css/style.css   - responsive styles, dark mode\n// js/api.js       - fetch helpers with error handling\n// js/state.js     - app state and localStorage\n// js/ui.js        - rendering functions\n// js/main.js      - entry point wiring events\nconsole.log('Plan first, then build module by module');",
        "output": "Plan first, then build module by module",
        "exercise": "Build steps: 1) Choose a topic and list must-have features. 2) Sketch screens and data flow. 3) Build HTML/CSS shell. 4) Add API, state and interactions module by module. 5) Test edge cases, deploy, and prepare your two-minute explanation.",
        "mistake": "Starting with random features and no plan, ending with an unfinished project that cannot be demoed.",
        "interview": {
          "q": "How do you explain your project in an interview?",
          "a": "Problem, your role, key features, one hard bug and its fix, and what you would improve next — in about two minutes."
        }
      }
    ]
  }
];
