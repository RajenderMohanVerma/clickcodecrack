window.CCC_COURSE_HTML = [
  {
    "title": "Module 1: HTML Fundamentals",
    "assignment": "Create a file named index.html. Write a complete HTML page about yourself with a heading, two paragraphs, one comment, and both a block-level and an inline element. Open it in a browser and check that everything displays correctly.",
    "test": [
      {
        "q": "What does HTML stand for?",
        "options": [
          "HyperText Markup Language",
          "HighText Machine Language",
          "Hyperlink Text Mode Language",
          "Home Tool Markup Language"
        ],
        "answer": 0
      },
      {
        "q": "Which tag contains the visible content of a web page?",
        "options": [
          "<head>",
          "<title>",
          "<body>",
          "<meta>"
        ],
        "answer": 2
      },
      {
        "q": "Which of these is an inline element?",
        "options": [
          "<div>",
          "<p>",
          "<span>",
          "<h1>"
        ],
        "answer": 2
      }
    ],
    "topics": [
      {
        "title": "Introduction to HTML",
        "definition": "HTML, which stands for HyperText Markup Language, is the standard language for describing the structure and meaning of content on a web page. You mark up plain content with elements such as headings, paragraphs, links, images and lists, and the browser turns that markup into a page people can read and use. HTML is not a programming language because it does not perform calculations or make decisions by itself. Instead, it works together with CSS for presentation and JavaScript for behaviour.",
        "points": [
          "HTML means HyperText Markup Language",
          "Elements describe what content is, not how it should look",
          "Every web page starts with HTML structure",
          "CSS adds design and JavaScript adds interaction",
          "HTML files usually end with the .html extension"
        ],
        "code": "<h1>Welcome to My Website</h1>\n<p>This is my first web page.</p>\n<a href='about.html'>About me</a>",
        "output": "A large heading, a paragraph below it, and a clickable 'About me' link.",
        "exercise": "Create hello.html with your name as a heading, one line about your city, and a link to your college website.",
        "mistake": "Trying to use HTML for calculations or logic. HTML only structures content; use JavaScript for logic.",
        "interview": {
          "q": "What is HTML and why is it needed?",
          "a": "HTML is a markup language that structures web content so browsers, search engines and assistive tools know what is a heading, paragraph, image or link."
        }
      },
      {
        "title": "How the Web Works",
        "definition": "When you type a web address or click a link, your browser sends a request over the internet to the server that stores that website. The server replies with files, starting with an HTML document, and the browser then downloads linked CSS, JavaScript and image files as it finds them. The browser reads the HTML, builds the page in memory, applies the styles, and finally paints the result on your screen. This request-and-response cycle happens again, wholly or partly, every time you visit a new page.",
        "points": [
          "The browser is the client that requests pages",
          "The server stores files and sends them on request",
          "A URL is the address of a page or file",
          "HTML usually arrives first, then CSS, JS and images",
          "HTTPS encrypts data travelling between browser and server"
        ],
        "code": "<!-- The browser requests this file from a server -->\n<!DOCTYPE html>\n<html>\n<head><title>Home</title></head>\n<body><h1>Loaded from a server</h1></body>\n</html>",
        "output": "The browser downloads the file, reads it, and displays the heading 'Loaded from a server'.",
        "exercise": "Open any website, press F12, open the Network tab, reload, and note which file loads first.",
        "mistake": "Thinking the whole website lives inside the browser. Pages are stored on servers and sent to the browser when requested.",
        "interview": {
          "q": "What happens when you type a URL and press Enter?",
          "a": "The browser finds the server for that address, requests the page, receives HTML and its linked files, then renders them on screen."
        }
      },
      {
        "title": "HTML Document Structure",
        "definition": "Every HTML page follows the same skeleton so that browsers, search engines and assistive technologies can read it reliably. The document begins with a DOCTYPE declaration, followed by the html root element, which contains a head section for information about the page and a body section for everything visible. Keeping metadata in the head and content in the body separates what the page is about from what the user actually sees. A correct structure also prevents browsers from guessing, which can cause strange layout differences.",
        "points": [
          "DOCTYPE declaration always comes first",
          "html is the single root element of the page",
          "head holds title, charset and other metadata",
          "body holds all visible content",
          "Indent nested elements so the structure is easy to read"
        ],
        "code": "<!DOCTYPE html>\n<html lang='en'>\n<head>\n  <meta charset='UTF-8'>\n  <title>My Page</title>\n</head>\n<body>\n  <h1>Hello</h1>\n  <p>Welcome to my page.</p>\n</body>\n</html>",
        "output": "The browser tab shows 'My Page' and the page shows the heading and paragraph.",
        "exercise": "Write the full structure of a page titled 'My College' with one heading and one paragraph in the body.",
        "mistake": "Putting visible text inside the head. Visible content must always go inside body, or browsers may move it unpredictably.",
        "interview": {
          "q": "What are the main parts of an HTML document?",
          "a": "The DOCTYPE, the html root element, the head for metadata, and the body for visible content."
        }
      },
      {
        "title": "DOCTYPE, html, head and body",
        "definition": "The DOCTYPE declaration tells the browser which version of HTML the page uses, and <!DOCTYPE html> means modern HTML5, which triggers standards-mode rendering. The html element wraps the entire document and can carry a lang attribute that declares the page language. Inside it, head contains metadata such as the title and character encoding, while body contains every heading, paragraph, image and link the visitor sees. These four parts belong together because each one answers a different question: which standard, which language, what about the page, and what is on the page.",
        "points": [
          "<!DOCTYPE html> declares an HTML5 document",
          "html wraps head and body and holds the lang attribute",
          "head content is not displayed on the page itself",
          "body content is displayed to the user",
          "Omitting DOCTYPE can trigger old quirks-mode rendering"
        ],
        "code": "<!DOCTYPE html>\n<html lang='en'>\n<head>\n  <meta charset='UTF-8'>\n  <title>About Me</title>\n</head>\n<body>\n  <p>I am learning HTML.</p>\n</body>\n</html>",
        "output": "Tab title 'About Me' and the sentence 'I am learning HTML.' on the page.",
        "exercise": "Make a page with lang='en', charset UTF-8, a title, and your favourite hobby written in the body.",
        "mistake": "Forgetting the DOCTYPE, which can make the browser render the page in an old compatibility mode with different box sizing.",
        "interview": {
          "q": "Why is <!DOCTYPE html> written at the top of a page?",
          "a": "It tells the browser the page uses HTML5 so it renders in standards mode instead of quirks mode."
        }
      },
      {
        "title": "Elements and Tags",
        "definition": "An HTML element is a complete unit of content, normally made of an opening tag, the content inside, and a closing tag, such as <p>Hello</p>. Tags are the angle-bracket markers that tell the browser where an element starts and ends, and the tag name says what the content means. Some elements, called void elements like <br> and <img>, have no content and therefore no closing tag. Understanding elements is the foundation of HTML because a page is simply elements nested inside other elements.",
        "points": [
          "An element = opening tag + content + closing tag",
          "Tag names describe meaning, such as p, h1 and a",
          "Void elements like br and img have no closing tag",
          "Elements nest inside each other to build a page",
          "Close elements in the reverse order you opened them"
        ],
        "code": "<p>This paragraph is one element.</p>\n<br>\n<p>Text after a line break.</p>",
        "output": "Two paragraphs with a line break between them.",
        "exercise": "Write a heading element and a paragraph element, then add a <br> inside the paragraph to break a line.",
        "mistake": "Forgetting closing tags, for example writing <p>Text without </p>, which can make following content join the paragraph.",
        "interview": {
          "q": "What is the difference between a tag and an element?",
          "a": "A tag is just the marker like <p>; an element is the whole unit including its content and closing tag."
        }
      },
      {
        "title": "HTML Attributes",
        "definition": "Attributes give extra information about an element and are written inside its opening tag as name='value' pairs. For example, href tells a link where to go, src tells an image which file to load, and class and id let CSS and JavaScript find specific elements. Some attributes, such as disabled or checked, are boolean and need no value at all. Attributes never appear as visible text on the page, but they strongly affect how the element behaves.",
        "points": [
          "Attributes sit inside the opening tag only",
          "Format is name='value', with quotes around the value",
          "href, src, alt, class and id are very common",
          "Boolean attributes like disabled need no value",
          "One element can carry several attributes at once"
        ],
        "code": "<a href='https://example.com' target='_blank'>Visit Example</a>\n<img src='cat.jpg' alt='A sleeping cat' width='200'>",
        "output": "A link that opens in a new tab, and a 200-pixel-wide cat image with alternative text.",
        "exercise": "Add title and class attributes to a paragraph, then hover over it in the browser to see the title tooltip.",
        "mistake": "Writing attributes in the closing tag, or forgetting quotes, which can break values that contain spaces.",
        "interview": {
          "q": "Where are attributes written and what do they do?",
          "a": "Inside the opening tag; they provide extra information such as a link destination, image source or styling hook."
        }
      },
      {
        "title": "Block-Level Elements",
        "definition": "A block-level element always starts on a new line and stretches across the full width available to it, pushing whatever comes next below it. Headings, paragraphs, div, section, lists and tables are block-level, which is why they stack vertically down the page. You can set their width, height and vertical margins with CSS and the browser will respect those sizes. Think of block elements as the big boxes that form the layout skeleton of a page.",
        "points": [
          "Block elements start on a new line",
          "They take the full available width by default",
          "Examples: div, p, h1-h6, ul, section, table",
          "Width, height and vertical margins apply fully",
          "Block elements can contain other block and inline elements"
        ],
        "code": "<div style='background:#e8f5e9'>First block</div>\n<div style='background:#fff3cd'>Second block</div>\n<p>A paragraph is also a block.</p>",
        "output": "Three full-width coloured/stacked boxes, each on its own line.",
        "exercise": "Create two div elements with different background colours and check that each takes a full line.",
        "mistake": "Expecting two div elements to sit side by side by default. They stack; use Flexbox or Grid to place them in a row.",
        "interview": {
          "q": "Name three block-level elements and their main behaviour.",
          "a": "div, p and h1; each starts on a new line and spans the full available width."
        }
      },
      {
        "title": "Inline Elements",
        "definition": "An inline element flows inside a line of text and takes only as much width as its content needs, without forcing a new line. Links, span, strong, em and images behave this way, so several inline elements can sit happily inside one paragraph. Their width and height cannot be set directly, and vertical margins do not push other lines away, although horizontal padding and margins do apply. Inline elements are for marking up parts of a sentence rather than building page layout.",
        "points": [
          "Inline elements do not start a new line",
          "They take only the width of their content",
          "Examples: a, span, strong, em, img, code",
          "Width and height settings are ignored on them",
          "They should contain text or other inline elements, not blocks"
        ],
        "code": "<p>Click <a href='notes.html'>these notes</a> and read the <strong>important</strong> part.</p>",
        "output": "One flowing sentence where only 'these notes' is a link and 'important' is bold.",
        "exercise": "Write a sentence containing a link, a strong word and a span with a different colour.",
        "mistake": "Putting a div or paragraph inside a span or link text flow and wondering why the layout breaks into new lines.",
        "interview": {
          "q": "How is an inline element different from a block element?",
          "a": "Inline elements flow within a line and size to their content, while block elements start a new line and fill the width."
        }
      },
      {
        "title": "Nesting Elements",
        "definition": "Nesting means placing one element completely inside another, like a strong element inside a paragraph or list items inside a list. Correct nesting follows a last-opened, first-closed rule, so inner elements must close before their parents do. Proper nesting creates the document tree that browsers, CSS selectors and JavaScript all rely on to find and style content. Careful indentation makes this parent-child structure visible and prevents hard-to-find layout bugs.",
        "points": [
          "Inner elements must close before outer elements",
          "Nesting creates parent and child relationships",
          "Indent children to show the structure clearly",
          "Lists must nest li inside ul or ol",
          "Wrong nesting makes browsers rearrange your markup"
        ],
        "code": "<ul>\n  <li>Fruits\n    <ul>\n      <li>Apple</li>\n      <li>Mango</li>\n    </ul>\n  </li>\n  <li>Vegetables</li>\n</ul>",
        "output": "A bulleted list where Apple and Mango appear indented under Fruits.",
        "exercise": "Build a nested list of two subjects, each with two topics inside it.",
        "mistake": "Crossing tags like <p><strong>text</p></strong>. Close strong before p so the nesting stays valid.",
        "interview": {
          "q": "What is correct nesting in HTML?",
          "a": "Elements opened inside another element are closed before that outer element closes, forming a clean tree."
        }
      },
      {
        "title": "HTML Comments",
        "definition": "An HTML comment is a note written in the code between <!-- and --> that the browser completely ignores when displaying the page. Developers use comments to explain sections, mark where a part begins or ends, and temporarily disable code while testing. Comments are still sent to the browser, so anyone viewing the page source can read them. For that reason, never put passwords or private information inside a comment.",
        "points": [
          "Syntax is <!-- your note -->",
          "Comments never appear on the rendered page",
          "Use them to explain sections and TODO notes",
          "Commented-out code does not run or display",
          "Anyone can read comments in view-source, so keep secrets out"
        ],
        "code": "<!-- Header section starts -->\n<h1>My College</h1>\n<!-- TODO: add college photo here -->\n<p>Welcome to our campus.</p>",
        "output": "Only the heading and paragraph appear; both comments stay invisible.",
        "exercise": "Add comments marking the start and end of a small page you have already written.",
        "mistake": "Writing a comment with a single dash or forgetting the closing -->, which can hide the rest of the page.",
        "interview": {
          "q": "Do HTML comments affect what the user sees?",
          "a": "No, browsers ignore them during rendering, but they are visible in the page source."
        }
      }
    ]
  },
  {
    "title": "Module 2: Text and Content Elements",
    "assignment": "Build an article page about your favourite topic using all six heading levels in order, three paragraphs, a formatted quotation, an ordered list, an unordered list, and at least five special characters.",
    "test": [
      {
        "q": "Which heading is the largest and most important?",
        "options": [
          "<h6>",
          "<h3>",
          "<h1>",
          "<heading>"
        ],
        "answer": 2
      },
      {
        "q": "Which tag creates a numbered list?",
        "options": [
          "<ul>",
          "<ol>",
          "<li>",
          "<dl>"
        ],
        "answer": 1
      },
      {
        "q": "How do you display a copyright symbol in HTML?",
        "options": [
          "&copy;",
          "(c)",
          "@copy",
          "<copy>"
        ],
        "answer": 0
      }
    ],
    "topics": [
      {
        "title": "Headings in HTML",
        "definition": "HTML provides six heading levels, from h1 for the most important title down to h6 for the smallest subheading. Headings create an outline of your page, much like chapter and section titles in a book, and screen readers and search engines use that outline to understand the content. A page should normally have one h1, followed by h2 sections and h3 subsections in order, without skipping levels just to get a smaller font. Choose the level by importance and structure, then use CSS if you want a different size.",
        "points": [
          "h1 is the main title, h6 the least important",
          "Use one h1 per page in most cases",
          "Do not skip levels, such as h1 straight to h4",
          "Headings help SEO and screen-reader navigation",
          "Style size with CSS, not by picking the wrong level"
        ],
        "code": "<h1>Computer Networks</h1>\n<h2>Unit 1: Introduction</h2>\n<h3>What is a Network?</h3>\n<p>A network connects devices.</p>",
        "output": "A large title, a medium section heading, a smaller subheading, then text.",
        "exercise": "Write an outline for a study page using one h1, two h2 headings and an h3 under each h2.",
        "mistake": "Using headings only to make text big and bold. Use CSS font-size for appearance and headings for structure.",
        "interview": {
          "q": "Why should heading levels not be skipped?",
          "a": "Skipping levels breaks the document outline, confusing screen readers and search engines about the structure."
        }
      },
      {
        "title": "Paragraphs in HTML",
        "definition": "The p element marks a paragraph, a block of related sentences that the browser displays with space above and below it. Extra spaces and line breaks typed inside your code are collapsed into single spaces, so paragraphs, not blank lines in the editor, are how you separate ideas. For a forced line break inside a paragraph you can use <br>, but it should not replace real paragraphs. Well-sized paragraphs make long content far easier to read on both desktop and mobile screens.",
        "points": [
          "p creates a block of text with space around it",
          "Browsers collapse extra spaces and new lines",
          "Use a new p for each new idea",
          "br forces a line break inside a paragraph",
          "Short paragraphs are easier to read on mobile"
        ],
        "code": "<p>HTML structures a web page.</p>\n<p>CSS styles it.<br>JavaScript makes it interactive.</p>",
        "output": "Two separated paragraphs; the second breaks into two lines at the br.",
        "exercise": "Write three short paragraphs about your college, using one br inside the last paragraph.",
        "mistake": "Using many <br> tags to fake paragraph spacing. Use separate p elements and control spacing with CSS margin.",
        "interview": {
          "q": "Why do extra spaces in HTML code not show on the page?",
          "a": "Browsers collapse sequences of whitespace into one space; use paragraphs or CSS for spacing."
        }
      },
      {
        "title": "Strong and Emphasis Tags",
        "definition": "The strong element marks text of strong importance and is usually shown in bold, while em marks stressed emphasis and is usually shown in italic. Unlike the old b and i tags, strong and em carry meaning, so screen readers can change their tone and search engines can understand that the words matter. Use strong for warnings and key terms, and em for words you would naturally stress when speaking. If you only want a visual effect with no extra meaning, CSS font-weight and font-style are the better tools.",
        "points": [
          "strong means important and renders bold",
          "em means stressed emphasis and renders italic",
          "Both carry meaning for screen readers",
          "b and i are visual-only older alternatives",
          "Use CSS when only appearance should change"
        ],
        "code": "<p><strong>Warning:</strong> Submit the form before <em>Friday</em>.</p>",
        "output": "A sentence with 'Warning:' in bold and 'Friday' in italic.",
        "exercise": "Write an exam notice using strong for the date and em for one stressed word.",
        "mistake": "Wrapping whole paragraphs in strong just to make them bold. Bold everything and nothing looks important.",
        "interview": {
          "q": "What is the difference between strong and b?",
          "a": "strong adds semantic importance that assistive tools recognise; b is only a visual bold style."
        }
      },
      {
        "title": "Underline, Highlight and Other Formatting Tags",
        "definition": "Beyond strong and em, HTML offers small formatting elements for specific jobs: u for underlined text, mark for highlighted text, small for fine print, sub and sup for subscript and superscript, and del and ins for deleted and inserted text. Each one communicates a particular meaning, for example mark shows text relevant to a search, and sup is right for exponents like x squared. Use u carefully because underlined text is easily mistaken for a link. When none of these meanings fit, a span with CSS gives you pure visual formatting.",
        "points": [
          "u underlines, but users may mistake it for a link",
          "mark highlights text like a marker pen",
          "small is for fine print and side comments",
          "sub and sup handle formulas like H2O and x2",
          "del and ins show edits to a document"
        ],
        "code": "<p>Water is H<sub>2</sub>O and 5<sup>2</sup> is 25.</p>\n<p><mark>Exam tomorrow</mark> <small>(bring your ID card)</small></p>",
        "output": "Chemical and maths notation at the right heights, a yellow highlight, and smaller fine print.",
        "exercise": "Write a line with a highlighted word, a superscript, and a small note in brackets.",
        "mistake": "Underlining normal text for decoration, which makes visitors try to click it like a link.",
        "interview": {
          "q": "When should you use the mark element?",
          "a": "To highlight text that is relevant in context, such as a searched word or an important reminder."
        }
      },
      {
        "title": "Ordered and Unordered Lists",
        "definition": "An ordered list, written with ol, numbers its items automatically and suits steps or rankings where sequence matters. An unordered list, written with ul, shows bullets and suits collections where order does not matter, such as features or ingredients. In both cases each item is an li element, and lists can be nested inside an li to create sub-lists. CSS can later change the numbering style or bullet shape, or remove markers entirely for navigation menus.",
        "points": [
          "ol numbers items automatically: 1, 2, 3",
          "ul shows bullet points for unordered items",
          "Every item is wrapped in li tags",
          "Lists can nest inside an li element",
          "CSS list-style controls markers and numbering"
        ],
        "code": "<h3>Steps</h3>\n<ol><li>Open editor</li><li>Write code</li><li>Save file</li></ol>\n<h3>Subjects</h3>\n<ul><li>DBMS</li><li>Java</li><li>Networks</li></ul>",
        "output": "A numbered steps list followed by a bulleted subjects list.",
        "exercise": "Make an ordered list of your morning routine and an unordered list of your subjects.",
        "mistake": "Typing numbers or dashes manually instead of using ol and ul, which breaks automatic renumbering when items change.",
        "interview": {
          "q": "When do you choose ol over ul?",
          "a": "When the order of items matters, such as steps in a process or a ranked list."
        }
      },
      {
        "title": "Description Lists",
        "definition": "A description list, written with dl, pairs terms with their descriptions, like a glossary or a list of product specifications. Each term goes in a dt element and each description in a dd element, and one term can have several descriptions. Browsers indent the dd text by default, making the pairing easy to scan. Description lists are the semantic choice whenever your content is naturally name-and-value pairs rather than a simple sequence of items.",
        "points": [
          "dl wraps the whole description list",
          "dt holds the term or name",
          "dd holds the description or value",
          "One dt can have multiple dd entries",
          "Ideal for glossaries and specifications"
        ],
        "code": "<dl>\n  <dt>HTML</dt>\n  <dd>Structures web page content.</dd>\n  <dt>CSS</dt>\n  <dd>Styles the presentation.</dd>\n</dl>",
        "output": "Each term appears on its own line with its indented description below.",
        "exercise": "Create a glossary of three computer terms using dl, dt and dd.",
        "mistake": "Using a description list for ordinary bullet points. If there are no term-description pairs, use ul instead.",
        "interview": {
          "q": "What are dt and dd used for?",
          "a": "dt marks a term and dd marks its description inside a dl description list."
        }
      },
      {
        "title": "Quotations in HTML",
        "definition": "HTML has two quotation elements: blockquote for a longer quotation that stands as its own block, and q for a short quotation inside a sentence. Browsers typically indent blockquote text and automatically add quotation marks around q content. The cite attribute on either element can hold the URL of the source, even though it is not displayed. Using these elements tells browsers and search engines that the words belong to someone else.",
        "points": [
          "blockquote is for long, standalone quotes",
          "q is for short inline quotes",
          "Browsers add quotes around q automatically",
          "The cite attribute can store the source URL",
          "Quoting properly credits the original author"
        ],
        "code": "<blockquote cite='https://example.com/speech'>\n  <p>Education is the most powerful weapon.</p>\n</blockquote>\n<p>He said <q>practice daily</q> and left.</p>",
        "output": "An indented block quotation, then a sentence with quoted words inside it.",
        "exercise": "Add a blockquote of your favourite motivational line and a q inside a sentence below it.",
        "mistake": "Typing quotation marks around a long quote inside a normal paragraph instead of using blockquote, losing the meaning.",
        "interview": {
          "q": "What is the difference between blockquote and q?",
          "a": "blockquote is a block-level long quotation; q is an inline short quotation within text."
        }
      },
      {
        "title": "Citations in HTML",
        "definition": "The cite element marks the title of a creative work, such as a book, film, song or article, and browsers usually display it in italic. It is different from the cite attribute, which holds a source URL and is never shown on the page. A common pattern is a blockquote followed by a footer or paragraph naming the work in cite and the author in plain text. Correct citation keeps your content honest and helps readers find the original source.",
        "points": [
          "cite element marks the title of a work",
          "It usually renders in italic",
          "The cite attribute stores a source URL instead",
          "Cite titles of books, films, songs and articles",
          "Do not put a person's name alone inside cite"
        ],
        "code": "<blockquote><p>Stay hungry, stay foolish.</p></blockquote>\n<p>From the speech quoted in <cite>Steve Jobs: A Biography</cite>.</p>",
        "output": "The quote block, then a line with the book title in italic.",
        "exercise": "Quote one line from a book you like and cite the book title below it.",
        "mistake": "Putting the author's name inside cite. The element is for the title of the work, not the person.",
        "interview": {
          "q": "What does the cite element contain?",
          "a": "The title of a creative work being referenced, such as a book, film or article."
        }
      },
      {
        "title": "Special Characters and Entities",
        "definition": "Some characters have special meaning in HTML, so they cannot always be typed directly into your code. For example, < starts a tag and & begins an entity, so to display them as text you write the entities &lt; and &amp;. Entities also let you show symbols that are hard to type, such as &copy; for copyright, &nbsp; for a non-breaking space, and &rarr; for an arrow. Each entity starts with an ampersand and ends with a semicolon, using either a name or a numeric code.",
        "points": [
          "&lt; and &gt; display angle brackets as text",
          "&amp; displays an ampersand safely",
          "&copy; &reg; &trade; show legal symbols",
          "&nbsp; adds a space that will not break lines",
          "Entities start with & and end with ;"
        ],
        "code": "<p>Use &lt;p&gt; for a paragraph &amp; &lt;h1&gt; for a heading.</p>\n<p>&copy; 2026 My College &rarr; All rights reserved</p>",
        "output": "The tag names appear as visible text, followed by a copyright line with an arrow.",
        "exercise": "Write a line showing the text '<div> & <span>' using entities so it displays instead of creating elements.",
        "mistake": "Typing a raw & in text or URLs, which can confuse the parser; write &amp; instead.",
        "interview": {
          "q": "How do you display a < symbol as text in HTML?",
          "a": "Use the entity &lt; so the browser shows the character instead of starting a tag."
        }
      }
    ]
  },
  {
    "title": "Module 3: Links and Navigation",
    "assignment": "Create three linked pages (home, about, contact) with a navigation menu on each page, one external link opening in a new tab, an email link, a telephone link, and a downloadable file link.",
    "test": [
      {
        "q": "Which attribute holds the destination of a link?",
        "options": [
          "src",
          "href",
          "link",
          "url"
        ],
        "answer": 1
      },
      {
        "q": "How do you open a link in a new tab?",
        "options": [
          "target=\"new\"",
          "open=\"tab\"",
          "target=\"_blank\"",
          "window=\"new\""
        ],
        "answer": 2
      },
      {
        "q": "Which link starts an email?",
        "options": [
          "href=\"mail:me\"",
          "href=\"mailto:me@example.com\"",
          "href=\"email:me\"",
          "href=\"@me\""
        ],
        "answer": 1
      }
    ],
    "topics": [
      {
        "title": "Anchor tags",
        "definition": "The anchor tag <a> creates a clickable link. The href attribute tells the browser where to go, and the text between the opening and closing tags is what the user clicks. Links connect pages together and are the reason the web is called a web.",
        "points": [
          "href holds the destination address",
          "Link text should describe the destination",
          "Links are inline elements",
          "Avoid vague text like 'click here'"
        ],
        "code": "<a href=\"https://www.google.com\">Search on Google</a>",
        "output": "Blue underlined text 'Search on Google' that opens Google when clicked.",
        "exercise": "Add links to three websites you use daily, with clear descriptive link text for each.",
        "mistake": "Forgetting the closing </a> tag, which makes everything after it become part of the link.",
        "interview": {
          "q": "What does the href attribute do?",
          "a": "It specifies the URL or location the link points to."
        }
      },
      {
        "title": "Internal Links",
        "definition": "An internal link points to another page or section within the same website, so its href usually contains just a file name or path like about.html or courses/java.html. Internal links connect your pages into one site, help visitors explore, and help search engines discover and rank all your pages. A special kind, the fragment link, jumps to an element with a matching id on the same page, which is how table-of-contents links work. Keep internal paths correct when you move files, or visitors will meet broken links.",
        "points": [
          "href points to a page on the same site",
          "Example: href='about.html'",
          "Fragment links jump to an id: href='#topics'",
          "Internal links help SEO and navigation",
          "Broken internal links hurt user trust"
        ],
        "code": "<nav>\n  <a href='index.html'>Home</a>\n  <a href='about.html'>About</a>\n  <a href='#topics'>Jump to Topics</a>\n</nav>\n<h2 id='topics'>Topics</h2>",
        "output": "Home and About links, plus a link that scrolls down to the Topics heading.",
        "exercise": "Create two pages, index.html and about.html, and link each one to the other.",
        "mistake": "Writing the full website address for your own pages, which breaks when testing locally or changing domains.",
        "interview": {
          "q": "What is an internal link?",
          "a": "A hyperlink to another page or section within the same website."
        }
      },
      {
        "title": "External Links",
        "definition": "An external link points to a page on a different website, so its href must be a complete URL starting with https://. External links are how you reference documentation, videos, tools and sources that support your content. It is common to open them in a new tab with target='_blank' so visitors do not lose your page, and then rel='noopener' should be added for security. Link only to trustworthy sites, because your visitors will associate those destinations with you.",
        "points": [
          "href is a full URL starting with https://",
          "Points to a different website",
          "target='_blank' opens a new tab",
          "Add rel='noopener' with target='_blank'",
          "Link text should describe the destination"
        ],
        "code": "<p>Read the docs on <a href='https://developer.mozilla.org' target='_blank' rel='noopener'>MDN Web Docs</a>.</p>",
        "output": "A sentence where 'MDN Web Docs' opens that site in a new tab.",
        "exercise": "Add external links to two learning websites you use, opening in new tabs.",
        "mistake": "Forgetting https:// in the href, which makes the browser treat the address as a page on your own site.",
        "interview": {
          "q": "How is an external link different from an internal link?",
          "a": "An external link uses a full URL to another website; an internal link points within the same site."
        }
      },
      {
        "title": "Relative URLs",
        "definition": "A relative URL describes a file's location in relation to the current page instead of giving its complete address. Writing href='about.html' means a file in the same folder, images/logo.png means a subfolder, and ../index.html steps one folder up. Relative URLs keep working when you move the whole site to a new domain or test it on your own computer. They are the normal choice for links and images inside your own project.",
        "points": [
          "Relative to the current page's folder",
          "about.html means same folder",
          "images/logo.png means a subfolder",
          "../ goes one folder up",
          "/about.html starts from the site root"
        ],
        "code": "<a href='about.html'>About</a>\n<img src='images/logo.png' alt='Site logo'>\n<a href='../index.html'>Back to Home</a>",
        "output": "Links and an image resolved from the current folder, a subfolder, and the parent folder.",
        "exercise": "Create folders pages/ and images/, then link from a page inside pages/ back to the home page.",
        "mistake": "Getting ../ levels wrong, which is the most common cause of broken images in student projects.",
        "interview": {
          "q": "What does ../ mean in a relative URL?",
          "a": "It moves one folder up from the current file's location."
        }
      },
      {
        "title": "Absolute URLs",
        "definition": "An absolute URL gives the complete address of a resource, including the protocol and domain, such as https://example.com/images/logo.png. Because it is complete, it works from any page, any website, and even inside emails. Absolute URLs are required for external links and for resources hosted on other domains, such as CDN libraries. Their weakness is that they hard-code the domain, so they must be updated if the site ever moves.",
        "points": [
          "Includes protocol, domain and full path",
          "Works from anywhere, including emails",
          "Required for links to other websites",
          "Used for CDN-hosted libraries and fonts",
          "Breaks if the domain changes"
        ],
        "code": "<a href='https://example.com/courses'>All Courses</a>\n<img src='https://example.com/images/logo.png' alt='Logo'>",
        "output": "A link and image loaded using their complete web addresses.",
        "exercise": "Find the absolute URL of your college logo image and display it on a test page.",
        "mistake": "Using absolute URLs for your own pages during development, so links jump to the live site instead of your local files.",
        "interview": {
          "q": "When must you use an absolute URL?",
          "a": "For resources on other domains, such as external websites or CDN files."
        }
      },
      {
        "title": "Navigation menus",
        "definition": "A navigation menu is a set of links that helps users move around your website, usually placed at the top of every page. Best practice is to wrap the menu in a nav element and build the links as a list. A clear menu makes your site feel professional and easy to use.",
        "points": [
          "Wrap menus in the nav element",
          "Use ul and li for menu items",
          "Keep menu labels short and clear",
          "Same menu on every page for consistency"
        ],
        "code": "<nav>\n  <ul>\n    <li><a href=\"index.html\">Home</a></li>\n    <li><a href=\"about.html\">About</a></li>\n    <li><a href=\"contact.html\">Contact</a></li>\n  </ul>\n</nav>",
        "output": "A bulleted list of Home, About and Contact links (CSS later turns it into a horizontal bar).",
        "exercise": "Create a nav menu with five links for a college website: Home, Courses, Faculty, Gallery, Contact.",
        "mistake": "Building menus from random links and line breaks instead of a proper nav with a list.",
        "interview": {
          "q": "Why use the nav element for menus?",
          "a": "It tells browsers, screen readers and search engines that this block is site navigation."
        }
      },
      {
        "title": "Email Links",
        "definition": "An email link uses the mailto: scheme in href, so clicking it opens the visitor's mail app with a new message addressed to you. You can pre-fill the subject and body using query parameters, for example mailto:me@example.com?subject=Hello, which is handy for contact and support links. Always show the email address as the link text as well, because some visitors prefer to copy it manually. Be aware that publishing an address can attract spam, so many sites prefer a contact form instead.",
        "points": [
          "href starts with mailto: followed by the address",
          "Clicking opens the visitor's mail app",
          "?subject= pre-fills the subject line",
          "&body= can pre-fill the message text",
          "Show the address as text for copy-paste users"
        ],
        "code": "<a href='mailto:hello@example.com?subject=Course%20Question'>hello@example.com</a>",
        "output": "A clickable email address that opens a new message with the subject filled in.",
        "exercise": "Add a mailto link with your college email and a pre-filled subject 'Admission Enquiry'.",
        "mistake": "Writing href='hello@example.com' without mailto:, which the browser treats as a missing page on your site.",
        "interview": {
          "q": "How do you create a clickable email link?",
          "a": "Use href='mailto:address@example.com' on an anchor element."
        }
      },
      {
        "title": "Telephone Links",
        "definition": "A telephone link uses the tel: scheme in href, so tapping it on a phone offers to call the number immediately. Write the number in international format with the country code, such as tel:+919876543210, while displaying it in a friendly local format as the link text. Telephone links are essential on business, hospital, restaurant and college websites where most visitors browse on mobile. On desktop they simply hand over to a calling app if one is installed.",
        "points": [
          "href starts with tel: followed by the number",
          "Use international format with country code",
          "No spaces or dashes inside the href value",
          "Display the number readably as link text",
          "Most useful for mobile visitors"
        ],
        "code": "<p>Call us: <a href='tel:+919876543210'>+91 98765 43210</a></p>",
        "output": "A tappable phone number that starts a call on mobile devices.",
        "exercise": "Add a tel link for a helpline number and test how it looks on a narrow screen.",
        "mistake": "Putting spaces inside the tel: value, which some phones fail to dial correctly.",
        "interview": {
          "q": "Why include the country code in a tel link?",
          "a": "So the number dials correctly for visitors from any country."
        }
      },
      {
        "title": "The Target Attribute",
        "definition": "The target attribute on a link controls where the destination opens: _self replaces the current page, which is the default, while _blank opens a new tab. Less common values _parent and _top matter only inside frames. Opening external sites, PDFs and help pages in a new tab can protect the visitor's place on your page, but overusing it annoys users who prefer to decide themselves. Whenever you use target='_blank', add rel='noopener' so the new page cannot control your original tab.",
        "points": [
          "_self opens in the same tab (default)",
          "_blank opens in a new tab",
          "Pair _blank with rel='noopener' for safety",
          "Use it mainly for external links and documents",
          "Too many new tabs frustrate visitors"
        ],
        "code": "<a href='notes.html'>Open Notes</a>\n<a href='https://example.com' target='_blank' rel='noopener'>External Site</a>",
        "output": "The first link replaces the page; the second opens a new tab.",
        "exercise": "Make one link open in the same tab and another in a new tab, then compare the behaviour.",
        "mistake": "Using target='_blank' without rel='noopener', leaving a small security and performance hole.",
        "interview": {
          "q": "What does target='_blank' do?",
          "a": "It opens the linked page in a new browser tab instead of the current one."
        }
      },
      {
        "title": "The Download Attribute",
        "definition": "The download attribute tells the browser to save the linked file instead of opening it, which is perfect for notes, resumes, certificates and images. You can also give it a value to suggest the saved file name, such as download='My-Resume.pdf'. For security, browsers only honour the attribute for files on the same origin; cross-site files usually just open normally. The linked file must exist at the href path or the visitor will download an error page instead.",
        "points": [
          "download forces saving instead of opening",
          "download='name.pdf' suggests a file name",
          "Works fully only for same-site files",
          "Ideal for notes, resumes and certificates",
          "Check the file path actually exists"
        ],
        "code": "<a href='files/java-notes.pdf' download>Download Java Notes</a>\n<a href='files/resume.pdf' download='Rajender-Resume.pdf'>Download Resume</a>",
        "output": "Two links that save PDF files, the second with a custom file name.",
        "exercise": "Link a sample PDF or image with the download attribute and a custom file name.",
        "mistake": "Expecting download to work for files hosted on other websites; browsers ignore it cross-origin.",
        "interview": {
          "q": "What does the download attribute do?",
          "a": "It makes the browser download the linked file, optionally with a suggested name."
        }
      }
    ]
  },
  {
    "title": "Module 4: Images, Audio and Video",
    "assignment": "Create a media gallery page with three images using figure and figcaption, one audio player, one video player with controls and poster, an embedded YouTube video, and a responsive picture element.",
    "test": [
      {
        "q": "Which attribute gives alternative text for an image?",
        "options": [
          "title",
          "alt",
          "src",
          "caption"
        ],
        "answer": 1
      },
      {
        "q": "Which element embeds a YouTube video?",
        "options": [
          "<video>",
          "<youtube>",
          "<iframe>",
          "<embed-video>"
        ],
        "answer": 2
      },
      {
        "q": "Which image format is best for photographs on the web?",
        "options": [
          "BMP",
          "JPG",
          "TIFF",
          "ICO"
        ],
        "answer": 1
      }
    ],
    "topics": [
      {
        "title": "The Image Element",
        "definition": "The img element embeds an image into a page and is a void element, meaning it has no closing tag and no content inside it. The browser loads the image file separately and reserves space for it in the layout as the page renders. Images make content clearer and more attractive, but each one adds download weight, so they should earn their place. Always pair an image with meaningful alternative text so the page still makes sense if the image fails or cannot be seen.",
        "points": [
          "img is a void element with no closing tag",
          "src tells the browser which file to load",
          "alt describes the image if it cannot be seen",
          "Images load as separate files from the server",
          "Oversized images slow the whole page down"
        ],
        "code": "<img src='images/college.jpg' alt='Main building of our college'>",
        "output": "The college photo appears where the img element sits in the page.",
        "exercise": "Insert a photo of your campus or classroom with descriptive alt text.",
        "mistake": "Writing a closing </img> tag or putting text inside img. It is a void element; use alt for description.",
        "interview": {
          "q": "Why does img have no closing tag?",
          "a": "It is a void element: it embeds an external file and contains no inner content."
        }
      },
      {
        "title": "Image Attributes",
        "definition": "Image attributes control how an image loads and behaves: src gives the file path, alt gives the text alternative, and width and height tell the browser the image's size before it downloads. Giving width and height prevents the page from jumping around while images load, which improves the user experience. The loading='lazy' attribute delays off-screen images until the visitor scrolls near them, saving data and speeding up the first view. Together these attributes make images accessible, stable and fast.",
        "points": [
          "src: path or URL of the image file",
          "alt: text alternative for accessibility",
          "width and height prevent layout jumping",
          "loading='lazy' defers off-screen images",
          "title adds an optional hover tooltip"
        ],
        "code": "<img src='images/team.jpg' alt='Our project team' width='600' height='400' loading='lazy'>",
        "output": "A lazily loaded team photo with reserved 600x400 space, so text does not jump.",
        "exercise": "Add width, height and loading='lazy' to an image and reload the page to see stable layout.",
        "mistake": "Leaving alt empty on informative images, so screen-reader users miss the content completely.",
        "interview": {
          "q": "Why set width and height on images?",
          "a": "So the browser reserves the right space before loading, preventing layout shift."
        }
      },
      {
        "title": "Image Formats",
        "definition": "Different image formats suit different jobs: JPEG is best for photographs, PNG for graphics needing transparency or sharp edges, GIF for simple animation, SVG for logos and icons that must scale, and WebP or AVIF for modern compressed photos. Choosing wrongly, such as a huge PNG photograph, can make a page many times heavier than necessary. SVG deserves special mention because it is drawn from code, stays sharp at any size, and is usually tiny for simple shapes. Match the format to the image type before worrying about anything else.",
        "points": [
          "JPEG: photographs, no transparency",
          "PNG: transparency and sharp graphics",
          "SVG: scalable logos and icons from code",
          "WebP/AVIF: modern, much smaller photos",
          "GIF: simple animation, limited colours"
        ],
        "code": "<img src='photo.webp' alt='Campus photo'>\n<img src='logo.svg' alt='College logo' width='120'>\n<img src='diagram.png' alt='Network diagram'>",
        "output": "A compressed photo, a crisp scalable logo, and a sharp diagram.",
        "exercise": "Save the same photo as JPEG and PNG and compare their file sizes.",
        "mistake": "Using PNG for large photographs, producing multi-megabyte pages that load slowly on mobile data.",
        "interview": {
          "q": "Which format is best for a logo and why?",
          "a": "SVG, because it scales to any size without blurring and is usually a very small file."
        }
      },
      {
        "title": "Image Optimization",
        "definition": "Image optimization means making images as light as possible without visibly harming quality, because images are usually the heaviest part of a web page. The main techniques are resizing images to the size actually displayed, compressing them, converting to WebP, and lazy-loading images below the fold. A photo displayed at 600 pixels wide should not be uploaded at 4000 pixels wide. Faster pages rank better in search, use less visitor data, and feel professional on slow connections.",
        "points": [
          "Resize to the displayed size, not bigger",
          "Compress before uploading (quality ~80%)",
          "Convert photos to WebP where possible",
          "Lazy-load images below the fold",
          "Aim for most images under 200 KB"
        ],
        "code": "<img src='images/campus-800.webp' alt='College campus' width='800' height='533' loading='lazy'>",
        "output": "An 800-pixel WebP campus photo that loads only when scrolled into view.",
        "exercise": "Take a large photo, resize it to 800px wide, compress it, and note the size before and after.",
        "mistake": "Uploading straight-from-camera 5 MB photos and letting CSS shrink them; the full weight still downloads.",
        "interview": {
          "q": "Name three ways to optimize images for the web.",
          "a": "Resize to display size, compress or convert to WebP, and lazy-load off-screen images."
        }
      },
      {
        "title": "Figure and Figcaption",
        "definition": "The figure element wraps self-contained content such as an image, diagram, chart or code snippet, and figcaption inside it provides its caption. Together they keep the media and its explanation as one semantic unit that can be moved without breaking the article's flow. This is better than a loose img followed by a paragraph, because the relationship between image and caption is explicit for browsers and screen readers. A figure can contain several images sharing one caption, and figcaption must be its first or last child.",
        "points": [
          "figure groups media with its caption",
          "figcaption is the visible caption text",
          "Caption differs from alt: it is shown to everyone",
          "figcaption goes first or last inside figure",
          "Works for charts, diagrams and code too"
        ],
        "code": "<figure>\n  <img src='images/lab.jpg' alt='Students in the computer lab'>\n  <figcaption>Figure 1: MCA computer laboratory</figcaption>\n</figure>",
        "output": "The lab photo with its caption displayed directly beneath it.",
        "exercise": "Present a diagram from your notes as a figure with a numbered caption.",
        "mistake": "Using figcaption outside a figure, or repeating the alt text word-for-word as the caption.",
        "interview": {
          "q": "What is the difference between alt text and figcaption?",
          "a": "Alt replaces the image for those who cannot see it; figcaption is a visible caption for everyone."
        }
      },
      {
        "title": "The Audio Element",
        "definition": "The audio element embeds sound such as music, lectures and podcasts directly in a page, with the controls attribute showing the browser's built-in play button and progress bar. You can provide several source elements in different formats, and the browser plays the first one it supports. Attributes like loop repeat the track, preload hints how much to download early, and muted starts it silently. Never autoplay sound with volume, because browsers block it and visitors hate it.",
        "points": [
          "controls shows play/pause and progress UI",
          "source elements offer format fallbacks",
          "loop repeats the audio automatically",
          "preload controls early downloading",
          "Autoplaying audible sound is blocked by browsers"
        ],
        "code": "<audio controls>\n  <source src='audio/lecture.mp3' type='audio/mpeg'>\n  Your browser does not support audio.\n</audio>",
        "output": "An audio player with play button, timeline and volume control.",
        "exercise": "Embed a short voice note or song clip with controls and loop enabled.",
        "mistake": "Forgetting the controls attribute, leaving an invisible player the visitor cannot start.",
        "interview": {
          "q": "How do you show playback controls on an audio element?",
          "a": "Add the boolean controls attribute to the audio tag."
        }
      },
      {
        "title": "The Video Element",
        "definition": "The video element embeds a video player in the page, with controls for play, pause, volume and fullscreen, and a poster attribute for the preview image shown before playback. Like audio, it accepts multiple source formats, with MP4 being the most widely supported. Width and height reserve layout space, while muted plus autoplay plus loop is the combination used for silent background videos. Captions can be added with a track element so deaf viewers can follow the content.",
        "points": [
          "controls shows the player interface",
          "poster sets the preview image",
          "MP4 is the most widely supported format",
          "muted + autoplay + loop makes background video",
          "track adds captions and subtitles"
        ],
        "code": "<video controls width='640' poster='images/preview.jpg'>\n  <source src='videos/intro.mp4' type='video/mp4'>\n  Your browser does not support video.\n</video>",
        "output": "A video player showing the preview image until the visitor presses play.",
        "exercise": "Embed a short MP4 clip with a poster image and controls.",
        "mistake": "Uploading a huge uncompressed video file; compress it or host it on a video platform instead.",
        "interview": {
          "q": "What is the poster attribute used for?",
          "a": "It sets the image displayed before the video starts playing."
        }
      },
      {
        "title": "Embedding YouTube videos",
        "definition": "You embed a YouTube video using an iframe with the video's embed URL, which you get from YouTube's Share > Embed option. The allowfullscreen attribute lets users watch in full screen. Embedding streams the video from YouTube, so it does not use your hosting space.",
        "points": [
          "Use the /embed/VIDEO_ID URL, not watch URL",
          "iframe needs width, height and title",
          "allowfullscreen enables full screen",
          "loading=\"lazy\" speeds up the page"
        ],
        "code": "<iframe width=\"560\" height=\"315\" src=\"https://www.youtube.com/embed/dQw4w9WgXcQ\" title=\"YouTube video player\" allowfullscreen loading=\"lazy\"></iframe>",
        "output": "A playable YouTube video player inside your page with full-screen support.",
        "exercise": "Embed any educational YouTube video on your page with a title attribute and lazy loading.",
        "mistake": "Pasting the normal watch?v= URL into the iframe, which YouTube blocks from embedding.",
        "interview": {
          "q": "Why use an iframe for YouTube instead of the video tag?",
          "a": "The video is hosted and streamed by YouTube; the iframe loads their player, saving your bandwidth."
        }
      },
      {
        "title": "Responsive Images with srcset",
        "definition": "Responsive images let the browser choose the best image file for the visitor's screen, so phones download small files and large monitors get sharp ones. With srcset you list the same image at several widths, and sizes tells the browser how wide it will be displayed, letting it pick intelligently. This saves mobile data and speeds up loading without any JavaScript. The ordinary src remains as a fallback for older browsers.",
        "points": [
          "srcset lists image versions with widths like 400w",
          "sizes describes the displayed width",
          "The browser picks based on screen and density",
          "Phones save data; desktops stay sharp",
          "src remains as the fallback"
        ],
        "code": "<img src='images/campus-800.jpg'\n     srcset='images/campus-400.jpg 400w, images/campus-800.jpg 800w, images/campus-1200.jpg 1200w'\n     sizes='(max-width: 600px) 100vw, 800px'\n     alt='College campus'>",
        "output": "Small screens load the 400px image, larger screens load bigger versions automatically.",
        "exercise": "Create two sizes of one photo and use srcset so a narrow window loads the smaller file.",
        "mistake": "Listing srcset files that do not exist, or forgetting sizes so the browser assumes full width.",
        "interview": {
          "q": "Why use srcset instead of one big image?",
          "a": "Each device downloads only the size it needs, saving data and loading faster."
        }
      },
      {
        "title": "The Picture Element",
        "definition": "The picture element gives you control over which image is shown in different situations, a technique called art direction. Inside it, source elements with media conditions offer different crops or formats, and the browser uses the first one that matches; a normal img inside acts as the fallback and carries the alt text. A classic use is a wide banner on desktop but a tightly cropped square version on mobile, or WebP for modern browsers with JPEG fallback. Choose picture when the image itself should change, and srcset when only its size should.",
        "points": [
          "picture wraps source options plus an img fallback",
          "media conditions choose by screen size",
          "type conditions choose by format support",
          "The inner img holds alt and displays the result",
          "Best for different crops, not just sizes"
        ],
        "code": "<picture>\n  <source media='(max-width: 600px)' srcset='images/banner-mobile.jpg'>\n  <source srcset='images/banner-wide.webp' type='image/webp'>\n  <img src='images/banner-wide.jpg' alt='College fest banner'>\n</picture>",
        "output": "Phones see the mobile crop, modern browsers get WebP, others get the JPEG banner.",
        "exercise": "Use picture to show a square image on small screens and a wide image on large screens.",
        "mistake": "Forgetting the inner img element; without it nothing displays and there is no alt text.",
        "interview": {
          "q": "When do you use picture instead of srcset?",
          "a": "When different situations need genuinely different images or formats, not just different sizes."
        }
      }
    ]
  },
  {
    "title": "Module 5: Tables and Forms",
    "assignment": "Build a student marks table with caption, header row and five student rows, plus a complete admission form with text, email, password, date, dropdown, radio buttons, checkboxes and a submit button, all with labels and validation.",
    "test": [
      {
        "q": "Which tag creates a table row?",
        "options": [
          "<td>",
          "<tr>",
          "<th>",
          "<row>"
        ],
        "answer": 1
      },
      {
        "q": "Which input type hides typed characters?",
        "options": [
          "text",
          "hidden-text",
          "password",
          "secret"
        ],
        "answer": 2
      },
      {
        "q": "Which attribute makes a form field compulsory?",
        "options": [
          "needed",
          "required",
          "must",
          "validate"
        ],
        "answer": 1
      }
    ],
    "topics": [
      {
        "title": "HTML Tables, Rows and Columns",
        "definition": "A table presents data in rows and columns, like a timetable or marks sheet, using table for the whole grid, tr for each row, th for heading cells and td for data cells. The browser aligns cells into columns automatically based on their order in each row, and thead, tbody and tfoot can group header, body and footer rows. Tables are for genuine tabular data only; using them to lay out a whole page is an outdated practice that harms accessibility and mobile display. For layout, modern CSS Flexbox and Grid are the right tools.",
        "points": [
          "table wraps the grid, tr makes a row",
          "th is a heading cell, td is a data cell",
          "thead, tbody, tfoot group rows semantically",
          "Use tables for data, not page layout",
          "colspan and rowspan merge cells across the grid"
        ],
        "code": "<table>\n  <tr><th>Subject</th><th>Marks</th></tr>\n  <tr><td>DBMS</td><td>88</td></tr>\n  <tr><td>Java</td><td>92</td></tr>\n</table>",
        "output": "A two-column marks table with a heading row and two data rows.",
        "exercise": "Build a timetable table with days as rows and periods as columns.",
        "mistake": "Using tables to position page sections. It breaks on mobile and confuses screen readers; use CSS layout instead.",
        "interview": {
          "q": "Which elements build a basic table?",
          "a": "table for the grid, tr for rows, th for headings and td for data cells."
        }
      },
      {
        "title": "Table Headings",
        "definition": "Table headings are th cells that label a row or column, telling both sighted users and screen readers what the data below or beside them means. The scope attribute, scope='col' or scope='row', states exactly which cells a heading describes, which is essential for accessible data tables. Browsers render th bold and centred by default, but its real value is meaning, not appearance. Grouping heading rows inside thead also lets browsers repeat them when a long table prints across pages.",
        "points": [
          "th labels a column or a row",
          "scope='col' or scope='row' clarifies the link",
          "Screen readers announce headings with each cell",
          "thead groups the heading rows",
          "Bold styling is automatic but meaning matters more"
        ],
        "code": "<table>\n  <thead>\n    <tr><th scope='col'>Name</th><th scope='col'>City</th></tr>\n  </thead>\n  <tbody>\n    <tr><th scope='row'>Asha</th><td>Delhi</td></tr>\n  </tbody>\n</table>",
        "output": "A table where Name and City head the columns and Asha heads her row.",
        "exercise": "Add scope attributes to a marks table you made earlier.",
        "mistake": "Making the first row bold td cells instead of th, so assistive tools cannot identify the headings.",
        "interview": {
          "q": "Why add scope to th elements?",
          "a": "It tells assistive technology exactly which row or column the heading describes."
        }
      },
      {
        "title": "Table Captions",
        "definition": "The caption element gives a table its title, placed as the first child inside table and displayed above it by default. A good caption summarises what the table shows, such as 'Semester 1 Marks, 2026', so readers understand the data before scanning numbers. Screen readers announce the caption when users reach the table, making it a key accessibility feature. It is different from a heading above the table because the caption is programmatically tied to the table itself.",
        "points": [
          "caption must be the first child of table",
          "It titles and summarises the table",
          "Screen readers announce it on arrival",
          "One caption per table only",
          "Keep it short and descriptive"
        ],
        "code": "<table>\n  <caption>Semester 1 Marks</caption>\n  <tr><th>Subject</th><th>Marks</th></tr>\n  <tr><td>DBMS</td><td>88</td></tr>\n</table>",
        "output": "The title 'Semester 1 Marks' appears above the table grid.",
        "exercise": "Add a clear caption to a timetable or marks table.",
        "mistake": "Placing caption after the rows or outside the table, where browsers may ignore or misplace it.",
        "interview": {
          "q": "Where does the caption element go?",
          "a": "As the first child inside the table element."
        }
      },
      {
        "title": "HTML Forms",
        "definition": "A form collects information from visitors, such as login details, search queries, feedback or registrations, and sends it to a server for processing. The form element wraps all the fields, and its action attribute says where the data goes while method chooses how: GET puts data in the URL, POST sends it in the request body. Every field that should be submitted needs a name attribute, because the name becomes the key the server receives. Forms are the main way websites become interactive rather than read-only.",
        "points": [
          "form wraps all fields and the submit button",
          "action is the URL that receives the data",
          "GET shows data in the URL; POST hides it in the body",
          "name attributes become the submitted keys",
          "Use POST for passwords and personal data"
        ],
        "code": "<form action='/submit' method='post'>\n  <label for='name'>Name:</label>\n  <input id='name' name='name' type='text'>\n  <button type='submit'>Send</button>\n</form>",
        "output": "A name field with a Send button that posts the data to /submit.",
        "exercise": "Build a feedback form with name and message fields using method='post'.",
        "mistake": "Forgetting name attributes, so the form submits but the server receives no values.",
        "interview": {
          "q": "What is the difference between GET and POST?",
          "a": "GET appends data to the URL and suits searches; POST sends it in the body and suits private or large data."
        }
      },
      {
        "title": "Form Controls",
        "definition": "Form controls are the interactive widgets inside a form: text inputs, checkboxes, radio buttons, dropdowns, textareas and buttons. Each control type suits a kind of answer, and choosing the right one makes forms faster and less error-prone, especially on mobile where type='email' or type='tel' opens the matching keyboard. Controls should always have an associated label so users and screen readers know what to enter. Grouping related controls with fieldset and legend keeps long forms understandable.",
        "points": [
          "input, select, textarea and button are core controls",
          "The right type gives the right mobile keyboard",
          "Every control needs a label",
          "fieldset and legend group related controls",
          "disabled controls cannot be edited or submitted"
        ],
        "code": "<form>\n  <label for='city'>City:</label>\n  <select id='city' name='city'>\n    <option>Delhi</option><option>Mumbai</option>\n  </select>\n  <label for='msg'>Message:</label>\n  <textarea id='msg' name='msg' rows='3'></textarea>\n</form>",
        "output": "A city dropdown and a three-line message box, each with a label.",
        "exercise": "Create a form using a dropdown, a textarea and a submit button.",
        "mistake": "Using a plain text input for everything instead of the specific control that fits the data.",
        "interview": {
          "q": "Why does the choice of form control matter?",
          "a": "The right control is easier to use, validates better, and opens the correct keyboard on mobile."
        }
      },
      {
        "title": "Input Types",
        "definition": "The type attribute of an input decides what kind of data it accepts and how it looks: text, email, password, number, date, tel, url, search, file, checkbox and radio are the most common. Specialised types bring built-in validation, such as rejecting an email without an @, and better mobile keyboards. Password inputs mask the characters as dots, and file inputs open a file picker. Choosing the precise type is free usability and free validation in one attribute.",
        "points": [
          "type='email' validates email format",
          "type='password' masks the characters",
          "type='number' and type='date' give pickers",
          "type='file' opens a file chooser",
          "Unknown types safely fall back to text"
        ],
        "code": "<input type='email' name='email' placeholder='you@example.com'>\n<input type='password' name='password'>\n<input type='date' name='dob'>\n<input type='number' name='age' min='1' max='120'>",
        "output": "An email field, a masked password field, a date picker and a number field.",
        "exercise": "Build a signup form using email, password, date and number inputs.",
        "mistake": "Using type='text' for passwords, leaving them visible on screen to anyone nearby.",
        "interview": {
          "q": "Why use type='email' instead of type='text' for emails?",
          "a": "It gives built-in format validation and an email-friendly keyboard on mobile."
        }
      },
      {
        "title": "Input Attributes",
        "definition": "Input attributes fine-tune how a field behaves: placeholder shows a hint, required makes it compulsory, value pre-fills it, and readonly or disabled control whether it can be changed. Constraints such as min, max, maxlength and pattern limit what counts as a valid answer before the form is even submitted. The autocomplete attribute helps browsers fill known details like name and email, making forms much faster. Used together, these attributes guide users to correct answers the first time.",
        "points": [
          "placeholder shows a hint, not a label",
          "required blocks empty submission",
          "min, max and maxlength set limits",
          "pattern enforces a format with regex",
          "autocomplete speeds up form filling"
        ],
        "code": "<input type='text' name='username' placeholder='Choose a username' required maxlength='15' autocomplete='username'>\n<input type='number' name='marks' min='0' max='100' value='50'>",
        "output": "A required username field limited to 15 characters and a marks field preset to 50.",
        "exercise": "Add required, placeholder and maxlength to the fields of a registration form.",
        "mistake": "Using placeholder as the only label; it disappears while typing and is poor for accessibility.",
        "interview": {
          "q": "What does the required attribute do?",
          "a": "It prevents form submission until that field has a value."
        }
      },
      {
        "title": "Labels in Forms",
        "definition": "A label element names a form control, and connecting them with the label's for attribute matching the control's id means clicking the label focuses or toggles the control. This bigger click target helps everyone, especially on touch screens, and screen readers announce the label when the field is focused. Alternatively, wrapping the control inside the label creates the same connection without for and id. Every input, select and textarea should have a visible label; placeholders are not a substitute.",
        "points": [
          "for must match the control's id",
          "Clicking the label activates the control",
          "Screen readers announce labels on focus",
          "Wrapping the input in label also works",
          "Placeholder text is not a label"
        ],
        "code": "<label for='email'>Email Address</label>\n<input id='email' name='email' type='email'>\n<label><input type='checkbox' name='news'> Subscribe to newsletter</label>",
        "output": "Clicking 'Email Address' focuses the field; clicking the checkbox text toggles it.",
        "exercise": "Add properly connected labels to every field of a login form.",
        "mistake": "Writing label text in a plain paragraph next to the input, losing the click and accessibility benefits.",
        "interview": {
          "q": "How do you connect a label to an input?",
          "a": "Set the label's for attribute to the input's id, or wrap the input inside the label."
        }
      },
      {
        "title": "Buttons in HTML",
        "definition": "The button element creates a clickable button that can contain text, icons and even images, unlike the older input type='submit' which only shows plain text. Its type attribute decides its job: submit sends the form, reset clears it, and button does nothing until JavaScript gives it an action. Inside a form, a button defaults to type='submit', which surprises many beginners when a 'Show password' button suddenly submits the form. Clear button text like 'Create Account' works better than vague words like 'Click Here'.",
        "points": [
          "button can contain text and icons",
          "type='submit' sends the form",
          "type='button' needs JavaScript to act",
          "type='reset' clears the form fields",
          "Default type inside a form is submit"
        ],
        "code": "<form>\n  <button type='submit'>Create Account</button>\n  <button type='button' onclick='alert(\"Hello!\")'>Say Hello</button>\n</form>",
        "output": "A submit button and a second button that shows an alert when clicked.",
        "exercise": "Add submit and reset buttons to a form and test both.",
        "mistake": "Forgetting type='button' on a non-submit button inside a form, causing accidental submissions.",
        "interview": {
          "q": "Why specify type on every button in a form?",
          "a": "Because the default is submit, so other buttons would send the form unexpectedly."
        }
      },
      {
        "title": "Dropdowns with Select and Option",
        "definition": "A dropdown is built with a select element containing option elements, letting users pick one value from a list without typing. Each option's value attribute is what gets submitted, while its text is what the user reads, so values can be short codes behind friendly labels. Adding selected pre-chooses an option, disabled greys one out, and the multiple attribute turns the dropdown into a multi-select list. Dropdowns save space and prevent spelling variations in data like city or course names.",
        "points": [
          "select wraps the option elements",
          "option value is submitted, text is displayed",
          "selected pre-chooses an option",
          "multiple allows choosing several options",
          "optgroup groups options under headings"
        ],
        "code": "<label for='course'>Course:</label>\n<select id='course' name='course'>\n  <option value=''>-- Choose --</option>\n  <option value='mca' selected>MCA</option>\n  <option value='bca'>BCA</option>\n</select>",
        "output": "A course dropdown with MCA already selected.",
        "exercise": "Create a dropdown of five cities with short values like 'del' for Delhi.",
        "mistake": "Forgetting value attributes and then wondering why the server receives the full display text.",
        "interview": {
          "q": "What gets submitted from a dropdown option?",
          "a": "The option's value attribute, or its text if no value is given."
        }
      },
      {
        "title": "Radio Buttons",
        "definition": "Radio buttons let the user choose exactly one option from a group, such as gender, payment method or a quiz answer. All radios in a group share the same name attribute, and selecting one automatically deselects the others. Each radio needs its own value, because that value is what the server receives for the chosen option. Wrap each radio with a label so the text is clickable, and consider pre-checking a sensible default with checked.",
        "points": [
          "One choice only from the group",
          "Same name groups the radios together",
          "Each radio has a distinct value",
          "checked pre-selects a default",
          "Labels make the text clickable"
        ],
        "code": "<p>Payment method:</p>\n<label><input type='radio' name='pay' value='upi' checked> UPI</label>\n<label><input type='radio' name='pay' value='card'> Card</label>\n<label><input type='radio' name='pay' value='cash'> Cash</label>",
        "output": "Three payment options where selecting one deselects the previous choice.",
        "exercise": "Build a quiz question with four radio options sharing one name.",
        "mistake": "Giving each radio a different name, which lets users select all of them at once.",
        "interview": {
          "q": "How does the browser know radios belong to one group?",
          "a": "They share the same name attribute."
        }
      },
      {
        "title": "Checkboxes",
        "definition": "Checkboxes let users select any number of options, including none, such as hobbies, subjects or agreeing to terms. Each checkbox is independent, and when several share a name the server receives a list of the checked values. The checked attribute pre-ticks a box, and a single checkbox is the classic way to capture consent like 'I agree to the terms'. Always pair checkboxes with labels so users can click the words, not just the tiny box.",
        "points": [
          "Any number can be selected, including zero",
          "checked pre-ticks a checkbox",
          "Shared name sends a list of values",
          "One checkbox suits agree-to-terms consent",
          "Labels enlarge the click target"
        ],
        "code": "<p>Select your subjects:</p>\n<label><input type='checkbox' name='subjects' value='dbms' checked> DBMS</label>\n<label><input type='checkbox' name='subjects' value='java'> Java</label>\n<label><input type='checkbox' name='subjects' value='os'> Operating System</label>",
        "output": "Three subject checkboxes, with DBMS already ticked, each toggleable independently.",
        "exercise": "Create a hobbies form with five checkboxes and one pre-checked.",
        "mistake": "Using checkboxes when only one answer is allowed; that is a job for radio buttons.",
        "interview": {
          "q": "When do you use checkboxes instead of radio buttons?",
          "a": "When the user may select several options, or none at all."
        }
      },
      {
        "title": "Form Validation",
        "definition": "Form validation checks that entered data is complete and correctly formatted before it is accepted, catching mistakes like an empty name or an invalid email. HTML provides built-in validation through required, type='email', min, max, maxlength and pattern, and the browser shows helpful messages automatically. Client-side validation gives instant feedback, but the server must validate again because browser checks can be bypassed. Good validation explains the problem clearly instead of just refusing to submit.",
        "points": [
          "required, type and pattern validate in the browser",
          "Built-in messages appear automatically",
          "Instant feedback improves user experience",
          "Server-side validation is still compulsory",
          "Error messages should say how to fix the problem"
        ],
        "code": "<form>\n  <label for='email'>Email:</label>\n  <input id='email' type='email' required>\n  <label for='pin'>PIN (4 digits):</label>\n  <input id='pin' pattern='[0-9]{4}' required>\n  <button type='submit'>Register</button>\n</form>",
        "output": "Submitting with a bad email or PIN shows browser error messages and blocks submission.",
        "exercise": "Add required and pattern validation to a registration form and test wrong entries.",
        "mistake": "Trusting browser validation alone for security; anyone can bypass it and send bad data to the server.",
        "interview": {
          "q": "Why validate on both client and server?",
          "a": "Client validation gives instant feedback; server validation guarantees safety because client checks can be bypassed."
        }
      },
      {
        "title": "Form Submission",
        "definition": "When a form is submitted, the browser collects every successful control's name and value, encodes them, and sends them to the action URL using the chosen method. With GET the pairs appear in the URL as a query string, which suits searches and filters that users may bookmark or share. With POST the data travels in the request body, suiting logins, registrations and anything private or large. JavaScript can intercept submission with preventDefault to validate or send data without reloading the page.",
        "points": [
          "Only named controls are submitted",
          "GET puts data in the URL query string",
          "POST puts data in the request body",
          "action decides where data is sent",
          "JavaScript can intercept with preventDefault"
        ],
        "code": "<form action='/search' method='get'>\n  <input type='search' name='q' placeholder='Search topics'>\n  <button type='submit'>Search</button>\n</form>",
        "output": "Submitting sends the browser to /search?q=your+words with the query visible in the URL.",
        "exercise": "Create a search form with GET and a login form with POST, then compare the URLs after submitting.",
        "mistake": "Using GET for a login form, which exposes the password in the URL, browser history and server logs.",
        "interview": {
          "q": "Which method should a login form use and why?",
          "a": "POST, because credentials must not appear in the URL."
        }
      }
    ]
  },
  {
    "title": "Module 6: Semantic HTML5",
    "assignment": "Rebuild a simple blog homepage using only semantic elements: header with nav, main with two article elements inside a section, an aside with related links, figures with captions, and a footer. No div for major regions.",
    "test": [
      {
        "q": "Which element holds the main unique content of a page?",
        "options": [
          "<section>",
          "<main>",
          "<div>",
          "<aside>"
        ],
        "answer": 1
      },
      {
        "q": "Which is a non-semantic element?",
        "options": [
          "<article>",
          "<header>",
          "<div>",
          "<footer>"
        ],
        "answer": 2
      },
      {
        "q": "Where does site navigation usually go semantically?",
        "options": [
          "<nav>",
          "<menu-box>",
          "<links>",
          "<aside> only"
        ],
        "answer": 0
      }
    ],
    "topics": [
      {
        "title": "Header, Footer and Navigation",
        "definition": "The header, nav and footer elements describe the standard regions of a page: header introduces the page or a section with titles and logos, nav wraps the main navigation links, and footer holds closing information such as copyright, contact details and secondary links. Using these semantic landmarks instead of generic divs helps screen-reader users jump straight to navigation or content, and helps search engines understand the page layout. A page typically has one main header and footer, although articles and sections can have their own. The nav element should contain major link groups, not every single link on the page.",
        "points": [
          "header introduces the page or a section",
          "nav wraps major navigation links",
          "footer holds copyright and closing links",
          "Landmarks help screen-reader navigation",
          "Articles can have their own header/footer"
        ],
        "code": "<header>\n  <h1>My College</h1>\n  <nav><a href='index.html'>Home</a> <a href='courses.html'>Courses</a></nav>\n</header>\n<footer><p>&copy; 2026 My College</p></footer>",
        "output": "A page header with title and nav links, and a copyright footer.",
        "exercise": "Add semantic header, nav and footer sections to a page you built earlier.",
        "mistake": "Wrapping every link in nav, or using divs with class='header' instead of the real semantic elements.",
        "interview": {
          "q": "Why use header, nav and footer instead of divs?",
          "a": "They are landmarks that assistive tools and search engines understand, improving accessibility and SEO."
        }
      },
      {
        "title": "The Main Element",
        "definition": "The main element wraps the central content of a page: the part that is unique to this page and directly related to its main topic. There should be only one visible main per page, and it should not contain repeated site-wide material like the header, navigation or footer. Screen readers offer a shortcut straight to main, letting users skip menus and start reading immediately. Placing your primary headings, articles and sections inside main makes the document outline clear and professional.",
        "points": [
          "One visible main element per page",
          "Holds content unique to this page",
          "Excludes header, nav and footer material",
          "Screen readers can jump straight to it",
          "Articles and sections live inside main"
        ],
        "code": "<body>\n  <header><h1>College News</h1></header>\n  <main>\n    <h2>Annual Fest Announced</h2>\n    <p>The fest will be held in March.</p>\n  </main>\n  <footer><p>&copy; 2026 College</p></footer>\n</body>",
        "output": "A page whose unique news content sits inside main, between header and footer.",
        "exercise": "Restructure a page so only its unique content is inside main.",
        "mistake": "Putting the site navigation and footer inside main, or using several main elements on one page.",
        "interview": {
          "q": "How many main elements should a page have?",
          "a": "Exactly one visible main containing the page's unique central content."
        }
      },
      {
        "title": "Section and Article Elements",
        "definition": "A section groups related content under a heading, such as a 'Courses' or 'Gallery' part of a page, while an article is a self-contained piece that would make sense on its own, like a blog post, news story or product card. Articles often contain their own heading, and sections can contain several articles. If the content has no heading or is only for styling, a plain div is more honest than section. Choosing between them is about meaning: independent and reusable means article, thematic grouping means section.",
        "points": [
          "section groups related content with a heading",
          "article is self-contained and reusable",
          "Blog posts and news items are articles",
          "Sections can contain multiple articles",
          "Use div when there is no semantic meaning"
        ],
        "code": "<section>\n  <h2>Latest News</h2>\n  <article>\n    <h3>Hackathon Winners</h3>\n    <p>Team Code won first prize.</p>\n  </article>\n</section>",
        "output": "A Latest News section containing one complete news article.",
        "exercise": "Build a page with a section holding two article cards, each with its own heading.",
        "mistake": "Using section as a generic styling wrapper everywhere; without a heading or theme, div is correct.",
        "interview": {
          "q": "What is the difference between section and article?",
          "a": "Section groups related content; article is an independent piece that stands alone."
        }
      },
      {
        "title": "Aside and Figure Elements",
        "definition": "The aside element holds content that is related to, but separate from, the main flow, such as a sidebar, pull quote, advertisement or list of related links. The figure element, already met with images, marks self-contained media with an optional figcaption, and as a semantic element it signals that the content could move elsewhere without breaking the article. Both elements exist to describe the role of content rather than its appearance, which is why CSS decides whether an aside actually looks like a sidebar. Using them correctly improves accessibility and makes large pages easier to maintain.",
        "points": [
          "aside is for related side content",
          "Sidebars and pull quotes suit aside",
          "figure is self-contained media with a caption",
          "Neither element has a fixed visual style",
          "CSS decides the actual layout and position"
        ],
        "code": "<article>\n  <h2>Learning HTML</h2>\n  <p>Semantic tags describe meaning.</p>\n  <aside><p>Related: CSS basics tutorial</p></aside>\n  <figure>\n    <img src='images/tags.png' alt='Diagram of semantic tags'>\n    <figcaption>Common semantic elements</figcaption>\n  </figure>\n</article>",
        "output": "An article with a related-link aside and a captioned diagram figure.",
        "exercise": "Add an aside with related links and a figure with caption to an article page.",
        "mistake": "Assuming aside automatically appears as a right sidebar; without CSS it simply stacks in the flow.",
        "interview": {
          "q": "What kind of content belongs in aside?",
          "a": "Content related to the main topic but separable from it, like sidebars and related links."
        }
      },
      {
        "title": "Semantic versus Non-Semantic Elements",
        "definition": "Semantic elements such as header, nav, main, article and footer describe the meaning of their content, while non-semantic elements like div and span say nothing about what is inside them. A page built with semantic elements has a clear outline that screen readers, search engines and other developers can understand at a glance. Non-semantic elements are still useful as neutral containers for styling and layout when no semantic element fits. The skill is choosing the most meaningful element available, and falling back to div or span only when meaning runs out.",
        "points": [
          "Semantic elements describe content meaning",
          "div and span are non-semantic containers",
          "Semantic markup aids accessibility and SEO",
          "Use div/span when no semantic tag fits",
          "Meaning first, appearance via CSS"
        ],
        "code": "<!-- Semantic -->\n<article><h2>News</h2><p>Story text.</p></article>\n<!-- Non-semantic -->\n<div class='box'><span>Styled text</span></div>",
        "output": "An article with clear meaning, and a generic styled box with no inherent meaning.",
        "exercise": "Replace three divs on a page with header, main and footer where appropriate.",
        "mistake": "Using div for everything, forcing screen-reader users to listen through the whole page linearly.",
        "interview": {
          "q": "Why prefer semantic elements over divs?",
          "a": "They communicate structure and meaning to browsers, assistive tools and search engines."
        }
      },
      {
        "title": "HTML5 Structure and Best Practices",
        "definition": "HTML5 structure combines the standard document skeleton with semantic landmarks, so a page reads as header, nav, main with sections and articles, aside and footer in a logical order. Best practices build on that structure: declare the language and charset, use one h1 with ordered headings, give images alt text, label every form control, and keep markup valid and indented. These habits are not decoration; they directly improve accessibility, search ranking and how easily another developer can maintain the page. A page that is structured well also needs far less CSS and JavaScript to behave correctly.",
        "points": [
          "Skeleton plus semantic landmarks together",
          "Declare lang and charset in every page",
          "One h1, headings in logical order",
          "Alt text and labels are compulsory habits",
          "Valid, indented markup is maintainable"
        ],
        "code": "<!DOCTYPE html>\n<html lang='en'>\n<head><meta charset='UTF-8'><title>Home</title></head>\n<body>\n  <header><h1>Site Name</h1></header>\n  <main><section><h2>Welcome</h2><p>Hello.</p></section></main>\n  <footer><p>&copy; 2026</p></footer>\n</body>\n</html>",
        "output": "A complete, semantic HTML5 page skeleton ready for real content.",
        "exercise": "Rebuild an old page using semantic landmarks and check it with an HTML validator.",
        "mistake": "Skipping lang and charset, which can cause wrong pronunciation by screen readers and garbled characters.",
        "interview": {
          "q": "Name three HTML5 best practices.",
          "a": "Declare lang and charset, use semantic landmarks with ordered headings, and label forms and images."
        }
      }
    ]
  },
  {
    "title": "Module 7: Advanced HTML",
    "assignment": "Create an advanced demo page containing an iframe embedding another page, a details/summary FAQ with three questions, elements using data attributes, complete meta tags including Open Graph, an inline SVG icon, and a canvas drawing.",
    "test": [
      {
        "q": "Which tag creates an expandable FAQ section without JavaScript?",
        "options": [
          "<expand>",
          "<details>",
          "<dropdown>",
          "<accordion>"
        ],
        "answer": 1
      },
      {
        "q": "Custom data attributes must start with:",
        "options": [
          "data-",
          "custom-",
          "x-",
          "attr-"
        ],
        "answer": 0
      },
      {
        "q": "Which meta tag controls mobile scaling?",
        "options": [
          "charset",
          "description",
          "viewport",
          "robots"
        ],
        "answer": 2
      }
    ],
    "topics": [
      {
        "title": "Iframes",
        "definition": "An iframe embeds another web page inside your page, like a window showing external content. It is used for YouTube videos, Google Maps and payment widgets. Always give it a title for accessibility and use loading lazy and sandbox attributes when embedding untrusted content.",
        "points": [
          "src holds the embedded page URL",
          "title attribute is required for accessibility",
          "sandbox restricts the embedded page",
          "Some sites block embedding with headers"
        ],
        "code": "<iframe src=\"https://www.google.com/maps?q=Delhi&output=embed\" width=\"600\" height=\"350\" title=\"Map of Delhi\" loading=\"lazy\"></iframe>",
        "output": "An interactive Google Map of Delhi displayed inside your page.",
        "exercise": "Embed a map of your city and a YouTube video on one page, both with titles and lazy loading.",
        "mistake": "Embedding a full website you do not control without sandbox, which can slow the page or create security risks.",
        "interview": {
          "q": "What is an iframe used for?",
          "a": "Embedding external content like videos, maps or widgets inside a page."
        }
      },
      {
        "title": "Details and Summary",
        "definition": "The details element creates a disclosure widget that hides extra content until the user clicks to expand it, and summary provides the always-visible clickable heading. The pair works natively in browsers without any JavaScript, making it perfect for FAQs, spoilers and 'read more' sections. Adding the open attribute shows the content expanded by default. Because the browser handles keyboard access and state announcements, details is more accessible than a hand-made show/hide div.",
        "points": [
          "summary is the visible clickable heading",
          "Content inside details starts hidden",
          "open attribute expands it by default",
          "No JavaScript needed for toggling",
          "Ideal for FAQs and spoilers"
        ],
        "code": "<details>\n  <summary>What is the course duration?</summary>\n  <p>The MCA programme runs for two years.</p>\n</details>\n<details open>\n  <summary>Admission open</summary>\n  <p>Apply before 30 June.</p>\n</details>",
        "output": "Two expandable FAQ items, the second already open.",
        "exercise": "Build an FAQ section with four details and summary pairs.",
        "mistake": "Putting the summary anywhere except as the first child of details, which breaks the toggle heading.",
        "interview": {
          "q": "How do details and summary work together?",
          "a": "Summary is the clickable title; clicking it shows or hides the rest of the details content."
        }
      },
      {
        "title": "Data attributes",
        "definition": "Data attributes let you store custom information on elements using names that start with data-, like data-price or data-user-id. JavaScript can read them through the dataset property. They keep extra data with the element without misusing class or id.",
        "points": [
          "Syntax: data-name=\"value\"",
          "Read in JS via element.dataset.name",
          "Hyphenated names become camelCase in JS",
          "Do not store sensitive data in them"
        ],
        "code": "<button data-product-id=\"101\" data-price=\"499\">Add to Cart</button>",
        "output": "A button carrying product id 101 and price 499, readable by JavaScript when clicked.",
        "exercise": "Create three product buttons each with data-id and data-price attributes, and note how JavaScript would read them.",
        "mistake": "Storing passwords or secrets in data attributes; anyone can view them in page source.",
        "interview": {
          "q": "How does JavaScript access data-price?",
          "a": "Through element.dataset.price."
        }
      },
      {
        "title": "Meta tags",
        "definition": "Meta tags in the head give information about the page to browsers and search engines. Charset sets character encoding, viewport controls mobile scaling, and description provides the summary shown in search results. Open Graph meta tags control how your page looks when shared on social media.",
        "points": [
          "charset UTF-8 should come first in head",
          "description influences search snippets",
          "viewport enables responsive design",
          "og:title/og:image control social sharing"
        ],
        "code": "<meta charset=\"UTF-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<meta name=\"description\" content=\"Learn HTML free with examples.\">\n<meta property=\"og:title\" content=\"HTML Course\">",
        "output": "Correct encoding, mobile scaling, a search description, and a proper social share title.",
        "exercise": "Write complete meta tags for a course page: charset, viewport, description, author and Open Graph title and image.",
        "mistake": "Writing a description stuffed with keywords; search engines may ignore it and show random page text instead.",
        "interview": {
          "q": "What does the meta description do?",
          "a": "It suggests the summary text search engines show under your title in results."
        }
      },
      {
        "title": "Head elements",
        "definition": "The head element contains everything about the page that is not visible content: title, meta tags, links to CSS files, favicon, and sometimes scripts. The title appears in the browser tab and search results. Keeping the head organised improves performance and SEO.",
        "points": [
          "title shows in tab and search results",
          "link rel=stylesheet connects CSS",
          "link rel=icon sets the favicon",
          "base can set a default URL for links"
        ],
        "code": "<head>\n  <title>HTML Course | ClickCodeCrack</title>\n  <link rel=\"icon\" href=\"favicon.png\">\n  <link rel=\"stylesheet\" href=\"style.css\">\n</head>",
        "output": "Tab shows the course title with a favicon, and the stylesheet is applied to the page.",
        "exercise": "Build a head section with title, favicon, stylesheet link and description meta for a portfolio page.",
        "mistake": "Placing visible headings or paragraphs inside head; browsers will move them unpredictably.",
        "interview": {
          "q": "Which head element is most important for SEO?",
          "a": "The title element, followed by the meta description."
        }
      },
      {
        "title": "SVG Basics",
        "definition": "SVG, or Scalable Vector Graphics, draws shapes such as circles, rectangles, lines and paths using XML-like markup directly inside HTML. Because the image is described mathematically, it stays perfectly sharp at every size and zoom level, and its parts can be styled with CSS and manipulated with JavaScript. SVG is the standard choice for logos, icons, charts and simple illustrations. Small SVGs can be inlined in the page, while larger ones are loaded as .svg image files.",
        "points": [
          "SVG draws shapes with markup, not pixels",
          "Scales to any size without blurring",
          "Parts can be styled with CSS",
          "Perfect for logos, icons and charts",
          "Inline SVG can be animated and scripted"
        ],
        "code": "<svg width='120' height='120'>\n  <circle cx='60' cy='60' r='50' fill='#04AA6D'></circle>\n  <text x='60' y='66' text-anchor='middle' fill='white'>SVG</text>\n</svg>",
        "output": "A green circle with the word SVG centred inside it, sharp at any zoom.",
        "exercise": "Draw a rectangle and a circle side by side using inline SVG.",
        "mistake": "Using SVG for photographs; it is for vector shapes, while photos need JPEG or WebP.",
        "interview": {
          "q": "Why does SVG never blur when enlarged?",
          "a": "It is drawn from mathematical shapes rather than fixed pixels, so it re-renders sharply at any size."
        }
      },
      {
        "title": "Canvas Basics",
        "definition": "The canvas element provides a blank drawing surface that JavaScript paints on pixel by pixel, using commands for shapes, lines, text and images. Unlike SVG, canvas has no memory of individual shapes; once drawn, only pixels remain, so animation means clearing and redrawing many times per second. This makes canvas ideal for games, data visualisations, photo editors and particle effects. Always include fallback text inside canvas for browsers or users who cannot see the drawing.",
        "points": [
          "canvas is drawn with JavaScript, not markup",
          "It stores pixels, not shape objects",
          "Great for games and animations",
          "Animation redraws the scene each frame",
          "Fallback text goes inside the element"
        ],
        "code": "<canvas id='board' width='200' height='120'>Canvas not supported.</canvas>\n<script>\n  const ctx = document.getElementById('board').getContext('2d');\n  ctx.fillStyle = '#04AA6D';\n  ctx.fillRect(20, 20, 160, 80);\n</script>",
        "output": "A green rectangle drawn by JavaScript on the canvas surface.",
        "exercise": "Draw two overlapping rectangles of different colours on a canvas.",
        "mistake": "Expecting canvas shapes to be clickable elements; you must track coordinates yourself in JavaScript.",
        "interview": {
          "q": "How is canvas different from SVG?",
          "a": "Canvas is a pixel surface painted by JavaScript; SVG is markup describing reusable shapes."
        }
      },
      {
        "title": "HTML APIs overview",
        "definition": "Modern browsers provide APIs that HTML pages can use through JavaScript. Geolocation finds the user's location with permission, localStorage saves data in the browser, and drag-and-drop, history and web workers add app-like features. HTML provides the elements; JavaScript calls these APIs.",
        "points": [
          "Geolocation: user location with permission",
          "localStorage: save data in browser",
          "Drag and Drop API for movable items",
          "History API for single-page app URLs"
        ],
        "code": "<button onclick=\"localStorage.setItem('name','Raj')\">Save Name</button>\n<p>Saved data stays even after closing the tab.</p>",
        "output": "Clicking the button stores 'Raj' in the browser's local storage.",
        "exercise": "Research one API (geolocation or localStorage) and write a small page that uses it with a button.",
        "mistake": "Assuming APIs work without user permission; geolocation and notifications require the user to allow them.",
        "interview": {
          "q": "What is localStorage used for?",
          "a": "Storing key-value data in the browser that persists after the tab or browser closes."
        }
      }
    ]
  },
  {
    "title": "Module 8: Accessibility, SEO and Best Practices",
    "assignment": "Take an earlier page and improve it: add alt text to all images, labels to all form fields, proper heading order, skip-to-content link, ARIA where needed, meta description, semantic landmarks, then validate it and fix every error.",
    "test": [
      {
        "q": "What does alt text mainly help with?",
        "options": [
          "Page speed",
          "Screen reader users",
          "Animations",
          "Database"
        ],
        "answer": 1
      },
      {
        "q": "Which attribute identifies an element's role for assistive tech?",
        "options": [
          "role",
          "type",
          "name",
          "class"
        ],
        "answer": 0
      },
      {
        "q": "Which is best for SEO heading structure?",
        "options": [
          "Many h1 tags",
          "One h1, then h2/h3 in order",
          "Only h6 tags",
          "No headings"
        ],
        "answer": 1
      }
    ],
    "topics": [
      {
        "title": "Web accessibility",
        "definition": "Web accessibility means everyone, including people with disabilities, can use your website. It includes alt text for images, labels for forms, enough colour contrast, and keyboard support. Accessible sites are also better for SEO and for users on slow connections or bright sunlight.",
        "points": [
          "Alt text for meaningful images",
          "Labels connected to form fields",
          "Sufficient colour contrast (4.5:1 for text)",
          "Do not rely on colour alone for meaning"
        ],
        "code": "<img src=\"chart.png\" alt=\"Bar chart: sales grew 20 percent in 2026\">\n<button aria-label=\"Close menu\">X</button>",
        "output": "Screen readers announce the chart meaning and the button purpose instead of just 'X'.",
        "exercise": "Audit one of your pages: add missing alt text, form labels, and check text contrast with an online checker.",
        "mistake": "Writing alt='image123.jpg' or leaving alt off entirely on informative images.",
        "interview": {
          "q": "Why does accessibility matter?",
          "a": "It lets people with disabilities use the site, is often legally required, and improves overall usability and SEO."
        }
      },
      {
        "title": "ARIA basics",
        "definition": "ARIA attributes add extra meaning for assistive technologies when plain HTML is not enough. Roles describe what an element is, aria-label gives it an accessible name, and aria-expanded reports whether a menu is open. The first rule of ARIA is: use native HTML elements first, because they already have built-in accessibility.",
        "points": [
          "Prefer native button/nav over ARIA roles",
          "aria-label names icon-only controls",
          "aria-expanded/aria-hidden report state",
          "Wrong ARIA is worse than no ARIA"
        ],
        "code": "<button aria-expanded=\"false\" aria-controls=\"menu\">Menu</button>\n<ul id=\"menu\" hidden><li><a href=\"home.html\">Home</a></li></ul>",
        "output": "A menu button that screen readers announce with its collapsed state.",
        "exercise": "Add aria-label to three icon-only buttons and aria-expanded to a collapsible menu button.",
        "mistake": "Adding role='button' to a div without keyboard support; a real button element works for free.",
        "interview": {
          "q": "What is the first rule of ARIA?",
          "a": "Do not use ARIA if a native HTML element already provides the needed semantics and behaviour."
        }
      },
      {
        "title": "Screen reader compatibility",
        "definition": "Screen readers read page content aloud for blind users, navigating by headings, landmarks and links. Semantic HTML, descriptive link text, alt text and proper labels make this work well. Avoid 'click here' links and images of text, which screen readers cannot interpret.",
        "points": [
          "Use semantic landmarks: nav, main, footer",
          "Link text must make sense out of context",
          "Headings create a navigable outline",
          "Hide decorative images with alt=\"\""
        ],
        "code": "<a href=\"syllabus.pdf\">Download the MCA syllabus (PDF)</a>\n<img src=\"decoration.png\" alt=\"\">",
        "output": "The link purpose is clear when read aloud; the decorative image is skipped silently.",
        "exercise": "Rewrite five vague links like 'click here' into descriptive links, and mark decorative images with empty alt.",
        "mistake": "Using images containing important text with no alt, so the information is completely lost to blind users.",
        "interview": {
          "q": "How do screen reader users navigate a page?",
          "a": "Mainly by headings, landmarks, links and form controls, jumping between them with shortcut keys."
        }
      },
      {
        "title": "SEO-friendly HTML",
        "definition": "SEO-friendly HTML helps search engines understand and rank your page. Use one descriptive h1, a unique title and meta description, semantic structure, alt text, and clean URLs. Fast loading and mobile-friendly design also matter because search engines reward good user experience.",
        "points": [
          "Unique title and meta description per page",
          "One h1 with the main keyword topic",
          "Descriptive alt text and file names",
          "Internal links with meaningful anchor text"
        ],
        "code": "<title>Learn HTML Free - Beginner Course with Examples</title>\n<meta name=\"description\" content=\"Master HTML step by step with simple examples, exercises and projects.\">\n<h1>Learn HTML from Scratch</h1>",
        "output": "Search engines see a clear title, description and main heading about learning HTML.",
        "exercise": "Write title, meta description and h1 for three pages of a course website, each unique and descriptive.",
        "mistake": "Keyword stuffing titles and headings, which search engines penalise and users find unreadable.",
        "interview": {
          "q": "Name three on-page SEO elements in HTML.",
          "a": "Title tag, meta description, heading structure (also alt text and internal links)."
        }
      },
      {
        "title": "Keyboard navigation",
        "definition": "Many users navigate with only a keyboard, pressing Tab to move between links, buttons and fields. Interactive elements must be focusable, focus must be visible, and tab order should follow the visual order. Never remove focus outlines without replacing them with a clear alternative.",
        "points": [
          "Tab moves forward, Shift+Tab backward",
          "Use real links/buttons so they are focusable",
          "Keep a visible focus outline",
          "tabindex=0 adds focus; avoid positive values"
        ],
        "code": "<a href=\"#main\" class=\"skip-link\">Skip to main content</a>\n<main id=\"main\" tabindex=\"-1\"><h1>Welcome</h1></main>",
        "output": "Keyboard users can jump straight to the main content instead of tabbing through the whole menu.",
        "exercise": "Unplug your mouse mentally: tab through your page, note where focus disappears, and fix those elements.",
        "mistake": "Making clickable divs that keyboard users can never reach or activate.",
        "interview": {
          "q": "Why should you not remove focus outlines?",
          "a": "Keyboard users need the outline to see where they are on the page; removing it makes navigation impossible."
        }
      },
      {
        "title": "Clean and Maintainable Code",
        "definition": "Clean HTML is code that another person, or you after six months, can read and change safely: consistent indentation shows nesting, elements are chosen for meaning, class names describe purpose, and comments mark major sections. Maintainable code avoids deep unnecessary nesting, repeated inline styles and mystery abbreviations that only the author understands. Validation and formatting tools can enforce much of this automatically. Clean structure also makes CSS simpler, because predictable markup needs fewer override hacks.",
        "points": [
          "Indent consistently to show nesting",
          "Choose elements and names by meaning",
          "Comment major sections, not every line",
          "Avoid deep, pointless nesting",
          "Validate and format code regularly"
        ],
        "code": "<!-- Product card -->\n<article class='product-card'>\n  <h3 class='product-title'>Wireless Mouse</h3>\n  <p class='product-price'>Rs. 799</p>\n  <button class='btn-buy'>Buy Now</button>\n</article>",
        "output": "A readable, self-explaining product card component.",
        "exercise": "Reformat a messy page with consistent indentation and meaningful class names.",
        "mistake": "Naming classes after appearance like .red-big, which become lies when the design changes.",
        "interview": {
          "q": "What makes HTML maintainable?",
          "a": "Meaningful elements and names, consistent formatting, and structure that others can follow."
        }
      },
      {
        "title": "HTML validation",
        "definition": "Validation checks your HTML against official rules and reports errors like unclosed tags, wrong nesting or missing alt attributes. The free W3C validator at validator.w3.org does this for any page or file. Valid code behaves consistently across browsers and is easier to maintain.",
        "points": [
          "Use validator.w3.org to check pages",
          "Fix unclosed and mis-nested tags",
          "Browsers hide errors, validators reveal them",
          "Valid HTML improves accessibility and SEO"
        ],
        "code": "<!-- Invalid: unclosed tag -->\n<p>Hello <strong>world</p>\n<!-- Valid -->\n<p>Hello <strong>world</strong></p>",
        "output": "The validator flags the first line's nesting error; the corrected version passes.",
        "exercise": "Paste one of your pages into the W3C validator, list the errors, fix them, and re-validate until clean.",
        "mistake": "Assuming 'it looks fine in my browser' means the code is correct; browsers silently repair many errors differently.",
        "interview": {
          "q": "Why validate HTML if browsers display it anyway?",
          "a": "Different browsers repair errors differently, causing layout bugs; validation ensures predictable behaviour."
        }
      }
    ]
  },
  {
    "title": "Module 9: Professional Projects and Practical Work",
    "assignment": "Complete any two projects from this module fully: build all sections, validate the HTML with the W3C validator, check keyboard navigation and alt text, and publish the files in one project folder with a clear file structure.",
    "test": [
      {
        "q": "Which sections does a portfolio homepage usually need?",
        "options": [
          "Only a photo",
          "About, skills, projects and contact",
          "Only a login form",
          "Only a table"
        ],
        "answer": 1
      },
      {
        "q": "For a login form, which method should be used?",
        "options": [
          "GET",
          "POST",
          "PUT in URL",
          "No method"
        ],
        "answer": 1
      },
      {
        "q": "In a multi-page site, what should stay consistent on every page?",
        "options": [
          "Header, nav and footer",
          "Random titles",
          "Different menus",
          "Broken links"
        ],
        "answer": 0
      }
    ],
    "topics": [
      {
        "title": "Personal portfolio website",
        "definition": "Build a one-page portfolio that presents you professionally. Sections: header with your name and nav, about section with photo, skills list, projects section with figure cards, and a contact section with email and social links, ending with a footer.",
        "points": [
          "Header: name, role, navigation",
          "About: photo, short bio, goal",
          "Skills and projects with descriptions",
          "Contact: email, GitHub, LinkedIn links"
        ],
        "code": "<!DOCTYPE html>\n<html lang=\"en\">\n<head><meta charset=\"UTF-8\"><title>Your Name - Portfolio</title></head>\n<body>\n<header><h1>Your Name</h1><nav><a href=\"#about\">About</a> <a href=\"#projects\">Projects</a> <a href=\"#contact\">Contact</a></nav></header>\n<main>\n<section id=\"about\"><h2>About Me</h2><p>Write your bio.</p></section>\n<section id=\"projects\"><h2>Projects</h2></section>\n<section id=\"contact\"><h2>Contact</h2></section>\n</main>\n<footer><p>&copy; 2026 Your Name</p></footer>\n</body>\n</html>",
        "output": "A structured portfolio skeleton with about, projects and contact sections ready to fill.",
        "exercise": "Build steps: 1) Fill the about section with photo and bio. 2) Add a skills list. 3) Add three project figures with captions and links. 4) Add contact links and validate the page.",
        "mistake": "Listing skills with no projects to prove them; always show real work with links.",
        "interview": {
          "q": "What makes a portfolio effective?",
          "a": "Clear identity, proof of skills through projects, and an easy way to contact you."
        }
      },
      {
        "title": "Registration Form Project",
        "definition": "A registration form project combines everything about forms into a realistic signup page collecting name, email, password, date of birth, gender, course and agreement to terms. Each field uses the correct input type, a connected label, and validation such as required and minlength so bad data is caught early. Grouping fields with fieldset and legend, for example personal details versus account details, keeps a long form friendly. The finished project demonstrates semantic structure, validation and accessibility working together.",
        "points": [
          "Use correct input types for every field",
          "Connect every label with for and id",
          "Validate with required, pattern and minlength",
          "Group fields with fieldset and legend",
          "End with a clear submit button"
        ],
        "code": "<form action='/register' method='post'>\n  <fieldset>\n    <legend>Account Details</legend>\n    <label for='email'>Email</label>\n    <input id='email' name='email' type='email' required>\n    <label for='pass'>Password</label>\n    <input id='pass' name='password' type='password' required minlength='8'>\n  </fieldset>\n  <label><input type='checkbox' required> I agree to the terms</label>\n  <button type='submit'>Register</button>\n</form>",
        "output": "A grouped registration form with validated email and password fields.",
        "exercise": "Extend the example with name, date of birth, gender radios and a course dropdown.",
        "mistake": "Sending registration data with GET, exposing the password in the URL; always use POST.",
        "interview": {
          "q": "What makes a registration form professional?",
          "a": "Correct input types, labels, validation, grouping and POST submission working together."
        }
      },
      {
        "title": "Login Form Project",
        "definition": "A login form project is a focused page with just email or username, password, a remember-me checkbox and a submit button, plus links to register and forgot-password pages. Autocomplete attributes, autocomplete='username' and autocomplete='current-password', let password managers fill credentials safely and quickly. The form must submit with POST over HTTPS so credentials stay private. Small touches, such as a show-password toggle added with JavaScript and clear error messages, separate a polished login from a bare one.",
        "points": [
          "Keep login forms short and focused",
          "autocomplete helps password managers",
          "Always POST over HTTPS",
          "Add forgot-password and register links",
          "Clear errors, without revealing which field failed"
        ],
        "code": "<form action='/login' method='post'>\n  <label for='user'>Username</label>\n  <input id='user' name='username' autocomplete='username' required>\n  <label for='pass'>Password</label>\n  <input id='pass' name='password' type='password' autocomplete='current-password' required>\n  <label><input type='checkbox' name='remember'> Remember me</label>\n  <button type='submit'>Login</button>\n  <a href='forgot.html'>Forgot password?</a>\n</form>",
        "output": "A compact login form with remember-me option and a forgot-password link.",
        "exercise": "Build the login page and link it to your registration page and back.",
        "mistake": "Telling attackers whether the username or the password was wrong; use one generic error message.",
        "interview": {
          "q": "Why add autocomplete attributes to a login form?",
          "a": "They let browsers and password managers fill credentials correctly and securely."
        }
      },
      {
        "title": "College website structure",
        "definition": "Build the structure of a college website homepage. Sections: top header with logo and nav (Home, Courses, Faculty, Gallery, Contact), hero section with a welcome heading and image, about section, courses section with a table or list, notice board aside, and footer with address.",
        "points": [
          "Header with logo and five nav links",
          "Hero: welcome message and campus image",
          "Courses list and notice board aside",
          "Footer: address, phone, email"
        ],
        "code": "<header><h1>ABC College</h1><nav><a href=\"index.html\">Home</a> <a href=\"courses.html\">Courses</a> <a href=\"contact.html\">Contact</a></nav></header>\n<main>\n<section><h2>Welcome to ABC College</h2><img src=\"campus.jpg\" alt=\"Main campus building\"></section>\n<section><h2>Our Courses</h2><ul><li>MCA</li><li>BCA</li><li>B.Tech</li></ul></section>\n<aside><h2>Notice Board</h2><p>Admissions open.</p></aside>\n</main>\n<footer><address>College Road, City</address></footer>",
        "output": "A college homepage skeleton with header, welcome, courses, notices and footer address.",
        "exercise": "Build steps: 1) Add faculty and gallery links to nav. 2) Create a courses table with duration and fees. 3) Add three notices with dates. 4) Add contact details in the footer.",
        "mistake": "Putting the notice board and courses as plain paragraphs with no headings, making the page hard to scan.",
        "interview": {
          "q": "Which semantic tags structure a college homepage?",
          "a": "header and nav for the top, main with sections for content, aside for notices, and footer for contact info."
        }
      },
      {
        "title": "Product landing page",
        "definition": "Build a landing page that sells one product. Sections: header with product name, hero with headline, product image and call-to-action button, features list, price section, customer reviews as blockquotes, FAQ using details, and a footer.",
        "points": [
          "Hero: headline, image, buy button",
          "Features as a clear list",
          "Price and offer highlighted",
          "Reviews and FAQ build trust"
        ],
        "code": "<header><h1>SmartWatch Pro</h1></header>\n<main>\n<section><h2>Track Your Health, Every Day</h2>\n<img src=\"watch.jpg\" alt=\"SmartWatch Pro with black strap\">\n<p>Only <strong>&#8377;2,999</strong></p>\n<a href=\"#buy\">Buy Now</a></section>\n<section><h2>Features</h2><ul><li>Heart-rate tracking</li><li>7-day battery</li></ul></section>\n</main>",
        "output": "A product hero with image, price and buy link, followed by a features list.",
        "exercise": "Build steps: 1) Add three more features. 2) Add two customer reviews in blockquotes. 3) Add an FAQ with details/summary. 4) Add a buy section with an order form.",
        "mistake": "Hiding the price and buy button far down the page; visitors should see them immediately.",
        "interview": {
          "q": "What is a call to action on a landing page?",
          "a": "A prominent button or link, like Buy Now, that guides visitors to the main goal of the page."
        }
      },
      {
        "title": "Resume webpage",
        "definition": "Build your resume as a web page. Sections: header with name, role and contact links, summary paragraph, education table, skills list, projects or experience section, and achievements list. Keep it clean, printable and easy to scan in 30 seconds.",
        "points": [
          "Header: name, role, email, phone, links",
          "Education in a proper table",
          "Skills grouped logically",
          "Projects with one-line impact each"
        ],
        "code": "<header><h1>Your Name</h1><p>Web Developer</p>\n<p><a href=\"mailto:you@example.com\">you@example.com</a></p></header>\n<main>\n<section><h2>Education</h2>\n<table><tr><th>Course</th><th>College</th><th>Year</th></tr>\n<tr><td>MCA</td><td>ABC College</td><td>2028</td></tr></table></section>\n<section><h2>Skills</h2><ul><li>HTML</li><li>CSS</li></ul></section>\n</main>",
        "output": "A resume skeleton with contact header, education table and skills list.",
        "exercise": "Build steps: 1) Fill in your real education rows. 2) Add skills, projects and achievements sections. 3) Add GitHub and LinkedIn links. 4) Validate and check heading order.",
        "mistake": "Writing long paragraphs about yourself instead of short, scannable points with measurable results.",
        "interview": {
          "q": "Why build a resume as a webpage?",
          "a": "It is easy to share by link, can include clickable project links, and itself demonstrates web skills."
        }
      },
      {
        "title": "Multi-page website",
        "definition": "Build a complete website with separate pages: index.html, about.html, services.html, gallery.html and contact.html, all sharing the same header, nav and footer. Use relative links between pages, unique title and h1 per page, and organise images in an images folder.",
        "points": [
          "Consistent header, nav and footer everywhere",
          "Unique title and h1 on each page",
          "Relative links between pages",
          "Organised folders: pages, images, css"
        ],
        "code": "<!-- Same on every page -->\n<header><h1>My Business</h1>\n<nav><a href=\"index.html\">Home</a> <a href=\"about.html\">About</a> <a href=\"services.html\">Services</a> <a href=\"contact.html\">Contact</a></nav></header>\n<main><h2>Page-specific content here</h2></main>\n<footer><p>&copy; 2026 My Business</p></footer>",
        "output": "A reusable page frame; only the main content and title change per page.",
        "exercise": "Build steps: 1) Create all five pages from the frame. 2) Write unique content for each. 3) Test every nav link on every page. 4) Validate each page and fix errors.",
        "mistake": "Copying the header but forgetting to update a link, leaving broken or wrong navigation on some pages.",
        "interview": {
          "q": "How do you keep navigation consistent across pages?",
          "a": "Reuse the same header/nav/footer markup on every page and test all links; larger sites use templates or components."
        }
      }
    ]
  }
];
