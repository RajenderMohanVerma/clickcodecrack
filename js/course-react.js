window.CCC_COURSE_REACT=[
{title:"Module 1: React Fundamentals",
assignment:"Create a Vite React app named my-first-react. Build a profile card component showing your name, course and one skill, render it from App, and run the dev server to verify it in the browser.",
test:[
{q:"React is mainly used to build what?",options:["Databases","User interfaces","Operating systems","Compilers"],answer:1},
{q:"JSX lets you write what inside JavaScript?",options:["SQL queries","HTML-like markup","CSS files only","Server routes"],answer:1},
{q:"Which tool is commonly used to create a modern React project quickly?",options:["Vite","Photoshop","MySQL","Apache"],answer:0}],
topics:[
{title:"Introduction to React",
definition:"React is a JavaScript library, created by Meta, for building user interfaces out of small reusable pieces called components. Each component describes what should appear on screen for a given set of data, and React updates the screen when that data changes. You write the interface declaratively: you say what the UI should look like, and React works out how to change the page.",
points:["React builds interfaces from components","Data flows into components and UI comes out","When data changes, React re-renders the affected parts","React works in the browser and can also render on a server"],
code:`function Welcome() {
  return (
    <section>
      <h1>Welcome to React</h1>
      <p>Components make interfaces reusable.</p>
    </section>
  );
}

export default function App() {
  return <Welcome />;
}`,
output:"A heading 'Welcome to React' with a paragraph below it.",
exercise:"Create a component named AboutMe that shows your name and one line about your goal, then render it inside App.",
mistake:"Calling React a full framework or a programming language. React is a library focused on the view layer, so routing and data fetching come from other tools.",
interview:{q:"What is React?",a:"React is a JavaScript library for building component-based user interfaces where the UI is a function of state and props."}},

{title:"Why React is used",
definition:"React is used because large interfaces become hard to manage when every change means manually finding and editing DOM elements. With components, state and one-way data flow, a big page is split into small predictable units that can be reused and tested separately. A large ecosystem, strong job demand and tools like React Native add to its popularity.",
points:["Reusable components reduce repeated code","State-driven rendering removes manual DOM updates","One-way data flow makes bugs easier to trace","Huge ecosystem of libraries and community support"],
code:`import { useState } from "react";

function LikeButton() {
  const [likes, setLikes] = useState(0);
  return (
    <button onClick={() => setLikes(likes + 1)}>
      Likes: {likes}
    </button>
  );
}

export default function App() {
  return (
    <div>
      <LikeButton />
      <LikeButton />
    </div>
  );
}`,
output:"Two independent Like buttons, each counting its own clicks.",
exercise:"Reuse one Counter component three times on a page and confirm each counter keeps its own value.",
mistake:"Reaching for React for a single static page with no interaction, where plain HTML would be simpler and faster to ship.",
interview:{q:"Why do teams choose React?",a:"Because components, declarative rendering and one-way data flow keep large, changing interfaces maintainable and reusable."}},

{title:"React vs JavaScript",
definition:"JavaScript is the programming language, while React is a library written in JavaScript that adds a component model on top of it. In plain JavaScript you usually update the DOM step by step yourself; in React you describe the final UI for each state and React performs the DOM updates. Everything you know about variables, functions, arrays and objects still applies inside React.",
points:["JavaScript is the language; React is a library","Vanilla JS updates the DOM imperatively, step by step","React renders declaratively from state and props","Strong JavaScript basics make React much easier"],
code:`import { useState } from "react";

// Plain JS would need document.querySelector and textContent updates.
// React only changes state; the UI follows automatically.
export default function App() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Add</button>
    </div>
  );
}`,
output:"Clicking Add increases the displayed count without any manual DOM code.",
exercise:"Write a small page in plain JavaScript that updates a counter, then rebuild it in React and compare the code.",
mistake:"Trying to use document.getElementById and innerHTML inside React components, which fights React instead of letting state drive the UI.",
interview:{q:"How is React different from plain JavaScript DOM code?",a:"Plain JavaScript imperatively manipulates DOM nodes, while React declaratively renders UI from state and updates the DOM for you."}},

{title:"Single Page Application (SPA)",
definition:"A Single Page Application loads one HTML page once, and then updates only the parts of the screen that change instead of reloading the whole page. Navigation feels fast and app-like because the browser does not fetch a fresh page for every click. React Router changes the URL and swaps components on the client side to imitate separate pages. Data is usually fetched from APIs as JSON and rendered by JavaScript in the browser.",
points:["One HTML page loads first; views update without reload","Navigation is handled in the browser by a router","Data comes from APIs as JSON","Feels fast, like a mobile app","First load can be heavier; SEO needs extra care"],
code:`import { useState } from "react";

function Home() {
  return <h2>Home Page</h2>;
}

function About() {
  return <h2>About Page</h2>;
}

export default function App() {
  const [page, setPage] = useState("home");

  return (
    <div>
      <nav>
        <button onClick={() => setPage("home")}>Home</button>
        <button onClick={() => setPage("about")}>About</button>
      </nav>
      {page === "home" ? <Home /> : <About />}
      <p>Notice: the page never reloads.</p>
    </div>
  );
}`,
output:"Clicking Home or About swaps the heading instantly with no browser page reload.",
exercise:"Build a small SPA with three views (Home, Courses, Contact) switched by state, without using anchor page reloads.",
mistake:"Using plain <a href> links that reload the full page, which destroys SPA state. Use router Link components instead.",
interview:{q:"What makes an app a Single Page Application?",a:"Only one HTML page is loaded from the server; JavaScript updates the view and URL on the client without full page reloads."}},

{title:"Component-Based Architecture",
definition:"Component-based architecture means building the interface from small, independent and reusable pieces called components. Each component manages its own markup and logic, and components are composed together like building blocks to form full pages. Data flows down through props, while events flow up through callback functions. This structure makes large applications easier to understand, test, reuse and maintain as a team.",
points:["UI is split into small reusable components","Components compose together to build pages","Props pass data down from parent to child","Callbacks pass events up from child to parent","Each component can be tested and reused separately"],
code:`function Header({ title }) {
  return <header><h1>{title}</h1></header>;
}

function CourseCard({ name, lessons }) {
  return (
    <article>
      <h3>{name}</h3>
      <p>{lessons} lessons</p>
    </article>
  );
}

export default function App() {
  return (
    <div>
      <Header title="ClickCodeCrack Courses" />
      <CourseCard name="React" lessons={80} />
      <CourseCard name="Java" lessons={85} />
      <CourseCard name="Python" lessons={82} />
    </div>
  );
}`,
output:"A header followed by three course cards, all rendered by reusing the same CourseCard component.",
exercise:"Break a profile page into Avatar, Bio and Stats components and compose them inside App.",
mistake:"Putting the entire page in one giant component, which becomes hard to reuse, test and debug.",
interview:{q:"Why is component-based architecture useful?",a:"Small reusable components with clear props make the UI easier to build, test, maintain and scale across a team."}},

{title:"Setting up React with Vite",
definition:"Vite is a modern build tool that creates a React project with a fast development server and instant hot module replacement, so edits appear in the browser almost immediately. You scaffold the project from the terminal, install dependencies, and start the dev server. Vite also bundles the final production build when you are ready to deploy.",
points:["Run npm create vite@latest and choose the React template","Run npm install to download dependencies","Run npm run dev to start the local server","Run npm run build for the production bundle"],
code:`// Terminal commands:
// npm create vite@latest my-app -- --template react
// cd my-app
// npm install
// npm run dev

export default function App() {
  return <h1>My Vite React app is running</h1>;
}`,
output:"The terminal shows a local URL such as http://localhost:5173 and the browser shows the heading.",
exercise:"Create a Vite React project, start the dev server, change the heading text and watch it update without refreshing.",
mistake:"Editing files but forgetting to run npm install first, then wondering why the dev server fails with missing package errors.",
interview:{q:"Why is Vite preferred over older setups?",a:"Vite starts instantly using native ES modules and provides very fast hot updates during development."}},

{title:"Project structure",
definition:"A Vite React project keeps source code in the src folder, static files that need no processing in public, and configuration files in the project root. The main entry file mounts the App component into the root div of the index page. As the app grows, components, pages, hooks and assets usually get their own folders inside src.",
points:["index.html contains the root div React mounts into","src/main.jsx is the JavaScript entry point","src/App.jsx holds the top-level component","public holds static files served as they are"],
code:`// Project layout:
// my-app/
//   index.html
//   package.json
//   public/
//   src/
//     main.jsx
//     App.jsx
//     components/
//     pages/

export default function App() {
  return <p>App.jsx is where my interface starts.</p>;
}`,
output:"The paragraph renders because main.jsx renders App into the root div.",
exercise:"Inside src, create components and pages folders, move one component into components, and fix its import path.",
mistake:"Putting component files in the public folder. Files in public are copied as-is and are not processed or bundled.",
interview:{q:"What does main.jsx do?",a:"It imports React, finds the root DOM element, and renders the App component into it."}},

{title:"JSX",
definition:"JSX is a syntax extension that lets you write HTML-like markup inside JavaScript, and the build tool converts it into regular JavaScript function calls. Curly braces embed JavaScript expressions, attributes use camelCase names like className and onClick, and every component must return a single root element or a fragment. JSX is not HTML, so tags must always be closed, including img and input.",
points:["Curly braces {} insert JavaScript expressions","Use className instead of class, htmlFor instead of for","Return one root element or a fragment <>...</>","Self-close empty tags like <img /> and <br />"],
code:`export default function App() {
  const name = "Asha";
  const marks = 92;
  return (
    <>
      <h1 className="title">Hello, {name}</h1>
      <p>Your score is {marks} out of 100.</p>
      <p>{marks >= 40 ? "Result: Pass" : "Result: Fail"}</p>
    </>
  );
}`,
output:"A greeting for Asha, her score, and 'Result: Pass'.",
exercise:"Show a product name, price and a discounted price calculated inside JSX curly braces.",
mistake:"Writing class instead of className or leaving tags unclosed, which causes compile errors in JSX.",
interview:{q:"What is JSX?",a:"JSX is a syntax extension for JavaScript that describes UI markup and compiles down to React element creation calls."}},

{title:"Rendering elements",
definition:"Rendering means turning components and elements into actual DOM nodes on the page. ReactDOM creates a root from the root div in index.html and renders your App component into it. After that, React re-renders components whenever their state or props change, producing a new description of the UI each time.",
points:["createRoot connects React to a DOM element","root.render displays the App component","Re-rendering happens when state or props change","Rendering describes UI; it does not directly edit the DOM"],
code:`// main.jsx
import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// App.jsx
export default function App() {
  return <h1>Rendered by React</h1>;
}`,
output:"The heading appears inside the root div of index.html.",
exercise:"Change the root element id in index.html and main.jsx together and confirm the app still renders.",
mistake:"Calling root.render again and again to update the screen instead of changing state inside components.",
interview:{q:"What triggers a re-render in React?",a:"A change in a component's state or in the props it receives from its parent."}},

{title:"Virtual DOM",
definition:"The Virtual DOM is a lightweight JavaScript representation of the real DOM tree kept in memory by React. When state or props change, React builds a new Virtual DOM tree describing how the UI should look now. Working with this plain JavaScript tree is much faster than touching the real DOM, which is slow because the browser recalculates layout and painting. React then compares the new tree with the previous one to find the smallest set of real changes needed.",
points:["A lightweight in-memory copy of the UI structure","Created again on every render from state and props","Plain JavaScript objects, so very fast to build","Avoids slow direct manipulation of the real DOM","Compared with the previous tree to find changes"],
code:`import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  // Every render, React builds a Virtual DOM tree like:
  // div -> h1 ("Count: 0"), button ("Increase")
  // Only the changed text node is updated in the real DOM.
  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
}`,
output:"Each click updates only the number text in the real DOM; the rest of the page is untouched.",
exercise:"Add a second counter and observe in React DevTools that only the changed component re-renders.",
mistake:"Directly editing the real DOM with document.querySelector inside React, which fights with the Virtual DOM and causes bugs.",
interview:{q:"What is the Virtual DOM?",a:"A lightweight JavaScript representation of the UI that React compares between renders to compute minimal real DOM updates."}},

{title:"Reconciliation",
definition:"Reconciliation is the process where React compares the new Virtual DOM tree with the previous one and decides what to change in the real DOM. If an element keeps the same type, React updates only its changed props and reuses the existing DOM node. If the type changes, React removes the old subtree and builds a fresh one. Keys help React match list items correctly across renders, so state stays attached to the right item.",
points:["Diffing compares new and old Virtual DOM trees","Same element type: update props, reuse DOM node","Different type: destroy old subtree, create new one","Keys identify list items across renders","Only the minimum changes reach the real DOM"],
code:`import { useState } from "react";

export default function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Asha" },
    { id: 2, name: "Rohan" },
    { id: 3, name: "Meera" },
  ]);

  function removeFirst() {
    setStudents(students.slice(1));
  }

  return (
    <div>
      <ul>
        {students.map((s) => (
          <li key={s.id}>{s.name}</li>
        ))}
      </ul>
      <button onClick={removeFirst}>Remove first</button>
    </div>
  );
}`,
output:"Removing the first student deletes only that list item; keys let React match the remaining items correctly.",
exercise:"Create a todo list with stable id keys, delete items from the middle and verify the remaining items keep their state.",
mistake:"Using the array index as key in a list that can be reordered or filtered, which attaches state to the wrong item.",
interview:{q:"Why are keys important in reconciliation?",a:"Keys give list items a stable identity so React can match old and new items correctly and preserve their state and DOM nodes."}}
]},
{title:"Module 2: Components and Props",
assignment:"Build a student directory page: a reusable StudentCard component receiving name, course and marks as props, rendered from a list of at least five students with a pass or fail badge shown conditionally.",
test:[
{q:"Props are used to do what?",options:["Style the page","Pass data into a component","Connect to a database","Create routes"],answer:1},
{q:"Why does React need keys in a list?",options:["For CSS styling","To identify items between renders","To sort the list","To encrypt data"],answer:1},
{q:"A functional component must return what?",options:["A string only","JSX or null","A database record","Nothing"],answer:1}],
topics:[
{title:"Functional components",
definition:"A functional component is a JavaScript function whose name starts with a capital letter and which returns JSX describing part of the interface. Modern React uses functional components with Hooks for state and side effects instead of the older class components. Keeping each component focused on one job makes the code easier to read and reuse.",
points:["Component names start with a capital letter","The function returns JSX or null","Hooks provide state and effects","One component should do one clear job"],
code:`function Greeting() {
  const hour = new Date().getHours();
  const message = hour < 12 ? "Good morning" : "Good day";
  return <h2>{message}, learner!</h2>;
}

export default function App() {
  return (
    <div>
      <Greeting />
      <p>Functional components are just functions.</p>
    </div>
  );
}`,
output:"A time-based greeting followed by the paragraph.",
exercise:"Write a Footer component showing the current year using new Date().getFullYear().",
mistake:"Naming a component with a lowercase letter, which makes React treat it as a plain HTML tag.",
interview:{q:"What is a functional component?",a:"It is a JavaScript function that accepts props and returns JSX describing the UI."}},

{title:"Component composition",
definition:"Composition means building complex interfaces by combining smaller components, like blocks, instead of extending classes. A parent component renders child components and can pass other elements as children, so layout components like Card or Modal can wrap any content. This keeps each piece independent and reusable in different screens.",
points:["Build big UIs by nesting small components","The children prop wraps passed content","Layout components stay content-independent","Prefer composition over deep prop drilling"],
code:`function Card({ title, children }) {
  return (
    <section style={{ border: "1px solid #ccc", padding: 12 }}>
      <h3>{title}</h3>
      {children}
    </section>
  );
}

export default function App() {
  return (
    <Card title="Course Info">
      <p>React basics, 9 modules.</p>
      <button>Start</button>
    </Card>
  );
}`,
output:"A bordered card titled 'Course Info' containing text and a button.",
exercise:"Create a Modal component that renders a heading and whatever children are passed into it.",
mistake:"Hard-coding content inside a layout component so it cannot be reused with different content.",
interview:{q:"What is the children prop?",a:"It contains the elements placed between a component's opening and closing tags, enabling composition."}},

{title:"Props",
definition:"Props, short for properties, are the inputs a parent passes to a child component, similar to arguments passed to a function. Props are read-only inside the child: a component must never modify its own props. When the parent passes new prop values, the child re-renders with the updated data.",
points:["Props pass data from parent to child","Props are read-only in the child","Props can be strings, numbers, objects or functions","New props cause the child to re-render"],
code:`function Student({ name, course, marks }) {
  return (
    <p>{name} studies {course} and scored {marks}.</p>
  );
}

export default function App() {
  return (
    <div>
      <Student name="Ravi" course="MCA" marks={88} />
      <Student name="Meena" course="BCA" marks={95} />
    </div>
  );
}`,
output:"Two lines describing Ravi and Meena with their courses and marks.",
exercise:"Pass a price and discount to a PriceTag component and display the final price.",
mistake:"Trying to change a prop inside the child, such as props.marks = 100, instead of asking the parent to update state.",
interview:{q:"Are props mutable?",a:"No. Props are read-only; the parent owns the data and passes new values when it changes."}},

{title:"Passing data between components",
definition:"Data moves down from parent to child through props, and a child communicates back up by calling a callback function the parent passed as a prop. Sibling components share data by lifting it into their nearest common parent. This one-way flow keeps it clear where every piece of data lives and who can change it.",
points:["Parent to child: props","Child to parent: callback props","Siblings share through a common parent","One-way flow keeps data ownership clear"],
code:`import { useState } from "react";

function SearchBox({ onSearch }) {
  return (
    <input
      placeholder="Type a course"
      onChange={(e) => onSearch(e.target.value)}
    />
  );
}

export default function App() {
  const [query, setQuery] = useState("");
  return (
    <div>
      <SearchBox onSearch={setQuery} />
      <p>You searched: {query}</p>
    </div>
  );
}`,
output:"Typing in the input updates the 'You searched' text instantly.",
exercise:"Pass a callback to a child button so clicking it adds a point to a score shown in the parent.",
mistake:"Trying to pass data directly between siblings without a common parent holding the state.",
interview:{q:"How does a child send data to its parent?",a:"The parent passes a callback function as a prop and the child calls it with the data."}},

{title:"Props destructuring",
definition:"Destructuring extracts named values from the props object directly in the function parameters, so you write name instead of props.name throughout the component. You can also give default values that apply when a prop is not passed. This makes the component's expected inputs visible at a glance.",
points:["Destructure props in the parameter list","Default values handle missing props","Renaming is possible, for example name: studentName","It documents the component's inputs clearly"],
code:`function Profile({ name = "Guest", city = "India", role }) {
  return (
    <p>{name} from {city} works as {role}.</p>
  );
}

export default function App() {
  return (
    <div>
      <Profile name="Kiran" city="Delhi" role="Developer" />
      <Profile role="Student" />
    </div>
  );
}`,
output:"One full profile line and one using the Guest and India defaults.",
exercise:"Destructure title, price and rating with a default rating of 0 in a Product component.",
mistake:"Destructuring a nested prop that may be undefined, such as user.address.city, without a default or optional chaining.",
interview:{q:"Why destructure props?",a:"It makes code shorter and clearer and allows default values for optional props."}},

{title:"Conditional rendering",
definition:"Conditional rendering shows different UI depending on a condition, using if statements, the ternary operator, or the logical AND operator. It is how you show a login button or a logout button, a loading spinner or the data, an empty message or a list. Choose the form that keeps the JSX easiest to read.",
points:["Ternary: condition ? showA : showB","Logical AND: condition && element","Early return for loading or empty states","Keep conditions simple and readable"],
code:`import { useState } from "react";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  return (
    <div>
      {loggedIn ? <p>Welcome back!</p> : <p>Please log in.</p>}
      {loggedIn && <button>View Dashboard</button>}
      <button onClick={() => setLoggedIn(!loggedIn)}>
        {loggedIn ? "Log out" : "Log in"}
      </button>
    </div>
  );
}`,
output:"The message and dashboard button appear or disappear when toggling login.",
exercise:"Show 'In stock' in green or 'Out of stock' based on a stock count state.",
mistake:"Using count && element when count is 0, which renders the number 0 on screen instead of nothing.",
interview:{q:"How do you conditionally render in React?",a:"With ternary expressions, logical AND, or early returns based on state or props."}},

{title:"Rendering lists",
definition:"Lists are rendered by mapping over an array with the JavaScript map method and returning an element for each item. The data usually comes from state or props, so adding or removing items automatically updates the screen. Each returned element needs a stable key so React can track it.",
points:["Use array.map to turn data into elements","List data usually lives in state or props","Every item needs a unique key","Filter or sort the array before mapping"],
code:`import { useState } from "react";

export default function App() {
  const [tasks, setTasks] = useState(["Learn JSX", "Learn Props"]);
  const addTask = () =>
    setTasks([...tasks, "Task " + (tasks.length + 1)]);
  return (
    <div>
      <ul>
        {tasks.map((task) => (
          <li key={task}>{task}</li>
        ))}
      </ul>
      <button onClick={addTask}>Add task</button>
    </div>
  );
}`,
output:"A growing task list each time the button is clicked.",
exercise:"Render a list of five subjects with their marks from an array of objects.",
mistake:"Forgetting to return JSX inside the map callback when using curly braces, so nothing renders.",
interview:{q:"How do you render a list in React?",a:"Map over the array and return an element per item, each with a unique key."}},

{title:"Keys",
definition:"A key is a special string prop that gives each list item a stable identity across renders. React uses keys during reconciliation to decide which items were added, removed or moved, so it can reuse DOM nodes and preserve component state correctly. Keys must be unique among siblings and should come from the data, such as an id.",
points:["Keys identify list items between renders","Use stable ids from your data","Keys must be unique among siblings","Index keys break when items reorder"],
code:`import { useState } from "react";

export default function App() {
  const [users, setUsers] = useState([
    { id: 1, name: "Asha" },
    { id: 2, name: "Rohan" },
    { id: 3, name: "Priya" },
  ]);
  const remove = (id) => setUsers(users.filter((u) => u.id !== id));
  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>
          {user.name}{" "}
          <button onClick={() => remove(user.id)}>Remove</button>
        </li>
      ))}
    </ul>
  );
}`,
output:"Clicking Remove deletes exactly that user from the list.",
exercise:"Render products with id keys and add a button that reverses the list order.",
mistake:"Generating keys with Math.random() on every render, which forces React to rebuild every item each time.",
interview:{q:"Why are keys important?",a:"They let React match list items across renders so updates are correct and efficient."}},

{title:"Reusable components",
definition:"A reusable component is designed once and used in many places with different props, like a Button, Card or Input used across the whole app. Good reusable components accept configuration through props, keep a consistent look, and do not depend on one specific page's data. This consistency speeds development and makes design changes apply everywhere at once.",
points:["Configure behaviour through props","Keep the component independent of one page","Consistent design across the app","Support children for flexible content"],
code:`function Button({ label, onClick, color = "#2563eb" }) {
  return (
    <button
      onClick={onClick}
      style={{ background: color, color: "#fff", padding: "8px 16px" }}
    >
      {label}
    </button>
  );
}

export default function App() {
  return (
    <div>
      <Button label="Save" onClick={() => alert("Saved")} />
      <Button label="Delete" color="#dc2626" onClick={() => alert("Deleted")} />
    </div>
  );
}`,
output:"A blue Save button and a red Delete button from one component.",
exercise:"Build a reusable Badge component that takes text and color props and use it four times.",
mistake:"Copy-pasting similar JSX in many files instead of extracting one component, so fixes must be repeated everywhere.",
interview:{q:"What makes a component reusable?",a:"Clear props for configuration, no page-specific dependencies, and a consistent, focused responsibility."}}
]},
{title:"Module 3: React State and Events",
assignment:"Build a registration form with name, email and course fields using controlled inputs, live validation messages, and a summary panel that updates as the user types.",
test:[
{q:"State is best described as what?",options:["Data a component remembers between renders","A CSS class","A server setting","A route path"],answer:0},
{q:"In a controlled input, the value comes from where?",options:["The DOM only","React state","The URL","A cookie"],answer:1},
{q:"Which method stops a form from reloading the page?",options:["event.stop()","event.preventDefault()","form.reset()","event.cancel()"],answer:1}],
topics:[
{title:"State management basics",
definition:"State is data a component remembers between renders, such as a counter value, typed text or whether a menu is open. When state changes through its setter function, React re-renders the component so the screen matches the new data. Keep state as small and as close to where it is used as possible, and lift it up only when siblings need to share it.",
points:["State is a component's memory","Changing state triggers a re-render","Keep state minimal and local first","Derive values instead of storing duplicates"],
code:`import { useState } from "react";

export default function App() {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button onClick={() => setOpen(!open)}>
        {open ? "Hide" : "Show"} details
      </button>
      {open && <p>These are the course details.</p>}
    </div>
  );
}`,
output:"The details paragraph toggles each time the button is clicked.",
exercise:"Track a selected tab name in state and show different text for three tabs.",
mistake:"Storing data in a plain variable and expecting the screen to update when it changes; only state changes trigger rendering.",
interview:{q:"What is state in React?",a:"State is data owned by a component that, when changed via its setter, causes the component to re-render."}},

{title:"useState",
definition:"useState is the Hook that adds state to a functional component; it returns the current value and a setter function. You pass the initial value once, and React preserves the value between renders. Calling the setter schedules a re-render with the new value, so the UI always reflects the latest state.",
points:["const [value, setValue] = useState(initial)","The initial value is used only on first render","The setter triggers a re-render","Each useState call is independent"],
code:`import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}`,
output:"Increase raises the count and Reset returns it to zero.",
exercise:"Build a like button that toggles between Like and Liked and adjusts the count.",
mistake:"Mutating state directly, like count = count + 1, instead of calling the setter function.",
interview:{q:"What does useState return?",a:"An array with the current state value and a function to update it."}},

{title:"Event handling",
definition:"React events such as onClick, onChange and onSubmit are written in camelCase and receive a function to run when the event happens. The handler receives an event object with details like the target element and its value. Pass the function itself, not its result, so React can call it at the right time.",
points:["Event props are camelCase: onClick, onChange","Pass a function reference, not a call","The event object gives target and value","Use arrow functions to pass arguments"],
code:`import { useState } from "react";

export default function App() {
  const [message, setMessage] = useState("Nothing clicked yet");
  const handleClick = (name) => setMessage(name + " was clicked");
  return (
    <div>
      <p>{message}</p>
      <button onClick={() => handleClick("Save")}>Save</button>
      <button onClick={() => handleClick("Cancel")}>Cancel</button>
    </div>
  );
}`,
output:"The message names whichever button was clicked last.",
exercise:"Add mouse-over and mouse-leave handlers that change a box's background color through state.",
mistake:"Writing onClick={handleClick()} which runs the function during rendering instead of on click.",
interview:{q:"How do React events differ from HTML events?",a:"React uses camelCase props and passes functions, with a synthetic event object wrapping the browser event."}},

{title:"Controlled and uncontrolled components",
definition:"In a controlled component, React state is the single source of truth for an input's value: the value prop comes from state and onChange updates that state. In an uncontrolled component, the DOM itself holds the value and you read it later through a ref, like a plain HTML form. Controlled inputs are preferred when you need validation, formatting or live feedback.",
points:["Controlled: value from state plus onChange","Uncontrolled: DOM holds the value, read via ref","Controlled enables live validation","File inputs are usually uncontrolled"],
code:`import { useRef, useState } from "react";

export default function App() {
  const [name, setName] = useState("");
  const cityRef = useRef(null);
  return (
    <div>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name (controlled)" />
      <input ref={cityRef} placeholder="City (uncontrolled)" />
      <p>Name: {name}</p>
      <button onClick={() => alert(cityRef.current.value)}>Read city</button>
    </div>
  );
}`,
output:"The name updates live while typing; the city is read only when the button is clicked.",
exercise:"Convert an uncontrolled email input into a controlled one and show its length as the user types.",
mistake:"Setting value on an input without onChange, which makes the field read-only and logs a React warning.",
interview:{q:"What makes an input controlled?",a:"Its value is driven by React state and updated through onChange, making state the source of truth."}},

{title:"Forms",
definition:"React forms collect user input with controlled fields and handle submission in an onSubmit handler that calls preventDefault to stop the page reload. Related fields are often stored in one state object updated by a single change handler using the input's name attribute. After validation passes, the data is sent to an API or shown as a success message.",
points:["Handle onSubmit and call preventDefault","One state object can hold all fields","Use the name attribute in a shared handler","Show a success state after submitting"],
code:`import { useState } from "react";

export default function App() {
  const [form, setForm] = useState({ name: "", course: "React" });
  const [done, setDone] = useState(false);
  const update = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    setDone(true);
  };
  return (
    <form onSubmit={submit}>
      <input name="name" value={form.name} onChange={update} placeholder="Your name" />
      <select name="course" value={form.course} onChange={update}>
        <option>React</option>
        <option>Java</option>
      </select>
      <button type="submit">Register</button>
      {done && <p>{form.name} registered for {form.course}.</p>}
    </form>
  );
}`,
output:"Submitting shows a confirmation line with the entered name and course.",
exercise:"Add an email field and a checkbox for newsletter signup to this form.",
mistake:"Forgetting preventDefault, so the browser reloads the page and all form state is lost.",
interview:{q:"How do you handle form submission in React?",a:"Attach onSubmit, call event.preventDefault(), validate the state, then send or display the data."}},

{title:"Form validation",
definition:"Form validation checks user input and shows helpful errors before data is submitted, such as required fields, email format or minimum password length. Validating on submit and also as the user types gives quick feedback without being annoying. Errors are kept in state and displayed next to the fields they belong to.",
points:["Validate required fields and formats","Store error messages in state","Show each error beside its field","Block submission while errors exist"],
code:`import { useState } from "react";

export default function App() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const submit = (e) => {
    e.preventDefault();
    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
    } else {
      setError("");
      alert("Subscribed: " + email);
    }
  };
  return (
    <form onSubmit={submit}>
      <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
      {error && <p style={{ color: "red" }}>{error}</p>}
      <button type="submit">Subscribe</button>
    </form>
  );
}`,
output:"An invalid email shows a red error; a valid one shows the success alert.",
exercise:"Add password validation requiring at least 8 characters with a live strength message.",
mistake:"Relying only on HTML required attributes and never validating in code before sending data to the server.",
interview:{q:"Where should validation errors be stored?",a:"In state, so the form re-renders and displays messages next to the relevant fields."}},

{title:"Lifting state up",
definition:"Lifting state up means moving shared state to the nearest common parent so multiple children can read and update the same data. The parent passes the value down as props and passes setter callbacks so children can request changes. This keeps one source of truth instead of copies that drift out of sync.",
points:["Shared state lives in the common parent","Value flows down as props","Changes flow up through callbacks","One source of truth for all children"],
code:`import { useState } from "react";

function TemperatureInput({ label, value, onChange }) {
  return (
    <label>
      {label}:{" "}
      <input type="number" value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

export default function App() {
  const [celsius, setCelsius] = useState(25);
  const fahrenheit = celsius === "" ? "" : Math.round(celsius * 9 / 5 + 32);
  return (
    <div>
      <TemperatureInput label="Celsius" value={celsius} onChange={setCelsius} />
      <p>Fahrenheit: {fahrenheit}</p>
    </div>
  );
}`,
output:"Typing a Celsius value instantly shows the Fahrenheit conversion.",
exercise:"Lift a cart count to the parent so a header badge and a product list both stay in sync.",
mistake:"Duplicating the same state in two sibling components and trying to keep the copies synchronised manually.",
interview:{q:"When should you lift state up?",a:"When two or more components need to share or stay in sync with the same data."}},

{title:"State immutability",
definition:"React state must be treated as immutable: instead of changing existing arrays or objects, you create new copies with the changes applied. React compares references to decide whether something changed, so mutating in place can leave the screen showing stale data. Spread syntax, map and filter are the everyday tools for immutable updates.",
points:["Never mutate state arrays or objects directly","Create new copies with spread, map or filter","New references tell React what changed","Nested updates need copying each level"],
code:`import { useState } from "react";

export default function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Learn state", done: false },
    { id: 2, text: "Build a form", done: false },
  ]);
  const toggle = (id) =>
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id} onClick={() => toggle(todo.id)}>
          {todo.done ? "[x] " : "[ ] "}{todo.text}
        </li>
      ))}
    </ul>
  );
}`,
output:"Clicking a todo toggles its checkbox marker.",
exercise:"Add a button that appends a new todo immutably and one that removes completed todos with filter.",
mistake:"Using todos.push(newItem) and then setTodos(todos), which mutates the same array so React may skip the update.",
interview:{q:"Why must state be updated immutably?",a:"React detects changes by reference; a new object or array signals that the UI must re-render."}}
]},
{title:"Module 4: React Hooks",
assignment:"Build a stopwatch app using useState, useEffect and useRef, plus a custom useLocalStorage hook that saves the best lap time between page reloads.",
test:[
{q:"Hooks must be called where?",options:["Inside loops","At the top level of a component","Inside event handlers only","In CSS files"],answer:1},
{q:"Which Hook runs side effects like data fetching?",options:["useState","useMemo","useEffect","useRef"],answer:2},
{q:"useRef is commonly used to do what?",options:["Access a DOM element","Style components","Create routes","Fetch data"],answer:0}],
topics:[
{title:"Rules of Hooks",
definition:"Hooks must be called at the top level of a functional component or another Hook, never inside conditions, loops or nested functions. This rule lets React match each Hook call to its stored state by call order on every render. Hooks also must only be called from React functions, not from plain JavaScript functions.",
points:["Call Hooks only at the top level","Never call Hooks inside if, for or callbacks","Call Hooks only in components or custom Hooks","The ESLint react-hooks plugin enforces the rules"],
code:`import { useState } from "react";

export default function App() {
  // Correct: Hooks at the top level, same order every render
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  return (
    <div>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" />
      <input value={age} onChange={(e) => setAge(e.target.value)} placeholder="Age" />
      <p>{name} is {age} years old.</p>
    </div>
  );
}`,
output:"Both inputs work and the summary line updates as you type.",
exercise:"Rewrite a component that calls useState inside an if block so the Hook moves to the top level.",
mistake:"Calling a Hook conditionally, which changes the call order between renders and corrupts state matching.",
interview:{q:"Why must Hooks be called at the top level?",a:"React identifies Hooks by their call order, so the order must stay identical on every render."}},

{title:"useState",
definition:"Beyond the basics, useState supports functional updates, where you pass a function receiving the previous value, which is essential when the next state depends on the old one or updates are batched. Lazy initialisation passes a function as the initial value so expensive setup runs only on the first render. Related values can share one state object, but separate useState calls are usually clearer for independent values.",
points:["Functional update: setCount(prev => prev + 1)","Lazy init: useState(() => expensiveValue())","Multiple useState calls for independent values","Batching groups several updates into one render"],
code:`import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(() => 0);
  const [step, setStep] = useState(1);
  const addTwice = () => {
    setCount((prev) => prev + step);
    setCount((prev) => prev + step);
  };
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={addTwice}>Add twice</button>
      <button onClick={() => setStep(step + 1)}>Step: {step}</button>
    </div>
  );
}`,
output:"Add twice correctly increases the count by two steps because each update uses the previous value.",
exercise:"Build a cart where quantity updates use functional form and the initial cart is lazily loaded from a function.",
mistake:"Calling setCount(count + 1) twice in one handler and expecting +2; both calls read the same stale count.",
interview:{q:"When should you use a functional state update?",a:"When the new state depends on the previous state, especially with batched or rapid updates."}},

{title:"useEffect",
definition:"useEffect runs side effects such as data fetching, subscriptions and timers after rendering, keeping them separate from the render logic itself. The dependency array controls when the effect re-runs: empty means once after mount, and listing values means re-running when they change. Returning a cleanup function lets you cancel timers or subscriptions before the effect runs again or the component unmounts.",
points:["Effects run after the render is painted","Empty dependency array runs once on mount","List every reactive value the effect uses","Return a cleanup function for timers and listeners"],
code:`import { useEffect, useState } from "react";

export default function App() {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);
  return <p>Seconds on this page: {seconds}</p>;
}`,
output:"The counter increases every second and the interval is cleaned up on unmount.",
exercise:"Fetch a list of users in useEffect on mount and display their names.",
mistake:"Forgetting the dependency array, so the effect runs after every render and may cause an infinite loop.",
interview:{q:"What does the dependency array do?",a:"It tells React to re-run the effect only when one of the listed values changes."}},

{title:"useRef",
definition:"useRef creates a mutable container whose current property persists between renders without causing re-renders when it changes. Its most common use is accessing a DOM element directly, for example to focus an input or scroll to a section. It is also useful for storing timer ids or previous values that should not trigger rendering.",
points:["ref.current persists across renders","Changing a ref does not re-render","Attach with the ref prop to reach DOM nodes","Good for focus, scroll and timer ids"],
code:`import { useRef, useState } from "react";

export default function App() {
  const inputRef = useRef(null);
  const [value, setValue] = useState("");
  return (
    <div>
      <input ref={inputRef} value={value} onChange={(e) => setValue(e.target.value)} placeholder="Search" />
      <button onClick={() => inputRef.current.focus()}>Focus input</button>
      <button onClick={() => { setValue(""); inputRef.current.focus(); }}>Clear</button>
    </div>
  );
}`,
output:"Clicking Focus places the cursor in the input; Clear empties it and refocuses.",
exercise:"Use a ref to scroll to a contact section when a button is clicked.",
mistake:"Using a ref to store values that the UI displays, then wondering why the screen never updates.",
interview:{q:"How is useRef different from useState?",a:"Updating a ref does not trigger a re-render, while updating state does."}},

{title:"useContext",
definition:"useContext reads a value from the nearest matching Context Provider above the component, letting data skip intermediate components that do not need it. It is ideal for app-wide values like the current user, theme or language. The component re-renders whenever the context value changes, so context suits data that changes occasionally rather than on every keystroke.",
points:["Create context with createContext","Wrap the tree in a Provider with a value","Read it anywhere below with useContext","Best for theme, user and language data"],
code:`import { createContext, useContext, useState } from "react";

const ThemeContext = createContext("light");

function Toolbar() {
  const theme = useContext(ThemeContext);
  return <p>Current theme: {theme}</p>;
}

export default function App() {
  const [theme, setTheme] = useState("light");
  return (
    <ThemeContext.Provider value={theme}>
      <Toolbar />
      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        Toggle theme
      </button>
    </ThemeContext.Provider>
  );
}`,
output:"Toggling updates the theme text deep inside Toolbar without prop drilling.",
exercise:"Create a UserContext providing a name and read it in a nested Profile component.",
mistake:"Using context for every piece of state, causing large parts of the tree to re-render on small changes.",
interview:{q:"What problem does useContext solve?",a:"It avoids prop drilling by letting nested components read shared values directly from a provider."}},

{title:"useReducer",
definition:"useReducer manages state through a reducer function that receives the current state and an action and returns the next state. It shines when state has several related fields or transitions follow clear rules, like a cart or a form wizard. Dispatching actions with types makes every change explicit and easy to trace or test.",
points:["State changes through dispatched actions","The reducer is a pure function","Great for complex or related state","Actions describe what happened"],
code:`import { useReducer } from "react";

function reducer(state, action) {
  switch (action.type) {
    case "increment": return { count: state.count + 1 };
    case "decrement": return { count: state.count - 1 };
    case "reset": return { count: 0 };
    default: return state;
  }
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });
  return (
    <div>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: "increment" })}>+</button>
      <button onClick={() => dispatch({ type: "decrement" })}>-</button>
      <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
    </div>
  );
}`,
output:"Buttons increase, decrease and reset the count through dispatched actions.",
exercise:"Build a todo reducer handling add, toggle and remove actions.",
mistake:"Mutating state inside the reducer instead of returning a brand-new state object.",
interview:{q:"When is useReducer better than useState?",a:"When state logic is complex, has multiple sub-values, or transitions depend on previous state in structured ways."}},

{title:"useMemo",
definition:"useMemo caches the result of an expensive calculation and recomputes it only when its dependencies change. It prevents repeating heavy work, like filtering a large list, on every render. It is a performance optimisation, so use it where profiling shows a real cost rather than wrapping every value.",
points:["Caches a computed value between renders","Recomputes only when dependencies change","Useful for filtering or sorting large data","Not needed for cheap calculations"],
code:`import { useMemo, useState } from "react";

const products = ["Laptop", "Phone", "Tablet", "Monitor", "Keyboard"];

export default function App() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(
    () => products.filter((p) => p.toLowerCase().includes(query.toLowerCase())),
    [query]
  );
  return (
    <div>
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products" />
      <ul>
        {filtered.map((p) => <li key={p}>{p}</li>)}
      </ul>
    </div>
  );
}`,
output:"The product list filters as you type, recomputing only when the query changes.",
exercise:"Memoize a sorted list of students by marks and re-sort only when the data changes.",
mistake:"Using useMemo for side effects like API calls; side effects belong in useEffect.",
interview:{q:"What does useMemo do?",a:"It memoizes a computed value and recalculates it only when its dependencies change."}},

{title:"useCallback",
definition:"useCallback caches a function definition between renders so its identity stays stable unless dependencies change. This matters when passing callbacks to memoised child components, which would otherwise re-render because they received a 'new' function. Like useMemo, it is an optimisation to apply where it measurably helps.",
points:["Caches the function itself, not its result","Stable identity helps React.memo children","Dependencies control when it is recreated","Pair with memoised components for effect"],
code:`import { memo, useCallback, useState } from "react";

const Child = memo(function Child({ onPing }) {
  console.log("Child rendered");
  return <button onClick={onPing}>Ping parent</button>;
});

export default function App() {
  const [count, setCount] = useState(0);
  const [pings, setPings] = useState(0);
  const handlePing = useCallback(() => setPings((p) => p + 1), []);
  return (
    <div>
      <p>Count: {count} | Pings: {pings}</p>
      <button onClick={() => setCount(count + 1)}>Increase count</button>
      <Child onPing={handlePing} />
    </div>
  );
}`,
output:"Increasing count does not re-render Child, because its callback prop keeps the same identity.",
exercise:"Pass a useCallback handler to a memoised list item and verify it skips re-renders.",
mistake:"Wrapping every function in useCallback without memoised children, adding complexity with no benefit.",
interview:{q:"How is useCallback different from useMemo?",a:"useCallback memoizes a function; useMemo memoizes the result of calling a function."}},

{title:"Custom Hooks",
definition:"A custom Hook is a function whose name starts with use and which calls other Hooks to package reusable stateful logic, such as fetching data, tracking window size or syncing with localStorage. Components using the Hook each get their own independent state. Extracting logic this way keeps components focused on rendering.",
points:["Name must start with use","Can call other Hooks inside","Each component gets its own state","Shares logic, not state, between components"],
code:`import { useEffect, useState } from "react";

function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return width;
}

export default function App() {
  const width = useWindowWidth();
  return <p>Window width: {width}px ({width < 768 ? "mobile" : "desktop"})</p>;
}`,
output:"Resizing the browser updates the width and the mobile or desktop label.",
exercise:"Write a useToggle hook returning a boolean and a toggle function, then use it for a menu.",
mistake:"Naming a custom Hook without the use prefix, so the rules-of-hooks lint checks cannot protect it.",
interview:{q:"What is a custom Hook?",a:"A reusable function starting with use that encapsulates stateful logic using built-in Hooks."}}
]},
{title:"Module 5: Routing and Navigation",
assignment:"Build a small course site with Home, Courses, Course Details and Login pages using React Router, including a dynamic course id route and a protected dashboard page.",
test:[
{q:"React Router is used for what?",options:["Styling","Navigation between views","Database queries","Image editing"],answer:1},
{q:"Which component creates a navigation link without page reload?",options:["<a> only","Link","Route","BrowserRouter"],answer:1},
{q:"useParams is used to read what?",options:["Form values","URL parameters","Cookies","CSS variables"],answer:1}],
topics:[
{title:"React Router",
definition:"React Router is the standard library for navigation in React single page applications, mapping URLs to components so each screen has its own shareable address. Install it with npm install react-router-dom and define routes once; the library then swaps views without reloading the page. It also supports nested layouts, dynamic segments and programmatic navigation.",
points:["Install react-router-dom for web apps","URLs map to components through routes","Navigation happens without page reloads","Supports nested and dynamic routes"],
code:`// npm install react-router-dom
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function Home() { return <h2>Home Page</h2>; }
function About() { return <h2>About Page</h2>; }

export default function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> | <Link to="/about">About</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}`,
output:"Clicking the links swaps the heading and updates the URL without reloading.",
exercise:"Add a Contact route and link to this app.",
mistake:"Using plain anchor tags for internal navigation, which reloads the whole app and loses state.",
interview:{q:"Why use React Router?",a:"It gives an SPA real URLs, history support and declarative route-to-component mapping."}},

{title:"BrowserRouter",
definition:"BrowserRouter is the router component that uses the browser's History API to keep the UI in sync with clean URLs like /courses/react. It wraps the whole application once, usually in main.jsx or App, so every child can use routing features. For static file hosting without server rewrites, HashRouter is the fallback with hash-based URLs.",
points:["Wraps the app once at the top level","Uses the History API for clean URLs","Enables Link, Routes and navigation Hooks","Needs server fallback for direct URL visits"],
code:`// main.jsx
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

// App.jsx
export default function App() {
  return <h1>Routing is ready</h1>;
}`,
output:"The app renders with routing context available to all components.",
exercise:"Move BrowserRouter from App into main.jsx and confirm navigation still works.",
mistake:"Placing multiple BrowserRouter components in one app, which splits routing state and breaks navigation.",
interview:{q:"What does BrowserRouter do?",a:"It provides routing context and syncs the UI with the browser URL using the History API."}},

{title:"Routes and Route",
definition:"Routes examines the current URL and renders the best-matching Route, where each Route pairs a path pattern with the element to display. A path of * creates a catch-all route, typically for a 404 Not Found page. Route definitions can also be nested to share layouts across child pages.",
points:["Routes picks the best match for the URL","Route pairs path with element","Use path='*' for a 404 page","Index routes render at the parent path"],
code:`import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

export default function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> | <Link to="/courses">Courses</Link>
      </nav>
      <Routes>
        <Route path="/" element={<h2>Welcome Home</h2>} />
        <Route path="/courses" element={<h2>All Courses</h2>} />
        <Route path="*" element={<h2>404 - Page Not Found</h2>} />
      </Routes>
    </BrowserRouter>
  );
}`,
output:"Known URLs show their pages; any unknown URL shows the 404 heading.",
exercise:"Add routes for /login and /register plus the catch-all 404 route.",
mistake:"Forgetting the catch-all route, leaving users on a blank screen for wrong URLs.",
interview:{q:"What is the purpose of the * route?",a:"It matches any unmatched URL, usually to show a Not Found page."}},

{title:"Link and NavLink",
definition:"Link renders an anchor that navigates inside the SPA without a page reload, while NavLink additionally knows whether its route is currently active. NavLink can apply an active class or style, which is perfect for highlighting the current item in a navigation bar. Use the to prop for the destination path.",
points:["Link navigates without reloading","NavLink exposes an isActive state","Style the active link differently","Use to instead of href"],
code:`import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";

export default function App() {
  const style = ({ isActive }) => ({
    fontWeight: isActive ? "bold" : "normal",
    color: isActive ? "#2563eb" : "#111",
  });
  return (
    <BrowserRouter>
      <nav>
        <NavLink to="/" style={style}>Home</NavLink>{" | "}
        <NavLink to="/about" style={style}>About</NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<p>Home content</p>} />
        <Route path="/about" element={<p>About content</p>} />
      </Routes>
    </BrowserRouter>
  );
}`,
output:"The current page's nav link appears bold and blue.",
exercise:"Build a sidebar with NavLinks that highlight the active section.",
mistake:"Using href on Link instead of the to prop, so navigation does not work as expected.",
interview:{q:"Link vs NavLink: what is the difference?",a:"NavLink adds active-state awareness for styling the current route; Link is plain navigation."}},

{title:"Dynamic routing",
definition:"Dynamic routing uses placeholders in the path, written with a colon such as /courses/:id, so one route serves many items like every course detail page. The component reads the actual value from the URL and loads the matching data. This avoids creating a separate route for every product, post or user.",
points:["Colon segments like :id are dynamic","One route serves many detail pages","Read values with useParams","Fetch data based on the parameter"],
code:`import { BrowserRouter, Routes, Route, Link, useParams } from "react-router-dom";

function CourseDetail() {
  const { id } = useParams();
  return <h2>Showing course number {id}</h2>;
}

export default function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/courses/1">React</Link> | <Link to="/courses/2">Java</Link>
      </nav>
      <Routes>
        <Route path="/courses/:id" element={<CourseDetail />} />
      </Routes>
    </BrowserRouter>
  );
}`,
output:"Each link opens the same component showing its own course number.",
exercise:"Create a /users/:username route that greets the username from the URL.",
mistake:"Hard-coding a separate route for every item instead of one dynamic route with a parameter.",
interview:{q:"What is a dynamic route?",a:"A route with placeholder segments whose values are read from the URL at runtime."}},

{title:"URL parameters",
definition:"URL parameters are the dynamic values captured from the path, read inside a component with the useParams Hook, while query strings after the question mark are read with useSearchParams. Path params identify the resource, like a course id, and query params carry options like search text or page number. Both update the UI when the URL changes, making views shareable.",
points:["useParams reads path parameters","useSearchParams reads the query string","Params are always strings; convert numbers","Shareable URLs preserve the view state"],
code:`import { BrowserRouter, Routes, Route, Link, useParams, useSearchParams } from "react-router-dom";

function Product() {
  const { id } = useParams();
  const [search] = useSearchParams();
  return (
    <p>Product {id}, colour: {search.get("color") || "default"}</p>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Link to="/product/7?color=red">Red product 7</Link>
      <Routes>
        <Route path="/product/:id" element={<Product />} />
      </Routes>
    </BrowserRouter>
  );
}`,
output:"The page shows product 7 with colour red taken from the URL.",
exercise:"Read a page query parameter and show 'Page X' with next and previous links.",
mistake:"Treating a param as a number without converting it, so id + 1 produces string joining like '71'.",
interview:{q:"Path params vs query params: when is each used?",a:"Path params identify a resource; query params carry optional state like search, filters or pagination."}},

{title:"Nested routes",
definition:"Nested routes let child pages render inside a shared parent layout, such as a dashboard shell with a sidebar that stays while inner pages change. The parent renders an Outlet component where the matched child appears. Paths of children are relative to the parent, keeping route definitions organised by section.",
points:["Parent layout stays; children swap inside","Outlet marks where children render","Child paths are relative to the parent","Index route is the default child"],
code:`import { BrowserRouter, Routes, Route, Link, Outlet } from "react-router-dom";

function DashboardLayout() {
  return (
    <div>
      <h2>Dashboard</h2>
      <nav>
        <Link to="overview">Overview</Link> | <Link to="settings">Settings</Link>
      </nav>
      <Outlet />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route path="overview" element={<p>Overview content</p>} />
          <Route path="settings" element={<p>Settings content</p>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}`,
output:"The dashboard heading and nav stay fixed while the inner content changes.",
exercise:"Create an admin layout with nested users and reports pages.",
mistake:"Forgetting the Outlet in the parent layout, so child routes match but never appear.",
interview:{q:"What does Outlet do?",a:"It is the placeholder in a parent route where the matched child route renders."}},

{title:"Protected routes",
definition:"A protected route renders its page only when the user is authenticated; otherwise it redirects to the login page using the Navigate component. The check usually reads auth state from context or a stored token. Remember the originally requested page so the user can be sent back after logging in.",
points:["Check auth before rendering the page","Redirect guests with Navigate","Store the intended destination","Protect layouts to guard whole sections"],
code:`import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import { useState } from "react";

function ProtectedRoute({ user, children }) {
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  const [user, setUser] = useState(null);
  return (
    <BrowserRouter>
      <nav>
        <Link to="/dashboard">Dashboard</Link>{" "}
        <button onClick={() => setUser(user ? null : "Asha")}>
          {user ? "Log out" : "Log in"}
        </button>
      </nav>
      <Routes>
        <Route path="/login" element={<p>Please log in first.</p>} />
        <Route path="/dashboard" element={
          <ProtectedRoute user={user}><p>Secret dashboard</p></ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
}`,
output:"Guests opening Dashboard are redirected to the login message; logged-in users see the dashboard.",
exercise:"Protect a profile page and redirect back to it after a mock login.",
mistake:"Treating a protected route as real security; it only controls UI, so the backend must still authorise every request.",
interview:{q:"How do protected routes work?",a:"A wrapper checks authentication and either renders the page or redirects to login."}},

{title:"Authentication-based navigation",
definition:"Authentication-based navigation changes what users see and where they land depending on login state: guests see Login and Register links, members see Dashboard and Logout, and actions like checkout redirect guests to sign in first. The useNavigate Hook moves users programmatically after events such as a successful login. Keeping auth in context makes this state available across the whole app.",
points:["Nav links change with login state","useNavigate redirects after actions","Guests are sent to login for member actions","Auth context shares state app-wide"],
code:`import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Login({ onLogin }) {
  const navigate = useNavigate();
  const submit = () => {
    onLogin("Asha");
    navigate("/dashboard");
  };
  return <button onClick={submit}>Log in</button>;
}

export default function App() {
  const [user, setUser] = useState(null);
  return (
    <BrowserRouter>
      <nav>
        {user ? <span>Hello, {user}</span> : <Link to="/login">Login</Link>}
      </nav>
      <Routes>
        <Route path="/login" element={<Login onLogin={setUser} />} />
        <Route path="/dashboard" element={<p>Your dashboard</p>} />
      </Routes>
    </BrowserRouter>
  );
}`,
output:"Clicking Log in moves to the dashboard and the nav greets the user by name.",
exercise:"After logout, navigate to the home page and swap the nav links back to Login.",
mistake:"Navigating before the login request succeeds, sending users to a dashboard they cannot access.",
interview:{q:"What is useNavigate used for?",a:"Programmatic navigation after events like login, form submission or deletion."}}
]},
{title:"Module 6: API and Backend Integration",
assignment:"Build a posts manager using a public REST API: list posts with loading and error states, add a post with POST, delete one, and support search with pagination.",
test:[
{q:"Which HTTP method is used to create a new resource?",options:["GET","POST","DELETE","HEAD"],answer:1},
{q:"A JWT is mainly used for what?",options:["Styling","Authentication tokens","Image compression","Routing"],answer:1},
{q:"In Vite, environment variables exposed to the browser start with what?",options:["REACT_","VITE_","ENV_","PUBLIC_"],answer:1}],
topics:[
{title:"REST APIs",
definition:"A REST API lets your React app exchange data with a backend over HTTP using resource URLs like /api/users and standard methods for reading, creating, updating and deleting. Responses are usually JSON, which maps directly onto JavaScript objects. The frontend stays responsible for display while the backend owns data and business rules.",
points:["Resources have URLs like /api/courses/5","Methods express the action: GET, POST, PUT, DELETE","Data is exchanged as JSON","Frontend and backend evolve independently"],
code:`import { useEffect, useState } from "react";

export default function App() {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data.slice(0, 5)));
  }, []);
  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name} - {user.email}</li>
      ))}
    </ul>
  );
}`,
output:"Five user names and emails loaded from the REST API.",
exercise:"Fetch posts from jsonplaceholder and display the first ten titles.",
mistake:"Hard-coding sample data in components instead of designing around the real API response shape.",
interview:{q:"What is a REST API?",a:"An HTTP interface where resources are addressed by URLs and manipulated with standard methods, usually returning JSON."}},

{title:"Fetch API",
definition:"The Fetch API is the browser built-in way to make HTTP requests and receive responses as promises. You call fetch with a URL, then convert the response body using methods like response.json. Fetch does not reject its promise for HTTP error statuses like 404 or 500, so you must check response.ok yourself. It needs no installation, which makes it a good default for simple API calls.",
points:["Built into the browser; nothing to install","Returns a promise that resolves to a Response","Check response.ok because HTTP errors do not reject","Parse the body with response.json() or response.text()","Supports AbortController to cancel requests"],
code:`import { useEffect, useState } from "react";

export default function App() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadUsers() {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!response.ok) {
          throw new Error("Request failed: " + response.status);
        }
        const data = await response.json();
        setUsers(data.slice(0, 3));
      } catch (err) {
        setError(err.message);
      }
    }
    loadUsers();
  }, []);

  if (error) return <p>Error: {error}</p>;
  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}`,
output:"A list of the first three user names from the API, or an error message if the request fails.",
exercise:"Fetch posts from JSONPlaceholder and display the first five titles; then break the URL and confirm your error handling works.",
mistake:"Assuming fetch throws on a 404 response. It resolves normally, so forgetting the response.ok check hides real errors.",
interview:{q:"Does fetch reject on HTTP 404?",a:"No. Fetch only rejects on network failure, so you must check response.ok or response.status yourself."}},

{title:"Axios",
definition:"Axios is a popular promise-based HTTP client library that you install with npm. It automatically converts JSON responses into JavaScript objects, so there is no extra parsing step. Unlike fetch, Axios rejects its promise for HTTP error statuses, which makes error handling simpler and more consistent. It also offers interceptors, request timeouts and easy default headers through a configured instance.",
points:["Install with: npm install axios","JSON responses are parsed automatically","Rejects on HTTP error statuses like 404 and 500","Interceptors can add auth tokens to every request","axios.create makes a reusable configured instance"],
code:`import { useEffect, useState } from "react";
import axios from "axios";

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 5000,
});

export default function App() {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/posts", { params: { _limit: 3 } })
      .then((response) => setPosts(response.data))
      .catch((err) => setError(err.message));
  }, []);

  if (error) return <p>Error: {error}</p>;
  return (
    <ul>
      {posts.map((post) => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  );
}`,
output:"A list of three post titles loaded through the configured Axios instance.",
exercise:"Create an Axios instance for JSONPlaceholder and fetch one user by id, showing the name and email.",
mistake:"Reading response instead of response.data, which gives the full Axios response object rather than the API payload.",
interview:{q:"How is Axios different from fetch?",a:"Axios auto-parses JSON, rejects on HTTP error statuses, and supports interceptors, timeouts and configured instances."}},

{title:"GET POST PUT PATCH DELETE",
definition:"HTTP methods describe the operation: GET reads data, POST creates a new resource, PUT replaces a resource completely, PATCH updates part of it, and DELETE removes it. In React you call these from effects or event handlers and then update local state to match the server result. Sending JSON requires the Content-Type header and a stringified body.",
points:["GET reads, POST creates","PUT replaces fully, PATCH updates partly","DELETE removes the resource","JSON bodies need headers and JSON.stringify"],
code:`import { useState } from "react";

export default function App() {
  const [message, setMessage] = useState("No request yet");
  const createPost = async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "My Post", body: "Hello", userId: 1 }),
    });
    const data = await res.json();
    setMessage("Created post with id " + data.id);
  };
  const deletePost = async () => {
    await fetch("https://jsonplaceholder.typicode.com/posts/1", { method: "DELETE" });
    setMessage("Post 1 deleted");
  };
  return (
    <div>
      <p>{message}</p>
      <button onClick={createPost}>POST create</button>
      <button onClick={deletePost}>DELETE post 1</button>
    </div>
  );
}`,
output:"Buttons report the created post id or the deletion confirmation.",
exercise:"Send a PATCH request updating only a post title and display the response.",
mistake:"Forgetting the Content-Type application/json header, so the server cannot parse the request body.",
interview:{q:"PUT vs PATCH: what is the difference?",a:"PUT replaces the whole resource; PATCH applies a partial update to selected fields."}},

{title:"Loading States",
definition:"A loading state tells the user that data is on its way, so the screen never looks broken or frozen. You typically keep a boolean loading flag that starts as true, shows a spinner or skeleton, and turns false when the request finishes. The finally block is the safest place to switch loading off because it runs on both success and failure. Good loading UI also disables buttons to prevent duplicate submissions.",
points:["Show a spinner or skeleton while data loads","Start loading as true for the first fetch","Turn loading off in finally so it always resets","Disable submit buttons while a request is running","Skeleton screens feel faster than blank pages"],
code:`import { useEffect, useState } from "react";

export default function App() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=3");
        const data = await response.json();
        setCourses(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) return <p>Loading courses, please wait...</p>;
  return (
    <ul>
      {courses.map((course) => (
        <li key={course.id}>{course.title}</li>
      ))}
    </ul>
  );
}`,
output:"A loading message appears first, then it is replaced by the list of three titles.",
exercise:"Add a loading spinner to an API page and delay the response with browser throttling to see it clearly.",
mistake:"Forgetting to set loading back to false when the request fails, leaving the spinner running forever.",
interview:{q:"Why should loading be reset in a finally block?",a:"Finally runs whether the request succeeds or fails, so the loading indicator never gets stuck."}},

{title:"Error States",
definition:"An error state stores what went wrong during a request so the UI can show a helpful message instead of crashing or staying blank. Good error UI explains the problem in simple words and offers a retry button that runs the request again. Errors should be cleared before a new attempt so old messages do not linger. Never show raw technical errors or stack traces directly to end users.",
points:["Store the error message in state when a request fails","Show a friendly message, not a stack trace","Provide a retry button to run the request again","Clear the old error before each new attempt","Handle empty results separately from real errors"],
code:`import { useCallback, useEffect, useState } from "react";

export default function App() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  const loadUser = useCallback(async () => {
    setError("");
    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
      if (!response.ok) throw new Error("Server returned " + response.status);
      setUser(await response.json());
    } catch (err) {
      setError("Could not load the user. Please check your connection.");
    }
  }, []);

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  if (error) {
    return (
      <div>
        <p>{error}</p>
        <button onClick={loadUser}>Retry</button>
      </div>
    );
  }
  if (!user) return <p>Loading...</p>;
  return <h2>{user.name} ({user.email})</h2>;
}`,
output:"The user name and email appear, or a friendly error message with a working Retry button if loading fails.",
exercise:"Disconnect your network, load an API page, and verify a clear error with retry appears instead of a blank screen.",
mistake:"Only logging errors to the console and showing nothing, leaving users staring at an empty page with no explanation.",
interview:{q:"What should a good error state contain?",a:"A clear human-readable message, a way to retry, and no raw technical details exposed to the user."}},

{title:"API response handling",
definition:"API responses need shaping before display: check the status, parse JSON, handle empty results, and map fields to what your components expect. Centralising calls in a small api module keeps components clean and makes base URLs, headers and error formats consistent. Always guard against unexpected shapes so a bad response cannot crash the page.",
points:["Check status before using the body","Handle empty arrays with an empty-state UI","Centralise calls in an api service file","Validate or default unexpected fields"],
code:`import { useEffect, useState } from "react";

const api = {
  async getTodos() {
    const res = await fetch("https://jsonplaceholder.typicode.com/todos");
    if (!res.ok) throw new Error("Failed to load todos");
    return res.json();
  },
};

export default function App() {
  const [todos, setTodos] = useState([]);
  useEffect(() => {
    api.getTodos().then((data) => setTodos(data.slice(0, 4)));
  }, []);
  if (todos.length === 0) return <p>No todos to show yet.</p>;
  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>{todo.completed ? "[x] " : "[ ] "}{todo.title}</li>
      ))}
    </ul>
  );
}`,
output:"Four todos with completion markers, or an empty message while none are loaded.",
exercise:"Move a fetch call into an api.js module and import it in two components.",
mistake:"Scattering raw fetch calls with repeated URLs and headers across dozens of components.",
interview:{q:"Why centralise API calls in a service module?",a:"It keeps base URL, headers and error handling consistent and components focused on UI."}},

{title:"Authentication integration",
definition:"Authentication integration connects login forms to the backend: credentials are posted to an auth endpoint, the returned token or session is stored, and later requests include it to prove identity. The app keeps the current user in context so navigation and protected routes react to login state. Logout clears the stored credentials and returns the user to a public page.",
points:["POST credentials to the login endpoint","Store the returned token securely","Send the token with protected requests","Keep user state in context for the UI"],
code:`import { useState } from "react";

export default function App() {
  const [user, setUser] = useState(null);
  const login = async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/users/1");
    const data = await res.json();
    localStorage.setItem("token", "demo-token");
    setUser(data.name);
  };
  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };
  return user ? (
    <div><p>Welcome, {user}</p><button onClick={logout}>Log out</button></div>
  ) : (
    <button onClick={login}>Log in (demo)</button>
  );
}`,
output:"Logging in shows a welcome message; logging out returns to the login button.",
exercise:"Build a login form that posts email and password and shows server errors.",
mistake:"Storing passwords in localStorage or state longer than needed; only the token should be kept.",
interview:{q:"How does frontend authentication flow work?",a:"Credentials go to the backend, a token returns, and the app sends that token with subsequent requests."}},

{title:"JWT basics",
definition:"A JSON Web Token is a signed string with three parts, header, payload and signature, that a server issues after login. The client sends it in the Authorization header as a Bearer token, and the server verifies the signature instead of keeping session data. Tokens expire, so apps must handle refresh or re-login when requests start returning 401.",
points:["Three parts: header, payload, signature","Sent as Authorization: Bearer token","Server verifies signature and expiry","Never store secrets in the payload"],
code:`import { useState } from "react";

export default function App() {
  const [profile, setProfile] = useState("");
  const loadProfile = async () => {
    const token = localStorage.getItem("token");
    const res = await fetch("https://jsonplaceholder.typicode.com/users/1", {
      headers: { Authorization: "Bearer " + token },
    });
    if (res.status === 401) {
      setProfile("Session expired, please log in again.");
      return;
    }
    const data = await res.json();
    setProfile("Logged in as " + data.name);
  };
  return (
    <div>
      <button onClick={loadProfile}>Load profile with token</button>
      <p>{profile}</p>
    </div>
  );
}`,
output:"The profile loads with the token attached, or an expiry message appears on 401.",
exercise:"Decode a sample JWT payload and list its claims such as exp and sub.",
mistake:"Treating the JWT payload as secret; anyone can decode it, so it must never contain passwords.",
interview:{q:"What is a JWT?",a:"A signed token carrying claims that the server verifies to authenticate requests without server-side sessions."}},

{title:"Environment variables",
definition:"Environment variables keep configuration like API base URLs out of the code so the same build can point to development, staging or production backends. In Vite, variables exposed to the browser must start with the VITE prefix and are read from an env file through the import meta object. Anything shipped to the browser is public, so secret keys must stay on the server.",
points:["Store config in a .env file","Vite variables start with VITE_","Read them via import.meta.env","Never put real secrets in frontend env"],
code:`// .env file:
// VITE_API_URL=https://jsonplaceholder.typicode.com

import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

export default function App() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    fetch(API_URL + "/posts")
      .then((res) => res.json())
      .then((data) => setCount(data.length));
  }, []);
  return <p>Total posts from API: {count}</p>;
}`,
output:"The total number of posts fetched from the configured API URL.",
exercise:"Move your API base URL into .env and restart the dev server to verify it loads.",
mistake:"Expecting .env changes to apply without restarting the Vite dev server.",
interview:{q:"Why use environment variables in React?",a:"To configure values like API URLs per environment without changing code, keeping secrets off the frontend."}},

{title:"Pagination",
definition:"Pagination splits a long list into smaller pages so users see a manageable number of items at a time. On the client side you calculate the start index from the current page and slice the array to get only that page items. For very large data, the server should return one page at a time using page and limit parameters. Previous and Next buttons must be disabled at the first and last page to prevent invalid navigation.",
points:["Show a fixed number of items per page","totalPages = Math.ceil(items.length / perPage)","slice(start, start + perPage) gives page items","Disable Previous on page 1 and Next on last page","Use server-side paging for very large datasets"],
code:`import { useState } from "react";

const allCourses = [
  "HTML", "CSS", "JavaScript", "React", "Node",
  "Java", "Python", "SQL", "DSA", "GATE CS",
];
const PER_PAGE = 4;

export default function App() {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(allCourses.length / PER_PAGE);
  const start = (page - 1) * PER_PAGE;
  const pageItems = allCourses.slice(start, start + PER_PAGE);

  return (
    <div>
      <ul>
        {pageItems.map((course) => (
          <li key={course}>{course}</li>
        ))}
      </ul>
      <button disabled={page === 1} onClick={() => setPage(page - 1)}>
        Previous
      </button>
      <span> Page {page} of {totalPages} </span>
      <button disabled={page === totalPages} onClick={() => setPage(page + 1)}>
        Next
      </button>
    </div>
  );
}`,
output:"Four courses per page across three pages, with Previous and Next buttons disabling at the ends.",
exercise:"Paginate a list of 25 students showing 5 per page, and add numbered page buttons.",
mistake:"Forgetting to reset to page 1 after filtering, so the user lands on an empty page beyond the results.",
interview:{q:"How do you calculate the items for the current page?",a:"Start index is (page - 1) multiplied by items per page, then slice the array from start to start plus items per page."}},

{title:"Search",
definition:"Search lets users type a query and instantly see only the items that match. The input value is stored in state, and the visible list is derived by filtering the original data, usually with a case-insensitive includes check. The original data must never be mutated, because clearing the search should bring back the full list. For API search, debouncing waits briefly after typing stops so the server is not flooded with requests.",
points:["Store the query text in state from the input","Filter with toLowerCase and includes for matching","Derive the filtered list; never mutate original data","Show a no results message when nothing matches","Debounce API searches to reduce requests"],
code:`import { useMemo, useState } from "react";

const courses = ["HTML", "CSS", "JavaScript", "React", "Java", "Python", "SQL"];

export default function App() {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return courses;
    return courses.filter((course) => course.toLowerCase().includes(q));
  }, [query]);

  return (
    <div>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search courses..."
      />
      {results.length === 0 ? (
        <p>No courses found for "{query}"</p>
      ) : (
        <ul>
          {results.map((course) => (
            <li key={course}>{course}</li>
          ))}
        </ul>
      )}
    </div>
  );
}`,
output:"Typing filters the course list instantly, and a clear message appears when nothing matches.",
exercise:"Add search to a student list that matches by name or city, ignoring letter case.",
mistake:"Filtering the state array itself and overwriting it, so deleted items never come back when the search is cleared.",
interview:{q:"Why should search results be derived instead of stored?",a:"Deriving from the original data and query keeps a single source of truth and avoids stale or lost items."}}
]},
{title:"Module 7: Advanced React",
assignment:"Take a small shop app and upgrade it: cart state with Redux Toolkit or Zustand, a lazily loaded checkout page with Suspense, an error boundary, and one memoised expensive list.",
test:[
{q:"Context API is best suited for what?",options:["Every keystroke state","App-wide data like theme or user","CSS animations","Database storage"],answer:1},
{q:"React.lazy is used for what?",options:["Faster typing","Code splitting components","Validating forms","Styling"],answer:1},
{q:"An error boundary catches errors where?",options:["In event handlers","During rendering of children","In the backend","In CSS"],answer:1}],
topics:[
{title:"Context API",
definition:"The Context API shares values like theme, language or the logged-in user across the component tree without passing props through every level. You create a context, wrap the app in its Provider with a value, and read it with useContext wherever needed. Split contexts by concern so unrelated updates do not re-render everything.",
points:["createContext plus Provider plus useContext","Avoids prop drilling for global data","Split contexts to limit re-renders","Combine with useReducer for richer state"],
code:`import { createContext, useContext, useReducer } from "react";

const CartContext = createContext(null);

function cartReducer(state, action) {
  if (action.type === "add") return [...state, action.item];
  return state;
}

function CartBadge() {
  const { items } = useContext(CartContext);
  return <p>Cart items: {items.length}</p>;
}

export default function App() {
  const [items, dispatch] = useReducer(cartReducer, []);
  return (
    <CartContext.Provider value={{ items, dispatch }}>
      <CartBadge />
      <button onClick={() => dispatch({ type: "add", item: "Book" })}>
        Add book
      </button>
    </CartContext.Provider>
  );
}`,
output:"Each click increases the cart count shown by the badge.",
exercise:"Create an AuthContext with login and logout functions provided to the whole app.",
mistake:"Putting fast-changing state like mouse position in a top-level context, re-rendering the whole tree constantly.",
interview:{q:"When is Context API enough without Redux?",a:"For low-frequency global data like theme, locale or auth where updates are occasional."}},

{title:"Redux Toolkit",
definition:"Redux Toolkit is the official, modern way to use Redux: a central store holds app state, slices define reducers and actions together, and Immer lets you write update logic that looks like mutation while staying immutable. Components read state with useSelector and send changes with useDispatch. It suits large apps where many features share complex state.",
points:["One central store for shared state","createSlice bundles reducers and actions","useSelector reads, useDispatch writes","Redux DevTools trace every action"],
code:`// npm install @reduxjs/toolkit react-redux
import { configureStore, createSlice } from "@reduxjs/toolkit";
import { Provider, useDispatch, useSelector } from "react-redux";

const counterSlice = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: {
    increment: (state) => { state.value += 1; },
  },
});

const store = configureStore({ reducer: { counter: counterSlice.reducer } });

function Counter() {
  const value = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  return (
    <button onClick={() => dispatch(counterSlice.actions.increment())}>
      Count: {value}
    </button>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <Counter />
    </Provider>
  );
}`,
output:"Clicking the button increments the count stored in Redux.",
exercise:"Create a cart slice with addItem and removeItem reducers and a total selector.",
mistake:"Putting every local UI state, like an open dropdown, into Redux instead of keeping it in the component.",
interview:{q:"What problem does Redux Toolkit solve?",a:"It standardises global state management with less boilerplate and predictable, traceable updates."}},

{title:"Zustand overview",
definition:"Zustand is a small state management library where you create a store with a single create call and read it with a Hook, without providers or boilerplate. Components subscribe to only the slices they select, so re-renders stay minimal. It is a popular middle ground between Context and Redux for medium-sized apps.",
points:["Create a store with one function call","No Provider wrapper needed","Selectors limit re-renders","Tiny API, easy to learn"],
code:`// npm install zustand
import { create } from "zustand";

const useCartStore = create((set) => ({
  items: [],
  addItem: (item) => set((state) => ({ items: [...state.items, item] })),
}));

function CartCount() {
  const count = useCartStore((state) => state.items.length);
  return <p>Items in cart: {count}</p>;
}

export default function App() {
  const addItem = useCartStore((state) => state.addItem);
  return (
    <div>
      <CartCount />
      <button onClick={() => addItem("Notebook")}>Add notebook</button>
    </div>
  );
}`,
output:"The cart count increases with each click, shared through the Zustand store.",
exercise:"Build a theme store with Zustand and toggle dark mode from two components.",
mistake:"Selecting the whole store object in every component, which re-renders them on any store change.",
interview:{q:"How does Zustand differ from Redux?",a:"Zustand offers a minimal Hook-based store without actions, reducers or providers, while Redux is more structured for large apps."}},

{title:"React performance optimization",
definition:"Performance work starts with measuring: React DevTools Profiler shows which components render often and why. Common fixes include memoising expensive components, stabilising props with useCallback and useMemo, virtualising long lists, and splitting code so users download less upfront. Optimise the proven bottleneck rather than guessing.",
points:["Profile first with React DevTools","Memoise heavy components with React.memo","Keep props stable to avoid re-renders","Virtualise very long lists"],
code:`import { memo, useState } from "react";

const ExpensiveRow = memo(function ExpensiveRow({ name }) {
  console.log("Rendering row", name);
  return <li>{name}</li>;
});

export default function App() {
  const [count, setCount] = useState(0);
  const students = ["Asha", "Rohan", "Priya"];
  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Clicks: {count}</button>
      <ul>
        {students.map((name) => (
          <ExpensiveRow key={name} name={name} />
        ))}
      </ul>
    </div>
  );
}`,
output:"Clicking updates the count while memoised rows skip re-rendering.",
exercise:"Profile a page with the React DevTools Profiler and memoise its slowest component.",
mistake:"Adding memo and useCallback everywhere without measuring, making code harder to read for no gain.",
interview:{q:"What is the first step in optimising a React app?",a:"Measure with the Profiler to find which components actually re-render excessively."}},

{title:"Lazy loading",
definition:"Lazy loading defers downloading a component's code until it is actually needed, using React.lazy with a dynamic import. Route-level lazy loading is the biggest win: visitors download the home page first and other pages on demand. A Suspense fallback shows while the chunk loads.",
points:["React.lazy with dynamic import()","Best applied per route","Pair with a Suspense fallback","Reduces the initial bundle size"],
code:`import { lazy, Suspense, useState } from "react";

// In a real project: const Settings = lazy(() => import("./Settings.jsx"));
const Settings = lazy(() =>
  Promise.resolve({
    default: function Settings() {
      return <p>Settings page loaded on demand.</p>;
    },
  })
);

export default function App() {
  const [show, setShow] = useState(false);
  return (
    <div>
      <button onClick={() => setShow(true)}>Open settings</button>
      {show && (
        <Suspense fallback={<p>Loading settings...</p>}>
          <Settings />
        </Suspense>
      )}
    </div>
  );
}`,
output:"Settings content appears only after clicking, with a brief loading fallback.",
exercise:"Lazy-load an admin page route so normal users never download its code.",
mistake:"Lazy-loading tiny components used immediately, adding network round trips that slow the first screen.",
interview:{q:"What does React.lazy do?",a:"It loads a component's code on demand through dynamic import, splitting it into a separate chunk."}},

{title:"Suspense",
definition:"Suspense lets a component declare that it is waiting for something, such as a lazily loaded chunk or data in supporting libraries, and shows a fallback UI meanwhile. Wrapping parts of the tree in separate Suspense boundaries lets fast sections appear while slow ones keep loading. The fallback should match the final layout size to avoid jumps.",
points:["Shows fallback while children load","Boundaries can nest for granular loading","Fallbacks should reserve layout space","Works with lazy components and data libraries"],
code:`import { lazy, Suspense } from "react";

const Chart = lazy(() =>
  new Promise((resolve) =>
    setTimeout(
      () => resolve({ default: () => <p>Sales chart ready</p> }),
      1200
    )
  )
);

export default function App() {
  return (
    <div>
      <h2>Dashboard</h2>
      <Suspense fallback={<p>Loading chart...</p>}>
        <Chart />
      </Suspense>
      <p>Other content shows immediately.</p>
    </div>
  );
}`,
output:"The heading and text show at once; the chart replaces its fallback after about a second.",
exercise:"Add separate Suspense boundaries around two lazy widgets with different fallbacks.",
mistake:"Wrapping the entire app in one Suspense boundary so one slow widget blanks the whole page.",
interview:{q:"What is Suspense used for?",a:"Displaying fallback UI while lazy components or supported data are still loading."}},

{title:"Error boundaries",
definition:"An error boundary is a component that catches rendering errors in its children and shows a fallback UI instead of crashing the whole app. Boundaries are still written as class components using getDerivedStateFromError and componentDidCatch, or via the react-error-boundary package. Place them around major sections so one broken widget does not take down the page.",
points:["Catches render errors in children","Shows fallback UI with a retry option","Log errors for monitoring","Does not catch event handler errors"],
code:`import React, { useState } from "react";

class ErrorBoundary extends React.Component {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return <p>Something went wrong here.</p>;
    return this.props.children;
  }
}

function BuggyWidget() {
  const [crash, setCrash] = useState(false);
  if (crash) throw new Error("Widget crashed");
  return <button onClick={() => setCrash(true)}>Crash widget</button>;
}

export default function App() {
  return (
    <div>
      <h2>Dashboard stays alive</h2>
      <ErrorBoundary>
        <BuggyWidget />
      </ErrorBoundary>
    </div>
  );
}`,
output:"Crashing the widget shows the fallback message while the heading remains.",
exercise:"Add a reset button to the boundary that clears the error and retries rendering.",
mistake:"Expecting error boundaries to catch errors inside click handlers or async code; those need try/catch.",
interview:{q:"What do error boundaries catch?",a:"Errors thrown during rendering, lifecycle methods and constructors of child components."}},

{title:"Code splitting",
definition:"Code splitting breaks the JavaScript bundle into smaller chunks that load on demand, so the first page load downloads only what it needs. Route-based splitting with React.lazy is the standard approach, and heavy libraries like charting tools can be split behind the pages that use them. Smaller initial bundles mean faster startup, especially on mobile networks.",
points:["Split by route first","Dynamic import creates separate chunks","Keep heavy libraries off the home page","Check chunk sizes in the build output"],
code:`import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

// Each page becomes its own chunk in the production build.
const Home = lazy(() => Promise.resolve({ default: () => <p>Home page</p> }));
const Reports = lazy(() => Promise.resolve({ default: () => <p>Reports page</p> }));

export default function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> | <Link to="/reports">Reports</Link>
      </nav>
      <Suspense fallback={<p>Loading page...</p>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/reports" element={<Reports />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}`,
output:"Each page loads as a separate chunk when first visited.",
exercise:"Split a settings page and a reports page out of your main bundle with lazy imports.",
mistake:"Importing a huge library at the top of App when only one rarely visited page needs it.",
interview:{q:"Why split code by route?",a:"Users download only the current page's code first, so initial load is much faster."}},

{title:"Memoization",
definition:"Memoization caches previous results so repeated work is skipped: React.memo caches a component's rendered output, useMemo caches a computed value, and useCallback caches a function. It helps when props are stable and rendering or computing is expensive. Incorrect dependency arrays are the main risk, producing stale values that are hard to debug.",
points:["React.memo caches component output","useMemo caches values, useCallback functions","Dependencies must list everything used","Apply where measurement shows benefit"],
code:`import { memo, useMemo, useState } from "react";

const Result = memo(function Result({ total }) {
  console.log("Result rendered");
  return <p>Total marks: {total}</p>;
});

export default function App() {
  const [marks] = useState([80, 90, 70, 85]);
  const [clicks, setClicks] = useState(0);
  const total = useMemo(() => marks.reduce((sum, m) => sum + m, 0), [marks]);
  return (
    <div>
      <button onClick={() => setClicks(clicks + 1)}>Clicks: {clicks}</button>
      <Result total={total} />
    </div>
  );
}`,
output:"Clicking re-renders App but the memoised Result and total are reused.",
exercise:"Memoize a filtered product list and confirm it does not recompute on unrelated state changes.",
mistake:"Leaving a used variable out of the dependency array, so the memoised value goes stale.",
interview:{q:"What is memoization in React?",a:"Caching rendered output, values or functions so unchanged inputs skip repeated work."}}
]},
{title:"Module 8: Professional React Development",
assignment:"Convert a small JavaScript React app to TypeScript, style it with Tailwind, add one accessible form, write two React Testing Library tests, and produce a production build.",
test:[
{q:"TypeScript mainly adds what to JavaScript?",options:["Static types","New HTML tags","Faster CSS","Database access"],answer:0},
{q:"React Testing Library encourages testing what?",options:["Internal state","User-visible behaviour","File names","CSS classes only"],answer:1},
{q:"Which command creates a production build in Vite?",options:["npm run dev","npm run build","npm start","npm test"],answer:1}],
topics:[
{title:"TypeScript with React",
definition:"TypeScript adds static types to JavaScript so mistakes like passing a string where a number belongs are caught while writing code, not in production. In React you type props with interfaces, state with generics such as useState<number>, and events with types like React.ChangeEvent. Create a typed project with the react-ts Vite template.",
points:["Type props with interfaces or type aliases","Generics type state: useState<string[]>([])","Editor autocomplete improves with types","Errors surface at compile time"],
code:`// App.tsx - TypeScript with React
import { useState } from "react";

interface StudentProps {
  name: string;
  marks: number;
}

function Student({ name, marks }: StudentProps) {
  return <p>{name} scored {marks}.</p>;
}

export default function App() {
  const [count, setCount] = useState<number>(0);
  return (
    <div>
      <Student name="Asha" marks={92} />
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>
    </div>
  );
}`,
output:"The student line renders and TypeScript would flag marks passed as a string.",
exercise:"Convert a props-based component to TypeScript with an interface and optional props.",
mistake:"Using the any type everywhere, which removes the safety TypeScript is meant to provide.",
interview:{q:"Why use TypeScript with React?",a:"Typed props and state catch errors early and make large codebases easier to refactor."}},

{title:"Component architecture",
definition:"Good component architecture separates presentational components, which only display props, from container logic that fetches data and manages state. Folders group components, pages, hooks, services and utilities so any file is easy to find. Consistent naming and one component per file keep a growing codebase navigable for the whole team.",
points:["Separate UI components from data logic","Organise folders by feature or type","One component per file, clear names","Shared logic goes into custom Hooks"],
code:`// Suggested structure:
// src/
//   components/  Button.jsx, Card.jsx
//   pages/       Home.jsx, Dashboard.jsx
//   hooks/       useFetch.js
//   services/    api.js
//   utils/       formatDate.js

function Button({ label, onClick }) {
  return <button onClick={onClick}>{label}</button>;
}

export default function App() {
  return <Button label="Save changes" onClick={() => alert("Saved")} />;
}`,
output:"A reusable button rendered from a presentational component.",
exercise:"Reorganise a messy project into components, pages and hooks folders without breaking imports.",
mistake:"Mixing API calls, business rules and markup in one giant component file.",
interview:{q:"What makes React architecture scalable?",a:"Clear separation of UI, state and services, consistent folders, and small single-purpose components."}},

{title:"Reusable UI systems",
definition:"A reusable UI system, or design system, is a library of shared components like buttons, inputs, modals and cards with consistent spacing, colours and behaviour. Building screens from these primitives keeps the product visually consistent and speeds up new features. Variants are controlled through props such as size and tone instead of one-off styles.",
points:["Shared primitives: Button, Input, Modal, Card","Consistent colours, spacing and typography","Variants through props, not copy-paste","Document usage for the team"],
code:`function Input({ label, error, ...props }) {
  return (
    <label style={{ display: "block", marginBottom: 12 }}>
      {label}
      <input {...props} style={{ display: "block", width: "100%" }} />
      {error && <span style={{ color: "red" }}>{error}</span>}
    </label>
  );
}

export default function App() {
  return (
    <form>
      <Input label="Email" type="email" placeholder="you@example.com" />
      <Input label="Password" type="password" error="Password is required" />
    </form>
  );
}`,
output:"Two consistently styled labelled inputs, one showing an error message.",
exercise:"Build Button, Input and Card primitives and assemble a login page from them.",
mistake:"Creating a slightly different button style on every page instead of extending the shared component.",
interview:{q:"What is a design system?",a:"A shared set of reusable components and style rules that keep an interface consistent."}},

{title:"Tailwind CSS integration",
definition:"Tailwind CSS is a utility-first framework where you style elements by composing small classes like flex, p-4 and text-lg directly in JSX. It is integrated with Vite through its plugin or PostCSS setup, and unused classes are removed from the production CSS. Responsive and state variants such as md:flex and hover:bg-blue-600 handle breakpoints and interactions inline.",
points:["Style with utility classes in JSX","Responsive prefixes like md: and lg:","Hover and focus variants built in","Production CSS keeps only used classes"],
code:`// After installing Tailwind, classes work directly in JSX.
export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl shadow-md w-80">
        <h2 className="text-xl font-bold mb-2">React Course</h2>
        <p className="text-gray-600 mb-4">Learn components and Hooks.</p>
        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Start Learning
        </button>
      </div>
    </div>
  );
}`,
output:"A centred white card with heading, text and a blue button that darkens on hover.",
exercise:"Recreate a profile card using only Tailwind utility classes, responsive on mobile.",
mistake:"Writing long repeated class strings everywhere instead of extracting a component for repeated patterns.",
interview:{q:"What is utility-first CSS?",a:"Styling by composing small single-purpose classes in markup instead of writing custom CSS rules."}},

{title:"Form libraries",
definition:"Form libraries such as React Hook Form and Formik handle field registration, validation, error display and submission state so you write less repetitive form code. React Hook Form is popular for performance because it uses uncontrolled inputs with refs and re-renders minimally. Schema validators like Zod or Yup plug in to declare validation rules in one place.",
points:["Libraries manage values, errors and submission","React Hook Form minimises re-renders","Schema validation with Zod or Yup","Less boilerplate for large forms"],
code:`// npm install react-hook-form
import { useForm } from "react-hook-form";

export default function App() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const onSubmit = (data) => alert("Welcome " + data.name);
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("name", { required: "Name is required" })} placeholder="Name" />
      {errors.name && <p style={{ color: "red" }}>{errors.name.message}</p>}
      <input {...register("email", { required: "Email is required" })} placeholder="Email" />
      {errors.email && <p style={{ color: "red" }}>{errors.email.message}</p>}
      <button type="submit">Register</button>
    </form>
  );
}`,
output:"Submitting empty fields shows validation errors; valid data shows the welcome alert.",
exercise:"Rebuild a registration form with React Hook Form including a minimum password length rule.",
mistake:"Hand-writing validation state for a 20-field form when a library would handle it reliably.",
interview:{q:"Why use a form library?",a:"It standardises validation, errors and submission handling and reduces repetitive form code."}},

{title:"Testing with React Testing Library",
definition:"React Testing Library tests components the way users experience them: render the component, query elements by visible text or role, fire events, and assert what appears on screen. It deliberately avoids testing internal state or implementation details, so tests survive refactors. Vitest or Jest runs the tests, with user-event simulating realistic interactions.",
points:["Query by role and visible text","Simulate clicks and typing like a user","Assert on screen output, not internals","Run with Vitest or Jest"],
code:`// Counter.test.jsx
import { render, screen, fireEvent } from "@testing-library/react";
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>Count: {count}</button>;
}

// Test:
// test("increments on click", () => {
//   render(<Counter />);
//   fireEvent.click(screen.getByRole("button"));
//   expect(screen.getByText("Count: 1")).toBeInTheDocument();
// });

export default function App() {
  return <Counter />;
}`,
output:"The test passes because clicking updates the visible count to 1.",
exercise:"Write a test that types into a search box and checks the filtered result appears.",
mistake:"Selecting elements by CSS class or component internals, making tests break on harmless refactors.",
interview:{q:"What is the philosophy of React Testing Library?",a:"Test behaviour as users see it, querying by role and text rather than implementation details."}},

{title:"Accessibility",
definition:"Accessibility means everyone, including keyboard and screen-reader users, can use your interface. In React this means semantic HTML first, labels connected to inputs, alt text on images, visible focus states, and ARIA attributes only when native elements cannot express the behaviour. Sufficient colour contrast and full keyboard operability are baseline requirements, not extras.",
points:["Use semantic elements: button, nav, main","Label every input with htmlFor and id","Alt text for meaningful images","Ensure keyboard focus is visible"],
code:`import { useState } from "react";

export default function App() {
  const [open, setOpen] = useState(false);
  return (
    <main>
      <label htmlFor="email">Email address</label>
      <input id="email" type="email" />
      <button aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? "Hide" : "Show"} help
      </button>
      {open && <p role="note">We never share your email.</p>}
    </main>
  );
}`,
output:"A labelled email field and a toggle button that announces its expanded state.",
exercise:"Audit a page with only the keyboard and fix anything unreachable or unlabelled.",
mistake:"Using a clickable div instead of a button, which keyboard and screen-reader users cannot operate.",
interview:{q:"Name three React accessibility basics.",a:"Semantic HTML, labelled form fields, alt text, visible focus and sufficient contrast."}},

{title:"SEO basics",
definition:"Search engines index content more reliably when pages have unique titles, meta descriptions, semantic headings and meaningful URLs. Client-rendered React apps can be harder to crawl, so production sites often add server-side rendering or static generation with frameworks like Next.js, plus a sitemap and Open Graph tags for sharing. Fast loading and mobile-friendly layout also affect ranking.",
points:["Unique title and meta description per page","Semantic headings and clean URLs","SSR or SSG helps crawlers see content","Open Graph tags improve link previews"],
code:`import { useEffect } from "react";

export default function App() {
  useEffect(() => {
    document.title = "React Course - ClickCodeCrack";
    const meta = document.querySelector("meta[name='description']");
    if (meta) meta.setAttribute("content", "Learn React with projects and exercises.");
  }, []);
  return (
    <main>
      <h1>React Course</h1>
      <p>Learn components, Hooks and routing step by step.</p>
    </main>
  );
}`,
output:"The browser tab shows the course title and the page has one clear main heading.",
exercise:"Add unique titles and meta descriptions to three pages of your app.",
mistake:"Using many h1 headings and generic titles like 'Home' on every page.",
interview:{q:"Why is SEO harder for client-rendered React?",a:"Crawlers may see an empty shell before JavaScript runs, so SSR or prerendering helps them index real content."}},

{title:"Security",
definition:"Frontend security focuses on preventing cross-site scripting, handling tokens carefully, and never trusting user input. React escapes values rendered in JSX by default, but dangerouslySetInnerHTML bypasses that protection and must only receive sanitised HTML. Secrets never belong in frontend code, and the backend must authorise every request regardless of what the UI hides.",
points:["React escapes JSX values by default","Avoid dangerouslySetInnerHTML or sanitise first","No secret keys in frontend code or env","Backend must enforce authorisation"],
code:`import { useState } from "react";

export default function App() {
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);
  const add = () => {
    setComments([...comments, comment]);
    setComment("");
  };
  return (
    <div>
      <input value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Write a comment" />
      <button onClick={add}>Post</button>
      <ul>
        {comments.map((text, index) => (
          <li key={index}>{text}</li>
        ))}
      </ul>
    </div>
  );
}`,
output:"Comments render as plain text, so typed script tags are shown, not executed.",
exercise:"Find any dangerouslySetInnerHTML usage in a project and replace it with safe rendering or sanitisation.",
mistake:"Hiding an admin button in the UI and assuming the admin API is therefore protected.",
interview:{q:"How does React help prevent XSS?",a:"It escapes values interpolated in JSX so user input is rendered as text, not markup."}},

{title:"Production Build",
definition:"A production build converts your development code into optimised files that are ready for real users. Running npm run build with Vite bundles and minifies JavaScript and CSS, removes unused code through tree shaking, and adds hashed file names for safe caching. The output goes into the dist folder as plain static files. You should preview this build locally with npm run preview to catch problems before deploying.",
points:["Command: npm run build creates the dist folder","Code is minified and unused parts are removed","Hashed asset names allow long-term browser caching","Environment variables must start with VITE_ in Vite","Test the build locally with npm run preview"],
code:`// Terminal commands for a Vite React app:
//   npm run build      -> creates optimised dist/ folder
//   npm run preview    -> serves the production build locally
//
// dist/
//   index.html
//   assets/index-a1b2c3.js    (minified, hashed name)
//   assets/index-d4e5f6.css
//
// .env file example (only VITE_ variables reach the browser):
//   VITE_API_URL=https://api.example.com

export default function App() {
  return <h1>API: {import.meta.env.VITE_API_URL}</h1>;
}`,
output:"The build finishes with a dist folder of minified hashed files, and the preview serves the production version locally.",
exercise:"Run npm run build on your project, compare the dist file sizes with your source, and preview the build.",
mistake:"Deploying the development server or committing the dist folder to Git, instead of letting the host build from source.",
interview:{q:"What does a production build do?",a:"It bundles, minifies and optimises the code into static files in dist that load fast and cache safely in browsers."}},

{title:"Deployment",
definition:"Deployment means publishing your built application on a hosting platform so anyone can open it through a public URL. Platforms like Vercel and Netlify connect to your GitHub repository, run the build automatically on every push, and serve the dist folder over HTTPS. For React Router apps, a rewrite rule must send all routes to index.html, otherwise refreshing a sub-page returns a 404 error. Environment variables are set in the platform dashboard, never committed to the repository.",
points:["Connect the GitHub repo to Vercel or Netlify","Build command: npm run build, output: dist","SPA rewrite sends all routes to index.html","Set environment variables in the host dashboard","Every git push triggers an automatic redeploy"],
code:`// vercel.json in the project root (fixes React Router refresh 404):
// {
//   "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
// }
//
// Netlify alternative: create public/_redirects with one line:
//   /*  /index.html  200
//
// Deployment steps:
// 1. Push code to GitHub
// 2. Import the repo in Vercel or Netlify
// 3. Build command: npm run build   Output folder: dist
// 4. Add environment variables in the dashboard
// 5. Deploy and open the live URL

export default function App() {
  return <h1>Live on the internet</h1>;
}`,
output:"The site opens on a public HTTPS URL, and refreshing any route loads correctly instead of showing 404.",
exercise:"Deploy one of your React projects to Vercel, open a sub-route directly, refresh it and confirm it still loads.",
mistake:"Forgetting the SPA rewrite rule, so the home page works but refreshing /dashboard gives a 404 error.",
interview:{q:"Why do deployed React Router apps need a rewrite rule?",a:"The server has no real file for client routes, so all paths must be rewritten to index.html where React Router takes over."}}
]},
{title:"Module 9: Industry-Level Projects",
assignment:"Choose one project from this module, build it end to end with routing, API or local data, responsive design and a README, then deploy it and share the live link.",
test:[
{q:"A portfolio project should mainly demonstrate what?",options:["Only animations","Skills through real projects and contact details","Hidden code","Database size"],answer:1},
{q:"An admin dashboard typically includes what?",options:["Only a login page","Stats, tables and management actions","A game","Offline mode only"],answer:1},
{q:"Before deploying a project you should do what?",options:["Remove all components","Run the production build and test it","Delete package.json","Disable routing"],answer:1}],
topics:[
{title:"Personal portfolio",
definition:"Build a personal portfolio website that presents your profile, skills, projects and contact details in a polished single page application. Features include a hero section, project cards with live links, a skills grid, a working contact form and smooth section navigation. It proves component design, responsive layout and deployment skills to recruiters.",
points:["Sections: hero, about, skills, projects, contact","Project cards link to live demos and code","Responsive layout for mobile and desktop","Deploy with a custom title and meta tags"],
code:`// Folder structure:
// src/
//   components/ Navbar.jsx, Hero.jsx, ProjectCard.jsx, Footer.jsx
//   pages/      Home.jsx, Contact.jsx
//   data/       projects.js
//   App.jsx

function ProjectCard({ title, description, link }) {
  return (
    <article>
      <h3>{title}</h3>
      <p>{description}</p>
      <a href={link} target="_blank" rel="noreferrer">View project</a>
    </article>
  );
}

export default function App() {
  return (
    <main>
      <h1>My Portfolio</h1>
      <ProjectCard title="React Course App" description="Lessons with progress tracking." link="https://example.com" />
    </main>
  );
}`,
output:"A portfolio heading with a project card linking to the live demo.",
exercise:"Step 1: create the folder structure. Step 2: build Navbar and Hero. Step 3: render project cards from a data file. Step 4: add a contact form with validation. Step 5: deploy and test on mobile.",
mistake:"Listing skills with no project evidence; recruiters trust working demos more than keyword lists.",
interview:{q:"What should a developer portfolio contain?",a:"A clear profile, real projects with live links, skills, and an easy way to contact you."}},

{title:"Admin dashboard",
definition:"Build an admin dashboard for managing a business: stat cards for totals, data tables with search and pagination, charts, and add or edit forms behind a protected login. Features include a sidebar layout with nested routes, role-based access, and CRUD operations against an API. It demonstrates state management, tables and professional layout skills.",
points:["Sidebar layout with nested routes","Stat cards, charts and data tables","Search, sort and pagination on tables","Protected routes with role checks"],
code:`// Folder structure:
// src/
//   components/ Sidebar.jsx, StatCard.jsx, DataTable.jsx
//   pages/      Overview.jsx, Users.jsx, Settings.jsx
//   services/   api.js
//   App.jsx

function StatCard({ label, value }) {
  return (
    <section>
      <h3>{label}</h3>
      <p>{value}</p>
    </section>
  );
}

export default function App() {
  return (
    <main>
      <h1>Admin Dashboard</h1>
      <StatCard label="Total Users" value="1,240" />
      <StatCard label="Orders Today" value="86" />
    </main>
  );
}`,
output:"A dashboard heading with user and order stat cards.",
exercise:"Step 1: build the sidebar layout with nested routes. Step 2: add stat cards. Step 3: create a users table with search. Step 4: add edit and delete actions. Step 5: protect the dashboard behind login.",
mistake:"Loading thousands of table rows at once instead of paginating or virtualising the list.",
interview:{q:"What are the core parts of an admin dashboard?",a:"Authenticated layout, summary stats, searchable data tables and CRUD management screens."}},

{title:"E-commerce frontend",
definition:"Build an e-commerce frontend with a product listing, category filters, product detail pages, a cart and a checkout form. Features include search, sorting, quantity controls, cart totals stored in global state, and order confirmation. It combines routing, state management and form handling exactly like real shopping sites.",
points:["Product grid with filters and search","Dynamic product detail routes","Cart with quantities and totals","Checkout form with validation"],
code:`// Folder structure:
// src/
//   components/ ProductCard.jsx, CartDrawer.jsx, Navbar.jsx
//   pages/      Home.jsx, ProductDetail.jsx, Checkout.jsx
//   store/      cartStore.js
//   App.jsx

import { useState } from "react";

export default function App() {
  const [cart, setCart] = useState([]);
  const add = (name) => setCart([...cart, name]);
  return (
    <main>
      <h1>Shop</h1>
      <p>Cart items: {cart.length}</p>
      <button onClick={() => add("Headphones")}>Add Headphones</button>
      <button onClick={() => add("Keyboard")}>Add Keyboard</button>
    </main>
  );
}`,
output:"Adding products increases the cart count in the header area.",
exercise:"Step 1: render products from data. Step 2: add category filters. Step 3: build product detail pages. Step 4: implement cart with totals. Step 5: add checkout validation and confirmation.",
mistake:"Storing cart totals as separate state that drifts from the items; always derive totals from the cart.",
interview:{q:"How should cart state be managed?",a:"In global state or context with derived totals computed from items, quantities and prices."}},

{title:"Student management system",
definition:"Build a student management system where an admin can add, edit, delete and search student records with course and marks information. Features include a validated student form, a sortable table, filters by course, and summary statistics like average marks. Data can start in local state or localStorage and later connect to a REST API.",
points:["CRUD operations on student records","Search and filter by course","Validated add and edit forms","Summary stats like average marks"],
code:`// Folder structure:
// src/
//   components/ StudentForm.jsx, StudentTable.jsx, SearchBar.jsx
//   pages/      Students.jsx, AddStudent.jsx
//   services/   studentApi.js
//   App.jsx

import { useState } from "react";

export default function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Asha", course: "MCA", marks: 92 },
    { id: 2, name: "Rohan", course: "BCA", marks: 85 },
  ]);
  const average = students.reduce((sum, s) => sum + s.marks, 0) / students.length;
  return (
    <main>
      <h1>Students</h1>
      <p>Average marks: {average}</p>
      <ul>
        {students.map((s) => (
          <li key={s.id}>{s.name} - {s.course} - {s.marks}</li>
        ))}
      </ul>
    </main>
  );
}`,
output:"A student list with the average marks calculated from the data.",
exercise:"Step 1: design the student data model. Step 2: build the table. Step 3: add the validated form. Step 4: implement edit and delete. Step 5: add search, filters and stats.",
mistake:"Using array indexes as student ids, which breaks edit and delete after sorting or filtering.",
interview:{q:"What features define a management system project?",a:"CRUD operations, search and filtering, validated forms and summary reporting over records."}},

{title:"Authentication system",
definition:"Build a complete authentication system with registration, login, logout, protected pages and a user profile, integrating a backend API that returns JWT tokens. Features include form validation, error handling for wrong credentials, token storage, and navigation that changes with login state. It is the foundation almost every real application needs.",
points:["Register, login and logout flows","JWT token storage and Authorization header","Protected routes and profile page","Clear errors for failed logins"],
code:`// Folder structure:
// src/
//   context/    AuthContext.jsx
//   components/ ProtectedRoute.jsx, Navbar.jsx
//   pages/      Login.jsx, Register.jsx, Profile.jsx
//   services/   authApi.js
//   App.jsx

import { useState } from "react";

export default function App() {
  const [user, setUser] = useState(null);
  return (
    <main>
      <h1>Auth System</h1>
      {user ? (
        <div>
          <p>Welcome, {user}</p>
          <button onClick={() => setUser(null)}>Log out</button>
        </div>
      ) : (
        <button onClick={() => setUser("Asha")}>Log in</button>
      )}
    </main>
  );
}`,
output:"The UI switches between login and a personalised welcome with logout.",
exercise:"Step 1: build login and register forms. Step 2: connect the auth API. Step 3: store the token and user in context. Step 4: protect private routes. Step 5: handle expiry and logout.",
mistake:"Keeping users 'logged in' only in state so a page refresh logs them out unexpectedly.",
interview:{q:"What does a complete auth system include?",a:"Registration, login, token handling, protected routes, profile and secure logout."}},

{title:"Social media dashboard",
definition:"Build a social media dashboard showing a profile, a feed of posts, like and comment interactions, and follower statistics. Features include creating posts, liking with instant feedback, follow or unfollow toggles, and tabs for posts, followers and following. It practices list rendering, optimistic updates and rich interactive state.",
points:["Feed with posts, likes and comments","Create post composer","Follow and unfollow toggles","Profile stats and tabbed views"],
code:`// Folder structure:
// src/
//   components/ PostCard.jsx, Composer.jsx, ProfileHeader.jsx
//   pages/      Feed.jsx, Profile.jsx, Explore.jsx
//   services/   socialApi.js
//   App.jsx

import { useState } from "react";

export default function App() {
  const [posts, setPosts] = useState([
    { id: 1, author: "Asha", text: "Finished my React project!", likes: 12 },
  ]);
  const like = (id) =>
    setPosts(posts.map((p) => (p.id === id ? { ...p, likes: p.likes + 1 } : p)));
  return (
    <main>
      <h1>Feed</h1>
      {posts.map((post) => (
        <article key={post.id}>
          <strong>{post.author}</strong>
          <p>{post.text}</p>
          <button onClick={() => like(post.id)}>Like ({post.likes})</button>
        </article>
      ))}
    </main>
  );
}`,
output:"A feed post whose like count increases when clicked.",
exercise:"Step 1: build the post card. Step 2: add the composer. Step 3: implement likes and comments. Step 4: add profile tabs. Step 5: connect the API with loading states.",
mistake:"Mutating post objects directly when liking instead of creating updated copies for React to detect.",
interview:{q:"What is an optimistic update?",a:"Updating the UI immediately before the server confirms, then rolling back if the request fails."}},

{title:"REST API-based application",
definition:"Build an application powered entirely by a REST API, such as a movie explorer, weather app or recipe finder, with search, detail pages and favourites. Features include loading skeletons, error handling with retry, pagination, and caching recent results. It proves you can integrate real backend data into a polished interface.",
points:["Search with debounced API calls","Detail pages via dynamic routes","Loading, error and empty states","Favourites saved locally"],
code:`// Folder structure:
// src/
//   components/ SearchBar.jsx, MovieCard.jsx, Skeleton.jsx
//   pages/      Home.jsx, MovieDetail.jsx, Favourites.jsx
//   services/   movieApi.js
//   hooks/      useFetch.js
//   App.jsx

import { useEffect, useState } from "react";

export default function App() {
  const [movies, setMovies] = useState([]);
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((data) => setMovies(data.slice(0, 3)));
  }, []);
  return (
    <main>
      <h1>Explore</h1>
      <ul>
        {movies.map((movie) => (
          <li key={movie.id}>{movie.title}</li>
        ))}
      </ul>
    </main>
  );
}`,
output:"Items loaded from the API listed on the explore page.",
exercise:"Step 1: choose a public API and study its responses. Step 2: build search and list views. Step 3: add detail pages. Step 4: handle loading and errors. Step 5: add favourites with localStorage.",
mistake:"Ignoring rate limits and error responses, so the app breaks silently when the API is unavailable.",
interview:{q:"What states must an API-driven app handle?",a:"Loading, success, empty results and error with a retry path."}},

{title:"Complete responsive web application",
definition:"Build a complete responsive web application that combines everything: routing, authentication, API data, global state, forms, and a layout that adapts from mobile to desktop. Features include a collapsible mobile menu, responsive grids, dark mode, accessibility checks and a production deployment. This capstone mirrors how professional React products are actually shipped.",
points:["Responsive layout with mobile navigation","Routing, auth, API and global state combined","Dark mode and accessibility pass","Production build deployed publicly"],
code:`// Folder structure:
// src/
//   components/ Navbar.jsx, Sidebar.jsx, Card.jsx
//   pages/      Home.jsx, Dashboard.jsx, Profile.jsx
//   context/    AuthContext.jsx, ThemeContext.jsx
//   services/   api.js
//   hooks/      useFetch.js, useMediaQuery.js
//   App.jsx

import { useState } from "react";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(false);
  return (
    <div style={{ background: dark ? "#111" : "#fff", color: dark ? "#fff" : "#111", minHeight: "100vh" }}>
      <header>
        <button onClick={() => setMenuOpen(!menuOpen)}>Menu</button>
        <button onClick={() => setDark(!dark)}>Toggle theme</button>
      </header>
      {menuOpen && <nav>Home | Dashboard | Profile</nav>}
      <main>
        <h1>Complete Responsive App</h1>
        <p>Works on mobile, tablet and desktop.</p>
      </main>
    </div>
  );
}`,
output:"A responsive shell with a toggleable menu and dark mode switch.",
exercise:"Step 1: plan pages and data flow. Step 2: build responsive layout and navigation. Step 3: add auth and API features. Step 4: polish accessibility and dark mode. Step 5: build, deploy and test on real devices.",
mistake:"Designing only for desktop and checking mobile at the end, when layout fixes become expensive.",
interview:{q:"What makes a project industry-level?",a:"Complete features, responsive and accessible UI, clean architecture, error handling and a live deployment."}}
]}
];
