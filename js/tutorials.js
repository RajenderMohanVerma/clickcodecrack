/* ClickCodeCrack Tutorials & Notes data — original syllabus and notes for 10 domains. */
window.CCC_TUTORIALS = [
  {
    "color": "#e34f26",
    "desc": "HTML is the skeleton of every web page. Learn how to structure content with headings, links, images, forms and semantic tags that browsers and search engines understand.",
    "icon": "🌐",
    "id": "html",
    "name": "HTML",
    "topics": [
      {
        "code": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>My First Page</title>\n</head>\n<body>\n  <h1>Hello, World!</h1>\n  <p>This is my first web page.</p>\n</body>\n</html>",
        "definition": "Every HTML page starts with a doctype declaration, followed by an html element that contains a head and a body. The head holds information about the page, like its title and character set, while the body holds everything the visitor actually sees.",
        "points": [
          "<!DOCTYPE html> tells the browser to render the page in standards mode, not old quirks mode.",
          "The lang attribute on <html>, such as lang=\"en\", helps screen readers pronounce words correctly.",
          "<meta charset=\"UTF-8\"> lets the page display Hindi, emojis and special symbols without breaking.",
          "The <title> appears in the browser tab and as the clickable headline in search results.",
          "Tags usually come in pairs: an opening tag, the content, and a closing tag with a slash.",
          "Indentation does not change how a page looks, but it makes nested elements easy to read and debug."
        ],
        "title": "HTML Document Structure",
        "tryTemplate": "hello"
      },
      {
        "code": "<h1>Learning Web Development</h1>\n<h2>Why HTML Matters</h2>\n<p>HTML gives <strong>structure</strong> to content and\n<em>meaning</em> to every heading and paragraph.</p>\n<blockquote>First, solve the problem. Then, write the code.</blockquote>\n<p>Press <code>Ctrl + S</code> to save your file.</p>",
        "definition": "Headings from h1 to h6 divide a page into sections, with h1 being the most important title and h6 the smallest sub-heading. Paragraphs, emphasis tags and line breaks shape how plain text is grouped and highlighted for the reader.",
        "points": [
          "Use only one h1 per page for the main topic, then h2 and h3 in order without skipping levels.",
          "A <p> element creates a paragraph with space above and below it automatically.",
          "<strong> marks important text and usually shows bold, while <em> marks stressed text and shows italic.",
          "<br> forces a line break inside an address or poem, but it should not be used to create empty space.",
          "<blockquote> is for a quoted passage, and <q> is for a short quote inside a sentence.",
          "Use <code> for inline code, <mark> to highlight text, and <small> for fine print like copyright lines."
        ],
        "title": "Headings, Paragraphs and Text Formatting",
        "tryTemplate": "hello"
      },
      {
        "code": "<nav>\n  <a href=\"index.html\">Home</a>\n  <a href=\"#courses\">Courses</a>\n  <a href=\"https://developer.mozilla.org\" target=\"_blank\" rel=\"noopener\">MDN Docs</a>\n  <a href=\"mailto:hello@clickcodecrack.in\">Email Us</a>\n</nav>\n<section id=\"courses\">\n  <h2>Our Courses</h2>\n</section>",
        "definition": "The anchor tag <a> turns text or an image into a clickable link using its href attribute. Links can point to another website, another page of your own site, a section on the same page, or even an email address.",
        "points": [
          "href holds the destination: a full URL for external sites or a file name like about.html for your own pages.",
          "target=\"_blank\" opens the link in a new tab; add rel=\"noopener\" so the new page cannot control your tab.",
          "An id link such as href=\"#contact\" jumps to the element with id=\"contact\" on the same page.",
          "mailto:you@example.com opens the visitor's mail app, and tel:+919999999999 starts a phone call on mobile.",
          "Write descriptive link text like 'Read the CSS guide' instead of 'click here' for accessibility and SEO.",
          "A download attribute on a link suggests the browser save the file instead of opening it."
        ],
        "title": "Links and Navigation",
        "tryTemplate": "hello"
      },
      {
        "code": "<figure>\n  <img src=\"team.jpg\" alt=\"Our team celebrating the product launch\"\n       width=\"800\" height=\"450\" loading=\"lazy\">\n  <figcaption>Launch day at the ClickCodeCrack office.</figcaption>\n</figure>",
        "definition": "The img tag embeds a picture using its src attribute for the file path and alt attribute for a text description. Wrapping an image in a figure element lets you attach a visible caption that belongs to that image.",
        "points": [
          "alt text is read aloud by screen readers and shown if the image fails to load, so describe the picture briefly.",
          "Set width and height attributes so the browser reserves space and the page does not jump while loading.",
          "loading=\"lazy\" delays off-screen images until the user scrolls near them, making the first load faster.",
          "Use JPG for photos, PNG for graphics with transparency, SVG for logos and icons, and WebP for smaller modern files.",
          "srcset lets the browser pick a smaller image on a phone and a sharper one on a large screen.",
          "<figure> with <figcaption> keeps a diagram and its caption together as one meaningful unit."
        ],
        "title": "Images and the Figure Element",
        "tryTemplate": "hello"
      },
      {
        "code": "<h2>Steps to Publish a Page</h2>\n<ol>\n  <li>Write the HTML file</li>\n  <li>Test it in the browser</li>\n  <li>Upload it to hosting</li>\n</ol>\n<h2>Glossary</h2>\n<dl>\n  <dt>HTML</dt>\n  <dd>The markup language that structures web pages.</dd>\n</dl>",
        "definition": "HTML has three list types: unordered lists for items in no particular order, ordered lists for steps or rankings, and description lists for term-and-meaning pairs. Each item lives inside an li element, and lists can be nested inside other lists.",
        "points": [
          "<ul> shows bullet points and suits menus, features and shopping-style collections.",
          "<ol> numbers its items automatically, which is perfect for recipes, instructions and top-10 rankings.",
          "The start attribute on <ol> changes the first number, and reversed counts down instead of up.",
          "<dl> pairs a <dt> term with one or more <dd> definitions, like a glossary or FAQ.",
          "A nested list must sit inside an <li>, not directly inside the parent <ul> or <ol>.",
          "Navigation menus are usually built as a <ul> of links, then styled with CSS to sit in a row."
        ],
        "title": "Lists: Ordered, Unordered and Description",
        "tryTemplate": "hello"
      },
      {
        "code": "<table>\n  <caption>Semester 1 Marks</caption>\n  <thead>\n    <tr><th scope=\"col\">Subject</th><th scope=\"col\">Marks</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>DBMS</td><td>86</td></tr>\n    <tr><td>Java</td><td>91</td></tr>\n  </tbody>\n  <tfoot>\n    <tr><td colspan=\"2\">Result: Pass with distinction</td></tr>\n  </tfoot>\n</table>",
        "definition": "A table arranges data in rows and columns using tr for rows, th for header cells and td for data cells. Tables are meant for genuine data like marks, prices or timetables, not for laying out a whole page.",
        "points": [
          "Group rows into <thead> for headers, <tbody> for the main data and <tfoot> for totals.",
          "scope=\"col\" or scope=\"row\" on a <th> tells screen readers which cells that header describes.",
          "colspan makes a cell stretch across several columns; rowspan stretches it down several rows.",
          "<caption> gives the table a title that assistive technology announces before the data.",
          "On small screens, wrap the table in a container with overflow-x: auto so it scrolls sideways instead of breaking the layout.",
          "Never use a table just to position a sidebar or header; CSS Flexbox and Grid do that job better."
        ],
        "title": "Tables for Tabular Data",
        "tryTemplate": "hello"
      },
      {
        "code": "<form action=\"/register\" method=\"post\">\n  <label for=\"name\">Full name</label>\n  <input id=\"name\" name=\"name\" type=\"text\" required autocomplete=\"name\">\n\n  <label for=\"email\">Email</label>\n  <input id=\"email\" name=\"email\" type=\"email\" required autocomplete=\"email\">\n\n  <label>\n    <input type=\"checkbox\" name=\"newsletter\"> Send me weekly tips\n  </label>\n\n  <button type=\"submit\">Create Account</button>\n</form>",
        "definition": "A form collects information from the visitor, such as a name, email or password, and sends it to a server or handles it with JavaScript. Choosing the right input type gives users helpful keyboards, built-in validation and clearer expectations.",
        "points": [
          "Every input needs a <label> connected by matching for and id attributes, so clicking the label focuses the field.",
          "type=\"email\", type=\"tel\", type=\"number\" and type=\"date\" bring up the correct keyboard and picker on phones.",
          "required, minlength, pattern and min/max let the browser validate entries before anything is submitted.",
          "Radio buttons sharing one name allow a single choice, while checkboxes allow many choices.",
          "A <select> dropdown saves space for long option lists, and <textarea> suits multi-line messages.",
          "Use autocomplete attributes like autocomplete=\"email\" so browsers can fill known details safely. The name attribute is the key under which each field's value is sent when the form submits."
        ],
        "title": "Forms and Input Types",
        "tryTemplate": "hello"
      },
      {
        "code": "<header>\n  <h1>ClickCodeCrack Blog</h1>\n  <nav><a href=\"/\">Home</a> <a href=\"/courses\">Courses</a></nav>\n</header>\n<main>\n  <article>\n    <h2>How Flexbox Works</h2>\n    <p>Flexbox arranges items along one direction...</p>\n  </article>\n</main>\n<footer><p>© 2026 ClickCodeCrack</p></footer>",
        "definition": "Semantic tags describe what a part of the page means, not just how it looks: header for the top banner, nav for menus, main for the primary content and footer for closing information. Meaningful markup helps search engines, screen readers and other developers understand your page.",
        "points": [
          "There should be exactly one visible <main> element holding the unique content of the page.",
          "<article> is for self-contained content like a blog post that would still make sense on its own.",
          "<section> groups related content under a heading, while <aside> holds side content like ads or related links.",
          "Replacing a pile of <div> tags with semantic tags makes the code easier to maintain months later.",
          "Screen reader users jump between landmarks like nav and main, so semantics directly improve navigation.",
          "Use <time datetime=\"2026-12-18\">18 December 2026</time> so machines can read the exact date."
        ],
        "title": "Semantic HTML",
        "tryTemplate": "hello"
      },
      {
        "code": "<video controls poster=\"lesson-cover.jpg\" width=\"640\">\n  <source src=\"lesson.mp4\" type=\"video/mp4\">\n  <track kind=\"captions\" src=\"lesson-en.vtt\" srclang=\"en\" label=\"English\">\n  Your browser does not support the video tag.\n</video>\n\n<button aria-label=\"Close dialog\">✕</button>",
        "definition": "The audio and video tags play media directly in the browser without any plugin, using source elements to offer different file formats. Accessibility means building pages that everyone can use, including people navigating by keyboard or listening through a screen reader.",
        "points": [
          "Add the controls attribute so visitors can play, pause and adjust volume themselves.",
          "A poster image on <video> shows a preview frame before playback starts.",
          "Never autoplay sound; browsers block it, and it startles visitors who did not ask for it.",
          "<track kind=\"captions\"> adds subtitles so deaf viewers and people in noisy places can follow along.",
          "Keep a logical tab order and a visible focus outline so keyboard-only users always know where they are.",
          "ARIA attributes like aria-label should fill gaps only when no native HTML element can do the job. Check colour contrast: light grey text on white may look stylish but is unreadable for many people."
        ],
        "title": "Audio, Video and Accessibility",
        "tryTemplate": "hello"
      }
    ]
  },
  {
    "color": "#1572b6",
    "desc": "CSS turns plain HTML into a polished design. Master selectors, the box model, Flexbox, Grid, responsive layouts, animations and variables to style any page with confidence.",
    "icon": "🎨",
    "id": "css",
    "name": "CSS",
    "topics": [
      {
        "code": "/* Element selector */\np { line-height: 1.6; }\n\n/* Class + pseudo-class */\n.btn:hover { background: #04aa6d; }\n\n/* Descendant selector */\nnav a { text-decoration: none; }\n\n/* Attribute selector */\ninput[type=\"email\"] { border-color: #1572b6; }",
        "definition": "A CSS selector decides which HTML elements a style rule applies to, from simple element names to classes, ids and attribute patterns. When two rules target the same element, specificity decides which one wins.",
        "points": [
          "A class selector like .card can style many elements, while an id selector like #header should match only one.",
          "Descendant selectors such as nav a style only links that sit inside a nav element.",
          "Pseudo-classes like :hover, :focus and :first-child react to state or position without extra markup.",
          "Pseudo-elements like ::before and ::after insert decorative content generated by CSS itself.",
          "Specificity order from strongest: inline styles, then ids, then classes, then element names.",
          "Avoid !important as a habit; it wins today but makes future overrides painful. Attribute selectors like input[type=\"email\"] target fields by their attributes, not just their tag."
        ],
        "title": "Selectors and Specificity",
        "tryTemplate": "portfolio"
      },
      {
        "code": "body {\n  font-family: 'Poppins', Arial, sans-serif;\n  color: #1f2937;\n  background: #f8fafc;\n}\nh1 {\n  font-size: 2.5rem;\n  letter-spacing: -0.02em;\n  color: hsl(160, 95%, 32%);\n}\np { font-size: 1rem; line-height: 1.7; }",
        "definition": "CSS controls how text looks through colour values, font families, sizes, weights and spacing. A readable page usually pairs one font for headings with another for body text and keeps a consistent colour palette.",
        "points": [
          "Colours can be written as names, hex codes like #04aa6d, rgb(), hsl() or modern oklch().",
          "font-family should list fallbacks, for example 'Poppins', Arial, sans-serif, in case the first font is missing.",
          "Use rem units for font sizes so text respects the visitor's browser font settings.",
          "line-height around 1.5 to 1.7 makes long paragraphs comfortable to read.",
          "letter-spacing slightly widens uppercase labels, while text-transform can force uppercase without retyping.",
          "text-align, text-decoration and text-shadow handle alignment, underlines and soft drop shadows on text. Load web fonts with font-display: swap so text appears immediately instead of staying invisible."
        ],
        "title": "Colors, Fonts and Text Styling",
        "tryTemplate": "portfolio"
      },
      {
        "code": "* { box-sizing: border-box; }\n\n.card {\n  width: 320px;\n  padding: 24px;\n  margin: 16px auto;\n  border: 1px solid #e5e7eb;\n  border-radius: 16px;\n  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);\n}",
        "definition": "Every element on a page is a rectangular box made of content, padding inside the border, the border itself, and margin outside it. Understanding these four layers explains almost every spacing surprise beginners meet.",
        "points": [
          "Padding adds breathing room inside the box, so the background colour extends into it.",
          "Margin pushes neighbouring elements away and stays transparent, showing whatever is behind.",
          "With box-sizing: border-box, width includes padding and border, which makes layouts far more predictable.",
          "Vertical margins between two stacked blocks collapse into the larger one instead of adding up.",
          "border-radius rounds corners; a value of 50% on a square box makes a perfect circle.",
          "box-shadow draws a soft shadow using horizontal offset, vertical offset, blur and colour. The outline property draws outside the border without taking space, which is why it suits focus rings."
        ],
        "title": "The Box Model: Margin, Border and Padding",
        "tryTemplate": "portfolio"
      },
      {
        "code": ".navbar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  padding: 12px 24px;\n}\n.navbar .search { flex: 1; max-width: 420px; }\n.navbar ul {\n  display: flex;\n  gap: 20px;\n  list-style: none;\n}",
        "definition": "Flexbox arranges items along a single row or column and distributes extra space between them. It is the right tool for navbars, button groups, centering content and any one-dimensional layout.",
        "points": [
          "display: flex on the parent turns its children into flex items laid out in a row by default.",
          "justify-content controls spacing along the main axis: flex-start, center, space-between and more.",
          "align-items aligns items on the cross axis, so align-items: center vertically centres a navbar's contents.",
          "flex-direction: column stacks items vertically, which swaps what justify and align control.",
          "gap adds even spacing between items without fiddling with margins on each child.",
          "flex-wrap: wrap lets items drop to a new line when the container gets too narrow. flex: 1 on a child makes it grow and take all leftover space, useful for a search box between a logo and a button."
        ],
        "title": "Flexbox Layout",
        "tryTemplate": "portfolio"
      },
      {
        "code": ".gallery {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 20px;\n}\n.gallery .featured {\n  grid-column: span 2;\n  grid-row: span 2;\n}",
        "definition": "CSS Grid lays out items in rows and columns at the same time, making it ideal for photo galleries, dashboards and full page layouts. You define the tracks once on the container and place items into the cells.",
        "points": [
          "grid-template-columns: repeat(3, 1fr) creates three equal columns that share the available width.",
          "The fr unit is a fraction of free space, so 2fr gets twice the room of 1fr.",
          "repeat(auto-fit, minmax(220px, 1fr)) builds a responsive gallery with no media queries at all.",
          "grid-column: span 2 makes a featured card stretch across two columns.",
          "Named areas with grid-template-areas let you sketch the layout in readable words like 'header header'.",
          "gap works in Grid exactly as in Flexbox, adding gutters between rows and columns. Use Grid for two-dimensional page structure and Flexbox for one-dimensional rows inside it."
        ],
        "title": "CSS Grid Layout",
        "tryTemplate": "portfolio"
      },
      {
        "code": ".product-card { position: relative; }\n\n.badge {\n  position: absolute;\n  top: 12px;\n  right: 12px;\n  background: #e34f26;\n  color: #fff;\n  padding: 4px 10px;\n  border-radius: 999px;\n}\n.site-header {\n  position: sticky;\n  top: 0;\n  z-index: 100;\n}",
        "definition": "The position property decides how an element is placed: static in normal flow, relative offset from itself, absolute relative to a positioned ancestor, fixed to the viewport, or sticky while scrolling. Z-index controls which overlapping element appears on top.",
        "points": [
          "position: relative on a parent makes it the anchor for absolutely positioned children like badges.",
          "top, right, bottom and left only work once position is set to something other than static.",
          "position: fixed keeps a chat button or header visible even while the page scrolls beneath it.",
          "position: sticky behaves like normal flow until it reaches a threshold, then sticks like fixed.",
          "z-index only applies to positioned elements, and higher numbers paint above lower ones.",
          "Stacking contexts mean a child's huge z-index still cannot escape above its parent's layer. Centering an absolute element is easy with top: 50%, left: 50% and transform: translate(-50%, -50%)."
        ],
        "title": "Positioning and Z-Index",
        "tryTemplate": "portfolio"
      },
      {
        "code": "/* Mobile first */\n.courses { display: grid; grid-template-columns: 1fr; gap: 16px; }\n\nh1 { font-size: clamp(1.8rem, 5vw, 3rem); }\n\n@media (min-width: 768px) {\n  .courses { grid-template-columns: repeat(2, 1fr); }\n}\n@media (min-width: 1024px) {\n  .courses { grid-template-columns: repeat(3, 1fr); }\n}",
        "definition": "Responsive design makes one page work comfortably on a small phone, a tablet and a wide desktop monitor. Media queries apply different styles when conditions like screen width change, so layouts can rearrange instead of squeezing.",
        "points": [
          "The viewport meta tag is essential; without it phones render the page at desktop width and zoom out.",
          "Design mobile-first: write base styles for small screens, then add min-width queries for larger ones.",
          "Common breakpoints sit near 640px, 768px and 1024px, but let your content decide where it breaks.",
          "Use fluid units like %, rem, vw and clamp() so sizes grow smoothly instead of jumping.",
          "max-width: 100% and height: auto keep images inside their containers on every screen.",
          "Hide or collapse the full menu into a hamburger button when horizontal space runs out. Test with real content lengths, because a long Hindi or German word can break a tidy English layout."
        ],
        "title": "Responsive Design and Media Queries",
        "tryTemplate": "portfolio"
      },
      {
        "code": ".card {\n  transition: transform 0.25s ease, box-shadow 0.25s ease;\n}\n.card:hover {\n  transform: translateY(-6px);\n  box-shadow: 0 16px 32px rgba(0, 0, 0, 0.12);\n}\n@keyframes fade-up {\n  from { opacity: 0; transform: translateY(16px); }\n  to   { opacity: 1; transform: translateY(0); }\n}\n.hero { animation: fade-up 0.6s ease both; }",
        "definition": "Transitions smoothly animate a property change, such as a button darkening on hover, while keyframe animations run multi-step motion like a bouncing loader. Transforms move, rotate and scale elements without disturbing the surrounding layout.",
        "points": [
          "transition: background 0.3s ease animates only the background, keeping other changes instant.",
          "transform: translateY(-4px) lifts a card on hover; scale(1.05) grows it slightly.",
          "Animating transform and opacity is cheap for the browser, unlike width or top which force re-layout.",
          "@keyframes defines the steps of an animation, and animation runs it with duration and repeat count.",
          "animation-delay can stagger a row of cards so they fade in one after another.",
          "Respect prefers-reduced-motion by disabling big animations for users who get motion sickness. A subtle 200–300ms duration feels snappy; anything over a second starts to feel sluggish."
        ],
        "title": "Transitions, Transforms and Animations",
        "tryTemplate": "portfolio"
      },
      {
        "code": ":root {\n  --brand: #04aa6d;\n  --surface: #ffffff;\n  --text: #111827;\n  --radius: 14px;\n}\n[data-theme=\"dark\"] {\n  --surface: #111827;\n  --text: #f9fafb;\n}\n.panel {\n  background: var(--surface);\n  color: var(--text);\n  border-radius: var(--radius);\n  width: min(92vw, 720px);\n}",
        "definition": "CSS variables, officially called custom properties, store reusable values like your brand colour or spacing scale in one place. Modern functions such as calc(), clamp() and min() let the browser compute sizes that adapt to the screen.",
        "points": [
          "Define variables on :root, for example --brand: #04aa6d, then use them anywhere with var(--brand).",
          "Changing one variable updates every component that uses it, which makes rebranding painless.",
          "A fallback like var(--brand, green) protects you if the variable was never defined.",
          "Dark mode becomes easy: redefine the same variables under a [data-theme=\"dark\"] selector.",
          "calc(100% - 260px) mixes units to size a content area beside a fixed sidebar.",
          "clamp(minimum, preferred, maximum) gives fluid type that never gets too small or too huge. Variables are live: JavaScript can read and update them to theme a page at runtime."
        ],
        "title": "CSS Variables and Modern Functions",
        "tryTemplate": "portfolio"
      }
    ]
  },
  {
    "color": "#f7df1e",
    "desc": "JavaScript makes web pages interactive, from button clicks to live data from servers. Learn variables, logic, functions, the DOM, events and async code step by step with small examples.",
    "icon": "⚡",
    "id": "javascript",
    "name": "JavaScript",
    "topics": [
      {
        "code": "const courseName = \"JavaScript Basics\";\nlet lessonsDone = 3;\nconst totalLessons = 9;\nconst isEnrolled = true;\n\nlessonsDone += 1;\nconsole.log(`${courseName}: ${lessonsDone}/${totalLessons} lessons done`);\nconsole.log(typeof lessonsDone); // \"number\"",
        "definition": "Variables are named boxes that store values your program needs later, declared with let for values that change and const for values that stay fixed. JavaScript values include numbers, strings, booleans, null, undefined, arrays and objects.",
        "points": [
          "Prefer const by default and switch to let only when the value truly needs to change.",
          "Avoid var in modern code; its scoping rules cause confusing bugs that let and const prevent.",
          "Template literals with backticks let you embed values inside text: `Score: ${score}`.",
          "typeof tells you a value's type, though typeof null famously returns 'object' for historical reasons.",
          "null means 'intentionally empty', while undefined means 'no value has been assigned yet'.",
          "Name variables after what they hold, like totalPrice or userName, not x or data2. Numbers are all one type in JavaScript, so 10 / 3 gives 3.333..., not a rounded integer."
        ],
        "title": "Variables and Data Types",
        "tryTemplate": "counter"
      },
      {
        "code": "const price = 499;\nconst quantity = 3;\nconst total = price * quantity;\nconst hasCoupon = true;\nconst finalPrice = hasCoupon ? total * 0.9 : total;\n\nconsole.log(finalPrice);        // 1347.3\nconsole.log(quantity % 2 === 0); // false\nconsole.log(total > 1000 && hasCoupon); // true",
        "definition": "Operators perform actions on values: arithmetic operators calculate, comparison operators test, and logical operators combine true/false conditions. An expression is any piece of code that produces a value, like price * quantity.",
        "points": [
          "+ adds numbers but joins strings, so '5' + 3 gives '53' while '5' - 3 gives 2.",
          "Use === for strict equality; == converts types first and can surprise you, since 0 == '' is true.",
          "% gives the remainder, which is handy for checking even numbers: n % 2 === 0.",
          "&& requires both sides true, || needs at least one, and ! flips a boolean.",
          "The ternary operator condition ? valueIfTrue : valueIfFalse picks between two values in one line.",
          "++ and -- increase or decrease a number by one, common in counters and loops. Optional chaining ?. safely reads nested data, returning undefined instead of throwing an error."
        ],
        "title": "Operators and Expressions",
        "tryTemplate": "counter"
      },
      {
        "code": "function gradeFor(marks) {\n  if (marks >= 90) return \"A\";\n  if (marks >= 75) return \"B\";\n  if (marks >= 60) return \"C\";\n  if (marks >= 40) return \"D\";\n  return \"F\";\n}\n\nconst day = \"Saturday\";\nswitch (day) {\n  case \"Saturday\":\n  case \"Sunday\":\n    console.log(\"Weekend: time to build a project!\");\n    break;\n  default:\n    console.log(\"Weekday: one lesson after college.\");\n}",
        "definition": "Conditional statements let a program choose different paths based on whether a test is true or false. An if/else chain checks conditions in order, while switch compares one value against many possible cases.",
        "points": [
          "Only the first matching branch in an if / else if / else chain runs; the rest are skipped.",
          "Falsy values are false, 0, '', null, undefined and NaN; almost everything else counts as true.",
          "switch suits fixed choices like menu options, and each case needs a break to stop fall-through.",
          "Guard clauses return early when input is invalid, keeping the main logic flat and readable.",
          "Combine tests with && and || instead of nesting many levels of if inside if.",
          "Always handle the else case, even if it only shows a friendly 'something went wrong' message."
        ],
        "title": "Conditions: if, else and switch",
        "tryTemplate": "quiz"
      },
      {
        "code": "const topics = [\"HTML\", \"CSS\", \"JavaScript\"];\n\nfor (const topic of topics) {\n  console.log(`Today I will revise ${topic}`);\n}\n\nlet attempts = 0;\nwhile (attempts < 3) {\n  attempts++;\n  console.log(`Attempt ${attempts}`);\n}",
        "definition": "Loops repeat a block of code until a condition says stop, so you can process a list of a thousand items with a few lines. JavaScript offers for, while, do...while, for...of and for...in, each suited to a slightly different job.",
        "points": [
          "A classic for loop bundles start, condition and step: for (let i = 0; i < 5; i++).",
          "while checks its condition before each run, so the body may run zero times.",
          "do...while runs the body once first, then checks, which fits 'ask until valid input' flows.",
          "for...of walks through array values directly without managing an index counter.",
          "for...in walks through an object's keys, useful for printing every property.",
          "break exits a loop immediately; continue skips to the next round without leaving. Forgetting to update the loop variable creates an infinite loop that freezes the tab."
        ],
        "title": "Loops: for, while and for...of",
        "tryTemplate": "counter"
      },
      {
        "code": "function calculateDiscount(price, percent = 10) {\n  return price - (price * percent) / 100;\n}\n\nconst formatPrice = amount => `₹${amount.toFixed(2)}`;\n\nconsole.log(formatPrice(calculateDiscount(999, 20))); // ₹799.20\nconsole.log(formatPrice(calculateDiscount(499)));     // ₹449.10",
        "definition": "A function packages a reusable task under a name, accepts inputs called parameters, and can return a result to the caller. Arrow functions give a shorter syntax and are especially common for callbacks passed to other functions.",
        "points": [
          "Parameters are placeholders in the definition; arguments are the real values passed when calling.",
          "A function without a return statement hands back undefined.",
          "Default parameters like function greet(name = 'friend') cover missing arguments gracefully.",
          "Arrow functions shine in one-liners: const double = n => n * 2;",
          "Variables declared inside a function stay inside it; this boundary is called scope.",
          "Pure functions that only depend on their inputs are easier to test and reuse. Rest parameters (...numbers) collect any number of arguments into an array."
        ],
        "title": "Functions and Arrow Functions",
        "tryTemplate": "counter"
      },
      {
        "code": "const tasks = [\n  { id: 1, title: \"Revise Flexbox\", done: true },\n  { id: 2, title: \"Build a to-do app\", done: false },\n  { id: 3, title: \"Practice fetch()\", done: false }\n];\n\nconst pending = tasks.filter(task => !task.done);\nconst titles = pending.map(task => task.title);\nconsole.log(titles); // [\"Build a to-do app\", \"Practice fetch()\"]",
        "definition": "An array is an ordered list of values accessed by index, while an object groups named properties that describe one thing, like a student with a name and marks. Together they model almost all the data a web app handles.",
        "points": [
          "Array indexes start at 0, so the last item lives at arr[arr.length - 1].",
          "push adds to the end, pop removes from the end, and includes checks whether a value exists.",
          "map transforms every item into a new array; filter keeps only items that pass a test.",
          "find returns the first matching item, while reduce boils a list down to a single value like a total.",
          "Destructuring pulls values out neatly: const { name, marks } = student;",
          "Spread syntax [...oldList, newItem] copies an array instead of mutating the original. Objects can hold functions as methods, and this inside a method refers to the object itself."
        ],
        "title": "Arrays and Objects",
        "tryTemplate": "todo"
      },
      {
        "code": "const countEl = document.querySelector('#count');\nconst messageEl = document.querySelector('#message');\nlet count = 0;\n\nfunction render() {\n  countEl.textContent = count;\n  messageEl.textContent = count >= 10 ? 'Goal reached!' : 'Keep going';\n  countEl.classList.toggle('highlight', count >= 10);\n}\nrender();",
        "definition": "The DOM is the browser's live tree model of your page, and JavaScript uses it to find elements and change their text, classes or structure. Every interactive update you see, from a counter ticking up to a new message appearing, is a DOM change.",
        "points": [
          "document.querySelector('.card') returns the first match; querySelectorAll returns all matches as a NodeList.",
          "textContent changes plain text safely, while innerHTML parses markup and needs care with user input.",
          "classList.add, remove and toggle switch CSS classes without overwriting the whole class attribute.",
          "createElement plus appendChild builds brand-new elements, like a fresh list item for each task.",
          "setAttribute and dataset read and write attributes, including custom data-* values.",
          "Cache elements you use often in variables instead of querying the DOM again and again. Changing style directly works, but toggling a well-named class keeps presentation in CSS where it belongs."
        ],
        "title": "DOM Selection and Manipulation",
        "tryTemplate": "counter"
      },
      {
        "code": "const form = document.querySelector('#task-form');\nconst input = document.querySelector('#task-input');\nconst list = document.querySelector('#task-list');\n\nform.addEventListener('submit', event => {\n  event.preventDefault();\n  const text = input.value.trim();\n  if (!text) return;\n  const item = document.createElement('li');\n  item.textContent = text;\n  list.appendChild(item);\n  input.value = '';\n  input.focus();\n});",
        "definition": "Events are signals that something happened, such as a click, a key press or a form submission, and addEventListener registers code to run when they occur. Listening well is what turns a static page into an app that responds to the user.",
        "points": [
          "addEventListener('click', handler) attaches behaviour without inline onclick attributes in the HTML.",
          "The event object passed to your handler carries details like the target element and pressed key.",
          "event.preventDefault() stops a form from reloading the page so JavaScript can handle the data.",
          "Event delegation puts one listener on a parent list and checks event.target, covering future children too.",
          "The input event fires on every keystroke, perfect for live search and character counters.",
          "Debounce rapid events like resize or typing so heavy work runs once, after the user pauses. Remove listeners with removeEventListener when a component disappears to avoid memory leaks."
        ],
        "title": "Events and Handling Forms",
        "tryTemplate": "todo"
      },
      {
        "code": "async function loadCourses() {\n  const listEl = document.querySelector('#courses');\n  listEl.textContent = 'Loading courses...';\n  try {\n    const response = await fetch('https://api.example.com/courses');\n    if (!response.ok) throw new Error(`HTTP ${response.status}`);\n    const courses = await response.json();\n    listEl.innerHTML = courses.map(c => `<li>${c.title}</li>`).join('');\n  } catch (error) {\n    listEl.textContent = 'Could not load courses. Please retry.';\n    console.error(error);\n  }\n}\nloadCourses();",
        "definition": "The Fetch API requests data from a server, such as course lists or weather, without reloading the page. Because network calls take time, fetch returns a Promise, and async/await lets you write that waiting code in a clean, step-by-step style.",
        "points": [
          "fetch(url) resolves with a Response; call await response.json() to turn the body into JavaScript data.",
          "A 404 or 500 status does not reject the promise, so check response.ok before trusting the data.",
          "Wrap await calls in try/catch to show a friendly error when the network fails.",
          "Show a loading indicator before the request and hide it in a finally block either way.",
          "Sending data uses fetch with method: 'POST', headers and a JSON.stringify body.",
          "Promise.all runs several independent requests together instead of waiting for each in turn. APIs return JSON, the same object-and-array shape you already use inside your own code."
        ],
        "title": "Fetch API, Promises and Async/Await",
        "tryTemplate": "todo"
      }
    ]
  },
  {
    "color": "#0b7a43",
    "desc": "Learn Python step by step, from printing your first line to classes, files, and modules.",
    "icon": "🐍",
    "id": "python",
    "name": "Python",
    "topics": [
      {
        "code": "name = \"Asha\"\nage = 20\nprice = 99.5\nis_student = True\nprint(name, age)\nprint(type(price))",
        "definition": "Python is a beginner-friendly language where you write short, readable instructions and run them from top to bottom. A variable is a named box that stores a value, such as a name, age, or price, so you can reuse it later.",
        "points": [
          "Use print() to show text or values on the screen.",
          "Create a variable with =, for example age = 20, without declaring a type first.",
          "Common types are str for text, int for whole numbers, float for decimals, and bool for True or False.",
          "Variable names should describe the value, like student_name instead of x.",
          "Python uses indentation (spaces) to group lines, so keep spacing consistent."
        ],
        "title": "Python Basics and Variables",
        "tryTemplate": ""
      },
      {
        "code": "marks = 72\nif marks >= 90:\n    print(\"A grade\")\nelif marks >= 60:\n    print(\"Pass\")\nelse:\n    print(\"Try again\")",
        "definition": "Conditions let your program choose different actions based on whether something is true or false. Python checks if first, then any elif branches, and finally else when nothing else matches.",
        "points": [
          "Comparison operators include == for equal, != for not equal, and >, <, >=, <= for size checks.",
          "Combine checks with and, or, and not to build bigger rules.",
          "Only the first matching branch runs; the rest are skipped.",
          "Indent the lines that belong inside each branch by four spaces.",
          "Use input() to ask the user, then convert numbers with int() or float() before comparing."
        ],
        "title": "Conditions with if, elif, and else",
        "tryTemplate": ""
      },
      {
        "code": "for i in range(1, 4):\n    print(\"Round\", i)\n\ncount = 3\nwhile count > 0:\n    print(count)\n    count -= 1",
        "definition": "Loops repeat a block of code so you do not have to copy the same line many times. A for loop is best when you know the items or count, while a while loop runs until its condition becomes false.",
        "points": [
          "range(5) gives 0, 1, 2, 3, 4; range(1, 6) gives 1 to 5.",
          "You can loop directly over a list, string, or dictionary keys.",
          "break stops a loop early, and continue skips to the next round.",
          "Always change the variable inside a while loop, or it may run forever.",
          "Use enumerate() when you need both the position and the value."
        ],
        "title": "Loops: for and while",
        "tryTemplate": ""
      },
      {
        "code": "def add(a, b):\n    return a + b\n\ndef greet(name=\"Friend\"):\n    print(\"Hello\", name)\n\ngreet(\"Ravi\")\nprint(add(4, 5))",
        "definition": "A function is a reusable block of code with a name that you can call whenever you need that task done. Functions can receive inputs called parameters and send a result back with return.",
        "points": [
          "Define a function with def, a name, brackets, and a colon.",
          "Parameters are placeholders; arguments are the real values you pass when calling.",
          "return sends a value back and ends the function immediately.",
          "Give a parameter a default value, like def greet(name=\"Friend\"), to make it optional.",
          "Variables created inside a function normally stay inside it."
        ],
        "title": "Functions",
        "tryTemplate": ""
      },
      {
        "code": "fruits = [\"apple\", \"banana\"]\nfruits.append(\"mango\")\nprint(fruits[0], len(fruits))\n\nstudent = {\"name\": \"Asha\", \"age\": 20}\nprint(student[\"name\"])\nprint(student.get(\"city\", \"Unknown\"))",
        "definition": "A list stores many values in order, like a row of boxes you can add to or remove from. A dictionary stores values with labels called keys, so you look up data by name instead of position.",
        "points": [
          "List positions start at 0, so fruits[0] is the first item and fruits[-1] is the last.",
          "Use append() to add, remove() to delete a value, and len() to count items.",
          "Slicing like numbers[1:3] copies a part of a list without changing the original.",
          "In a dictionary, student[\"name\"] reads a value and student[\"age\"] = 21 adds or updates one.",
          "Use .get(key, default) to read a dictionary safely when the key might be missing."
        ],
        "title": "Lists and Dictionaries",
        "tryTemplate": ""
      },
      {
        "code": "name = \"  asha verma  \"\nclean = name.strip().title()\nprint(f\"Hello {clean}\")\nprint(clean.split())\nprint(\"Verma\" in clean)",
        "definition": "A string is text written inside quotes, and Python gives you many ready-made tools to clean, search, and reshape it. Strings cannot be changed in place, so methods return a new string instead.",
        "points": [
          "Use f-strings like f\"Hello {name}\" to place values inside text neatly.",
          "upper(), lower(), strip(), and replace() handle case, extra spaces, and word swaps.",
          "split() breaks text into a list, and join() sticks list items back into text.",
          "Indexing and slicing work on strings too: word[0] and word[1:4].",
          "Check membership with in, for example \"cat\" in \"my cat is cute\"."
        ],
        "title": "Working with Strings",
        "tryTemplate": ""
      },
      {
        "code": "class Student:\n    def __init__(self, name, marks):\n        self.name = name\n        self.marks = marks\n\n    def result(self):\n        return \"Pass\" if self.marks >= 40 else \"Fail\"\n\ns1 = Student(\"Asha\", 72)\nprint(s1.name, s1.result())",
        "definition": "Object-oriented programming groups related data and actions together inside a class, which acts like a blueprint. Each object made from that blueprint holds its own values but shares the same methods.",
        "points": [
          "The __init__ method runs automatically when an object is created and sets its starting values.",
          "self refers to the current object, so self.name stores data on that specific object.",
          "Methods are functions inside a class that describe what objects can do.",
          "A child class can inherit from a parent class to reuse and extend its behaviour.",
          "Create objects by calling the class name, like car1 = Car(\"Swift\")."
        ],
        "title": "Object-Oriented Programming: Classes and Objects",
        "tryTemplate": ""
      },
      {
        "code": "try:\n    with open(\"notes.txt\", \"w\") as f:\n        f.write(\"Python is fun\")\n    with open(\"notes.txt\") as f:\n        print(f.read())\nexcept FileNotFoundError:\n    print(\"File not found\")",
        "definition": "Files let your program save data after it closes and read it again later. Error handling with try and except stops a mistake, such as a missing file, from crashing the whole program.",
        "points": [
          "Open files with with open(...) as f so Python closes them automatically.",
          "Use mode \"r\" to read, \"w\" to write fresh, and \"a\" to append at the end.",
          "read() loads the full text, while looping over the file reads one line at a time.",
          "Put risky code in try, the recovery plan in except, and cleanup code in finally if needed.",
          "Catch specific errors like FileNotFoundError or ValueError instead of hiding every problem."
        ],
        "title": "Files and Error Handling",
        "tryTemplate": ""
      },
      {
        "code": "import math\nfrom random import randint\n\nprint(math.sqrt(81))\nprint(math.pi)\nprint(\"Dice:\", randint(1, 6))",
        "definition": "A module is a Python file full of ready-made functions that you can import instead of writing everything yourself. Packages group several modules together, and pip installs extra libraries made by other developers.",
        "points": [
          "import math gives access to tools like math.sqrt() and math.pi.",
          "Use from random import randint to import only the one function you need.",
          "Give a long module a short nickname with import pandas as pd.",
          "Your own .py file can be imported as a module by another file in the same folder.",
          "Install outside libraries with pip install package-name, then import them in code."
        ],
        "title": "Modules and Packages",
        "tryTemplate": ""
      }
    ]
  },
  {
    "color": "#b07219",
    "desc": "Build strong Java foundations, from your first main method to collections and exception handling.",
    "icon": "☕",
    "id": "java",
    "name": "Java",
    "topics": [
      {
        "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Hello, Java!\");\n        System.out.println(10 + 5);\n    }\n}",
        "definition": "Java programs are built from classes, and execution starts inside a special method called main. Every statement ends with a semicolon, and code blocks are wrapped in curly braces.",
        "points": [
          "The file name must match the public class name, so Main goes in Main.java.",
          "public static void main(String[] args) is the entry point the JVM looks for.",
          "System.out.println() prints a line and moves to the next line.",
          "Java is compiled first with javac, then run on the Java Virtual Machine.",
          "Comments start with // for one line or /* ... */ for several lines."
        ],
        "title": "Java Basics and the main Method",
        "tryTemplate": ""
      },
      {
        "code": "public class Main {\n    public static void main(String[] args) {\n        String name = \"Asha\";\n        int age = 20;\n        double price = 99.5;\n        boolean isStudent = true;\n        System.out.println(name + \" \" + age);\n    }\n}",
        "definition": "In Java you must declare a variable's type before using it, which tells the compiler what kind of value it can hold. This strict typing catches many mistakes before the program even runs.",
        "points": [
          "Use int for whole numbers, double for decimals, boolean for true/false, and char for one character.",
          "String stores text and is a class, so it starts with a capital S.",
          "Mark a value that never changes with final, like final double PI = 3.14;",
          "Convert text to numbers with Integer.parseInt(\"42\") when reading user input.",
          "Variable names use camelCase, such as studentName and totalMarks."
        ],
        "title": "Variables and Data Types",
        "tryTemplate": ""
      },
      {
        "code": "public class Main {\n    public static void main(String[] args) {\n        int marks = 72;\n        if (marks >= 40) {\n            System.out.println(\"Pass\");\n        } else {\n            System.out.println(\"Fail\");\n        }\n        for (int i = 1; i <= 3; i++) {\n            System.out.println(\"Round \" + i);\n        }\n    }\n}",
        "definition": "Conditions decide which block of code runs, and loops repeat a block while a rule stays true. Together they let a Java program react to data instead of always doing the same thing.",
        "points": [
          "if, else if, and else work with boolean tests written inside brackets.",
          "Compare numbers with == but compare String text with .equals(), not ==.",
          "A for loop packs start, condition, and update into one line: for (int i = 0; i < 5; i++).",
          "while checks before each round; do-while always runs at least once.",
          "break exits a loop early and continue jumps to the next round."
        ],
        "title": "Conditions and Loops",
        "tryTemplate": ""
      },
      {
        "code": "public class Main {\n    static int add(int a, int b) {\n        return a + b;\n    }\n\n    static void greet(String name) {\n        System.out.println(\"Hello \" + name);\n    }\n\n    public static void main(String[] args) {\n        greet(\"Ravi\");\n        System.out.println(add(4, 5));\n    }\n}",
        "definition": "A method is a named block of code inside a class that performs one job and can be called again and again. Methods keep main short and make each piece of logic easy to test and reuse.",
        "points": [
          "Write the return type before the name, or void when nothing is returned.",
          "Parameters list the inputs with their types, like add(int a, int b).",
          "return sends the result back to the caller and ends the method.",
          "static methods belong to the class, so main can call them without an object.",
          "Overloading means several methods share a name but take different parameters."
        ],
        "title": "Methods",
        "tryTemplate": ""
      },
      {
        "code": "public class Main {\n    public static void main(String[] args) {\n        int[] marks = {80, 72, 90};\n        int total = 0;\n        for (int m : marks) {\n            total += m;\n        }\n        System.out.println(\"Total: \" + total);\n        System.out.println(\"Count: \" + marks.length);\n    }\n}",
        "definition": "An array stores a fixed number of values of the same type in a single variable, arranged in order. Once created, an array's size cannot grow or shrink.",
        "points": [
          "Create one with int[] marks = {80, 72, 90}; or new int[5] for empty slots.",
          "Indexes start at 0, so marks[0] is the first value.",
          "marks.length tells you how many slots the array has.",
          "The enhanced for loop, for (int m : marks), reads each value without an index.",
          "Going past the last index throws ArrayIndexOutOfBoundsException."
        ],
        "title": "Arrays",
        "tryTemplate": ""
      },
      {
        "code": "class Student {\n    String name;\n    int marks;\n\n    Student(String name, int marks) {\n        this.name = name;\n        this.marks = marks;\n    }\n\n    void show() {\n        System.out.println(name + \": \" + marks);\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Student s1 = new Student(\"Asha\", 72);\n        s1.show();\n    }\n}",
        "definition": "A class is a blueprint that describes the fields and methods something has, and an object is a real instance built from that blueprint. Java is object-oriented, so most code lives inside classes.",
        "points": [
          "Fields store an object's data, and methods describe what it can do.",
          "A constructor has the same name as the class and sets starting values.",
          "Use new to create an object, like Student s1 = new Student(\"Asha\", 72);",
          "this refers to the current object, useful when a parameter shares a field's name.",
          "private fields with public getters and setters protect data, a habit called encapsulation."
        ],
        "title": "OOP: Classes and Objects",
        "tryTemplate": ""
      },
      {
        "code": "class Animal {\n    void sound() {\n        System.out.println(\"Some sound\");\n    }\n}\n\nclass Dog extends Animal {\n    @Override\n    void sound() {\n        System.out.println(\"Woof\");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Animal pet = new Dog();\n        pet.sound();\n    }\n}",
        "definition": "Inheritance lets a child class reuse a parent class's fields and methods using the extends keyword. Polymorphism means one method call can behave differently depending on the actual object behind it.",
        "points": [
          "A Dog class extending Animal automatically gets Animal's public methods.",
          "Use super(...) in the child constructor to run the parent constructor first.",
          "Overriding replaces a parent method in the child; mark it with @Override.",
          "A parent-type reference can hold a child object, like Animal a = new Dog();",
          "Java allows only one parent class, but a class can implement many interfaces."
        ],
        "title": "Inheritance and Polymorphism",
        "tryTemplate": ""
      },
      {
        "code": "import java.util.ArrayList;\nimport java.util.HashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        ArrayList<String> names = new ArrayList<>();\n        names.add(\"Asha\");\n        names.add(\"Ravi\");\n        System.out.println(names.get(0) + \" \" + names.size());\n\n        HashMap<String, Integer> marks = new HashMap<>();\n        marks.put(\"Asha\", 72);\n        System.out.println(marks.get(\"Asha\"));\n    }\n}",
        "definition": "Collections are ready-made containers that grow as you add data, unlike fixed-size arrays. ArrayList keeps an ordered list, while HashMap stores key-value pairs for fast lookup by key.",
        "points": [
          "Import them first with import java.util.ArrayList; and java.util.HashMap.",
          "Write the stored type in angle brackets, like ArrayList<String> names.",
          "Use add(), get(index), remove(), and size() to work with an ArrayList.",
          "HashMap uses put(key, value) to store and get(key) to read a value back.",
          "Collections hold objects, so use Integer instead of int inside them."
        ],
        "title": "Collections: ArrayList and HashMap",
        "tryTemplate": ""
      },
      {
        "code": "public class Main {\n    public static void main(String[] args) {\n        try {\n            int result = 10 / 0;\n            System.out.println(result);\n        } catch (ArithmeticException e) {\n            System.out.println(\"Cannot divide by zero\");\n        } finally {\n            System.out.println(\"Done\");\n        }\n    }\n}",
        "definition": "An exception is an error that happens while the program runs, such as dividing by zero or reading a missing file. Wrapping risky code in try-catch lets the program recover gracefully instead of crashing.",
        "points": [
          "Code that might fail goes in try; the backup plan goes in catch.",
          "Catch the specific type, like ArithmeticException or NumberFormatException, when you can.",
          "The finally block always runs, which suits closing files or connections.",
          "Use throw to raise your own exception when input breaks a rule.",
          "Checked exceptions like IOException must be caught or declared with throws."
        ],
        "title": "Exception Handling with try-catch",
        "tryTemplate": ""
      }
    ]
  },
  {
    "color": "#087ea4",
    "desc": "Learn React from JSX and components to hooks, routing, and fetching real API data.",
    "icon": "⚛️",
    "id": "react",
    "name": "React",
    "topics": [
      {
        "code": "function App() {\n  return <h1>Hello, React!</h1>;\n}\n\nexport default App;",
        "definition": "React is a JavaScript library for building user interfaces out of small, reusable pieces called components. When your data changes, React updates only the parts of the page that need it instead of reloading everything.",
        "points": [
          "React describes the UI from data, so you focus on state rather than manually editing the DOM.",
          "A component is just a JavaScript function that returns markup.",
          "Tools like Vite create a ready project with npm create vite@latest.",
          "The app starts from a root component, usually App, rendered into index.html.",
          "React powers single-page apps where navigation feels instant without full reloads."
        ],
        "title": "Introduction to React",
        "tryTemplate": ""
      },
      {
        "code": "function Welcome() {\n  const name = \"Asha\";\n  const unread = 3;\n  return (\n    <div className=\"card\">\n      <h2>Hello {name}</h2>\n      <p>You have {unread} new messages.</p>\n    </div>\n  );\n}",
        "definition": "JSX lets you write HTML-like markup directly inside JavaScript, so structure and logic live together in one component. Curly braces switch back into JavaScript, letting you drop variables and expressions into the markup.",
        "points": [
          "A component must return one parent element, or a fragment <>...</> to avoid extra divs.",
          "Use className instead of class, and camelCase attributes like onClick.",
          "Expressions go in braces: <p>Total: {price * qty}</p>, but statements like if do not.",
          "Every tag must close, including <img /> and <br />.",
          "Comments inside JSX use {/* like this */}."
        ],
        "title": "JSX: Writing Markup in JavaScript",
        "tryTemplate": ""
      },
      {
        "code": "function Card({ title, level }) {\n  return (\n    <div className=\"card\">\n      <h3>{title}</h3>\n      <p>Level: {level}</p>\n    </div>\n  );\n}\n\nfunction App() {\n  return <Card title=\"Python\" level=\"Beginner\" />;\n}",
        "definition": "Components split a page into independent pieces, such as a Header, Card, or Button, each managing its own markup. Props pass data from a parent component down to a child, like arguments to a function.",
        "points": [
          "Component names start with a capital letter so React treats them as components, not HTML tags.",
          "Pass props like attributes: <Card title=\"Python\" level=\"Beginner\" />.",
          "Read props by destructuring them in the function: function Card({ title }).",
          "Props are read-only; a child should never change the props it receives.",
          "The special children prop carries whatever you nest between a component's tags."
        ],
        "title": "Components and Props",
        "tryTemplate": ""
      },
      {
        "code": "import { useState } from \"react\";\n\nfunction Counter() {\n  const [count, setCount] = useState(0);\n  return (\n    <div>\n      <p>Count: {count}</p>\n      <button onClick={() => setCount(count + 1)}>+1</button>\n    </div>\n  );\n}",
        "definition": "State is data a component remembers between renders, such as a counter value or whether a menu is open. Calling the state setter updates the value and tells React to redraw the component with the new data.",
        "points": [
          "useState returns a pair: the current value and a function to change it.",
          "Never edit state directly; always call the setter so React knows to re-render.",
          "For updates based on the old value, use setCount(prev => prev + 1).",
          "State belongs to one component instance, so two counters keep separate counts.",
          "Lift state up to a shared parent when two children need the same data."
        ],
        "title": "State with useState",
        "tryTemplate": ""
      },
      {
        "code": "import { useState } from \"react\";\n\nfunction SearchBox() {\n  const [text, setText] = useState(\"\");\n  return (\n    <div>\n      <input\n        value={text}\n        onChange={(e) => setText(e.target.value)}\n        placeholder=\"Type something\"\n      />\n      <p>You typed: {text}</p>\n    </div>\n  );\n}",
        "definition": "Events connect user actions like clicks, typing, and form submits to functions in your component. React uses camelCase event props such as onClick and onChange, and passes an event object with details about what happened.",
        "points": [
          "Pass the function itself, onClick={handleClick}, not onClick={handleClick()} which runs immediately.",
          "Use an arrow function when you need to pass an argument: onClick={() => remove(id)}.",
          "event.target.value reads the current text from an input.",
          "Call event.preventDefault() to stop a form from reloading the page on submit.",
          "Keyboard and mouse events like onKeyDown and onMouseEnter follow the same pattern."
        ],
        "title": "Handling Events",
        "tryTemplate": ""
      },
      {
        "code": "import { useState } from \"react\";\n\nfunction TodoList() {\n  const [task, setTask] = useState(\"\");\n  const [tasks, setTasks] = useState([\"Learn JSX\"]);\n\n  function addTask(e) {\n    e.preventDefault();\n    if (!task.trim()) return;\n    setTasks([...tasks, task]);\n    setTask(\"\");\n  }\n\n  return (\n    <form onSubmit={addTask}>\n      <input value={task} onChange={(e) => setTask(e.target.value)} />\n      <button>Add</button>\n      <ul>\n        {tasks.map((t, i) => <li key={i}>{t}</li>)}\n      </ul>\n    </form>\n  );\n}",
        "definition": "Rendering lists means turning an array of data into elements with map(), and each item needs a stable key so React can track it. Forms in React are usually controlled, meaning input values live in state and update on every keystroke.",
        "points": [
          "Give each list item a unique key, ideally the item's id rather than its index.",
          "Filter or sort the array before mapping to show only what you need.",
          "A controlled input pairs value={state} with onChange to keep them in sync.",
          "Handle the form's onSubmit, prevent the default reload, then validate the data.",
          "Use one state object for many fields and update it with the spread operator."
        ],
        "title": "Lists, Keys, and Forms",
        "tryTemplate": ""
      },
      {
        "code": "import { useState, useEffect } from \"react\";\n\nfunction Clock() {\n  const [seconds, setSeconds] = useState(0);\n\n  useEffect(() => {\n    const id = setInterval(() => setSeconds(s => s + 1), 1000);\n    return () => clearInterval(id);\n  }, []);\n\n  return <p>Seconds: {seconds}</p>;\n}",
        "definition": "Hooks are functions starting with use that let components remember state and run side effects. useEffect runs code after rendering, which suits fetching data, setting timers, or syncing with something outside React.",
        "points": [
          "The dependency array controls timing: [] runs once, [id] reruns when id changes.",
          "Return a cleanup function from useEffect to clear timers or cancel subscriptions.",
          "Call hooks only at the top level of a component, never inside loops or conditions.",
          "useRef stores a value or DOM element without triggering re-renders.",
          "Custom hooks bundle repeated logic, like a useFetch hook, into one reusable function."
        ],
        "title": "Hooks and useEffect",
        "tryTemplate": ""
      },
      {
        "code": "import { BrowserRouter, Routes, Route, Link } from \"react-router-dom\";\n\nfunction Home() { return <h2>Home Page</h2>; }\nfunction About() { return <h2>About Page</h2>; }\n\nfunction App() {\n  return (\n    <BrowserRouter>\n      <nav>\n        <Link to=\"/\">Home</Link> | <Link to=\"/about\">About</Link>\n      </nav>\n      <Routes>\n        <Route path=\"/\" element={<Home />} />\n        <Route path=\"/about\" element={<About />} />\n      </Routes>\n    </BrowserRouter>\n  );\n}",
        "definition": "Routing shows different pages for different URLs without reloading the browser, which is how single-page apps feel like multi-page sites. React Router maps paths like /about or /course/:id to the component that should appear.",
        "points": [
          "Install it with npm install react-router-dom, then wrap the app in BrowserRouter.",
          "Define each page with <Route path=\"/about\" element={<About />} /> inside Routes.",
          "Use <Link to=\"/about\"> for navigation instead of <a> to avoid full page reloads.",
          "Read URL values like an id with the useParams hook.",
          "Add a path=\"*\" route to show a friendly Not Found page for unknown URLs."
        ],
        "title": "Routing with React Router",
        "tryTemplate": ""
      },
      {
        "code": "import { useState, useEffect } from \"react\";\n\nfunction Users() {\n  const [users, setUsers] = useState([]);\n  const [loading, setLoading] = useState(true);\n\n  useEffect(() => {\n    fetch(\"https://jsonplaceholder.typicode.com/users\")\n      .then((res) => res.json())\n      .then((data) => {\n        setUsers(data);\n        setLoading(false);\n      });\n  }, []);\n\n  if (loading) return <p>Loading...</p>;\n  return (\n    <ul>\n      {users.map((u) => <li key={u.id}>{u.name}</li>)}\n    </ul>\n  );\n}",
        "definition": "Most real React apps load data from a server API and display it once it arrives. The usual pattern is to fetch inside useEffect, store the result in state, and show loading or error messages in between.",
        "points": [
          "fetch(url) returns a promise; await it, then call response.json() to read the data.",
          "Track three states: the data itself, a loading flag, and an error message.",
          "Check response.ok because fetch does not reject on HTTP errors like 404.",
          "Run the fetch in useEffect so it happens after the first render, not during it.",
          "Guard against setting state after unmount by ignoring stale responses in cleanup."
        ],
        "title": "Fetching Data from APIs",
        "tryTemplate": ""
      }
    ]
  },
  {
    "color": "#15803d",
    "desc": "Run JavaScript on the server, build fast APIs, and deploy real backend apps step by step.",
    "icon": "🟢",
    "id": "node",
    "name": "Node.js",
    "topics": [
      {
        "code": "console.log('Hello from Node.js');\nconsole.log(process.version);",
        "definition": "Node.js lets you run JavaScript outside the browser, mainly on a server. It uses an event-driven, non-blocking style, so one server can handle many requests without waiting for each task to finish.",
        "points": [
          "Built on Chrome's V8 engine, so JavaScript runs fast on the server",
          "Single main thread with an event loop for handling requests",
          "Non-blocking I/O means file and network work does not freeze the app",
          "Good for APIs, chat apps, streaming, and real-time tools",
          "Check your version with node -v and run a file with node app.js"
        ],
        "title": "Introduction to Node.js",
        "tryTemplate": ""
      },
      {
        "code": "// math.js\nfunction add(a, b) { return a + b; }\nmodule.exports = { add };\n\n// app.js\nconst { add } = require('./math');\nconsole.log(add(2, 3)); // 5",
        "definition": "A module is a separate file whose code you can reuse in another file. Node has built-in modules like fs and path, your own local modules, and modules installed from npm.",
        "points": [
          "CommonJS uses require() to load and module.exports to share code",
          "ES Modules use import and export and need type module in package.json",
          "Built-in modules need no installation, for example fs, path, and http",
          "Relative paths like ./utils load your own files",
          "Keep each file focused on one job so code stays easy to maintain"
        ],
        "title": "Modules: require and import",
        "tryTemplate": ""
      },
      {
        "code": "npm init -y\nnpm install express\nnpm install -D nodemon\n\n// package.json scripts\n\"scripts\": { \"start\": \"node app.js\", \"dev\": \"nodemon app.js\" }",
        "definition": "npm is the package manager that comes with Node.js and helps you install libraries written by others. The package.json file records your project name, scripts, and the exact libraries your app depends on.",
        "points": [
          "npm init -y creates a package.json with default values",
          "npm install express adds a dependency and creates node_modules",
          "npm install -D nodemon adds a dev-only dependency for development",
          "Scripts like npm start run commands saved in package.json",
          "Never share node_modules; others recreate it with npm install"
        ],
        "title": "npm and package.json",
        "tryTemplate": ""
      },
      {
        "code": "const http = require('http');\n\nconst server = http.createServer((req, res) => {\n  res.writeHead(200, { 'Content-Type': 'text/plain' });\n  res.end('Hello from my server');\n});\n\nserver.listen(3000, () => console.log('Running on port 3000'));",
        "definition": "The built-in http module can create a web server without any extra library. Your server listens on a port, receives a request object, and sends back a response to the browser.",
        "points": [
          "createServer takes a function with req and res parameters",
          "req.url and req.method tell you what the client asked for",
          "res.writeHead sets the status code and content type",
          "res.end sends the final answer and closes the response",
          "listen(3000) starts the server on port 3000"
        ],
        "title": "Creating an HTTP Server",
        "tryTemplate": ""
      },
      {
        "code": "const express = require('express');\nconst app = express();\napp.use(express.json());\n\napp.get('/', (req, res) => {\n  res.json({ message: 'Welcome to my API' });\n});\n\napp.listen(3000);",
        "definition": "Express is a small, popular framework that makes building servers and APIs in Node much easier. It removes repetitive http code and gives you clean methods for routes, responses, and middleware.",
        "points": [
          "Install it once with npm install express",
          "app.get, app.post, app.put, and app.delete handle different methods",
          "res.send sends text or HTML, res.json sends JSON data",
          "express.json() reads JSON sent in a request body",
          "Most Node APIs you will see in jobs are built with Express"
        ],
        "title": "Express.js Introduction",
        "tryTemplate": ""
      },
      {
        "code": "app.get('/users/:id', (req, res) => {\n  res.json({ userId: req.params.id });\n});\n\napp.get('/products', (req, res) => {\n  const page = req.query.page || 1;\n  res.json({ page });\n});",
        "definition": "Routing means deciding what your server should do for each URL and method. Route parameters capture values from the URL, while query strings carry optional filters like page numbers.",
        "points": [
          "app.get('/users/:id') captures id in req.params.id",
          "Query values like ?page=2 are available in req.query",
          "Group related routes in a Router file to keep app.js clean",
          "Put specific routes before general ones so they match first",
          "Return 404 with a clear message for unknown routes"
        ],
        "title": "Routing in Express",
        "tryTemplate": ""
      },
      {
        "code": "function logger(req, res, next) {\n  console.log(req.method, req.url);\n  next();\n}\n\napp.use(logger);\napp.get('/', (req, res) => res.send('Home'));",
        "definition": "Middleware is a function that runs between the request arriving and your route sending a response. It can log requests, check login, parse data, or stop a request early with an error.",
        "points": [
          "Every middleware receives req, res, and next",
          "Call next() to pass control to the following function",
          "app.use applies middleware to all routes below it",
          "Order matters: body parsers must run before routes that read req.body",
          "Error middleware has four parameters: err, req, res, next"
        ],
        "title": "Middleware",
        "tryTemplate": ""
      },
      {
        "code": "let products = [];\n\napp.post('/products', (req, res) => {\n  const product = { id: Date.now(), name: req.body.name };\n  products.push(product);\n  res.status(201).json(product);\n});\n\napp.get('/products', (req, res) => res.json(products));",
        "definition": "A REST API exposes resources like users or products through clean URLs and standard HTTP methods. Clients use GET to read, POST to create, PUT or PATCH to update, and DELETE to remove data.",
        "points": [
          "Use nouns in URLs: /products, not /getProducts",
          "Return correct status codes: 200 OK, 201 Created, 404 Not Found",
          "Validate incoming data before saving it",
          "Send consistent JSON, for example { success, data } or { error }",
          "Test endpoints with Postman, Thunder Client, or curl"
        ],
        "title": "Building a REST API",
        "tryTemplate": ""
      },
      {
        "code": "// .env  (never commit this file)\nDATABASE_URL=your_database_url\nJWT_SECRET=your_secret_key\n\n// app.js\nrequire('dotenv').config();\nconst PORT = process.env.PORT || 3000;\napp.listen(PORT);",
        "definition": "Real apps need login, permanent data storage, and a public server. Passwords are hashed, a token proves who is logged in, a database like MongoDB or PostgreSQL stores records, and platforms like Render or Vercel host the app.",
        "points": [
          "Hash passwords with bcrypt; never store plain passwords",
          "JWT tokens are sent in the Authorization header after login",
          "Keep secrets like database URLs in environment variables, not code",
          "Connect a database with an ORM or driver and handle connection errors",
          "Deploy by pushing to GitHub and setting the start command and env vars"
        ],
        "title": "Authentication, Database and Deployment",
        "tryTemplate": ""
      }
    ]
  },
  {
    "color": "#2563eb",
    "desc": "Store, search, join, and summarize data in relational databases with clear, practical queries.",
    "icon": "🗄️",
    "id": "sql",
    "name": "SQL",
    "topics": [
      {
        "code": "CREATE TABLE students (\n  id INT PRIMARY KEY,\n  name VARCHAR(50),\n  age INT,\n  city VARCHAR(50)\n);",
        "definition": "SQL is the language used to talk to relational databases such as MySQL, PostgreSQL, and SQLite. Data lives in tables made of rows and columns, and each table usually represents one thing, like students or orders.",
        "points": [
          "A row is one record and a column is one type of information",
          "DDL creates structure: CREATE, ALTER, DROP",
          "DML works with data: SELECT, INSERT, UPDATE, DELETE",
          "Every column has a data type such as INT, VARCHAR, or DATE",
          "SQL keywords are not case-sensitive, but writing them in capitals is a common style"
        ],
        "title": "Introduction to SQL and Databases",
        "tryTemplate": ""
      },
      {
        "code": "SELECT name, city AS home_city\nFROM students;\n\nSELECT DISTINCT city FROM students;",
        "definition": "SELECT is how you read data from a table and choose which columns to show. Use * for all columns during practice, but name the columns you need in real projects.",
        "points": [
          "SELECT name, age FROM students shows only those two columns",
          "AS gives a column a friendly display name, called an alias",
          "DISTINCT removes duplicate values from the result",
          "Expressions like price * quantity create calculated columns",
          "The result of a query is a temporary table, not stored data"
        ],
        "title": "SELECT: Reading Data",
        "tryTemplate": ""
      },
      {
        "code": "SELECT * FROM students\nWHERE city = 'Delhi' AND age >= 18;\n\nSELECT * FROM products\nWHERE price BETWEEN 100 AND 500;",
        "definition": "WHERE keeps only the rows that match a condition, so you see exactly the data you need. You can combine conditions with AND and OR, and check ranges or lists with BETWEEN and IN.",
        "points": [
          "Comparison operators: =, <>, >, <, >=, <=",
          "AND needs both conditions true; OR needs at least one true",
          "LIKE with % matches patterns, for example name LIKE 'A%'",
          "IN checks a value against a list of options",
          "Use IS NULL to find missing values, never = NULL"
        ],
        "title": "WHERE: Filtering Rows",
        "tryTemplate": ""
      },
      {
        "code": "SELECT name, marks FROM students\nORDER BY marks DESC\nLIMIT 5;\n\n-- Page 2 with 10 rows per page\nSELECT * FROM students ORDER BY id LIMIT 10 OFFSET 10;",
        "definition": "ORDER BY sorts your result by one or more columns, in ascending or descending order. LIMIT restricts how many rows come back, which is essential for top lists and pagination.",
        "points": [
          "ASC is the default sort; DESC reverses it",
          "Sort by multiple columns: ORDER BY city, name",
          "LIMIT 10 returns only the first ten rows after sorting",
          "OFFSET skips rows, useful for page 2, page 3, and so on",
          "Without ORDER BY, the database does not guarantee any row order"
        ],
        "title": "ORDER BY and LIMIT",
        "tryTemplate": ""
      },
      {
        "code": "INSERT INTO students (id, name, age, city)\nVALUES (1, 'Asha', 20, 'Pune');\n\nUPDATE students SET city = 'Mumbai' WHERE id = 1;\n\nDELETE FROM students WHERE id = 1;",
        "definition": "INSERT adds new rows, UPDATE changes existing rows, and DELETE removes rows from a table. UPDATE and DELETE almost always need a WHERE clause, otherwise they affect every row.",
        "points": [
          "List column names in INSERT so values land in the right place",
          "Insert many rows at once by separating value groups with commas",
          "UPDATE sets new values only for rows matching WHERE",
          "DELETE removes rows but keeps the table structure",
          "Test the WHERE condition with SELECT before running UPDATE or DELETE"
        ],
        "title": "INSERT, UPDATE and DELETE",
        "tryTemplate": ""
      },
      {
        "code": "SELECT c.name, o.amount\nFROM customers c\nINNER JOIN orders o\n  ON o.customer_id = c.id;",
        "definition": "A JOIN combines rows from two tables using a related column, such as orders.customer_id matching customers.id. This avoids repeating customer details inside every order row.",
        "points": [
          "INNER JOIN keeps only rows that match in both tables",
          "LEFT JOIN keeps all left-table rows, with NULL where no match exists",
          "RIGHT JOIN is the mirror image of LEFT JOIN",
          "Always state the matching rule in the ON clause",
          "Table aliases like c and o make long queries readable"
        ],
        "title": "JOINs: Combining Tables",
        "tryTemplate": ""
      },
      {
        "code": "SELECT city, COUNT(*) AS total_students, AVG(marks) AS avg_marks\nFROM students\nGROUP BY city\nHAVING COUNT(*) > 5\nORDER BY avg_marks DESC;",
        "definition": "GROUP BY collects rows with the same value into groups so you can calculate a summary for each group. Aggregate functions like COUNT, SUM, and AVG then produce one result per group.",
        "points": [
          "COUNT(*) counts rows; COUNT(column) skips NULL values",
          "SUM, AVG, MIN, and MAX work on numeric columns",
          "HAVING filters groups after grouping; WHERE filters rows before",
          "Every non-aggregated column in SELECT should appear in GROUP BY",
          "Combine with ORDER BY to rank groups, for example top-selling cities"
        ],
        "title": "GROUP BY and Aggregate Functions",
        "tryTemplate": ""
      },
      {
        "code": "SELECT name, price FROM products\nWHERE price > (SELECT AVG(price) FROM products);\n\nSELECT name FROM customers\nWHERE id IN (SELECT customer_id FROM orders);",
        "definition": "A subquery is a query written inside another query, whose result the outer query then uses. Subqueries help answer questions like finding products priced above the average price.",
        "points": [
          "A single-value subquery works with =, >, and < comparisons",
          "IN with a subquery checks membership in a returned list",
          "EXISTS returns true when the inner query finds any row",
          "Correlated subqueries refer to the outer query and run per row",
          "Many subqueries can be rewritten as JOINs, which are often faster"
        ],
        "title": "Subqueries",
        "tryTemplate": ""
      },
      {
        "code": "CREATE TABLE orders (\n  id INT PRIMARY KEY,\n  customer_id INT,\n  amount DECIMAL(10,2),\n  FOREIGN KEY (customer_id) REFERENCES customers(id)\n);",
        "definition": "Keys identify rows and connect tables, while normalization organizes tables to remove repeated data. A primary key uniquely identifies each row, and a foreign key points to a primary key in another table.",
        "points": [
          "Primary key values are unique and can never be NULL",
          "A foreign key enforces that referenced records actually exist",
          "1NF: each cell holds one atomic value, no repeating groups",
          "2NF: no partial dependency on part of a composite key",
          "3NF: non-key columns depend only on the key, not on each other"
        ],
        "title": "Keys and Normalization",
        "tryTemplate": ""
      }
    ]
  },
  {
    "color": "#7c3aed",
    "desc": "Master data structures and algorithms for coding interviews, placements, and problem solving.",
    "icon": "🧩",
    "id": "dsa",
    "name": "DSA",
    "topics": [
      {
        "code": "// O(n): one pass through the array\nfor (let i = 0; i < n; i++) sum += arr[i];\n\n// O(n^2): nested loops\nfor (let i = 0; i < n; i++)\n  for (let j = 0; j < n; j++) check(i, j);",
        "definition": "Complexity describes how the running time and memory of an algorithm grow as input size increases. Big O notation gives the worst-case growth rate, helping you compare approaches before writing code.",
        "points": [
          "O(1) constant, O(log n) logarithmic, O(n) linear growth",
          "O(n log n) is typical for good sorting; O(n^2) comes from nested loops",
          "Drop constants and smaller terms: 3n + 5 becomes O(n)",
          "Space complexity counts extra memory beyond the input",
          "Always ask: can a hash map or two pointers reduce nested loops?"
        ],
        "title": "Time and Space Complexity",
        "tryTemplate": ""
      },
      {
        "code": "// Two pointers: pair with target sum in sorted array\nlet l = 0, r = arr.length - 1;\nwhile (l < r) {\n  const s = arr[l] + arr[r];\n  if (s === target) break;\n  else if (s < target) l++;\n  else r--;\n}",
        "definition": "An array stores elements in continuous memory, so reaching any index takes constant time. Arrays are the base for many techniques, including prefix sums, sliding window, and two pointers.",
        "points": [
          "Access by index is O(1); searching an unsorted array is O(n)",
          "Inserting or deleting in the middle shifts elements, costing O(n)",
          "Prefix sum answers range-sum queries in O(1) after O(n) setup",
          "Two pointers solve pair-sum problems on sorted arrays in O(n)",
          "Sliding window handles subarray problems without nested loops"
        ],
        "title": "Arrays",
        "tryTemplate": ""
      },
      {
        "code": "function isPalindrome(s) {\n  let l = 0, r = s.length - 1;\n  while (l < r) {\n    if (s[l] !== s[r]) return false;\n    l++; r--;\n  }\n  return true;\n}",
        "definition": "A string is a sequence of characters, and most string problems are really array problems in disguise. Common tools include frequency counts, two pointers from both ends, and sliding windows over characters.",
        "points": [
          "Check palindrome by comparing characters from both ends inward",
          "Frequency map of 26 letters solves anagram questions in O(n)",
          "Strings are immutable in Java and Python; building with a list is faster",
          "Sliding window finds longest substring without repeating characters",
          "Know built-ins: split, join, substring, indexOf, charAt"
        ],
        "title": "Strings",
        "tryTemplate": ""
      },
      {
        "code": "function reverse(head) {\n  let prev = null, curr = head;\n  while (curr) {\n    const next = curr.next;\n    curr.next = prev;\n    prev = curr;\n    curr = next;\n  }\n  return prev;\n}",
        "definition": "A linked list stores nodes where each node holds a value and a pointer to the next node. Unlike arrays, nodes can live anywhere in memory, making insertion and deletion cheap once you reach the position.",
        "points": [
          "Singly linked list points forward; doubly linked also points back",
          "Reaching the k-th node costs O(n) because there is no index jump",
          "Insert or delete at a known node is O(1) pointer rewiring",
          "Fast and slow pointers detect cycles and find the middle node",
          "Reversing a list uses three pointers: prev, curr, and next"
        ],
        "title": "Linked List",
        "tryTemplate": ""
      },
      {
        "code": "// Valid parentheses using a stack\nconst stack = [];\nfor (const ch of s) {\n  if (ch === '(') stack.push(ch);\n  else if (stack.pop() !== '(') return false;\n}\nreturn stack.length === 0;",
        "definition": "A stack follows Last In, First Out, like a pile of plates, while a queue follows First In, First Out, like people in a line. Both restrict access to one end, which makes them perfect for specific problem patterns.",
        "points": [
          "Stack operations: push, pop, peek, all O(1)",
          "Stacks validate brackets and power undo features and DFS",
          "Queue operations: enqueue at rear, dequeue from front",
          "Queues drive BFS and level-order tree traversal",
          "A deque allows insertion and removal at both ends"
        ],
        "title": "Stack and Queue",
        "tryTemplate": ""
      },
      {
        "code": "function inorder(node, out = []) {\n  if (!node) return out;\n  inorder(node.left, out);\n  out.push(node.val);\n  inorder(node.right, out);\n  return out;\n}",
        "definition": "A tree is a hierarchy of nodes starting from a root, where each node can have children but only one parent. In a binary search tree, left subtree values are smaller and right subtree values are larger than the node.",
        "points": [
          "Inorder traversal of a BST visits values in sorted order",
          "Preorder, inorder, and postorder differ by when the root is visited",
          "Height of a balanced tree is O(log n), keeping search fast",
          "Level-order traversal uses a queue, visiting depth by depth",
          "Recursion fits trees naturally: solve left, solve right, combine"
        ],
        "title": "Trees and Binary Search Tree",
        "tryTemplate": ""
      },
      {
        "code": "function bfs(start, graph) {\n  const visited = new Set([start]);\n  const queue = [start];\n  while (queue.length) {\n    const node = queue.shift();\n    for (const next of graph[node]) {\n      if (!visited.has(next)) {\n        visited.add(next);\n        queue.push(next);\n      }\n    }\n  }\n  return visited;\n}",
        "definition": "A graph connects nodes, called vertices, with edges, and can represent roads, friendships, or dependencies. Breadth-first search explores level by level with a queue, while depth-first search dives deep using recursion or a stack.",
        "points": [
          "Adjacency list stores neighbours per node and saves memory",
          "A visited set prevents infinite loops in cyclic graphs",
          "BFS finds the shortest path in an unweighted graph",
          "DFS detects cycles and explores connected components",
          "Dijkstra extends BFS idea with a priority queue for weighted edges"
        ],
        "title": "Graphs: BFS and DFS",
        "tryTemplate": ""
      },
      {
        "code": "function binarySearch(arr, target) {\n  let lo = 0, hi = arr.length - 1;\n  while (lo <= hi) {\n    const mid = Math.floor((lo + hi) / 2);\n    if (arr[mid] === target) return mid;\n    else if (arr[mid] < target) lo = mid + 1;\n    else hi = mid - 1;\n  }\n  return -1;\n}",
        "definition": "Sorting arranges data in order so searching and many other operations become much faster. Binary search repeatedly halves a sorted array, finding a target in logarithmic time.",
        "points": [
          "Merge sort and quick sort average O(n log n); bubble sort is O(n^2)",
          "Merge sort is stable and needs extra space; quick sort sorts in place",
          "Binary search needs sorted data and runs in O(log n)",
          "Use mid = low + (high - low) / 2 to avoid overflow in some languages",
          "Counting sort suits small integer ranges and beats n log n there"
        ],
        "title": "Sorting and Searching",
        "tryTemplate": ""
      },
      {
        "code": "// Fibonacci with tabulation: O(n) time, O(1) space\nfunction fib(n) {\n  let a = 0, b = 1;\n  for (let i = 0; i < n; i++) {\n    [a, b] = [b, a + b];\n  }\n  return a;\n}",
        "definition": "Dynamic programming solves problems by breaking them into overlapping smaller problems and remembering their answers. Storing results in a table avoids repeating the same calculation many times.",
        "points": [
          "Look for overlapping subproblems plus optimal substructure",
          "Memoization is top-down recursion with a cache",
          "Tabulation builds answers bottom-up in a table",
          "Classic problems: Fibonacci, knapsack, longest common subsequence",
          "Define the state clearly first: what does dp[i] exactly mean?"
        ],
        "title": "Dynamic Programming",
        "tryTemplate": ""
      }
    ]
  },
  {
    "color": "#dc2626",
    "desc": "Subject-wise GATE Computer Science preparation covering the full syllabus in simple language.",
    "icon": "🎯",
    "id": "gate",
    "name": "GATE CS",
    "topics": [
      {
        "code": "Handshaking lemma: sum of degrees = 2 x number of edges\n\nCombinations: C(n, r) = n! / (r! (n - r)!)\n\nDe Morgan: NOT (A AND B) = (NOT A) OR (NOT B)",
        "definition": "Discrete structures covers logic, sets, relations, functions, graph theory, and combinatorics. It builds the mathematical thinking used across algorithms, databases, and theory subjects in GATE.",
        "points": [
          "Propositional logic: tautology, contradiction, and logical equivalence",
          "Relations can be reflexive, symmetric, transitive; equivalence relations form partitions",
          "Counting uses permutations, combinations, and the pigeonhole principle",
          "Graph basics: degree, paths, cycles, trees, and handshaking lemma",
          "Recurrence relations are solved with characteristic equations"
        ],
        "title": "Discrete Structures",
        "tryTemplate": ""
      },
      {
        "code": "Boolean laws:\nA + A' = 1        A . A' = 0\nA + AB = A        (absorption)\n\n2's complement of 0101:\nInvert -> 1010, add 1 -> 1011",
        "definition": "Digital logic explains how computers work with 0s and 1s using Boolean algebra and logic gates. It covers combinational circuits like multiplexers and sequential circuits like flip-flops and counters.",
        "points": [
          "Simplify Boolean expressions with laws or Karnaugh maps (K-maps)",
          "Number systems: binary, octal, hexadecimal, and 2's complement",
          "MUX selects one input; decoder activates one output line",
          "Flip-flops SR, JK, D, and T store one bit of state",
          "IEEE 754 format stores floating-point numbers with sign, exponent, mantissa"
        ],
        "title": "Digital Logic",
        "tryTemplate": ""
      },
      {
        "code": "Average memory access time:\nAMAT = hit time + miss rate x miss penalty\n\nExample: 2 ns + 0.05 x 100 ns = 7 ns\n\nSpeedup with pipeline (ideal) = number of stages",
        "definition": "Computer organization studies how the CPU, memory, and input-output units work together inside a machine. Key areas are instruction execution, pipelining, cache memory, and addressing modes.",
        "points": [
          "CPU cycle: fetch, decode, execute, with program counter updating",
          "Pipelining overlaps instruction stages; hazards can stall the pipeline",
          "Cache hit ratio decides average memory access time",
          "Addressing modes: immediate, direct, indirect, indexed, register",
          "DMA lets devices transfer data without troubling the CPU"
        ],
        "title": "Computer Organization and Architecture",
        "tryTemplate": ""
      },
      {
        "code": "Turnaround time = completion time - arrival time\nWaiting time = turnaround time - burst time\n\nPage fault: needed page is not in main memory\nEffective access time = hit ratio x memory time\n  + page fault rate x page fault service time",
        "definition": "An operating system manages hardware resources and lets many programs run safely at the same time. GATE focuses on processes, CPU scheduling, synchronization, deadlock, and memory management.",
        "points": [
          "Process states: new, ready, running, waiting, terminated",
          "Scheduling: FCFS, SJF, Round Robin, priority; compute waiting time",
          "Semaphores and monitors solve race conditions and producer-consumer",
          "Deadlock needs mutual exclusion, hold and wait, no preemption, circular wait",
          "Paging, page replacement (FIFO, LRU, Optimal), and thrashing"
        ],
        "title": "Operating System",
        "tryTemplate": ""
      },
      {
        "code": "Relational algebra:\nSelection:  sigma marks > 80 (Student)\nProjection: pi name, marks (Student)\n\nACID = Atomicity, Consistency,\n       Isolation, Durability",
        "definition": "A DBMS stores data in an organized way and allows many users to access it safely at once. GATE asks about ER models, relational algebra, SQL, normalization, transactions, and indexing.",
        "points": [
          "ER diagram: entities, attributes, relationships, cardinality",
          "Relational algebra: selection, projection, join, union, difference",
          "Functional dependencies decide candidate keys and normal forms",
          "ACID properties keep transactions correct during failures",
          "B+ trees index records so searching stays fast on disk"
        ],
        "title": "Database Management System (DBMS)",
        "tryTemplate": ""
      },
      {
        "code": "Subnet example: 192.168.1.0/24\nNetwork bits = 24, host bits = 8\nTotal addresses = 2^8 = 256\nUsable hosts = 256 - 2 = 254\n\nTransmission delay = packet size / bandwidth",
        "definition": "Computer networks study how devices exchange data reliably across cables and the internet. The OSI and TCP/IP models split this job into layers, each with its own protocols and responsibilities.",
        "points": [
          "OSI has 7 layers; TCP/IP model has 4 or 5 layers",
          "Data link layer handles framing, error detection, and flow control",
          "IP addressing, subnetting, and routing happen at network layer",
          "TCP is reliable and connection-oriented; UDP is fast and connectionless",
          "Sliding window protocols: Go-Back-N and Selective Repeat"
        ],
        "title": "Computer Networks",
        "tryTemplate": ""
      },
      {
        "code": "Language hierarchy (small to large):\nRegular < Context-Free < Context-Sensitive\n        < Recursively Enumerable\n\nCompiler flow:\nSource -> Lexer -> Parser -> Semantic check\n       -> Intermediate code -> Machine code",
        "definition": "Theory of computation asks what machines can compute, using finite automata, pushdown automata, and Turing machines. Compiler design then shows how a program is translated, through lexical analysis, parsing, and code generation.",
        "points": [
          "Regular languages are recognized by DFA and NFA",
          "Context-free languages need a pushdown automaton with a stack",
          "Decidability separates solvable problems from unsolvable ones like halting",
          "Compiler phases: lexical, syntax, semantic analysis, then code generation",
          "FIRST and FOLLOW sets help build LL(1) predictive parsers"
        ],
        "title": "Theory of Computation and Compiler Design",
        "tryTemplate": ""
      },
      {
        "code": "Master theorem:\nT(n) = aT(n/b) + f(n)\nCompare f(n) with n^(log_b a)\n\nMerge sort: T(n) = 2T(n/2) + O(n)\n          => O(n log n)",
        "definition": "This area tests how efficiently problems can be solved and which structure fits the data best. Expect questions on asymptotic notation, sorting, searching, greedy methods, dynamic programming, and graph algorithms.",
        "points": [
          "Compare growth rates with Big O, Omega, and Theta notation",
          "Master theorem solves divide-and-conquer recurrences",
          "Greedy works when local best choices give a global optimum",
          "Shortest paths: Dijkstra for positive weights, Bellman-Ford otherwise",
          "Hashing gives average O(1) search; collisions need chaining or probing"
        ],
        "title": "Algorithms and Data Structures",
        "tryTemplate": ""
      },
      {
        "code": "Percentage change = (change / original) x 100\n\nSpeed = distance / time\nAverage speed (equal distances)\n  = 2xy / (x + y)\n\nSimple interest = (P x R x T) / 100",
        "definition": "General aptitude carries a fixed share of marks in every GATE paper and tests verbal ability, numerical ability, and reasoning. These questions are usually scoring if you practice speed and accuracy regularly.",
        "points": [
          "Verbal: grammar, vocabulary, sentence completion, reading comprehension",
          "Numerical: percentages, ratio, speed-time-distance, averages",
          "Data interpretation uses tables, bar charts, and line graphs",
          "Reasoning includes series, coding-decoding, and spatial aptitude",
          "Practice with a timer; aptitude rewards fast, careful calculation"
        ],
        "title": "General Aptitude",
        "tryTemplate": ""
      }
    ]
  }
];

/* Merge full module-wise courses (user syllabi) into domains. */
(function () {
  var COURSES = {
    html: window.CCC_COURSE_HTML, css: window.CCC_COURSE_CSS,
    javascript: window.CCC_COURSE_JAVASCRIPT, python: window.CCC_COURSE_PYTHON,
    java: window.CCC_COURSE_JAVA, react: window.CCC_COURSE_REACT, node: window.CCC_COURSE_NODE,
    sql: window.CCC_COURSE_SQL, dsa: window.CCC_COURSE_DSA, gate: window.CCC_COURSE_GATE
  };
  var extra = [].concat(window.CCC_EXTRA_1 || [], window.CCC_EXTRA_2 || [], window.CCC_EXTRA_3 || [],
    window.CCC_EXTRA_4 || [], window.CCC_EXTRA_5 || []);
  extra.forEach(function (d) {
    if (!(window.CCC_TUTORIALS || []).some(function (x) { return x.id === d.id; })) window.CCC_TUTORIALS.push(d);
  });
  (window.CCC_TUTORIALS || []).forEach(function (d) {
    var modules = COURSES[d.id];
    if (!modules || !modules.length) return;
    d.modules = modules;
    d.topics = [];
    modules.forEach(function (m, mi) {
      m.topics.forEach(function (t, ti) {
        t.moduleIndex = mi; t.moduleTitle = m.title; t.topicInModule = ti;
        d.topics.push(t);
      });
    });
  });
})();

/* ClickCodeCrack Tutorials & Notes UI — syllabus, notes, search, progress. */
(function () {
  'use strict';
  var DATA = window.CCC_TUTORIALS || [];
  var $ = function (s, root) { return (root || document).querySelector(s); };
  var $$ = function (s, root) { return Array.prototype.slice.call((root || document).querySelectorAll(s)); };
  var state = { domain: 0, topic: 0, query: '' };
  var readSet = {};
  try {
    JSON.parse(localStorage.getItem('ccc_tutorials_read') || '[]').forEach(function (k) { readSet[k] = true; });
    var last = JSON.parse(localStorage.getItem('ccc_tutorials_last') || 'null');
    if (last) {
      var di = DATA.findIndex(function (d) { return d.id === last.domain; });
      if (di > -1) { state.domain = di; state.topic = Math.min(last.topic || 0, DATA[di].topics.length - 1); }
    }
  } catch (e) { /* storage optional */ }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function key(domain, topic) { return domain.id + '/' + topic.title; }
  function readCount(domain) {
    return domain.topics.filter(function (t) { return readSet[key(domain, t)]; }).length;
  }
  function save() {
    try {
      localStorage.setItem('ccc_tutorials_read', JSON.stringify(Object.keys(readSet)));
      localStorage.setItem('ccc_tutorials_last', JSON.stringify({ domain: DATA[state.domain].id, topic: state.topic }));
    } catch (e) { /* storage optional */ }
  }
  function domain() { return DATA[state.domain]; }
  function topic() { return domain().topics[state.topic]; }

  function matches() {
    var q = state.query.trim().toLowerCase();
    if (!q) return null;
    var d = domain(), out = [];
    d.topics.forEach(function (t, ti) {
      var hay = ((t.moduleTitle || '') + ' ' + t.title + ' ' + t.definition + ' ' +
        t.points.join(' ') + ' ' + (t.exercise || '')).toLowerCase();
      if (hay.indexOf(q) > -1) out.push({ di: state.domain, ti: ti });
    });
    out.sort(function (a, b) {
      var at = d.topics[a.ti].title.toLowerCase().indexOf(q) > -1 ? 0 : 1;
      var bt = d.topics[b.ti].title.toLowerCase().indexOf(q) > -1 ? 0 : 1;
      return at - bt || a.ti - b.ti;
    });
    return out.slice(0, 80);
  }

  function renderSyllabus() {
    var d = domain();
    var title = $('#tutorialDomainTitle'), desc = $('#tutorialDomainDesc');
    var list = $('#tutorialTopicList'); if (!list) return;
    var found = matches();
    if (found) {
      if (title) title.textContent = d.name + ' Search Results';
      if (desc) desc.textContent = found.length + ' ' + d.name + ' topic' + (found.length === 1 ? '' : 's') + ' found for “' + state.query.trim() + '”.';
      list.innerHTML = found.length ? found.map(function (m) {
        var md = DATA[m.di], mt = md.topics[m.ti];
        var active = m.di === state.domain && m.ti === state.topic;
        return '<button type="button" class="tutorial-topic-btn' + (active ? ' active' : '') +
          '" data-open-domain="' + esc(md.id) + '" data-open-topic="' + m.ti + '">' +
          '<span class="tutorial-topic-num">' + esc(md.icon) + '</span>' +
          '<span class="tutorial-topic-name">' + esc(mt.title) + (mt.moduleTitle ? '<small>' + esc(mt.moduleTitle) + '</small>' : '') + '</span>' +
          (readSet[key(md, mt)] ? '<span class="tutorial-read-check" aria-label="Read">✓</span>' : '') + '</button>';
      }).join('') : '<p class="tutorial-empty">No ' + esc(d.name) + ' topic found for “' + esc(state.query.trim()) + '”. Try another word.</p>';
    } else {
      if (title) title.textContent = d.name + ' Syllabus';
      if (desc) desc.textContent = d.desc;
      var btnHtml = function (t, i, label) {
        return '<button type="button" class="tutorial-topic-btn' + (i === state.topic ? ' active' : '') +
          '" data-open-domain="' + esc(d.id) + '" data-open-topic="' + i + '" aria-current="' + (i === state.topic) + '">' +
          '<span class="tutorial-topic-num">' + label + '</span>' +
          '<span class="tutorial-topic-name">' + esc(t.title) + '</span>' +
          (readSet[key(d, t)] ? '<span class="tutorial-read-check" aria-label="Read">✓</span>' : '') + '</button>';
      };
      if (d.modules) {
        var idx = 0;
        list.innerHTML = d.modules.map(function (m, mi) {
          var mDone = m.topics.filter(function (t) { return readSet[key(d, t)]; }).length;
          var head = '<div class="tutorial-module-head"><strong>' + esc(m.title) + '</strong>' +
            '<small>' + mDone + ' / ' + m.topics.length + ' read</small>' +
            '<span class="tutorial-mini-progress"><span style="width:' +
            (m.topics.length ? mDone * 100 / m.topics.length : 0) + '%"></span></span></div>';
          var items = m.topics.map(function (t, ti) {
            return btnHtml(t, idx++, (mi + 1) + '.' + (ti + 1));
          }).join('');
          return head + items;
        }).join('');
      } else {
        list.innerHTML = d.topics.map(function (t, i) { return btnHtml(t, i, i + 1); }).join('');
      }
    }
    $$('#tutorialTopicList [data-open-domain]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        closeSyllabus();
        openDomain(btn.dataset.openDomain, Number(btn.dataset.openTopic), false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
    var done = readCount(d), total = d.topics.length;
    var fill = $('#tutorialProgressFill'), text = $('#tutorialProgressText');
    if (fill) fill.style.width = (total ? done * 100 / total : 0) + '%';
    if (text) text.textContent = done + ' / ' + total + ' read · ' + d.name;
  }

  function moduleEndHtml(d, t) {
    if (!d.modules || t.moduleIndex == null) return '';
    var m = d.modules[t.moduleIndex];
    if (t.topicInModule !== m.topics.length - 1) return '';
    var test = (m.test || []).map(function (q, qi) {
      return '<div class="tutorial-mcq"><p><strong>Q' + (qi + 1) + '.</strong> ' + esc(q.q) + '</p>' +
        '<ol type="A">' + q.options.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ol>' +
        '<button type="button" class="btn btn-outline tutorial-answer-btn" data-answer="' +
        esc('ABCD'[q.answer] + '. ' + q.options[q.answer]) + '">Show Answer</button>' +
        '<p class="tutorial-answer" hidden></p></div>';
    }).join('');
    return '<div class="tutorial-module-end"><h4>📝 Module Assignment</h4><p>' + esc(m.assignment || '') + '</p>' +
      '<h4>🧪 Module Test — ' + esc(m.title) + '</h4>' + test + '</div>';
  }

  function tryCodeParts(d, t) {
    var code = t.code || '';
    var css = '', js = '', html = code;
    var styleMatch = html.match(/<style[^>]*>([\s\S]*?)<\/style>/i);
    if (styleMatch) { css = styleMatch[1].trim(); html = html.replace(styleMatch[0], ''); }
    var scriptMatch = html.match(/<script[^>]*>([\s\S]*?)<\/script>/i);
    if (scriptMatch) { js = scriptMatch[1].trim(); html = html.replace(scriptMatch[0], ''); }
    var bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
    if (bodyMatch) html = bodyMatch[1];
    html = html.replace(/<!DOCTYPE[^>]*>/gi, '').replace(/<\/?(html|head|body)[^>]*>/gi, '')
      .replace(/<meta[^>]*>/gi, '').replace(/<title>[\s\S]*?<\/title>/gi, '').trim();
    if (d.id === 'javascript') {
      if (!js && !/<[a-z]/i.test(code)) { js = code; html = ''; }
      var logger = 'var __out=document.getElementById("ccc-out");' +
        'console.log=function(){var a=[].slice.call(arguments).map(function(x){return typeof x==="object"?JSON.stringify(x):String(x)}).join(" ");' +
        'if(__out)__out.textContent+=a+"\\n";};\n';
      js = logger + js;
      html = '<h2>' + esc(t.title) + '</h2><p>Output:</p><pre id="ccc-out" ' +
        'style="background:#282A35;color:#2ED39A;padding:16px;border-radius:10px;white-space:pre-wrap"></pre>' + html;
    }
    if (!html) html = '<h2>' + esc(t.title) + '</h2><p>Edit the code and press Run.</p>';
    return { html: html, css: css, js: js };
  }

  function renderNotes() {
    var box = $('#tutorialNotes'); if (!box) return;
    var d = domain(), t = topic();
    var isRead = !!readSet[key(d, t)];
    var canTry = ['html', 'css', 'javascript'].indexOf(d.id) > -1 && t.code;
    var crumb = esc(d.icon) + ' ' + esc(d.name) +
      (t.moduleTitle ? ' &nbsp;›&nbsp; ' + esc(t.moduleTitle) : '') +
      ' &nbsp;›&nbsp; Topic ' + (state.topic + 1) + ' of ' + d.topics.length;
    var marks = [];
    try { marks = JSON.parse(localStorage.getItem('ccc_bookmarks') || '[]'); } catch (e) {}
    var myHash = topicHash(d, t);
    var bookmarked = marks.some(function (m) { return m.hash === myHash; });
    var fontScale = 100;
    try { fontScale = Number(localStorage.getItem('ccc_notes_font') || 100) || 100; } catch (e) {}
    box.style.fontSize = fontScale + '%';
    box.innerHTML =
      '<p class="tutorial-breadcrumb">' + crumb + '</p>' +
      '<div class="notes-toolbar" role="toolbar" aria-label="Notes Tools">' +
        '<button type="button" class="btn btn-outline" id="notesBookmark" aria-pressed="' + bookmarked + '">' + (bookmarked ? '🔖 Bookmarked' : '🔖 Bookmark') + '</button>' +
        '<button type="button" class="btn btn-outline" id="notesShare">🔗 Share</button>' +
        '<button type="button" class="btn btn-outline" id="notesDownload">⬇ Download Notes</button>' +
        '<button type="button" class="btn btn-outline" id="notesPrint">🖨 Print</button>' +
        '<span class="notes-font"><button type="button" class="btn btn-outline" id="notesFontDown" aria-label="Smaller Text">A−</button>' +
        '<button type="button" class="btn btn-outline" id="notesFontUp" aria-label="Bigger Text">A+</button></span>' +
      '</div>' +
      '<p class="notes-shortcuts">Shortcuts: <kbd>/</kbd> search · <kbd>←</kbd> <kbd>→</kbd> previous / next topic</p>' +
      '<h3>' + esc(t.title) + '</h3>' +
      '<h4>Explanation</h4><p class="tutorial-definition">' + esc(t.definition) + '</p>' +
      '<h4>Key Points</h4><ul class="tutorial-points">' +
        t.points.map(function (pt) { return '<li>' + esc(pt) + '</li>'; }).join('') + '</ul>' +
      (t.code ? '<h4>Example <button type="button" class="btn btn-outline copy-code-btn" id="notesCopyCode">📋 Copy Code</button></h4><pre class="tutorial-code"><code>' + esc(t.code) + '</code></pre>' : '') +
      (t.output ? '<div class="tutorial-note-box output"><h4>▶ Output / Result</h4><pre>' + esc(t.output) + '</pre></div>' : '') +
      (canTry ? '<button type="button" class="btn btn-primary tutorial-try" id="tutorialTry">▶ Try It in Playground</button>' :
        (t.tryTemplate ? '<button type="button" class="btn btn-primary tutorial-try" id="tutorialTry">▶ Try It in Playground</button>' : '')) +
      (t.exercise ? '<div class="tutorial-note-box exercise"><h4>✍️ Practice Exercise</h4><p>' + esc(t.exercise) + '</p></div>' : '') +
      (t.mistake ? '<div class="tutorial-note-box mistake"><h4>⚠️ Common Mistake</h4><p>' + esc(t.mistake) + '</p></div>' : '') +
      (t.interview ? '<div class="tutorial-note-box interview"><h4>🎤 Interview / Viva Question</h4>' +
        '<p><strong>Q:</strong> ' + esc(t.interview.q) + '</p><p><strong>A:</strong> ' + esc(t.interview.a) + '</p></div>' : '') +
      moduleEndHtml(d, t) +
      '<div class="tutorial-actions">' +
        '<button type="button" class="btn btn-outline" id="tutorialPrev"' + (state.topic === 0 ? ' disabled' : '') + '>← Previous</button>' +
        '<button type="button" class="btn ' + (isRead ? 'btn-outline' : 'btn-primary') + '" id="tutorialMarkRead" aria-pressed="' + isRead + '">' +
          (isRead ? '✓ Read — Tap to Undo' : 'Mark as Read') + '</button>' +
        '<button type="button" class="btn btn-outline" id="tutorialNext"' + (state.topic === d.topics.length - 1 ? ' disabled' : '') + '>Next →</button>' +
      '</div>';
    var prev = $('#tutorialPrev'), next = $('#tutorialNext'), mark = $('#tutorialMarkRead'), tryBtn = $('#tutorialTry');
    if (prev) prev.addEventListener('click', function () { if (state.topic > 0) openDomain(domain().id, state.topic - 1, false); });
    if (next) next.addEventListener('click', function () {
      if (state.topic < domain().topics.length - 1) openDomain(domain().id, state.topic + 1, false);
    });
    if (mark) mark.addEventListener('click', function () {
      var k = key(domain(), topic());
      if (readSet[k]) delete readSet[k]; else readSet[k] = true;
      save(); renderAll();
    });
    function notesToast(msg) {
      var wrap = $('#toastWrap'); if (!wrap) return;
      var el = document.createElement('div'); el.className = 'toast'; el.textContent = msg;
      wrap.appendChild(el); setTimeout(function () { el.remove(); }, 3400);
    }
    function copyText(text, msg) {
      function done() { notesToast(msg); }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { fallback(); });
      } else fallback();
      function fallback() {
        var ta = document.createElement('textarea');
        ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); done(); } catch (e) { notesToast('Copy nahi hua — manually select karo'); }
        ta.remove();
      }
    }
    var bm = $('#notesBookmark');
    if (bm) bm.addEventListener('click', function () {
      var list = [];
      try { list = JSON.parse(localStorage.getItem('ccc_bookmarks') || '[]'); } catch (e) {}
      var exists = list.some(function (m) { return m.hash === myHash; });
      list = exists ? list.filter(function (m) { return m.hash !== myHash; })
        : [{ domain: d.id, domainName: d.name, topic: state.topic, title: t.title, hash: myHash, ts: Date.now() }].concat(list);
      try { localStorage.setItem('ccc_bookmarks', JSON.stringify(list.slice(0, 200))); } catch (e) {}
      notesToast(exists ? 'Bookmark removed' : '🔖 Bookmarked — #/bookmarks me milega');
      window.dispatchEvent(new Event('ccc:bookmark'));
      renderNotes();
    });
    var sh = $('#notesShare');
    if (sh) sh.addEventListener('click', function () {
      var url = location.origin + location.pathname + myHash;
      if (navigator.share) navigator.share({ title: t.title + ' — ClickCodeCrack', url: url }).catch(function () {});
      else copyText(url, '🔗 Topic link copied');
    });
    var cc = $('#notesCopyCode');
    if (cc) cc.addEventListener('click', function () { copyText(t.code || '', '📋 Code copied'); });
    var dl = $('#notesDownload');
    if (dl) dl.addEventListener('click', function () {
      var text = t.title + ' — ' + d.name + ' (ClickCodeCrack)\n\nExplanation:\n' + t.definition +
        '\n\nKey Points:\n' + t.points.map(function (x) { return '- ' + x; }).join('\n') +
        (t.code ? '\n\nExample:\n' + t.code : '') +
        (t.output ? '\n\nOutput:\n' + t.output : '') +
        (t.exercise ? '\n\nPractice Exercise:\n' + t.exercise : '') +
        (t.mistake ? '\n\nCommon Mistake:\n' + t.mistake : '') +
        (t.interview ? '\n\nInterview Q: ' + t.interview.q + '\nA: ' + t.interview.a : '') +
        '\n\nSource: ' + location.origin + location.pathname + myHash;
      var blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = slugify(d.name + '-' + t.title) + '-notes.txt';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
      notesToast('⬇ Notes download ho gaye');
    });
    var pr = $('#notesPrint');
    if (pr) pr.addEventListener('click', function () { window.print(); });
    function setFont(delta) {
      var v = 100;
      try { v = Number(localStorage.getItem('ccc_notes_font') || 100) || 100; } catch (e) {}
      v = Math.max(85, Math.min(130, v + delta));
      try { localStorage.setItem('ccc_notes_font', String(v)); } catch (e) {}
      box.style.fontSize = v + '%';
    }
    var fd = $('#notesFontDown'), fu = $('#notesFontUp');
    if (fd) fd.addEventListener('click', function () { setFont(-10); });
    if (fu) fu.addEventListener('click', function () { setFont(10); });
    if (tryBtn) tryBtn.addEventListener('click', function () {
      if (window.CCC_FEATURES) {
        if (canTry && window.CCC_FEATURES.loadCode) window.CCC_FEATURES.loadCode(tryCodeParts(domain(), topic()));
        else window.CCC_FEATURES.loadTemplate(topic().tryTemplate, true);
      }
      location.hash = '#/playground';
    });
    $$('#tutorialNotes .tutorial-answer-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var ans = btn.parentElement.querySelector('.tutorial-answer');
        if (ans) { ans.textContent = 'Answer: ' + btn.dataset.answer; ans.hidden = false; }
        btn.hidden = true;
      });
    });
  }

  var CATALOG_DESC = {
    html: 'Structure every web page — 9 modules, 81 topics with projects.',
    css: 'Design and layout — Flexbox, Grid, responsive design and animation.',
    javascript: 'Make websites interactive — DOM, async, APIs and projects.',
    python: 'Programming, OOP, Flask, databases and automation.',
    java: 'OOP, collections, multithreading, JDBC and Spring Boot basics.',
    react: 'Components, Hooks, routing, APIs and industry projects.',
    node: 'Backend JavaScript — Express, REST APIs, auth and deployment.',
    sql: 'SQL & DBMS — queries, joins, normalization and transactions.',
    dsa: 'Data structures and algorithms with Java, placement ready.',
    gate: 'Complete GATE CS preparation — 130 topics with practice questions.'
  };
  var CATALOG_BADGE = { html: 'H5', css: 'C3', javascript: 'JS', python: 'Py', java: 'Ja',
    react: 'Re', node: 'Nd', sql: 'SQL', dsa: 'DSA', gate: 'GATE' };
  var CATALOG_SPECIAL = [
    { name: 'How To', badge: 'How', color: '#04AA6D', desc: 'Ready-made website snippets and templates you can copy and customize.', target: 'templates' },
    { name: 'Tools', badge: '⚒', color: '#595959', desc: 'Browser tools for coding practice — editor, templates and challenges.', target: 'playground' },
    { name: 'Playground Spaces', badge: 'PS', color: '#282A35', desc: 'Create a website directly in your browser and preview it live.', target: 'playground' },
    { name: 'Code Editor', badge: '</>', color: '#0b7a43', desc: 'Write HTML, CSS and JavaScript with instant preview.', target: 'playground' },
    { name: 'Typing Speed Test', badge: '⌨', color: '#d97706', desc: 'Warm up with a daily logic and coding challenge.', target: 'logiclagao' },
    { name: 'Code Game', badge: '🎮', color: '#7c3aed', desc: 'Learn by playing — daily LogicLagao challenge questions.', target: 'logiclagao' },
    { name: 'CrackAI', badge: 'AI', color: '#0891b2', desc: 'Ask coding questions and get instant beginner-friendly help.', target: 'crackai' },
    { name: 'LogicLagao', badge: 'LL', color: '#dc2626', desc: 'One DSA/logic question every day with timer and streak.', target: 'logiclagao' }
  ];
  function renderCatalog(filter) {
    var grid = $('#catalogGrid'); if (!grid) return;
    var q = (filter || '').trim().toLowerCase();
    var cards = DATA.map(function (d) {
      return { name: d.name, badge: CATALOG_BADGE[d.id] || d.icon || d.name.slice(0, 2),
        color: d.color || '#04AA6D', desc: CATALOG_DESC[d.id] || d.desc || '',
        meta: d.topics.length + ' topics' + (d.modules ? ' · ' + d.modules.length + ' modules' : ''),
        domain: d.id };
    }).concat(CATALOG_SPECIAL.map(function (c) {
      return { name: c.name, badge: c.badge, color: c.color, desc: c.desc, meta: 'Open →', target: c.target };
    }));
    var shown = cards.filter(function (c) {
      return !q || (c.name + ' ' + c.desc).toLowerCase().indexOf(q) > -1;
    });
    grid.innerHTML = shown.map(function (c) {
      return '<button type="button" class="catalog-card" ' +
        (c.domain ? 'data-catalog-domain="' + esc(c.domain) + '"' : 'data-catalog-target="' + esc(c.target) + '"') + '>' +
        '<span class="catalog-badge" style="background:' + esc(c.color) + '">' + esc(c.badge) + '</span>' +
        '<strong>' + esc(c.name) + '</strong><span class="catalog-desc">' + esc(c.desc) + '</span>' +
        '<small>' + esc(c.meta) + '</small></button>';
    }).join('');
    var empty = $('#catalogEmpty'); if (empty) empty.hidden = shown.length > 0;
    $$('#catalogGrid [data-catalog-domain]').forEach(function (btn) {
      btn.addEventListener('click', function () { openDomain(btn.dataset.catalogDomain, 0, true); });
    });
    $$('#catalogGrid [data-catalog-target]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        location.hash = '#/' + btn.dataset.catalogTarget;
      });
    });
  }

  function openSyllabus() {
    var dr = $('#tutorialSyllabus'), bd = $('#syllabusBackdrop'), btn = $('#syllabusOpenBtn');
    if (!dr) return;
    dr.classList.add('open'); dr.setAttribute('aria-hidden', 'false');
    if (bd) { bd.hidden = false; requestAnimationFrame(function () { bd.classList.add('open'); }); }
    if (btn) btn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('syllabus-open');
    var active = dr.querySelector('.tutorial-topic-btn.active');
    if (active) setTimeout(function () { active.scrollIntoView({ block: 'center' }); }, 320);
    var close = $('#syllabusCloseBtn'); if (close) close.focus({ preventScroll: true });
  }
  function closeSyllabus() {
    var dr = $('#tutorialSyllabus'), bd = $('#syllabusBackdrop'), btn = $('#syllabusOpenBtn');
    if (!dr || !dr.classList.contains('open')) return;
    dr.classList.remove('open'); dr.setAttribute('aria-hidden', 'true');
    if (bd) { bd.classList.remove('open'); setTimeout(function () { bd.hidden = true; }, 260); }
    if (btn) btn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('syllabus-open');
  }
  function renderSearchResults() {
    var box = $('#tutorialSearchResults'); if (!box) return;
    var found = matches();
    if (!found) { box.hidden = true; box.innerHTML = ''; return; }
    var d = domain();
    box.hidden = false;
    box.innerHTML = '<h4>' + found.length + ' ' + esc(d.name) + ' topic' + (found.length === 1 ? '' : 's') +
      ' found for \u201c' + esc(state.query.trim()) + '\u201d</h4>' +
      (found.length ? found.map(function (m) {
        var mt = d.topics[m.ti];
        return '<button type="button" class="tutorial-topic-btn' + (m.ti === state.topic ? ' active' : '') +
          '" data-search-topic="' + m.ti + '"><span class="tutorial-topic-name">' + esc(mt.title) +
          (mt.moduleTitle ? '<small>' + esc(mt.moduleTitle) + '</small>' : '') + '</span></button>';
      }).join('') : '<p class="tutorial-empty">No ' + esc(d.name) + ' topic found. Try another word.</p>');
    $$('#tutorialSearchResults [data-search-topic]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.query = '';
        var inp = $('#tutorialSearch'); if (inp) inp.value = '';
        openDomain(domain().id, Number(btn.dataset.searchTopic), false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }
  function renderAll() { renderSyllabus(); renderSearchResults(); renderNotes(); updateCurrentLabel(); }
  function updateCurrentLabel() {
    var el = $('#tutorialCurrentLabel'); if (!el) return;
    var d = domain(), t = topic();
    el.textContent = d.icon + ' ' + d.name + ' \u203a ' + t.title + ' \u00b7 Topic ' + (state.topic + 1) + ' of ' + d.topics.length;
  }
  function slugify(title) {
    return String(title).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }
  function topicHash(d, t) { return '#/domain/' + d.id + '/' + slugify(t.title); }
  function setView(view) {
    $$('main > section').forEach(function (sec) {
      if (view === 'catalog') sec.hidden = sec.id !== 'catalog';
      else if (view === 'domain') sec.hidden = sec.id !== 'tutorials';
      else sec.hidden = (sec.id === 'catalog' || sec.id === 'tutorials' ||
        sec.classList.contains('page-view')) ? true :
        (sec.id === 'dashboard' ? sec.hidden : false);
    });
    document.body.dataset.view = view;
  }
  function selectDomain(id, topicIndex) {
    var di = DATA.findIndex(function (d) { return d.id === id; });
    if (di < 0) return false;
    if (di !== state.domain) {
      state.query = '';
      var searchInput = $('#tutorialSearch');
      if (searchInput) searchInput.value = '';
    }
    state.domain = di;
    state.topic = Math.max(0, Math.min(topicIndex || 0, DATA[di].topics.length - 1));
    save(); renderAll();
    var pt = $('#tutorialPageTitle');
    if (pt) pt.textContent = DATA[di].name + ' Tutorial & Notes';
    var pd = $('#tutorialPageDesc');
    if (pd) pd.textContent = DATA[di].desc || '';
    var search = $('#tutorialSearch');
    if (search) {
      search.placeholder = 'Search ' + DATA[di].name + ' topics…';
      search.setAttribute('aria-label', 'Search ' + DATA[di].name + ' Topics');
    }
    document.title = DATA[di].name + ' Tutorial, Syllabus & Notes — ClickCodeCrack';
    try {
      var t = DATA[di].topics[state.topic];
      var item = { domain: DATA[di].id, domainName: DATA[di].name, topic: state.topic,
        title: t.title, hash: topicHash(DATA[di], t), ts: Date.now() };
      localStorage.setItem('ccc_last_topic', JSON.stringify(item));
      var recent = JSON.parse(localStorage.getItem('ccc_recent_topics') || '[]')
        .filter(function (r) { return r.hash !== item.hash; });
      recent.unshift(item);
      localStorage.setItem('ccc_recent_topics', JSON.stringify(recent.slice(0, 8)));
      var days = JSON.parse(localStorage.getItem('ccc_activity_days') || '[]');
      var now = new Date();
      var dk = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
      if (days.indexOf(dk) === -1) { days.push(dk); localStorage.setItem('ccc_activity_days', JSON.stringify(days.slice(-120))); }
      window.dispatchEvent(new Event('ccc:topic'));
    } catch (e) { /* storage optional */ }
    return true;
  }
  function openDomain(id, topicIndex, scroll) {
    var di = DATA.findIndex(function (d) { return d.id === id; });
    if (di < 0) return;
    var t = DATA[di].topics[Math.max(0, Math.min(topicIndex || 0, DATA[di].topics.length - 1))];
    var hash = topicHash(DATA[di], t);
    if (location.hash === hash) { selectDomain(id, topicIndex); setView('domain'); }
    else location.hash = hash;
  }
  function router() {
    var hash = location.hash || '';
    var m = hash.match(/^#\/domain\/([a-z0-9-]+)(?:\/([a-z0-9-]+))?/);
    if (m) {
      var di = DATA.findIndex(function (d) { return d.id === m[1]; });
      if (di > -1) {
        var ti = 0;
        if (m[2]) {
          var found = DATA[di].topics.findIndex(function (t) { return slugify(t.title) === m[2]; });
          if (found < 0) {
            /* Old combined-topic links (pre-split) map to the first split topic. */
            var oldWords = m[2].split('-').filter(function (w) { return w && w !== 'and'; });
            var best = -1, bestScore = 0;
            DATA[di].topics.forEach(function (t, idx) {
              var words = slugify(t.title).split('-');
              var score = words.filter(function (w) { return oldWords.indexOf(w) > -1; }).length;
              if (score > bestScore) { bestScore = score; best = idx; }
            });
            if (bestScore >= 1) found = best;
          }
          if (found > -1) ti = found;
        }
        selectDomain(m[1], ti);
        setView('domain');
        window.scrollTo(0, 0);
        return;
      }
    }
    if (hash === '#/tutorials') {
      setView('catalog');
      document.title = 'All Tutorials — ClickCodeCrack';
      window.scrollTo(0, 0);
      return;
    }
    setView('home');
    if (hash && hash.length > 1 && hash.indexOf('#/') !== 0) {
      var el = document.getElementById(hash.slice(1));
      if (el) setTimeout(function () { el.scrollIntoView({ block: 'start' }); }, 30);
    }
  }
  function buildStrip() {
    var track = $('.lang-subnav-track'); if (!track) return;
    track.innerHTML = DATA.map(function (d) {
      return '<button type="button" data-strip-domain="' + esc(d.id) + '">' +
        esc(d.name.toUpperCase()) + '</button>';
    }).join('') +
      '<button type="button" data-strip-target="logiclagao">LOGICLAGAO</button>' +
      '<button type="button" data-strip-target="crackai">CRACKAI</button>';
    $$('[data-strip-domain]', track).forEach(function (btn) {
      btn.addEventListener('click', function () { location.hash = '#/domain/' + btn.dataset.stripDomain; });
    });
    $$('[data-strip-target]', track).forEach(function (btn) {
      btn.addEventListener('click', function () { location.hash = '#/' + btn.dataset.stripTarget; });
    });
  }
  function init() {
    if (!DATA.length || !$('#tutorialTopicList')) return;
    renderAll();
    renderCatalog('');
    buildStrip();
    router();
    window.addEventListener('hashchange', router);
    var cf = $('#catalogFilter');
    if (cf) cf.addEventListener('input', function () { renderCatalog(cf.value); });
    var search = $('#tutorialSearch');
    if (search) search.addEventListener('input', function () { state.query = search.value; renderSyllabus(); renderSearchResults(); });
    var openBtn = $('#syllabusOpenBtn');
    if (openBtn) openBtn.addEventListener('click', openSyllabus);
    var closeBtn = $('#syllabusCloseBtn');
    if (closeBtn) closeBtn.addEventListener('click', function () { closeSyllabus(); if (openBtn) openBtn.focus(); });
    var backdrop = $('#syllabusBackdrop');
    if (backdrop) backdrop.addEventListener('click', closeSyllabus);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeSyllabus();
    });
    var clear = $('#tutorialSearchClear');
    if (clear) clear.addEventListener('click', function () {
      state.query = ''; if (search) { search.value = ''; search.focus(); } renderSyllabus(); renderSearchResults();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  window.CCC_TUTORIALS_UI = { openDomain: openDomain, data: DATA, state: state, readSet: readSet };
})();
