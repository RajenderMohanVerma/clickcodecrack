window.CCC_COURSE_CSS = [
  {
    "title": "Module 1: CSS Fundamentals",
    "assignment": "Build a one-page profile card for yourself using an external stylesheet: a heading, a photo placeholder box, three skills as a list, and a button. Style it with element, class and ID selectors, and group the heading and button rules where they share styles.",
    "test": [
      {
        "q": "What does CSS mainly control on a web page?",
        "options": [
          "Database storage",
          "Presentation and layout",
          "Server routing",
          "File uploading"
        ],
        "answer": 1
      },
      {
        "q": "Which selector targets an element with class='note'?",
        "options": [
          "#note",
          "note",
          ".note",
          "*note"
        ],
        "answer": 2
      },
      {
        "q": "In p { color: red; } what is 'color: red' called?",
        "options": [
          "A declaration",
          "A selector",
          "A combinator",
          "An at-rule"
        ],
        "answer": 0
      }
    ],
    "topics": [
      {
        "title": "Introduction to CSS",
        "definition": "CSS (Cascading Style Sheets) is the language that controls how HTML looks: colours, spacing, fonts and layout. HTML gives structure and meaning, while CSS gives design, so you can redesign a whole site by editing one stylesheet. Use CSS on every web page that needs to look clear and attractive.",
        "points": [
          "CSS separates content (HTML) from design (styles)",
          "One stylesheet can style hundreds of pages",
          "Styles cascade: later and more specific rules win",
          "Browsers apply CSS before painting the page"
        ],
        "code": "<style>\nh1{color:#04AA6D;font-family:Arial}\np{color:#333;line-height:1.6}\n</style>\n<h1>Welcome to CSS</h1>\n<p>HTML builds the page, CSS makes it beautiful.</p>",
        "output": "A green Arial heading above a dark grey paragraph with comfortable line spacing.",
        "exercise": "Change the heading colour to navy and make the paragraph font-size 18px.",
        "mistake": "Putting design inside HTML tags with old attributes like <font color> instead of using CSS rules.",
        "interview": {
          "q": "What is the difference between HTML and CSS?",
          "a": "HTML defines structure and meaning; CSS defines presentation such as colour, spacing and layout."
        }
      },
      {
        "title": "Inline CSS",
        "definition": "Inline CSS is written directly inside an element's style attribute, applying declarations to that single element only. Because it sits closest to the element, it beats internal and external rules of normal importance, which makes it handy for one-off fixes and for HTML emails where stylesheets are stripped. The cost is maintainability: changing a colour used inline in fifty places means editing fifty attributes. Professional projects therefore use inline CSS sparingly and prefer classes in a stylesheet.",
        "points": [
          "Written in the style attribute of one element",
          "Affects only that single element",
          "Beats normal stylesheet rules",
          "Useful for emails and quick fixes",
          "Hard to maintain across many elements"
        ],
        "code": "<p style='color:red; font-weight:bold;'>Important notice</p>\n<p>Normal paragraph.</p>",
        "output": "The first paragraph is red and bold; the second keeps default styling.",
        "exercise": "Style a heading inline with a colour and font-size, then move those styles to a class.",
        "mistake": "Building a whole site with inline styles, making every design change a search-and-edit chore.",
        "interview": {
          "q": "When is inline CSS appropriate?",
          "a": "For one-off styling or HTML emails; reusable design belongs in a stylesheet."
        }
      },
      {
        "title": "Internal CSS",
        "definition": "Internal CSS lives inside a style element in the document head and applies to that one page only. It is convenient for single-page demos, prototypes and pages with truly unique styles, because everything stays in one file. The trade-off is that the styles download again with every page and cannot be shared or cached across a site. As soon as a second page needs the same design, the styles should move to an external file.",
        "points": [
          "Written in a style tag inside head",
          "Applies to that single page only",
          "Good for demos and one-page sites",
          "Not cached or shared between pages",
          "Selectors work exactly like external CSS"
        ],
        "code": "<style>\n  .internal { color: purple; font-size: 20px; }\n</style>\n<p class='internal'>Internal style paragraph</p>",
        "output": "The paragraph appears purple and larger, styled from the head style block.",
        "exercise": "Create a page with an internal stylesheet styling a heading, paragraph and button.",
        "mistake": "Copying the same internal style block into every page instead of sharing one external file.",
        "interview": {
          "q": "What is the main limitation of internal CSS?",
          "a": "It styles only one page and is downloaded again with each page instead of being cached."
        }
      },
      {
        "title": "External CSS",
        "definition": "External CSS is written in a separate .css file and connected to pages with a link element in the head. One stylesheet can style an entire website, so a design change in one place updates every page instantly, and browsers cache the file so repeat visits load faster. This separation of content and presentation is the professional standard for real projects. A page can link several stylesheets, and later files can override earlier ones when specificity is equal.",
        "points": [
          "Styles live in a separate .css file",
          "Connected with link rel='stylesheet'",
          "One file can style the whole website",
          "Browsers cache it for faster loading",
          "Best choice for real projects"
        ],
        "code": "<!-- In the HTML head: -->\n<link rel='stylesheet' href='styles.css'>\n<!-- styles.css contains: -->\n<style>\n  /* shown here for the demo */\n  p { color: teal; }\n</style>\n<p>Styled by an external stylesheet</p>",
        "output": "The paragraph is teal, as the linked stylesheet's paragraph rule applies.",
        "exercise": "Move a page's internal styles into styles.css and link it from two pages.",
        "mistake": "Forgetting rel='stylesheet' on the link, so the browser downloads nothing and the page stays unstyled.",
        "interview": {
          "q": "Why is external CSS preferred in projects?",
          "a": "It is reusable across pages, easier to maintain, and cached by browsers for faster loading."
        }
      },
      {
        "title": "CSS Syntax and Rules",
        "definition": "A CSS rule consists of a selector, which chooses the elements to style, followed by a declaration block inside curly braces. Each declaration pairs a property with a value using a colon and ends with a semicolon, as in color: darkblue;. Comments written between /* and */ explain the code without affecting the page. Syntax must be exact, because one missing brace or colon can make the browser skip that rule or everything after it. At-rules such as @media extend this syntax for conditional styles.",
        "points": [
          "Selector chooses which elements to style",
          "Declarations sit inside { } braces",
          "Each declaration is property: value;",
          "Comments use /* comment */ syntax",
          "At-rules like @media add conditions"
        ],
        "code": "<style>\n  /* A complete CSS rule */\n  h2 {\n    color: darkblue;\n    text-align: center;\n  }\n</style>\n<h2>CSS Syntax Is Simple</h2>",
        "output": "A dark blue heading centred on the page.",
        "exercise": "Add a background-color of lightyellow and padding of 10px to the h2 rule.",
        "mistake": "Forgetting the semicolon between declarations or the closing brace, so the browser ignores the rule.",
        "interview": {
          "q": "What are the parts of a CSS rule?",
          "a": "A selector and a declaration block containing property-value pairs."
        }
      },
      {
        "title": "Selectors and Declarations",
        "definition": "Selectors and declarations are the two halves of every CSS rule: the selector is the pattern that finds elements, and the declarations are the style instructions applied to whatever matches. Selectors can match by element name, class, ID, attribute or position, and several selectors can share one declaration block. A declaration block can hold many property-value pairs, and if the same property appears twice, the later one wins. Choosing a precise selector keeps styles predictable and prevents accidental side effects on unrelated elements.",
        "points": [
          "Selectors decide where styles apply",
          "Declarations decide what the style is",
          "One block can hold many declarations",
          "Later duplicate properties override earlier ones",
          "Precise selectors avoid unwanted side effects"
        ],
        "code": "<style>\n  button {\n    background: #04AA6D;\n    color: white;\n    border: none;\n    padding: 10px 20px;\n    border-radius: 6px;\n  }\n</style>\n<button>Click Me</button>",
        "output": "A green rounded button with white text and comfortable padding.",
        "exercise": "Add a second button and give only it a different background using a class selector.",
        "mistake": "Using a very general selector like div and accidentally styling every div on the page.",
        "interview": {
          "q": "Can one CSS rule contain multiple declarations?",
          "a": "Yes, a declaration block can hold many property-value pairs separated by semicolons."
        }
      },
      {
        "title": "Element Selectors",
        "definition": "An element selector, also called a type selector, matches every element with a given tag name, so p { } styles all paragraphs and h1 { } styles all headings. It is perfect for setting sensible defaults across a site, such as body font or link colour. Its weakness is breadth: it cannot distinguish one special paragraph from the rest, so component-level styling needs classes. Element selectors also have low specificity, meaning class and ID rules easily override them.",
        "points": [
          "Matches by tag name, such as p or h1",
          "Styles every element of that type",
          "Great for site-wide defaults",
          "Low specificity, easily overridden",
          "Cannot target one special element"
        ],
        "code": "<style>\n  p { color: #555; line-height: 1.6; }\n  h1 { color: navy; }\n</style>\n<h1>Course Title</h1>\n<p>First paragraph.</p>\n<p>Second paragraph, styled the same.</p>",
        "output": "A navy heading above two grey, well-spaced paragraphs.",
        "exercise": "Set a default font-family on body and a colour on all h2 elements.",
        "mistake": "Trying to style one paragraph differently with an element selector; use a class for that.",
        "interview": {
          "q": "What does the selector p { } match?",
          "a": "Every paragraph element on the page."
        }
      },
      {
        "title": "Class Selectors",
        "definition": "A class selector starts with a dot and matches every element carrying that class name, such as .card or .btn-primary. Classes are reusable across many elements and one element can carry several classes at once, letting you combine small utilities like class='card highlight'. This reusability makes classes the main styling tool in professional CSS and in frameworks like Bootstrap and Tailwind. Choose meaningful names that describe purpose, such as .error-message, rather than appearance like .red-text.",
        "points": [
          "Starts with a dot: .card { }",
          "Reusable on many elements",
          "One element can have several classes",
          "The main styling tool in real projects",
          "Name classes by purpose, not appearance"
        ],
        "code": "<style>\n  .highlight { background: #fff3cd; padding: 8px; }\n  .big { font-size: 22px; }\n</style>\n<p class='highlight'>Highlighted paragraph.</p>\n<p class='highlight big'>Highlighted and big.</p>",
        "output": "Two pale-yellow paragraphs, the second also in a larger font.",
        "exercise": "Create a .card class and apply it to three different div elements.",
        "mistake": "Forgetting the dot, writing card { } which selects a non-existent <card> element instead of the class.",
        "interview": {
          "q": "Why are class selectors used most in projects?",
          "a": "They are reusable, combinable and specific enough without being hard to override."
        }
      },
      {
        "title": "ID Selectors",
        "definition": "An ID selector starts with a hash and matches the single element with that unique id, such as #main-title or #navbar. Because an id must be unique on a page, ID selectors are extremely specific and hard to override, which is why modern CSS guidelines use them sparingly for styling. IDs remain valuable as JavaScript hooks and as targets for fragment links that jump to a page section. For repeatable visual design, classes are almost always the better choice.",
        "points": [
          "Starts with a hash: #header { }",
          "Matches one unique element per page",
          "Very high specificity, hard to override",
          "Useful for JavaScript and anchor links",
          "Prefer classes for reusable styling"
        ],
        "code": "<style>\n  #main-title { color: #b3001b; letter-spacing: 1px; }\n</style>\n<h1 id='main-title'>Course Title</h1>\n<p>Only the title uses the ID selector.</p>",
        "output": "A deep-red, slightly spaced title above normal text.",
        "exercise": "Give a header an id and style it, then try to override it with a class to feel specificity.",
        "mistake": "Reusing the same id on several elements, which is invalid HTML and breaks anchors and scripts.",
        "interview": {
          "q": "Why should ID selectors be used sparingly for styling?",
          "a": "Their high specificity makes styles hard to override and reuse; classes are more flexible."
        }
      },
      {
        "title": "Grouping Selectors",
        "definition": "Grouping selectors let several selectors share one declaration block by separating them with commas, so h1, h2, h3 { color: navy; } styles all three heading levels at once. This removes repeated code and guarantees the grouped elements stay consistent when the design changes. Each selector in the group keeps its own specificity, and the rule applies if any one of them matches. Grouping is purely about sharing declarations; it does not express any relationship between the elements.",
        "points": [
          "Commas separate selectors in a group",
          "All grouped selectors share the declarations",
          "Removes duplicated CSS code",
          "Each selector keeps its own specificity",
          "No relationship between elements is implied"
        ],
        "code": "<style>\n  h1, h2, h3 { color: navy; font-family: Arial, sans-serif; }\n  .btn, .link-btn { padding: 8px 16px; border-radius: 6px; }\n</style>\n<h1>Main</h1><h2>Section</h2><h3>Subsection</h3>",
        "output": "All three headings appear navy in Arial from one shared rule.",
        "exercise": "Group h1, h2 and p to share a font-family, then add a separate colour rule for h1.",
        "mistake": "Writing h1 h2 without a comma, which becomes a descendant selector instead of a group.",
        "interview": {
          "q": "What does the comma do in a selector list?",
          "a": "It groups selectors so they share the same declaration block."
        }
      },
      {
        "title": "Combinator Selectors",
        "definition": "Combinator selectors express relationships between elements: a space selects descendants at any depth, > selects direct children only, + selects the immediately following sibling, and ~ selects all later siblings. For example, nav a styles links inside navigation, while ul > li styles only top-level list items and not nested ones. Combinators let you style by context without adding extra classes everywhere. Overly long chains become fragile, so keep them short and meaningful.",
        "points": [
          "Space: descendant at any depth",
          ">: direct child only",
          "+: immediately next sibling",
          "~: all following siblings",
          "Keep chains short to stay maintainable"
        ],
        "code": "<style>\n  nav a { color: teal; text-decoration: none; }\n  ul > li { font-weight: bold; }\n  h2 + p { color: #b3001b; }\n</style>\n<nav><a href='#'>Home</a></nav>\n<h2>News</h2>\n<p>First paragraph after heading.</p>\n<p>Second paragraph.</p>",
        "output": "A teal nav link, and only the paragraph right after the heading is red.",
        "exercise": "Style only links inside a footer using a descendant selector.",
        "mistake": "Confusing ul li with ul > li and accidentally styling nested list items too.",
        "interview": {
          "q": "What is the difference between div p and div > p?",
          "a": "div p matches paragraphs at any depth inside div; div > p matches only direct children."
        }
      }
    ]
  },
  {
    "title": "Module 2: CSS Selectors and Cascade",
    "assignment": "Create a form page with text, email and password inputs plus a list of links. Style inputs by attribute, add hover and focus states, a ::first-letter drop cap, and define colour variables in :root that the whole page uses.",
    "test": [
      {
        "q": "Which selector matches links that open in a new tab?",
        "options": [
          "a[target='_blank']",
          "a.blank",
          "a#blank",
          "a::blank"
        ],
        "answer": 0
      },
      {
        "q": "Which has the highest specificity?",
        "options": [
          ".menu li",
          "#nav",
          "div p span",
          "*"
        ],
        "answer": 1
      },
      {
        "q": "How do you use a CSS variable named --brand?",
        "options": [
          "color: --brand",
          "color: var(--brand)",
          "color: $brand",
          "color: brand()"
        ],
        "answer": 1
      }
    ],
    "topics": [
      {
        "title": "The Universal Selector",
        "definition": "The universal selector, written as *, matches every element on the page. Its most famous use is the reset * { box-sizing: border-box; }, which makes width calculations predictable across all elements, and it also appears in scoped forms like .card * to reach everything inside a component. Because it matches literally everything, broad universal rules such as * { margin: 0; } should be used thoughtfully, since they also affect elements you may not have considered. Its specificity is zero, so any other selector overrides it.",
        "points": [
          "* matches every element",
          "Famous for box-sizing: border-box resets",
          "Scoped form: .card * targets inside a component",
          "Specificity is zero, easily overridden",
          "Broad resets affect everything, so be careful"
        ],
        "code": "<style>\n  * { box-sizing: border-box; }\n  .box { width: 200px; padding: 20px; background: #e8f5e9; }\n</style>\n<div class='box'>Padding stays inside the 200px width.</div>",
        "output": "A 200-pixel green box whose padding is included in its width.",
        "exercise": "Apply the universal box-sizing reset and compare a padded box with and without it.",
        "mistake": "Using * { margin: 0; padding: 0; } blindly and then re-adding spacing to every element by hand.",
        "interview": {
          "q": "What does the universal selector match?",
          "a": "Every element in the document."
        }
      },
      {
        "title": "Attribute Selectors",
        "definition": "Attribute selectors match elements based on their HTML attributes and values, such as input[type='email'] for email fields or a[target='_blank'] for links opening new tabs. Operators add flexibility: ^= matches values starting with text, $= ending with text, *= containing text, and ~= containing a whole word. They are ideal for styling form controls by type or marking external links with an icon, without adding classes. Attribute selectors have the same specificity as class selectors.",
        "points": [
          "[attr] matches elements having the attribute",
          "[attr='value'] matches an exact value",
          "^= starts with, $= ends with, *= contains",
          "Great for input types and external links",
          "Specificity equals a class selector"
        ],
        "code": "<style>\n  input[type='email'] { border: 2px solid teal; }\n  a[href^='https'] { color: green; }\n</style>\n<input type='email' placeholder='Email'>\n<input type='text' placeholder='Name'>\n<p><a href='https://example.com'>External link</a></p>",
        "output": "Only the email input gets a teal border, and the https link is green.",
        "exercise": "Style password inputs differently from text inputs using attribute selectors.",
        "mistake": "Forgetting quotes around values containing special characters, which can invalidate the selector.",
        "interview": {
          "q": "How do you select only email inputs?",
          "a": "With the attribute selector input[type='email']."
        }
      },
      {
        "title": "Pseudo-classes",
        "definition": "Pseudo-classes style elements in a special state, written with a single colon like :hover, :focus or :nth-child(2). They react to user actions or position without extra classes or JavaScript. Use them for interactive feedback and striped tables or lists.",
        "points": [
          "a:hover styles a link under the mouse",
          "input:focus highlights the active field",
          "li:first-child and :last-child target ends",
          "li:nth-child(even) creates zebra stripes"
        ],
        "code": "<style>\nbutton{background:#333;color:#fff;padding:10px 18px;border:none}\nbutton:hover{background:#04AA6D;cursor:pointer}\nli:nth-child(even){background:#eef7f2}\n</style>\n<button>Hover over me</button>\n<ul><li>One</li><li>Two</li><li>Three</li><li>Four</li></ul>",
        "output": "The button turns green on hover, and even list items get a light green background.",
        "exercise": "Add a :focus style with an outline for a text input.",
        "mistake": "Writing :hover before :link/:visited in the wrong order so link states stop working (remember LVHA order).",
        "interview": {
          "q": "What is a pseudo-class?",
          "a": "A keyword added to a selector that styles an element in a particular state, like :hover or :checked."
        }
      },
      {
        "title": "Pseudo-elements",
        "definition": "Pseudo-elements style a part of an element, written with a double colon like ::first-line, ::first-letter, ::before and ::after. ::before and ::after insert decorative content from CSS alone. They are ideal for drop caps, quotes, icons and decorative lines without extra HTML.",
        "points": [
          "::first-letter makes a drop cap",
          "::before inserts content before the element",
          "::after inserts content after it",
          "content property is required for ::before/::after"
        ],
        "code": "<style>\np::first-letter{font-size:2.2em;color:#04AA6D;font-weight:bold}\n.quote::before{content:'\" ';color:#999}\n.quote::after{content:' \"';color:#999}\n</style>\n<p>Learning CSS step by step makes web design enjoyable.</p>\n<p class='quote'>Practice every day</p>",
        "output": "The first letter L becomes large and green, and quotation marks appear around the second paragraph.",
        "exercise": "Use ::after to add a small star after every heading.",
        "mistake": "Forgetting the content property, so ::before and ::after show nothing at all.",
        "interview": {
          "q": "Difference between pseudo-class and pseudo-element?",
          "a": "Pseudo-classes select a state of an element (:hover); pseudo-elements select a part of it (::first-line)."
        }
      },
      {
        "title": "Specificity",
        "definition": "Specificity is the score browsers use to decide which rule wins when several rules target the same element. Inline styles beat IDs, IDs beat classes, and classes beat element selectors. Understanding it prevents the common frustration of a style that refuses to apply.",
        "points": [
          "Order: inline > ID > class > element",
          "Each ID adds more weight than many classes",
          "* and combinators add no specificity",
          "Count IDs, classes, then elements to compare"
        ],
        "code": "<style>\np{color:grey}\n.note{color:blue}\n#special{color:red}\n</style>\n<p id='special' class='note'>Which colour wins?</p>\n<p class='note'>Class beats element here.</p>",
        "output": "The first paragraph is red because the ID wins; the second is blue because the class beats the element rule.",
        "exercise": "Add an inline style to the first paragraph and see it beat the ID.",
        "mistake": "Fighting specificity by adding more IDs instead of simplifying selectors.",
        "interview": {
          "q": "Which wins: .a .b .c or #x?",
          "a": "#x wins, because one ID outweighs any number of classes."
        }
      },
      {
        "title": "Inheritance",
        "definition": "Some CSS properties pass automatically from parent to children, mainly text properties like color, font-family and line-height. Layout properties like margin, padding and border do not inherit. Inheritance saves repetition: set the font once on body and the whole page uses it.",
        "points": [
          "Inherited: color, font, line-height, text-align",
          "Not inherited: margin, padding, border, width",
          "inherit keyword forces a parent value",
          "initial and unset reset a property"
        ],
        "code": "<style>\nbody{font-family:Georgia;color:#222}\n.box{color:darkgreen;border:2px solid darkgreen;padding:10px}\n.box span{border:inherit;padding:2px}\n</style>\n<div class='box'>Parent text <span>child inherits colour</span></div>",
        "output": "Text inside the box is dark green Georgia, inherited by the span; the span copies the border only because of the inherit keyword.",
        "exercise": "Remove the inherit rule and notice the span loses its border but keeps the colour.",
        "mistake": "Expecting margins or backgrounds to inherit from parent to child.",
        "interview": {
          "q": "Name three inherited CSS properties.",
          "a": "color, font-family and line-height are inherited by default."
        }
      },
      {
        "title": "The Cascade and Source Order",
        "definition": "The cascade is the set of rules browsers use to decide which declaration wins when several target the same element and property. Importance (!important) is considered first, then specificity, and finally source order: when everything else is equal, the rule written later wins. This is why stylesheet order in the head matters and why override files are linked last. Understanding the cascade turns 'my style is not applying' from a mystery into a quick checklist.",
        "points": [
          "Cascade resolves conflicting declarations",
          "!important beats normal declarations",
          "Higher specificity beats lower",
          "Equal specificity: later rule wins",
          "Link override stylesheets last"
        ],
        "code": "<style>\n  p { color: blue; }\n  p { color: green; }\n</style>\n<p>Which colour wins?</p>",
        "output": "The paragraph is green because the later rule wins at equal specificity.",
        "exercise": "Write two conflicting rules for a heading, predict the winner, then swap their order and check.",
        "mistake": "Adding more and more specific selectors to force a style instead of checking rule order first.",
        "interview": {
          "q": "What decides the winner between two equal-specificity rules?",
          "a": "Source order: the rule that appears later in the CSS wins."
        }
      },
      {
        "title": "The !important Declaration",
        "definition": "Adding !important after a value, as in color: red !important;, makes that declaration beat almost all competing declarations regardless of specificity or order. It exists for genuine overrides, such as utility classes or fixing third-party styles you cannot edit. Overusing it creates an arms race where every new fix needs another !important, and the stylesheet becomes impossible to reason about. Reach for better specificity or source order first, and treat !important as a last resort.",
        "points": [
          "Syntax: property: value !important;",
          "Beats normal declarations of any specificity",
          "Useful against third-party styles",
          "Overuse makes CSS unmaintainable",
          "Try specificity and order fixes first"
        ],
        "code": "<style>\n  #title { color: navy; }\n  .alert { color: red !important; }\n</style>\n<h1 id='title' class='alert'>Urgent Notice</h1>",
        "output": "The heading is red even though the ID selector is more specific.",
        "exercise": "Make a utility class .hidden with display: none !important and test it on a styled box.",
        "mistake": "Sprinkling !important everywhere, then being unable to override your own styles later.",
        "interview": {
          "q": "When is !important justified?",
          "a": "For true overrides like utilities or third-party CSS, not as a routine fix."
        }
      },
      {
        "title": "CSS Variables",
        "definition": "CSS variables, officially custom properties, store reusable values such as brand colours and spacing in one place: define --primary: #04AA6D; on :root, then use it anywhere with var(--primary). Changing the variable updates the whole site at once, which makes theming and dark mode practical. Variables follow the cascade and inheritance, so a component can override a variable locally for just its children. A fallback value, var(--primary, green), protects against undefined variables.",
        "points": [
          "Define with double dashes: --primary",
          "Use with var(--primary)",
          "Define global values on :root",
          "Changing one variable updates the site",
          "var() accepts a fallback value"
        ],
        "code": "<style>\n  :root { --primary: #04AA6D; --gap: 16px; }\n  button { background: var(--primary); color: white; padding: var(--gap); border: none; }\n</style>\n<button>Variable Button</button>",
        "output": "A green button whose colour and padding come from CSS variables.",
        "exercise": "Define --primary and --text variables and use them for a heading, paragraph and button.",
        "mistake": "Forgetting the double dashes or the var() wrapper, so the declaration is silently ignored.",
        "interview": {
          "q": "How do CSS variables help theming?",
          "a": "Colours and spacing live in one place, so switching variable values re-themes the whole site."
        }
      }
    ]
  },
  {
    "title": "Module 3: Colors, Typography and Backgrounds",
    "assignment": "Design a blog article header: a gradient hero band with a web font heading, justified body text, a background image section, and cards with soft shadows. Use HEX, RGBA and HSL colours at least once each.",
    "test": [
      {
        "q": "Which colour value includes transparency?",
        "options": [
          "#04AA6D",
          "rgb(4,170,109)",
          "rgba(4,170,109,0.5)",
          "hsl(158,96%,34%)"
        ],
        "answer": 2
      },
      {
        "q": "Which property loads spacing between letters?",
        "options": [
          "word-spacing",
          "letter-spacing",
          "text-indent",
          "line-height"
        ],
        "answer": 1
      },
      {
        "q": "Which background-size value covers the whole box?",
        "options": [
          "contain",
          "auto",
          "cover",
          "100px"
        ],
        "answer": 2
      }
    ],
    "topics": [
      {
        "title": "Color Systems: HEX, RGB, RGBA and HSL",
        "definition": "CSS lets you write the same colour in several systems: HEX codes like #04AA6D, rgb() with red-green-blue numbers, rgba() which adds an alpha transparency value, and hsl() which describes hue, saturation and lightness in a human-friendly way. HEX and rgb are common when copying brand colours from design tools, while hsl makes creating lighter and darker shades intuitive by adjusting lightness. Alpha transparency, available in rgba, hsla and modern slash syntax, lets colours blend with what is behind them. All systems produce identical results once the browser converts them.",
        "points": [
          "HEX: #RRGGBB, compact and common",
          "rgb() mixes red, green and blue 0-255",
          "rgba() adds alpha transparency 0 to 1",
          "hsl() adjusts hue, saturation, lightness",
          "Same colour, different notation"
        ],
        "code": "<style>\n  .a { background: #04AA6D; color: white; padding: 8px; }\n  .b { background: rgb(4, 170, 109); color: white; padding: 8px; }\n  .c { background: hsl(158, 96%, 34%); color: white; padding: 8px; }\n  .d { background: rgba(4, 170, 109, 0.4); padding: 8px; }\n</style>\n<div class='a'>HEX</div><div class='b'>RGB</div><div class='c'>HSL</div><div class='d'>RGBA transparent</div>",
        "output": "Three identical green bars written three ways, plus a transparent green bar.",
        "exercise": "Write your favourite colour in HEX, rgb and hsl and compare the results.",
        "mistake": "Using rgba alpha values above 1, or forgetting that alpha 0 means fully invisible.",
        "interview": {
          "q": "Which colour system is easiest for making shades?",
          "a": "HSL, because changing only the lightness value creates lighter or darker versions."
        }
      },
      {
        "title": "Font properties",
        "definition": "Font properties control typeface, size, weight and style: font-family, font-size, font-weight and font-style. Always list fallback fonts ending with a generic family like sans-serif. Good typography uses a clear size scale and line-height around 1.5 for body text.",
        "points": [
          "font-family takes a fallback list",
          "font-weight 400 normal, 700 bold",
          "font-size in px, em or rem",
          "line-height 1.5 improves readability"
        ],
        "code": "<style>\nbody{font-family:Verdana,Geneva,sans-serif}\nh1{font-size:32px;font-weight:800;letter-spacing:1px}\np{font-size:16px;line-height:1.6;font-style:italic}\n</style>\n<h1>Typography Matters</h1>\n<p>Readable text keeps visitors on your page longer.</p>",
        "output": "A bold spaced heading above italic, loosely spaced paragraph text.",
        "exercise": "Set the heading font-size to 2rem and compare it with 32px.",
        "mistake": "Naming only one font with no fallback, so other devices show a random default.",
        "interview": {
          "q": "Why include a generic font family at the end of font-family?",
          "a": "So the browser has a safe fallback if none of the named fonts are available."
        }
      },
      {
        "title": "Web fonts",
        "definition": "Web fonts let you use typefaces visitors may not have installed, loaded with @font-face or a service like Google Fonts via <link>. The browser downloads the font file and applies it like a local font. Limit weights to keep pages fast, and use font-display: swap to avoid invisible text.",
        "points": [
          "Google Fonts: add a <link> then use the name",
          "@font-face loads your own font files",
          "Each extra weight is another download",
          "font-display:swap shows fallback text first"
        ],
        "code": "<link href='https://fonts.googleapis.com/css2?family=Poppins:wght@400;700&display=swap' rel='stylesheet'>\n<style>\nbody{font-family:'Poppins',sans-serif}\nh1{font-weight:700;color:#282A35}\n</style>\n<h1>Poppins Heading</h1>\n<p>This paragraph also uses the Poppins web font.</p>",
        "output": "Heading and paragraph render in the rounded Poppins typeface instead of the system font.",
        "exercise": "Swap Poppins for Roboto in both the link and the CSS.",
        "mistake": "Loading ten font weights when the design uses only two, slowing the page.",
        "interview": {
          "q": "What does font-display: swap do?",
          "a": "It shows fallback text immediately and swaps in the web font when it loads."
        }
      },
      {
        "title": "Text Alignment",
        "definition": "The text-align property controls how inline content lines up inside its block container: left, right, center or justify. Centring headings and buttons' text is common, while justified text stretches lines to both edges like a newspaper, which can create uneven word gaps on narrow screens. Alignment is inherited, so setting it on a container affects the text inside. Remember that text-align centres inline content, not the block box itself; centring a block needs margin: auto or Flexbox.",
        "points": [
          "Values: left, right, center, justify",
          "Applies to inline content inside a block",
          "Inherited by child elements",
          "Justify can create awkward word gaps",
          "Block centring needs margin auto or Flexbox"
        ],
        "code": "<style>\n  h1 { text-align: center; }\n  .right { text-align: right; }\n  .just { text-align: justify; }\n</style>\n<h1>Centred Heading</h1>\n<p class='right'>Right aligned line</p>\n<p class='just'>Justified text stretches to fill both edges of its container evenly.</p>",
        "output": "A centred heading, a right-aligned line, and a justified paragraph.",
        "exercise": "Centre a heading and right-align a date line on the same page.",
        "mistake": "Trying to centre a div with text-align: center; it only centres the text inside, not the box.",
        "interview": {
          "q": "What does text-align: center actually centre?",
          "a": "The inline content inside the block, not the block element itself."
        }
      },
      {
        "title": "Text Decoration",
        "definition": "The text-decoration property adds lines to text: underline, overline, line-through, or none to remove them. Its most common job is removing the default underline from links styled as buttons or menu items, and adding it back on hover for clarity. Modern CSS splits it into line, style, colour and thickness, so you can create wavy red underlines for spelling errors or dotted underlines for definitions. Use line-through for completed tasks and old prices, and avoid underlining plain text that is not a link.",
        "points": [
          "Values: underline, overline, line-through, none",
          "none removes default link underlines",
          "Style, colour and thickness are adjustable",
          "line-through suits done tasks and old prices",
          "Do not underline non-link text"
        ],
        "code": "<style>\n  a { text-decoration: none; color: teal; }\n  a:hover { text-decoration: underline; }\n  .done { text-decoration: line-through; }\n  .spell { text-decoration: underline wavy red; }\n</style>\n<p><a href='#'>Menu Link</a></p>\n<p class='done'>Finished task</p>\n<p>Check the <span class='spell'>speling</span> here.</p>",
        "output": "A clean link that underlines on hover, a struck-through task, and a wavy red underline.",
        "exercise": "Remove link underlines in a nav and restore them on hover.",
        "mistake": "Removing link underlines without another visual cue, so visitors cannot tell links from text.",
        "interview": {
          "q": "How do you remove the underline from links?",
          "a": "Set text-decoration: none on the anchor selector."
        }
      },
      {
        "title": "Background images",
        "definition": "background-image places an image behind an element, controlled by background-size, background-position and background-repeat. Use cover to fill a hero section and contain to show the whole image. Always set a fallback background-color in case the image fails to load.",
        "points": [
          "background-size:cover fills, may crop",
          "contain shows the full image",
          "background-position:center keeps focus",
          "no-repeat stops tiling"
        ],
        "code": "<style>\n.hero{height:220px;color:#fff;display:flex;align-items:center;justify-content:center;\nbackground:#282A35 url('https://picsum.photos/900/400') center/cover no-repeat;\nfont-family:Arial;font-size:28px;font-weight:bold}\n</style>\n<div class='hero'>Hero Section</div>",
        "output": "A wide photo banner with bold white text centred over the image.",
        "exercise": "Change cover to contain and observe the empty space appear.",
        "mistake": "Forgetting no-repeat, so a small image tiles across the section.",
        "interview": {
          "q": "Difference between background-size cover and contain?",
          "a": "Cover fills the box and may crop; contain fits the whole image inside, possibly leaving gaps."
        }
      },
      {
        "title": "Gradients",
        "definition": "Gradients are CSS-generated colour transitions used as backgrounds: linear-gradient for straight blends and radial-gradient for circular ones. They need no image files, scale perfectly and load instantly. Gradients are popular for hero sections, buttons and overlays on photos.",
        "points": [
          "linear-gradient(direction, colour, colour)",
          "Add colour stops with percentages",
          "radial-gradient spreads from a centre",
          "Layer a gradient over an image for overlays"
        ],
        "code": "<style>\n.banner{padding:40px;color:#fff;font-family:Arial;text-align:center;\nbackground:linear-gradient(135deg,#04AA6D,#1a5276)}\n.glow{height:120px;background:radial-gradient(circle,#ffe082,#ff8f00)}\n</style>\n<div class='banner'><h2>Gradient Banner</h2></div>\n<div class='glow'></div>",
        "output": "A green-to-blue diagonal banner above an orange radial glow panel.",
        "exercise": "Make a three-colour linear gradient going to the right.",
        "mistake": "Using low-contrast gradient colours behind white text, making it unreadable.",
        "interview": {
          "q": "Are gradients images or colours in CSS?",
          "a": "They are treated as background images generated by the browser, not files."
        }
      },
      {
        "title": "Box Shadows and Text Shadows",
        "definition": "The box-shadow property casts a shadow behind an element's box, defined by horizontal offset, vertical offset, blur radius and colour, instantly giving cards and buttons a lifted, layered feel. Text-shadow does the same for letters, improving readability of headings over photos. Adding inset makes the shadow fall inside the box, and comma-separated values stack multiple shadows for richer effects. Subtle shadows look professional; huge dark blurs quickly look dated.",
        "points": [
          "box-shadow: x-offset y-offset blur colour",
          "text-shadow applies the same idea to letters",
          "inset puts the shadow inside the box",
          "Multiple shadows separate with commas",
          "Subtle shadows look most professional"
        ],
        "code": "<style>\n  .card { background: white; padding: 20px; border-radius: 10px;\n          box-shadow: 0 4px 14px rgba(0,0,0,0.18); }\n  h2 { text-shadow: 2px 2px 4px rgba(0,0,0,0.3); }\n</style>\n<div class='card'><h2>Shadow Card</h2><p>Lifted off the page.</p></div>",
        "output": "A white card floating above the page with a soft shadow and shadowed heading.",
        "exercise": "Create a card with a soft shadow that deepens on hover.",
        "mistake": "Using pure black, unblurred shadows that look like hard borders instead of depth.",
        "interview": {
          "q": "What do the values in box-shadow mean?",
          "a": "Horizontal offset, vertical offset, blur radius, and shadow colour."
        }
      },
      {
        "title": "Opacity",
        "definition": "The opacity property controls how transparent an entire element is, from 1 for fully solid to 0 for fully invisible. Unlike rgba colours, which fade only the background, opacity fades the element together with all its children, including text and images. It is commonly used for hover effects, disabled states and fading animations with transitions. An element with opacity 0 is invisible but still takes space and can still be clicked, which sometimes surprises beginners.",
        "points": [
          "opacity ranges from 0 to 1",
          "Fades the element and all its children",
          "rgba fades only one colour, not children",
          "Common for hover and disabled effects",
          "opacity: 0 elements still receive clicks"
        ],
        "code": "<style>\n  .photo { opacity: 0.55; }\n  .photo:hover { opacity: 1; }\n  .faded-box { background: teal; color: white; padding: 12px; opacity: 0.6; }\n</style>\n<div class='faded-box'>Text fades with the box</div>",
        "output": "A teal box whose background and white text are both semi-transparent.",
        "exercise": "Make an image semi-transparent and fully solid on hover.",
        "mistake": "Using opacity to fade a background and accidentally fading the text on top of it; use rgba instead.",
        "interview": {
          "q": "How is opacity different from an rgba background?",
          "a": "Opacity fades the whole element including children; rgba fades only that colour."
        }
      }
    ]
  },
  {
    "title": "Module 4: CSS Box Model",
    "assignment": "Build three pricing cards side by side with equal widths using border-box sizing. Each card needs padding, a border, rounded corners, a price, a feature list with overflow handled, and a visible focus outline on its button.",
    "test": [
      {
        "q": "Which parts make up the box model from inside out?",
        "options": [
          "Margin, border, padding, content",
          "Content, padding, border, margin",
          "Border, content, margin, padding",
          "Padding, content, margin, border"
        ],
        "answer": 1
      },
      {
        "q": "With box-sizing:border-box, width includes what?",
        "options": [
          "Only content",
          "Content and margin",
          "Content, padding and border",
          "Only padding"
        ],
        "answer": 2
      },
      {
        "q": "Which display value hides an element completely?",
        "options": [
          "visibility:hidden",
          "opacity:0",
          "display:none",
          "overflow:hidden"
        ],
        "answer": 2
      }
    ],
    "topics": [
      {
        "title": "Content, Padding, Border and Margin",
        "definition": "Every element is a box built from four layers: the content area holding text or images, padding as breathing space inside the box, the border wrapping that padding, and margin as transparent space pushing other elements away. Background colour covers the content and padding but not the margin. Understanding these layers explains almost every spacing question in CSS, from why text touches a card edge to why two sections sit far apart. Vertical margins between blocks can collapse into the larger one, a behaviour worth knowing when spacing looks smaller than expected.",
        "points": [
          "Content is the innermost area",
          "Padding is space inside the border",
          "Border wraps content plus padding",
          "Margin is space outside, always transparent",
          "Vertical margins can collapse together"
        ],
        "code": "<style>\n  .card { background: #e8f5e9; padding: 20px;\n          border: 3px solid #04AA6D; margin: 30px; }\n</style>\n<div class='card'>Content with padding, border and margin.</div>",
        "output": "A green-bordered card with inner breathing space and outer space around it.",
        "exercise": "Change padding and margin separately and observe which space gets the background colour.",
        "mistake": "Confusing padding with margin, then wondering why the background colour does or does not cover the gap.",
        "interview": {
          "q": "Which box layer does background colour cover?",
          "a": "The content and padding areas, up to the border; margin stays transparent."
        }
      },
      {
        "title": "Width and Height",
        "definition": "The width and height properties set the size of an element's content box, accepting lengths like px, percentages of the parent, or auto to let the browser decide. Width and height belong together because responsive design usually sets a fluid width while letting height grow with content; fixed heights easily clip text when content or screen size changes. Companion properties max-width and min-height give guardrails, such as a readable 700px article column that still shrinks on phones. With box-sizing: border-box, the declared width includes padding and border, making sizes far more predictable.",
        "points": [
          "width and height size the content box",
          "Percentages relate to the parent size",
          "max-width caps growth on large screens",
          "Fixed heights can clip overflowing text",
          "border-box includes padding and border in width"
        ],
        "code": "<style>\n  .article { width: 90%; max-width: 700px; margin: 0 auto;\n             padding: 20px; background: #f4f4f4; box-sizing: border-box; }\n</style>\n<div class='article'>Fluid width, capped at 700px, centred.</div>",
        "output": "A grey article box that shrinks on small screens and centres on large ones.",
        "exercise": "Make a container 80% wide with a max-width of 900px and centre it.",
        "mistake": "Setting fixed pixel heights on text containers, which clip content on smaller screens.",
        "interview": {
          "q": "Why prefer max-width over a fixed width for articles?",
          "a": "The layout stays fluid on small screens while lines remain readable on large ones."
        }
      },
      {
        "title": "Box-sizing",
        "definition": "box-sizing decides whether width includes padding and border. The default content-box adds them on top, making layouts overflow; border-box includes them, so a 300px box stays 300px. Almost every modern project starts with a universal border-box reset.",
        "points": [
          "content-box: width = content only",
          "border-box: width includes padding + border",
          "Apply *{box-sizing:border-box} globally",
          "Makes percentage columns predictable"
        ],
        "code": "<style>\n*{box-sizing:border-box}\n.col{width:50%;float:left;padding:20px;border:2px solid #04AA6D;\nbackground:#eef7f2;font-family:Arial}\n</style>\n<div class='col'>Left half</div>\n<div class='col'>Right half</div>",
        "output": "Two equal halves sit side by side without wrapping, despite padding and borders.",
        "exercise": "Remove the reset and see the second column drop below the first.",
        "mistake": "Mixing box-sizing values across components and wondering why widths differ.",
        "interview": {
          "q": "Why do developers reset box-sizing to border-box?",
          "a": "So declared widths stay true after adding padding and borders, simplifying layout math."
        }
      },
      {
        "title": "Display properties",
        "definition": "The display property decides how a box behaves: block takes full width, inline flows with text, inline-block mixes both, and none removes it. Flex and grid turn an element into a layout container for its children. Changing display is how lists become menus and divs become rows.",
        "points": [
          "block: starts new line, full width",
          "inline: flows in text, ignores width/height",
          "inline-block: flows but accepts size",
          "none: removed from layout entirely"
        ],
        "code": "<style>\n.tag{display:inline-block;background:#04AA6D;color:#fff;\npadding:6px 14px;margin:4px;border-radius:20px;font-family:Arial}\n.hidden{display:none}\n</style>\n<span class='tag'>HTML</span><span class='tag'>CSS</span><span class='tag'>JavaScript</span>\n<p class='hidden'>You cannot see me.</p>",
        "output": "Three green pill tags in a row; the hidden paragraph takes no space.",
        "exercise": "Change the tags to display:block and observe them stack.",
        "mistake": "Setting width on an inline element and expecting it to work.",
        "interview": {
          "q": "Difference between display:none and visibility:hidden?",
          "a": "display:none removes the box and its space; visibility:hidden keeps the empty space."
        }
      },
      {
        "title": "Visibility",
        "definition": "The visibility property shows or hides an element while keeping its space in the layout: visibility: hidden makes it invisible, but neighbouring elements do not move. This differs from display: none, which removes the element from the layout entirely as if it never existed. Visibility is useful for reserving space, such as keeping a form layout stable while an error message appears and disappears. A hidden element also cannot be clicked, and screen readers generally skip it.",
        "points": [
          "hidden hides but keeps the space",
          "display: none removes space completely",
          "Useful for stable layouts with messages",
          "Hidden elements cannot be clicked",
          "visible restores the element"
        ],
        "code": "<style>\n  .ghost { visibility: hidden; }\n  .gone { display: none; }\n</style>\n<p>Line one</p>\n<p class='ghost'>Invisible but space remains</p>\n<p class='gone'>Removed completely</p>\n<p>Line last</p>",
        "output": "A blank gap where the hidden line sits, and no gap for the display:none line.",
        "exercise": "Hide one of three boxes with visibility and another with display, then compare spacing.",
        "mistake": "Using visibility: hidden when the space should also disappear; that needs display: none.",
        "interview": {
          "q": "What is the difference between visibility:hidden and display:none?",
          "a": "Hidden keeps the layout space; display:none removes the element from layout entirely."
        }
      },
      {
        "title": "Overflow",
        "definition": "The overflow property decides what happens when content is bigger than its box: visible lets it spill out, hidden clips it, scroll always shows scrollbars, and auto shows scrollbars only when needed. It is essential for chat windows, code blocks, data tables on mobile, and image containers with rounded corners. Overflow-x and overflow-y control each direction separately. Clipping with hidden can accidentally cut off dropdown menus and shadows, so apply it deliberately.",
        "points": [
          "visible: content spills out (default)",
          "hidden: extra content is clipped",
          "auto: scrollbars only when needed",
          "scroll: scrollbars always shown",
          "overflow-x and overflow-y act separately"
        ],
        "code": "<style>\n  .chat { height: 90px; overflow-y: auto; border: 1px solid #ccc; padding: 10px; }\n</style>\n<div class='chat'>\n  <p>Message one</p><p>Message two</p><p>Message three</p><p>Message four</p>\n</div>",
        "output": "A small chat box that scrolls vertically through its messages.",
        "exercise": "Create a fixed-height box with overflow: auto and enough text to scroll.",
        "mistake": "Setting overflow: hidden on a container and clipping its dropdown menu or tooltip.",
        "interview": {
          "q": "When do you use overflow: auto?",
          "a": "When content may exceed its box and should scroll only if necessary."
        }
      },
      {
        "title": "Outline",
        "definition": "An outline is a line drawn outside an element's border that does not take up layout space, so adding or removing it never shifts other elements. Its most important role is accessibility: browsers draw an outline around the currently focused link or button so keyboard users can see where they are. You can style outline width, style, colour and offset, for example a dashed outline slightly away from the element. Never remove focus outlines without providing an equally clear replacement.",
        "points": [
          "Drawn outside the border, takes no space",
          "Shows keyboard focus by default",
          "outline-offset adds a gap from the border",
          "Styles include solid, dashed and dotted",
          "Never remove focus outline without a replacement"
        ],
        "code": "<style>\n  button:focus { outline: 3px dashed #04AA6D; outline-offset: 3px; }\n  .boxed { outline: 2px solid navy; padding: 10px; }\n</style>\n<button>Tab to me</button>\n<div class='boxed'>Outlined box</div>",
        "output": "The button gains a dashed green outline when focused; the box shows a navy outline.",
        "exercise": "Style a custom focus outline for links and test it with the Tab key.",
        "mistake": "Writing outline: none on focus for looks, leaving keyboard users unable to navigate.",
        "interview": {
          "q": "How is outline different from border?",
          "a": "Outline sits outside the border and does not affect layout size."
        }
      },
      {
        "title": "Border Radius",
        "definition": "The border-radius property rounds an element's corners, from slightly softened cards at 8px to perfect circles when radius is 50% on a square element. Each corner can be set separately, allowing designs like speech bubbles or leaf shapes. Rounded corners also clip backgrounds and, with overflow: hidden, images inside the element. Pill-shaped buttons use a very large radius such as 999px so the ends stay fully round at any width.",
        "points": [
          "Rounds corners: border-radius: 10px",
          "50% on a square makes a circle",
          "Corners can be set individually",
          "999px creates pill-shaped buttons",
          "overflow:hidden clips inner images to the curve"
        ],
        "code": "<style>\n  .avatar { width: 90px; height: 90px; border-radius: 50%; background: teal; }\n  .pill { border-radius: 999px; padding: 10px 24px; background: #04AA6D; color: white; border: none; }\n  .card { border-radius: 16px 16px 0 0; background: #e8f5e9; padding: 16px; }\n</style>\n<div class='avatar'></div>\n<button class='pill'>Pill Button</button>\n<div class='card'>Top corners rounded</div>",
        "output": "A teal circle, a pill button, and a card with only top corners rounded.",
        "exercise": "Turn a square image into a circular avatar using border-radius.",
        "mistake": "Expecting border-radius alone to clip a child image; add overflow: hidden to the parent.",
        "interview": {
          "q": "How do you make a circular element with CSS?",
          "a": "Give a square element border-radius: 50%."
        }
      }
    ]
  },
  {
    "title": "Module 5: CSS Positioning and Layout",
    "assignment": "Build a page layout with a sticky top navbar, a hero with an absolutely positioned badge, a Flexbox row of three feature cards, and a Grid gallery of six boxes. Add a fixed back-to-top button in the corner.",
    "test": [
      {
        "q": "An absolutely positioned element is placed relative to what?",
        "options": [
          "The browser window always",
          "Its nearest positioned ancestor",
          "Its previous sibling",
          "The body margin"
        ],
        "answer": 1
      },
      {
        "q": "Which property creates a Flexbox container?",
        "options": [
          "display:flex",
          "float:left",
          "position:flex",
          "flex:1"
        ],
        "answer": 0
      },
      {
        "q": "In Grid, what does 1fr mean?",
        "options": [
          "One pixel",
          "One fraction of free space",
          "One fixed row",
          "One font unit"
        ],
        "answer": 1
      }
    ],
    "topics": [
      {
        "title": "Static Positioning",
        "definition": "Static is the default position of every element: it sits in the normal document flow, one after another, exactly where the HTML places it. Top, right, bottom, left and z-index have no effect on static elements. Understanding static matters because every other position value is defined by how it departs from this normal flow. Most content on a page should remain static, with positioning reserved for special components.",
        "points": [
          "position: static is the default",
          "Elements follow normal document flow",
          "top/left offsets have no effect",
          "z-index does not apply",
          "Most page content stays static"
        ],
        "code": "<style>\n  .normal { position: static; background: #e8f5e9; padding: 10px; }\n</style>\n<div class='normal'>First static box</div>\n<div class='normal'>Second static box below it</div>",
        "output": "Two boxes stacked in normal flow, one below the other.",
        "exercise": "Add top: 50px to a static box and confirm nothing moves.",
        "mistake": "Trying to move an element with top/left while it is still static; change position first.",
        "interview": {
          "q": "What is the default position value?",
          "a": "static, meaning the element follows the normal document flow."
        }
      },
      {
        "title": "Relative Positioning",
        "definition": "Relative positioning moves an element visually from its normal spot using top, right, bottom and left offsets, while its original space in the layout is preserved. Siblings behave as if the element never moved, which makes relative ideal for small nudges, such as aligning an icon or lifting a button slightly on hover. Its second superpower is becoming the reference frame for absolutely positioned children. That parent role is used constantly for badges, dropdowns and tooltips.",
        "points": [
          "Offsets move it from its normal spot",
          "Original layout space is preserved",
          "Siblings do not react to the move",
          "Acts as anchor for absolute children",
          "Good for small visual nudges"
        ],
        "code": "<style>\n  .badge-parent { position: relative; background: #f4f4f4; padding: 16px; }\n  .shifted { position: relative; top: 6px; left: 12px; color: #b3001b; }\n</style>\n<div class='badge-parent'>Card <span class='shifted'>shifted text</span></div>",
        "output": "The red text appears nudged down and right, but the card layout is unchanged.",
        "exercise": "Nudge a span with relative positioning and check that surrounding text does not move.",
        "mistake": "Using large relative offsets for layout, leaving mysterious empty gaps where elements used to be.",
        "interview": {
          "q": "What happens to an element's space when it is relatively positioned?",
          "a": "The space is preserved; only the visual box moves."
        }
      },
      {
        "title": "Absolute Positioning",
        "definition": "Absolute positioning removes an element from the normal flow and places it precisely with top, right, bottom and left relative to its nearest positioned ancestor, or the page if none exists. Because siblings ignore it, absolute elements can overlap content, which suits badges on cards, close buttons on modals, dropdown menus and labels over images. The usual recipe is position: relative on the parent and position: absolute on the child. Overusing absolute positioning for whole layouts creates fragile pages that break when content changes.",
        "points": [
          "Removed from normal document flow",
          "Positioned against nearest positioned ancestor",
          "Can overlap other content freely",
          "Recipe: relative parent, absolute child",
          "Ideal for badges, menus and overlays"
        ],
        "code": "<style>\n  .card { position: relative; width: 220px; background: #e8f5e9; padding: 20px; }\n  .badge { position: absolute; top: 8px; right: 8px; background: #b3001b;\n           color: white; padding: 2px 8px; border-radius: 10px; }\n</style>\n<div class='card'>Course Card<span class='badge'>NEW</span></div>",
        "output": "A card with a red NEW badge pinned to its top-right corner.",
        "exercise": "Pin a price badge to the corner of a product card.",
        "mistake": "Forgetting position: relative on the parent, so the badge flies to the corner of the whole page.",
        "interview": {
          "q": "What is an absolutely positioned element positioned relative to?",
          "a": "Its nearest ancestor that has a position other than static."
        }
      },
      {
        "title": "Fixed Positioning",
        "definition": "Fixed positioning pins an element to the browser viewport, so it stays in exactly the same screen spot while the page scrolls beneath it. Navigation bars, chat buttons, cookie notices and back-to-top buttons are classic fixed elements. Because it is removed from the flow, fixed content can cover page content, so layouts often add top padding to compensate. On mobile, fixed elements consume precious screen space and should be kept slim.",
        "points": [
          "Pinned to the viewport, not the page",
          "Stays visible while scrolling",
          "Removed from normal flow",
          "Used for navbars and chat buttons",
          "Can cover content without page padding"
        ],
        "code": "<style>\n  .topbar { position: fixed; top: 0; left: 0; right: 0;\n            background: #282A35; color: white; padding: 12px; }\n  body { padding-top: 60px; }\n</style>\n<div class='topbar'>Fixed Navigation Bar</div>\n<p>Scroll the page: the bar stays.</p>",
        "output": "A dark bar fixed to the top of the screen while content scrolls below.",
        "exercise": "Create a fixed back-to-top button in the bottom-right corner.",
        "mistake": "Forgetting body padding, so the fixed header hides the first heading of the page.",
        "interview": {
          "q": "How is fixed different from absolute?",
          "a": "Fixed is positioned relative to the viewport and ignores scrolling; absolute moves with the page."
        }
      },
      {
        "title": "Sticky Positioning",
        "definition": "Sticky positioning is a hybrid: the element scrolls normally until it reaches a threshold such as top: 0, then it sticks in place while its parent remains on screen. Section headings in long articles, table headers and sidebars commonly use sticky so context stays visible. Unlike fixed, a sticky element keeps its layout space and cannot leave its parent container. It needs a threshold value like top to know where to stick, and an ancestor with overflow: hidden can silently break it.",
        "points": [
          "Scrolls until it hits the threshold",
          "Then sticks within its parent",
          "Keeps its original layout space",
          "Needs top (or similar) to stick",
          "overflow:hidden ancestors can break it"
        ],
        "code": "<style>\n  h2 { position: sticky; top: 0; background: white; padding: 8px 0; }\n</style>\n<h2>Unit 1: Introduction</h2>\n<p>Long content...</p>\n<p>More content...</p>\n<h2>Unit 2: Networks</h2>\n<p>More long content...</p>",
        "output": "Each unit heading sticks to the top while its section scrolls, then is replaced by the next.",
        "exercise": "Make table header cells sticky so column names stay visible while scrolling.",
        "mistake": "Forgetting the top threshold, so the element never knows where to stick.",
        "interview": {
          "q": "How is sticky different from fixed?",
          "a": "Sticky sticks only within its parent and keeps layout space; fixed is pinned to the viewport always."
        }
      },
      {
        "title": "Z-Index and Stacking Context",
        "definition": "When positioned elements overlap, z-index decides which one appears on top: higher values paint above lower ones, like sheets of paper in a pile. It only works on positioned elements (relative, absolute, fixed, sticky) and flex or grid children. A stacking context is a self-contained layer group, created by properties like opacity below 1, transforms or z-index on a positioned element; children compete only inside their own context. That is why a child with z-index 9999 can still sit below another element whose parent context ranks higher.",
        "points": [
          "Higher z-index paints on top",
          "Works on positioned elements",
          "Stacking contexts group layers together",
          "Children compete inside their context",
          "Huge z-index values signal design problems"
        ],
        "code": "<style>\n  .wrap { position: relative; height: 110px; }\n  .back { position: absolute; width: 140px; height: 90px; background: teal; z-index: 1; }\n  .front { position: absolute; left: 60px; top: 30px; width: 140px; height: 90px;\n           background: orange; z-index: 2; }\n</style>\n<div class='wrap'><div class='back'></div><div class='front'></div></div>",
        "output": "The orange box overlaps and covers part of the teal box.",
        "exercise": "Overlap two boxes and swap their z-index values to reverse the layering.",
        "mistake": "Setting z-index on a static element and wondering why nothing changes.",
        "interview": {
          "q": "Why might z-index: 9999 still not bring an element to the front?",
          "a": "Its parent stacking context may rank below a competing element's context."
        }
      },
      {
        "title": "Float and Clear",
        "definition": "Floating an element with float: left or right pushes it to one side and lets following text wrap around it, the classic technique for images inside articles. The clear property stops wrapping by forcing an element below earlier floats, with clear: both being the common choice. Floated children can collapse their parent's height, a problem solved by a clearfix or by display: flow-root on the parent. Floats were once abused for whole page layouts, but Flexbox and Grid have replaced that role; floats now serve their original text-wrapping purpose.",
        "points": [
          "float pushes an element left or right",
          "Text wraps around floated elements",
          "clear: both moves below all floats",
          "Floated children can collapse parent height",
          "Flexbox/Grid replaced float layouts"
        ],
        "code": "<style>\n  img.thumb { float: left; margin: 0 14px 8px 0; }\n  .clear { clear: both; }\n</style>\n<img class='thumb' src='images/campus.jpg' alt='Campus' width='140'>\n<p>Text flows beside the floated image and continues underneath it when the lines run out of room beside the picture.</p>\n<p class='clear'>This paragraph starts below the image.</p>",
        "output": "Article text wrapping around a left-floated photo, then a cleared paragraph below.",
        "exercise": "Float an image inside a paragraph and clear the following heading.",
        "mistake": "Building entire layouts with floats and clears; modern Flexbox and Grid are simpler and robust.",
        "interview": {
          "q": "What does clear: both do?",
          "a": "It forces the element below any earlier left or right floats."
        }
      },
      {
        "title": "Flexbox",
        "definition": "Flexbox lays items in a row or column and distributes space between them with justify-content and align-items. It excels at navbars, card rows and centring anything. Items can grow, shrink and wrap, making one-dimensional layouts effortless.",
        "points": [
          "display:flex on the parent container",
          "justify-content: main-axis alignment",
          "align-items: cross-axis alignment",
          "flex:1 makes items share space equally",
          "flex-wrap:wrap allows multiple lines"
        ],
        "code": "<style>\n.row{display:flex;gap:12px;justify-content:space-between;align-items:center;\nbackground:#282A35;padding:14px;font-family:Arial}\n.row a{color:#fff;text-decoration:none}\n.logo{color:#04AA6D;font-weight:bold;font-size:20px}\n</style>\n<nav class='row'><span class='logo'>ClickCodeCrack</span><a href='#'>Home</a><a href='#'>Courses</a><a href='#'>Login</a></nav>",
        "output": "A dark navbar with the logo left and links spread across the row, vertically centred.",
        "exercise": "Change justify-content to center and then to flex-end.",
        "mistake": "Applying justify-content to the children instead of the flex container.",
        "interview": {
          "q": "How do you perfectly centre a div with Flexbox?",
          "a": "Parent display:flex with justify-content:center and align-items:center."
        }
      },
      {
        "title": "CSS Grid",
        "definition": "CSS Grid is a two-dimensional layout system of rows and columns defined with grid-template-columns and rows. The fr unit shares free space proportionally, and gap adds gutters. Grid is ideal for galleries, dashboards and full page layouts.",
        "points": [
          "grid-template-columns defines columns",
          "1fr = one share of free space",
          "repeat(3,1fr) makes three equal columns",
          "gap replaces margin hacks between items"
        ],
        "code": "<style>\n.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;font-family:Arial}\n.cell{background:#d5f0e3;padding:24px;text-align:center;border-radius:8px}\n.wide{grid-column:span 2;background:#04AA6D;color:#fff}\n</style>\n<div class='grid'><div class='cell wide'>Wide cell</div><div class='cell'>2</div>\n<div class='cell'>3</div><div class='cell'>4</div><div class='cell'>5</div></div>",
        "output": "A three-column grid where the first green cell spans two columns.",
        "exercise": "Change to repeat(2,1fr) and watch items reflow.",
        "mistake": "Using Grid for a simple one-row navbar where Flexbox is simpler.",
        "interview": {
          "q": "Flexbox vs Grid: when do you choose each?",
          "a": "Flexbox for one-dimensional rows/columns; Grid for two-dimensional layouts with rows and columns."
        }
      },
      {
        "title": "Alignment in Layouts",
        "definition": "Alignment controls how items line up inside Flexbox and Grid containers: justify-content aligns along the main axis, align-items aligns across it, and align-self adjusts a single item. Values like center, space-between and flex-start cover most real layouts, from centred hero text to navigation bars with logo left and links right. In Grid, place-items: center is the famous one-line trick for perfect centring. Choosing the right axis first prevents the common trial-and-error of swapping properties randomly.",
        "points": [
          "justify-content aligns on the main axis",
          "align-items aligns on the cross axis",
          "align-self adjusts one item",
          "space-between spreads items to the edges",
          "place-items: center centres in Grid"
        ],
        "code": "<style>\n  .bar { display: flex; justify-content: space-between; align-items: center;\n         background: #282A35; color: white; padding: 12px 18px; }\n</style>\n<div class='bar'><span>Logo</span><span>Home About Contact</span></div>",
        "output": "A navigation bar with the logo at the left edge and links at the right, vertically centred.",
        "exercise": "Centre a button both ways inside a 200px tall flex container.",
        "mistake": "Mixing up the axes after flex-direction: column, where justify-content becomes vertical.",
        "interview": {
          "q": "Which property centres flex items vertically in a row?",
          "a": "align-items: center, because it works on the cross axis."
        }
      },
      {
        "title": "Spacing in Layouts",
        "definition": "Spacing is the controlled empty space that separates elements and groups related content: margin pushes elements apart from outside, padding adds room inside, and gap sets consistent gutters between Flexbox or Grid items. A spacing scale, such as multiples of 4 or 8 pixels, keeps a design rhythm instead of random values everywhere. Generous white space is not wasted space; it is what makes interfaces feel calm and readable. Prefer gap over margins for item spacing, since it adds no unwanted space at the container edges.",
        "points": [
          "Margin spaces outside, padding inside",
          "gap sets gutters between flex/grid items",
          "Use a consistent spacing scale (4/8px)",
          "White space improves readability",
          "gap avoids edge-spacing problems"
        ],
        "code": "<style>\n  .row { display: flex; gap: 16px; }\n  .card { background: #e8f5e9; padding: 20px; border-radius: 10px; }\n</style>\n<div class='row'>\n  <div class='card'>Card One</div>\n  <div class='card'>Card Two</div>\n  <div class='card'>Card Three</div>\n</div>",
        "output": "Three cards separated by even 16px gaps with comfortable inner padding.",
        "exercise": "Rebuild a card row using gap instead of margins and compare the edges.",
        "mistake": "Adding margins to every item including the last, creating uneven space at the container edge.",
        "interview": {
          "q": "Why is gap preferred over margins between flex items?",
          "a": "It spaces only between items, with no extra space at the container edges."
        }
      }
    ]
  },
  {
    "title": "Module 6: Responsive Web Design",
    "assignment": "Make a landing page responsive: mobile-first single column, two columns at 768px, three at 1024px, fluid images, rem-based type, and a navigation that stacks on phones and spreads out on desktop.",
    "test": [
      {
        "q": "Mobile-first means writing base styles for what?",
        "options": [
          "Large desktops",
          "Small screens first",
          "Printers",
          "Tablets only"
        ],
        "answer": 1
      },
      {
        "q": "Which unit is relative to the root font size?",
        "options": [
          "em",
          "px",
          "rem",
          "vh"
        ],
        "answer": 2
      },
      {
        "q": "A media query breakpoint is usually based on what?",
        "options": [
          "Device brand",
          "Viewport width",
          "Battery level",
          "Screen colour"
        ],
        "answer": 1
      }
    ],
    "topics": [
      {
        "title": "Mobile-first approach",
        "definition": "Mobile-first means designing and coding for small screens first, then adding min-width media queries to enhance for larger screens. Most visitors arrive on phones, so the essential layout must work there. It also produces cleaner CSS because you add complexity instead of removing it.",
        "points": [
          "Base styles target phones",
          "min-width queries add tablet/desktop layout",
          "Prioritise content over decoration",
          "Test on real small screens early"
        ],
        "code": "<style>\n.cards{display:grid;grid-template-columns:1fr;gap:12px;font-family:Arial}\n.card{background:#d5f0e3;padding:20px;border-radius:8px}\n@media(min-width:700px){.cards{grid-template-columns:repeat(3,1fr)}}\n</style>\n<div class='cards'><div class='card'>Card 1</div><div class='card'>Card 2</div><div class='card'>Card 3</div></div>",
        "output": "Cards stack in one column on narrow screens and become three columns from 700px wide.",
        "exercise": "Add a two-column layout at min-width:480px before the three-column one.",
        "mistake": "Designing desktop first, then squeezing with dozens of max-width overrides.",
        "interview": {
          "q": "Why is mobile-first recommended?",
          "a": "Most traffic is mobile, and building up with min-width keeps CSS simpler and faster."
        }
      },
      {
        "title": "Media queries",
        "definition": "Media queries apply CSS only when conditions like viewport width, orientation or dark-mode preference match. They are the engine of responsive design, changing layout, font sizes and visibility per device. Write them mobile-first with min-width for clean layering.",
        "points": [
          "@media (min-width:768px) { ... }",
          "Can test orientation and prefers-color-scheme",
          "Combine conditions with and",
          "Keep queries near the component they change"
        ],
        "code": "<style>\nbody{font-family:Arial;background:#fff;color:#222}\nh1{font-size:24px}\n@media(min-width:768px){h1{font-size:40px}}\n@media(prefers-color-scheme:dark){body{background:#1c1c1c;color:#eee}}\n</style>\n<h1>Resize the window</h1>\n<p>The heading grows on wider screens and colours adapt to dark mode.</p>",
        "output": "A modest heading on mobile that becomes large on desktop widths.",
        "exercise": "Add a query that hides a sidebar below 600px.",
        "mistake": "Forgetting the viewport meta tag in HTML, so media queries never trigger on phones.",
        "interview": {
          "q": "What meta tag is essential for responsive design?",
          "a": "<meta name='viewport' content='width=device-width, initial-scale=1'>."
        }
      },
      {
        "title": "Breakpoints",
        "definition": "Breakpoints are the viewport widths where your layout changes, chosen where the design starts to look broken rather than for specific devices. Common ranges are around 480, 768, 1024 and 1280px. Fewer, content-driven breakpoints keep CSS manageable.",
        "points": [
          "Choose breakpoints by content, not devices",
          "Typical: 480 / 768 / 1024 / 1280",
          "Use em in queries to respect zoom",
          "Too many breakpoints = maintenance pain"
        ],
        "code": "<style>\n.box{background:#04AA6D;color:#fff;padding:20px;font-family:Arial;text-align:center}\n@media(min-width:480px){.box{background:#1a5276}}\n@media(min-width:768px){.box{background:#6c3483}}\n@media(min-width:1024px){.box{background:#b3001b}}\n</style>\n<div class='box'>Resize me: green, blue, purple, then red</div>",
        "output": "The banner changes colour at each breakpoint as the window widens.",
        "exercise": "Add your own breakpoint at 600px with a different colour.",
        "mistake": "Copying device-specific breakpoints that break when a new phone size appears.",
        "interview": {
          "q": "How do you choose a breakpoint?",
          "a": "Resize until the layout looks bad; that width becomes the breakpoint."
        }
      },
      {
        "title": "Relative Units: %, em, rem, vw and vh",
        "definition": "Relative units size elements in proportion to something else instead of fixed pixels, which is the backbone of responsive design. Percentages relate to the parent, em relates to the element's font size, rem relates to the root html font size, and vw/vh relate to the viewport width and height. Using rem for font sizes respects user browser settings and keeps scaling predictable, while vw helps fluid headings. Mixing units thoughtfully, such as width in percent with max-width in px, produces layouts that adapt gracefully to any screen.",
        "points": [
          "% is relative to the parent size",
          "em is relative to the element font size",
          "rem is relative to the root font size",
          "vw/vh are 1% of viewport width/height",
          "rem respects user font settings"
        ],
        "code": "<style>\n  html { font-size: 16px; }\n  h1 { font-size: 2rem; }\n  .hero { height: 60vh; width: 90%; margin: 0 auto; background: #e8f5e9; }\n  .fluid { font-size: 5vw; }\n</style>\n<div class='hero'><h1>Responsive Heading</h1><p class='fluid'>Fluid text</p></div>",
        "output": "A hero taking 60% of screen height, with rem and viewport-based text sizes.",
        "exercise": "Set a heading in rem and a container width in percent, then resize the browser.",
        "mistake": "Nesting em sizes deeply, which compounds and makes text unexpectedly huge or tiny.",
        "interview": {
          "q": "What is the difference between em and rem?",
          "a": "em is relative to the element's own font size; rem is relative to the root html font size."
        }
      },
      {
        "title": "Responsive images",
        "definition": "Responsive images scale with their container using max-width:100% and height:auto, preventing overflow on phones. The srcset attribute lets browsers download smaller files for small screens. object-fit:cover crops images neatly into fixed-ratio boxes like cards.",
        "points": [
          "img{max-width:100%;height:auto} baseline",
          "srcset serves sizes per screen",
          "object-fit:cover fills without distortion",
          "aspect-ratio reserves space, stops jumping"
        ],
        "code": "<style>\n.thumb{width:100%;max-width:420px;aspect-ratio:16/9;object-fit:cover;border-radius:10px}\n</style>\n<img class='thumb' src='https://picsum.photos/840/472' alt='Sample landscape'>\n<p style='font-family:Arial'>The image shrinks with the screen and never overflows.</p>",
        "output": "A rounded 16:9 photo that scales down smoothly on narrow screens.",
        "exercise": "Add srcset with a 420w and 840w version of the image.",
        "mistake": "Setting fixed pixel width and height on images, distorting them on mobile.",
        "interview": {
          "q": "What does object-fit: cover do?",
          "a": "It scales the image to fill its box, cropping overflow while keeping aspect ratio."
        }
      },
      {
        "title": "Fluid layouts",
        "definition": "Fluid layouts use percentages, fr units, clamp() and max-width containers so the page stretches and shrinks smoothly between breakpoints. clamp(min, preferred, max) gives fluid type that never gets too small or huge. The result feels designed at every width, not just three sizes.",
        "points": [
          "Container: width:90%, max-width:1200px",
          "clamp() for fluid font sizes",
          "Grid auto-fit + minmax = auto columns",
          "Avoid fixed heights on content areas"
        ],
        "code": "<style>\n.wrap{width:92%;max-width:900px;margin:auto;font-family:Arial}\nh1{font-size:clamp(24px,5vw,44px)}\n.gallery{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px}\n.gallery div{background:#d5f0e3;padding:30px;text-align:center;border-radius:8px}\n</style>\n<div class='wrap'><h1>Fluid Heading</h1>\n<div class='gallery'><div>A</div><div>B</div><div>C</div><div>D</div></div></div>",
        "output": "Heading size scales with the window; gallery columns auto-fit as space allows.",
        "exercise": "Change minmax minimum to 220px and see fewer columns fit.",
        "mistake": "Designing only for 375px and 1440px and ignoring everything between.",
        "interview": {
          "q": "What does clamp(16px, 2vw, 24px) do?",
          "a": "It keeps the size fluid at 2vw but never below 16px or above 24px."
        }
      },
      {
        "title": "Responsive navigation",
        "definition": "Responsive navigation shows full links on desktop and collapses to a hamburger menu on mobile, usually toggled with a checkbox or small JavaScript. Links need large touch targets of at least 44px on phones. Keep the menu simple: logo, few links, one clear call to action.",
        "points": [
          "Flex row on desktop, column on mobile",
          "Hamburger toggles menu visibility",
          "Touch targets minimum 44x44px",
          "Keep important links visible if possible"
        ],
        "code": "<style>\n.nav{display:flex;flex-direction:column;gap:8px;background:#282A35;padding:14px;font-family:Arial}\n.nav a{color:#fff;text-decoration:none;padding:10px}\n.logo{color:#04AA6D;font-weight:bold}\n@media(min-width:700px){.nav{flex-direction:row;align-items:center}.nav a{margin-left:auto}}\n</style>\n<nav class='nav'><span class='logo'>CCC</span><a href='#'>Home</a><a href='#'>Courses</a><a href='#'>About</a></nav>",
        "output": "Links stack vertically on mobile and spread into a horizontal bar on wider screens.",
        "exercise": "Add a hamburger button that shows/hides links with a checkbox hack.",
        "mistake": "Tiny 20px links that thumbs cannot tap accurately.",
        "interview": {
          "q": "What minimum touch target size is recommended?",
          "a": "About 44 by 44 pixels for comfortable tapping."
        }
      }
    ]
  },
  {
    "title": "Module 7: Advanced CSS",
    "assignment": "Add life to a product card page: hover transitions, a rotating badge, a pulsing call-to-action animation, calc-based sizing, theme variables, a ribbon made with pseudo-elements, and an advanced grid layout for the page.",
    "test": [
      {
        "q": "Which property animates changes smoothly between states?",
        "options": [
          "transform",
          "transition",
          "animation-name",
          "filter"
        ],
        "answer": 1
      },
      {
        "q": "@keyframes defines what?",
        "options": [
          "A media query",
          "Steps of an animation",
          "A font file",
          "A grid area"
        ],
        "answer": 1
      },
      {
        "q": "Which function mixes units like 100% minus 20px?",
        "options": [
          "var()",
          "calc()",
          "url()",
          "rgb()"
        ],
        "answer": 1
      }
    ],
    "topics": [
      {
        "title": "Transitions",
        "definition": "Transitions animate property changes smoothly over time when a state changes, such as hover. You declare which property, duration and easing; the browser interpolates the rest. Subtle 200-300ms transitions make interfaces feel polished without distracting users.",
        "points": [
          "transition: property duration easing",
          "Animate transform/opacity for smoothness",
          "ease-out feels natural for entrances",
          "Avoid transitioning width/height if possible"
        ],
        "code": "<style>\n.btn{background:#04AA6D;color:#fff;border:none;padding:12px 24px;border-radius:8px;\nfont-family:Arial;transition:background .3s ease,transform .3s ease}\n.btn:hover{background:#038a58;transform:translateY(-3px)}\n</style>\n<button class='btn'>Hover me smoothly</button>",
        "output": "The button darkens and lifts gently when hovered, then settles back.",
        "exercise": "Add a box-shadow that grows on hover with the same timing.",
        "mistake": "Putting transition only on :hover, so it animates in but snaps back instantly.",
        "interview": {
          "q": "Where should the transition property be declared?",
          "a": "On the base element, so it animates both entering and leaving the state."
        }
      },
      {
        "title": "Transformations",
        "definition": "transform moves, rotates, scales and skews elements without affecting layout. translate, rotate and scale combine in one declaration and are GPU-friendly, so animations stay smooth. Transforms power card tilts, icon flips and modal entrances.",
        "points": [
          "translate(x,y) moves the element",
          "scale(1.1) grows by 10 percent",
          "rotate(45deg) spins around centre",
          "transform-origin sets the pivot point"
        ],
        "code": "<style>\n.tile{width:130px;height:130px;background:#1a5276;color:#fff;display:grid;\nplace-items:center;font-family:Arial;border-radius:12px;transition:transform .4s}\n.tile:hover{transform:rotate(8deg) scale(1.08)}\n</style>\n<div class='tile'>Hover to tilt</div>",
        "output": "The blue tile rotates slightly and grows when hovered.",
        "exercise": "Make a badge rotate 12 degrees permanently with transform.",
        "mistake": "Expecting transformed elements to push neighbours; transforms do not affect layout flow.",
        "interview": {
          "q": "Why animate transform instead of top/left?",
          "a": "Transform is composited by the GPU and avoids layout recalculation, so it is smoother."
        }
      },
      {
        "title": "Keyframe animations",
        "definition": "@keyframes defines animation steps at percentages, and the animation property plays them with duration, iteration and direction. Unlike transitions, keyframe animations run on their own and can loop forever. Use them for loaders, pulsing buttons and entrance effects, respecting prefers-reduced-motion.",
        "points": [
          "@keyframes name { from{} to{} }",
          "animation: name duration infinite",
          "animation-delay staggers elements",
          "Respect prefers-reduced-motion setting"
        ],
        "code": "<style>\n@keyframes pulse{0%{transform:scale(1)}50%{transform:scale(1.08)}100%{transform:scale(1)}}\n.cta{background:#e53935;color:#fff;border:none;padding:14px 28px;border-radius:30px;\nfont-family:Arial;font-weight:bold;animation:pulse 1.6s ease-in-out infinite}\n</style>\n<button class='cta'>Enroll Now</button>",
        "output": "The red button gently pulses in size in a continuous loop.",
        "exercise": "Create a bouncing ball keyframe using translateY.",
        "mistake": "Looping distracting animations everywhere, annoying users and hurting accessibility.",
        "interview": {
          "q": "Transition vs animation: key difference?",
          "a": "Transitions need a trigger state change; animations run independently with keyframe steps."
        }
      },
      {
        "title": "CSS functions",
        "definition": "CSS functions compute values: calc() mixes units, min/max/clamp bound sizes, var() reads variables, and color functions adjust colours. They reduce magic numbers and media queries. calc is essential for layouts like a sidebar plus fluid content.",
        "points": [
          "calc(100% - 260px) mixes units",
          "min() picks the smaller value",
          "clamp() bounds fluid sizing",
          "Spaces around + and - in calc are required"
        ],
        "code": "<style>\n.layout{display:flex;gap:16px;font-family:Arial}\n.side{width:180px;background:#282A35;color:#fff;padding:16px;border-radius:8px}\n.main{width:calc(100% - 196px);background:#eef7f2;padding:16px;border-radius:8px}\nh2{font-size:clamp(20px,4vw,34px)}\n</style>\n<div class='layout'><aside class='side'>Sidebar</aside><main class='main'><h2>Fluid Main Area</h2><p>Width calculated with calc().</p></main></div>",
        "output": "A fixed sidebar beside a main panel that fills exactly the remaining width.",
        "exercise": "Use min(90%, 600px) to size a centred container.",
        "mistake": "Writing calc(100%-20px) without spaces, which is invalid and ignored.",
        "interview": {
          "q": "Why does calc need spaces around minus?",
          "a": "Without spaces the parser reads it as a negative value or identifier, making it invalid."
        }
      },
      {
        "title": "Custom properties",
        "definition": "Custom properties are author-defined variables that cascade and inherit like normal properties, so a component can override a theme value locally. JavaScript can read and update them live, enabling instant theme switching. Combined with fallbacks, they are the backbone of design systems.",
        "points": [
          "Defined as --name: value",
          "Scoped: override inside a component",
          "Readable/updatable from JavaScript",
          "var(--x, fallback) for safety"
        ],
        "code": "<style>\n:root{--accent:#04AA6D}\n.panel{--accent:#6c3483;border:2px solid var(--accent);padding:16px;\nfont-family:Arial;border-radius:10px;margin-bottom:10px}\n.panel h3{color:var(--accent)}\n.plain{border:2px solid var(--accent);padding:16px;font-family:Arial;border-radius:10px}\n.plain h3{color:var(--accent)}\n</style>\n<div class='panel'><h3>Purple panel</h3><p>Local variable override.</p></div>\n<div class='plain'><h3>Green panel</h3><p>Uses the root variable.</p></div>",
        "output": "Two panels with different accent colours from one variable name, thanks to scoping.",
        "exercise": "Add a third panel overriding --accent to orange.",
        "mistake": "Defining variables only inside a component, then wondering why siblings cannot use them.",
        "interview": {
          "q": "How do CSS variables differ from Sass variables?",
          "a": "CSS variables exist at runtime, cascade and can change with media queries or JavaScript; Sass variables compile away."
        }
      },
      {
        "title": "Pseudo-element effects",
        "definition": "::before and ::after can build ribbons, tooltips, underlines that grow on hover, and decorative shapes with borders. Positioned absolutely inside a relative parent, they add visual richness with zero extra HTML. Keep them decorative; important content belongs in real markup.",
        "points": [
          "Animated underline with scaleX",
          "Ribbons and corner badges",
          "Triangles from transparent borders",
          "Always decorative, not essential content"
        ],
        "code": "<style>\na.link{position:relative;color:#282A35;text-decoration:none;font-family:Arial;font-size:20px}\na.link::after{content:'';position:absolute;left:0;bottom:-4px;height:3px;width:100%;\nbackground:#04AA6D;transform:scaleX(0);transform-origin:left;transition:transform .3s}\na.link:hover::after{transform:scaleX(1)}\n</style>\n<a class='link' href='#'>Hover for underline</a>",
        "output": "A green underline grows smoothly from left to right under the link on hover.",
        "exercise": "Make the underline grow from the centre using transform-origin:center.",
        "mistake": "Putting meaningful text in content:'' that screen readers may miss.",
        "interview": {
          "q": "What must ::before/::after always include to render?",
          "a": "The content property, even if it is an empty string."
        }
      },
      {
        "title": "Advanced Flexbox",
        "definition": "Advanced Flexbox goes beyond simple rows: flex-grow and flex-shrink distribute extra or missing space proportionally, flex-basis sets the starting size, and flex-wrap allows items to flow onto new lines like responsive cards. The order property can visually reorder items, though it should be used carefully because keyboard and screen-reader order stay with the HTML. Align-content manages spacing between multiple wrapped lines. Mastering grow, shrink and basis together, often through the flex shorthand, unlocks toolbars, media objects and equal-height card rows.",
        "points": [
          "flex-grow shares extra space proportionally",
          "flex-shrink controls how items compress",
          "flex-basis sets the starting size",
          "flex-wrap allows multiple lines",
          "order changes visual order only"
        ],
        "code": "<style>\n  .toolbar { display: flex; gap: 12px; }\n  .search { flex: 1; }\n  .toolbar input { width: 100%; padding: 10px; box-sizing: border-box; }\n  .toolbar button { padding: 10px 18px; }\n</style>\n<div class='toolbar'>\n  <div class='search'><input type='search' placeholder='Search courses'></div>\n  <button>Search</button>\n</div>",
        "output": "A toolbar where the search field stretches to fill all leftover space beside the button.",
        "exercise": "Build a card row where the middle card grows twice as much as the others.",
        "mistake": "Reordering items visually with order while tab order follows the HTML, confusing keyboard users.",
        "interview": {
          "q": "What does flex: 1 do to an item?",
          "a": "It lets the item grow and shrink to fill available space from a zero basis."
        }
      },
      {
        "title": "Advanced Grid",
        "definition": "Advanced CSS Grid builds two-dimensional layouts with explicit tracks, named areas and automatic placement. Template areas let you sketch a page layout in readable text, such as 'header header' over 'sidebar main', while repeat(auto-fit, minmax(220px, 1fr)) creates responsive card grids with no media queries. The fr unit shares leftover space proportionally between columns. Grid excels where rows and columns must align together, such as dashboards, galleries and whole-page shells.",
        "points": [
          "grid-template-areas sketches layouts in text",
          "fr shares leftover space proportionally",
          "auto-fit + minmax makes responsive grids",
          "gap controls row and column gutters",
          "Best for two-dimensional alignment"
        ],
        "code": "<style>\n  .gallery { display: grid; gap: 16px;\n             grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); }\n  .tile { background: #e8f5e9; padding: 28px; text-align: center; border-radius: 10px; }\n</style>\n<div class='gallery'>\n  <div class='tile'>HTML</div><div class='tile'>CSS</div>\n  <div class='tile'>JavaScript</div><div class='tile'>Java</div>\n</div>",
        "output": "A tile gallery that automatically fits as many columns as the screen allows.",
        "exercise": "Create a responsive photo gallery with auto-fit and minmax and no media queries.",
        "mistake": "Using Grid for a simple one-direction row where Flexbox is simpler, or vice versa.",
        "interview": {
          "q": "What does repeat(auto-fit, minmax(200px, 1fr)) achieve?",
          "a": "As many at-least-200px columns as fit, stretching equally to fill the row."
        }
      }
    ]
  },
  {
    "title": "Module 8: Professional CSS Engineering",
    "assignment": "Refactor a messy stylesheet: rename classes with BEM, organise files into base/layout/components, extract a reusable button and card, add focus states, remove unused rules, and debug one layout bug using DevTools.",
    "test": [
      {
        "q": "In BEM, what does the double underscore mean?",
        "options": [
          "Modifier",
          "Element inside a block",
          "Global variable",
          "Media query"
        ],
        "answer": 1
      },
      {
        "q": "Which practice most helps CSS performance?",
        "options": [
          "Huge single file with unused rules",
          "Removing unused CSS and minifying",
          "Inline styles everywhere",
          "Many !important rules"
        ],
        "answer": 1
      },
      {
        "q": "A visible focus style mainly helps whom?",
        "options": [
          "Search engines",
          "Keyboard users",
          "Printers",
          "Designers only"
        ],
        "answer": 1
      }
    ],
    "topics": [
      {
        "title": "BEM methodology",
        "definition": "BEM (Block, Element, Modifier) is a class naming system: .card is a block, .card__title an element inside it, .card--featured a modifier variant. Flat, predictable names avoid specificity wars and make HTML self-documenting. Teams use BEM so anyone can guess what a class does.",
        "points": [
          "Block: standalone component .menu",
          "Element: .menu__item part of block",
          "Modifier: .menu--dark variant",
          "Single class selectors keep specificity low"
        ],
        "code": "<style>\n.card{border:1px solid #ddd;border-radius:10px;padding:16px;font-family:Arial;max-width:280px}\n.card__title{margin:0 0 8px;color:#282A35}\n.card__price{color:#04AA6D;font-weight:bold}\n.card--featured{border:2px solid #04AA6D;background:#eef7f2}\n</style>\n<article class='card card--featured'><h3 class='card__title'>Pro Course</h3><p class='card__price'>Free</p></article>",
        "output": "A highlighted course card whose class names describe block, elements and modifier clearly.",
        "exercise": "Add a .card__button element and a .card--sold-out modifier.",
        "mistake": "Nesting BEM names like .card__body__title; elements should stay flat under the block.",
        "interview": {
          "q": "What problem does BEM solve?",
          "a": "Unpredictable naming and specificity conflicts in large stylesheets."
        }
      },
      {
        "title": "CSS architecture",
        "definition": "CSS architecture organises styles into layers such as settings, base, layout, components and utilities, whether in folders or one ordered file. Approaches like ITCSS order rules from generic to specific so overrides are natural. Good architecture lets a team grow a site without style chaos.",
        "points": [
          "Order: reset, base, layout, components, utilities",
          "One component per file in big projects",
          "Variables/tokens defined first",
          "Utilities last so they can override"
        ],
        "code": "<style>\n/* 1. Tokens */ :root{--brand:#04AA6D;--ink:#282A35}\n/* 2. Base */ body{font-family:Arial;color:var(--ink)}\n/* 3. Component */ .btn{background:var(--brand);color:#fff;border:none;padding:10px 18px;border-radius:6px}\n/* 4. Utility */ .mt-16{margin-top:16px}.text-center{text-align:center}\n</style>\n<p class='text-center'>Layered CSS stays predictable.</p>\n<p class='text-center mt-16'><button class='btn'>Component Button</button></p>",
        "output": "Centred text and a green button built from token, base, component and utility layers.",
        "exercise": "Add a .card component layer between base and utilities.",
        "mistake": "Dumping every rule into one unordered file until nobody dares to delete anything.",
        "interview": {
          "q": "Why order CSS from generic to specific?",
          "a": "Later specific rules override earlier generic ones naturally, reducing !important use."
        }
      },
      {
        "title": "Reusable components",
        "definition": "Reusable components are self-contained UI pieces like buttons, cards and alerts styled once and used everywhere with modifier classes for variants. They should not depend on where they are placed, so avoid outer margins inside components. A small component library keeps a whole product visually consistent.",
        "points": [
          "Base class + variant modifiers",
          "No positioning margins inside component",
          "Same component, many contexts",
          "Document usage examples for the team"
        ],
        "code": "<style>\n.btn{display:inline-block;padding:10px 20px;border-radius:6px;border:none;\nfont-family:Arial;cursor:pointer;color:#fff;background:#555}\n.btn--primary{background:#04AA6D}\n.btn--danger{background:#e53935}\n.btn--large{padding:14px 30px;font-size:18px}\n</style>\n<button class='btn'>Default</button>\n<button class='btn btn--primary'>Primary</button>\n<button class='btn btn--danger btn--large'>Delete</button>",
        "output": "Three buttons sharing one base style with colour and size variants.",
        "exercise": "Create a .btn--outline variant with transparent background.",
        "mistake": "Copy-pasting button CSS with tiny changes for every page.",
        "interview": {
          "q": "Why keep margins out of reusable components?",
          "a": "So the component fits any layout; spacing is the parent layout's responsibility."
        }
      },
      {
        "title": "Maintainable stylesheets",
        "definition": "Maintainable CSS is readable, commented by section, uses variables for repeated values, and deletes dead code regularly. Consistent naming and formatting (often enforced by a linter like Stylelint) let new developers contribute safely. If changing one colour needs twenty edits, the stylesheet needs refactoring.",
        "points": [
          "Variables for colours, spacing, fonts",
          "Section comments and consistent order",
          "Lint and format automatically",
          "Delete unused CSS fearlessly with tests"
        ],
        "code": "<style>\n/* ===== Design tokens ===== */\n:root{--brand:#04AA6D;--radius:10px;--space:16px}\n/* ===== Notice component ===== */\n.notice{border-left:5px solid var(--brand);background:#eef7f2;\npadding:var(--space);border-radius:var(--radius);font-family:Arial}\n</style>\n<div class='notice'>Tokens and comments keep this stylesheet easy to maintain.</div>",
        "output": "A green notice box whose colour, spacing and radius all come from tokens.",
        "exercise": "Rename the tokens to your own brand values in one place.",
        "mistake": "Leaving commented-out dead rules for years because nobody knows if they matter.",
        "interview": {
          "q": "What tool enforces CSS code style in teams?",
          "a": "A linter such as Stylelint, often with Prettier for formatting."
        }
      },
      {
        "title": "Browser compatibility",
        "definition": "Browsers support new CSS at different speeds, so professionals check Can I Use, add fallbacks, and use @supports for progressive enhancement. Autoprefixer adds vendor prefixes automatically in build tools. The goal: core experience everywhere, enhancements where supported.",
        "points": [
          "Check support on caniuse.com",
          "Write fallback before the fancy value",
          "@supports tests feature support",
          "Autoprefixer handles vendor prefixes"
        ],
        "code": "<style>\n.box{background:#04AA6D;color:#fff;padding:20px;font-family:Arial;border-radius:10px}\n@supports (background:linear-gradient(red,blue)){\n.box{background:linear-gradient(135deg,#04AA6D,#1a5276)}\n}\n</style>\n<div class='box'>Gradient where supported, solid colour otherwise.</div>",
        "output": "A gradient banner in modern browsers, with a safe solid green fallback.",
        "exercise": "Add an @supports block for backdrop-filter with a solid fallback.",
        "mistake": "Using a brand-new property with no fallback so older browsers show a broken layout.",
        "interview": {
          "q": "What is progressive enhancement?",
          "a": "Building a working base for all browsers, then layering advanced features where supported."
        }
      },
      {
        "title": "Accessibility",
        "definition": "Accessible CSS ensures everyone can use the site: sufficient colour contrast, visible focus, respect for reduced motion, and layouts that survive 200% zoom. Never convey meaning by colour alone, and keep text resizable with relative units. Accessibility is a legal and ethical requirement, not a bonus.",
        "points": [
          "Contrast ratio at least 4.5:1 for text",
          "Visible :focus-visible outlines",
          "prefers-reduced-motion disables animation",
          "Do not rely on colour alone for meaning"
        ],
        "code": "<style>\nbody{font-family:Arial;color:#1a1a1a;background:#fff}\na{color:#026b45;text-decoration:underline}\na:focus-visible{outline:3px solid #ffb300;outline-offset:2px}\n@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}\n</style>\n<p>Read our <a href='#'>accessible course guide</a> with strong contrast and clear focus.</p>",
        "output": "High-contrast text and an underlined link that shows a clear outline when tabbed to.",
        "exercise": "Check your favourite colour pair in a contrast checker and fix it to pass 4.5:1.",
        "mistake": "Light grey text on white because it looks minimal, while many users cannot read it.",
        "interview": {
          "q": "What contrast ratio does WCAG AA require for normal text?",
          "a": "At least 4.5 to 1 against the background."
        }
      },
      {
        "title": "Performance optimization",
        "definition": "CSS performance means small files, few blocking resources and animations that avoid layout thrash. Minify and compress stylesheets, remove unused rules, inline critical CSS for first paint, and animate transform/opacity only. Faster CSS directly improves Core Web Vitals and conversions.",
        "points": [
          "Minify and gzip/brotli compress CSS",
          "Remove unused styles (PurgeCSS etc.)",
          "Inline critical above-the-fold CSS",
          "Animate transform and opacity only"
        ],
        "code": "<style>\n/* Critical CSS inlined in head for instant first paint */\n.hero{background:#282A35;color:#fff;padding:48px 20px;text-align:center;font-family:Arial}\n.hero h1{margin:0;font-size:clamp(26px,5vw,42px)}\n.fade{transition:opacity .3s}.fade:hover{opacity:.75}\n</style>\n<section class='hero'><h1>Fast First Paint</h1><p class='fade'>Hover fades using opacity only.</p></section>",
        "output": "A dark hero that renders immediately, with a cheap opacity hover effect.",
        "exercise": "List three unused selectors in a past project and delete them.",
        "mistake": "Importing a 200KB framework stylesheet to use two utility classes.",
        "interview": {
          "q": "Which two properties are cheapest to animate?",
          "a": "transform and opacity, because they skip layout and paint."
        }
      },
      {
        "title": "Debugging using browser DevTools",
        "definition": "Browser DevTools let you inspect any element, see which rules apply or are crossed out, and edit values live. The Styles pane shows specificity winners, the Computed pane final values, and the box model diagram spacing. Toggling rules on/off quickly isolates layout bugs.",
        "points": [
          "Right-click, Inspect to open Elements",
          "Crossed-out rules lost the cascade",
          "Edit values live, then copy to file",
          "Use device toolbar for responsive checks"
        ],
        "code": "<style>\n.debug-me{color:red}\n#winner{color:green}\n.box{width:220px;padding:16px;border:2px dashed #999;font-family:Arial}\n</style>\n<div class='box'><p id='winner' class='debug-me'>Inspect me: why am I green?</p></div>\n<p style='font-family:Arial'>Open DevTools, select the paragraph, and see the red rule crossed out.</p>",
        "output": "Green text in a dashed box; DevTools reveals the ID rule beating the class rule.",
        "exercise": "In DevTools, disable the #winner rule and watch the text turn red.",
        "mistake": "Guessing and randomly changing CSS files instead of inspecting the actual applied styles.",
        "interview": {
          "q": "In DevTools, what does a crossed-out declaration mean?",
          "a": "It was overridden by another rule with higher priority in the cascade."
        }
      }
    ]
  },
  {
    "title": "Module 9: Projects and Industry Practice",
    "assignment": "Pick one project from this module and ship it fully responsive with a dark/light theme, accessible focus states and BEM class names. Present it with a short write-up of layout choices and breakpoints used.",
    "test": [
      {
        "q": "A portfolio hero usually contains what first?",
        "options": [
          "A database table",
          "Name, role and call to action",
          "Footer links only",
          "A login form"
        ],
        "answer": 1
      },
      {
        "q": "Dark/light themes are easiest to maintain with what?",
        "options": [
          "Duplicated stylesheets",
          "CSS variables switched on a class",
          "Inline styles",
          "Images of text"
        ],
        "answer": 1
      },
      {
        "q": "An admin dashboard layout typically uses which CSS system?",
        "options": [
          "Floats only",
          "Grid for shell, Flexbox inside",
          "Tables for everything",
          "Absolute positioning everywhere"
        ],
        "answer": 1
      }
    ],
    "topics": [
      {
        "title": "Responsive portfolio",
        "definition": "Build a personal portfolio with a hero (name, role, photo, call to action), an about section, a skills row, a project card grid and a contact footer. Layout: single column on mobile, two-column hero and three-column projects on desktop using Grid and Flexbox.",
        "points": [
          "Hero: heading, role, buttons, avatar",
          "Projects: responsive card grid",
          "Sticky nav with anchor links",
          "Footer with social links"
        ],
        "code": "<style>\n*{box-sizing:border-box}body{font-family:Arial;margin:0;color:#282A35}\n.hero{display:grid;gap:16px;padding:40px 20px;background:#eef7f2;text-align:center}\n.projects{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;padding:20px}\n.card{border:1px solid #ddd;border-radius:10px;padding:18px}\n.btn{background:#04AA6D;color:#fff;padding:10px 20px;border-radius:6px;text-decoration:none}\n@media(min-width:768px){.hero{grid-template-columns:1fr 1fr;text-align:left;align-items:center}}\n</style>\n<section class='hero'><div><h1>Hi, I am Raj</h1><p>Frontend Developer</p><a class='btn' href='#'>View Projects</a></div><div>PHOTO</div></section>\n<section class='projects'><article class='card'><h3>Project One</h3><p>Study app UI.</p></article><article class='card'><h3>Project Two</h3><p>Course website.</p></article><article class='card'><h3>Project Three</h3><p>Dashboard design.</p></article></section>",
        "output": "A hero that splits into two columns on desktop, above an auto-fitting project card grid.",
        "exercise": "Build steps: 1) Add sticky nav. 2) Add skills chips with Flexbox. 3) Add hover lift on cards. 4) Add contact form styling. 5) Test at 360px and 1280px.",
        "mistake": "Making the portfolio desktop-only, while recruiters often open it on phones.",
        "interview": {
          "q": "What sections does a strong developer portfolio need?",
          "a": "Hero with role, about, skills, projects with live links, and contact details."
        }
      },
      {
        "title": "Admin dashboard",
        "definition": "Build an admin dashboard with a sidebar navigation, top bar, stat cards row, a chart placeholder panel and a data table. Layout: CSS Grid shell with sidebar + main areas; stat cards use auto-fit grid; sidebar collapses to icons or hides on mobile.",
        "points": [
          "Grid shell: sidebar, header, main",
          "Stat cards with big numbers",
          "Table with striped rows",
          "Sidebar collapses on small screens"
        ],
        "code": "<style>\n*{box-sizing:border-box}body{font-family:Arial;margin:0}\n.dash{display:grid;grid-template-columns:200px 1fr;min-height:100vh}\n.side{background:#282A35;color:#fff;padding:20px}.side a{display:block;color:#ccc;padding:8px 0;text-decoration:none}\n.main{padding:20px;background:#f4f6f8}\n.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px}\n.stat{background:#fff;border-radius:10px;padding:18px;box-shadow:0 2px 8px rgba(0,0,0,.08)}\n.stat b{font-size:26px;color:#04AA6D}\n@media(max-width:640px){.dash{grid-template-columns:1fr}.side{display:none}}\n</style>\n<div class='dash'><aside class='side'><h3>Admin</h3><a href='#'>Dashboard</a><a href='#'>Users</a><a href='#'>Settings</a></aside>\n<main class='main'><h2>Overview</h2><div class='stats'><div class='stat'><b>1,240</b><p>Users</p></div><div class='stat'><b>86</b><p>Courses</p></div><div class='stat'><b>Rs 45k</b><p>Revenue</p></div></div></main></div>",
        "output": "A dark sidebar beside a grey main area with three white stat cards; sidebar hides on phones.",
        "exercise": "Build steps: 1) Add top bar with search. 2) Add striped users table. 3) Add chart placeholder box. 4) Make sidebar toggle on mobile.",
        "mistake": "Fixed pixel widths everywhere, so the dashboard breaks on laptop screens.",
        "interview": {
          "q": "Which layout system suits a dashboard shell best?",
          "a": "CSS Grid for the overall shell, with Flexbox inside components."
        }
      },
      {
        "title": "E-commerce product page",
        "definition": "Build a product page with an image gallery left, product details right (title, rating, price, size selector, quantity, add-to-cart button), plus related products below. Layout: two-column Grid on desktop stacking on mobile, sticky buy panel optional.",
        "points": [
          "Gallery with thumbnails",
          "Price, discount badge, rating stars",
          "Size chips and quantity selector",
          "Related products card row"
        ],
        "code": "<style>\n*{box-sizing:border-box}body{font-family:Arial;margin:0;color:#222}\n.product{display:grid;gap:20px;padding:20px;max-width:1000px;margin:auto}\n.gallery{background:#eef7f2;border-radius:12px;display:grid;place-items:center;min-height:280px;font-size:22px}\n.price{font-size:28px;color:#04AA6D;font-weight:bold}.old{text-decoration:line-through;color:#999}\n.size{border:1px solid #bbb;background:#fff;padding:8px 14px;border-radius:6px;margin-right:6px}\n.buy{background:#04AA6D;color:#fff;border:none;padding:14px 28px;border-radius:8px;font-size:16px}\n@media(min-width:768px){.product{grid-template-columns:1fr 1fr}}\n</style>\n<section class='product'><div class='gallery'>PRODUCT IMAGE</div>\n<div><h1>Running Shoes</h1><p>Rating: 4.5 / 5</p><p class='price'>Rs 1,499 <span class='old'>Rs 2,999</span></p>\n<p><button class='size'>8</button><button class='size'>9</button><button class='size'>10</button></p>\n<button class='buy'>Add to Cart</button></div></section>",
        "output": "Product image and details side by side on desktop, stacked on mobile, with price and size options.",
        "exercise": "Build steps: 1) Add thumbnail row. 2) Highlight selected size. 3) Add delivery info list. 4) Add related products grid.",
        "mistake": "Hiding the price or buy button below the fold on mobile.",
        "interview": {
          "q": "What must stay visible on a mobile product page?",
          "a": "Product image, price and the add-to-cart action."
        }
      },
      {
        "title": "Login UI Project",
        "definition": "A login UI project styles a centred card containing a heading, email and password fields, a remember-me row and a full-width submit button. Flexbox or Grid centres the card in the viewport, while consistent padding, border radius and a soft shadow make it feel like a real product screen. Focus states with a coloured border or outline show keyboard users where they are, and labels stay visible above fields. The design must remain usable on a narrow phone screen without horizontal scrolling.",
        "points": [
          "Centre the card with Flexbox or Grid",
          "Labels above fields, full-width button",
          "Clear focus states for keyboard users",
          "Soft shadow and radius for a product feel",
          "Test at mobile width, no sideways scroll"
        ],
        "code": "<style>\n  .login-wrap { display: grid; place-items: center; min-height: 70vh; }\n  .login-card { width: 320px; padding: 28px; border-radius: 14px;\n                box-shadow: 0 8px 24px rgba(0,0,0,0.15); }\n  .login-card input { width: 100%; padding: 11px; margin: 6px 0 14px; box-sizing: border-box; }\n  .login-card button { width: 100%; padding: 12px; background: #04AA6D; color: white; border: none; border-radius: 8px; }\n</style>\n<div class='login-wrap'><form class='login-card'>\n  <h2>Welcome Back</h2>\n  <label>Email<input type='email' required></label>\n  <label>Password<input type='password' required></label>\n  <button type='submit'>Login</button>\n</form></div>",
        "output": "A centred login card with shadow, stacked fields and a green full-width button.",
        "exercise": "Build the login card and add a hover effect and focus outline.",
        "mistake": "Centring with large fixed margins that break on different screen heights; use Grid place-items.",
        "interview": {
          "q": "How do you centre a login card in the viewport?",
          "a": "Make the wrapper display:grid with place-items:center and a min-height of 100vh."
        }
      },
      {
        "title": "Registration UI Project",
        "definition": "A registration UI project extends the login card into a longer signup form with name, email, password, confirm password and terms checkbox, often arranged in two columns on desktop and one column on mobile. Grid handles the responsive columns, and consistent spacing and grouped sections keep the longer form from feeling overwhelming. Inline hints, such as password rules under the field, reduce errors before submission. The primary button should stand out clearly as the single main action of the page.",
        "points": [
          "Two columns on desktop, one on mobile",
          "Group related fields with spacing",
          "Show password rules as hint text",
          "One clear primary action button",
          "Keep labels visible, not placeholder-only"
        ],
        "code": "<style>\n  .reg { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; max-width: 560px; margin: auto; }\n  .reg .full { grid-column: 1 / -1; }\n  .reg input { width: 100%; padding: 11px; box-sizing: border-box; }\n  @media (max-width: 600px) { .reg { grid-template-columns: 1fr; } }\n</style>\n<form class='reg'>\n  <label>First Name<input type='text' required></label>\n  <label>Last Name<input type='text' required></label>\n  <label class='full'>Email<input type='email' required></label>\n  <label>Password<input type='password' required></label>\n  <label>Confirm<input type='password' required></label>\n  <button class='full' type='submit'>Create Account</button>\n</form>",
        "output": "A two-column registration form that collapses to one column on small screens.",
        "exercise": "Build the registration form and test it at 360px width.",
        "mistake": "Squeezing two columns onto a phone screen, making fields too narrow to tap and type in.",
        "interview": {
          "q": "How does the registration form adapt to mobile?",
          "a": "A media query switches the grid to a single column below a breakpoint."
        }
      },
      {
        "title": "Modern landing page",
        "definition": "Build a marketing landing page: sticky nav, hero with headline and two buttons, logos strip, feature grid, testimonial cards, pricing teaser and footer CTA. Layout: max-width container, generous section spacing, alternating background bands.",
        "points": [
          "Hero headline + primary/secondary CTA",
          "Features in 3-column grid",
          "Testimonials with avatar circles",
          "Final CTA band before footer"
        ],
        "code": "<style>\n*{box-sizing:border-box}body{font-family:Arial;margin:0;color:#282A35}\n.nav{display:flex;justify-content:space-between;align-items:center;padding:16px 24px;background:#fff;position:sticky;top:0}\n.hero{text-align:center;padding:70px 20px;background:#282A35;color:#fff}\n.hero h1{font-size:clamp(28px,5vw,48px)}\n.cta{background:#04AA6D;color:#fff;border:none;padding:14px 30px;border-radius:30px;font-size:17px}\n.features{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;padding:40px 24px;max-width:1100px;margin:auto}\n.feature{background:#eef7f2;border-radius:12px;padding:24px}\n</style>\n<header class='nav'><b>ClickCodeCrack</b><span>Courses &nbsp; Pricing &nbsp; Login</span></header>\n<section class='hero'><h1>Learn Coding the Easy Way</h1><p>Free courses with practice and projects.</p><button class='cta'>Start Learning</button></section>\n<section class='features'><div class='feature'><h3>Simple Notes</h3><p>Beginner friendly language.</p></div><div class='feature'><h3>Live Practice</h3><p>Run code in the browser.</p></div><div class='feature'><h3>Projects</h3><p>Build real websites.</p></div></section>",
        "output": "Sticky nav, dark hero with green pill CTA, and a three-feature grid below.",
        "exercise": "Build steps: 1) Add testimonial section. 2) Add pricing cards. 3) Add footer. 4) Animate hero text on load.",
        "mistake": "A hero with five competing buttons instead of one clear call to action.",
        "interview": {
          "q": "What makes a landing page hero effective?",
          "a": "A clear headline, one primary CTA, and supporting proof, visible without scrolling."
        }
      },
      {
        "title": "Responsive college website",
        "definition": "Build a college website with a top info bar, logo header, nav, notice ticker, hero banner, courses grid, events list, gallery and footer with contact details. Layout: container-based sections, course cards grid, two-column notice/events area collapsing on mobile.",
        "points": [
          "Top bar with phone and email",
          "Courses grid with department cards",
          "Notice board and events columns",
          "Footer with address and quick links"
        ],
        "code": "<style>\n*{box-sizing:border-box}body{font-family:Arial;margin:0;color:#222}\n.topbar{background:#1a5276;color:#fff;padding:8px 20px;font-size:14px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px}\n.header{display:flex;justify-content:space-between;align-items:center;padding:16px 20px;flex-wrap:wrap;gap:10px}\n.banner{background:linear-gradient(120deg,#1a5276,#04AA6D);color:#fff;padding:50px 20px;text-align:center}\n.courses{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;padding:24px;max-width:1100px;margin:auto}\n.course{border:1px solid #ddd;border-top:5px solid #04AA6D;border-radius:8px;padding:18px}\n</style>\n<div class='topbar'><span>Call: 98765 43210</span><span>admissions@college.edu</span></div>\n<header class='header'><h2>ABC College</h2><nav>Home Courses Admissions Contact</nav></header>\n<section class='banner'><h1>Admissions Open 2026</h1><p>MCA, BCA, B.Tech and more</p></section>\n<section class='courses'><div class='course'><h3>MCA</h3><p>2 years, 60 seats</p></div><div class='course'><h3>BCA</h3><p>3 years, 120 seats</p></div><div class='course'><h3>B.Tech</h3><p>4 years, 180 seats</p></div></section>",
        "output": "College header with info bar, gradient admissions banner and a course card grid.",
        "exercise": "Build steps: 1) Add notice board column. 2) Add events list with dates. 3) Add gallery grid. 4) Add footer with map placeholder.",
        "mistake": "A nav with twelve links that overflows and breaks on mobile.",
        "interview": {
          "q": "What do students look for first on a college site?",
          "a": "Courses, admissions dates, fees and contact information."
        }
      },
      {
        "title": "Dark and Light Themes",
        "definition": "Dark and light themes offer the same interface in two colour schemes, letting users choose comfort for their eyes, environment and battery. The clean implementation defines colours as CSS variables under :root for light mode and overrides them under a [data-theme='dark'] selector or a prefers-color-scheme media query, so components never hard-code colours. A toggle button switches the attribute with a little JavaScript and can remember the choice in localStorage. Both themes must keep text contrast high enough to read comfortably, which is an accessibility requirement, not just a style choice.",
        "points": [
          "Define colours as CSS variables",
          "Override variables for the dark theme",
          "prefers-color-scheme reads the OS setting",
          "A toggle plus localStorage remembers choice",
          "Keep contrast readable in both themes"
        ],
        "code": "<style>\n  :root { --bg: #ffffff; --text: #1a1a1a; }\n  [data-theme='dark'] { --bg: #16181d; --text: #f2f2f2; }\n  body { background: var(--bg); color: var(--text); }\n  .panel { background: var(--bg); color: var(--text); padding: 20px; border: 1px solid #888; }\n</style>\n<div class='panel' data-theme='dark'>Dark theme panel preview</div>",
        "output": "A dark panel with light text, produced purely by overriding the colour variables.",
        "exercise": "Add a theme toggle button that switches data-theme on the html element.",
        "mistake": "Hard-coding colours in components, forcing you to rewrite every rule for dark mode.",
        "interview": {
          "q": "What is the cleanest way to implement themes in CSS?",
          "a": "Use CSS variables for colours and override the variable values for the dark theme."
        }
      }
    ]
  }
];
