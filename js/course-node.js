window.CCC_COURSE_NODE = [
{title:"Module 1: Node.js Fundamentals",assignment:"Build a small Node.js greeting tool: read a name and course from command-line arguments, print a welcome card with the current date, Node version and platform, and handle the case where no name is given with a helpful usage message. Split the greeting logic into a separate module and import it.",test:[
{q:"What does Node.js let you do?",options:["Run JavaScript outside the browser, mainly on servers","Style web pages faster","Replace HTML completely","Compile Java code"],answer:0},
{q:"Which engine runs JavaScript inside Node.js?",options:["SpiderMonkey","V8","Chakra","JavaScriptCore"],answer:1},
{q:"Which command runs a file named app.js with Node?",options:["npm app.js","node run app.js","node app.js","js app.js"],answer:2}],
topics:[
{title:"Introduction to Node.js",definition:"Node.js is a runtime that runs JavaScript outside the browser, most often on a server. It is built for handling many connections at once without blocking, which suits APIs, chat apps and streaming services. For example, a food-delivery backend can accept thousands of order requests while each database query is still waiting.",points:["Created in 2009 by Ryan Dahl, built on Chrome's V8 engine","Single-threaded event loop with non-blocking I/O","Same language on frontend and backend","Huge ecosystem through npm packages"],code:`// app.js — run with: node app.js
const name = 'ClickCodeCrack';
console.log('Welcome to ' + name + ' backend course');
console.log('Node version:', process.version);`,output:"Welcome to ClickCodeCrack backend course\nNode version: v20.x.x (your installed version)",exercise:"Print your name, your city and the current year using one console.log each, then run the file with node.",mistake:"Thinking Node.js is a programming language or a framework — it is a runtime; the language is JavaScript and Express is a framework on top of it.",interview:{q:"Why is Node.js good for I/O-heavy applications?",a:"Its non-blocking, event-driven model lets one thread serve many connections while waiting on disk, network or database instead of blocking per request."}},
{title:"Node.js architecture",definition:"Node.js combines the V8 engine, the libuv library and core JavaScript APIs. Your JavaScript runs on one main thread, while libuv manages the event loop and a small thread pool for file and DNS work. Think of a single receptionist who hands heavy parcels to back-office workers and keeps greeting new visitors.",points:["V8 executes your JavaScript code","libuv provides the event loop and thread pool","Core modules like fs and http wrap operating-system features","C++ bindings connect JavaScript to low-level system calls"],code:`const fs = require('fs');
console.log('1: start');
fs.readFile(__filename, 'utf8', () => {
  console.log('3: file read finished');
});
console.log('2: this runs before the file callback');`,output:"1: start\n2: this runs before the file callback\n3: file read finished",exercise:"Add a setTimeout of 0 ms and another file read; predict the order, then run and compare.",mistake:"Running heavy CPU loops (like hashing millions of records) on the main thread, which freezes every other request until it finishes.",interview:{q:"What is libuv's role in Node.js?",a:"It implements the event loop, asynchronous I/O and the thread pool used for operations like file access and DNS lookups."}},
{title:"V8 engine",definition:"V8 is Google's open-source JavaScript engine that compiles JavaScript directly to machine code instead of interpreting it line by line. It uses just-in-time compilation: frequently run functions get optimised while the program runs. This is why a Node.js API can process requests at speeds close to compiled languages.",points:["Parses code, builds an AST, then generates bytecode","Hot functions are optimised to machine code (TurboFan)","Garbage collector frees unused memory automatically","Also powers Chrome; Node embeds it outside the browser"],code:`function square(n) { return n * n; }
let total = 0;
for (let i = 1; i <= 100000; i++) total += square(i % 10);
console.log('Total:', total);
console.log('Heap used (MB):', Math.round(process.memoryUsage().heapUsed / 1048576));`,output:"Total: 2850000\nHeap used (MB): a small number, usually under 10",exercise:"Time a loop of 10 million additions with console.time and console.timeEnd and note the milliseconds.",mistake:"Assuming V8 makes any algorithm fast — an O(n squared) loop over huge data is still slow; the engine cannot fix bad logic.",interview:{q:"What is JIT compilation in V8?",a:"Code is first run as bytecode, and frequently executed parts are compiled to optimised machine code during execution."}},
{title:"Node.js vs browser JavaScript",definition:"Both run the same JavaScript language, but their surroundings differ: the browser gives you window and document for pages, while Node gives you process, fs and http for servers. A browser script cannot read your hard disk for security, but a Node script can. For example, a login page uses browser JS to validate a form, and Node JS to check the password in the database. Knowing which side a feature belongs to prevents errors like calling document in a server file.",points:["Browser: window, document, DOM events, fetch","Node: process, require/import, file system, servers","No DOM or alert() in Node; no fs in the browser","Both share syntax: arrays, objects, promises, classes","Shared code, like validation rules, can run on both sides if it avoids side-specific APIs"],code:`console.log(typeof window);   // undefined in Node
console.log(typeof document); // undefined in Node
console.log(typeof process);  // object in Node
console.log('Platform:', process.platform);`,output:"undefined\nundefined\nobject\nPlatform: linux (or win32 / darwin)",exercise:"Write a check that prints 'server' if process exists and 'browser' otherwise.",mistake:"Copying browser code that uses document.querySelector into a Node file — it crashes because there is no DOM on the server.",interview:{q:"Can Node.js code access the DOM?",a:"No. Node has no document or window; it exposes server APIs like fs, http and process instead."}},
{title:"Installation and setup",definition:"Install Node.js from nodejs.org; the LTS (Long Term Support) version is the safe choice for real projects because it receives years of fixes. The installer also adds npm, the package manager. After installing, verify both tools from a terminal before writing any code. Setup also means choosing an editor and knowing how to switch Node versions when a project needs a different one.",points:["Choose the LTS release for stability","Check with node -v and npm -v","Version managers like nvm let you switch Node versions per project","Restart the terminal after installing so PATH updates","An editor like VS Code with a terminal makes the first project easier"],code:`// Run these in your terminal, not inside a file:
// node -v      -> prints like v20.11.0
// npm -v       -> prints like 10.2.4
console.log('If this prints, Node is installed correctly:', process.version);`,output:"If this prints, Node is installed correctly: v20.11.0 (your version)",exercise:"Install Node LTS, then run node -v and npm -v and note both versions.",mistake:"Installing a very old Node version from an outdated tutorial, then finding modern syntax and packages refuse to run.",interview:{q:"Why prefer the LTS version of Node.js?",a:"LTS releases get long-term bug and security fixes, so production apps stay stable and predictable."}},
{title:"Running Node.js applications",definition:"You run a Node program by passing its file to the node command, such as node app.js. Node loads the file, executes it top to bottom, and keeps running while timers, servers or pending I/O exist. A web server stays alive because it is listening; a simple script exits when its work is done.",points:["node app.js runs the file once","Ctrl+C stops a running server","Command-line values arrive in process.argv","Use nodemon during development to auto-restart on save"],code:`// greet.js — run: node greet.js Aarav MCA
const name = process.argv[2] || 'Student';
const course = process.argv[3] || 'Node.js';
console.log('Hello ' + name + ', welcome to ' + course);
console.log('All arguments:', process.argv.slice(2));`,output:"Hello Aarav, welcome to Node.js\nAll arguments: [ 'Aarav', 'MCA' ]",exercise:"Make a script that adds two numbers given as command-line arguments and prints the sum.",mistake:"Forgetting that process.argv values are always strings — '5' + '3' gives '53' until you convert with Number().",interview:{q:"Why does a Node server keep running but a plain script exits?",a:"Node exits when the event loop has no pending work; a listening server keeps work registered, so the process stays alive."}},
{title:"REPL",definition:"REPL stands for Read-Eval-Print Loop: type node with no file and you get an interactive prompt that runs each line immediately. It is perfect for testing a function, checking array methods or exploring a module's properties. For example, you can require('os') and inspect os.cpus() before using it in a project.",points:["Start it by typing node in the terminal","Underscore _ holds the last result",".help lists commands; .exit or Ctrl+C twice quits","Tab key auto-completes property names"],code:`// In your terminal:
// $ node
// > 2 + 3 * 4
// 14
// > const os = require('os');
// > os.platform()
// 'linux'
// > .exit
console.log('REPL is for quick experiments, files are for real apps');`,output:"REPL is for quick experiments, files are for real apps",exercise:"Open the REPL, create an array of 3 course names, and try .map to uppercase them.",mistake:"Writing a whole application inside the REPL — nothing is saved, so closing the terminal loses all the code.",interview:{q:"When would you use the Node REPL?",a:"For quick experiments: testing expressions, inspecting modules and checking behaviour before writing it into a file."}},
{title:"Global objects",definition:"Node provides some objects everywhere without importing: console for logging, process for the running program, Buffer for binary data, and timers like setTimeout. Unlike the browser's window, Node's global object is called global, and top-level variables in a file stay private to that file. For example, process.env.PORT lets a hosting platform tell your server which port to use.",points:["console.log / console.error / console.table for output","process: env, argv, exit(), cwd(), version","__dirname and __filename give the current file's location (CommonJS)","setTimeout, setInterval, setImmediate schedule later work"],code:`console.table([{ course: 'Node', level: 'Backend' }, { course: 'React', level: 'Frontend' }]);
console.log('Working directory:', process.cwd());
console.log('Home from env:', process.env.HOME || process.env.USERPROFILE);
setTimeout(() => console.log('Timer fired after 500 ms'), 500);`,output:"A small table of the two courses, then the working directory and home path, then after half a second: Timer fired after 500 ms",exercise:"Print process.pid, process.platform and the value of an environment variable you set yourself.",mistake:"Polluting global with your own variables (global.user = ...) — modules should share data through exports, not globals.",interview:{q:"How do you read an environment variable in Node?",a:"Through process.env, for example process.env.PORT, usually with a fallback like process.env.PORT || 3000."}},
{title:"CommonJS Modules",definition:"CommonJS is the original module system of Node.js, where each file can share code with other files. A file exports values by assigning them to module.exports, and another file loads them with the require function. Loading happens synchronously, which means the file is read and run at the exact line where require is called. Most older Node.js projects and many npm packages still use this style, so you will meet it in almost every backend codebase.",points:["require('./file') loads a local file; require('express') loads an installed package","module.exports = value exports one main thing from a file","exports.name = value adds named properties to the export","Files are cached after the first require, so the same module is not run twice","__dirname and __filename are available automatically in CommonJS files"],code:`// math.js
function add(a, b) { return a + b; }
module.exports = { add };

// app.js
const { add } = require('./math');
console.log('Sum:', add(7, 5));`,output:"Sum: 12",exercise:"Create a greet.js file that exports a function returning 'Hello, <name>', then require it in app.js and print greetings for two names.",mistake:"Writing require('./math.js') in one file and module.exports in another but forgetting the ./ for local files, so Node searches node_modules and fails to find your file.",interview:{q:"What does require return in CommonJS?",a:"It returns the value assigned to module.exports in the loaded file, and Node caches it so later requires return the same object."}},
{title:"ES Modules",definition:"ES Modules are the standard JavaScript module system, shared with browsers, using import and export statements. In Node.js you enable them by adding \"type\": \"module\" in package.json or by using the .mjs file extension. Imports are loaded before the file runs and are read-only views of the exported values, which helps tools remove unused code. New projects increasingly prefer this style because the same syntax works on the frontend and the backend.",points:["Enable with \"type\": \"module\" in package.json or the .mjs extension","export function name() {} creates a named export; export default exports one main value","import { name } from './file.js' needs the full file extension in Node.js","Top-level await works in ES modules without wrapping code in an async function","__dirname is not available; use import.meta.url with fileURLToPath instead"],code:`// math.js  (package.json has "type": "module")
export function multiply(a, b) { return a * b; }
export default 'Math helpers';

// app.js
import label, { multiply } from './math.js';
console.log(label, '->', multiply(6, 4));`,output:"Math helpers -> 24",exercise:"Convert a small CommonJS project to ES modules: add \"type\": \"module\", change require to import and module.exports to export, and run it again.",mistake:"Importing a local file without the .js extension, such as import x from './math', which works in bundlers but fails in plain Node.js.",interview:{q:"How do you enable ES modules in a Node.js project?",a:"Add \"type\": \"module\" to package.json, or name files with the .mjs extension; then use import and export syntax."}}]},
{title:"Module 2: Core Modules",assignment:"Build a system report tool using only core modules: show OS details, create a reports folder with the path and fs modules, write a dated report file, read it back with a stream, and serve the report over a small HTTP server. Log every file event with the Events module.",test:[
{q:"Which core module reads and writes files?",options:["http","fs","os","url"],answer:1},
{q:"What does path.join('a','b','c.txt') do?",options:["Deletes the file","Joins path parts safely for the operating system","Reads the file","Creates a server"],answer:1},
{q:"Which module creates an HTTP server without Express?",options:["events","buffer","http","stream"],answer:2}],
topics:[
{title:"File System module",definition:"The fs module lets Node read, write, rename and delete files and folders. Most methods have async versions (fs.readFile with a callback or promises) and sync versions (fs.readFileSync) that block everything else. For example, a notes app can save each note as a text file and load it when the user returns.",points:["fs.promises gives clean async/await file code","readFile, writeFile, appendFile, mkdir, readdir, unlink","Always handle errors: file may not exist","Sync methods block the event loop — avoid in servers"],code:`const fs = require('fs').promises;
async function main() {
  await fs.writeFile('note.txt', 'Learning Node.js core modules');
  const data = await fs.readFile('note.txt', 'utf8');
  console.log('File says:', data);
}
main().catch(err => console.error('Error:', err.message));`,output:"File says: Learning Node.js core modules",exercise:"Append today's date to note.txt, then read and print the whole file.",mistake:"Using fs.readFileSync inside a request handler — one slow disk read blocks every other user of the server.",interview:{q:"Async vs sync fs methods: which for a server?",a:"Async, because sync methods block the single thread and stall all other requests while waiting for the disk."}},
{title:"Path module",definition:"The path module builds and breaks apart file paths in a way that works on Windows, Linux and macOS. Instead of joining strings with slashes yourself, path.join uses the correct separator for the system. For example, path.join(__dirname, 'uploads', 'photo.png') is safe everywhere your code runs.",points:["path.join combines segments; path.resolve makes an absolute path","path.basename, dirname, extname split a path apart","path.parse returns root, dir, name and ext together","Never build paths with '+' and manual slashes"],code:`const path = require('path');
const full = path.join(__dirname, 'uploads', 'photo.png');
console.log('Full path:', full);
console.log('File name:', path.basename(full));
console.log('Extension:', path.extname(full));
console.log('Folder:', path.dirname(full));`,output:"Full path: /your/project/uploads/photo.png\nFile name: photo.png\nExtension: .png\nFolder: /your/project/uploads",exercise:"Given 'reports/2026/marks.pdf', print its folder, name without extension, and extension using path methods.",mistake:"Hard-coding backslashes like 'uploads\\\\photo.png' — it breaks on Linux servers where most Node apps are deployed.",interview:{q:"Difference between path.join and path.resolve?",a:"join combines segments into a path; resolve returns an absolute path, starting from the current directory if needed."}},
{title:"OS module",definition:"The os module reports information about the machine Node is running on: platform, CPU cores, memory and home directory. It is handy for health checks, logging and deciding how many worker processes to start. For example, a dashboard can show free memory to warn before a server runs out.",points:["os.platform(), os.arch(), os.release() describe the system","os.cpus().length tells how many cores are available","os.totalmem() and os.freemem() report memory in bytes","os.homedir() and os.tmpdir() give useful folders"],code:`const os = require('os');
console.log('Platform:', os.platform(), os.arch());
console.log('CPU cores:', os.cpus().length);
console.log('Total RAM (GB):', (os.totalmem() / 1073741824).toFixed(1));
console.log('Free RAM (GB):', (os.freemem() / 1073741824).toFixed(1));
console.log('Home:', os.homedir());`,output:"Platform: linux x64\nCPU cores: 8 (your machine)\nTotal RAM (GB): 16.0\nFree RAM (GB): 7.4\nHome: /home/you",exercise:"Print the hostname, uptime in hours, and number of network interfaces.",mistake:"Treating os.freemem() as the memory your app may use — the OS also caches files, so the number needs careful interpretation.",interview:{q:"Why check os.cpus().length in a Node app?",a:"To decide how many cluster workers to spawn — typically one per core — for using all CPU power."}},
{title:"HTTP module",definition:"The http module creates a web server with no extra packages: you pass a function that receives a request and a response, and call listen on a port. Every Express app is built on this module underneath. For example, ten lines of http code can serve a JSON greeting to anyone who opens localhost:3000.",points:["http.createServer((req, res) => {...})","req.url and req.method describe the request","res.writeHead sets status and headers; res.end sends the body","listen(port) starts accepting connections"],code:`const http = require('http');
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ message: 'Hello from Node', url: req.url, method: req.method }));
});
server.listen(3000, () => console.log('Server running at http://localhost:3000'));`,output:"Server running at http://localhost:3000 — opening it shows {\"message\":\"Hello from Node\",\"url\":\"/\",\"method\":\"GET\"}",exercise:"Return a different message for /about and a 404 JSON error for any other URL.",mistake:"Forgetting res.end() — the browser keeps waiting forever because the response never finishes.",interview:{q:"What are req and res in the http module?",a:"req is the incoming request (URL, method, headers, body stream); res is the response you write status, headers and body to."}},
{title:"Events module",definition:"The events module provides EventEmitter, the pattern behind much of Node: an object emits named events and other code listens with .on(). Streams, servers and sockets all work this way. For example, an order system can emit 'orderPlaced' and separate listeners send email, update stock and log the sale.",points:["emitter.on('event', handler) registers a listener","emitter.emit('event', data) fires it with data","once() listens a single time; off() removes a listener","An unhandled 'error' event crashes the process"],code:`const { EventEmitter } = require('events');
const orders = new EventEmitter();
orders.on('orderPlaced', (order) => console.log('Email sent for order', order.id));
orders.on('orderPlaced', (order) => console.log('Stock updated for', order.item));
orders.emit('orderPlaced', { id: 101, item: 'Node.js Course' });`,output:"Email sent for order 101\nStock updated for Node.js Course",exercise:"Create a 'userLoggedIn' emitter with two listeners: one greets, one writes a log line with the time.",mistake:"Emitting an 'error' event with no error listener — Node throws and crashes the whole process.",interview:{q:"Where is EventEmitter used inside Node itself?",a:"HTTP servers emit 'request', streams emit 'data' and 'end', and sockets emit 'connection' — all via EventEmitter."}},
{title:"URL module",definition:"The URL class parses a web address into pieces like protocol, hostname, pathname and search parameters. It saves you from fragile string splitting when reading query values. For example, /students?page=2&limit=10 becomes easy to read with url.searchParams.get('page').",points:["new URL(address) parses absolute URLs","searchParams.get / set / has manage the query string","pathname is the path without the query","Use a base URL to parse relative request URLs"],code:`const url = new URL('https://example.com/students?page=2&limit=10&search=rahul');
console.log('Host:', url.hostname);
console.log('Path:', url.pathname);
console.log('Page:', url.searchParams.get('page'));
console.log('Search:', url.searchParams.get('search'));`,output:"Host: example.com\nPath: /students\nPage: 2\nSearch: rahul",exercise:"Parse a product URL with category and sort parameters and print both values.",mistake:"Splitting req.url by '?' and '&' manually — encoded characters and missing values quickly break hand-made parsing.",interview:{q:"How do you read query parameters with the core http module?",a:"Parse req.url with new URL(req.url, 'http://localhost') and read url.searchParams."}},
{title:"Buffer",definition:"A Buffer holds raw binary data — bytes — which is how Node handles files, network packets and images before turning them into text. Strings are for humans; buffers are for machines. For example, when a user uploads a photo, the server first receives it as buffer chunks.",points:["Buffer.from('text') converts a string to bytes","buf.toString('utf8') converts back","Buffers have fixed length once created","Encodings include utf8, hex and base64"],code:`const buf = Buffer.from('Node.js');
console.log('Bytes:', buf);
console.log('Length:', buf.length);
console.log('Back to text:', buf.toString('utf8'));
console.log('Base64:', buf.toString('base64'));`,output:"Bytes: <Buffer 4e 6f 64 65 2e 6a 73>\nLength: 7\nBack to text: Node.js\nBase64: Tm9kZS5qcw==",exercise:"Convert your name to a buffer, print its byte length and hex form, then decode it back.",mistake:"Assuming buf.length equals the character count — multi-byte characters like Hindi letters or emojis use more than one byte each.",interview:{q:"Why does Node need Buffer when JavaScript has strings?",a:"Files and networks move bytes, not text; Buffer stores and manipulates that binary data before decoding."}},
{title:"Streams",definition:"Streams process data piece by piece instead of loading everything into memory at once. Reading a 2 GB video file with readFile would crash the server, but a stream pipes it chunk by chunk to the user. There are readable, writable, duplex and transform streams.",points:["fs.createReadStream reads in chunks (default 64 KB)","pipe() connects a readable to a writable","Backpressure: pipe pauses when the receiver is slow","Transform streams modify data while it flows, e.g. gzip"],code:`const fs = require('fs');
const zlib = require('zlib');
fs.writeFileSync('big.txt', 'Node streams are memory friendly.\\n'.repeat(1000));
fs.createReadStream('big.txt')
  .pipe(zlib.createGzip())
  .pipe(fs.createWriteStream('big.txt.gz'))
  .on('finish', () => console.log('Compressed file written'));`,output:"Compressed file written",exercise:"Stream-copy a text file to a new name and count the chunks received in the 'data' event.",mistake:"Loading a huge file fully into memory with readFile in a server — a few large uploads can exhaust RAM and crash the process.",interview:{q:"What problem do streams solve?",a:"Memory and speed: data is processed in small chunks as it arrives instead of waiting for and storing the whole payload."}},
{title:"Working with files",definition:"Real projects constantly create folders, check existence, list directory contents and clean up old files. Combining fs.promises with path gives safe, readable file workflows. For example, an upload feature creates an uploads folder if missing, saves the file with a unique name, and later lists all uploads.",points:["mkdir with { recursive: true } creates nested folders safely","readdir lists entries; stat gives size and dates","access() checks existence without race-prone existsSync","Always build paths with path.join, never string glue"],code:`const fs = require('fs').promises;
const path = require('path');
async function main() {
  const dir = path.join(__dirname, 'uploads');
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, 'a.txt'), 'first file');
  const files = await fs.readdir(dir);
  console.log('Files in uploads:', files);
  const info = await fs.stat(path.join(dir, 'a.txt'));
  console.log('a.txt size:', info.size, 'bytes');
}
main().catch(console.error);`,output:"Files in uploads: [ 'a.txt' ]\na.txt size: 10 bytes",exercise:"Create a backups folder, copy note.txt into it with a date in the name, and list the backups.",mistake:"Trusting a user-supplied file name in a path — names like ../../secret.txt can escape your folder (path traversal); sanitise and use path.basename.",interview:{q:"How do you prevent path traversal in file downloads?",a:"Resolve the final path and verify it stays inside the allowed folder; reject names containing .. segments."}}]},
{title:"Module 3: Asynchronous Programming",assignment:"Build a fake food-order pipeline: place order, prepare food and deliver, each step taking time. First write it with callbacks, then rewrite with promises and async/await, add a step that can fail, and handle the failure cleanly in every version. Log timestamps to prove steps overlap correctly.",test:[
{q:"Which of these is asynchronous in Node?",options:["A for loop","fs.readFile with a callback","Adding two numbers","Declaring a variable"],answer:1},
{q:"What does an async function always return?",options:["undefined","A callback","A Promise","A string"],answer:2},
{q:"Which queue runs first after the current code finishes?",options:["Timer queue","Microtask queue","I/O queue","Close queue"],answer:1}],
topics:[
{title:"Synchronous vs asynchronous",definition:"Synchronous code runs line by line and waits for each step, while asynchronous code starts a slow task and moves on, handling the result later. Node is built around async I/O so one slow database query does not freeze every user. For example, a restaurant waiter takes other orders while the kitchen cooks instead of standing at one table. Choosing the wrong style either blocks the server or makes simple scripts needlessly complicated.",points:["Sync: blocks the thread until finished","Async: registers a callback/promise and continues","File, network and database work should be async in servers","CPU-heavy work is still blocking even if wrapped in a promise","Sync methods like readFileSync suit startup code and small scripts"],code:`console.log('1: order placed');
setTimeout(() => console.log('3: food ready (async)'), 1000);
console.log('2: waiter takes next order meanwhile');`,output:"1: order placed\n2: waiter takes next order meanwhile\n3: food ready (async) — after 1 second",exercise:"Print start, schedule two timers (500 ms and 100 ms), print end; predict then verify the order.",mistake:"Writing async code but expecting results on the next line, like reading a variable that a callback has not filled yet.",interview:{q:"Why is async important in Node specifically?",a:"Node has one main thread; async I/O lets it serve many users concurrently instead of blocking on each slow operation."}},
{title:"Callbacks",definition:"A callback is a function you pass to another function, to be called when the work finishes. Node's convention is error-first: callback(err, data), where err is null on success. For example, fs.readFile takes a callback that receives either an error or the file contents.",points:["Callbacks are the original async pattern in Node","Error-first: first argument is the error or null","The callback runs later, when the operation completes","Always check err before using data"],code:`const fs = require('fs');
fs.writeFile('cb.txt', 'callback demo', (err) => {
  if (err) return console.error('Write failed:', err.message);
  fs.readFile('cb.txt', 'utf8', (err, data) => {
    if (err) return console.error('Read failed:', err.message);
    console.log('File content:', data);
  });
});
console.log('This prints first');`,output:"This prints first\nFile content: callback demo",exercise:"Use setTimeout with a callback to simulate fetching a user after 800 ms and print the user.",mistake:"Forgetting to return after handling an error, so the code continues and uses undefined data, causing a second crash.",interview:{q:"What is the error-first callback convention?",a:"The callback's first parameter is an error object or null; remaining parameters carry the result."}},
{title:"Callback hell",definition:"When async steps depend on each other, nested callbacks pyramid to the right and become hard to read, debug and error-handle — this is callback hell. Each level repeats error checks and the flow is easy to break. Promises and async/await were created largely to flatten this pyramid.",points:["Deep nesting hurts readability and maintenance","Error handling is repeated at every level","Named functions and early returns help a little","Promises/async-await are the modern fix"],code:`// The pyramid problem (simulated steps)
function step(name, ms, cb) { setTimeout(() => { console.log(name); cb(); }, ms); }
step('1 login', 300, () => {
  step('2 load profile', 300, () => {
    step('3 load orders', 300, () => {
      step('4 done', 100, () => console.log('Pyramid finished'));
    });
  });
});`,output:"1 login\n2 load profile\n3 load orders\n4 done\nPyramid finished",exercise:"Add a fifth nested step, feel the pain, then note how you would flatten it with promises.",mistake:"Adding more nesting instead of refactoring — every new requirement makes the pyramid deeper and bugs harder to trace.",interview:{q:"How do promises solve callback hell?",a:"They chain steps flatly with .then and centralise error handling in one .catch instead of nesting."}},
{title:"Promises",definition:"A Promise represents a future value: it is pending, then either fulfilled with a result or rejected with an error. You attach .then for success and .catch for failure, and chaining returns new promises so steps stay flat. For example, fetch-style database calls return promises you can chain.",points:["States: pending, fulfilled, rejected",".then chains; each return value passes to the next step","One .catch can handle errors from the whole chain","Promise.all runs independent tasks in parallel"],code:`function fetchUser(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => id > 0 ? resolve({ id, name: 'Aarav' }) : reject(new Error('Invalid id')), 500);
  });
}
fetchUser(1)
  .then(user => console.log('User:', user.name))
  .catch(err => console.error('Failed:', err.message));`,output:"User: Aarav (after 500 ms)",exercise:"Chain fetchUser into a second promise that fetches that user's orders, and print both.",mistake:"Forgetting to return the inner promise in a .then, so the next step runs before the async work finishes.",interview:{q:"Difference between Promise.all and Promise.race?",a:"all waits for every promise and fails if any rejects; race settles with whichever finishes first."}},
{title:"Async and await",definition:"async/await is clean syntax over promises: mark a function async, then await pauses that function until a promise settles, while the rest of the program keeps running. Code reads top-to-bottom like synchronous code, and try/catch handles errors. This is the style most modern Node backends use. The pair belongs together because await only makes sense inside an async function, and an async function always returns a promise.",points:["await only works inside async functions (or top-level in ES modules)","await unwraps the resolved value; rejection throws","Independent calls: start them together, then Promise.all","Sequential awaits are slower when steps do not depend on each other","An async function always returns a promise, even when returning a plain value"],code:`const wait = (ms) => new Promise(r => setTimeout(r, ms));
async function makeTea() {
  console.log('Boiling water...');
  await wait(600);
  console.log('Adding tea leaves...');
  await wait(400);
  console.log('Tea is ready');
}
makeTea();
console.log('Meanwhile, other code runs');`,output:"Boiling water...\nMeanwhile, other code runs\nAdding tea leaves...\nTea is ready",exercise:"Write an async function that waits, then returns a student's marks; await it and print the grade.",mistake:"Awaiting independent calls one by one in a loop, turning parallel work into slow sequential work.",interview:{q:"Does await block the whole Node process?",a:"No. It pauses only that async function; the event loop keeps handling other requests."}},
{title:"Event loop",definition:"The event loop is Node's scheduler: it repeatedly checks queues of callbacks — timers, I/O, immediates — and runs them when the call stack is empty. This is how one thread juggles thousands of connections. For example, while one request waits for the database, the loop runs another request's code.",points:["Phases include timers, poll (I/O) and check (setImmediate)","Callbacks run only when the call stack is empty","Long synchronous code delays every queued callback","process.nextTick and promises run between phases"],code:`console.log('sync start');
setTimeout(() => console.log('timer callback'), 0);
setImmediate(() => console.log('immediate callback'));
Promise.resolve().then(() => console.log('promise microtask'));
console.log('sync end');`,output:"sync start\nsync end\npromise microtask\ntimer callback / immediate callback (order of these two can vary)",exercise:"Add process.nextTick and predict where it prints relative to the promise.",mistake:"Blocking the event loop with a giant synchronous loop in a server — health checks and all users freeze together.",interview:{q:"What happens if the event loop is blocked?",a:"No callbacks, timers or requests are processed until the blocking code finishes; the server appears hung."}},
{title:"Call stack",definition:"The call stack tracks which function is currently running: calling a function pushes a frame, returning pops it. JavaScript has one stack, so only one piece of your code runs at a time. Infinite recursion overflows the stack and crashes with RangeError: Maximum call stack size exceeded.",points:["Last in, first out: newest call finishes first","Async callbacks wait until the stack is empty","Stack traces in errors show the frame chain","Deep recursion needs a base case"],code:`function third() { console.log('inside third'); }
function second() { third(); console.log('back in second'); }
function first() { second(); console.log('back in first'); }
first();
console.log('stack empty, script done');`,output:"inside third\nback in second\nback in first\nstack empty, script done",exercise:"Write a recursive countdown from 5 that stops at 0, then remove the base case in a copy to see the stack overflow error.",mistake:"Recursive functions without a stopping condition, which crash the process with a stack overflow.",interview:{q:"Why do async callbacks never interrupt running code?",a:"They are queued and only pushed onto the stack once it is completely empty."}},
{title:"Microtasks and macrotasks",definition:"Microtasks (promise callbacks, process.nextTick) run immediately after the current code, before the next macrotask such as a timer or I/O callback. This priority explains many 'why did that print first?' puzzles. For example, a resolved promise's .then always beats a setTimeout of 0 ms. Comparing the two queues together is the only way to predict the exact order of asynchronous output.",points:["Microtasks: Promise.then, queueMicrotask, process.nextTick","Macrotasks: setTimeout, setInterval, I/O, setImmediate","All microtasks drain before the next macrotask","Endless microtasks can starve timers and I/O","process.nextTick runs even before other microtasks"],code:`setTimeout(() => console.log('macrotask: timer'), 0);
Promise.resolve().then(() => console.log('microtask: promise'));
process.nextTick(() => console.log('microtask: nextTick'));
console.log('sync code');`,output:"sync code\nmicrotask: nextTick\nmicrotask: promise\nmacrotask: timer",exercise:"Queue two promises and two timers in mixed order and predict the full output before running.",mistake:"Recursively scheduling process.nextTick forever, which starves the event loop so timers and requests never run.",interview:{q:"Which runs first: setTimeout 0 or Promise.then?",a:"Promise.then — microtasks always run before the next macrotask like a timer."}},
{title:"Error handling",definition:"Async errors need deliberate handling: callbacks check err, promises use .catch, and async/await uses try/catch/finally. Unhandled rejections can crash modern Node, and uncaught exceptions leave the process in an unknown state. For example, a failed database query should return a 500 response, not kill the server for everyone.",points:["try/catch around await; finally for cleanup","Attach .catch to every promise chain","process.on('unhandledRejection') as a last-resort logger","Throw meaningful Error objects with messages"],code:`async function getMarks(id) {
  if (id <= 0) throw new Error('Invalid student id');
  return { id, marks: 88 };
}
async function main() {
  try {
    console.log(await getMarks(1));
    console.log(await getMarks(-1));
  } catch (err) {
    console.error('Handled error:', err.message);
  } finally {
    console.log('Cleanup done');
  }
}
main();`,output:"{ id: 1, marks: 88 }\nHandled error: Invalid student id\nCleanup done",exercise:"Make a function that randomly succeeds or fails; call it in try/catch three times and count failures.",mistake:"Empty catch blocks that swallow errors silently — bugs vanish from logs and become impossible to debug.",interview:{q:"What happens to an unhandled promise rejection in Node?",a:"By default modern Node crashes the process, so every promise chain needs a catch or try/catch."}}]},
{title:"Module 4: npm and Project Management",assignment:"Create a fresh project folder, initialise it with npm, install express and a dev dependency, add start and dev scripts, move the port and a secret into a .env file (with .env.example committed instead), and organise code into src/routes, src/controllers and src/utils. Write a README with setup steps.",test:[
{q:"Which file lists a project's dependencies and scripts?",options:["package-lock.json","package.json","node_modules","index.js"],answer:1},
{q:"Which command installs a package only for development?",options:["npm install pkg","npm install -D pkg","npm install -g pkg","npm add pkg"],answer:1},
{q:"In semver 2.4.1, which number is the minor version?",options:["2","4","1","None"],answer:1}],
topics:[
{title:"npm installation",definition:"npm is Node's package manager, installed automatically with Node, and its registry hosts millions of reusable libraries. Instead of writing a web framework yourself, you install express in seconds. For example, npm install express downloads the package and its dependencies into node_modules.",points:["npm comes bundled with Node.js","npm install <name> adds a package to the project","npm install -g installs a command-line tool globally","npx runs a package without permanently installing it"],code:`// Terminal commands:
// npm -v                  -> check npm version
// npm init -y             -> create package.json
// npm install express     -> add a dependency
// npx nodemon app.js      -> run a tool once
console.log('npm manages packages; Node runs the code');`,output:"npm manages packages; Node runs the code",exercise:"In a new folder run npm init -y, install the 'dayjs' package, and print today's date with it.",mistake:"Installing packages globally and expecting require() to find them — project code needs local installs in node_modules.",interview:{q:"What is the difference between npm and npx?",a:"npm installs and manages packages; npx executes a package binary, downloading it temporarily if needed."}},
{title:"package.json",definition:"package.json is the project's identity card: name, version, entry point, scripts and dependency lists. Teammates clone the repo, run npm install, and get the same setup. For example, the scripts section lets everyone start the app with npm start instead of remembering file paths.",points:["Created by npm init","dependencies: needed in production","devDependencies: tools for development and tests","scripts: shortcuts like start, dev, test"],code:`// package.json (example structure)
const pkg = {
  name: 'student-api',
  version: '1.0.0',
  main: 'src/app.js',
  scripts: { start: 'node src/app.js', dev: 'nodemon src/app.js' },
  dependencies: { express: '^4.19.2' }
};
console.log('Start command:', pkg.scripts.start);`,output:"Start command: node src/app.js",exercise:"Open any project's package.json and identify its entry point, scripts and dependencies.",mistake:"Editing dependency versions by hand and forgetting npm install, so node_modules no longer matches package.json.",interview:{q:"Why commit package.json to Git?",a:"It declares exactly what the project needs so anyone can recreate the environment with npm install."}},
{title:"package-lock.json",definition:"package-lock.json records the exact version of every installed package, including nested dependencies, so installs are identical on every machine. Without it, a teammate might get a newer minor version that behaves differently. It is generated automatically and should be committed to Git.",points:["Locks exact versions for reproducible installs","Generated and updated by npm — do not edit by hand","npm ci installs strictly from the lock file (great for CI)","Commit it; never add it to .gitignore"],code:`// What the lock file guarantees:
// express: exactly 4.19.2 on your laptop, teammate's PC and the server
// npm ci  -> clean, exact install from package-lock.json
console.log('Same versions everywhere = fewer surprise bugs');`,output:"Same versions everywhere = fewer surprise bugs",exercise:"Delete node_modules in a practice project, run npm ci, and confirm the app still starts.",mistake:"Deleting package-lock.json to 'fix' an install and unknowingly upgrading dozens of packages at once.",interview:{q:"npm install vs npm ci?",a:"install may update the lock file; ci deletes node_modules and installs exactly what the lock file says — ideal for CI/production."}},
{title:"Installing dependencies",definition:"Dependencies are libraries your code needs to run, installed with npm install <name> and recorded under dependencies. Node looks for them in node_modules when you require or import. For example, an API might depend on express for routing, mongoose for MongoDB and jsonwebtoken for auth.",points:["npm install express adds and records the package","npm uninstall removes it cleanly","node_modules is generated — never commit it","Check a package's downloads and last update before trusting it"],code:`// Terminal: npm install express
// Then in code:
// const express = require('express');
// const app = express();
console.log('Installed packages live in node_modules and load by name');`,output:"Installed packages live in node_modules and load by name",exercise:"Install 'uuid', generate three unique IDs and print them.",mistake:"Committing node_modules to Git — it is huge and platform-specific; .gitignore it and rely on npm install.",interview:{q:"How does Node find require('express')?",a:"It searches node_modules in the current folder, then parent folders, up to the root."}},
{title:"Development dependencies",definition:"Dev dependencies are tools needed while building, not while running in production: nodemon for auto-restart, jest for tests, eslint for linting. Install them with npm install -D so they land in devDependencies. Production installs can skip them, making deployments smaller and faster.",points:["npm install -D nodemon jest eslint","Listed under devDependencies in package.json","npm install --omit=dev skips them in production","If production code imports it, it is NOT a dev dependency"],code:`// Terminal:
// npm install -D nodemon
// package.json gains: "devDependencies": { "nodemon": "^3.1.0" }
// scripts: { "dev": "nodemon src/app.js" }
console.log('Dev tools help you build; production runs without them');`,output:"Dev tools help you build; production runs without them",exercise:"Install nodemon as a dev dependency and add a dev script that restarts your server on save.",mistake:"Putting express in devDependencies — the production install skips it and the deployed app crashes on startup.",interview:{q:"How do you decide if a package is a dev dependency?",a:"If the running production app imports it, it is a dependency; if only developers/tests use it, it is a dev dependency."}},
{title:"Semantic versioning",definition:"Semantic versioning writes versions as MAJOR.MINOR.PATCH: breaking changes bump major, new backward-compatible features bump minor, bug fixes bump patch. Ranges in package.json control what npm may install: ^4.19.2 allows minor and patch updates, ~4.19.2 allows only patch. This protects you from surprise breaking upgrades.",points:["MAJOR: breaking changes; MINOR: new features; PATCH: fixes","Caret ^ allows minor+patch updates (most common)","Tilde ~ allows patch updates only","Exact versions (no symbol) never auto-update"],code:`function explain(range) {
  if (range.startsWith('^')) return range + ' -> minor and patch updates allowed';
  if (range.startsWith('~')) return range + ' -> patch updates only';
  return range + ' -> exact version only';
}
console.log(explain('^4.19.2'));
console.log(explain('~4.19.2'));
console.log(explain('4.19.2'));`,output:"^4.19.2 -> minor and patch updates allowed\n~4.19.2 -> patch updates only\n4.19.2 -> exact version only",exercise:"Check three packages in a package.json and state what updates each range permits.",mistake:"Using * or latest for versions — any future breaking release can be installed and break the app without warning.",interview:{q:"What does ^1.2.3 allow npm to install?",a:"Any version >=1.2.3 and <2.0.0 — minor and patch updates, but not a new major."}},
{title:"npm scripts",definition:"npm scripts are named shortcuts in package.json for commands you run often: start, dev, test, lint, build. They keep long commands consistent across the team and CI. For example, npm run dev might start nodemon with environment settings nobody has to memorise.",points:["Define under \"scripts\" in package.json","npm start / npm test run without 'run'; others need npm run <name>","Scripts can chain with && and use local binaries","pre/post scripts run automatically around a script"],code:`// package.json scripts example:
// "scripts": {
//   "start": "node src/app.js",
//   "dev": "nodemon src/app.js",
//   "test": "jest --watchAll=false"
// }
const scripts = { start: 'node src/app.js', dev: 'nodemon src/app.js' };
console.log('npm run dev  ->', scripts.dev);`,output:"npm run dev  -> nodemon src/app.js",exercise:"Add a 'hello' script that echoes a message and run it with npm run hello.",mistake:"Running nodemon directly in the terminal when it is only installed locally — npm scripts find local binaries automatically.",interview:{q:"Why use npm scripts instead of documenting commands?",a:"They standardise commands for the whole team and CI, and resolve locally installed tools from node_modules/.bin."}},
{title:"Environment variables",definition:"Environment variables hold configuration that changes between machines — ports, database URLs, secrets — outside the code. Node reads them from process.env, and a .env file (loaded by the dotenv package) keeps local values handy. For example, the same code uses a local database on your laptop and the real one in production just by changing DATABASE_URL.",points:["process.env.PORT || 3000 pattern with fallbacks",".env file for local development; never commit it","Commit .env.example with dummy keys as documentation","Hosting platforms inject real values in production"],code:`// .env file (never committed):
// PORT=5000
// JWT_SECRET=change-me-in-production
process.env.PORT = process.env.PORT || '3000';
const port = Number(process.env.PORT);
console.log('Server will listen on port', port);
console.log('Secret loaded:', Boolean(process.env.JWT_SECRET));`,output:"Server will listen on port 5000 (or 3000 if unset)\nSecret loaded: true/false depending on your .env",exercise:"Create a .env with APP_NAME and PORT, load it with dotenv, and print both values.",mistake:"Hard-coding API keys and database passwords in source code and pushing them to GitHub — bots harvest them within minutes.",interview:{q:"Why keep secrets in environment variables?",a:"Code can be shared and committed safely while each environment supplies its own secret values."}},
{title:"Project organization",definition:"A clear folder structure keeps a growing backend maintainable: routes define URLs, controllers handle requests, models define data, services hold business logic, and config and utils support everything. Small projects can start flat, but separation pays off quickly. For example, when login breaks, you know to look in routes/auth, controllers/auth and services/auth.",points:["src/app.js wires middleware and routes; server.js starts listening","routes/ -> controllers/ -> services/ -> models/ flow","config/ for env and database setup; utils/ for helpers","One responsibility per file; name files by feature"],code:`// A clean backend layout:
// src/
//   app.js            (express setup)
//   server.js         (listen on port)
//   routes/           (URL definitions)
//   controllers/      (request handlers)
//   models/           (database schemas)
//   middleware/       (auth, errors, logging)
//   utils/            (helpers)
console.log('Organised folders = faster debugging');`,output:"Organised folders = faster debugging",exercise:"Sketch the folder tree for a blog API with users, posts and comments before writing any code.",mistake:"Putting routes, database queries and business logic all in one giant app.js — it becomes untestable and painful to change.",interview:{q:"Why separate app.js from server.js?",a:"Tests can import the app without starting a real server, and startup concerns stay apart from app configuration."}}]},
{title:"Module 5: Express.js Framework",assignment:"Build an Express server for a course catalogue: a home route, GET /courses returning JSON, GET /courses/:id, a search route using query parameters, static files from a public folder, a logging middleware, and a custom 404 plus error handler. Test every route and note status codes.",test:[
{q:"Express is best described as:",options:["A database","A minimal web framework for Node.js","A browser","A CSS library"],answer:1},
{q:"Which middleware parses JSON request bodies in modern Express?",options:["express.static","express.json()","express.router","body-parser is the only way"],answer:1},
{q:"In app.get('/users/:id'), the id is read from:",options:["req.query.id","req.body.id","req.params.id","req.headers.id"],answer:2}],
topics:[
{title:"Introduction to Express",definition:"Express is the most popular Node.js web framework: it adds routing, middleware and convenient request/response helpers on top of the raw http module. It is deliberately minimal — you add only the packages you need. For example, the same JSON API that takes 40 lines with http takes about 10 with Express.",points:["Install with npm install express","app.get/post/put/delete define routes","Middleware chain processes every request","Huge ecosystem: cors, helmet, morgan, multer"],code:`const express = require('express');
const app = express();
app.get('/', (req, res) => res.json({ message: 'Welcome to ClickCodeCrack API' }));
app.listen(3000, () => console.log('Express server at http://localhost:3000'));`,output:"Express server at http://localhost:3000 — GET / returns {\"message\":\"Welcome to ClickCodeCrack API\"}",exercise:"Add a /health route returning status ok and the current time as JSON.",mistake:"Expecting Express to include a database or auth — it is minimal by design; those come from extra packages you choose.",interview:{q:"Why use Express instead of the raw http module?",a:"Routing, middleware, body parsing and response helpers are built in, so APIs are faster to write and maintain."}},
{title:"Creating a server",definition:"Creating an Express server means building the app, adding middleware and routes, then calling app.listen(port). The port should come from process.env.PORT so hosting platforms can assign it. For example, locally you use 3000, but the cloud provider may inject 8080.",points:["const app = express() creates the application","app.use adds middleware; app.get adds routes","app.listen starts accepting requests","Read PORT from the environment with a fallback"],code:`const express = require('express');
const app = express();
app.use(express.json());
app.get('/ping', (req, res) => res.json({ pong: true }));
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Listening on port ' + PORT));`,output:"Listening on port 3000 — GET /ping returns {\"pong\":true}",exercise:"Start the server on port 5000 via an environment variable without changing code.",mistake:"Hard-coding port 3000 and deploying — many hosts assign their own port and the app appears down.",interview:{q:"What does app.listen return and why keep it?",a:"An http.Server instance; keeping it lets you close the server gracefully in tests or shutdown handlers."}},
{title:"Routing",definition:"Routing maps a URL plus HTTP method to a handler function: GET /courses lists courses, POST /courses creates one. Express matches routes in the order they are defined. For larger apps, express.Router splits routes into feature files like routes/courses.js.",points:["app.get, app.post, app.put, app.patch, app.delete","First matching route wins — order matters","express.Router() groups routes per feature","app.all handles every method for a path"],code:`const express = require('express');
const app = express();
app.use(express.json());
const courses = [{ id: 1, title: 'Node.js' }, { id: 2, title: 'React' }];
app.get('/courses', (req, res) => res.json(courses));
app.post('/courses', (req, res) => {
  const course = { id: courses.length + 1, title: req.body.title };
  courses.push(course);
  res.status(201).json(course);
});
app.listen(3000, () => console.log('Courses API on :3000'));`,output:"GET /courses -> [{id:1,title:'Node.js'},{id:2,title:'React'}]; POST /courses {title:'SQL'} -> 201 {id:3,title:'SQL'}",exercise:"Add GET /courses/count returning how many courses exist — place it before any /courses/:id route.",mistake:"Defining /courses/:id before /courses/count, so 'count' is captured as an id and the count route never runs.",interview:{q:"Why split routes with express.Router?",a:"Each feature's routes live in their own file, keeping app.js small and the project navigable."}},
{title:"Request and response objects",definition:"Every handler receives req (what the client sent) and res (what you send back). req carries params, query, body, headers and method; res offers status(), json(), send() and redirect(). For example, res.status(201).json(course) confirms creation with the new resource. They are a pair because one request always produces exactly one response, and sending two responses is a common beginner error.",points:["req.params, req.query, req.body, req.headers","res.json sends JSON; res.send sends text/HTML","res.status(code) chains before json/send","req.body needs express.json() middleware first","Send exactly one response per request; return after sending"],code:`const express = require('express');
const app = express();
app.use(express.json());
app.post('/echo', (req, res) => {
  res.status(200).json({
    method: req.method,
    received: req.body,
    userAgent: req.headers['user-agent'] || 'unknown'
  });
});
app.listen(3000, () => console.log('Echo API on :3000'));`,output:"POST /echo {\"name\":\"Aarav\"} -> {\"method\":\"POST\",\"received\":{\"name\":\"Aarav\"},\"userAgent\":\"...\"}",exercise:"Build POST /greet that reads name from the body and returns a greeting, or 400 if name is missing.",mistake:"Reading req.body without express.json() middleware — it is undefined and the handler crashes.",interview:{q:"Difference between res.send and res.json?",a:"json always serialises to JSON with the right content type; send adapts to strings, buffers or objects."}},
{title:"Middleware",definition:"Middleware are functions that run between the request arriving and the final handler, each able to inspect, modify, respond or pass control with next(). Logging, authentication, body parsing and CORS are all middleware. For example, an auth middleware can reject a request before it ever reaches the controller.",points:["Signature: (req, res, next)","Call next() to continue; respond to stop the chain","app.use applies globally; route-level applies to one route","Order of app.use matters"],code:`const express = require('express');
const app = express();
app.use((req, res, next) => {
  console.log(req.method, req.url, new Date().toISOString());
  next();
});
app.get('/', (req, res) => res.json({ message: 'Home' }));
app.listen(3000, () => console.log('Server on :3000'));`,output:"Server on :3000 — each request logs like: GET / 2026-12-18T10:00:00.000Z",exercise:"Write middleware that blocks requests missing an x-api-key header with 401, except for /health.",mistake:"Forgetting to call next() in middleware — the request hangs forever with no response and no error.",interview:{q:"What happens if middleware neither responds nor calls next?",a:"The request hangs until timeout; Express has no way to continue the chain."}},
{title:"Route parameters",definition:"Route parameters capture dynamic parts of the URL, written with a colon like /students/:id, and arrive as strings in req.params. They identify a specific resource. For example, GET /students/42 means 'the student whose id is 42'.",points:["Defined as :name in the path; read via req.params.name","Values are always strings — convert ids with Number()","Multiple params: /courses/:courseId/lessons/:lessonId","Validate params; unknown id should return 404"],code:`const express = require('express');
const app = express();
const students = [{ id: 1, name: 'Aarav' }, { id: 2, name: 'Meera' }];
app.get('/students/:id', (req, res) => {
  const student = students.find(s => s.id === Number(req.params.id));
  if (!student) return res.status(404).json({ error: 'Student not found' });
  res.json(student);
});
app.listen(3000, () => console.log('Students API on :3000'));`,output:"GET /students/2 -> {\"id\":2,\"name\":\"Meera\"}; GET /students/99 -> 404 {\"error\":\"Student not found\"}",exercise:"Add /students/:id/marks returning a marks object, with 404 handling.",mistake:"Comparing req.params.id (string '2') to a numeric id with === and wondering why nothing matches.",interview:{q:"Route params vs query params — when each?",a:"Params identify a resource (/users/5); query params modify the request (?page=2&sort=name)."}},
{title:"Query parameters",definition:"Query parameters are the key=value pairs after ? in a URL, read from req.query, used for searching, filtering, sorting and pagination. They are optional modifiers, not part of the resource identity. For example, /courses?category=backend&level=beginner filters the catalogue.",points:["Read via req.query.category etc.; values are strings","Provide sensible defaults: const page = Number(req.query.page) || 1","Repeated keys become arrays","Validate allowed values for sort/filter fields"],code:`const express = require('express');
const app = express();
const courses = [
  { title: 'Node.js', category: 'backend' },
  { title: 'React', category: 'frontend' },
  { title: 'Express', category: 'backend' }
];
app.get('/courses', (req, res) => {
  const { category } = req.query;
  const result = category ? courses.filter(c => c.category === category) : courses;
  res.json({ count: result.length, data: result });
});
app.listen(3000, () => console.log('Courses API on :3000'));`,output:"GET /courses?category=backend -> {\"count\":2,\"data\":[Node.js, Express]}",exercise:"Support ?search=node to filter courses whose title contains the text, case-insensitively.",mistake:"Trusting query values blindly in database queries — unvalidated sort fields and huge limits are abuse and injection risks.",interview:{q:"How do you paginate with query parameters?",a:"Read page and limit with defaults and caps, then skip (page-1)*limit records and take limit."}},
{title:"Static files",definition:"express.static serves files from a folder — HTML, CSS, images, client JavaScript — without writing a route per file. It sets content types and caching headers automatically. For example, app.use(express.static('public')) makes public/logo.png available at /logo.png.",points:["app.use(express.static(path.join(__dirname, 'public')))","Files map directly: public/css/style.css -> /css/style.css","Use a mount path: app.use('/static', express.static('public'))","Never serve folders containing secrets or source code"],code:`const express = require('express');
const path = require('path');
const app = express();
app.use(express.static(path.join(__dirname, 'public')));
app.get('/api/status', (req, res) => res.json({ status: 'ok' }));
app.listen(3000, () => console.log('Static + API server on :3000'));`,output:"Server on :3000 — /index.html and /logo.png served from public/, /api/status returns JSON",exercise:"Create public/index.html with a heading and confirm it loads at http://localhost:3000/.",mistake:"Serving the whole project root as static, exposing .env and source files to anyone who guesses the path.",interview:{q:"Why use express.static instead of sendFile routes?",a:"It handles content types, caching and many files automatically and safely in one line."}},
{title:"Error-handling middleware",definition:"Error-handling middleware has four parameters — (err, req, res, next) — and Express jumps to it when a handler throws or calls next(err). One central handler keeps error responses consistent and logs in one place. For example, every API error can return { success:false, message } with the right status.",points:["Four arguments identify it as an error handler","Register it after all routes","next(err) forwards errors from any middleware","Async handlers: wrap or forward errors with next(err)"],code:`const express = require('express');
const app = express();
app.get('/boom', (req, res, next) => next(new Error('Something broke')));
app.use((req, res) => res.status(404).json({ success: false, message: 'Route not found' }));
app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(err.status || 500).json({ success: false, message: err.message });
});
app.listen(3000, () => console.log('Server on :3000'));`,output:"GET /boom -> 500 {\"success\":false,\"message\":\"Something broke\"}; GET /nope -> 404 JSON",exercise:"Make a route that throws a 400 error when a required query value is missing, handled centrally.",mistake:"Writing the error handler with three parameters — Express treats it as normal middleware and errors skip past it.",interview:{q:"How does Express know a middleware handles errors?",a:"By its arity: a function with four parameters (err, req, res, next) is an error handler."}}]},
{title:"Module 6: REST API Development",assignment:"Design and build a complete REST API for library books: full CRUD with correct methods and status codes, validation on create/update, a consistent response envelope, pagination, filtering by author, sorting by year, and a README documenting every endpoint with example requests and responses.",test:[
{q:"Which method creates a new resource in REST?",options:["GET","POST","DELETE","HEAD"],answer:1},
{q:"Which status code means a resource was created?",options:["200","201","204","301"],answer:1},
{q:"A REST API should be:",options:["Stateful per client session","Stateless — each request carries what it needs","Only for browsers","XML only"],answer:1}],
topics:[
{title:"REST architecture",definition:"REST is a style for designing APIs around resources (nouns like /students) manipulated with HTTP methods, where each request is stateless and self-contained. Responses usually carry JSON representations of the resource. For example, a mobile app and a website can both use the same /courses API because the server stores no per-client session state.",points:["Resources are nouns: /users, /orders, /products","Stateless: auth token travels with each request","Uniform interface: standard methods and status codes","Cacheable GET responses improve performance"],code:`const express = require('express');
const app = express();
app.use(express.json());
// Resource-oriented routes:
// GET    /students        list
// POST   /students        create
// GET    /students/:id    read one
// PUT    /students/:id    replace
// DELETE /students/:id    remove
app.get('/students', (req, res) => res.json({ data: [] }));
app.listen(3000, () => console.log('REST API on :3000'));`,output:"REST API on :3000 — GET /students returns {\"data\":[]}",exercise:"Design REST routes for a blog: posts and comments under posts. Write method + URL for each operation.",mistake:"Putting verbs in URLs like /getStudents or /deleteUser/5 — REST uses nouns plus HTTP methods instead.",interview:{q:"What does stateless mean in REST?",a:"The server keeps no client session between requests; each request carries all needed info, e.g. an auth token."}},
{title:"HTTP methods",definition:"HTTP methods state the intent: GET reads, POST creates, PUT replaces, PATCH partially updates, DELETE removes. GET and DELETE are idempotent — repeating them has the same effect — while POST usually creates a new resource each time. Choosing correctly makes APIs predictable for every client.",points:["GET: safe and idempotent, never changes data","POST: create; not idempotent by default","PUT: full replace; PATCH: partial update","DELETE: remove; repeating still ends deleted"],code:`const express = require('express');
const app = express();
app.use(express.json());
let profile = { name: 'Aarav', city: 'Delhi' };
app.put('/profile', (req, res) => { profile = req.body; res.json(profile); });
app.patch('/profile', (req, res) => { profile = { ...profile, ...req.body }; res.json(profile); });
app.listen(3000, () => console.log('Profile API on :3000'));`,output:"PATCH /profile {\"city\":\"Pune\"} -> {\"name\":\"Aarav\",\"city\":\"Pune\"}; PUT replaces the whole object",exercise:"Implement DELETE /profile that resets the profile and returns 204 with no body.",mistake:"Using GET to delete or update data — crawlers, prefetchers and retries can trigger it accidentally.",interview:{q:"PUT vs PATCH?",a:"PUT replaces the entire resource; PATCH applies a partial change to selected fields."}},
{title:"HTTP status codes",definition:"Status codes summarise the result: 2xx success, 3xx redirection, 4xx client errors, 5xx server errors. Using them precisely lets clients react correctly without parsing messages. For example, 201 for created, 400 for bad input, 401 for missing login, 404 for not found, 500 for server faults.",points:["200 OK, 201 Created, 204 No Content","400 Bad Request, 401 Unauthorized, 403 Forbidden","404 Not Found, 409 Conflict, 422 Unprocessable","500 Internal Server Error — never expose stack traces"],code:`const express = require('express');
const app = express();
app.use(express.json());
app.post('/register', (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: 'Email is required' });
  if (email === 'taken@mail.com') return res.status(409).json({ error: 'Email already registered' });
  res.status(201).json({ message: 'Registered', email });
});
app.listen(3000, () => console.log('Register API on :3000'));`,output:"POST {} -> 400; POST taken email -> 409; POST new email -> 201 {\"message\":\"Registered\",...}",exercise:"Return 401 when an Authorization header is missing on a protected route, 200 when present.",mistake:"Returning 200 with { error: '...' } for failures — clients and monitoring then think everything succeeded.",interview:{q:"401 vs 403?",a:"401 means not authenticated (who are you?); 403 means authenticated but not allowed (you may not do this)."}},
{title:"CRUD APIs",definition:"CRUD — Create, Read, Update, Delete — is the backbone of most APIs, mapped to POST, GET, PUT/PATCH and DELETE on a resource collection. A complete CRUD module validates input, returns proper codes and handles missing records. For example, a student management API is CRUD over the students collection.",points:["POST /items create; GET /items list; GET /items/:id read","PUT/PATCH /items/:id update; DELETE /items/:id remove","201 on create, 404 when id does not exist","Keep an in-memory array first, swap in a database later"],code:`const express = require('express');
const app = express();
app.use(express.json());
let items = []; let nextId = 1;
app.post('/items', (req, res) => { const item = { id: nextId++, name: req.body.name }; items.push(item); res.status(201).json(item); });
app.get('/items', (req, res) => res.json(items));
app.patch('/items/:id', (req, res) => {
  const item = items.find(i => i.id === Number(req.params.id));
  if (!item) return res.status(404).json({ error: 'Not found' });
  item.name = req.body.name ?? item.name; res.json(item);
});
app.delete('/items/:id', (req, res) => { items = items.filter(i => i.id !== Number(req.params.id)); res.status(204).send(); });
app.listen(3000, () => console.log('CRUD API on :3000'));`,output:"POST /items {name:'Pen'} -> 201 {id:1,name:'Pen'}; PATCH renames; DELETE -> 204",exercise:"Add GET /items/:id and validation that name is a non-empty string on create.",mistake:"Trusting the client to send an id on create — ids must be generated by the server/database to stay unique.",interview:{q:"Which status after successful DELETE with no body?",a:"204 No Content."}},
{title:"Request validation",definition:"Validation checks incoming data before it touches your logic or database: required fields, types, lengths, formats and allowed values. Libraries like zod or joi declare a schema once and produce clear error messages. For example, rejecting a registration with a malformed email at the door prevents corrupt records later.",points:["Validate body, params and query — never trust the client","Return 400 with field-wise error details","Whitelist allowed fields; ignore or reject extras","Validate on the server even if the frontend also checks"],code:`const express = require('express');
const app = express();
app.use(express.json());
app.post('/students', (req, res) => {
  const { name, age } = req.body;
  const errors = [];
  if (!name || typeof name !== 'string') errors.push('name is required');
  if (!Number.isInteger(age) || age < 5 || age > 100) errors.push('age must be 5-100');
  if (errors.length) return res.status(400).json({ errors });
  res.status(201).json({ name, age });
});
app.listen(3000, () => console.log('Validation API on :3000'));`,output:"POST {name:'',age:2} -> 400 {errors:['name is required','age must be 5-100']}; valid input -> 201",exercise:"Validate an email format and a password of at least 8 characters on a signup route.",mistake:"Validating only in the frontend — anyone can call your API directly with curl and bypass the UI completely.",interview:{q:"Why validate on the server if the frontend already does?",a:"The API is publicly reachable; attackers and buggy clients skip the frontend, so the server must enforce rules itself."}},
{title:"API response structure",definition:"A consistent response envelope makes clients easy to write: every success returns { success:true, data, message } and every error { success:false, message, errors }. Frontends then handle all endpoints with one pattern. Include pagination metadata for lists so UIs can render page controls.",points:["Same shape for success and error everywhere","data holds the payload; message is human-readable","Lists add meta: page, limit, total","Never leak internal fields like password hashes"],code:`const express = require('express');
const app = express();
const ok = (res, data, message = 'Success', status = 200) =>
  res.status(status).json({ success: true, message, data });
app.get('/courses', (req, res) => ok(res, [{ id: 1, title: 'Node.js' }], 'Courses fetched'));
app.get('/broken', (req, res) => res.status(500).json({ success: false, message: 'Server error' }));
app.listen(3000, () => console.log('Envelope API on :3000'));`,output:"GET /courses -> {\"success\":true,\"message\":\"Courses fetched\",\"data\":[{\"id\":1,\"title\":\"Node.js\"}]}",exercise:"Refactor a CRUD API so every route uses the same success/error envelope.",mistake:"Each endpoint inventing its own shape — {result}, {items}, raw arrays — forcing frontend code to special-case everything.",interview:{q:"What should an error response contain?",a:"A clear message, an error code if useful, and field details for validation — never stack traces or SQL."}},
{title:"Pagination",definition:"Pagination returns large collections in pages instead of one giant response, using page and limit query parameters. The response includes total count and total pages so clients can build navigation. For example, a product list of 10,000 items loads 20 at a time, keeping responses fast.",points:["page defaults to 1; limit defaults to 10-20","Cap limit (e.g. max 100) to prevent abuse","skip = (page - 1) * limit","Return meta: total, page, limit, totalPages"],code:`const express = require('express');
const app = express();
const products = Array.from({ length: 95 }, (_, i) => ({ id: i + 1, name: 'Product ' + (i + 1) }));
app.get('/products', (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(100, Number(req.query.limit) || 10);
  const start = (page - 1) * limit;
  res.json({ data: products.slice(start, start + limit),
    meta: { total: products.length, page, limit, totalPages: Math.ceil(products.length / limit) } });
});
app.listen(3000, () => console.log('Pagination API on :3000'));`,output:"GET /products?page=2&limit=10 -> products 11-20 with meta total 95, totalPages 10",exercise:"Handle page beyond the last page gracefully and test limit=1000 gets capped.",mistake:"Allowing limit=1000000 — one request can dump the whole table and exhaust memory and bandwidth.",interview:{q:"Offset vs cursor pagination?",a:"Offset (page/limit) is simple but slows on deep pages and shifts with inserts; cursor pagination is stable and fast for feeds."}},
{title:"Filtering API Results",definition:"Filtering means returning only the records that match conditions sent by the client, such as courses in one category or products under a price. The client sends filters as query parameters, and the server turns the allowed ones into a database query. Only known filter fields should be accepted, because passing the whole query object into the database can expose fields you never meant to search. Good filtering makes list APIs useful without forcing the client to download everything and discard most of it.",points:["Read filters from req.query, for example ?category=backend&level=beginner","Whitelist allowed fields instead of passing req.query directly to the database","Convert values to the right type: query strings are always text, so Number(price) is needed","Combine several filters with AND logic unless the API promises otherwise","Return an empty list, not an error, when nothing matches"],code:`const express = require('express');
const app = express();
const courses = [
  { title: 'Node Basics', category: 'backend', price: 499 },
  { title: 'React Basics', category: 'frontend', price: 399 },
  { title: 'Express APIs', category: 'backend', price: 699 }
];
app.get('/courses', (req, res) => {
  let result = courses;
  if (req.query.category) result = result.filter(c => c.category === req.query.category);
  if (req.query.maxPrice) result = result.filter(c => c.price <= Number(req.query.maxPrice));
  res.json(result);
});
app.listen(3000);`,output:"GET /courses?category=backend&maxPrice=500 -> [{\"title\":\"Node Basics\",\"category\":\"backend\",\"price\":499}]",exercise:"Add a level filter and a minimum-price filter to the example, then test a combination that matches nothing and confirm you get an empty array.",mistake:"Trusting every query parameter as a database filter, which lets a client filter on private fields like passwordResetToken or isAdmin.",interview:{q:"Why should filter fields be whitelisted?",a:"So clients can only search fields the API intends to expose, preventing data leaks and unexpected expensive queries."}},
{title:"Sorting API Results",definition:"Sorting means returning records in a chosen order, such as cheapest first, newest first or alphabetical by title. The client usually sends a sort parameter, and a minus sign or a separate order parameter shows descending order. The server must map the requested field to an allowed list of real fields before using it in a query. A stable default order, such as newest first, keeps paginated results from jumping around between requests.",points:["Accept ?sort=price for ascending and ?sort=-price for descending order","Whitelist sortable fields such as price, createdAt and title","Always apply a default sort so page 1 and page 2 do not overlap randomly","Sort in the database query, not after fetching every record into memory","Add a unique tie-breaker like id when many rows share the same sort value"],code:`const express = require('express');
const app = express();
const courses = [
  { id: 1, title: 'Node Basics', price: 499 },
  { id: 2, title: 'React Basics', price: 399 },
  { id: 3, title: 'Express APIs', price: 699 }
];
const allowed = ['price', 'title'];
app.get('/courses', (req, res) => {
  const raw = req.query.sort || 'price';
  const field = raw.replace('-', '');
  const dir = raw.startsWith('-') ? -1 : 1;
  const key = allowed.includes(field) ? field : 'price';
  const sorted = [...courses].sort((a, b) =>
    (a[key] > b[key] ? 1 : -1) * dir);
  res.json(sorted);
});
app.listen(3000);`,output:"GET /courses?sort=-price -> Express APIs (699), Node Basics (499), React Basics (399)",exercise:"Add sorting by title in both directions and test an invalid sort field to confirm the API falls back to the default instead of crashing.",mistake:"Passing the client's sort text straight into a database query, which can break the query or let users sort by secret fields.",interview:{q:"Why does sorting need a default order with pagination?",a:"Without a fixed order the database may return rows differently each time, so items can repeat or disappear between pages."}},
{title:"API documentation",definition:"Documentation tells other developers (and future you) what each endpoint accepts and returns. OpenAPI/Swagger generates interactive docs from a specification, and tools like Postman collections share ready-made requests. Good docs include method, URL, auth needs, example request and example success/error responses.",points:["Document every endpoint: method, path, params, body, responses","Swagger UI gives try-it-out interactive docs","Keep docs updated with code — stale docs mislead","Include error examples, not only success"],code:`const express = require('express');
const app = express();
// Simple self-documenting index (Swagger/OpenAPI in real projects)
app.get('/api/docs', (req, res) => res.json({
  endpoints: [
    { method: 'GET', path: '/courses', description: 'List courses', query: ['category', 'page', 'limit'] },
    { method: 'POST', path: '/courses', description: 'Create course', body: { title: 'string', price: 'number' } },
    { method: 'DELETE', path: '/courses/:id', description: 'Delete course', auth: 'Bearer token' }
  ]
}));
app.listen(3000, () => console.log('Docs at http://localhost:3000/api/docs'));`,output:"GET /api/docs returns the endpoint catalogue as JSON",exercise:"Write documentation for a students API with example requests and responses for all CRUD routes.",mistake:"Documenting only the happy path — consumers also need error shapes, status codes and auth requirements.",interview:{q:"What is OpenAPI/Swagger used for?",a:"A standard specification of your API that generates interactive documentation and client code."}}]},
{title:"Module 7: Database and Authentication",assignment:"Build a secure users API: connect Mongoose to MongoDB, define a User schema with validation, hash passwords with bcrypt on registration, log in to receive a JWT, protect a profile route with auth middleware, restrict an admin route by role, and never return password hashes in any response.",test:[
{q:"MongoDB stores data as:",options:["Rows in tables","JSON-like documents in collections","XML files","CSV sheets"],answer:1},
{q:"Passwords should be stored:",options:["In plain text","Reversibly encrypted","Hashed with bcrypt/argon2","Base64 encoded"],answer:2},
{q:"A JWT consists of:",options:["Header, payload and signature","Username and password","Only a random number","HTML and CSS"],answer:0}],
topics:[
{title:"MongoDB fundamentals",definition:"MongoDB is a NoSQL document database: data lives as JSON-like documents inside collections, without a rigid table structure. Flexible documents suit evolving app data like user profiles with varying fields. For example, a blog post document can embed its tags array and author summary in one record.",points:["Database -> collections -> documents (BSON)","Each document has a unique _id (ObjectId)","Queries use objects: find({ category: 'backend' })","Indexes speed up frequent queries enormously"],code:`// With the native driver (mongoose is covered next):
// const { MongoClient } = require('mongodb');
// const client = new MongoClient(process.env.MONGO_URI);
// await client.connect();
// const db = client.db('clickcodecrack');
// await db.collection('courses').insertOne({ title: 'Node.js', price: 499 });
// const courses = await db.collection('courses').find({ price: { $lt: 1000 } }).toArray();
console.log('MongoDB: collections of JSON-like documents');`,output:"MongoDB: collections of JSON-like documents (insert/find run against your database)",exercise:"Install MongoDB Compass or use Atlas free tier; create a database and insert three course documents.",mistake:"Designing MongoDB like SQL with many tiny collections and manual joins everywhere — embed related data that is read together.",interview:{q:"When is MongoDB a good choice over SQL?",a:"Flexible/evolving schemas, document-shaped data, horizontal scaling; SQL wins for strict relations and transactions."}},
{title:"Mongoose",definition:"Mongoose is the popular ODM (Object Data Modeling) library that gives MongoDB structure inside Node: schemas, validation, defaults, middleware hooks and a clean query API. It turns collections into models you call like classes. For example, Student.find({ course: 'MCA' }) returns matching documents as objects.",points:["mongoose.connect(uri) once at startup","Schema defines fields; model creates the collection API","Built-in validators: required, min, max, enum, match","Query helpers: find, findById, create, findByIdAndUpdate"],code:`const mongoose = require('mongoose');
const studentSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  course: { type: String, default: 'MCA' }
}, { timestamps: true });
const Student = mongoose.model('Student', studentSchema);
async function main() {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/ccc');
  const s = await Student.create({ name: 'Aarav', email: 'aarav@mail.com' });
  console.log('Created:', s.name, s.course);
  await mongoose.disconnect();
}
main().catch(err => console.error(err.message));`,output:"Created: Aarav MCA (with MongoDB running locally or Atlas URI set)",exercise:"Add an age field with min 16 and max 60, then try creating an invalid student and read the validation error.",mistake:"Forgetting unique index creation or catching duplicate-key errors — duplicate emails then crash with an ugly 500.",interview:{q:"What does Mongoose add over the native MongoDB driver?",a:"Schemas, validation, defaults, hooks, population of references and a higher-level query API."}},
{title:"SQL database integration overview",definition:"Node also works well with SQL databases like PostgreSQL and MySQL, through drivers (pg, mysql2) or ORMs like Prisma and Sequelize. You write parameterised queries or use model methods, with connection pooling for performance. For example, a banking-style app with strict relations and transactions fits PostgreSQL better than documents.",points:["Drivers: pg for Postgres, mysql2 for MySQL","ORMs (Prisma, Sequelize) map tables to models","Always use parameterised queries ($1, ?) — never string-build SQL","Connection pools reuse connections across requests"],code:`// PostgreSQL with the pg driver (parameterised = injection-safe):
// const { Pool } = require('pg');
// const pool = new Pool({ connectionString: process.env.DATABASE_URL });
// const { rows } = await pool.query(
//   'SELECT id, name FROM students WHERE course = $1', ['MCA']);
// console.log(rows);
console.log('SQL from Node: pool + parameterised queries');`,output:"SQL from Node: pool + parameterised queries (rows printed when a database is connected)",exercise:"Compare one query — 'students in MCA sorted by name' — in raw SQL and in Mongoose syntax.",mistake:"Building SQL with template strings from user input ('... WHERE name = ' + input) — classic SQL injection that can dump the database.",interview:{q:"How do you prevent SQL injection in Node?",a:"Parameterised queries/prepared statements so user input is sent as data, never as SQL code."}},
{title:"Database schemas",definition:"A schema is the contract for your data: field names, types, required rules, defaults, indexes and relationships. Good schemas prevent garbage data at the source and document the domain. For example, a Product schema requiring a non-negative price stops broken catalogue entries before they exist.",points:["Define types, required, default, enum, min/max","Indexes on fields used in queries and sorting","timestamps add createdAt/updatedAt automatically","Schema design follows how data is read"],code:`const mongoose = require('mongoose');
const productSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 120 },
  price: { type: Number, required: true, min: 0 },
  category: { type: String, enum: ['course', 'book', 'tool'], default: 'course' },
  stock: { type: Number, default: 0 }
}, { timestamps: true });
productSchema.index({ category: 1, price: 1 });
console.log('Product schema ready with validation and a compound index');`,output:"Product schema ready with validation and a compound index",exercise:"Design a schema for library books: title, author, ISBN unique, copies available, issued flag.",mistake:"Storing money as floating-point rupees (499.999999) — store integer paise/cents or a decimal type for exact amounts.",interview:{q:"Why add indexes to a schema?",a:"Queries and sorts on indexed fields avoid scanning the whole collection, staying fast as data grows."}},
{title:"Relationships",definition:"Relationships connect documents: a post belongs to an author, an order contains many items. In MongoDB you either embed related data inside the document or reference another document by ObjectId and populate it. Embed data read together and rarely changed; reference data shared or updated independently, like users.",points:["One-to-many: author -> posts (reference author id)","Embedding: comments inside a post document","populate() replaces an ObjectId with the full document","SQL uses foreign keys and JOINs for the same idea"],code:`const mongoose = require('mongoose');
const postSchema = new mongoose.Schema({
  title: String,
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  tags: [String]
});
const Post = mongoose.model('Post', postSchema);
// const posts = await Post.find().populate('author', 'name email');
console.log('Post references its author; populate joins them at query time');`,output:"Post references its author; populate joins them at query time",exercise:"Model orders with a user reference and embedded items array; justify each choice in a comment.",mistake:"Embedding an ever-growing array (all orders inside the user document) until it hits MongoDB's 16 MB document limit.",interview:{q:"Embed or reference in MongoDB?",a:"Embed when data is read together and bounded; reference when shared, large or updated independently."}},
{title:"JWT authentication",definition:"JSON Web Tokens let a server verify identity without storing sessions: on login the server signs a token containing user id and expiry, and the client sends it as Authorization: Bearer <token> on each request. The signature makes tampering detectable. For example, a mobile app stores the token and calls protected APIs statelessly.",points:["Structure: header.payload.signature, base64url encoded","Sign with a strong secret from environment variables","Set short expiry (e.g. 15m-1d) and verify on each request","Payload is readable — never put passwords or secrets inside"],code:`const jwt = require('jsonwebtoken');
const SECRET = process.env.JWT_SECRET || 'dev-secret-change-me';
const token = jwt.sign({ userId: 42, role: 'student' }, SECRET, { expiresIn: '1h' });
console.log('Token:', token.slice(0, 40) + '...');
const decoded = jwt.verify(token, SECRET);
console.log('Verified payload:', decoded.userId, decoded.role);`,output:"Token: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...\nVerified payload: 42 student",exercise:"Create a token expiring in 5 seconds, verify it immediately and again after waiting, and handle the expiry error.",mistake:"Using a weak or hard-coded JWT secret like 'secret123' in code — anyone can forge admin tokens with it.",interview:{q:"Where should a JWT be stored in a web app?",a:"Prefer an httpOnly, Secure, SameSite cookie to reduce XSS theft; localStorage is exposed to any injected script."}},
{title:"Password hashing",definition:"Passwords must never be stored readable: hash them with a slow, salted algorithm like bcrypt or argon2 so a database leak does not reveal them. On login you compare the entered password against the stored hash. For example, bcrypt turns 'mypassword' into a $2b$10$... string that cannot be reversed.",points:["bcrypt.hash(password, 10-12) on registration","bcrypt.compare(input, hash) on login","Salting is automatic — same password, different hashes","Hashing is one-way; encryption is reversible (wrong tool here)"],code:`const bcrypt = require('bcryptjs');
async function demo() {
  const hash = await bcrypt.hash('myStrongPassword', 10);
  console.log('Stored hash:', hash);
  console.log('Correct password:', await bcrypt.compare('myStrongPassword', hash));
  console.log('Wrong password:', await bcrypt.compare('guess123', hash));
}
demo();`,output:"Stored hash: $2a$10$... (different every run)\nCorrect password: true\nWrong password: false",exercise:"Hash the same password twice and confirm the hashes differ yet both verify.",mistake:"Using fast hashes like MD5 or SHA-256 for passwords — attackers can brute-force billions of guesses per second.",interview:{q:"Hashing vs encryption for passwords?",a:"Hashing is one-way and salted/slow by design; encryption is reversible with a key, so a key leak exposes all passwords."}},
{title:"Role-based access control",definition:"Role-based access control (RBAC) grants permissions by role — student, teacher, admin — instead of per-user flags scattered through code. Middleware checks the logged-in user's role before sensitive routes. For example, only admins can delete courses, while students can only view them.",points:["Store role on the user; include it in the JWT or load fresh","authorize('admin') middleware factory pattern","Return 403 when role is insufficient","Least privilege: default to the smallest role"],code:`const express = require('express');
const app = express();
function authorize(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user.role))
      return res.status(403).json({ error: 'Forbidden: insufficient role' });
    next();
  };
}
app.use((req, res, next) => { req.user = { id: 1, role: req.headers['x-role'] || 'student' }; next(); });
app.delete('/courses/:id', authorize('admin'), (req, res) => res.json({ deleted: req.params.id }));
app.listen(3000, () => console.log('RBAC API on :3000'));`,output:"DELETE /courses/5 as student -> 403 Forbidden; with x-role: admin -> {\"deleted\":\"5\"}",exercise:"Add teacher role allowed to create courses, admin allowed everything, student read-only.",mistake:"Checking roles only in the frontend by hiding buttons — the API itself must enforce, or anyone can call it directly.",interview:{q:"Authentication vs authorization?",a:"Authentication proves who you are (login); authorization decides what you may do (roles/permissions)."}},
{title:"Authorization",definition:"Authorization is the broader decision of whether this user may perform this action on this resource — roles are one part, ownership is another. A student may edit their own profile but not someone else's, even with the same role. Checks belong in middleware or service logic on every protected operation.",points:["Check identity first (401), then permission (403)","Ownership checks: resource.ownerId === req.user.id","Deny by default; explicitly allow","Log denied attempts for security review"],code:`const express = require('express');
const app = express();
app.use(express.json());
const notes = [{ id: 1, ownerId: 7, text: 'Private note' }];
app.use((req, res, next) => { req.user = { id: Number(req.headers['x-user-id']) || 0 }; next(); });
app.get('/notes/:id', (req, res) => {
  const note = notes.find(n => n.id === Number(req.params.id));
  if (!note) return res.status(404).json({ error: 'Not found' });
  if (note.ownerId !== req.user.id) return res.status(403).json({ error: 'Not your note' });
  res.json(note);
});
app.listen(3000, () => console.log('Notes API on :3000'));`,output:"GET /notes/1 with x-user-id: 7 -> the note; with x-user-id: 9 -> 403 Not your note",exercise:"Apply the same ownership check to update and delete note routes.",mistake:"IDOR vulnerability: trusting the id in the URL without ownership checks, letting users read each other's data by changing numbers.",interview:{q:"What is IDOR?",a:"Insecure Direct Object Reference — accessing another user's resource by guessing/changing its id because ownership was not checked."}},
{title:"Secure session handling",definition:"Sessions keep login state server-side (or in signed cookies) while the browser holds only a session id cookie. Secure handling means httpOnly cookies, regeneration after login, expiry, and secure flags in production. For example, express-session with a database store survives server restarts and allows instant logout everywhere.",points:["Cookie flags: httpOnly, Secure (HTTPS), SameSite","Regenerate session id after login to stop fixation","Set idle/absolute timeouts; destroy on logout","Store sessions in Redis/DB, not memory, in production"],code:`const express = require('express');
const session = require('express-session');
const app = express();
app.use(session({
  secret: process.env.SESSION_SECRET || 'dev-secret',
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', maxAge: 1000 * 60 * 60 }
}));
app.post('/login', (req, res) => { req.session.userId = 42; res.json({ message: 'Logged in' }); });
app.get('/me', (req, res) => req.session.userId ? res.json({ userId: req.session.userId }) : res.status(401).json({ error: 'Not logged in' }));
app.listen(3000, () => console.log('Session API on :3000'));`,output:"POST /login sets an httpOnly cookie; GET /me with cookie -> {\"userId\":42}, without -> 401",exercise:"Add POST /logout that destroys the session and clears the cookie; verify /me then returns 401.",mistake:"Storing sensitive data in a plain cookie or skipping httpOnly — any XSS bug then steals sessions directly.",interview:{q:"Session cookies vs JWT: one key trade-off?",a:"Sessions can be revoked instantly server-side; JWTs are stateless and scale easily but are hard to revoke before expiry."}}]},
{title:"Module 8: Advanced Backend Engineering",assignment:"Harden an existing API into production shape: reorganise into MVC layers, add a central AppError-based error handler, structured logging, helmet and validation, rate limiting on auth routes, strict CORS for your frontend origin, API tests with supertest, a cached endpoint, and a health check. Document each protection and what attack or failure it prevents.",test:[
{q:"In MVC, the controller's job is to:",options:["Store data","Handle requests and coordinate model/view","Style pages","Compile code"],answer:1},
{q:"Rate limiting mainly protects against:",options:["Slow CSS","Brute-force and abuse flooding","Large images","Typos"],answer:1},
{q:"CORS errors happen because:",options:["The server is off","Browsers block cross-origin reads unless the server allows the origin","JSON is invalid","Ports must match"],answer:1}],
topics:[
{title:"Application architecture",definition:"Application architecture is how you divide a backend into layers with clear responsibilities — routes, controllers, services, repositories/models — so changes stay local and testing is easy. Dependencies point inward: controllers call services, services use models, never the reverse. For example, swapping MongoDB for PostgreSQL should touch only the data layer.",points:["Layered flow: route -> controller -> service -> model","Business logic in services, not in route handlers","Config and secrets centralised, injected via env","Design for change: small modules, clear interfaces"],code:`// Layered example (single file for learning):
const express = require('express');
const app = express();
// service layer: pure business logic, easy to unit test
const courseService = {
  list: () => [{ id: 1, title: 'Node.js' }],
  discount: (price, pct) => Math.round(price * (1 - pct / 100))
};
// controller layer: HTTP in, HTTP out
app.get('/courses', (req, res) => res.json({ data: courseService.list() }));
app.get('/price', (req, res) => res.json({ final: courseService.discount(1000, 20) }));
app.listen(3000, () => console.log('Layered API on :3000'));`,output:"GET /courses -> data list; GET /price -> {\"final\":800}",exercise:"Move discount logic into services/pricing.js and import it in the controller.",mistake:"Fat controllers doing validation, queries, emails and formatting — impossible to reuse or test in isolation.",interview:{q:"Why put business logic in a service layer?",a:"It can be unit-tested and reused by other routes/jobs without HTTP objects getting in the way."}},
{title:"MVC pattern",definition:"MVC splits an app into Model (data and rules), View (what the user sees — JSON in an API), and Controller (handles input and coordinates). In Express APIs the view is the JSON response, often shaped by the controller. For example, a Student model validates data, the controller fetches students, and the response view hides password fields.",points:["Model: schema, queries, data rules","Controller: parse request, call model/service, send response","View: JSON shape returned to the client","Keeps data, logic and presentation from tangling"],code:`// models/student.js  -> mongoose schema + model
// controllers/studentController.js:
const getStudents = async (req, res, next) => {
  try {
    const students = [{ id: 1, name: 'Aarav' }]; // Student.find() in real code
    res.json({ success: true, data: students }); // the JSON view
  } catch (err) { next(err); }
};
// routes/studentRoutes.js: router.get('/', getStudents);
console.log('MVC: model holds data, controller coordinates, view is JSON');`,output:"MVC: model holds data, controller coordinates, view is JSON",exercise:"Split a one-file CRUD API into model, controller and routes files.",mistake:"Calling any folder structure 'MVC' while controllers still contain raw queries and business rules mixed together.",interview:{q:"In a JSON API, what plays the role of the View?",a:"The serialised response shape — which fields are exposed and how they are structured."}},
{title:"Error handling",definition:"Production error handling is centralised: an AppError class carries status codes for expected problems (404, 400), async handlers forward failures with next(err), and one error middleware formats responses and logs unexpected faults. Operational errors get friendly messages; programmer errors get logged loudly and return a generic 500. This deeper design keeps every endpoint's failure behaviour consistent.",points:["class AppError extends Error with statusCode and isOperational","asyncHandler wrapper removes try/catch repetition","Central handler: log stack, respond safely, no leaks in production","Handle unhandledRejection/uncaughtException: log and exit gracefully"],code:`const express = require('express');
const app = express();
class AppError extends Error {
  constructor(message, statusCode) { super(message); this.statusCode = statusCode; this.isOperational = true; }
}
const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
app.get('/users/:id', asyncHandler(async (req, res) => {
  if (req.params.id !== '1') throw new AppError('User not found', 404);
  res.json({ id: 1, name: 'Aarav' });
}));
app.use((err, req, res, next) => {
  const status = err.statusCode || 500;
  if (!err.isOperational) console.error('Unexpected:', err);
  res.status(status).json({ success: false, message: err.isOperational ? err.message : 'Internal server error' });
});
app.listen(3000, () => console.log('AppError API on :3000'));`,output:"GET /users/9 -> 404 {\"success\":false,\"message\":\"User not found\"}; unexpected errors -> generic 500",exercise:"Add AppError usage for validation (400) and forbidden (403) in two routes.",mistake:"Sending err.stack or database messages to clients in production — it leaks internals attackers use to plan exploits.",interview:{q:"Operational vs programmer errors?",a:"Operational errors are expected (bad input, not found) and handled gracefully; programmer errors are bugs — log, alert, and often restart."}},
{title:"Logging",definition:"Logging records what your server did — requests, errors, timings — so production problems can be diagnosed after the fact. Structured JSON logs (winston, pino) with levels (error, warn, info, debug) are searchable in tools like Grafana or CloudWatch. For example, a request id in every log line lets you trace one user's failing checkout across services.",points:["Use a logger (pino/winston), not scattered console.log","Levels: error > warn > info > debug","Log method, path, status, duration, request id","Never log passwords, tokens or full card numbers"],code:`const express = require('express');
const app = express();
function log(level, msg, meta = {}) {
  console.log(JSON.stringify({ time: new Date().toISOString(), level, msg, ...meta }));
}
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => log('info', 'request', { method: req.method, path: req.path, status: res.statusCode, ms: Date.now() - start }));
  next();
});
app.get('/', (req, res) => res.json({ ok: true }));
app.listen(3000, () => log('info', 'server started', { port: 3000 }));`,output:"{\"time\":\"...\",\"level\":\"info\",\"msg\":\"server started\",\"port\":3000} and one JSON line per request",exercise:"Add an error log in the central error handler including the request path and status.",mistake:"Logging request bodies wholesale — passwords and tokens end up in log files that many people can read.",interview:{q:"Why structured JSON logging?",a:"Machines can filter and aggregate fields (status, path, duration) instead of parsing free-text lines."}},
{title:"API Security Basics",definition:"API security means protecting your server and its data from common attacks and misuse. The basics include sending security headers, limiting how many requests one client can make, hiding error details, and never trusting data that arrives from the client. Secrets such as database passwords and token keys belong in environment variables, not in code. Security is not one package you install at the end; it is a set of small habits applied to every route.",points:["Use helmet to set safe HTTP headers with one line of middleware","Hash passwords with bcrypt and never store or return plain passwords","Keep secrets in environment variables and out of Git history","Return generic error messages in production instead of stack traces","Apply rate limiting on login and other sensitive routes"],code:`const express = require('express');
const helmet = require('helmet');
const app = express();
app.use(helmet());              // safe HTTP headers
app.use(express.json({ limit: '10kb' })); // reject huge bodies
app.disable('x-powered-by');    // do not advertise Express
app.get('/health', (req, res) => res.json({ status: 'ok' }));
app.listen(3000, () => console.log('Secure-ish server on 3000'));`,output:"Secure-ish server on 3000; responses now carry headers like X-Content-Type-Options: nosniff",exercise:"Add helmet and a JSON body limit to an existing Express app, then send an oversized JSON body and observe the error response.",mistake:"Installing helmet and believing the API is now secure, while passwords stay unhashed and every route accepts any input without checks.",interview:{q:"What does helmet do in an Express app?",a:"It sets a collection of HTTP response headers that protect against common attacks like clickjacking and MIME sniffing."}},
{title:"Input Validation",definition:"Input validation means checking that data sent by the client has the right shape before your code uses it. You check that required fields exist, that types are correct, and that values stay inside sensible limits, such as a price above zero. Invalid input should receive a clear 400 response explaining which field is wrong. Validating early keeps bad data out of the database and stops many bugs and attacks before they start.",points:["Validate body, query and params on every route that accepts input","Check presence, type, length and allowed values for each field","Use a schema library like zod or joi instead of long manual if-chains","Return 400 with field-wise messages so the client can fix the request","Validation is not sanitisation: also escape output and use parameterised queries"],code:`const express = require('express');
const app = express();
app.use(express.json());
app.post('/courses', (req, res) => {
  const { title, price } = req.body;
  if (!title || typeof title !== 'string' || title.trim().length < 3)
    return res.status(400).json({ error: 'title must be at least 3 characters' });
  if (typeof price !== 'number' || price < 0)
    return res.status(400).json({ error: 'price must be a number >= 0' });
  res.status(201).json({ title: title.trim(), price });
});
app.listen(3000);`,output:"POST /courses {\"title\":\"Node\",\"price\":-5} -> 400 {\"error\":\"price must be a number >= 0\"}",exercise:"Add validation for an email field and an age field between 5 and 100, returning a separate message for each failure.",mistake:"Validating only in the frontend form; anyone can call the API directly with curl and skip the browser checks completely.",interview:{q:"What status code should failed validation return?",a:"400 Bad Request, with a message naming the field and the rule it broke so the client can correct it."}},
{title:"Rate limiting",definition:"Rate limiting caps how many requests a client can make in a time window, blunting brute-force login attacks, scraping and accidental floods. express-rate-limit adds it as middleware, with stricter limits on auth routes. For example, 5 login attempts per 15 minutes per IP makes password guessing impractical.",points:["Global limiter plus stricter auth limiter","Respond 429 Too Many Requests when exceeded","Use Redis store when running multiple servers","Combine with account lockout/captcha for login"],code:`const express = require('express');
const rateLimit = require('express-rate-limit');
const app = express();
app.use(express.json());
const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 5,
  message: { error: 'Too many login attempts, try again later' } });
app.post('/login', loginLimiter, (req, res) => res.status(401).json({ error: 'Invalid credentials' }));
app.listen(3000, () => console.log('Rate-limited API on :3000'));`,output:"First 5 POST /login -> 401; the 6th within 15 minutes -> 429 Too Many Requests",exercise:"Add a general limiter of 100 requests per 15 minutes and a stricter one for password reset.",mistake:"Rate limiting by IP only behind a proxy without trust proxy set — every user shares one bucket and gets blocked together.",interview:{q:"Which routes need the strictest rate limits?",a:"Login, registration, password reset and OTP endpoints — the targets of credential stuffing and spam."}},
{title:"CORS",definition:"Cross-Origin Resource Sharing is the browser rule that a page from one origin (say localhost:5173) may read API responses from another (localhost:3000) only if the server sends permission headers. The cors middleware manages this allowlist. Note CORS is a browser protection, not server security — curl ignores it completely.",points:["Origin = scheme + host + port","cors({ origin: 'https://your-frontend.com' }) allowlist","credentials: true needed for cookies cross-origin","Preflight OPTIONS requests check permissions first"],code:`const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors({
  origin: ['http://localhost:5173', 'https://clickcodecrack.vercel.app'],
  credentials: true
}));
app.get('/api/courses', (req, res) => res.json({ data: [] }));
app.listen(3000, () => console.log('CORS-enabled API on :3000'));`,output:"Browser calls from localhost:5173 succeed; other origins get no CORS header and are blocked by the browser",exercise:"Call the API from a page on another port, observe the CORS error, then fix the allowlist.",mistake:"Using origin: '*' together with credentials — browsers reject it, and wide-open CORS on private APIs invites abuse from any site.",interview:{q:"Does CORS protect your API from attackers?",a:"No. It only controls what browsers let pages read; non-browser clients bypass it, so auth and validation still matter."}},
{title:"Testing APIs",definition:"API tests send real HTTP requests to your app and assert status codes and response bodies, catching regressions before users do. supertest works with Jest without opening a real port, because it drives the Express app directly. For example, a test can prove that creating a student returns 201 and an invalid body returns 400.",points:["Export app separately from server listen for tests","supertest: request(app).get('/courses').expect(200)","Test success, validation and auth-failure paths","Use a test database; clean state between tests"],code:`// app.js exports the express app; tests/courses.test.js:
const request = require('supertest');
const app = require('../src/app');
describe('GET /courses', () => {
  it('returns 200 and a data array', async () => {
    const res = await request(app).get('/courses');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.data)).toBe(true);
  });
  it('rejects invalid course creation', async () => {
    const res = await request(app).post('/courses').send({});
    expect(res.status).toBe(400);
  });
});
console.log('Run with: npm test');`,output:"PASS tests/courses.test.js — 2 tests passed (with the app implemented)",exercise:"Write tests for login success, wrong password (401) and a protected route without token (401).",mistake:"Testing only happy paths — the 400/401/404 behaviours are exactly what clients depend on and break silently.",interview:{q:"Why export app without listen for testing?",a:"supertest can inject requests in-process, so tests are fast and never clash over ports."}},
{title:"Performance optimization",definition:"Performance work starts with measuring: find slow endpoints and queries before optimising anything. Common wins are database indexes, selecting only needed fields, pagination, compression, caching and avoiding N+1 query patterns. For example, adding an index on email can turn a 2-second login lookup into milliseconds.",points:["Measure first: logs, timings, query explain plans","Index fields used in filters and sorts","Avoid N+1: fetch related data in one query/populate","Enable gzip compression; keep payloads small"],code:`const express = require('express');
const compression = require('compression');
const app = express();
app.use(compression());
app.get('/courses', async (req, res) => {
  const start = Date.now();
  const courses = [{ id: 1, title: 'Node.js' }]; // Course.find().select('title price').lean()
  res.json({ data: courses, tookMs: Date.now() - start });
});
app.listen(3000, () => console.log('Fast API on :3000'));`,output:"GET /courses returns data with tookMs, gzip-compressed for browsers that accept it",exercise:"Time an endpoint before and after adding an index on the filtered field; record both numbers.",mistake:"Optimising blindly — rewriting code while the real bottleneck is one unindexed query or a missing pagination limit.",interview:{q:"What is the N+1 query problem?",a:"Fetching a list, then one extra query per item for related data; fix with joins, populate or a single batched query."}},
{title:"Caching",definition:"Caching stores expensive results so repeated requests are served instantly: in-memory for one server, Redis for shared/distributed setups, and HTTP cache headers for browsers and CDNs. The hard part is invalidation — knowing when cached data is stale. For example, a course catalogue that changes hourly can be cached for five minutes, cutting database load drastically.",points:["Cache-aside: check cache, else query DB and store","Set TTLs; invalidate on writes","Redis for multi-server; simple Map for single instance","ETag/Cache-Control headers for HTTP caching"],code:`const express = require('express');
const app = express();
const cache = new Map();
app.get('/stats', async (req, res) => {
  const hit = cache.get('stats');
  if (hit && Date.now() - hit.at < 60000) return res.json({ ...hit.data, cached: true });
  const data = { students: 1250, courses: 18 }; // expensive DB aggregation in real code
  cache.set('stats', { data, at: Date.now() });
  res.json({ ...data, cached: false });
});
app.listen(3000, () => console.log('Cached API on :3000'));`,output:"First GET /stats -> cached:false; repeats within 60s -> cached:true with instant response",exercise:"Cache a course list and clear the cache whenever a course is created or updated.",mistake:"Caching private per-user data in a shared cache key — one user can be served another user's profile.",interview:{q:"What is cache invalidation and why is it hard?",a:"Deciding when stored data is stale; too long shows wrong data, too short loses the benefit — TTLs plus write-invalidation balance it."}},
{title:"WebSockets",definition:"WebSockets keep a persistent two-way connection so the server can push data instantly — chat messages, live scores, notifications — instead of the client polling. Socket.io adds rooms, reconnection and fallbacks on top. For example, when one student sends a chat message, the server broadcasts it to everyone in the room immediately.",points:["HTTP request upgrades to a WebSocket connection","socket.emit sends; socket.on receives events","Rooms target groups: io.to('room1').emit(...)","Authenticate the socket handshake like any request"],code:`const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);
  socket.on('chatMessage', (msg) => io.emit('chatMessage', msg));
  socket.on('disconnect', () => console.log('User left:', socket.id));
});
server.listen(3000, () => console.log('Chat server on :3000'));`,output:"Chat server on :3000 — a chatMessage from any client is broadcast to all connected clients",exercise:"Add rooms per course so messages only reach students in the same course room.",mistake:"Trusting socket payloads without validation/auth — anyone can emit fake events, including impersonating other users.",interview:{q:"WebSockets vs polling?",a:"Polling repeatedly asks 'anything new?' wasting requests; WebSockets push instantly over one persistent connection."}},
{title:"Background jobs",definition:"Background jobs move slow or scheduled work out of the request cycle: sending emails, generating reports, resizing images, nightly cleanups. A queue (BullMQ with Redis) stores jobs, workers process them with retries. For example, registration responds instantly while a worker sends the welcome email seconds later.",points:["Queue + worker pattern; respond fast, work later","Retries with backoff for transient failures","Scheduled jobs: cron expressions for recurring tasks","Make jobs idempotent — retries must not double-send/charge"],code:`// Producer (in your API) + worker, using BullMQ + Redis:
// const { Queue, Worker } = require('bullmq');
// const emailQueue = new Queue('emails', { connection: { host: '127.0.0.1', port: 6379 } });
// await emailQueue.add('welcome', { to: 'aarav@mail.com' }, { attempts: 3, backoff: { type: 'exponential', delay: 1000 } });
// new Worker('emails', async (job) => { console.log('Sending welcome email to', job.data.to); },
//   { connection: { host: '127.0.0.1', port: 6379 } });
console.log('Jobs queued fast, processed by workers with retries');`,output:"Jobs queued fast, processed by workers with retries (worker logs each email sent)",exercise:"Design a job that generates a monthly marks PDF; list its payload, retries and failure handling.",mistake:"Sending email or generating PDFs inside the request handler — users wait, timeouts multiply, and failures lose the work.",interview:{q:"Why make background jobs idempotent?",a:"Queues retry on failure; idempotent jobs can run twice without duplicate emails, charges or records."}}]},
{title:"Module 9: Professional Projects and Deployment",assignment:"Choose one project from this module and ship it end to end: plan the schema and routes, build with validation/auth/error handling, write API tests for the main flows, document endpoints in a README, deploy it publicly with environment variables, and verify the live URL behaves exactly like local.",test:[
{q:"Before deploying, secrets should live in:",options:["Source code","Environment variables on the host","The README","A public gist"],answer:1},
{q:"A production Node process is commonly kept alive by:",options:["nodemon","PM2 or the platform's process manager","The browser","npm init"],answer:1},
{q:"Which endpoint is standard for deployment health checks?",options:["/admin","/health","/login","/secret"],answer:1}],
topics:[
{title:"Authentication API",definition:"Build a complete authentication API: registration with hashed passwords, login issuing JWTs, protected profile route, role checks and password-change flow. Features include validation, duplicate-email handling, rate-limited login and consistent error responses. This project is the foundation almost every other backend reuses.",points:["Routes: POST /auth/register, POST /auth/login, GET /auth/me","bcrypt hashing, JWT with expiry, auth middleware","Rate limit login; never return password hashes","Validate email/password strength on the server"],code:`// Starter structure:
// src/routes/authRoutes.js
const express = require('express');
const router = express.Router();
// router.post('/register', register);   // validate -> hash -> save -> 201
// router.post('/login', loginLimiter, login); // compare -> sign JWT
// router.get('/me', protect, getMe);    // verify JWT -> return user
router.get('/ping', (req, res) => res.json({ auth: 'ready' }));
module.exports = router;
// app.js: app.use('/api/auth', require('./routes/authRoutes'));`,output:"GET /api/auth/ping -> {\"auth\":\"ready\"}; register/login/me respond as designed once controllers are added",exercise:"Steps: 1) User schema with unique email. 2) Register with bcrypt. 3) Login returning JWT. 4) protect middleware. 5) /me route. 6) Test wrong-password and expired-token cases.",mistake:"Returning the full user document including the password hash in register/login responses.",interview:{q:"How do you invalidate JWTs on logout?",a:"Short expiry plus refresh-token rotation, or a server-side denylist/version field checked during verification."}},
{title:"Student management backend",definition:"Build a student management backend for a college: CRUD for students, course enrolment, marks recording and search with pagination. Features include admin-only writes, student read access, filtering by course/semester and a stats endpoint. It mirrors real institute software and exercises relationships and reporting queries.",points:["Models: Student, Course, Enrollment/Marks","CRUD + search, filter, sort, pagination","Role rules: admin writes, students read own data","Stats: average marks, top students per course"],code:`// Starter routes (src/routes/studentRoutes.js):
const express = require('express');
const router = express.Router();
// GET    /students?course=MCA&semester=1&page=1
// POST   /students            (admin)
// GET    /students/:id
// PATCH  /students/:id        (admin)
// DELETE /students/:id        (admin)
// POST   /students/:id/marks  (teacher/admin)
// GET    /students/stats/top?course=MCA
router.get('/', (req, res) => res.json({ success: true, data: [], meta: { total: 0 } }));
module.exports = router;`,output:"GET /students -> {\"success\":true,\"data\":[],\"meta\":{\"total\":0}} until records are created",exercise:"Steps: 1) Schemas and indexes. 2) CRUD with validation. 3) Search/filter/pagination. 4) Marks sub-resource. 5) Stats endpoint. 6) Seed 20 sample students and test.",mistake:"Letting any logged-in student update or delete other students because role checks were added only to some routes.",interview:{q:"How would you compute top 5 students per course efficiently?",a:"An aggregation pipeline grouping by course with sorting/limit, backed by indexes on course and marks."}},
{title:"Blog REST API",definition:"Build a blog REST API where authors publish posts, readers comment, and tags organise content. Features include slug-based URLs, draft/published status, ownership rules for editing, comment moderation and full-text-ish search. It is a classic portfolio project that shows off relationships and authorization.",points:["Models: User, Post (slug, status, tags), Comment","Public reads; author-only create/edit/delete own posts","Pagination, tag filter, search by title","Drafts visible only to their author"],code:`// Starter routes (src/routes/postRoutes.js):
const express = require('express');
const router = express.Router();
// GET    /posts?tag=node&page=1        published only
// GET    /posts/:slug
// POST   /posts                        (auth)
// PATCH  /posts/:id                    (auth + owner)
// DELETE /posts/:id                    (auth + owner)
// POST   /posts/:id/comments           (auth)
// GET    /posts/:id/comments
router.get('/', (req, res) => res.json({ success: true, data: [] }));
module.exports = router;`,output:"GET /posts -> {\"success\":true,\"data\":[]} ready for published posts",exercise:"Steps: 1) Schemas with slug generation. 2) Public list/detail. 3) Auth + ownership on writes. 4) Comments. 5) Tag/search/pagination. 6) Tests for draft visibility.",mistake:"Exposing draft posts in the public list because the status filter was forgotten on one query path.",interview:{q:"Why use slugs instead of ids in blog URLs?",a:"Readable, SEO-friendly URLs; keep the id internal and enforce slug uniqueness."}},
{title:"E-commerce backend",definition:"Build an e-commerce backend: product catalogue, cart, checkout creating orders, stock management and admin product controls. Features include price snapshots on order items, order status flow, and protecting stock from overselling. Payments can start as a mock gateway before integrating Razorpay/Stripe.",points:["Models: Product, Cart, Order (items with price snapshot)","Checkout validates stock, then decrements atomically","Order statuses: placed, paid, shipped, delivered, cancelled","Admin-only product management; users see own orders"],code:`// Starter routes:
// GET    /products?category=&sort=price&page=1
// POST   /products                 (admin)
// POST   /cart/items               (auth) { productId, qty }
// GET    /cart                     (auth)
// POST   /orders                   (auth) checkout from cart
// GET    /orders/my                (auth)
// PATCH  /orders/:id/status        (admin)
const express = require('express');
const app = express();
app.use(express.json());
app.get('/products', (req, res) => res.json({ success: true, data: [] }));
app.listen(3000, () => console.log('E-commerce API on :3000'));`,output:"E-commerce API on :3000 — catalogue, cart and order routes build out from this starter",exercise:"Steps: 1) Product CRUD + catalogue queries. 2) Cart logic with totals. 3) Checkout with stock checks. 4) Order history + admin status updates. 5) Mock payment success/failure.",mistake:"Trusting prices sent from the frontend at checkout — always recompute totals from database prices on the server.",interview:{q:"Why snapshot price inside order items?",a:"Product prices change later; the order must preserve what the customer actually paid."}},
{title:"Admin dashboard API",definition:"Build the API behind an admin dashboard: summary statistics, user management, recent activity and charts data, all restricted to admins. Features include aggregated counts, time-series for graphs, search/pagination for tables and audit logging of admin actions. It teaches aggregation queries and strict authorization.",points:["GET /admin/stats: totals, revenue, new users today","GET /admin/users with search, role filter, pagination","Chart data: signups per day for last 30 days","Every route behind protect + authorize('admin')"],code:`const express = require('express');
const app = express();
// protect + authorize('admin') applied to the whole router in real code
app.get('/admin/stats', async (req, res) => {
  // const [users, orders, revenue] = await Promise.all([...aggregations]);
  res.json({ success: true, data: { users: 1250, orders: 342, revenue: 158400, newUsersToday: 17 } });
});
app.get('/admin/signups', (req, res) =>
  res.json({ success: true, data: [{ date: '2026-12-17', count: 21 }, { date: '2026-12-18', count: 17 }] }));
app.listen(3000, () => console.log('Admin API on :3000'));`,output:"GET /admin/stats -> totals JSON; GET /admin/signups -> daily counts for charts",exercise:"Steps: 1) Admin guard middleware. 2) Stats aggregations. 3) Users table API. 4) Chart series endpoint. 5) Audit log on role changes/deletes.",mistake:"Running heavy aggregations on every dashboard load without indexes or caching — the admin page becomes the slowest in the app.",interview:{q:"How do you speed up dashboard statistics?",a:"Indexes, pre-aggregated counters updated on writes, and short-TTL caching of stats responses."}},
{title:"File upload system",definition:"Build a file upload system with multer: profile photos and documents stored safely with size/type limits, unique names, and download/delete endpoints. Features include image-only validation, ownership checks and optionally cloud storage (Cloudinary/S3) instead of local disk. Uploads are a top security-sensitive area, so validation is the core lesson.",points:["multer with diskStorage or memory + cloud upload","Limit size (e.g. 2 MB) and whitelist MIME types","Random unique filenames; never trust original names","Serve via static route or signed URLs; check ownership"],code:`const express = require('express');
const multer = require('multer');
const path = require('path');
const app = express();
const upload = multer({
  dest: 'uploads/',
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const ok = ['image/png', 'image/jpeg'].includes(file.mimetype);
    cb(ok ? null : new Error('Only PNG/JPEG allowed'), ok);
  }
});
app.post('/upload/avatar', upload.single('avatar'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  res.status(201).json({ file: req.file.filename, size: req.file.size });
});
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.listen(3000, () => console.log('Upload API on :3000'));`,output:"POST /upload/avatar with a PNG -> 201 {file:'<random-name>',size:...}; a 5 MB or .exe file is rejected",exercise:"Steps: 1) Multer setup with limits/filter. 2) Upload route. 3) Save file metadata in DB with owner. 4) List/delete own files. 5) Test oversized and wrong-type files.",mistake:"Accepting any file type and serving it from your domain — uploaded HTML/JS becomes stored XSS, and executables are worse.",interview:{q:"Why validate file type by content, not just extension?",a:"Extensions and MIME headers can be spoofed; checking magic bytes confirms the real format."}},
{title:"Real-time chat backend",definition:"Build a real-time chat backend with Socket.io: authenticated connections, rooms for group chats, message persistence in MongoDB and typing/online indicators. Features include message history via REST, unread counts and reconnection handling. It combines everything: auth, database, events and scaling awareness.",points:["Socket auth via JWT in handshake","Rooms per conversation; persist every message","REST for history, sockets for live delivery","Presence: online users set, typing events"],code:`const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });
io.on('connection', (socket) => {
  socket.on('joinRoom', (roomId) => socket.join(roomId));
  socket.on('sendMessage', async ({ roomId, text }) => {
    const message = { roomId, text, at: new Date().toISOString() };
    // await Message.create(message); // persist first
    io.to(roomId).emit('newMessage', message);
  });
  socket.on('typing', (roomId) => socket.to(roomId).emit('typing', socket.id));
});
server.listen(3000, () => console.log('Chat backend on :3000'));`,output:"Chat backend on :3000 — clients joining a room receive newMessage events instantly",exercise:"Steps: 1) JWT socket auth. 2) Room join/leave. 3) Persist + broadcast messages. 4) History endpoint with pagination. 5) Typing and online indicators.",mistake:"Broadcasting messages before saving them — a crash loses messages users already saw, and history disagrees with the live chat.",interview:{q:"How do chat servers scale beyond one instance?",a:"A Redis adapter/pub-sub shares events across instances so rooms work regardless of which server a user connected to."}},
{title:"Deploying a Node.js App",definition:"Deployment means moving your app from your own computer to a public server where anyone can reach it. Hosts such as Render, Railway or a VPS run your start command, give the app a public URL and restart it when it crashes. Before deploying, the code goes to GitHub without node_modules or secret files, and the host installs dependencies itself. After deployment you test the live URL, because working on localhost does not prove the public app works.",points:["Push code to GitHub; keep node_modules and .env out with .gitignore","The host runs npm install and then your start script, such as node server.js","Listen on process.env.PORT because the host chooses the port for you","Add a /health route so you and the host can check the app is alive","Test login, CORS and database calls on the live URL, not only locally"],code:`// server.js - ready for a host like Render or Railway
const express = require('express');
const app = express();
app.get('/health', (req, res) => res.json({ status: 'ok' }));
app.get('/', (req, res) => res.json({ message: 'Live API' }));
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Listening on port ' + PORT));`,output:"Locally: Listening on port 3000. On the host: Listening on port <host port>, and GET /health returns {\"status\":\"ok\"}",exercise:"Deploy a small Express API to a free host, set its start command, and open the /health URL from your phone.",mistake:"Hard-coding port 3000 and localhost database URLs, so the app crashes or cannot connect once it runs on the host.",interview:{q:"Why must a deployed app read its port from process.env.PORT?",a:"Hosting platforms assign the port dynamically and route traffic to it; a hard-coded port may never receive requests."}},
{title:"Production Configuration",definition:"Production configuration means the settings your app uses when real users depend on it, kept separate from development settings. Values such as the database URL, secret keys and the environment name come from environment variables set on the host. In production the app should hide detailed errors, use HTTPS, log useful information and shut down gracefully when the host stops it. The same code should run everywhere, with only configuration changing between your laptop and the server.",points:["Set NODE_ENV=production so libraries enable their production behaviour","Store secrets in host environment variables, never in committed code","Show generic errors to users and keep stack traces only in server logs","Handle SIGTERM: stop new requests, finish current ones, then exit","Use a process manager like PM2 or the platform restart policy for crashes"],code:`const express = require('express');
const app = express();
const isProd = process.env.NODE_ENV === 'production';
app.get('/', (req, res) =>
  res.json({ message: 'API', env: isProd ? 'production' : 'development' }));
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: isProd ? 'Something went wrong' : err.message });
});
const server = app.listen(process.env.PORT || 3000);
process.on('SIGTERM', () => server.close(() => process.exit(0)));`,output:"With NODE_ENV=production, GET / returns {\"message\":\"API\",\"env\":\"production\"} and errors stay generic",exercise:"List every environment variable your app needs, set them on the host, and confirm the app refuses to start with a clear message when one is missing.",mistake:"Committing a .env file with real secrets to GitHub, where anyone can read the database password and token keys.",interview:{q:"What is graceful shutdown?",a:"On SIGTERM the server stops accepting new requests but finishes the ones in progress, so deploys do not drop user requests."}}]}
];
