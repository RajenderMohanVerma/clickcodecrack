window.CCC_COURSE_JAVASCRIPT = [
{title:"Module 1: JavaScript Fundamentals",assignment:"Build a marks calculator page: take a student name and marks in three subjects, then show total, percentage, grade and pass or fail using variables, operators, conditions and a loop. Test it with at least five different students.",test:[
{q:"Which keyword creates a variable whose value cannot be reassigned?",options:["var","let","const","static"],answer:2},
{q:"What does typeof null return in JavaScript?",options:["null","undefined","object","boolean"],answer:2},
{q:"Which loop is best when you do not know in advance how many times it will run?",options:["for","while","for...of","forEach"],answer:1}],
topics:[
{title:"Introduction to JavaScript",definition:"JavaScript is the programming language of the web browser. HTML gives a page structure and CSS gives it style, but JavaScript makes it react, for example when a button click shows a message or a price updates without reloading the page. It also runs outside browsers, such as on servers with Node.js.",points:["Runs in every modern browser without installation","Makes pages interactive: clicks, forms, animations, live data","Code can be written inside a script tag or a separate .js file","It is case-sensitive: Name and name are different"],code:`<button onclick="greet()">Click me</button>
<p id="msg"></p>
<script>
function greet() {
  document.getElementById('msg').textContent = 'Welcome to JavaScript!';
}
</script>`,output:"Clicking the button shows: Welcome to JavaScript!",exercise:"Make a button that changes a paragraph from 'Not started' to your name and today's date.",mistake:"Writing JavaScript inside a style tag or forgetting the closing script tag, so nothing runs.",interview:{q:"Is JavaScript the same as Java?",a:"No. They are different languages with different syntax and uses; the similar name was mainly for marketing."}},
{title:"JavaScript engines and execution",definition:"A JavaScript engine is the part of the browser that reads and runs your code, like V8 in Chrome and SpiderMonkey in Firefox. It first parses the code, then compiles frequently used parts into fast machine code while the program runs. Think of it as a translator who gets faster at sentences you repeat often.",points:["V8 powers Chrome and Node.js; other browsers have their own engines","Parsing checks syntax before execution begins","Just-in-time compilation makes repeated code faster","JavaScript runs on a single main thread in the browser"],code:`console.log('Step 1: parse');
let total = 0;
for (let i = 1; i <= 3; i++) total += i;
console.log('Step 2: total =', total);`,output:"Step 1: parse\nStep 2: total = 6",exercise:"Run a loop that adds numbers 1 to 100 and print the result; note how quickly it finishes.",mistake:"Assuming a syntax error later in the file still lets earlier lines run — parsing fails for the whole script block first.",interview:{q:"What does JIT compilation mean?",a:"Code is compiled to machine code during execution, so hot, frequently run parts become faster."}},
{title:"Variables var let const",definition:"Variables are named boxes that store values. Use const for values that should not be reassigned, let for values that change, and avoid var in new code because it ignores block scope. For example, a shop's GST rate is const, but the items in your cart keep changing, so that count is let.",points:["const: cannot be reassigned, and must be given a value at once","let: block-scoped, can be reassigned","var: function-scoped and hoisted; avoid in modern code","Names can contain letters, digits, _ and $, but cannot start with a digit"],code:`const gstRate = 0.18;
let cartItems = 2;
cartItems = cartItems + 1;
console.log('Items:', cartItems, 'GST rate:', gstRate);`,output:"Items: 3 GST rate: 0.18",exercise:"Store your name in const, your age in let, increase age by 1, and print both.",mistake:"Trying to reassign a const, or thinking const makes an object's properties unchangeable — it only fixes the reference.",interview:{q:"Can you change a property of a const object?",a:"Yes. const prevents reassigning the variable, not mutating the object it points to."}},
{title:"Data types",definition:"Every value in JavaScript has a type. The main primitive types are string, number, boolean, undefined, null, bigint and symbol, while objects, arrays and functions are reference types. A form field always gives a string, even if the user typed digits, so knowing types prevents calculation surprises.",points:["typeof tells you the type of a value","Numbers cover both integers and decimals; there is no separate int","undefined means declared but not given a value; null means intentionally empty","Arrays and functions are special kinds of objects"],code:`console.log(typeof 'hello');
console.log(typeof 42);
console.log(typeof true);
console.log(typeof undefined);
console.log(typeof [1, 2, 3]);`,output:"string\nnumber\nboolean\nundefined\nobject",exercise:"Create one variable of each primitive type and print its value with typeof.",mistake:"Expecting typeof null to be 'null' — it returns 'object', a famous historical bug.",interview:{q:"What is the difference between null and undefined?",a:"undefined is the default for a variable with no value; null is a value a programmer sets to mean 'empty on purpose'."}},
{title:"Operators",definition:"Operators perform actions on values: arithmetic (+, -, *, /, %), comparison (===, !==, >, <) and logical (&&, ||, !). In a shopping app, multiplication finds the bill, comparison checks if the bill crosses the free-delivery limit, and logical operators combine conditions.",points:["% gives the remainder, useful for even/odd checks","=== compares value and type; prefer it over ==","&& needs both sides true; || needs at least one true","++ and -- increase or decrease a value by one"],code:`let price = 499, qty = 3;
let bill = price * qty;
console.log('Bill:', bill);
console.log('Free delivery:', bill >= 999);
console.log('Even qty:', qty % 2 === 0);`,output:"Bill: 1497\nFree delivery: true\nEven qty: false",exercise:"For a number stored in a variable, print whether it is divisible by both 3 and 5.",mistake:"Using a single = for comparison, which assigns a value instead of comparing.",interview:{q:"What does 5 + '5' give, and 5 - '5'?",a:"'55' because + joins strings, but 0 because - forces both sides to numbers."}},
{title:"Type conversion and coercion",definition:"Conversion is when you deliberately change a type, such as Number('42'). Coercion is when JavaScript changes types automatically during an operation, such as '5' * 2 becoming 10. Automatic changes save typing but can cause bugs, so convert input values yourself before calculating.",points:["Number(), String() and Boolean() convert explicitly","+ with a string joins text; -, *, / convert to numbers","Falsy values: false, 0, '', null, undefined, NaN","parseInt and parseFloat read numbers from the start of a string"],code:`let input = '250';
console.log(input + 50);
console.log(Number(input) + 50);
console.log(Boolean(''), Boolean('hi'));`,output:"25050\n300\nfalse true",exercise:"Take the string '72.5' and print it as a number plus 10, then as a whole number using parseInt.",mistake:"Adding form input directly without Number(), so '10' + '20' becomes '1020' instead of 30.",interview:{q:"Why is [] + [] an empty string?",a:"Arrays are converted to strings first; an empty array becomes '', so '' + '' is ''."}},
{title:"Input and output",definition:"Programs take input and show output. In the browser, prompt() asks the user for text, console.log() prints for developers, and alert() or page elements show results to users. A real website reads input from form fields instead of prompt, but prompt is perfect for practice.",points:["prompt() always returns a string, or null if cancelled","console.log() is for debugging, not for end users","alert() pauses the page until the user clicks OK","Writing into a page element is the normal way to show results"],code:`<input id="name" placeholder="Your name">
<button onclick="show()">Show</button>
<p id="out"></p>
<script>
function show() {
  let n = document.getElementById('name').value;
  document.getElementById('out').textContent = 'Hello, ' + n + '!';
}
</script>`,output:"Typing Asha and clicking Show displays: Hello, Asha!",exercise:"Take two numbers from two input boxes and display their sum on the page.",mistake:"Forgetting that input values are strings and joining them instead of adding numbers.",interview:{q:"How do you read a number from an input field safely?",a:"Read .value, convert with Number(), and check Number.isNaN before using it."}},
{title:"Conditional statements",definition:"Conditions let a program choose different paths, like a traffic signal deciding stop or go. Use if and else if for ranges, else for the remaining case, and switch when one value has many fixed options such as day names. A ternary operator gives a short two-way choice.",points:["Only the first true branch runs; the rest are skipped","switch needs break, otherwise execution falls through","Ternary: condition ? valueIfTrue : valueIfFalse","Order conditions from most specific to most general"],code:`let marks = 78;
let grade;
if (marks >= 90) grade = 'A';
else if (marks >= 75) grade = 'B';
else if (marks >= 50) grade = 'C';
else grade = 'Fail';
console.log('Grade:', grade);`,output:"Grade: B",exercise:"Print 'Child', 'Teen', 'Adult' or 'Senior' based on an age variable.",mistake:"Writing if (marks = 90) with one equals sign, which assigns 90 and is always truthy.",interview:{q:"When is switch better than if-else?",a:"When comparing one value against many fixed options, switch is cleaner and easier to scan."}},
{title:"Loops",definition:"Loops repeat work without copying code, like printing roll numbers 1 to 30. A for loop suits a known count, while suits an unknown count, and for...of walks through array items directly. Every loop needs a way to finish, otherwise the page freezes.",points:["for: start, condition and update in one line","while checks the condition before each round","do...while runs at least once","break stops a loop; continue skips to the next round"],code:`let sum = 0;
for (let i = 1; i <= 5; i++) sum += i;
console.log('Sum 1 to 5:', sum);
for (let fruit of ['mango', 'banana']) console.log(fruit);`,output:"Sum 1 to 5: 15\nmango\nbanana",exercise:"Print the multiplication table of 7 from 7 x 1 to 7 x 10 using a loop.",mistake:"Forgetting to update the loop variable in a while loop, creating an infinite loop.",interview:{q:"Difference between for...in and for...of?",a:"for...in gives keys or indexes; for...of gives the values of an iterable like an array."}}
]},
{title:"Module 2: Functions and Scope",assignment:"Write a small library of helper functions: isEven, factorial, countVowels, reverseText and a bill calculator with discount. Use a closure-based counter to track how many times the bill calculator was called, and print results for sample inputs.",test:[
{q:"What does a function return if it has no return statement?",options:["0","null","undefined","false"],answer:2},
{q:"Which feature lets an inner function remember variables from its outer function?",options:["Hoisting","Closure","Recursion","Coercion"],answer:1},
{q:"Arrow functions differ from normal functions mainly because they...",options:["run faster","cannot return values","cannot take parameters","have no own this"],answer:3}],
topics:[
{title:"Function declarations and expressions",definition:"A function is a reusable block of code with a name. A declaration starts with the function keyword and is hoisted, so it can be called before its line. A function expression stores an unnamed function in a variable, like saving a recipe card in a box labelled with its name.",points:["Declarations are hoisted fully; expressions are not","Functions are values: they can be stored and passed around","Call a function by writing its name followed by ()","One function should do one clear job"],code:`console.log(square(6));
function square(n) { return n * n; }
const cube = function (n) { return n * n * n; };
console.log(cube(3));`,output:"36\n27",exercise:"Write a declaration for area of a rectangle and an expression for its perimeter; call both.",mistake:"Calling a function expression before its definition line, which throws an error because the variable is not ready.",interview:{q:"Are functions objects in JavaScript?",a:"Yes, functions are callable objects; they can even have properties attached."}},
{title:"Parameters and return values",definition:"Parameters are the inputs listed when defining a function, and arguments are the actual values passed when calling it. The return statement sends a result back to the caller and stops the function. A tea stall takes your order as parameters and hands back the cup as the return value.",points:["Missing arguments become undefined","Default parameters fill in when no argument is passed","return without a value returns undefined","Rest parameters collect extra arguments into an array"],code:`function bill(price, qty = 1) {
  return price * qty;
}
console.log(bill(120, 3));
console.log(bill(120));`,output:"360\n120",exercise:"Write a function greet(name, city) with a default city, returning a full sentence.",mistake:"Printing inside a function when the caller needs the value for further calculation — return it instead.",interview:{q:"What happens to code written after return in the same block?",a:"It never runs; return exits the function immediately."}},
{title:"Arrow functions",definition:"Arrow functions are a shorter way to write functions, using => between parameters and body. With one parameter the brackets are optional, and a single expression can be returned without braces or the return keyword. They are very common in array methods and event handlers.",points:["const add = (a, b) => a + b; returns the sum directly","Braces in the body mean you must write return yourself","Arrow functions do not have their own this or arguments","They cannot be used as constructors with new"],code:`const double = n => n * 2;
const greet = name => 'Hello ' + name;
console.log(double(21));
console.log(greet('Ravi'));`,output:"42\nHello Ravi",exercise:"Convert a normal function that finds the larger of two numbers into an arrow function.",mistake:"Writing () => { n * 2 } and expecting a value back — braces need an explicit return.",interview:{q:"Why do arrow functions help inside setTimeout in objects?",a:"They keep the surrounding this, so this still points to the object instead of the global scope."}},
{title:"Callback functions",definition:"A callback is a function passed into another function, to be called later when some work finishes. It is like leaving your phone number at a shop so they call you when your order is ready. Callbacks power button clicks, timers and array methods.",points:["You pass the function itself, not its result: fn, not fn()","The receiving function decides when to call it","Callbacks can receive data, such as the clicked event","Too many nested callbacks create hard-to-read 'callback hell'"],code:`function processOrder(item, done) {
  console.log('Preparing', item);
  done(item);
}
processOrder('pizza', function (item) {
  console.log(item, 'is ready!');
});`,output:"Preparing pizza\npizza is ready!",exercise:"Write a function repeat(times, action) that calls action with the current count.",mistake:"Writing setTimeout(sayHi(), 1000), which calls sayHi immediately instead of after one second.",interview:{q:"How is a callback different from a normal function call?",a:"You hand the function over and the other code calls it later, often after an event or async task."}},
{title:"Scope and lexical scope",definition:"Scope decides where a variable can be used. Variables declared inside a block or function stay inside it, while outer variables are visible to inner code. Lexical scope means this visibility is decided by where code is written, like nested rooms where inner rooms can see out but outsiders cannot see in.",points:["Global scope: visible everywhere; use sparingly","Function scope: var lives here","Block scope: let and const live inside { }","Inner code can read outer variables, not the reverse"],code:`let school = 'City School';
function classroom() {
  let bench = 12;
  console.log(school, 'bench', bench);
}
classroom();
console.log(school);`,output:"City School bench 12\nCity School",exercise:"Create a block with a let variable inside and try printing it outside; observe the error.",mistake:"Declaring a variable inside an if block and using it after the block ends.",interview:{q:"What is the scope chain?",a:"The chain of nested scopes JavaScript searches, from innermost to global, to find a variable."}},
{title:"Hoisting",definition:"Hoisting means declarations are lifted to the top of their scope before code runs. Function declarations arrive ready to call, var variables arrive as undefined, and let or const variables exist but cannot be touched until their line, which is called the temporal dead zone.",points:["Only declarations are hoisted, not assignments","var gives undefined before its line; let/const throw an error","Function declarations are fully hoisted","Declare variables at the top to avoid confusion"],code:`console.log(a);
var a = 10;
sayHi();
function sayHi() { console.log('Hi!'); }`,output:"undefined\nHi!",exercise:"Predict, then run: print a let variable before declaring it and read the error message.",mistake:"Assuming hoisting moves the assigned value up too, so a var prints its final value early.",interview:{q:"What is the temporal dead zone?",a:"The period from the start of a block until a let/const declaration runs, during which using it throws a ReferenceError."}},
{title:"Closures",definition:"A closure forms when an inner function remembers variables from the outer function, even after the outer function has finished. It works like a backpack: the inner function carries the variables it needs wherever it goes. Closures power private counters, memoisation and many library patterns.",points:["The inner function keeps a live link, not a copy","Each call to the outer function creates fresh private variables","Closures give data privacy without classes","Event handlers often close over loop variables"],code:`function makeCounter() {
  let count = 0;
  return function () {
    count++;
    return count;
  };
}
const next = makeCounter();
console.log(next(), next(), next());`,output:"1 2 3",exercise:"Make a closure that remembers a starting balance and returns deposit(amount) behaviour.",mistake:"Using var in a loop with timers, so every callback shares the same final value instead of its own.",interview:{q:"Why does the counter not reset on each call?",a:"count lives in the closure environment created once by makeCounter, and the returned function keeps updating it."}},
{title:"Recursion",definition:"Recursion is when a function calls itself with a smaller input until it reaches a simple stopping case, called the base case. It suits problems that contain smaller copies of themselves, like folders inside folders or calculating factorial.",points:["Every recursive function needs a base case","Each call must move closer to the base case","Calls stack up in memory until the base case returns","Deep recursion can cause a stack overflow"],code:`function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}
console.log(factorial(5));`,output:"120",exercise:"Write a recursive function that returns the sum of numbers from 1 to n.",mistake:"Forgetting the base case, so the function calls itself forever and crashes with a stack overflow.",interview:{q:"Recursion or loop — which is better for factorial?",a:"A loop uses less memory; recursion is clearer for tree-like data such as nested folders or menus."}},
{title:"Higher-order functions",definition:"A higher-order function either takes another function as input or returns one. Array methods like map and filter are everyday examples, and a function that builds custom greeters is another. This style lets you reuse the 'how to loop' part and only supply the 'what to do' part.",points:["map, filter and reduce are higher-order functions","Returning functions enables closures and configuration","They reduce repeated loop code","Keep the passed function small and focused"],code:`function applyToAll(list, fn) {
  let result = [];
  for (let item of list) result.push(fn(item));
  return result;
}
console.log(applyToAll([1, 2, 3], n => n * 10));`,output:"[10, 20, 30]",exercise:"Write a higher-order function that keeps only items passing a test function you pass in.",mistake:"Passing fn() instead of fn, so the result value is passed where a function is expected.",interview:{q:"Name two built-in higher-order functions.",a:"map and filter (also reduce, forEach, setTimeout and addEventListener). "}}
]},
{title:"Module 3: Arrays and Objects",assignment:"Build a student record manager in the console: an array of student objects with name and marks, then use map, filter and reduce to print names in uppercase, students scoring 75+, class average, and the topper. Save the data as JSON and read it back.",test:[
{q:"Which method returns a new array of the same length with transformed items?",options:["map","filter","reduce","forEach"],answer:0},
{q:"What does JSON.parse do?",options:["Turns an object into text","Deletes keys","Sorts an array","Turns JSON text into a JavaScript value"],answer:3},
{q:"Which structure stores unique values only?",options:["Map","Array","Set","Object"],answer:2}],
topics:[
{title:"Array creation and manipulation",definition:"An array stores an ordered list in one variable, like a train with numbered coaches starting at 0. You can add items with push, remove with pop, and read or change any position by its index. Arrays can hold mixed types, though keeping one type per array is cleaner.",points:["Indexing starts at 0; length gives the item count","push/pop work at the end; unshift/shift at the start","slice copies a part; splice adds or removes in place","includes and indexOf search for a value"],code:`let fruits = ['mango', 'banana'];
fruits.push('apple');
fruits[0] = 'papaya';
console.log(fruits);
console.log('Count:', fruits.length);`,output:"['papaya', 'banana', 'apple']\nCount: 3",exercise:"Create a list of five subjects, remove the last, add a new one at the start, and print it.",mistake:"Reading fruits[fruits.length] expecting the last item — the last index is length - 1.",interview:{q:"How do you check if a value is really an array?",a:"Use Array.isArray(value), because typeof an array returns 'object'."}},
{title:"Array methods map filter reduce",definition:"map transforms every item into a new array, filter keeps only items passing a test, and reduce combines all items into one value such as a total. Together they replace many manual loops and read like a sentence: take prices, keep costly ones, add them up.",points:["None of the three changes the original array","map: same length out as in","filter: same or fewer items out","reduce takes an accumulator and a starting value"],code:`let prices = [100, 250, 80, 400];
let costly = prices.filter(p => p >= 200);
let total = prices.reduce((sum, p) => sum + p, 0);
console.log(costly);
console.log('Total:', total);`,output:"[250, 400]\nTotal: 830",exercise:"From marks [45, 78, 32, 90], use filter for pass marks and map to add 5 grace marks to each.",mistake:"Forgetting the starting value in reduce on an empty array, which throws an error.",interview:{q:"map vs forEach — what is the key difference?",a:"map returns a new array; forEach returns undefined and is only for side effects."}},
{title:"Object properties and methods",definition:"An object groups related data as key-value pairs, like an ID card holding name, age and city together. Values can be any type, and a function stored in an object is called a method. Inside a method, this refers to the object itself.",points:["Access with dot notation or bracket notation","Add or change properties by simple assignment","delete removes a property","Object.keys, Object.values and Object.entries list contents"],code:`let student = {
  name: 'Meera',
  marks: 88,
  intro: function () {
    return this.name + ' scored ' + this.marks;
  }
};
console.log(student.intro());
console.log(Object.keys(student));`,output:"Meera scored 88\n['name', 'marks', 'intro']",exercise:"Create a book object with title, author, price and a method that returns a one-line summary.",mistake:"Using an arrow function as a method and finding this does not point to the object.",interview:{q:"Dot notation vs bracket notation?",a:"Dot needs a valid fixed name; brackets accept variables and keys with spaces or special characters."}},
{title:"Destructuring",definition:"Destructuring unpacks values from arrays or objects into variables in one line, like taking items out of a bag and naming each one. It makes code shorter when a function receives a big object but needs only two fields.",points:["Object destructuring matches by property name","Array destructuring matches by position","Rename with colon: const {name: studentName} = obj","Default values fill in when a property is missing"],code:`let user = { name: 'Kiran', city: 'Pune', age: 21 };
let { name, city } = user;
let [first, second] = [10, 20, 30];
console.log(name, city, first, second);`,output:"Kiran Pune 10 20",exercise:"Destructure a product object into title and price, and swap two variables using array destructuring.",mistake:"Using the wrong property name in object destructuring, which silently gives undefined.",interview:{q:"How do you swap two variables without a third one?",a:"[a, b] = [b, a] using array destructuring."}},
{title:"Spread and rest operators",definition:"Three dots do two opposite jobs. Spread expands an array or object into individual pieces, useful for copying and merging. Rest collects remaining items into one array, useful when a function accepts any number of arguments. Position decides which job it does.",points:["Spread copies arrays/objects without sharing the original","Merging objects: later properties overwrite earlier ones","Rest must be the last parameter in a function","Spread copy is shallow: nested objects are still shared"],code:`let a = [1, 2];
let b = [...a, 3, 4];
function total(...nums) {
  return nums.reduce((s, n) => s + n, 0);
}
console.log(b);
console.log(total(5, 10, 15));`,output:"[1, 2, 3, 4]\n30",exercise:"Merge two objects of user details with spread, then write a function average(...marks).",mistake:"Thinking a spread copy is fully independent, then being surprised when a nested object changes in both.",interview:{q:"Spread vs rest — how do you tell them apart?",a:"Spread unpacks on the right side of an assignment or in a call; rest packs on the left side or in parameters."}},
{title:"Optional chaining",definition:"Optional chaining with ?. safely reads nested properties that might not exist. Instead of crashing when an intermediate value is null or undefined, the whole expression becomes undefined. It is handy for API data where some fields are sometimes missing, like a user without an address.",points:["user?.address?.city never throws for missing parts","Also works for methods: obj.method?.()","Combine with ?? to supply a fallback value","Use it where data is genuinely optional, not everywhere"],code:`let user = { name: 'Asha' };
console.log(user.address?.city);
console.log(user.address?.city ?? 'City not given');`,output:"undefined\nCity not given",exercise:"Given an order object that may or may not have a coupon, print the discount safely with a fallback of 0.",mistake:"Writing user.address.city without checking, so one missing address crashes the whole script.",interview:{q:"Difference between ?? and || for fallbacks?",a:"|| also replaces 0 and empty string; ?? only replaces null and undefined."}},
{title:"Sets and Maps",definition:"A Set stores unique values, automatically removing duplicates, like a guest list where each name appears once. A Map stores key-value pairs where keys can be any type, unlike plain objects whose keys are strings. Both remember insertion order.",points:["Set: add, has, delete, size; duplicates ignored","Map: set, get, has, delete, size","Convert a Set to an array with [...set]","Map keys can be objects, numbers or functions"],code:`let tags = new Set(['js', 'web', 'js']);
console.log([...tags]);
let scores = new Map();
scores.set('Meera', 88);
console.log(scores.get('Meera'), scores.size);`,output:"['js', 'web']\n88 1",exercise:"Remove duplicates from [4, 2, 4, 7, 2] using a Set, and store three city pincodes in a Map.",mistake:"Using an object when keys must be numbers or objects — object keys always become strings.",interview:{q:"Fastest way to remove duplicates from an array?",a:"[...new Set(array)] — one line and order is preserved."}},
{title:"JSON",definition:"JSON is a text format for exchanging data between a browser and a server, shaped like JavaScript objects but stricter: keys need double quotes and functions are not allowed. JSON.stringify turns a value into JSON text, and JSON.parse turns text back into a value.",points:["APIs almost always send and receive JSON","stringify drops functions and undefined values","parse throws an error on invalid JSON text","Dates become strings in JSON and need converting back"],code:`let student = { name: 'Rohan', marks: 76 };
let text = JSON.stringify(student);
console.log(text);
let back = JSON.parse(text);
console.log(back.name, back.marks);`,output:'{"name":"Rohan","marks":76}\nRohan 76',exercise:"Convert an array of two product objects to JSON text, parse it back, and print the second product's name.",mistake:"Sending a raw object in a fetch body without JSON.stringify, so the server receives '[object Object]'.",interview:{q:"Is JSON the same as a JavaScript object?",a:"No. JSON is text with strict rules; an object is a live value in memory. parse and stringify convert between them."}}
]},
{title:"Module 4: DOM and Browser Programming",assignment:"Build an interactive notice board: an input and Add button create notice cards, each card has a delete button handled through event delegation, and a counter shows how many notices exist. Style new cards differently when they contain the word 'urgent'.",test:[
{q:"Which method selects the first element matching a CSS selector?",options:["getElementById","querySelectorAll","getElementsByClassName","querySelector"],answer:3},
{q:"Event delegation works because events...",options:["are copied","bubble up to ancestors","run twice","skip the target"],answer:1},
{q:"Which property sets plain text safely without parsing HTML?",options:["textContent","innerHTML","outerHTML","value"],answer:0}],
topics:[
{title:"DOM structure",definition:"The DOM is the browser's tree-shaped model of your page: html at the top, head and body below it, and every element, text and attribute as a node. JavaScript reads and changes this tree, and the browser immediately repaints the page. It is like a family tree where each element has a parent and children.",points:["document is the entry point to the whole tree","Elements, text and comments are all nodes","parentElement, children and nextElementSibling navigate the tree","Changing the DOM changes what the user sees, not the HTML file"],code:`<div id="box"><p>First</p><p>Second</p></div>
<script>
let box = document.getElementById('box');
console.log(box.children.length);
console.log(box.children[0].textContent);
</script>`,output:"2\nFirst",exercise:"Print the tag names of all children of a list element on your page.",mistake:"Trying to select elements before they exist because the script sits in head without defer.",interview:{q:"What is the difference between HTML and the DOM?",a:"HTML is the original text file; the DOM is the live object tree the browser builds from it, which scripts can change."}},
{title:"Selecting HTML elements",definition:"Before changing anything, JavaScript must find the element. getElementById finds one element by id, while querySelector and querySelectorAll use familiar CSS selectors. Think of querySelector as asking for 'the first red button' and querySelectorAll as collecting every matching button.",points:["querySelector returns the first match or null","querySelectorAll returns a NodeList you can loop with forEach","IDs should be unique on a page","Cache selections in variables instead of searching repeatedly"],code:`<p class="note">One</p>
<p class="note">Two</p>
<script>
let notes = document.querySelectorAll('.note');
notes.forEach(n => console.log(n.textContent));
</script>`,output:"One\nTwo",exercise:"Select all list items in a menu and print how many there are.",mistake:"Using querySelector for many elements and wondering why only the first one changed.",interview:{q:"NodeList vs array?",a:"A NodeList is array-like with forEach, but methods like map need converting first with [...list]."}},
{title:"Changing content and styles",definition:"Once selected, an element's text, HTML, attributes and styles can be changed from JavaScript. textContent sets safe plain text, innerHTML sets markup, and classList adds or removes CSS classes, which is usually cleaner than setting many inline styles.",points:["textContent is safe against HTML injection","style.backgroundColor uses camelCase property names","classList.toggle switches a class on and off","setAttribute and getAttribute manage attributes"],code:`<h1 id="title">Old heading</h1>
<button onclick="update()">Update</button>
<script>
function update() {
  let t = document.getElementById('title');
  t.textContent = 'New heading';
  t.style.color = 'green';
}
</script>`,output:"Clicking Update turns the heading into green text: New heading",exercise:"Make a button that toggles a 'dark' class on the body to switch themes.",mistake:"Putting user-typed text into innerHTML, which lets injected markup run on your page.",interview:{q:"Why prefer classList over inline styles?",a:"Styles stay in CSS where they belong, and toggling one class can change many properties at once."}},
{title:"Creating and removing elements",definition:"JavaScript can build brand-new elements with createElement, fill them with content, and attach them with append or prepend. remove() deletes an element from the page. This is how chat apps add each new message bubble without reloading.",points:["createElement makes an element that is not on the page yet","append adds as the last child; prepend as the first","appendChild accepts one node; append accepts text too","element.remove() deletes the element itself"],code:`<ul id="list"><li>Tea</li></ul>
<button onclick="addItem()">Add Coffee</button>
<script>
function addItem() {
  let li = document.createElement('li');
  li.textContent = 'Coffee';
  document.getElementById('list').append(li);
}
</script>`,output:"Each click adds a 'Coffee' item to the list.",exercise:"Create a button that adds a numbered paragraph each time, and another that removes the last one.",mistake:"Creating an element but never appending it, so it exists only in memory and never appears.",interview:{q:"append vs appendChild?",a:"append can add several nodes and plain text; appendChild adds one node and returns it."}},
{title:"Event handling",definition:"Events are things that happen: clicks, typing, form submission, page load. addEventListener registers a function to run when an event occurs on an element, and the function receives an event object describing what happened. One element can have several listeners for the same event.",points:["addEventListener('click', handler) is the standard way","The event object gives target, type and more","removeEventListener needs the same named function","preventDefault stops the browser's default action"],code:`<button id="btn">Count clicks</button>
<p id="out">0</p>
<script>
let count = 0;
document.getElementById('btn').addEventListener('click', function () {
  count++;
  document.getElementById('out').textContent = count;
});
</script>`,output:"The number increases by one on every click.",exercise:"Show the live character count as the user types in a textarea.",mistake:"Writing addEventListener('click', handler()) with brackets, which runs the handler immediately.",interview:{q:"onclick attribute vs addEventListener?",a:"addEventListener allows multiple handlers and keeps JavaScript out of HTML; onclick allows only one."}},
{title:"Event bubbling and capturing",definition:"When you click a button inside a div, the event travels down from the document to the button (capturing), hits the target, then travels back up (bubbling). By default handlers run during bubbling, so a parent div also 'hears' clicks on its children. stopPropagation halts this journey.",points:["Order: capture down, target, bubble up","Most events bubble; focus and blur do not","event.target is where it started; currentTarget is whose handler runs","Pass true as third argument to listen during capture"],code:`<div id="outer"><button id="inner">Click</button></div>
<script>
document.getElementById('outer').addEventListener('click', () => console.log('outer'));
document.getElementById('inner').addEventListener('click', () => console.log('inner'));
</script>`,output:"inner\nouter",exercise:"Add click handlers to a card and a button inside it; make the button stop the card handler from running.",mistake:"Being surprised that clicking a child also triggers the parent's handler and toggling something twice.",interview:{q:"How do you stop an event from reaching parent handlers?",a:"Call event.stopPropagation() inside the child handler."}},
{title:"Event delegation",definition:"Event delegation puts one listener on a parent instead of many listeners on children, using bubbling to catch events from any child. It works even for elements added later, which makes it perfect for to-do lists and tables. The handler checks event.target to see what was actually clicked.",points:["One listener handles current and future children","Check event.target or closest() to identify the clicked item","Saves memory on long lists","The parent must exist when the listener is attached"],code:`<ul id="menu">
  <li>Home</li><li>About</li><li>Contact</li>
</ul>
<script>
document.getElementById('menu').addEventListener('click', function (e) {
  if (e.target.tagName === 'LI') console.log('Clicked:', e.target.textContent);
});
</script>`,output:"Clicking About prints: Clicked: About",exercise:"Build a list where clicking any item marks it with a line-through, using one parent listener.",mistake:"Attaching listeners to items that do not exist yet instead of delegating to their parent.",interview:{q:"Why is delegation better for dynamic lists?",a:"New items work automatically because the listener lives on the stable parent, not on each item."}},
{title:"Browser events",definition:"Beyond clicks, the browser fires events for the keyboard, mouse movement, scrolling, resizing, form input and page loading. Choosing the right event matters: input fires on every keystroke, while change fires only when the field loses focus. DOMContentLoaded signals the HTML is ready for scripts.",points:["keydown gives the pressed key in event.key","input fires immediately; change fires on blur","scroll and resize fire rapidly — keep handlers light","DOMContentLoaded waits for HTML, load waits for images too"],code:`<input id="search" placeholder="Type here">
<p id="echo"></p>
<script>
document.getElementById('search').addEventListener('input', function (e) {
  document.getElementById('echo').textContent = 'You typed: ' + e.target.value;
});
</script>`,output:"The paragraph updates live with every keystroke.",exercise:"Show a 'Back to top' button only after the user scrolls down 300 pixels.",mistake:"Running heavy work directly in a scroll handler, making the page feel laggy.",interview:{q:"DOMContentLoaded vs window load?",a:"DOMContentLoaded fires when HTML is parsed; load waits for images and stylesheets as well."}}
]},
{title:"Module 5: Advanced JavaScript",assignment:"Simulate ordering food: a function returns a Promise that resolves after 2 seconds or rejects randomly, consumed with async/await and try/catch. Log the order of synchronous logs, the promise result and a setTimeout(0) to prove how the event loop schedules work.",test:[
{q:"Which runs first: a resolved Promise's then callback or setTimeout with 0 ms?",options:["setTimeout","Whichever was written first","Promise then","They run together"],answer:2},
{q:"What does await do inside an async function?",options:["Blocks the whole browser","Pauses only that function until the promise settles","Makes code synchronous everywhere","Cancels the promise"],answer:1},
{q:"A stack overflow usually means...",options:["Recursion without a stopping case","Too many variables","A slow network","A missing semicolon"],answer:0}],
topics:[
{title:"Execution context",definition:"An execution context is the environment JavaScript creates to run a piece of code, holding its variables, functions and this value. There is one global context, plus a new one for every function call. Picture each context as a desk with its own papers, set up when the function starts and cleared when it ends.",points:["Creation phase: memory is set aside for declarations","Execution phase: code runs line by line","Each function call gets its own context","The global context is created first and removed last"],code:`let shop = 'City Store';
function bill() {
  let total = 500;
  console.log(shop, total);
}
bill();`,output:"City Store 500",exercise:"Write two functions each declaring a variable with the same name but different values, and print both.",mistake:"Thinking variables from a finished function call are still available afterwards.",interview:{q:"What are the two phases of an execution context?",a:"Memory creation (hoisting declarations) and code execution."}},
{title:"Call stack",definition:"The call stack tracks which function is currently running. Calling a function pushes it on top; returning pops it off. It works like a stack of plates: only the top one is active. If functions keep calling each other without returning, the stack overflows and the script crashes.",points:["Last in, first out order","The top frame is the code running right now","Error messages show the stack as a trace","Endless recursion causes 'Maximum call stack size exceeded'"],code:`function first() { second(); }
function second() { third(); }
function third() { console.log('Reached third'); }
first();`,output:"Reached third",exercise:"Call a function that throws an error three levels deep and read the stack trace in the console.",mistake:"Writing mutual recursion with no exit condition, overflowing the stack.",interview:{q:"Why does long synchronous code freeze the page?",a:"It occupies the single call stack, so clicks and rendering cannot be processed until it finishes."}},
{title:"Event loop",definition:"The event loop is the traffic controller that lets JavaScript handle timers, clicks and network replies without blocking. Synchronous code runs first; then the loop takes callbacks from queues and puts them on the empty call stack. Promise callbacks (microtasks) get priority over timer callbacks (macrotasks).",points:["Call stack must be empty before queued callbacks run","Microtasks (promises) run before macrotasks (timers)","setTimeout delay is a minimum, not a guarantee","Web APIs handle timers and fetch outside the main thread"],code:`console.log('A');
setTimeout(() => console.log('B'), 0);
Promise.resolve().then(() => console.log('C'));
console.log('D');`,output:"A\nD\nC\nB",exercise:"Predict the output order of three logs mixed with a promise and two timers, then run to verify.",mistake:"Expecting setTimeout(fn, 0) to run immediately, before the rest of the current code.",interview:{q:"Microtask queue vs callback queue?",a:"Microtasks (promise handlers) are drained completely after each task; macrotasks like timers run one per loop turn."}},
{title:"Synchronous and asynchronous programming",definition:"Synchronous code runs line by line, each step waiting for the previous one, like a single queue at a ticket counter. Asynchronous code starts a slow job, such as fetching data, and moves on, handling the result when it arrives. This keeps the page responsive while waiting for the network.",points:["Sync: predictable order, but blocks everything","Async: callbacks, promises or async/await handle results later","Network, timers and file reading are naturally async","JavaScript itself is single-threaded; the browser helps with async work"],code:`console.log('Order placed');
setTimeout(() => console.log('Food delivered'), 1000);
console.log('Watching TV while waiting');`,output:"Order placed\nWatching TV while waiting\nFood delivered (after 1 second)",exercise:"Print 'Start', schedule 'Middle' after 500 ms, print 'End', and explain the order.",mistake:"Writing code after a fetch call that expects the data to already be there.",interview:{q:"Is setTimeout part of JavaScript itself?",a:"No, it is provided by the browser (or Node) environment; the language core has no timers."}},
{title:"Promises",definition:"A Promise represents a value that will arrive later, like a token at a food counter: pending while waiting, fulfilled when ready, rejected if something fails. then handles success, catch handles failure, and finally runs either way. Promises replaced deeply nested callbacks with a readable chain.",points:["Three states: pending, fulfilled, rejected","then returns a new promise, enabling chains","One catch at the end handles errors from earlier steps","Promise.all waits for many promises together"],code:`let order = new Promise(function (resolve, reject) {
  setTimeout(() => resolve('Pizza ready'), 500);
});
order.then(msg => console.log(msg))
     .catch(err => console.log('Failed:', err));`,output:"Pizza ready (after half a second)",exercise:"Create a promise that resolves with a random number after 1 second, or rejects if it is below 0.5.",mistake:"Forgetting to return the inner promise in a then chain, so the next step runs too early with undefined.",interview:{q:"What does Promise.all do if one promise rejects?",a:"It rejects immediately with that error, without waiting for the rest."}},
{title:"Async and await",definition:"async/await is a cleaner syntax over promises. Marking a function async makes it return a promise, and await pauses that function until a promise settles, letting asynchronous code read like normal step-by-step code. Errors are handled with ordinary try/catch.",points:["await works only inside async functions (or top-level modules)","The pause affects only that function, not the whole page","try/catch replaces .catch for errors","Independent awaits can run in parallel with Promise.all"],code:`function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
async function demo() {
  console.log('Start');
  await wait(500);
  console.log('After wait');
}
demo();`,output:"Start\nAfter wait (half a second later)",exercise:"Write an async function that waits 1 second, then prints a fetched-style message inside try/catch.",mistake:"Awaiting independent tasks one by one in sequence, making the total wait unnecessarily long.",interview:{q:"Does await block the browser thread?",a:"No. It suspends only the async function; the event loop keeps handling clicks and rendering."}},
{title:"Error handling",definition:"Errors will happen: bad input, failed network, missing data. try/catch lets you attempt risky code and recover gracefully instead of crashing, and throw lets you raise your own errors with clear messages. Like a safety net, it should catch problems at a level where you can actually respond.",points:["Code in try runs; if it throws, catch receives the error","finally runs whether or not an error occurred","throw new Error('message') creates a proper error","Never swallow errors silently with an empty catch"],code:`function divide(a, b) {
  if (b === 0) throw new Error('Cannot divide by zero');
  return a / b;
}
try {
  console.log(divide(10, 0));
} catch (err) {
  console.log('Caught:', err.message);
}`,output:"Caught: Cannot divide by zero",exercise:"Wrap JSON.parse of invalid text in try/catch and print a friendly message.",mistake:"Wrapping huge blocks in one try, so you cannot tell which line actually failed.",interview:{q:"When does finally run if try returns a value?",a:"Finally still runs before the function actually returns."}},
{title:"Modules and imports/exports",definition:"Modules split code into files that share only what they export, keeping names from colliding. A file exports functions or values, and other files import them by name. It is like a library where each book is separate and you borrow only the chapters you need.",points:["Named exports: export function add() {} and import { add }","Default export: one main value per file","Browser scripts need type='module' to use imports","Modules run in strict mode and have their own scope"],code:`// math.js
export function add(a, b) { return a + b; }
export const PI = 3.14;

// main.js
import { add, PI } from './math.js';
console.log(add(2, 3), PI);`,output:"5 3.14",exercise:"Split a string-helper file exporting capitalize and reverse, then import both in a main file.",mistake:"Forgetting the .js extension or ./ in a browser import path, so the module fails to load.",interview:{q:"Named export vs default export?",a:"Named exports are many per file and imported with braces and exact names; a default export is one per file and can be named freely on import."}}
]},
{title:"Module 6: Web APIs and Data Handling",assignment:"Build a mini notes app: a form with validation saves notes to localStorage, notes render as cards with delete buttons, and a counter plus a 'clear all' option persist across reloads. Show a friendly message when storage is empty.",test:[
{q:"Which HTTP method is used to create a new resource on a server?",options:["POST","GET","DELETE","HEAD"],answer:0},
{q:"localStorage data survives...",options:["Until the tab closes","Until the browser closes","Until it is explicitly cleared","For one hour"],answer:2},
{q:"fetch rejects its promise mainly when...",options:["The server returns 404","The JSON is large","The URL has parameters","The network request itself fails"],answer:3}],
topics:[
{title:"Fetch API",definition:"The Fetch API loads data from a server without reloading the page, returning a promise for the response. You then read the body, commonly with response.json(). It is how a weather widget quietly updates temperatures in the background.",points:["fetch returns a promise; use await or then","Check response.ok before trusting the data","response.json() itself returns a promise","Network failure rejects; HTTP error codes do not"],code:`async function loadUser() {
  let res = await fetch('https://jsonplaceholder.typicode.com/users/1');
  if (!res.ok) throw new Error('HTTP ' + res.status);
  let user = await res.json();
  console.log(user.name, user.email);
}
loadUser();`,output:"Leanne Graham Sincere@april.biz",exercise:"Fetch a list of posts from a public test API and print the first three titles.",mistake:"Assuming a 404 response rejects the promise — fetch resolves, so check response.ok yourself.",interview:{q:"Why do you need two awaits with fetch?",a:"The first waits for response headers; the second waits for the body to download and parse as JSON."}},
{title:"HTTP requests",definition:"HTTP is the request-response language between browser and server. Methods describe intent: GET reads, POST creates, PUT/PATCH updates and DELETE removes. Status codes report the result, such as 200 OK, 404 Not Found and 500 Server Error, like a courier confirming delivery or reporting a wrong address.",points:["GET requests should not change server data","Headers carry metadata like Content-Type and tokens","2xx success, 4xx client error, 5xx server error","Query strings pass small options in the URL"],code:`async function createPost() {
  let res = await fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: 'Hello', body: 'First post', userId: 1 })
  });
  console.log('Status:', res.status);
  console.log(await res.json());
}
createPost();`,output:"Status: 201\n{ title: 'Hello', body: 'First post', userId: 1, id: 101 }",exercise:"Send a DELETE request to a test API and print the status code you receive.",mistake:"Forgetting the Content-Type header, so the server cannot understand the JSON body.",interview:{q:"PUT vs PATCH?",a:"PUT replaces the whole resource; PATCH updates only the fields you send."}},
{title:"REST API integration",definition:"A REST API exposes resources through predictable URLs, such as /users and /users/5, combined with HTTP methods. Integrating one means fetching collections, showing loading and error states, and rendering results into the page. Good integration always plans for slow networks and empty results.",points:["URLs name resources; methods name actions","Show a loading indicator while waiting","Handle empty lists and errors with friendly messages","Keep API base URL in one constant for easy changes"],code:`const API = 'https://jsonplaceholder.typicode.com';
async function showTodos() {
  let res = await fetch(API + '/todos?userId=1');
  let todos = await res.json();
  let done = todos.filter(t => t.completed);
  console.log('Total:', todos.length, 'Done:', done.length);
}
showTodos();`,output:"Total: 20 Done: 11",exercise:"Fetch albums from a test API and render the first five titles as list items with a loading message first.",mistake:"Building the UI only for the success case, leaving a blank page when the request fails.",interview:{q:"What makes an API RESTful?",a:"Resource-based URLs, standard HTTP methods, stateless requests and JSON responses are the main traits."}},
{title:"LocalStorage and SessionStorage",definition:"Web Storage saves small key-value text data in the browser. localStorage persists until cleared, ideal for theme choices or a saved draft, while sessionStorage lasts only for the tab session. Both store strings only, so objects must go through JSON.stringify.",points:["setItem, getItem, removeItem and clear manage data","Values are always strings; convert numbers and objects","Limit is roughly 5 MB per site","Never store passwords or sensitive tokens here"],code:`localStorage.setItem('theme', 'dark');
let prefs = { lang: 'en', fontSize: 16 };
localStorage.setItem('prefs', JSON.stringify(prefs));
console.log(localStorage.getItem('theme'));
console.log(JSON.parse(localStorage.getItem('prefs')).lang);`,output:"dark\nen",exercise:"Save a visit counter in localStorage that increases on every page reload and displays the count.",mistake:"Storing an object directly and reading back the useless text '[object Object]'.",interview:{q:"localStorage vs sessionStorage?",a:"localStorage persists across browser restarts; sessionStorage is cleared when the tab closes."}},
{title:"Cookies basics",definition:"Cookies are small pieces of text the browser stores and automatically sends with requests to the same site. They remember logins and preferences across visits. Unlike localStorage, cookies travel to the server, have size limits near 4 KB, and can expire on a set date.",points:["document.cookie reads and writes cookies as one string","Set expiry with expires or max-age; otherwise it is a session cookie","HttpOnly cookies cannot be read by JavaScript (safer for sessions)","path=/ makes a cookie available across the whole site"],code:`document.cookie = 'username=Asha; max-age=86400; path=/';
console.log(document.cookie);`,output:"username=Asha (plus any other cookies for this site)",exercise:"Set a cookie for a preferred language, then read document.cookie and extract its value.",mistake:"Expecting document.cookie assignment to replace all cookies — each assignment adds or updates one cookie.",interview:{q:"Why are session cookies often HttpOnly?",a:"So JavaScript cannot read them, reducing damage if a page is attacked with injected scripts."}},
{title:"Form validation",definition:"Form validation checks user input before it is submitted, catching empty fields, wrong email formats and short passwords early. Built-in attributes like required and type='email' help, but JavaScript adds custom rules and friendly inline messages. Always validate again on the server too.",points:["preventDefault stops submission while you check","Show errors next to fields, not only in an alert","Trim spaces before checking emptiness","Client validation is for experience; server validation is for safety"],code:`<form id="signup">
  <input id="email" placeholder="Email">
  <button>Sign up</button>
  <p id="err"></p>
</form>
<script>
document.getElementById('signup').addEventListener('submit', function (e) {
  let email = document.getElementById('email').value.trim();
  if (!email.includes('@')) {
    e.preventDefault();
    document.getElementById('err').textContent = 'Enter a valid email';
  }
});
</script>`,output:"Submitting without @ in the email shows: Enter a valid email",exercise:"Validate a password field: at least 8 characters with one digit, with a live message as the user types.",mistake:"Relying only on browser validation, which an attacker can bypass by sending requests directly.",interview:{q:"Why validate on both client and server?",a:"Client checks give instant feedback; server checks cannot be bypassed and protect the data."}},
{title:"File handling basics",definition:"Browsers let users pick files through an input of type file, and JavaScript can read them with FileReader, for example to preview an image before upload. The file object gives name, size and type. Reading is asynchronous because files can be large.",points:["input.files[0] is the selected file","FileReader.readAsDataURL suits image previews","Check file size and type before uploading","URL.createObjectURL makes a quick temporary preview link"],code:`<input type="file" id="picker" accept="image/*">
<img id="preview" width="200">
<script>
document.getElementById('picker').addEventListener('change', function (e) {
  let file = e.target.files[0];
  if (file) document.getElementById('preview').src = URL.createObjectURL(file);
});
</script>`,output:"Choosing an image instantly previews it on the page.",exercise:"Let the user pick a text file and display its name, size in KB and first line.",mistake:"Trying to read a file path directly from the user's disk — browsers block this for security; the user must pick the file.",interview:{q:"readAsDataURL vs createObjectURL?",a:"readAsDataURL produces a base64 string you can store or send; createObjectURL makes a lightweight temporary link for display."}},
{title:"Browser storage",definition:"Browsers offer several storage options with different strengths: cookies for small server-shared data, localStorage for simple persistence, sessionStorage for tab-only data, and IndexedDB for large structured data like offline app records. Choosing well is like picking between a pocket, a drawer and a warehouse.",points:["Cookies: ~4 KB, sent to server, can expire","localStorage: ~5 MB, synchronous, strings only","IndexedDB: large, structured, asynchronous, more complex","Cache Storage powers offline support in service workers"],code:`let choice = {
  theme: 'localStorage',
  sessionId: 'HttpOnly cookie',
  offlineNotes: 'IndexedDB'
};
for (let key in choice) console.log(key, '->', choice[key]);`,output:"theme -> localStorage\nsessionId -> HttpOnly cookie\nofflineNotes -> IndexedDB",exercise:"List three features of an app you use and decide which storage each feature should use, with reasons.",mistake:"Storing large or sensitive data in localStorage, which is small, synchronous and readable by any script on the page.",interview:{q:"When would you choose IndexedDB over localStorage?",a:"For large or structured data, offline apps, or when you need queries and indexes without blocking the main thread."}}
]},
{title:"Module 7: Object-Oriented and Functional JavaScript",assignment:"Model a small bank with classes: an Account base class with a private balance, SavingsAccount and CurrentAccount subclasses with different withdrawal rules, plus a pure function that calculates interest without changing the account. Print a short statement for each account.",test:[
{q:"Which keyword creates a subclass that inherits from a parent class?",options:["implements","inherits","extends","prototype"],answer:2},
{q:"A private class field is written with which symbol?",options:["_name","#name","$name","@name"],answer:1},
{q:"A pure function is one that...",options:["is very short","uses classes","runs asynchronously","always returns the same output for the same input and has no side effects"],answer:3}],
topics:[
{title:"Objects and prototypes",definition:"Every JavaScript object links to a prototype object it can borrow properties and methods from, forming a chain that ends at Object.prototype. When you call arr.push, JavaScript finds push on Array.prototype. This sharing saves memory because methods exist once, not inside every object.",points:["Property lookup walks up the prototype chain","Object.create makes an object with a chosen prototype","hasOwnProperty checks the object itself, not the chain","Classes are friendly syntax over prototypes"],code:`let animal = { eats: true };
let dog = Object.create(animal);
dog.barks = true;
console.log(dog.barks, dog.eats);
console.log(dog.hasOwnProperty('eats'));`,output:"true true\nfalse",exercise:"Create a vehicle prototype with a start method and two objects that inherit from it.",mistake:"Modifying built-in prototypes like Array.prototype, which can break libraries and future language features.",interview:{q:"What is the prototype chain?",a:"The linked list of prototypes JavaScript searches, from the object up to Object.prototype and then null."}},
{title:"Constructor functions",definition:"Before classes, JavaScript used constructor functions with the new keyword to create many similar objects. new creates a fresh object, points this at it, links its prototype, and returns it. Shared methods belong on the prototype so every instance reuses one copy.",points:["Constructor names start with a capital letter by convention","new is essential; without it this points elsewhere","Methods on Constructor.prototype are shared","instanceof checks the prototype link"],code:`function Student(name, marks) {
  this.name = name;
  this.marks = marks;
}
Student.prototype.result = function () {
  return this.marks >= 40 ? 'Pass' : 'Fail';
};
let s = new Student('Asha', 72);
console.log(s.name, s.result());`,output:"Asha Pass",exercise:"Write a Book constructor with title and price, plus a prototype method applying a discount.",mistake:"Defining methods inside the constructor, creating a separate copy for every object.",interview:{q:"What four things does new do?",a:"Creates an object, links its prototype, binds this, and returns the object unless the constructor returns another object."}},
{title:"Classes",definition:"Classes, added in ES6, give a clean syntax for creating objects with a constructor and methods. A class is a blueprint: define it once, then create many instances with new. Under the surface it still uses prototypes.",points:["constructor runs when new creates an instance","Methods are shared through the prototype automatically","static methods belong to the class, not instances","Getters and setters look like properties but run code"],code:`class Circle {
  constructor(radius) { this.radius = radius; }
  area() { return Math.PI * this.radius * this.radius; }
}
let c = new Circle(7);
console.log(c.area().toFixed(2));`,output:"153.94",exercise:"Create a Rectangle class with width, height, area() and perimeter() methods.",mistake:"Calling a class without new, which throws an error unlike old constructor functions.",interview:{q:"Are classes hoisted like function declarations?",a:"No. Classes are in the temporal dead zone until their definition runs."}},
{title:"Inheritance",definition:"Inheritance lets a class reuse and extend another class with extends. The child calls super() to run the parent constructor, then adds its own features. A savings account inherits deposit behaviour from a general account and adds interest, avoiding duplicated code.",points:["extends sets up the prototype chain","super() must run before using this in a child constructor","Child methods can override parent methods","Prefer shallow hierarchies; deep ones get fragile"],code:`class Account {
  constructor(owner) { this.owner = owner; this.balance = 0; }
  deposit(amount) { this.balance += amount; }
}
class Savings extends Account {
  addInterest() { this.balance += this.balance * 0.04; }
}
let acc = new Savings('Meera');
acc.deposit(1000);
acc.addInterest();
console.log(acc.owner, acc.balance);`,output:"Meera 1040",exercise:"Make a Vehicle class and a Bike subclass that adds a helmet-reminder method.",mistake:"Using this before calling super() in a subclass constructor, which throws a ReferenceError.",interview:{q:"Inheritance vs composition?",a:"Inheritance models 'is-a' and couples classes tightly; composition builds from parts ('has-a') and is often more flexible."}},
{title:"Encapsulation",definition:"Encapsulation hides internal data and exposes only safe operations. In modern JavaScript, fields starting with # are truly private to the class. A bank account keeps its balance private so outside code must use deposit and withdraw, which can validate amounts.",points:["#field syntax creates private fields and methods","Public methods act as controlled doors to private data","Validation inside methods protects invariants","Closures are the older way to hide data"],code:`class Wallet {
  #money = 0;
  add(amount) { if (amount > 0) this.#money += amount; }
  show() { return this.#money; }
}
let w = new Wallet();
w.add(500);
w.add(-50);
console.log(w.show());`,output:"500",exercise:"Build a Counter class with a private count and increment, decrement and value methods.",mistake:"Thinking an underscore prefix like _balance makes a field private — it is only a convention.",interview:{q:"Why encapsulate instead of public fields?",a:"It prevents invalid states, because all changes pass through methods that can validate them."}},
{title:"Polymorphism",definition:"Polymorphism means different objects respond to the same method call in their own way. A circle, square and triangle each have an area() method with different formulas, yet code can treat them uniformly in one list. It keeps growing code flexible without long if-else chains.",points:["Same method name, different behaviour per class","Works through overriding in subclasses","Duck typing: if it has the method, it fits","Loops over mixed objects stay simple"],code:`class Square {
  constructor(side) { this.side = side; }
  area() { return this.side * this.side; }
}
class Triangle {
  constructor(base, height) { this.base = base; this.height = height; }
  area() { return 0.5 * this.base * this.height; }
}
let shapes = [new Square(4), new Triangle(6, 5)];
shapes.forEach(s => console.log(s.area()));`,output:"16\n15",exercise:"Create Email and SMS notifier classes with a send() method and call both in one loop.",mistake:"Writing type-checking if-else chains everywhere instead of letting each object handle its own behaviour.",interview:{q:"What is duck typing?",a:"Judging an object by the methods it has rather than its class: if it walks and quacks like a duck, treat it as one."}},
{title:"Functional programming",definition:"Functional programming builds software from small pure functions that transform data without changing it. map, filter and reduce are its everyday tools, and functions can be composed like pipeline stages. The result is predictable code that is easy to test.",points:["Pure functions: same input, same output, no side effects","Prefer transforming data over mutating it","Function composition chains small steps","Avoid shared changing state where possible"],code:`let orders = [120, 450, 80, 300];
let bigWithTax = orders
  .filter(amount => amount >= 200)
  .map(amount => amount * 1.18);
console.log(bigWithTax);`,output:"[531, 354]",exercise:"From a list of names, use filter and map to get uppercase names longer than four letters.",mistake:"Calling a function pure while it secretly modifies a global variable or its argument.",interview:{q:"Why are pure functions easy to test?",a:"They depend only on their inputs, so a test needs no setup of outside state."}},
{title:"Immutability",definition:"Immutability means data is never changed in place; instead you create updated copies. Spread syntax makes this easy for arrays and objects. It prevents spooky bugs where one part of an app changes data another part still relies on, and it is central to libraries like React.",points:["Copy with spread, then change the copy","Object.freeze blocks changes to an object","Immutable updates make change detection easy","Shallow copies still share nested objects"],code:`let user = { name: 'Kiran', city: 'Pune' };
let moved = { ...user, city: 'Mumbai' };
console.log(user.city);
console.log(moved.city);`,output:"Pune\nMumbai",exercise:"Add an item to a cart array immutably and show the original array is unchanged.",mistake:"Using push on state arrays in React-style code, so the UI does not notice the change.",interview:{q:"Does Object.freeze make nested objects immutable?",a:"No, freeze is shallow; nested objects need freezing separately."}}
]},
{title:"Module 8: Professional JavaScript Development",assignment:"Take a messy 50-line script you wrote earlier and professionalise it: enable strict mode, rename variables clearly, split it into small functions, add three unit tests for its core logic, and note one performance and one security improvement you made.",test:[
{q:"Which line enables strict mode?",options:["'strict';","'use strict';","strict = true;","mode: strict"],answer:1},
{q:"What does npm install do with no package name?",options:["Installs everything in package.json","Deletes node_modules","Publishes your package","Updates Node"],answer:0},
{q:"The safest way to insert user text into a page is...",options:["innerHTML","document.write","textContent","eval"],answer:2}],
topics:[
{title:"ES6+ features",definition:"ES6 (2015) and later yearly updates modernised JavaScript with let/const, arrow functions, classes, template literals, destructuring and modules. Newer additions include optional chaining, nullish coalescing and logical assignment. Writing modern syntax makes code shorter and clearer, and tools can transpile it for older browsers.",points:["Template literals embed values with ${ } and allow multi-line text","Default parameters and rest/spread simplify functions","Modules organise code across files","Check browser support for the newest features"],code:"let name = 'Asha', score = 92;\nconsole.log(`${name} scored ${score} marks`);\nlet { length } = 'hello';\nconsole.log('Length:', length);",output:"Asha scored 92 marks\nLength: 5",exercise:"Rewrite an old-style string joining and var-based function using template literals, const and an arrow function.",mistake:"Using a brand-new feature without checking support, breaking the page for users on older browsers.",interview:{q:"What is transpiling?",a:"Converting modern JavaScript into older equivalent code, for example with Babel, so older browsers can run it."}},
{title:"Strict mode",definition:"Strict mode, enabled with 'use strict', makes JavaScript stricter: silent mistakes become errors. Assigning to an undeclared variable, which normally creates a global, throws instead. Modules and classes are strict automatically. It is like a careful teacher who points out errors early.",points:["Catches accidental globals and duplicate parameter names","Makes this undefined in plain function calls","Forbids deleting variables and using reserved words","Enable it at the top of a file or function"],code:`'use strict';
function demo() {
  let total = 10;
  console.log(total);
}
demo();`,output:"10",exercise:"In strict mode, assign to an undeclared variable inside try/catch and print the error name.",mistake:"Adding 'use strict' in the middle of a file where it is just a useless string, not a directive.",interview:{q:"Name two things strict mode forbids.",a:"Accidental global variables and duplicate parameter names (also deleting variables, octal literals)."}},
{title:"Debugging",definition:"Debugging is finding why code misbehaves. Browser DevTools let you set breakpoints, step line by line, inspect variables and read the call stack. console.log is quick, but breakpoints show the full picture without editing code. Reproduce the bug first, then narrow it down.",points:["Breakpoints pause execution for inspection","console.table displays arrays of objects neatly","The Sources panel shows scope variables live","Read the first error in the console; later ones may be side effects"],code:`function average(marks) {
  let total = marks.reduce((s, m) => s + m, 0);
  console.log('Total:', total, 'Count:', marks.length);
  return total / marks.length;
}
console.log(average([80, 90, 70]));`,output:"Total: 240 Count: 3\n80",exercise:"Introduce a bug into a marks average function, then find it using a breakpoint and the scope panel.",mistake:"Changing random lines hoping the bug disappears, instead of reproducing and observing it first.",interview:{q:"console.log vs breakpoint — when is each better?",a:"Logs suit quick checks and timing; breakpoints suit inspecting state and stepping through logic."}},
{title:"Unit testing",definition:"Unit tests check small pieces of code automatically: give a function an input, assert the expected output. Frameworks like Jest or Vitest run hundreds of tests in seconds. Tests act as a safety net, so refactoring does not silently break working features.",points:["Test one behaviour per test with a clear name","Cover edge cases: empty, zero, negative, very large","Arrange, act, assert is a clean structure","Run tests before every commit or deploy"],code:`function add(a, b) { return a + b; }
function check(actual, expected, label) {
  console.log(label, actual === expected ? 'PASS' : 'FAIL');
}
check(add(2, 3), 5, 'adds positives');
check(add(-1, 1), 0, 'handles negatives');`,output:"adds positives PASS\nhandles negatives PASS",exercise:"Write three checks for an isEven function, including zero and a negative number.",mistake:"Testing only the happy path, so edge cases break in production.",interview:{q:"What is a mock in testing?",a:"A fake replacement for a dependency, such as an API call, so the unit can be tested in isolation."}},
{title:"Performance optimization",definition:"Performance work makes pages load and respond faster. Common wins: avoid unnecessary DOM updates, batch changes, debounce search input, lazy-load heavy content and keep loops efficient. Measure first with DevTools so you fix the real bottleneck, not a guess.",points:["DOM access is slow; cache elements and batch updates","Debounce rapid events like typing and resizing","Avoid layout thrashing: do not read and write styles in a loop","Ship less JavaScript; every kilobyte must be parsed"],code:`let input = document.querySelector('#search');
let timer;
input.addEventListener('input', function (e) {
  clearTimeout(timer);
  timer = setTimeout(() => console.log('Search:', e.target.value), 300);
});`,output:"The search log appears once, 300 ms after typing stops.",exercise:"Render 500 list items twice — once appending one by one, once with a fragment — and compare timings.",mistake:"Optimising code that is not the bottleneck while a huge image or script dominates load time.",interview:{q:"Debounce vs throttle?",a:"Debounce waits until activity stops; throttle limits how often a handler runs during continuous activity."}},
{title:"Security basics",definition:"Front-end security protects users from attacks like cross-site scripting (XSS), where injected script runs in a victim's browser. The core rules: never insert untrusted text with innerHTML, never use eval on input, and validate on the server. Treat all user input as hostile until proven safe.",points:["Use textContent for user-provided text","Avoid eval and Function with dynamic strings","Keep tokens out of localStorage where possible","Content Security Policy headers add a strong safety layer"],code:`let userComment = '<img src=x onerror=alert(1)>';
let box = document.createElement('div');
box.textContent = userComment;
document.body.append(box);
console.log('Shown as plain text, not executed');`,output:"The comment appears as visible text; no script runs.",exercise:"Find an innerHTML usage with user input in a practice page and replace it with safe DOM methods.",mistake:"Believing front-end validation alone stops attackers, who can send requests directly to the server.",interview:{q:"What is XSS in one line?",a:"An attacker injects script into a page so it runs in other users' browsers with their session."}},
{title:"Memory management",definition:"JavaScript automatically frees memory through garbage collection when objects are no longer reachable. Leaks happen when references linger: forgotten event listeners, timers that never stop, or growing global arrays. Like a room slowly filling with boxes, the page gets slower until it crashes.",points:["Unreachable objects are collected automatically","Remove listeners and clear intervals when done","Detached DOM nodes kept in variables leak memory","DevTools Memory panel helps find leaks"],code:`let cache = [];
function remember(item) {
  cache.push(item);
  if (cache.length > 100) cache.shift();
}
remember('first');
console.log('Cache size:', cache.length);`,output:"Cache size: 1",exercise:"Write a timer that stops itself after five ticks using clearInterval.",mistake:"Keeping every result forever in a global array in a long-lived single-page app.",interview:{q:"How does garbage collection decide what to free?",a:"It frees objects no longer reachable from roots such as globals and the call stack (mark-and-sweep)."}},
{title:"Clean code",definition:"Clean code is code other humans can read and change safely. Meaningful names, small functions, consistent formatting and comments that explain why (not what) make a huge difference. You will read your code far more often than you write it, so optimise for the reader.",points:["Names should reveal purpose: totalPrice, not tp","Functions should do one thing and stay short","Remove dead code instead of commenting it out","Formatters like Prettier end style arguments"],code:`function calculateBill(price, quantity, discountPercent) {
  const subtotal = price * quantity;
  const discount = subtotal * discountPercent / 100;
  return subtotal - discount;
}
console.log(calculateBill(500, 2, 10));`,output:"900",exercise:"Refactor a function with single-letter names and nested conditions into clear, small steps.",mistake:"Writing comments that repeat the code ('// add 1') instead of explaining the reason.",interview:{q:"What makes a good function name?",a:"A verb phrase describing what it does, such as fetchUserProfile, without needing to read its body."}},
{title:"npm and package management",definition:"npm is the package manager for JavaScript, giving access to millions of libraries. package.json records your project's dependencies and scripts, and node_modules holds the installed code. Installing a library is like borrowing a tested tool instead of building one from scratch.",points:["npm init creates package.json","npm install package adds a dependency","package-lock.json pins exact versions for the team","Audit dependencies; every package is code you trust"],code:`// package.json (excerpt)
{
  "name": "my-app",
  "scripts": { "start": "node index.js" },
  "dependencies": { "lodash": "^4.17.21" }
}
// Terminal: npm install   then   npm start`,output:"Dependencies install into node_modules and the start script runs.",exercise:"Create a folder, run npm init -y, install a small package and use one of its functions.",mistake:"Committing node_modules to Git instead of package.json and the lock file.",interview:{q:"dependencies vs devDependencies?",a:"dependencies are needed to run the app; devDependencies are only for development, like test tools."}}
]},
{title:"Module 9: Projects and Interview Preparation",assignment:"Pick any two projects from this module, finish them completely with polished UI and error handling, deploy them, and prepare a two-minute explanation of each: problem, features, hardest bug and what you learned. These become your interview portfolio pieces.",test:[
{q:"In a to-do app, the safest way to render a user-typed task is...",options:["innerHTML with the task text","document.write","textContent on a created element","eval"],answer:2},
{q:"A weather app should handle which case explicitly?",options:["City not found","Slow network","Missing API key","All of these"],answer:3},
{q:"For an expense tracker that survives reloads, store data in...",options:["localStorage as JSON","A global variable","A cookie for every expense","The page title"],answer:0}],
topics:[
{title:"Calculator",definition:"Build a working calculator with a display, digit and operator buttons, clear and equals. Features: chained operations, decimal support, keyboard input and safe evaluation without eval. It practises event delegation, state variables and careful number handling.",points:["Keep current value, previous value and operator in variables","One delegated listener handles all buttons","Guard against divide-by-zero and double decimals","Format long results instead of overflowing the display"],code:`let current = '', previous = '', operator = null;
function pressDigit(d) { current += d; render(); }
function pressOperator(op) {
  previous = current; operator = op; current = '';
}
function equals() {
  let a = Number(previous), b = Number(current), result;
  if (operator === '+') result = a + b;
  if (operator === '-') result = a - b;
  if (operator === '*') result = a * b;
  if (operator === '/') result = b === 0 ? 'Error' : a / b;
  current = String(result); operator = null; render();
}
function render() { console.log('Display:', current || '0'); }
pressDigit('1'); pressDigit('2'); pressOperator('+');
pressDigit('3'); equals();`,output:"Display: 1\nDisplay: 12\nDisplay: 3\nDisplay: 15",exercise:"Build steps: 1) HTML grid of buttons and display. 2) Delegated click handler. 3) Digit, operator, equals, clear logic. 4) Decimal and backspace. 5) Keyboard support and styling.",mistake:"Using eval on the display string, which is unsafe and breaks on inputs like '5++3'.",interview:{q:"How would you evaluate '2+3*4' with correct precedence?",a:"Use a parser or the shunting-yard algorithm; simple left-to-right gives 20 instead of 14."}},
{title:"To-do application",definition:"Build a to-do app where users add tasks, mark them complete, delete them and filter by all/active/done. Persist tasks in localStorage so they survive reloads. This single project practises DOM creation, delegation, arrays of objects and storage together.",points:["Model each task as {id, text, done}","Render the list from state after every change","Save state to localStorage on each update","Use textContent for task text to stay safe"],code:`let tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
function addTask(text) {
  tasks.push({ id: Date.now(), text: text, done: false });
  save(); render();
}
function toggleTask(id) {
  let t = tasks.find(task => task.id === id);
  if (t) t.done = !t.done;
  save(); render();
}
function save() { localStorage.setItem('tasks', JSON.stringify(tasks)); }
function render() { console.log(tasks); }
addTask('Learn closures');`,output:"[{ id: <timestamp>, text: 'Learn closures', done: false }]",exercise:"Build steps: 1) Input, button and list markup. 2) State array plus render function. 3) Add, toggle and delete with delegation. 4) Filters. 5) localStorage persistence and empty-state message.",mistake:"Editing the DOM directly without updating state, so the saved data and screen drift apart.",interview:{q:"Why render from state instead of patching DOM nodes?",a:"One source of truth keeps UI, filters and storage consistent and makes bugs easier to trace."}},
{title:"Weather application using API",definition:"Build a weather app: the user types a city, you fetch current weather from a public API, and show temperature, condition, humidity and an icon. Features include loading and error states, remembering the last searched city, and a Celsius/Fahrenheit toggle.",points:["Use async/await with try/catch around fetch","Show a spinner while loading and a message on failure","Never expose a private API key in front-end code for real apps","Convert units locally instead of refetching"],code:`async function getWeather(city, apiKey) {
  let url = 'https://api.openweathermap.org/data/2.5/weather?q=' +
    encodeURIComponent(city) + '&units=metric&appid=' + apiKey;
  let res = await fetch(url);
  if (!res.ok) throw new Error('City not found');
  let data = await res.json();
  console.log(city, data.main.temp + ' C', data.weather[0].description);
}
// getWeather('Pune', 'YOUR_API_KEY');`,output:"Pune 29.4 C clear sky (with a valid API key)",exercise:"Build steps: 1) Search form and result card. 2) Fetch with loading state. 3) Render temperature, humidity, wind. 4) Error handling for unknown cities. 5) Save last city and add unit toggle.",mistake:"Forgetting encodeURIComponent, so city names with spaces break the request URL.",interview:{q:"How do you hide an API key in a front-end app?",a:"You cannot fully; route requests through your own small backend that holds the key."}},
{title:"Quiz application",definition:"Build a quiz app that shows one question at a time from a data array, tracks the score, gives instant feedback and ends with a result screen and restart. Add a per-question timer and shuffled options for replay value.",points:["Questions as objects: text, options, correct index","State: current index, score, answered flag","Disable options after answering to prevent double scoring","Shuffle a copy of options, tracking the correct answer"],code:`let questions = [
  { q: '2 + 2 = ?', options: ['3', '4', '5'], answer: 1 },
  { q: 'Capital of India?', options: ['Mumbai', 'Delhi', 'Pune'], answer: 1 }
];
let index = 0, score = 0;
function answer(choice) {
  if (choice === questions[index].answer) score++;
  index++;
  console.log(index < questions.length ? questions[index].q : 'Score: ' + score);
}
console.log(questions[0].q);
answer(1); answer(0);`,output:"2 + 2 = ?\nCapital of India?\nScore: 1",exercise:"Build steps: 1) Question data and start screen. 2) Render question and options. 3) Answer handling with feedback colours. 4) Progress bar and timer. 5) Result screen with restart.",mistake:"Letting users click multiple options for one question and inflating the score.",interview:{q:"How do you shuffle options without losing the correct answer?",a:"Shuffle objects carrying an isCorrect flag, or remember the correct text and find its new index."}},
{title:"Expense tracker",definition:"Build an expense tracker to add income and expense entries with amount, category and date, show the running balance and totals, and list history with delete options. Persist everything in localStorage and summarise spending by category.",points:["Entries as objects with type, amount, category, date","Balance and totals computed with reduce","Validate amount is a positive number","Format money with toLocaleString or Intl.NumberFormat"],code:`let entries = [
  { type: 'income', amount: 5000, category: 'Salary' },
  { type: 'expense', amount: 1200, category: 'Food' },
  { type: 'expense', amount: 800, category: 'Travel' }
];
let balance = entries.reduce(function (sum, e) {
  return e.type === 'income' ? sum + e.amount : sum - e.amount;
}, 0);
console.log('Balance:', balance);`,output:"Balance: 3000",exercise:"Build steps: 1) Form for type, amount, category. 2) State array with render and totals. 3) Delete entries. 4) Category summary. 5) localStorage persistence and month filter.",mistake:"Storing amounts as strings from input, so totals concatenate instead of adding.",interview:{q:"Why store amounts as integer paise/cents in serious apps?",a:"Floating point makes 0.1 + 0.2 inaccurate; integers keep money exact."}},
{title:"Form validation system",definition:"Build a reusable validation system for a signup form: name, email, password strength, confirm password and phone, with inline errors, success states and a submit button enabled only when valid. Rules live in a config object so new fields are easy to add.",points:["Validate on input for feedback and on submit for safety","Each rule returns an error message or empty string","Show errors beside fields and summarise accessibly","Password strength: length, cases, digit, symbol"],code:`const rules = {
  email: v => v.includes('@') && v.includes('.') ? '' : 'Invalid email',
  password: v => v.length >= 8 ? '' : 'At least 8 characters'
};
function validate(field, value) {
  let error = rules[field](value.trim());
  console.log(field, error || 'OK');
  return error === '';
}
validate('email', 'asha@mail.com');
validate('password', 'short');`,output:"email OK\npassword At least 8 characters",exercise:"Build steps: 1) Form markup with error placeholders. 2) Rules config per field. 3) Live validation on input/blur. 4) Cross-field confirm-password check. 5) Submit handling with success message.",mistake:"Showing all errors before the user has typed anything, which feels hostile.",interview:{q:"When should validation messages appear?",a:"On blur or after first submit attempt, then live while fixing — not before the user interacts."}},
{title:"Interactive dashboard",definition:"Build a dashboard that fetches data from an API and shows stat cards, a searchable table and a simple chart drawn with canvas or a chart library. Add filters, sorting and a dark-mode toggle. It combines fetching, rendering and state management like a real product.",points:["Fetch once, then filter and sort locally for speed","Stat cards computed from the same dataset","Debounce the search box","Keep chart updates in one render function"],code:`let users = [
  { name: 'Asha', score: 92 },
  { name: 'Rohan', score: 64 },
  { name: 'Meera', score: 88 }
];
let average = users.reduce((s, u) => s + u.score, 0) / users.length;
let top = [...users].sort((a, b) => b.score - a.score)[0];
console.log('Average:', average.toFixed(1), 'Top:', top.name);`,output:"Average: 81.3 Top: Asha",exercise:"Build steps: 1) Layout with stat cards and table. 2) Fetch sample data with loading state. 3) Search, sort and filter. 4) Canvas bar chart. 5) Dark mode saved to localStorage.",mistake:"Refetching from the API on every keystroke instead of filtering already-loaded data.",interview:{q:"How do you keep a dashboard fast with 10,000 rows?",a:"Paginate or virtualise the table, debounce search, and render only visible rows."}},
{title:"Full frontend project",definition:"Build one complete front-end project that combines everything: multiple views or pages, API data, forms with validation, localStorage persistence, responsive design and polished loading/error states. Examples: a recipe finder, movie explorer or study planner. This is your portfolio centrepiece for interviews.",points:["Plan features and data model before coding","Split code into modules: api, state, ui, utils","Handle loading, empty and error states everywhere","Deploy it and write a clear README with screenshots"],code:`// Project structure
// index.html      - markup and templates
// css/style.css   - responsive styles, dark mode
// js/api.js       - fetch helpers with error handling
// js/state.js     - app state and localStorage
// js/ui.js        - rendering functions
// js/main.js      - entry point wiring events
console.log('Plan first, then build module by module');`,output:"Plan first, then build module by module",exercise:"Build steps: 1) Choose a topic and list must-have features. 2) Sketch screens and data flow. 3) Build HTML/CSS shell. 4) Add API, state and interactions module by module. 5) Test edge cases, deploy, and prepare your two-minute explanation.",mistake:"Starting with random features and no plan, ending with an unfinished project that cannot be demoed.",interview:{q:"How do you explain your project in an interview?",a:"Problem, your role, key features, one hard bug and its fix, and what you would improve next — in about two minutes."}}
]}
];
