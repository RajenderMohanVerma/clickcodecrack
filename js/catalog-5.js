window.CCC_EXTRA_5=[
  {
    "id": "intro-programming",
    "name": "Intro to Programming",
    "icon": "💡",
    "color": "#7c3aed",
    "desc": "Start coding from zero: how computers follow instructions, store data, make decisions, repeat work and break big problems into small functions.",
    "topics": [
      {
        "title": "What Is Programming?",
        "definition": "Programming is writing precise step-by-step instructions that a computer follows to solve a problem. The instructions are written in a programming language such as Python, Java or JavaScript.",
        "points": [
          "A program takes input, processes it, and produces output.",
          "Computers do exactly what you write, not what you meant.",
          "Good programmers first understand the problem, then write code."
        ],
        "code": "print('Hello, Coder!')\nname = input('Your name: ')\nprint('Welcome,', name)",
        "output": "Hello, Coder!\nYour name: Aarav\nWelcome, Aarav",
        "exercise": "Write a program that asks for your city and prints a greeting with it.",
        "mistake": "Jumping into code before understanding what the output should be.",
        "interview": {
          "q": "What is the difference between hardware and software?",
          "a": "Hardware is the physical machine; software is the set of instructions, like your program, that tells the hardware what to do."
        }
      },
      {
        "title": "Algorithms and Flowcharts",
        "definition": "An algorithm is a clear, ordered plan for solving a problem, written before or without code. A flowchart draws that plan with shapes: ovals for start/end, rectangles for steps and diamonds for decisions.",
        "points": [
          "Write steps in order; one unclear step can break the whole plan.",
          "Every decision diamond needs a yes path and a no path.",
          "A good algorithm finishes in a limited number of steps."
        ],
        "code": "Algorithm: Check even or odd\n1. Start\n2. Read number n\n3. If n % 2 == 0, print 'Even'\n4. Else print 'Odd'\n5. Stop",
        "output": "For n = 7, the output is: Odd",
        "exercise": "Write an algorithm to find the largest of three numbers.",
        "mistake": "Writing vague steps like 'do the calculation' instead of the exact operation.",
        "interview": {
          "q": "Why write an algorithm before coding?",
          "a": "It separates thinking from syntax, so logic errors are caught early and the same plan can be coded in any language."
        }
      },
      {
        "title": "Variables and Data Types",
        "definition": "A variable is a named box in memory that stores a value which can change while the program runs. Every value has a data type, such as integer, decimal, text (string) or true/false (boolean).",
        "points": [
          "Use meaningful names: total_marks is clearer than x.",
          "Text goes in quotes; numbers do not.",
          "The type decides which operations are allowed, e.g. you cannot divide text."
        ],
        "code": "age = 20          # integer\nprice = 499.50    # decimal\nname = 'Meera'    # string\nis_student = True # boolean\nprint(name, age)",
        "output": "Meera 20",
        "exercise": "Create variables for a product name, price and quantity, then print them.",
        "mistake": "Using a variable before giving it a value, which causes an error.",
        "interview": {
          "q": "What is a variable?",
          "a": "A named storage location in memory whose value can change during program execution."
        }
      },
      {
        "title": "Operators and Expressions",
        "definition": "Operators are symbols that perform actions on values: arithmetic (+, -, *, /, %), comparison (==, !=, >, <) and logical (and, or, not). An expression is a combination of values and operators that produces a result.",
        "points": [
          "% gives the remainder: 10 % 3 is 1, useful for even/odd checks.",
          "== compares two values; single = assigns a value.",
          "Multiplication and division happen before addition and subtraction."
        ],
        "code": "marks = 80 + 90\naverage = marks / 2\npassed = average >= 40 and marks > 0\nprint(average, passed)",
        "output": "85.0 True",
        "exercise": "Calculate the area and perimeter of a rectangle with length 10 and width 6.",
        "mistake": "Using = instead of == when comparing, a classic beginner bug.",
        "interview": {
          "q": "What does the modulo operator % do?",
          "a": "It returns the remainder after division, e.g. 17 % 5 equals 2."
        }
      },
      {
        "title": "Conditions and Decisions",
        "definition": "Conditional statements let a program choose different paths based on whether a test is true or false, using if, else if and else. This is how programs handle marks to grades, login checks and discounts.",
        "points": [
          "Only the first true branch runs; the rest are skipped.",
          "Indent the block under if consistently, or the logic breaks.",
          "Combine tests with and/or for rules like age >= 18 and has_id."
        ],
        "code": "marks = 72\nif marks >= 90:\n    grade = 'A'\nelif marks >= 60:\n    grade = 'B'\nelse:\n    grade = 'C'\nprint('Grade:', grade)",
        "output": "Grade: B",
        "exercise": "Print 'Eligible to vote' if age is 18 or more, else print the years left.",
        "mistake": "Writing conditions in the wrong order, e.g. checking >= 60 before >= 90 so A grades never appear.",
        "interview": {
          "q": "What is the difference between if and elif?",
          "a": "if starts a decision; elif adds another test that is checked only when all previous tests were false."
        }
      },
      {
        "title": "Loops and Repetition",
        "definition": "Loops repeat a block of code without rewriting it: a for loop runs a known number of times, while a while loop runs until a condition becomes false. Loops power tables, lists and repeated calculations.",
        "points": [
          "A loop needs a start, a stopping condition and an update.",
          "range(1, 6) gives 1 to 5; the end value is excluded.",
          "Forgetting to update the counter creates an endless infinite loop."
        ],
        "code": "total = 0\nfor i in range(1, 6):\n    total = total + i\nprint('Sum 1 to 5 =', total)",
        "output": "Sum 1 to 5 = 15",
        "exercise": "Print the multiplication table of 7 using a loop.",
        "mistake": "Off-by-one errors: starting at 0 or stopping one step early or late.",
        "interview": {
          "q": "When do you use a while loop instead of a for loop?",
          "a": "Use while when you do not know in advance how many repetitions are needed, e.g. reading input until the user types 'quit'."
        }
      },
      {
        "title": "Functions and Debugging",
        "definition": "A function is a reusable named block that takes inputs (parameters), does a task and can return a result. Debugging is the skill of finding and fixing errors by reading messages, printing values and testing small parts.",
        "points": [
          "Define once with def, then call the function many times.",
          "return sends a value back; print only displays it.",
          "Fix one error at a time and re-run after each change."
        ],
        "code": "def square(n):\n    return n * n\n\nprint(square(5))\nprint(square(12))",
        "output": "25\n144",
        "exercise": "Write a function that returns the larger of two numbers and test it thrice.",
        "mistake": "Calling a function before defining it, or forgetting return so it gives None.",
        "interview": {
          "q": "Why are functions useful?",
          "a": "They avoid repetition, make code easier to read and test, and let one fix apply everywhere the function is used."
        }
      }
    ]
  },
  {
    "id": "intro-html-css",
    "name": "Intro to HTML & CSS",
    "icon": "🎨",
    "color": "#e34f26",
    "desc": "Build your first web pages: structure content with HTML tags, then style colour, spacing and layout with CSS.",
    "topics": [
      {
        "title": "HTML Page Structure",
        "definition": "Every HTML page has a doctype, an html element, a head with page information, and a body with visible content. Tags usually come in opening and closing pairs that wrap content.",
        "points": [
          "<!DOCTYPE html> tells the browser to use modern standards mode.",
          "The title in head appears on the browser tab and in search results.",
          "Meta viewport makes the page scale correctly on mobile phones."
        ],
        "code": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>My Page</title>\n</head>\n<body>\n  <h1>Hello World</h1>\n</body>\n</html>",
        "output": "A web page showing the heading 'Hello World' with tab title 'My Page'.",
        "exercise": "Create a page with your name as the heading and one paragraph about you.",
        "mistake": "Putting visible content inside head instead of body, so it does not display properly.",
        "interview": {
          "q": "What is the difference between head and body?",
          "a": "Head holds metadata like title and charset that is not shown on the page; body holds everything the visitor sees."
        }
      },
      {
        "title": "Text, Links and Images",
        "definition": "Headings h1 to h6 organise text, p makes paragraphs, a creates links with the href attribute, and img shows images using src and alt text. Strong and em add importance and emphasis.",
        "points": [
          "Use one h1 for the main title, then h2, h3 in order.",
          "Alt text describes the image for screen readers and broken links.",
          "target=\"_blank\" opens a link in a new tab; add rel=\"noopener\" for safety."
        ],
        "code": "<h1>Learn Coding</h1>\n<p>Start with <strong>HTML</strong> today.</p>\n<a href=\"https://example.com\">Visit site</a>\n<img src=\"cat.jpg\" alt=\"A cat sitting\">",
        "output": "A heading, a paragraph with bold HTML, a clickable link and an image.",
        "exercise": "Make a small profile: heading, two paragraphs, one link and one image with alt text.",
        "mistake": "Forgetting alt text, or using heading tags just to make text big instead of for structure.",
        "interview": {
          "q": "Why is alt text important?",
          "a": "It makes images accessible to screen-reader users and shows meaningful text if the image fails to load."
        }
      },
      {
        "title": "Lists and Tables",
        "definition": "Unordered lists (ul) show bullets, ordered lists (ol) show numbers, and each item uses li. Tables use table, tr for rows, th for header cells and td for data cells.",
        "points": [
          "Lists suit menus, steps and feature points.",
          "Use th for column headings so screen readers can announce them.",
          "Tables are for data, not for page layout."
        ],
        "code": "<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n</ul>\n<table>\n  <tr><th>Name</th><th>Marks</th></tr>\n  <tr><td>Asha</td><td>90</td></tr>\n</table>",
        "output": "A bulleted list of two items and a two-column marks table.",
        "exercise": "Build a table of 4 subjects with marks, plus an ordered list of your study steps.",
        "mistake": "Putting li outside ul/ol, or td directly inside table without a tr row.",
        "interview": {
          "q": "When should you use ol instead of ul?",
          "a": "Use ol when order matters, like recipe steps or rankings; use ul when items are just a collection."
        }
      },
      {
        "title": "Forms and Inputs",
        "definition": "Forms collect user data with input, textarea, select and button elements. Each field should have a label linked by for and id, and a name so its value can be submitted.",
        "points": [
          "type controls the field: text, email, password, number, date, checkbox.",
          "required makes the browser block empty submission.",
          "Placeholder is a hint, not a replacement for a label."
        ],
        "code": "<form>\n  <label for=\"email\">Email</label>\n  <input type=\"email\" id=\"email\" name=\"email\" required>\n  <button type=\"submit\">Join</button>\n</form>",
        "output": "An email field with a label and a Join button; invalid emails are rejected by the browser.",
        "exercise": "Build a signup form with name, email, password and a course dropdown.",
        "mistake": "Missing name attributes, so submitted data arrives empty even though fields look filled.",
        "interview": {
          "q": "Why connect label and input with for/id?",
          "a": "Clicking the label focuses the field, and screen readers announce the label when the field is reached."
        }
      },
      {
        "title": "CSS Basics and Selectors",
        "definition": "CSS styles HTML using rules: a selector chooses elements, then declarations set properties like color and font-size. You can select by tag, by class with a dot, or by id with a hash.",
        "points": [
          "Class selectors are reusable; ids should be unique per page.",
          "Later rules and more specific selectors win when styles conflict.",
          "Keep CSS in a separate .css file linked with the link tag."
        ],
        "code": ".card {\n  color: #222;\n  background: #eef6ff;\n  font-size: 18px;\n}\nh1 { text-align: center; }",
        "output": "Elements with class card get dark text on a light blue background; headings are centred.",
        "exercise": "Style a heading and paragraph with a class: change colour, size and alignment.",
        "mistake": "Writing class=\"card\" in HTML but .Card in CSS; selectors are case-sensitive.",
        "interview": {
          "q": "What is the difference between class and id selectors?",
          "a": "A class can be reused on many elements; an id must be unique and has higher specificity."
        }
      },
      {
        "title": "Box Model and Flexbox Layout",
        "definition": "Every element is a box made of content, padding inside, a border, and margin outside. Flexbox arranges boxes in a row or column with display:flex, gap, justify-content and align-items.",
        "points": [
          "box-sizing: border-box makes width include padding and border.",
          "Padding adds space inside; margin adds space outside.",
          "flex-wrap: wrap lets items move to the next line on small screens."
        ],
        "code": ".row {\n  display: flex;\n  gap: 16px;\n  justify-content: space-between;\n  align-items: center;\n}\n.box { padding: 12px; border: 1px solid #ccc; }",
        "output": "Boxes sit in one row with even gaps, spread apart and vertically centred.",
        "exercise": "Make three pricing boxes in a flex row with padding, borders and gaps.",
        "mistake": "Confusing margin and padding, then wondering why backgrounds do not cover the space.",
        "interview": {
          "q": "What does box-sizing: border-box do?",
          "a": "It includes padding and border inside the declared width, so layouts are easier to predict."
        }
      },
      {
        "title": "Hover Effects, Transitions and Variables",
        "definition": "CSS variables store reusable values like brand colours, :hover styles elements under the mouse, and transition animates changes smoothly instead of jumping. Together they make pages feel polished.",
        "points": [
          "Define variables in :root and use them with var(--name).",
          "Transition the property that changes, e.g. background .3s.",
          "Do not rely on hover alone; touch screens have no hover."
        ],
        "code": ":root { --brand: #04aa6d; }\n.btn {\n  background: var(--brand);\n  color: white;\n  transition: background .3s, transform .3s;\n}\n.btn:hover { background: #038857; transform: translateY(-2px); }",
        "output": "A green button that darkens and lifts slightly, smoothly, on hover.",
        "exercise": "Create a button using a colour variable and a hover transition; then change the variable once.",
        "mistake": "Animating everything with transition: all, which can cause slow, janky effects.",
        "interview": {
          "q": "Why use CSS variables?",
          "a": "One change in :root updates every place the variable is used, keeping themes consistent."
        }
      }
    ]
  },
  {
    "id": "rwd",
    "name": "RWD - Responsive Web Design",
    "icon": "📱",
    "color": "#0ea5e9",
    "desc": "Make one website look great on phones, tablets and desktops using fluid layouts, flexible media and media queries.",
    "topics": [
      {
        "title": "Mobile-First Thinking",
        "definition": "Responsive design means a page adapts to any screen size instead of needing separate sites. Mobile-first means designing the small-screen layout first, then adding complexity for larger screens.",
        "points": [
          "Most visitors often arrive on phones, so small screens come first.",
          "Start with one column; add columns as space allows.",
          "Test real content, not just empty boxes."
        ],
        "code": "/* Base: phone */\n.grid { display: grid; grid-template-columns: 1fr; }\n/* Larger screens */\n@media (min-width: 768px) {\n  .grid { grid-template-columns: repeat(3, 1fr); }\n}",
        "output": "One column on phones, three columns on screens 768px and wider.",
        "exercise": "Sketch a homepage for phone first, then note what changes on desktop.",
        "mistake": "Designing only on a big monitor and shrinking it later, causing cramped mobile pages.",
        "interview": {
          "q": "What does mobile-first mean?",
          "a": "Writing base styles for small screens and layering on enhancements with min-width media queries."
        }
      },
      {
        "title": "The Viewport Meta Tag",
        "definition": "The viewport meta tag tells mobile browsers to use the device's real width instead of pretending to be a desktop and zooming out. Without it, responsive CSS appears broken on phones.",
        "points": [
          "width=device-width matches the screen width in CSS pixels.",
          "initial-scale=1 sets the starting zoom to 100%.",
          "Never disable zoom with user-scalable=no; it harms accessibility."
        ],
        "code": "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">",
        "output": "The page lays out at true phone width, so media queries trigger correctly.",
        "exercise": "Add the viewport tag to a page and compare it on a phone with and without.",
        "mistake": "Forgetting the tag entirely, then blaming media queries when nothing responds.",
        "interview": {
          "q": "Why is the viewport tag essential?",
          "a": "Without it mobile browsers render at a virtual desktop width and shrink the page, breaking responsive layouts."
        }
      },
      {
        "title": "Fluid Layouts and Relative Units",
        "definition": "Fluid layouts size elements with percentages and relative units like rem, em, vw and vh instead of fixed pixels, so they stretch and shrink smoothly with the screen.",
        "points": [
          "Use max-width with width:100% for containers that cap on desktop.",
          "rem scales with the root font size, respecting user settings.",
          "Avoid fixed heights on text containers; let content decide."
        ],
        "code": ".container {\n  width: 92%;\n  max-width: 1100px;\n  margin: 0 auto;\n  padding: 1rem;\n}\nh1 { font-size: clamp(1.6rem, 4vw, 2.6rem); }",
        "output": "A centred container that fills small screens, caps at 1100px, with fluid heading size.",
        "exercise": "Convert a fixed 900px layout to a fluid container with a max-width.",
        "mistake": "Setting width:1200px on the body, forcing horizontal scrolling on every phone.",
        "interview": {
          "q": "What does clamp() do for font size?",
          "a": "It sets a minimum, a fluid preferred value and a maximum, so text scales smoothly between limits."
        }
      },
      {
        "title": "Responsive Flexbox Patterns",
        "definition": "Flexbox is ideal for navbars, button rows and card strips that must wrap or stack. flex-wrap, flex-basis and gap let items reflow naturally as space changes.",
        "points": [
          "flex: 1 1 220px means grow, shrink, ideal width 220px.",
          "gap gives even spacing without margin hacks.",
          "Switch flex-direction to column for stacked mobile menus."
        ],
        "code": ".cards { display: flex; flex-wrap: wrap; gap: 16px; }\n.card { flex: 1 1 220px; }",
        "output": "Cards share rows evenly and wrap to fewer per row as the screen narrows.",
        "exercise": "Build a row of 4 cards that becomes 2 per row, then 1, without media queries.",
        "mistake": "Forgetting flex-wrap, so items squeeze or overflow instead of wrapping.",
        "interview": {
          "q": "How does flex-basis help responsiveness?",
          "a": "It sets the size items aim for before wrapping, so rows reflow based on available space."
        }
      },
      {
        "title": "Responsive CSS Grid",
        "definition": "CSS Grid lays out rows and columns together. repeat(auto-fit, minmax(220px, 1fr)) creates as many columns as fit, a classic responsive gallery pattern with no media queries.",
        "points": [
          "minmax sets the smallest and largest a column can be.",
          "auto-fit collapses empty tracks; auto-fill keeps them.",
          "Grid suits page layouts and galleries; flex suits one direction."
        ],
        "code": ".gallery {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 16px;\n}",
        "output": "A gallery that automatically shows 4, 3, 2 or 1 columns depending on width.",
        "exercise": "Make a photo gallery grid that reflows from desktop to phone smoothly.",
        "mistake": "Hard-coding grid-template-columns: repeat(4, 1fr) for all screens, crushing phone layouts.",
        "interview": {
          "q": "Flexbox or Grid: which for a two-dimensional layout?",
          "a": "Grid, because it controls rows and columns together; flexbox controls one direction at a time."
        }
      },
      {
        "title": "Media Queries and Breakpoints",
        "definition": "Media queries apply CSS only when conditions like screen width match. Breakpoints are the widths where your layout changes, chosen where the design starts to break, not by device names.",
        "points": [
          "min-width queries build up from mobile; max-width shrink down.",
          "Common ranges: 480, 768, 1024 and 1280px are starting points only.",
          "Also consider orientation, hover ability and reduced motion."
        ],
        "code": "@media (max-width: 640px) {\n  nav ul { flex-direction: column; }\n  .sidebar { display: none; }\n}",
        "output": "On screens up to 640px the menu stacks vertically and the sidebar hides.",
        "exercise": "Add a breakpoint that stacks your two-column layout into one column.",
        "mistake": "Adding dozens of device-specific breakpoints instead of a few content-based ones.",
        "interview": {
          "q": "How do you choose a breakpoint?",
          "a": "Resize the browser slowly and add a breakpoint where the layout starts to look broken or cramped."
        }
      },
      {
        "title": "Responsive Images and Testing",
        "definition": "Responsive images use max-width:100% to shrink with their container, and srcset with sizes to let browsers download a suitably sized file. Testing on real sizes catches overflow and tap-target issues.",
        "points": [
          "height:auto preserves the image aspect ratio.",
          "loading=\"lazy\" delays off-screen images for speed.",
          "Check 360, 390, 768 and 1280px widths before shipping."
        ],
        "code": "img { max-width: 100%; height: auto; }\n<img src=\"hero-800.jpg\"\n     srcset=\"hero-400.jpg 400w, hero-800.jpg 800w\"\n     sizes=\"(max-width: 600px) 100vw, 800px\"\n     alt=\"Students coding\">",
        "output": "Phones download the small image, desktops the larger one; neither overflows.",
        "exercise": "Add srcset to a hero image and test with browser device emulation.",
        "mistake": "Serving a 4MB desktop photo to phones, making pages slow on mobile data.",
        "interview": {
          "q": "What problem does srcset solve?",
          "a": "It lets the browser pick an image size matching the screen and pixel density, saving bandwidth."
        }
      }
    ]
  },
  {
    "id": "colors",
    "name": "Colors",
    "icon": "🌈",
    "color": "#f59e0b",
    "desc": "Use colour like a designer: colour models, hex codes, gradients, contrast and palettes that stay readable and consistent.",
    "topics": [
      {
        "title": "Colour Models: RGB and HSL",
        "definition": "Screens mix red, green and blue light (RGB), each channel from 0 to 255. HSL describes colour by hue (0-360 degrees), saturation and lightness, which many people find easier to adjust.",
        "points": [
          "rgb(255,0,0) is pure red; equal values make grey.",
          "In HSL, changing lightness alone gives tints and shades.",
          "Hue 0 is red, 120 green, 240 blue on the colour wheel."
        ],
        "code": "color: rgb(4, 170, 109);\nbackground: hsl(160, 95%, 95%);\nborder-color: hsl(160, 95%, 35%);",
        "output": "Green text and border on a very light green background, all from one hue.",
        "exercise": "Pick a hue and create light, medium and dark versions by changing lightness.",
        "mistake": "Mixing up channel order in rgb(), producing a completely different colour.",
        "interview": {
          "q": "Why is HSL handy for design systems?",
          "a": "Keeping hue fixed and varying lightness/saturation produces harmonious shades predictably."
        }
      },
      {
        "title": "Hex Colour Codes",
        "definition": "Hex codes write RGB values in base-16 pairs after a hash, like #04AA6D. Shorthand #0A6 expands by doubling each digit, and an extra pair can set transparency.",
        "points": [
          "Each pair ranges 00 (none) to FF (full).",
          "#000 is black, #FFF is white, #F00 is red.",
          "Copy hex codes exactly; one wrong digit changes the colour."
        ],
        "code": "h1 { color: #282A35; }\n.btn { background: #04AA6D; color: #FFFFFF; }\n.tag { background: #04AA6D33; } /* translucent */",
        "output": "Dark heading, green button with white text, and a soft translucent tag.",
        "exercise": "Convert rgb(255, 165, 0) to hex and use it for a heading.",
        "mistake": "Forgetting the # sign, so the browser ignores the colour declaration.",
        "interview": {
          "q": "How many colours can 6-digit hex represent?",
          "a": "256 x 256 x 256, about 16.7 million colours."
        }
      },
      {
        "title": "Transparency with RGBA and HSLA",
        "definition": "Alpha values from 0 (invisible) to 1 (solid) make colours see-through, useful for overlays on photos and soft shadows. Modern CSS also accepts rgb(0 0 0 / 50%) syntax.",
        "points": [
          "rgba(0,0,0,0.5) is half-transparent black.",
          "Opacity affects the whole element including text; alpha affects only that colour.",
          "Text over translucent overlays still needs enough contrast."
        ],
        "code": ".overlay {\n  background: rgba(0, 0, 0, 0.55);\n  color: #fff;\n  padding: 16px;\n}",
        "output": "White text readable over a photo darkened by a translucent black layer.",
        "exercise": "Place a caption over an image using a translucent background.",
        "mistake": "Using opacity on a container and fading the text inside it unintentionally.",
        "interview": {
          "q": "Alpha in rgba vs the opacity property?",
          "a": "Alpha makes one colour transparent; opacity fades the entire element and its children."
        }
      },
      {
        "title": "CSS Gradients",
        "definition": "Gradients blend two or more colours smoothly: linear-gradient goes in a direction, radial-gradient spreads from a centre, and conic-gradient sweeps around a point like a pie chart.",
        "points": [
          "Add colour stops with percentages to control the blend.",
          "Gradients are backgrounds, so they can layer over images.",
          "Keep text contrast in mind across the whole gradient."
        ],
        "code": ".hero {\n  background: linear-gradient(135deg, #04AA6D, #0EA5E9);\n  color: white;\n}\n.badge { background: radial-gradient(circle, #FDE68A, #F59E0B); }",
        "output": "A hero fading from green to blue diagonally, and a glowing amber badge.",
        "exercise": "Create a two-colour gradient header and a three-stop sunset strip.",
        "mistake": "Too many clashing colours in one gradient, looking muddy in the middle.",
        "interview": {
          "q": "Is a gradient an image or a colour in CSS?",
          "a": "It is generated as a background image by the browser, so no file download is needed."
        }
      },
      {
        "title": "Colour Contrast and Readability",
        "definition": "Contrast is the brightness difference between text and background. WCAG guidelines ask for at least 4.5:1 for normal text and 3:1 for large text so everyone can read comfortably.",
        "points": [
          "Light grey text on white is the most common failure.",
          "Check hover and disabled states too, not just default.",
          "Never use colour alone to show errors; add text or icons."
        ],
        "code": "/* Good: dark on light */\nbody { color: #1F2937; background: #FFFFFF; }\n/* Weak: avoid */\n.note { color: #B8BDC4; }",
        "output": "Body text is crisp and readable; the pale note text would be hard to read.",
        "exercise": "Test your site's text/background pairs in a contrast checker and fix failures.",
        "mistake": "Choosing brand colours for text without checking contrast on white.",
        "interview": {
          "q": "What contrast ratio does WCAG AA require for body text?",
          "a": "At least 4.5 to 1 for normal text, and 3 to 1 for large text."
        }
      },
      {
        "title": "Palettes and Colour Harmony",
        "definition": "A palette is a small set of colours used consistently: a primary, a secondary, neutrals for text/background, and accent colours for actions. Harmony rules like complementary (opposite hues) keep combinations pleasing.",
        "points": [
          "Limit a design to about 3 main colours plus neutrals.",
          "Use the 60-30-10 rule: dominant, supporting, accent.",
          "Test palettes in both light and dark contexts."
        ],
        "code": ":root {\n  --primary: #04AA6D;\n  --ink: #282A35;\n  --surface: #F1F1F1;\n  --accent: #FFC107;\n}",
        "output": "A consistent green, dark, grey and amber palette ready to reuse site-wide.",
        "exercise": "Build a 4-colour palette for a food app and apply it to a sample card.",
        "mistake": "Using a new random colour on every page, so the site feels disjointed.",
        "interview": {
          "q": "What is a complementary colour pair?",
          "a": "Two hues opposite each other on the colour wheel, such as blue and orange, creating strong contrast."
        }
      },
      {
        "title": "Colour Themes with CSS Variables",
        "definition": "Storing colours in CSS variables lets you switch themes, like dark mode, by redefining a few values under a class or a prefers-color-scheme media query instead of rewriting every rule.",
        "points": [
          "Name variables by role: --bg, --text, --primary.",
          "prefers-color-scheme respects the user's OS setting.",
          "Check images and shadows still work in dark mode."
        ],
        "code": ":root { --bg: #ffffff; --text: #1f2937; }\n@media (prefers-color-scheme: dark) {\n  :root { --bg: #111827; --text: #f9fafb; }\n}\nbody { background: var(--bg); color: var(--text); }",
        "output": "The page automatically uses light or dark colours matching the device setting.",
        "exercise": "Add a dark theme to a page by redefining three variables.",
        "mistake": "Hard-coding colours everywhere, making a theme switch a huge rewrite.",
        "interview": {
          "q": "How does prefers-color-scheme help?",
          "a": "It detects the user's system light/dark preference so your site can match automatically."
        }
      }
    ]
  },
  {
    "id": "icons",
    "name": "Icons",
    "icon": "⭐",
    "color": "#ec4899",
    "desc": "Add crisp, accessible icons with SVG and icon libraries, size and colour them with CSS, and set up favicons.",
    "topics": [
      {
        "title": "Icon Fonts vs SVG Icons",
        "definition": "Icons can be delivered as a font (characters mapped to glyphs) or as SVG vector shapes. SVG is now preferred: it scales sharply, can be multi-colour, and each icon loads only when used.",
        "points": [
          "SVG stays sharp at every size and zoom level.",
          "Icon fonts can flash as boxes or letters while loading.",
          "Inline SVG can be coloured and animated with CSS."
        ],
        "code": "<!-- Inline SVG heart -->\n<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"#e11d48\">\n  <path d=\"M12 21s-8-4.9-8-11a4.6 4.6 0 0 1 8-3 4.6 4.6 0 0 1 8 3c0 6.1-8 11-8 11z\"/>\n</svg>",
        "output": "A crisp red heart icon at 24 by 24 pixels.",
        "exercise": "Compare a PNG icon and an SVG icon zoomed to 400% and note the difference.",
        "mistake": "Using tiny PNG icons that blur on high-resolution phone screens.",
        "interview": {
          "q": "Why is SVG preferred over icon fonts today?",
          "a": "It is sharper, more flexible with colour, and avoids font-loading and accessibility quirks."
        }
      },
      {
        "title": "Using Inline SVG Icons",
        "definition": "Pasting SVG code directly into HTML gives full control: set width, height and fill, and style paths with CSS. The viewBox defines the icon's internal coordinate grid.",
        "points": [
          "currentColor makes the icon inherit the text colour.",
          "Keep viewBox unchanged so the icon scales proportionally.",
          "Add aria-hidden=\"true\" when nearby text already labels it."
        ],
        "code": "<button class=\"like\">\n  <svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"currentColor\" aria-hidden=\"true\">\n    <path d=\"M12 21s-8-4.9-8-11a4.6 4.6 0 0 1 8-3 4.6 4.6 0 0 1 8 3c0 6.1-8 11-8 11z\"/>\n  </svg> Like\n</button>",
        "output": "A Like button whose heart matches the button text colour automatically.",
        "exercise": "Add an inline SVG star beside a 'Favourite' label using currentColor.",
        "mistake": "Deleting the viewBox, so the icon crops or scales incorrectly.",
        "interview": {
          "q": "What does fill=\"currentColor\" do?",
          "a": "It paints the icon with the element's CSS color value, so one rule themes both text and icon."
        }
      },
      {
        "title": "Icon Libraries",
        "definition": "Libraries such as Font Awesome, Material Symbols and Lucide provide thousands of ready icons via CSS classes or components. Load only the icons you need to keep pages fast.",
        "points": [
          "Include the library stylesheet once in head.",
          "Class names pick the icon: fa-solid fa-house, for example.",
          "Check the licence before commercial use."
        ],
        "code": "<link rel=\"stylesheet\" href=\"https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css\">\n<i class=\"fa-solid fa-house\"></i> Home\n<i class=\"fa-solid fa-bell\"></i> Alerts",
        "output": "A house icon before Home and a bell icon before Alerts.",
        "exercise": "Build a small menu with home, search, bell and user icons from a library.",
        "mistake": "Loading the entire library for two icons when inline SVG would be lighter.",
        "interview": {
          "q": "What is a downside of big icon libraries?",
          "a": "Extra download weight and a dependency; unused icons still cost performance unless subset."
        }
      },
      {
        "title": "Sizing, Colouring and Aligning Icons",
        "definition": "Icons should match the text size and baseline around them. Use width/height or font-size for font icons, color for colour, and vertical-align or flex alignment to line them up.",
        "points": [
          "1em sizing scales the icon with surrounding text.",
          "Flex with align-items:center is the reliable alignment fix.",
          "Keep touch targets at least about 40px even if the icon is smaller."
        ],
        "code": ".menu a { display: inline-flex; align-items: center; gap: 8px; }\n.menu svg { width: 1.1em; height: 1.1em; color: #04aa6d; }",
        "output": "Menu icons sit centred beside labels, slightly larger than text, in green.",
        "exercise": "Style a sidebar menu so icons and labels align perfectly at two font sizes.",
        "mistake": "Floating icons with margins that break alignment when text size changes.",
        "interview": {
          "q": "Why size icons in em units?",
          "a": "They scale automatically with the font size, staying proportional in headings and body text."
        }
      },
      {
        "title": "Icon Buttons and Accessibility",
        "definition": "An icon-only button must have an accessible name, usually via aria-label, or screen readers announce just 'button'. Visible tooltips and focus styles help everyone else too.",
        "points": [
          "aria-label=\"Search\" names the button for assistive tech.",
          "Decorative icons get aria-hidden=\"true\".",
          "Never rely on an unfamiliar icon alone for critical actions."
        ],
        "code": "<button aria-label=\"Search\" title=\"Search\">\n  <svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" aria-hidden=\"true\">\n    <circle cx=\"11\" cy=\"11\" r=\"7\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/>\n    <path d=\"M16.5 16.5 21 21\" stroke=\"currentColor\" stroke-width=\"2\"/>\n  </svg>\n</button>",
        "output": "A magnifier button that screen readers announce as 'Search', with a tooltip.",
        "exercise": "Convert three icon-only buttons to accessible ones with aria-labels.",
        "mistake": "Leaving icon buttons unlabelled, making them unusable with a screen reader.",
        "interview": {
          "q": "What does aria-label do on a button?",
          "a": "It provides the accessible name announced by screen readers when there is no visible text."
        }
      },
      {
        "title": "Favicons and App Icons",
        "definition": "A favicon is the small icon in browser tabs and bookmarks, linked with rel=\"icon\". Modern sites provide an SVG favicon plus PNG sizes and an apple-touch-icon for home screens.",
        "points": [
          "SVG favicons adapt to dark/light browser themes.",
          "Provide 192px and 512px PNGs for installable web apps.",
          "Keep the design bold and simple; tiny details disappear."
        ],
        "code": "<link rel=\"icon\" href=\"/favicon.svg\" type=\"image/svg+xml\">\n<link rel=\"icon\" href=\"/favicon-32.png\" sizes=\"32x32\">\n<link rel=\"apple-touch-icon\" href=\"/icon-180.png\">",
        "output": "The site shows its logo in tabs, bookmarks and phone home screens.",
        "exercise": "Create a simple letter-based favicon and add all three link tags.",
        "mistake": "Only adding a huge logo file, which browsers scale poorly or ignore.",
        "interview": {
          "q": "Why provide multiple favicon sizes?",
          "a": "Different contexts, tabs, bookmarks, home screens, need different resolutions for sharpness."
        }
      },
      {
        "title": "SVG Sprites and Custom Icons",
        "definition": "An SVG sprite stores many icons as symbol elements in one hidden SVG, then each use references one by id. This keeps HTML tidy and lets you design a consistent custom icon set.",
        "points": [
          "Define each icon once as <symbol id=\"icon-name\" viewBox=...>.",
          "Reference with <use href=\"#icon-name\">.",
          "Keep stroke width and corner style consistent across the set."
        ],
        "code": "<svg style=\"display:none\">\n  <symbol id=\"i-star\" viewBox=\"0 0 24 24\">\n    <path d=\"M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z\"/>\n  </symbol>\n</svg>\n<svg width=\"20\" height=\"20\"><use href=\"#i-star\"/></svg>",
        "output": "A star icon rendered from the reusable sprite definition.",
        "exercise": "Create a sprite with star, check and arrow icons and use each twice.",
        "mistake": "Copy-pasting long SVG paths everywhere, making updates painful.",
        "interview": {
          "q": "What problem does an SVG sprite solve?",
          "a": "It defines each icon once and reuses it many times, reducing duplication and page weight."
        }
      }
    ]
  },
  {
    "id": "graphics",
    "name": "Graphics",
    "icon": "🖼️",
    "color": "#06b6d4",
    "desc": "Work with web graphics: image formats, Canvas drawing, SVG shapes, CSS effects, charts and optimisation.",
    "topics": [
      {
        "title": "Raster vs Vector Graphics",
        "definition": "Raster images (photos) are grids of pixels that blur when enlarged. Vector graphics (SVG) are mathematical shapes that scale to any size without losing sharpness.",
        "points": [
          "Photos and detailed art suit raster formats.",
          "Logos, icons and diagrams suit vector formats.",
          "Enlarging a small raster image cannot invent detail."
        ],
        "code": "<!-- Vector: sharp at any size -->\n<svg width=\"200\" height=\"80\">\n  <rect x=\"5\" y=\"5\" width=\"190\" height=\"70\" rx=\"12\" fill=\"#04aa6d\"/>\n  <text x=\"100\" y=\"50\" text-anchor=\"middle\" fill=\"white\" font-size=\"20\">Vector</text>\n</svg>",
        "output": "A green rounded rectangle with text that stays sharp when scaled.",
        "exercise": "Find one raster and one vector graphic on a website and explain the choice.",
        "mistake": "Saving a logo as a small JPG, so it looks blurry and blocky when enlarged.",
        "interview": {
          "q": "When is raster better than vector?",
          "a": "For photographs and rich textures with millions of colour variations."
        }
      },
      {
        "title": "Image Formats: JPG, PNG, WebP, SVG",
        "definition": "JPG suits photos with small files but no transparency. PNG supports transparency and sharp edges. WebP gives smaller files with both features, and SVG is for vector art.",
        "points": [
          "Use JPG/WebP for photos, PNG/WebP for transparent graphics.",
          "Compress images; a hero image rarely needs to exceed ~200KB.",
          "Provide width and height attributes to prevent layout shift."
        ],
        "code": "<picture>\n  <source srcset=\"hero.webp\" type=\"image/webp\">\n  <img src=\"hero.jpg\" width=\"1200\" height=\"600\" alt=\"Team working\" loading=\"lazy\">\n</picture>",
        "output": "Browsers that support WebP load the smaller file; others fall back to JPG.",
        "exercise": "Convert a PNG photo to WebP and compare file sizes at similar quality.",
        "mistake": "Using PNG for large photos, creating multi-megabyte slow pages.",
        "interview": {
          "q": "Which format supports transparency with small photo files?",
          "a": "WebP, combining transparency support with better compression than PNG or JPG."
        }
      },
      {
        "title": "Drawing with Canvas",
        "definition": "The canvas element is a bitmap drawing surface controlled by JavaScript: get its 2D context, then draw rectangles, circles, lines and text pixel by pixel. It powers games and dynamic charts.",
        "points": [
          "Set canvas width/height attributes, not just CSS size.",
          "Coordinates start at the top-left corner (0,0).",
          "beginPath() starts a new shape so styles do not leak."
        ],
        "code": "<canvas id=\"c\" width=\"300\" height=\"160\"></canvas>\n<script>\nconst ctx = document.getElementById('c').getContext('2d');\nctx.fillStyle = '#04aa6d';\nctx.fillRect(20, 40, 120, 80);\nctx.beginPath();\nctx.arc(220, 80, 40, 0, Math.PI * 2);\nctx.fillStyle = '#f59e0b';\nctx.fill();\n</script>",
        "output": "A green rectangle and an orange circle drawn on the canvas.",
        "exercise": "Draw a simple house: square, triangle roof, door and a sun.",
        "mistake": "Drawing before getting the context, or forgetting fill() so shapes stay invisible.",
        "interview": {
          "q": "Canvas or SVG for a game with hundreds of moving objects?",
          "a": "Canvas, because it redraws pixels quickly without managing hundreds of DOM elements."
        }
      },
      {
        "title": "SVG Shapes and Paths",
        "definition": "SVG draws shapes with elements like rect, circle, line and polygon, while path uses commands (M move, L line, C curve, Z close) for any custom outline. Each shape is a real DOM element you can style.",
        "points": [
          "fill paints inside; stroke paints the outline.",
          "Paths can be copied from design tools like Figma.",
          "SVG text stays selectable and accessible."
        ],
        "code": "<svg width=\"220\" height=\"120\" viewBox=\"0 0 220 120\">\n  <circle cx=\"60\" cy=\"60\" r=\"40\" fill=\"#0ea5e9\"/>\n  <path d=\"M130 100 L170 20 L210 100 Z\" fill=\"#f59e0b\"/>\n</svg>",
        "output": "A blue circle beside an orange triangle drawn with a path.",
        "exercise": "Draw a flag using a rect, a circle and a path, then recolour it with CSS.",
        "mistake": "Editing path numbers blindly instead of using a vector editor for complex art.",
        "interview": {
          "q": "What do M, L and Z mean in a path?",
          "a": "Move to a point, draw a line to a point, and close the path back to the start."
        }
      },
      {
        "title": "CSS Shapes, Shadows and Filters",
        "definition": "CSS alone can make circles with border-radius, depth with box-shadow, and photo effects with filter like blur, grayscale and brightness. Clip-path cuts elements into polygons and circles.",
        "points": [
          "border-radius:50% turns a square into a circle.",
          "Multiple shadows can layer for realistic depth.",
          "Filters are GPU-friendly but heavy on huge areas."
        ],
        "code": ".avatar { width: 96px; height: 96px; border-radius: 50%;\n  box-shadow: 0 8px 20px rgba(0,0,0,.25); }\n.photo:hover { filter: brightness(1.08) saturate(1.2); }",
        "output": "A round avatar with a soft shadow; photos brighten slightly on hover.",
        "exercise": "Make a circular profile photo with shadow and a grayscale-to-colour hover.",
        "mistake": "Overusing heavy shadows and blur, making the design look muddy and slow.",
        "interview": {
          "q": "How do you make a circle with CSS?",
          "a": "Give a square element border-radius: 50%."
        }
      },
      {
        "title": "Charts and Data Graphics",
        "definition": "Charts turn numbers into pictures: bar charts compare categories, line charts show trends, and pie charts show parts of a whole. They can be built with CSS bars, SVG, Canvas or a library like Chart.js.",
        "points": [
          "Label axes and values; unlabelled charts confuse.",
          "Start bar-chart axes at zero to avoid exaggerating differences.",
          "Provide the data in a table too for accessibility."
        ],
        "code": "<div class=\"chart\">\n  <div style=\"height:40%\" title=\"Jan: 40\"></div>\n  <div style=\"height:70%\" title=\"Feb: 70\"></div>\n  <div style=\"height:55%\" title=\"Mar: 55\"></div>\n</div>\n<style>.chart{display:flex;align-items:flex-end;gap:12px;height:160px}\n.chart div{width:48px;background:#04aa6d}</style>",
        "output": "Three green bars of different heights comparing monthly values.",
        "exercise": "Build a CSS bar chart of your weekly study hours with labels.",
        "mistake": "Using a pie chart with 12 slices, where differences become impossible to compare.",
        "interview": {
          "q": "Which chart shows change over time best?",
          "a": "A line chart, because the slope makes trends and turning points obvious."
        }
      },
      {
        "title": "Optimising Graphics for the Web",
        "definition": "Fast pages compress, resize and lazy-load images, use modern formats, and avoid shipping desktop-sized files to phones. Every kilobyte saved improves loading, especially on mobile data.",
        "points": [
          "Resize to the display size; do not shrink with CSS alone.",
          "loading=\"lazy\" for images below the fold.",
          "Use CSS/SVG instead of images for simple shapes and icons."
        ],
        "code": "<!-- Right-sized, lazy, modern format -->\n<img src=\"team-800.webp\" width=\"800\" height=\"450\"\n     alt=\"Our team\" loading=\"lazy\" decoding=\"async\">",
        "output": "The image loads only when near the viewport, at the size actually displayed.",
        "exercise": "Audit a page's images and list three optimisation wins with sizes.",
        "mistake": "Uploading straight-from-camera 5MB photos to a homepage.",
        "interview": {
          "q": "What is lazy loading?",
          "a": "Delaying image downloads until they are about to enter the viewport, speeding initial page load."
        }
      }
    ]
  },
  {
    "id": "excel",
    "name": "Excel",
    "icon": "📗",
    "color": "#217346",
    "desc": "Master spreadsheets: enter and format data, write formulas, use essential functions, sort, chart and summarise with PivotTables.",
    "topics": [
      {
        "title": "Workbooks, Sheets and Cells",
        "definition": "An Excel file is a workbook containing sheets, and each sheet is a grid of cells named by column letter and row number, like B3. Click a cell to select it and type to enter data.",
        "points": [
          "Ctrl+Home jumps back to cell A1.",
          "Rename sheets by double-clicking their tabs.",
          "Save with Ctrl+S; .xlsx is the standard format."
        ],
        "code": "A1: Product    B1: Price\nA2: Notebook   B2: 60\nA3: Pen        B3: 20",
        "output": "A small product list with headers in row 1 and items below.",
        "exercise": "Create a workbook listing 5 grocery items with prices on a renamed sheet.",
        "mistake": "Typing data without headers, making sorting and formulas confusing later.",
        "interview": {
          "q": "What does cell address C5 mean?",
          "a": "Column C, row 5: the intersection where that cell sits."
        }
      },
      {
        "title": "Entering and Formatting Data",
        "definition": "Good formatting makes data readable: bold headers, number formats for currency and dates, borders, fill colours and frozen panes so headers stay visible while scrolling.",
        "points": [
          "Format numbers as Currency or Percentage instead of typing symbols.",
          "Freeze top row via View > Freeze Panes.",
          "Use Format Painter to copy styles quickly."
        ],
        "code": "Select B2:B10 > Home > Number Format > Currency (₹)\nSelect row 1 > Bold + Fill colour\nView > Freeze Panes > Freeze Top Row",
        "output": "Prices show ₹ symbols, headers stand out, and headers stay fixed while scrolling.",
        "exercise": "Format a marks sheet: bold headers, percentage column, frozen top row.",
        "mistake": "Typing ₹ and commas manually into numbers, turning them into text that will not calculate.",
        "interview": {
          "q": "Why use number formats instead of typing symbols?",
          "a": "The underlying value stays numeric for calculations while displaying symbols and decimals."
        }
      },
      {
        "title": "Formulas and Cell References",
        "definition": "Formulas start with = and calculate from cell references, so results update automatically when inputs change. Relative references shift when copied; absolute references with $ stay fixed.",
        "points": [
          "=A2*B2 multiplies quantity by price.",
          "Copying down adjusts rows: A2 becomes A3.",
          "$B$1 locks a tax rate cell for every row."
        ],
        "code": "A2: Quantity 10    B2: Price 60\nC2: =A2*B2\nD2: =C2*(1+$B$1)   (B1 = 18% GST rate)",
        "output": "C2 shows 600, and D2 shows the GST-inclusive total; both update if inputs change.",
        "exercise": "Build a bill: quantity, price, amount, and total with an absolute tax cell.",
        "mistake": "Typing the calculated answer as a number, so it never updates when data changes.",
        "interview": {
          "q": "What is an absolute reference?",
          "a": "A reference like $B$1 that does not shift when the formula is copied to other cells."
        }
      },
      {
        "title": "Essential Functions: SUM, AVERAGE, IF",
        "definition": "Functions are built-in formulas: SUM adds a range, AVERAGE finds the mean, COUNT/COUNTA count entries, MAX/MIN find extremes, and IF returns different results based on a test.",
        "points": [
          "Ranges use a colon: SUM(B2:B10).",
          "IF(test, value_if_true, value_if_false).",
          "Nest IF or use IFS for multiple grade bands."
        ],
        "code": "=SUM(B2:B10)\n=AVERAGE(B2:B10)\n=IF(B2>=40,\"Pass\",\"Fail\")",
        "output": "Total and average of the range, plus Pass/Fail for the mark in B2.",
        "exercise": "From a marks column, show total, average, highest, and Pass/Fail per student.",
        "mistake": "Forgetting quotes around text in IF, causing a #NAME? error.",
        "interview": {
          "q": "What does AVERAGE ignore in a range?",
          "a": "Empty cells and text; it averages only the numbers present."
        }
      },
      {
        "title": "Sorting, Filtering and Tables",
        "definition": "Sorting orders rows by a column, filters show only matching rows, and converting data to an official Table (Ctrl+T) adds banded rows, filter buttons and formulas that auto-fill.",
        "points": [
          "Always expand the selection when sorting so rows stay together.",
          "Filter dropdowns can search text or pick values.",
          "Table structured references like Table1[Price] read clearly."
        ],
        "code": "Select data > Ctrl+T > My table has headers\nClick Price filter > Sort Smallest to Largest\nFilter Category = Stationery",
        "output": "A styled table sorted by price showing only stationery items.",
        "exercise": "Turn a sales list into a Table, then filter one category and sort by amount.",
        "mistake": "Sorting one column alone and scrambling which price belongs to which product.",
        "interview": {
          "q": "Why convert data to an Excel Table?",
          "a": "It auto-expands with new rows, keeps formatting and formulas consistent, and enables structured references."
        }
      },
      {
        "title": "Charts and Conditional Formatting",
        "definition": "Charts visualise data: column charts compare categories, line charts show trends. Conditional formatting colours cells by rules, like highlighting marks below 40 in red.",
        "points": [
          "Select data including headers before inserting a chart.",
          "Add data labels and a clear chart title.",
          "Colour scales show low-to-high patterns at a glance."
        ],
        "code": "Select A1:B6 > Insert > Column Chart\nSelect marks > Home > Conditional Formatting\n> Highlight Cells > Less Than 40 (light red fill)",
        "output": "A column chart of values, with failing marks automatically highlighted red.",
        "exercise": "Chart monthly expenses and highlight any month above ₹5,000.",
        "mistake": "Making a pie chart from data that does not add up to a meaningful whole.",
        "interview": {
          "q": "What does conditional formatting do?",
          "a": "It applies formatting automatically when cell values meet rules you set, updating as data changes."
        }
      },
      {
        "title": "PivotTables and Data Validation",
        "definition": "A PivotTable summarises large data by grouping rows and totalling values, e.g. sales by city and month, without formulas. Data validation restricts entries to lists or ranges, preventing bad data.",
        "points": [
          "Drag fields into Rows, Columns and Values areas.",
          "Refresh the PivotTable after source data changes.",
          "Validation lists power clean dropdowns in forms."
        ],
        "code": "Select data > Insert > PivotTable\nRows: City | Columns: Month | Values: Sum of Sales\nData > Data Validation > List: \"Yes,No,Pending\"",
        "output": "A summary grid of total sales per city per month, plus a Yes/No/Pending dropdown.",
        "exercise": "Summarise a sales list by product with a PivotTable and add a status dropdown.",
        "mistake": "Editing values inside a PivotTable directly instead of fixing the source data and refreshing.",
        "interview": {
          "q": "What is a PivotTable used for?",
          "a": "Quickly grouping and aggregating large datasets into summaries without writing formulas."
        }
      }
    ]
  },
  {
    "id": "google-sheets",
    "name": "Google Sheets",
    "icon": "📊",
    "color": "#34a853",
    "desc": "Collaborative spreadsheets in the browser: formulas, smart functions, dropdowns, charts, sharing and linking data between files.",
    "topics": [
      {
        "title": "Sheets Basics and Sharing",
        "definition": "Google Sheets runs in the browser and saves automatically to Drive. The Share button controls who can view, comment or edit, and version history shows every change.",
        "points": [
          "Every edit saves instantly; there is no Save button.",
          "Share with specific people or a link with chosen access.",
          "File > Version history restores older copies."
        ],
        "code": "Drive > New > Google Sheets\nShare > add email > Editor / Viewer\nFile > Version history > See version history",
        "output": "A spreadsheet shared with teammates, auto-saved, with restorable history.",
        "exercise": "Create a sheet, share it as view-only, then check version history after an edit.",
        "mistake": "Sharing with 'Anyone with the link can edit' for sensitive data.",
        "interview": {
          "q": "What is the main advantage of Sheets over desktop files?",
          "a": "Real-time collaboration with automatic saving and access from any device."
        }
      },
      {
        "title": "Formulas and References in Sheets",
        "definition": "Sheets formulas also start with =, use ranges like A2:A10, and support references to other sheets with SheetName!A1. Array formulas can fill a whole column from one cell.",
        "points": [
          "Use $ to lock rows/columns when copying.",
          "'Sheet 2'!A1 needs quotes when the name has spaces.",
          "Ctrl+` shows all formulas for auditing."
        ],
        "code": "=SUM(B2:B10)\n=Marks!C2 + Marks!D2\n=ARRAYFORMULA(A2:A10 * B2:B10)",
        "output": "Totals, a cross-sheet sum, and a whole column of products from one formula.",
        "exercise": "Calculate amounts for 8 items using one ARRAYFORMULA instead of copying down.",
        "mistake": "Writing formulas with commas in locales expecting semicolons, causing parse errors.",
        "interview": {
          "q": "What does ARRAYFORMULA do?",
          "a": "It applies one formula across a range and spills results into multiple cells."
        }
      },
      {
        "title": "Useful Functions: SUMIF, COUNTIF, VLOOKUP",
        "definition": "Conditional functions total or count only matching rows: SUMIF and COUNTIF. VLOOKUP and the newer XLOOKUP fetch related values, like a price from a product code.",
        "points": [
          "SUMIF(range, criteria, sum_range).",
          "COUNTIF with \">=40\" counts passing marks.",
          "XLOOKUP handles missing values with a fallback argument."
        ],
        "code": "=SUMIF(A2:A20,\"Delhi\",C2:C20)\n=COUNTIF(B2:B20,\">=40\")\n=XLOOKUP(E2, A2:A20, C2:C20, \"Not found\")",
        "output": "Delhi's total sales, the number of passing students, and a looked-up price.",
        "exercise": "From an orders sheet, total sales per city and count orders above ₹1,000.",
        "mistake": "VLOOKUP searching a column that is not the first in its range, returning errors.",
        "interview": {
          "q": "SUMIF vs SUMIFS?",
          "a": "SUMIF allows one condition; SUMIFS allows several conditions at once."
        }
      },
      {
        "title": "Dropdowns and Data Validation",
        "definition": "Data validation in Sheets creates dropdown lists, restricts dates and numbers, and can show input messages. Clean inputs make reports and filters reliable.",
        "points": [
          "Data > Data validation > Dropdown (from a range).",
          "Use a separate 'Lists' sheet for dropdown options.",
          "Reject invalid input for strict data entry forms."
        ],
        "code": "Select C2:C50 > Data > Data validation\nCriteria: Dropdown from range Lists!A2:A5\n(Options: Pending, Shipped, Delivered)",
        "output": "Each status cell offers a tidy dropdown instead of free typing.",
        "exercise": "Add dropdowns for Status and Priority columns in a task tracker.",
        "mistake": "Letting everyone type statuses freely, creating 'Done', 'done' and 'DONE!' variants.",
        "interview": {
          "q": "Why use dropdowns in shared sheets?",
          "a": "They keep values consistent so filters, counts and reports stay accurate."
        }
      },
      {
        "title": "Conditional Formatting and Filters",
        "definition": "Conditional formatting colours cells by rules or custom formulas, while filter views let each person sort and filter without disturbing collaborators' screens.",
        "points": [
          "Format > Conditional formatting > Custom formula =$B2>=40.",
          "Filter views save personal sorts safely.",
          "Alternating colours improve row readability."
        ],
        "code": "Format > Conditional formatting\nRange B2:B30, rule: Greater than or equal to 40, green fill\nData > Filter views > Create new filter view",
        "output": "Passing marks turn green automatically; your filter view does not affect others.",
        "exercise": "Highlight overdue tasks red using a custom formula with TODAY().",
        "mistake": "Using the normal filter in a shared sheet, hiding rows for everyone mid-work.",
        "interview": {
          "q": "What is a filter view?",
          "a": "A personal saved filter/sort that does not change what collaborators see."
        }
      },
      {
        "title": "Charts, Pivot Tables and Explore",
        "definition": "Insert > Chart builds column, line, pie and other charts that update live. Pivot tables summarise data, and Explore (bottom-right) suggests charts and answers questions in plain words.",
        "points": [
          "Select headers with data for automatic labels.",
          "Charts can be published or embedded in Docs/Slides.",
          "Pivot table editor: Rows, Columns, Values, Filters."
        ],
        "code": "Select A1:B7 > Insert > Chart > Line chart\nData > Pivot table > Rows: City, Values: SUM of Sales",
        "output": "A live line chart and a city-wise sales summary that update with the data.",
        "exercise": "Chart weekly signups and build a pivot of sales by category.",
        "mistake": "Charting raw unsorted data with duplicate categories instead of summarising first.",
        "interview": {
          "q": "Do Sheets charts update when data changes?",
          "a": "Yes, charts are linked to their data range and refresh automatically."
        }
      },
      {
        "title": "Linking and Importing Data",
        "definition": "IMPORTRANGE pulls live data from another spreadsheet, IMPORTHTML/IMPORTDATA fetch web data, and Google Forms can feed responses straight into a sheet for instant reporting.",
        "points": [
          "IMPORTRANGE needs one-time access approval.",
          "Forms responses appear as new rows automatically.",
          "Apps Script can automate emails and cleanups."
        ],
        "code": "=IMPORTRANGE(\"spreadsheet_url\",\"Sales!A1:D50\")\nGoogle Forms > Responses > Link to Sheets",
        "output": "Live sales data mirrored from another file; form answers stream into rows.",
        "exercise": "Link a summary sheet to a data sheet with IMPORTRANGE and total a column.",
        "mistake": "Copy-pasting values between files, which go stale immediately.",
        "interview": {
          "q": "What does IMPORTRANGE do?",
          "a": "It imports a live range from another spreadsheet so updates flow through automatically."
        }
      }
    ]
  },
  {
    "id": "power-bi",
    "name": "Power BI",
    "icon": "📈",
    "color": "#f2c811",
    "desc": "Turn raw data into interactive dashboards: connect and clean data, model relationships, write DAX measures and publish reports.",
    "topics": [
      {
        "title": "What Is Power BI? The Workflow",
        "definition": "Power BI is Microsoft's business intelligence tool for turning data into interactive reports and dashboards. The workflow is: connect data, transform it, model it, visualise it, then publish and share.",
        "points": [
          "Power BI Desktop is free for building reports.",
          "The Power BI Service (web) hosts sharing and dashboards.",
          "Reports are pages of visuals; dashboards pin visuals from reports."
        ],
        "code": "1. Get Data (Excel / SQL / web)\n2. Transform in Power Query\n3. Model relationships\n4. Build visuals + DAX measures\n5. Publish to Power BI Service",
        "output": "A shareable interactive report built from raw tables.",
        "exercise": "List the five workflow steps and match each to a tool area in Desktop.",
        "mistake": "Jumping straight to charts with messy data, then rebuilding everything later.",
        "interview": {
          "q": "Difference between a report and a dashboard in Power BI?",
          "a": "A report is a multi-page interactive document; a dashboard is a single-page canvas of pinned visuals in the Service."
        }
      },
      {
        "title": "Connecting and Transforming Data",
        "definition": "Power Query imports data from Excel, CSV, databases and web sources, then cleans it: removing columns, fixing types, splitting text and unpivoting, with every step recorded and repeatable.",
        "points": [
          "Set correct data types early: dates, numbers, text.",
          "Applied Steps list lets you edit or undo transformations.",
          "Refresh re-runs all steps on new data automatically."
        ],
        "code": "Home > Get Data > Excel workbook\nTransform Data > select column > Change Type > Date\nRemove Columns > Close & Apply",
        "output": "Clean, correctly typed tables loaded into the model, refreshable in one click.",
        "exercise": "Import a messy CSV, remove blank rows, fix date types and rename columns.",
        "mistake": "Cleaning data manually in Excel each month instead of recording Power Query steps once.",
        "interview": {
          "q": "What is Power Query?",
          "a": "The data preparation engine in Power BI that records repeatable cleaning and shaping steps."
        }
      },
      {
        "title": "Data Modelling and Relationships",
        "definition": "A model links tables through relationships, ideally a star schema: one fact table of transactions connected to dimension tables like Product, Customer and Date. Good models make DAX simple and fast.",
        "points": [
          "Relationships join on key columns, e.g. ProductID.",
          "One-to-many is the common direction: dimension to fact.",
          "A dedicated Date table unlocks time-intelligence functions."
        ],
        "code": "Sales[ProductID]  ->  Product[ProductID]  (many-to-one)\nSales[OrderDate]  ->  Date[Date]\nSales[CustomerID] ->  Customer[CustomerID]",
        "output": "Sales can now be sliced by product, customer and month correctly.",
        "exercise": "Draw a star schema for orders, products, customers and dates on paper.",
        "mistake": "Dumping everything into one giant table, causing duplication and slow, confusing measures.",
        "interview": {
          "q": "What is a star schema?",
          "a": "A central fact table linked to surrounding dimension tables, optimised for reporting."
        }
      },
      {
        "title": "DAX Measures Basics",
        "definition": "DAX is Power BI's formula language. Measures calculate on the fly based on filter context, using functions like SUM, CALCULATE, DIVIDE and time intelligence such as SAMEPERIODLASTYEAR.",
        "points": [
          "Measures recalculate for every visual and slicer selection.",
          "CALCULATE modifies filter context, e.g. only one category.",
          "Use DIVIDE instead of / to avoid divide-by-zero errors."
        ],
        "code": "Total Sales = SUM(Sales[Amount])\nOrders = COUNTROWS(Sales)\nAvg Order = DIVIDE([Total Sales], [Orders])\nElectronics Sales = CALCULATE([Total Sales], Product[Category] = \"Electronics\")",
        "output": "Reusable measures that respond correctly to any filters on the page.",
        "exercise": "Create Total Sales, Order Count and Average Order Value measures.",
        "mistake": "Creating calculated columns for totals that should be measures, bloating the model.",
        "interview": {
          "q": "Measure vs calculated column?",
          "a": "A measure computes at query time based on filters; a calculated column is stored row by row in the table."
        }
      },
      {
        "title": "Visualisations and Charts",
        "definition": "Visuals include bar/column charts, line charts, cards for KPIs, tables, maps and gauges. Choose the visual that matches the question: comparison, trend, composition or a single number.",
        "points": [
          "Cards highlight headline KPIs like total revenue.",
          "Sort bars descending to show ranking clearly.",
          "Limit colours; use one accent for the key series."
        ],
        "code": "Card: [Total Sales]\nClustered bar: Category vs [Total Sales]\nLine chart: Month vs [Total Sales]\nMap: City sized by [Total Sales]",
        "output": "A report page with a KPI card, category ranking, trend line and map.",
        "exercise": "Build a page with one card, one bar chart and one line chart from sample data.",
        "mistake": "Using pie charts for many categories or 3D effects that distort values.",
        "interview": {
          "q": "Which visual best shows a trend over months?",
          "a": "A line chart, because slope shows direction and rate of change."
        }
      },
      {
        "title": "Slicers, Filters and Drill-Through",
        "definition": "Slicers are on-page buttons that filter visuals, the Filters pane controls page/report scope, and drill-through lets users right-click a value to jump to a detail page already filtered.",
        "points": [
          "Slicers suit fields users change often, like Year or Region.",
          "Edit interactions to control which visuals cross-filter.",
          "Bookmarks save view states for storytelling."
        ],
        "code": "Add Slicer visual > Field: Year\nFilters pane > Page filter: Region = North\nDetail page > Drill-through field: Product[Category]",
        "output": "Users filter the whole page by year and drill into a category's detail page.",
        "exercise": "Add Year and Region slicers and test how every visual responds.",
        "mistake": "Adding ten slicers that leave no room for the actual insights.",
        "interview": {
          "q": "What does drill-through do?",
          "a": "It navigates to a detail page automatically filtered to the value the user clicked."
        }
      },
      {
        "title": "Publishing, Dashboards and Sharing",
        "definition": "Publishing sends a report from Desktop to the Power BI Service, where it can be shared, pinned to dashboards, scheduled for refresh and secured with row-level security (RLS).",
        "points": [
          "Scheduled refresh keeps data current from sources.",
          "RLS shows each user only their region's data.",
          "Apps package reports for business users cleanly."
        ],
        "code": "Home > Publish > choose workspace\nService: pin visuals to a dashboard\nDataset settings > Scheduled refresh: daily 7 AM\nModelling > Manage roles (RLS): [Region] = \"North\"",
        "output": "A live dashboard refreshing daily, with each region seeing only its data.",
        "exercise": "Publish a sample report and pin two visuals to a new dashboard.",
        "mistake": "Sharing the .pbix file by email instead of publishing, losing refresh and security.",
        "interview": {
          "q": "What is row-level security?",
          "a": "Rules that filter data per user, so people only see rows they are allowed to see."
        }
      }
    ]
  },
  {
    "id": "accessibility",
    "name": "Accessibility",
    "icon": "♿",
    "color": "#0891b2",
    "desc": "Build websites everyone can use: semantic HTML, keyboard support, alt text, contrast, clear forms, ARIA and testing.",
    "topics": [
      {
        "title": "What Is Web Accessibility? WCAG and POUR",
        "definition": "Accessibility means people with visual, hearing, motor or cognitive disabilities can use your site. WCAG guidelines organise this into four principles: Perceivable, Operable, Understandable and Robust (POUR).",
        "points": [
          "About 1 in 6 people worldwide has a significant disability.",
          "Levels A, AA and AAA increase strictness; AA is the common target.",
          "Accessibility also helps SEO, mobile users and everyone in bright sunlight."
        ],
        "code": "Perceivable: alt text, captions, contrast\nOperable: full keyboard access\nUnderstandable: clear labels and errors\nRobust: valid HTML that assistive tech can parse",
        "output": "A checklist to audit any page against the four principles.",
        "exercise": "Audit a homepage and note one issue under each POUR principle.",
        "mistake": "Treating accessibility as a final add-on instead of building it in from the start.",
        "interview": {
          "q": "What does WCAG AA mean?",
          "a": "The mid-level conformance target of the Web Content Accessibility Guidelines, required by many laws and policies."
        }
      },
      {
        "title": "Semantic HTML and Landmarks",
        "definition": "Semantic elements like header, nav, main, article and footer describe page structure to browsers and screen readers, which can jump between landmarks. Headings in order form an outline of the page.",
        "points": [
          "Use one main per page; skip-link jumps straight to it.",
          "Buttons do actions; links go to places: do not swap them.",
          "Heading order should not skip levels for styling."
        ],
        "code": "<a class=\"skip\" href=\"#main\">Skip to content</a>\n<header>...</header>\n<nav aria-label=\"Primary\">...</nav>\n<main id=\"main\">\n  <h1>Course</h1>\n</main>\n<footer>...</footer>",
        "output": "Screen-reader users can jump to navigation or main content instantly.",
        "exercise": "Rebuild a div-based page layout using semantic landmarks.",
        "mistake": "Building everything from divs and spans, leaving assistive tech no structure.",
        "interview": {
          "q": "Why use a button instead of a clickable div?",
          "a": "Buttons are focusable, keyboard-activatable and announced correctly for free; divs are none of these."
        }
      },
      {
        "title": "Keyboard Navigation and Focus",
        "definition": "Many users navigate with Tab, Shift+Tab, Enter, Space and arrow keys. Every interactive element must be reachable, operable and show a visible focus outline.",
        "points": [
          "Never remove outlines without a clear replacement.",
          "Focus order should follow the visual order.",
          "Modals must trap focus and return it on close."
        ],
        "code": ":focus-visible {\n  outline: 3px solid #f59e0b;\n  outline-offset: 2px;\n}\n/* Avoid: outline: none; with no replacement */",
        "output": "Keyboard users see a bold amber outline on the currently focused element.",
        "exercise": "Unplug the mouse and complete a form using only the keyboard.",
        "mistake": "outline:none for aesthetics, leaving keyboard users lost on the page.",
        "interview": {
          "q": "What is a focus trap?",
          "a": "Keeping Tab focus inside an open modal until it closes, so users do not tab into the hidden page behind."
        }
      },
      {
        "title": "Alt Text and Media Accessibility",
        "definition": "Alt text describes images for screen readers and when images fail. Decorative images get empty alt=\"\", videos need captions, and audio needs transcripts.",
        "points": [
          "Describe the purpose, not 'image of...'.",
          "Keep alt text short; long descriptions go in nearby text.",
          "Captions include speech plus important sounds."
        ],
        "code": "<img src=\"chart.png\" alt=\"Bar chart: sales rose from 40 in January to 70 in March\">\n<img src=\"divider.png\" alt=\"\">\n<video controls>\n  <track kind=\"captions\" src=\"captions.vtt\" srclang=\"en\" label=\"English\">\n</video>",
        "output": "The chart's message is available as text; the decorative divider is skipped; video has captions.",
        "exercise": "Write alt text for three images: photo, chart and decorative pattern.",
        "mistake": "Stuffing keywords into alt text, or repeating the file name as the description.",
        "interview": {
          "q": "When should alt be empty?",
          "a": "For purely decorative images, so screen readers skip them instead of announcing noise."
        }
      },
      {
        "title": "Colour Contrast and Readable Text",
        "definition": "Text needs sufficient contrast (4.5:1 for body text), resizable fonts, generous line height and no information conveyed by colour alone. Users may zoom to 200% or use forced-colours mode.",
        "points": [
          "Use relative units so text scales with settings.",
          "Line height around 1.5 improves readability.",
          "Pair colour cues with icons or text labels."
        ],
        "code": "body {\n  font-size: 1rem;\n  line-height: 1.6;\n  color: #1f2937;\n  background: #ffffff;\n}\n.error { color: #b91c1c; } /* plus an ⚠ icon and text */",
        "output": "Readable body text at any zoom, with errors signalled by colour, icon and words.",
        "exercise": "Check a page at 200% zoom and fix anything that clips or overlaps.",
        "mistake": "Fixed pixel heights that cut off text when users enlarge fonts.",
        "interview": {
          "q": "Why not convey information by colour alone?",
          "a": "Colour-blind users may not perceive the difference; add text, icons or patterns as well."
        }
      },
      {
        "title": "Accessible Forms and Error Messages",
        "definition": "Forms need visible labels for every field, instructions before inputs, and error messages that say what went wrong and how to fix it, linked to the field with aria-describedby.",
        "points": [
          "Placeholder text is not a label.",
          "Group radio buttons with fieldset and legend.",
          "Move focus to an error summary after failed submission."
        ],
        "code": "<label for=\"email\">Email address</label>\n<input id=\"email\" type=\"email\" aria-describedby=\"email-err\" aria-invalid=\"true\">\n<p id=\"email-err\" role=\"alert\">Enter a valid email like name@example.com</p>",
        "output": "The error is announced and tied to the field, telling the user exactly how to fix it.",
        "exercise": "Add labels, hints and a clear error message to a signup form.",
        "mistake": "Showing errors only as a red border with no explanation.",
        "interview": {
          "q": "What does aria-describedby do?",
          "a": "It links extra descriptive text, like hints or errors, to a field so screen readers announce it."
        }
      },
      {
        "title": "ARIA Basics and Accessibility Testing",
        "definition": "ARIA attributes add roles, states and properties when native HTML is not enough, e.g. aria-expanded on a menu button. The first rule of ARIA: prefer native elements. Test with keyboard, screen readers and automated tools like axe or Lighthouse.",
        "points": [
          "No ARIA is better than wrong ARIA.",
          "aria-label names elements; aria-hidden hides decorative ones.",
          "Automated tools catch only part of the issues; manual testing matters."
        ],
        "code": "<button aria-expanded=\"false\" aria-controls=\"menu\" id=\"menuBtn\">Menu</button>\n<ul id=\"menu\" hidden>...</ul>\n<script>\nmenuBtn.onclick = () => {\n  const open = menu.hidden;\n  menu.hidden = !open;\n  menuBtn.setAttribute('aria-expanded', open);\n};\n</script>",
        "output": "Screen readers announce whether the menu is expanded or collapsed as it toggles.",
        "exercise": "Run Lighthouse accessibility audit on a page and fix the top three issues.",
        "mistake": "Adding role=\"button\" to a div without keyboard handlers, creating a broken control.",
        "interview": {
          "q": "What is the first rule of ARIA?",
          "a": "If a native HTML element already does the job, use it instead of recreating it with ARIA."
        }
      }
    ]
  }
];
