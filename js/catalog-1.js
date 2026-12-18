/* ClickCodeCrack extra catalog 1 - original concise tutorial notes. */
window.CCC_EXTRA_1 = [
 {
  "id": "jquery",
  "name": "jQuery",
  "icon": "jQ",
  "color": "#0769ad",
  "desc": "Write shorter JavaScript for selecting elements, handling events, animating pages and calling servers.",
  "topics": [
   {
    "title": "What jQuery Is and How to Add It",
    "definition": "jQuery is a JavaScript library that wraps common browser tasks in a short, consistent syntax. Instead of writing long document methods, you select elements with $() and chain actions on the result. It is still useful in older projects, WordPress themes and quick prototypes.",
    "points": [
     "$ is the main jQuery function",
     "Load the library before your own script",
     "$(function(){ }) runs code after the DOM is ready",
     "A jQuery object is not a plain DOM element"
    ],
    "code": "<script src=\"https://code.jquery.com/jquery-3.7.1.min.js\"></script>\n<script>\n$(function(){ $(\"#msg\").text(\"Ready!\"); });\n</script>\n<p id=\"msg\"></p>",
    "output": "The paragraph shows: Ready!",
    "exercise": "Add jQuery to a page and change a heading text when the page loads.",
    "mistake": "Placing your script before the library, so $ is undefined.",
    "interview": {
     "q": "Why was jQuery created?",
     "a": "Browsers once behaved differently; jQuery gave one simple API for DOM work, events and AJAX across them."
    }
   },
   {
    "title": "Selectors: Finding Elements",
    "definition": "Selectors describe which elements you want, using CSS-like patterns. An id selector finds one element, a class selector finds many, and filters such as :first or :even narrow the set further. Every action you chain applies to all matched elements at once.",
    "points": [
     "$('#id') selects by id, $('.cls') by class",
     "$('p.intro') combines tag and class",
     "$('li:first') and $('li:eq(2)') pick by position",
     ".length tells how many elements matched"
    ],
    "code": "$(\".item\").css(\"color\",\"green\");\n$(\"#total\").text($(\".item\").length + \" items\");",
    "output": "All .item elements turn green and the count is displayed.",
    "exercise": "Select every even table row and give it a light background.",
    "mistake": "Using $('#box') when several elements share that id; ids must be unique.",
    "interview": {
     "q": "How do you select all checked checkboxes?",
     "a": "Use $('input:checked'), optionally scoped like $('#form input:checked')."
    }
   },
   {
    "title": "Changing Content, Attributes and Classes",
    "definition": "jQuery methods read or write depending on whether you pass a value: .text() reads, .text('Hi') writes. You can swap HTML, set attributes, toggle classes and adjust CSS without touching each element manually. Chaining keeps related changes in one readable line.",
    "points": [
     ".text() is safe for plain text, .html() inserts markup",
     ".attr('src', url) changes an attribute",
     ".addClass(), .removeClass(), .toggleClass() manage classes",
     ".css('font-size','20px') sets inline style"
    ],
    "code": "$(\"#title\").text(\"New Title\").addClass(\"highlight\");\n$(\"img\").attr(\"alt\",\"Team photo\");",
    "output": "Title text changes, gains the highlight style, image alt is set.",
    "exercise": "Make a button that toggles a 'dark' class on the body.",
    "mistake": "Using .html(userInput) with untrusted text, which can inject scripts (XSS).",
    "interview": {
     "q": "Difference between .text() and .html()?",
     "a": ".text() treats content as plain text; .html() parses it as HTML markup."
    }
   },
   {
    "title": "Events: Clicks, Keys and Delegation",
    "definition": "Event methods attach behaviour to user actions such as clicks, typing or form submission. Delegation with .on() on a parent also covers elements added later, which direct binding misses. Inside the handler, $(this) refers to the element that triggered the event.",
    "points": [
     ".click(fn) is shorthand for .on('click', fn)",
     "$(this) wraps the clicked element",
     "event.preventDefault() stops links and form submits",
     "Delegate: $('#list').on('click','li',fn)"
    ],
    "code": "$(\"#list\").on(\"click\",\"li\",function(){\n  $(this).toggleClass(\"done\");\n});",
    "output": "Clicking any list item, even newly added ones, toggles its done style.",
    "exercise": "Add a keyup handler that shows how many characters were typed.",
    "mistake": "Binding clicks to elements that do not exist yet, so nothing happens.",
    "interview": {
     "q": "What is event delegation?",
     "a": "Listening on a parent and using bubbling to handle events from current and future children."
    }
   },
   {
    "title": "Effects and Animation",
    "definition": "Built-in effects hide, show, fade and slide elements with smooth timing. .animate() moves numeric CSS properties such as width or opacity over a duration. Effects queue up, so .stop() is useful before starting a new animation on hover.",
    "points": [
     ".hide(), .show(), .toggle() change display",
     ".fadeIn()/.fadeOut() animate opacity",
     ".slideDown()/.slideUp() animate height",
     "Callbacks run after the animation finishes"
    ],
    "code": "$(\"#panel\").slideToggle(400);\n$(\"#box\").animate({left:\"200px\",opacity:0.5},600);",
    "output": "Panel slides open or closed; box moves right while fading.",
    "exercise": "Fade a message out after 2 seconds using delay and fadeOut.",
    "mistake": "Animating colours with plain jQuery; core animate only handles numeric values.",
    "interview": {
     "q": "How do you run code after an animation ends?",
     "a": "Pass a callback function as the last argument, or use .promise().done()."
    }
   },
   {
    "title": "Traversing the DOM Tree",
    "definition": "Traversal moves from a selected element to its relatives: parent, children, siblings or closest ancestor matching a selector. This is how a delete button finds the row it belongs to without hard-coded ids. .find() searches downward inside an element.",
    "points": [
     ".parent() and .parents() go upward",
     ".children() and .find() go downward",
     ".siblings(), .next(), .prev() move sideways",
     ".closest('.card') finds the nearest matching ancestor"
    ],
    "code": "$(\".del\").click(function(){\n  $(this).closest(\"tr\").remove();\n});",
    "output": "Clicking a row's delete button removes that whole row.",
    "exercise": "From a clicked button, highlight its parent card's heading.",
    "mistake": "Using .parent() repeatedly instead of .closest(), which breaks when markup changes.",
    "interview": {
     "q": "Difference between .children() and .find()?",
     "a": ".children() checks only direct children; .find() searches all descendants."
    }
   },
   {
    "title": "jQuery AJAX: Loading Data Without Refresh",
    "definition": "jQuery AJAX methods fetch server data in the background and update part of the page. $.getJSON is a shortcut for JSON APIs, while $.ajax gives full control over method, headers and error handling. Responses arrive asynchronously, so update the page inside the success callback.",
    "points": [
     "$.get(url, fn) fetches data",
     "$.post(url, data, fn) sends form-like data",
     ".done(), .fail() handle success and errors",
     "Same-origin rules and CORS still apply"
    ],
    "code": "$.getJSON(\"/api/users\", function(users){\n  users.forEach(u => $(\"#list\").append(\"<li>\"+u.name+\"</li>\"));\n}).fail(() => $(\"#list\").text(\"Load failed\"));",
    "output": "User names appear in the list, or an error message if the request fails.",
    "exercise": "Load a product list from a JSON file and render each name and price.",
    "mistake": "Reading the response outside the callback, before it has arrived.",
    "interview": {
     "q": "What does $.ajax return?",
     "a": "A jqXHR object that behaves like a promise, supporting .done() and .fail()."
    }
   }
  ]
 },
 {
  "id": "xml",
  "name": "XML",
  "icon": "</>",
  "color": "#e07b39",
  "desc": "Store and exchange structured data with custom tags that both humans and programs can read.",
  "topics": [
   {
    "title": "What XML Is and Where It Is Used",
    "definition": "XML (Extensible Markup Language) describes data with tags you invent for your own domain, unlike HTML's fixed tags. It appears in configuration files, RSS feeds, office documents, SOAP services and data exchange between systems. XML carries data; it does not display it by itself.",
    "points": [
     "Tags describe meaning, not appearance",
     "You define your own element names",
     "XML is text, so it works across platforms",
     "A parser reads XML into a tree structure"
    ],
    "code": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<student>\n  <name>Asha</name>\n  <course>MCA</course>\n</student>",
    "output": "A structured record of one student with name and course.",
    "exercise": "Write XML for a book with title, author, price and year.",
    "mistake": "Expecting XML to style itself; you need CSS or XSLT for display.",
    "interview": {
     "q": "How is XML different from HTML?",
     "a": "HTML uses fixed tags for display; XML uses custom tags purely to structure data."
    }
   },
   {
    "title": "XML Syntax Rules: Well-Formed Documents",
    "definition": "A well-formed XML document follows strict grammar: one root element, properly nested tags, quoted attributes and case-sensitive names. Browsers and parsers reject documents that break these rules instead of guessing. Special characters such as & and < must be written as entities.",
    "points": [
     "Exactly one root element",
     "Every opening tag needs a closing tag",
     "Attribute values must be quoted",
     "Use &amp; &lt; &gt; for special characters"
    ],
    "code": "<note priority=\"high\">\n  <to>Team</to>\n  <text>Tom &amp; Jerry &lt;3</text>\n</note>",
    "output": "A valid note; the text reads: Tom & Jerry <3",
    "exercise": "Fix a broken snippet: unclosed tag, unquoted attribute, raw ampersand.",
    "mistake": "Writing <br> without closing it; XML needs <br/> or </br>.",
    "interview": {
     "q": "What does well-formed mean?",
     "a": "The document obeys XML syntax rules so a parser can read it without errors."
    }
   },
   {
    "title": "Elements vs Attributes",
    "definition": "Data can live as element text or as attribute values on a tag. Elements suit values that may repeat, grow or contain structure; attributes suit short metadata like ids and units. Choosing consistently makes documents easier to query and extend later.",
    "points": [
     "Elements can nest and repeat",
     "Attributes cannot repeat on one element",
     "Attributes hold simple strings only",
     "Keep main data in elements, metadata in attributes"
    ],
    "code": "<product id=\"P101\" currency=\"INR\">\n  <name>Keyboard</name>\n  <price>1499</price>\n</product>",
    "output": "Product P101, Keyboard, priced 1499 INR.",
    "exercise": "Rewrite a person record two ways and decide which fields suit attributes.",
    "mistake": "Storing long paragraphs in attributes, where line breaks and structure are lost.",
    "interview": {
     "q": "When should you prefer an element over an attribute?",
     "a": "When the value may repeat, needs structure, or may gain children later."
    }
   },
   {
    "title": "Namespaces: Avoiding Name Clashes",
    "definition": "Namespaces let two vocabularies use the same tag name without confusion by tying prefixes to unique URIs. A prefix like xsl: marks elements belonging to that vocabulary. The URI is an identifier, not necessarily a page that must load.",
    "points": [
     "xmlns:prefix=\"URI\" declares a namespace",
     "Prefixes qualify element and attribute names",
     "A default xmlns applies to unprefixed elements",
     "Same local name can exist in two namespaces"
    ],
    "code": "<root xmlns:h=\"http://example.com/html\"\n      xmlns:f=\"http://example.com/furniture\">\n  <h:table><h:tr/></h:table>\n  <f:table><f:name>Desk</f:name></f:table>\n</root>",
    "output": "Two different table meanings coexist without clashing.",
    "exercise": "Create a document mixing book and library namespaces with a shared title tag.",
    "mistake": "Thinking the namespace URI must be a working website.",
    "interview": {
     "q": "Why are XML namespaces needed?",
     "a": "To combine vocabularies from different sources while keeping identical names distinct."
    }
   },
   {
    "title": "DTD: Defining Allowed Structure",
    "definition": "A Document Type Definition lists which elements and attributes a document may contain and in what order. Parsers can validate against the DTD and reject documents that break the contract. DTDs are old and simple, but they cannot express data types like numbers or dates.",
    "points": [
     "<!ELEMENT> declares element content",
     "<!ATTLIST> declares attributes",
     "Symbols: + one or more, * zero or more, ? optional",
     "Internal DTD sits inside DOCTYPE"
    ],
    "code": "<!DOCTYPE note [\n  <!ELEMENT note (to, text)>\n  <!ELEMENT to (#PCDATA)>\n  <!ELEMENT text (#PCDATA)>\n]>\n<note><to>Team</to><text>Hello</text></note>",
    "output": "The note validates because it has to then text, in order.",
    "exercise": "Write a DTD for a library where book repeats and price is optional.",
    "mistake": "Confusing well-formed with valid: valid also matches a DTD or schema.",
    "interview": {
     "q": "What is #PCDATA?",
     "a": "Parsed character data: ordinary text content inside an element."
    }
   },
   {
    "title": "XML Schema (XSD): Typed Validation",
    "definition": "XML Schema is the modern successor to DTD, written in XML itself. It supports data types such as integer, date and decimal, plus ranges, patterns and occurrence limits. Enterprises use XSD to guarantee that exchanged documents match an agreed contract.",
    "points": [
     "xs:element declares elements with types",
     "xs:complexType groups child elements",
     "minOccurs/maxOccurs control repetition",
     "Facets restrict values, e.g. minInclusive"
    ],
    "code": "<xs:element name=\"age\">\n  <xs:simpleType>\n    <xs:restriction base=\"xs:integer\">\n      <xs:minInclusive value=\"0\"/>\n      <xs:maxInclusive value=\"120\"/>\n    </xs:restriction>\n  </xs:simpleType>\n</xs:element>",
    "output": "Age must be a whole number between 0 and 120.",
    "exercise": "Write an XSD type for a price that cannot be negative.",
    "mistake": "Using DTD when you need numeric or date checking.",
    "interview": {
     "q": "How is XSD better than DTD?",
     "a": "XSD supports data types, namespaces and richer constraints, and is itself XML."
    }
   },
   {
    "title": "XPath and XSLT: Querying and Transforming",
    "definition": "XPath is a path language for selecting nodes inside an XML tree, similar to file paths. XSLT uses templates to transform XML into HTML, text or another XML format. Together they power report generation and feed conversion without custom code.",
    "points": [
     "/bookstore/book selects child elements",
     "//title finds title anywhere",
     "[@lang='en'] filters by attribute",
     "xsl:template matches nodes to output"
    ],
    "code": "<!-- XPath: /library/book[price<500]/title -->\n<xsl:template match=\"book\">\n  <li><xsl:value-of select=\"title\"/></li>\n</xsl:template>",
    "output": "Titles of books under 500 are listed as HTML items.",
    "exercise": "Write XPath for all students in MCA with marks above 80.",
    "mistake": "Using // everywhere, which is slow and matches more than intended.",
    "interview": {
     "q": "What does // mean in XPath?",
     "a": "Select matching descendants at any depth, not only direct children."
    }
   }
  ]
 },
 {
  "id": "angular",
  "name": "Angular",
  "icon": "A",
  "color": "#dd0031",
  "desc": "Build large, structured web apps with components, TypeScript and a complete framework toolkit.",
  "topics": [
   {
    "title": "Angular Overview and Project Setup",
    "definition": "Angular is a full framework from Google for building single-page applications in TypeScript. The Angular CLI scaffolds projects, generates code and builds optimised bundles. Unlike a small library, Angular includes routing, forms and HTTP support out of the box.",
    "points": [
     "Install Node.js, then the Angular CLI",
     "ng new creates a project, ng serve runs it",
     "Apps are built from components",
     "TypeScript adds types to JavaScript"
    ],
    "code": "npm install -g @angular/cli\nng new my-app\ncd my-app && ng serve",
    "output": "Dev server runs, usually at http://localhost:4200/.",
    "exercise": "Create a new Angular app and change the home page heading.",
    "mistake": "Editing generated files in node_modules instead of src/.",
    "interview": {
     "q": "How is Angular different from AngularJS?",
     "a": "Angular is a complete TypeScript rewrite; AngularJS was the older JavaScript framework."
    }
   },
   {
    "title": "Components: Template, Class and Styles",
    "definition": "A component is a reusable piece of screen made of a TypeScript class, an HTML template and scoped CSS. The @Component decorator gives it a selector tag you can place in other templates. Data in the class is shown in the template through binding.",
    "points": [
     "selector defines the custom tag name",
     "template/templateUrl holds the HTML",
     "styleUrls holds component-only CSS",
     "ng generate component creates the files"
    ],
    "code": "@Component({\n  selector: \"app-hello\",\n  template: \"<h2>Hello {{ name }}</h2>\",\n  styles: [\"h2 { color: teal; }\"]\n})\nexport class HelloComponent { name = \"Asha\"; }",
    "output": "Using <app-hello> displays: Hello Asha in teal.",
    "exercise": "Build a profile-card component showing name, role and city.",
    "mistake": "Putting business logic in the template instead of the class.",
    "interview": {
     "q": "What are the three parts of a component?",
     "a": "The class for logic, the template for view, and styles for appearance."
    }
   },
   {
    "title": "Data Binding and Event Handling",
    "definition": "Binding connects class data to the template in both directions. Interpolation {{ }} displays values, property binding [src] sets element properties, and event binding (click) reacts to users. Two-way binding [(ngModel)] keeps an input and a variable in sync.",
    "points": [
     "{{ value }} shows data as text",
     "[property] passes data into elements",
     "(event) listens, e.g. (click)=\"save()\"",
     "[(ngModel)] needs FormsModule imported"
    ],
    "code": "<input [(ngModel)]=\"city\" placeholder=\"City\">\n<p>You live in {{ city }}</p>\n<button (click)=\"city=''\">Clear</button>",
    "output": "Typing updates the sentence live; Clear empties the input.",
    "exercise": "Make a counter with increment and reset buttons.",
    "mistake": "Forgetting FormsModule, so ngModel throws an error.",
    "interview": {
     "q": "What is the banana-in-a-box syntax?",
     "a": "[( )] combines property and event binding for two-way data flow."
    }
   },
   {
    "title": "Directives and Pipes",
    "definition": "Directives change how elements appear or behave: *ngIf shows conditionally and *ngFor repeats lists. Pipes transform displayed values, such as dates, currency or uppercase, without changing the underlying data. You can also write custom directives and pipes.",
    "points": [
     "*ngIf removes elements from the DOM",
     "*ngFor repeats an element per item",
     "Pipes use the | symbol: {{ price | currency }}",
     "Built-in pipes: date, uppercase, percent, json"
    ],
    "code": "<li *ngFor=\"let p of products\">\n  {{ p.name }} - {{ p.price | currency:\"INR\" }}\n</li>\n<p *ngIf=\"products.length===0\">No products</p>",
    "output": "Each product lists with a rupee-formatted price, or an empty message.",
    "exercise": "Show a student list with marks formatted and a topper badge via ngIf.",
    "mistake": "Using *ngIf and *ngFor on the same element; wrap one in ng-container.",
    "interview": {
     "q": "Difference between structural and attribute directives?",
     "a": "Structural ones add/remove DOM nodes; attribute ones change appearance or behaviour."
    }
   },
   {
    "title": "Services and Dependency Injection",
    "definition": "Services hold shared logic such as data fetching, so components stay focused on the screen. Angular's dependency injection creates one service instance and hands it to any component that asks in its constructor. This makes code reusable and easier to test with fakes.",
    "points": [
     "@Injectable({providedIn:'root'}) registers a service",
     "Inject via constructor parameters",
     "Services are singletons by default",
     "Keep HTTP and state logic in services"
    ],
    "code": "@Injectable({ providedIn: \"root\" })\nexport class UserService {\n  getUsers(){ return [\"Asha\",\"Ravi\"]; }\n}\n// component: constructor(private users: UserService){}",
    "output": "The component receives the shared UserService automatically.",
    "exercise": "Move a product list into a service and display it in two components.",
    "mistake": "Creating services with new, bypassing injection and sharing.",
    "interview": {
     "q": "What is dependency injection?",
     "a": "The framework supplies objects a class needs instead of the class creating them."
    }
   },
   {
    "title": "Routing: Pages Without Reload",
    "definition": "The router maps URLs to components, so navigation swaps views without reloading the page. Routes are declared as path-component pairs, and <router-outlet> marks where the matched component appears. Route parameters carry values like an id from the URL.",
    "points": [
     "RouterModule.forRoot(routes) registers routes",
     "routerLink navigates without page reload",
     "':id' in a path captures a parameter",
     "Guards can block routes for logged-out users"
    ],
    "code": "const routes = [\n  { path: \"\", component: HomeComponent },\n  { path: \"user/:id\", component: UserComponent }\n];\n// template: <a routerLink=\"/user/5\">View</a>\n// <router-outlet></router-outlet>",
    "output": "Clicking View shows UserComponent with id 5, no reload.",
    "exercise": "Add Home, About and Contact routes with a nav bar.",
    "mistake": "Using plain href for internal links, causing full page reloads.",
    "interview": {
     "q": "How do you read a route parameter?",
     "a": "Inject ActivatedRoute and read snapshot.paramMap.get('id') or subscribe to paramMap."
    }
   },
   {
    "title": "Forms and HTTP with RxJS",
    "definition": "Angular offers template-driven forms for simple cases and reactive forms for complex validation. HttpClient returns Observables from RxJS, which you subscribe to for responses. Observables can be transformed with operators like map and catchError before reaching the component.",
    "points": [
     "Reactive forms use FormGroup and FormControl",
     "Validators.required, minLength check input",
     "HttpClient.get returns an Observable",
     "Unsubscribe or use async pipe to avoid leaks"
    ],
    "code": "this.http.get<any[]>(\"/api/courses\")\n  .subscribe(data => this.courses = data);\n// template: <li *ngFor=\"let c of courses\">{{c.name}}</li>",
    "output": "Courses from the API appear in the list when they arrive.",
    "exercise": "Build a reactive login form with email and password validation messages.",
    "mistake": "Forgetting to subscribe, so the HTTP request never fires.",
    "interview": {
     "q": "Why does Angular use Observables for HTTP?",
     "a": "They handle async streams with operators for retry, mapping and cancellation."
    }
   }
  ]
 },
 {
  "id": "angularjs",
  "name": "AngularJS",
  "icon": "AJS",
  "color": "#b52e31",
  "desc": "Understand the original Angular framework still running many legacy enterprise web apps.",
  "topics": [
   {
    "title": "AngularJS Overview and MVC Idea",
    "definition": "AngularJS (version 1.x) was Google's first framework for single-page apps, built around two-way data binding. It splits code into model data, view templates and controllers that connect them. Support ended in 2021, but many internal company apps still run on it.",
    "points": [
     "ng-app bootstraps an application",
     "Two-way binding syncs view and model",
     "Plain JavaScript, no build step required",
     "Long-term support ended Dec 2021"
    ],
    "code": "<body ng-app=\"myApp\">\n  <input ng-model=\"name\">\n  <p>Hello {{ name }}</p>\n</body>",
    "output": "Typing in the input updates the greeting instantly.",
    "exercise": "Create a page where a name input updates a heading live.",
    "mistake": "Starting new projects on AngularJS instead of modern Angular or Vue.",
    "interview": {
     "q": "Is AngularJS still maintained?",
     "a": "No; official support ended in 2021, so it is mainly legacy maintenance now."
    }
   },
   {
    "title": "Modules, Expressions and Directives",
    "definition": "An AngularJS module groups controllers, services and directives under one name. Expressions in {{ }} evaluate JavaScript-like code against the scope. Built-in directives such as ng-repeat, ng-if and ng-show add behaviour directly in HTML.",
    "points": [
     "angular.module('app', []) creates a module",
     "{{ }} prints scope values",
     "ng-repeat loops over arrays",
     "ng-if removes, ng-show hides elements"
    ],
    "code": "<li ng-repeat=\"s in students\">\n  {{ $index + 1 }}. {{ s.name }} - {{ s.marks }}\n</li>",
    "output": "A numbered list of students with marks is rendered.",
    "exercise": "List five products with ng-repeat and hide out-of-stock ones with ng-if.",
    "mistake": "Writing complex logic inside {{ }} expressions instead of the controller.",
    "interview": {
     "q": "Difference between ng-if and ng-show?",
     "a": "ng-if removes the element from the DOM; ng-show only toggles CSS display."
    }
   },
   {
    "title": "Controllers and $scope",
    "definition": "Controllers prepare data and functions for a part of the page, exposing them through $scope. The view reads $scope values and calls its functions on clicks. Keeping controllers thin, with logic in services, was the recommended pattern.",
    "points": [
     "ng-controller attaches a controller to a region",
     "$scope is the bridge to the view",
     "Functions on $scope handle ng-click",
     "Child scopes inherit from parents"
    ],
    "code": "app.controller(\"MainCtrl\", function($scope){\n  $scope.count = 0;\n  $scope.inc = function(){ $scope.count++; };\n});\n// <button ng-click=\"inc()\">{{count}}</button>",
    "output": "Each click increases the number shown on the button.",
    "exercise": "Build a cart controller with add-item and total calculation.",
    "mistake": "Manipulating the DOM inside controllers instead of using directives.",
    "interview": {
     "q": "What is $scope?",
     "a": "An object linking controller data to the view, watched for changes by the digest cycle."
    }
   },
   {
    "title": "Filters: Formatting Display Data",
    "definition": "Filters transform values for display using the pipe symbol, similar to modern Angular pipes. Built-ins format currency, dates and text case, and can sort or filter lists. Custom filters are small functions registered on the module.",
    "points": [
     "{{ price | currency:'₹' }} formats money",
     "orderBy sorts, filter searches lists",
     "date filter formats timestamps",
     "Filters chain: {{ name | uppercase }}"
    ],
    "code": "<input ng-model=\"q\" placeholder=\"Search\">\n<li ng-repeat=\"c in courses | filter:q | orderBy:'name'\">\n  {{ c.name }}\n</li>",
    "output": "Typing filters the course list, shown in alphabetical order.",
    "exercise": "Add a search box that filters a student list by name.",
    "mistake": "Using filters to change stored data; they should only affect display.",
    "interview": {
     "q": "How do you create a custom filter?",
     "a": "Register app.filter('name', function(){ return function(input){...}; })."
    }
   },
   {
    "title": "Services and $http",
    "definition": "Services are singleton objects for shared logic, created with .service() or .factory(). The built-in $http service fetches server data and returns promises. Controllers call services and place results on $scope for the view.",
    "points": [
     "Services are created once and shared",
     "$http.get(url).then(...) loads data",
     "Dependency injection passes services by name",
     "$q creates custom promises"
    ],
    "code": "app.controller(\"ListCtrl\", function($scope, $http){\n  $http.get(\"/api/users\").then(function(res){\n    $scope.users = res.data;\n  });\n});",
    "output": "Users from the API appear once the response arrives.",
    "exercise": "Move data fetching into a UserService used by two controllers.",
    "mistake": "Forgetting $http returns a promise, so data is not ready immediately.",
    "interview": {
     "q": "Service vs factory in AngularJS?",
     "a": "Service uses a constructor with this; factory returns an object from a function."
    }
   },
   {
    "title": "Routing with ngRoute",
    "definition": "ngRoute swaps templates based on the URL hash, giving multi-view apps without reloads. Each route pairs a path with a template and controller, and ng-view marks the placeholder. Route parameters like :id pass values to controllers via $routeParams.",
    "points": [
     "Include angular-route.js and depend on ngRoute",
     "$routeProvider.when(path, config) defines routes",
     "ng-view is where templates load",
     "otherwise() handles unknown paths"
    ],
    "code": "app.config(function($routeProvider){\n  $routeProvider\n    .when(\"/\", {templateUrl:\"home.html\"})\n    .when(\"/user/:id\", {templateUrl:\"user.html\", controller:\"UserCtrl\"})\n    .otherwise({redirectTo:\"/\"});\n});",
    "output": "Navigating to #!/user/5 loads the user template with id 5.",
    "exercise": "Add Home and About routes with a simple menu.",
    "mistake": "Forgetting the ngRoute module dependency, so routing silently fails.",
    "interview": {
     "q": "What is the hashbang in AngularJS URLs?",
     "a": "The #! prefix that lets the router change views without server requests."
    }
   },
   {
    "title": "Forms and Validation",
    "definition": "AngularJS tracks form state automatically: whether fields are touched, dirty or valid. Validation attributes like required and ng-minlength feed error objects you can display. The form controller exposes $valid so submit buttons can stay disabled until input is correct.",
    "points": [
     "ng-model binds inputs to scope",
     "form.field.$error lists failed rules",
     "$touched and $dirty track interaction",
     "novalidate disables browser validation"
    ],
    "code": "<form name=\"f\" novalidate>\n  <input name=\"email\" type=\"email\" ng-model=\"email\" required>\n  <span ng-show=\"f.email.$touched && f.email.$invalid\">Valid email needed</span>\n  <button ng-disabled=\"f.$invalid\">Submit</button>\n</form>",
    "output": "Error shows after touching an invalid email; submit stays disabled.",
    "exercise": "Build a signup form validating name length and password match.",
    "mistake": "Showing errors before the user touches a field, which feels hostile.",
    "interview": {
     "q": "How do you check if a form is valid?",
     "a": "Read the form controller's $valid property, e.g. f.$valid in the template."
    }
   }
  ]
 },
 {
  "id": "vue",
  "name": "Vue",
  "icon": "V",
  "color": "#42b883",
  "desc": "Build reactive user interfaces with a gentle learning curve and powerful component system.",
  "topics": [
   {
    "title": "Vue Basics: Reactive Data and Templates",
    "definition": "Vue is a progressive framework: you can add it to one page section or build a full app. Data declared in a component is reactive, so changing it automatically re-renders the template. The template syntax uses {{ }} for text and directives for behaviour.",
    "points": [
     "createApp mounts Vue on an element",
     "ref() makes a value reactive",
     "{{ }} displays reactive data",
     "Changes update the DOM automatically"
    ],
    "code": "<div id=\"app\"><p>Count: {{ count }}</p>\n<button @click=\"count++\">+1</button></div>\n<script>\nVue.createApp({ setup(){ return { count: Vue.ref(0) }; } }).mount(\"#app\");\n</script>",
    "output": "Clicking the button increases the displayed count.",
    "exercise": "Make a name input whose value appears in a greeting heading.",
    "mistake": "Changing a plain variable that was never made reactive.",
    "interview": {
     "q": "What does reactive mean in Vue?",
     "a": "Vue tracks data changes and updates only the affected parts of the page."
    }
   },
   {
    "title": "Directives: v-if, v-for and v-bind",
    "definition": "Directives are special attributes starting with v- that control rendering. v-if conditionally includes elements, v-for repeats them, and v-bind (shorthand :) sets attributes from data. v-show toggles visibility with CSS instead of removing nodes.",
    "points": [
     "v-if / v-else-if / v-else for conditions",
     "v-for needs a unique :key",
     ":href, :src, :class bind attributes",
     "v-show keeps the element in the DOM"
    ],
    "code": "<li v-for=\"p in products\" :key=\"p.id\">\n  {{ p.name }} <span v-if=\"p.stock===0\">(Sold out)</span>\n</li>",
    "output": "Products list renders, marking items with zero stock.",
    "exercise": "Show a task list where completed tasks get a strike-through class binding.",
    "mistake": "Omitting :key in v-for, causing wrong reuse when the list changes.",
    "interview": {
     "q": "v-if vs v-show?",
     "a": "v-if adds/removes DOM nodes; v-show only toggles display, cheaper for frequent toggling."
    }
   },
   {
    "title": "Components and Props",
    "definition": "Components are reusable Vue instances with their own template, data and logic, usually written as single-file .vue components. Parents pass data down through props, which children must treat as read-only. This one-way flow keeps data predictable.",
    "points": [
     "defineProps declares accepted inputs",
     "Props flow parent to child only",
     "Component names use PascalCase",
     "Slots let parents inject content"
    ],
    "code": "<!-- Child.vue -->\n<script setup>defineProps([\"title\"]);</script>\n<template><h3>{{ title }}</h3></template>\n<!-- Parent: <Child title=\"Welcome\" /> -->",
    "output": "The child heading displays: Welcome",
    "exercise": "Create a ProductCard component receiving name and price as props.",
    "mistake": "Mutating a prop inside the child instead of emitting an event.",
    "interview": {
     "q": "Why are props read-only?",
     "a": "To keep one-way data flow, so parents remain the source of truth."
    }
   },
   {
    "title": "Events and v-model",
    "definition": "Children communicate upward by emitting events that parents listen to with @event. v-model creates two-way binding on inputs, combining a value prop with an update event. Form inputs, checkboxes and selects all work with v-model.",
    "points": [
     "defineEmits declares child events",
     "@click, @submit listen in templates",
     "v-model binds input value and updates",
     ".prevent modifier stops form submission"
    ],
    "code": "<form @submit.prevent=\"save\">\n  <input v-model=\"email\" type=\"email\">\n  <button>Save</button>\n</form>",
    "output": "Submitting runs save() without reloading; email stays in sync.",
    "exercise": "Build a child button that emits 'add' and a parent counting clicks.",
    "mistake": "Using v-model on a prop directly instead of emitting update:modelValue.",
    "interview": {
     "q": "What does v-model compile to?",
     "a": "A :modelValue binding plus an @update:modelValue listener."
    }
   },
   {
    "title": "Computed Properties and Watchers",
    "definition": "Computed properties derive values from reactive data and cache until dependencies change, ideal for totals and filtered lists. Watchers run side effects when a value changes, such as saving to storage or fetching data. Prefer computed for pure derivation.",
    "points": [
     "computed() caches its result",
     "watch() reacts to specific changes",
     "watchEffect() tracks automatically",
     "Computed values are read-only by default"
    ],
    "code": "const price = ref(500), qty = ref(3);\nconst total = computed(() => price.value * qty.value);\n// template: Total: {{ total }}",
    "output": "Total shows 1500 and updates when price or quantity changes.",
    "exercise": "Create a filtered list computed from a search text and items array.",
    "mistake": "Using a watcher to compute a value that computed handles more simply.",
    "interview": {
     "q": "Computed vs method in templates?",
     "a": "Computed caches and only recalculates on dependency change; methods rerun every render."
    }
   },
   {
    "title": "Lifecycle and Composition API",
    "definition": "Components pass through stages: created, mounted to the DOM, updated and unmounted. Hooks like onMounted run code at the right moment, for example fetching data or starting timers. The Composition API groups related logic in setup() so it can be reused as composables.",
    "points": [
     "onMounted runs after DOM insertion",
     "onUnmounted is for cleanup",
     "setup() organises logic by feature",
     "Composables reuse logic across components"
    ],
    "code": "onMounted(async () => {\n  users.value = await fetch(\"/api/users\").then(r => r.json());\n});",
    "output": "Users load right after the component appears on screen.",
    "exercise": "Fetch and display posts in onMounted with a loading message.",
    "mistake": "Starting intervals without clearing them in onUnmounted.",
    "interview": {
     "q": "What is a composable?",
     "a": "A reusable function using Composition API, e.g. useFetch or useMouse."
    }
   },
   {
    "title": "Vue Router and State with Pinia",
    "definition": "Vue Router maps URLs to components for single-page navigation, with dynamic segments and nested routes. Pinia is the official store for shared state like the logged-in user or cart. Keeping global state in Pinia avoids passing props through many layers.",
    "points": [
     "<router-view> renders matched component",
     "router-link navigates without reload",
     "Pinia stores hold state, getters, actions",
     "Use stores only for truly shared data"
    ],
    "code": "const useCart = defineStore(\"cart\", {\n  state: () => ({ items: [] }),\n  actions: { add(p){ this.items.push(p); } }\n});",
    "output": "Any component can read cart items and add products via the store.",
    "exercise": "Add Home/Product routes and a cart count shown in the header.",
    "mistake": "Putting every local variable in a global store, making flow hard to trace.",
    "interview": {
     "q": "When do you need Pinia?",
     "a": "When several distant components share state that props cannot pass cleanly."
    }
   }
  ]
 },
 {
  "id": "sass",
  "name": "Sass",
  "icon": "Sass",
  "color": "#cf649a",
  "desc": "Write maintainable CSS with variables, nesting, mixins and reusable partial files.",
  "topics": [
   {
    "title": "What Sass Is and How It Compiles",
    "definition": "Sass is a CSS preprocessor: you write .scss files with extra features, and a compiler outputs plain CSS browsers understand. SCSS syntax looks like CSS with additions, so existing CSS is valid SCSS. Build tools or the sass command handle compilation.",
    "points": [
     "Browsers never read .scss directly",
     "SCSS is a superset of CSS",
     "Compile with the sass CLI or bundlers",
     "Source maps link CSS back to SCSS"
    ],
    "code": "// styles.scss\n$brand: #0a7ea4;\nh1 { color: $brand; }\n// compile: sass styles.scss styles.css",
    "output": "Compiled CSS sets h1 colour to #0a7ea4.",
    "exercise": "Install Sass, compile a small file and link the output CSS in HTML.",
    "mistake": "Linking the .scss file in HTML, which browsers cannot parse.",
    "interview": {
     "q": "Sass vs SCSS syntax?",
     "a": "SCSS uses braces and semicolons like CSS; indented Sass uses whitespace instead."
    }
   },
   {
    "title": "Variables and Nesting",
    "definition": "Variables store repeated values like brand colours and spacing in one place. Nesting mirrors HTML structure, so related rules sit together instead of repeating long selectors. The & symbol refers to the parent selector, handy for hover states and modifiers.",
    "points": [
     "$name: value; declares a variable",
     "Change once, update everywhere",
     "Nest child rules inside parents",
     "&:hover targets the parent itself"
    ],
    "code": "$brand: #e91e63;\n.btn {\n  background: $brand;\n  &:hover { background: darken($brand, 10%); }\n  .icon { margin-right: 6px; }\n}",
    "output": "Button is pink, darker on hover, icon spaced from text.",
    "exercise": "Define colour and font variables and nest a nav menu's styles.",
    "mistake": "Nesting five levels deep, creating overly specific fragile selectors.",
    "interview": {
     "q": "How do Sass variables differ from CSS variables?",
     "a": "Sass variables resolve at compile time; CSS variables live in the browser and can change at runtime."
    }
   },
   {
    "title": "Partials and @use Modules",
    "definition": "Partials are files starting with underscore that are imported into others, splitting styles by concern. The modern @use rule loads a module once and namespaces its members, avoiding global name clashes. @forward re-exports members for library-style entry files.",
    "points": [
     "_variables.scss is a partial",
     "@use 'variables' as v; then v.$brand",
     "@use loads a file only once",
     "Old @import is deprecated"
    ],
    "code": "// _colors.scss\n$primary: teal;\n// main.scss\n@use \"colors\";\nh1 { color: colors.$primary; }",
    "output": "Heading colour comes from the colors module.",
    "exercise": "Split a stylesheet into variables, buttons and layout partials.",
    "mistake": "Still using @import, which duplicates CSS and pollutes globals.",
    "interview": {
     "q": "Why prefer @use over @import?",
     "a": "@use namespaces members, loads once and makes dependencies explicit."
    }
   },
   {
    "title": "Mixins: Reusable Style Blocks",
    "definition": "A mixin packages a group of declarations you can include anywhere, optionally with parameters. Mixins suit repeated patterns like flex centering, media queries or button variants. Unlike functions, mixins output CSS rules rather than a single value.",
    "points": [
     "@mixin defines, @include inserts",
     "Parameters can have default values",
     "@content passes a block into a mixin",
     "Great for vendor prefixes and breakpoints"
    ],
    "code": "@mixin center {\n  display: flex; justify-content: center; align-items: center;\n}\n.hero { @include center; height: 60vh; }",
    "output": "Hero content is centred both ways.",
    "exercise": "Write a button mixin taking background colour as a parameter.",
    "mistake": "Copy-pasting the same declarations instead of extracting a mixin.",
    "interview": {
     "q": "Mixin vs placeholder extend?",
     "a": "Mixins duplicate CSS at each use but accept arguments; extend merges selectors without arguments."
    }
   },
   {
    "title": "Functions and Colour Tools",
    "definition": "Sass functions compute and return values, and many are built in for colours, numbers and strings. lighten, darken and rgba derive shades from one brand colour, keeping palettes consistent. Custom @function definitions handle repeated calculations like rem conversion.",
    "points": [
     "darken()/lighten() adjust colours",
     "math.div() does safe division",
     "@function returns a value with @return",
     "Use @use 'sass:math' for math tools"
    ],
    "code": "@use \"sass:math\";\n@function rem($px){ @return math.div($px, 16) * 1rem; }\np { font-size: rem(18); }",
    "output": "Paragraph font size compiles to 1.125rem.",
    "exercise": "Write a function converting pixels to em for headings.",
    "mistake": "Using / for division, which Sass deprecated in favour of math.div.",
    "interview": {
     "q": "What does a Sass function return?",
     "a": "A single value usable inside a declaration, unlike a mixin's block of CSS."
    }
   },
   {
    "title": "Extend and Placeholders",
    "definition": "@extend lets one selector inherit another's styles, grouping them in the output CSS. Placeholder selectors starting with % define shared styles that print nothing until extended. This keeps output smaller than repeating declarations through mixins.",
    "points": [
     "%placeholder is silent until extended",
     "@extend %card; applies shared styles",
     "Extended selectors are grouped together",
     "Avoid extending real classes across files"
    ],
    "code": "%card { padding: 16px; border-radius: 8px; box-shadow: 0 2px 6px #ccc; }\n.product { @extend %card; }\n.profile { @extend %card; background: #fff; }",
    "output": "Both cards share padding, radius and shadow from one rule.",
    "exercise": "Create a %btn-base placeholder extended by primary and danger buttons.",
    "mistake": "Extending selectors inside media queries, which Sass forbids.",
    "interview": {
     "q": "When is extend better than a mixin?",
     "a": "For identical style blocks with no parameters, since output CSS is smaller."
    }
   },
   {
    "title": "Maps, Lists and Control Directives",
    "definition": "Sass maps store key-value pairs like a colour palette, and lists store ordered values. @each loops generate utility classes from data, while @if adds conditional styles. This data-driven approach produces consistent spacing and colour utilities quickly.",
    "points": [
     "Maps: (primary: blue, danger: red)",
     "map.get reads a value by key",
     "@each loops over maps and lists",
     "@for and @while handle counting loops"
    ],
    "code": "$colors: (primary: #2196f3, danger: #f44336);\n@each $name, $c in $colors {\n  .text-#{$name} { color: $c; }\n}",
    "output": "Generates .text-primary and .text-danger classes.",
    "exercise": "Generate margin utility classes .m-1 to .m-5 with a @for loop.",
    "mistake": "Hand-writing dozens of near-identical utility classes.",
    "interview": {
     "q": "What is interpolation in Sass?",
     "a": "#{$var} inserts a value into selectors or strings."
    }
   }
  ]
 },
 {
  "id": "bootstrap",
  "name": "Bootstrap",
  "icon": "B",
  "color": "#7952b3",
  "desc": "Build responsive, good-looking pages fast with a grid system and ready-made components.",
  "topics": [
   {
    "title": "Getting Started with Bootstrap",
    "definition": "Bootstrap is a CSS and JavaScript framework offering a responsive grid, styled components and utility classes. You add its stylesheet and script bundle from a CDN, then compose pages from classes. It speeds up dashboards, forms and marketing pages that need a consistent look.",
    "points": [
     "Include CSS in head, JS before </body>",
     "Viewport meta tag is required",
     "Most styling is done via classes",
     "Version 5 needs no jQuery"
    ],
    "code": "<link href=\"https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css\" rel=\"stylesheet\">\n<button class=\"btn btn-primary\">Save</button>",
    "output": "A blue, padded, rounded Save button appears.",
    "exercise": "Create a page with a heading, paragraph and two styled buttons via CDN.",
    "mistake": "Forgetting the viewport meta tag, breaking mobile scaling.",
    "interview": {
     "q": "Does Bootstrap 5 need jQuery?",
     "a": "No, Bootstrap 5 uses vanilla JavaScript."
    }
   },
   {
    "title": "Containers, Grid and Breakpoints",
    "definition": "The grid divides rows into 12 columns that rearrange at screen-size breakpoints. Container classes centre content with responsive max-widths. Column classes like col-md-6 mean half width on medium screens and full width on phones by default.",
    "points": [
     ".container centres, .container-fluid is full width",
     "Rows hold columns; columns total 12",
     "Breakpoints: sm, md, lg, xl, xxl",
     "col-6 is half width at all sizes"
    ],
    "code": "<div class=\"container\"><div class=\"row\">\n  <div class=\"col-md-8\">Main</div>\n  <div class=\"col-md-4\">Sidebar</div>\n</div></div>",
    "output": "Side by side on desktop, stacked on mobile.",
    "exercise": "Build a three-card row that stacks on phones using col-md-4.",
    "mistake": "Placing columns outside a .row, breaking alignment and gutters.",
    "interview": {
     "q": "How many columns does the Bootstrap grid have?",
     "a": "Twelve per row, combined as needed, e.g. 8 + 4."
    }
   },
   {
    "title": "Typography and Utility Classes",
    "definition": "Utilities are single-purpose classes for spacing, colour, display and alignment, so small tweaks need no custom CSS. Spacing follows a scale: m-3 is margin, p-2 padding, mt-4 margin-top. Text utilities control size, weight, colour and alignment.",
    "points": [
     "m/p + side + size: mt-3, px-2",
     "text-center, fw-bold, fs-4 style text",
     "bg-primary, text-white set colours",
     "d-flex, justify-content-between lay out"
    ],
    "code": "<div class=\"d-flex justify-content-between align-items-center p-3 bg-light\">\n  <span class=\"fw-bold\">Dashboard</span>\n  <span class=\"badge bg-success\">Live</span>\n</div>",
    "output": "A spaced flex bar with bold title and green Live badge.",
    "exercise": "Style a profile header using only utility classes.",
    "mistake": "Writing custom CSS for spacing that utilities already cover.",
    "interview": {
     "q": "What does mt-3 mean?",
     "a": "Margin-top at spacing level 3, which is 1rem by default."
    }
   },
   {
    "title": "Buttons, Cards and Alerts",
    "definition": "Components are prebuilt patterns: buttons with colour variants, cards for grouped content, alerts for messages. Variant classes like btn-success or alert-danger communicate meaning through colour. Cards combine image, title, text and actions in a bordered box.",
    "points": [
     "btn + btn-primary/success/danger",
     "card, card-body, card-title structure",
     "alert alert-warning for notices",
     "btn-outline-* gives outlined buttons"
    ],
    "code": "<div class=\"card\" style=\"width:18rem\">\n  <div class=\"card-body\">\n    <h5 class=\"card-title\">Java Course</h5>\n    <p class=\"card-text\">Learn OOP step by step.</p>\n    <a class=\"btn btn-primary\" href=\"#\">Enroll</a>\n  </div>\n</div>",
    "output": "A bordered course card with title, text and Enroll button.",
    "exercise": "Make three course cards in a grid row with prices and buttons.",
    "mistake": "Using colour variants randomly instead of by meaning.",
    "interview": {
     "q": "How do you make a full-width button?",
     "a": "Add w-100, or wrap it in a d-grid container."
    }
   },
   {
    "title": "Forms and Validation Styling",
    "definition": "Bootstrap styles inputs with form-control, labels with form-label and selects with form-select. Validation classes is-valid and is-invalid show green or red feedback with messages. Input groups attach icons or text to fields, like a rupee symbol before price.",
    "points": [
     "form-control styles text inputs",
     "form-check handles checkboxes/radios",
     "invalid-feedback shows error text",
     "input-group joins addons to fields"
    ],
    "code": "<div class=\"mb-3\">\n  <label class=\"form-label\">Email</label>\n  <input type=\"email\" class=\"form-control is-invalid\">\n  <div class=\"invalid-feedback\">Enter a valid email.</div>\n</div>",
    "output": "Email field shows a red border with an error message below.",
    "exercise": "Build a login form with validation styles and a submit button.",
    "mistake": "Using form-control on checkboxes; they need form-check-input.",
    "interview": {
     "q": "How does Bootstrap show validation feedback?",
     "a": "With is-valid/is-invalid classes plus valid-feedback/invalid-feedback elements."
    }
   },
   {
    "title": "Navbar, Modal and Interactive Components",
    "definition": "Interactive components like navbar, modal, dropdown and accordion combine markup with Bootstrap's JavaScript. Data attributes such as data-bs-toggle wire behaviour without writing JS. The navbar collapses into a hamburger menu on small screens automatically.",
    "points": [
     "navbar-expand-lg controls collapsing",
     "data-bs-toggle='modal' opens dialogs",
     "data-bs-target points to the element id",
     "Include the JS bundle for behaviour"
    ],
    "code": "<button class=\"btn btn-primary\" data-bs-toggle=\"modal\" data-bs-target=\"#info\">Open</button>\n<div class=\"modal\" id=\"info\"><div class=\"modal-dialog\">\n  <div class=\"modal-content\"><div class=\"modal-body\">Hello!</div></div>\n</div></div>",
    "output": "Clicking Open shows a centred dialog saying Hello!",
    "exercise": "Build a responsive navbar with links and a collapsing menu.",
    "mistake": "Forgetting the Bootstrap JS bundle, so modals and menus do nothing.",
    "interview": {
     "q": "How do Bootstrap components work without custom JS?",
     "a": "Data attributes are read by Bootstrap's JavaScript, which attaches the behaviour."
    }
   },
   {
    "title": "Customising Bootstrap with Sass Variables",
    "definition": "Bootstrap is built with Sass, so overriding variables before importing it rethemes the whole framework. Changing $primary recolours buttons, links and alerts consistently. This beats fighting specificity with override CSS after the fact.",
    "points": [
     "Set variables before the @import",
     "$primary, $font-family-base are common",
     "Compile with Sass in your build",
     "CSS variables exist for runtime tweaks"
    ],
    "code": "$primary: #6f42c1;\n$border-radius: 1rem;\n@import \"bootstrap\";",
    "output": "All primary elements become purple with rounder corners.",
    "exercise": "Retheme a page: change primary colour and base font via variables.",
    "mistake": "Overriding dozens of classes manually instead of one variable.",
    "interview": {
     "q": "Why customise via Sass variables?",
     "a": "One change propagates through every component consistently."
    }
   }
  ]
 },
 {
  "id": "typescript",
  "name": "TypeScript",
  "icon": "TS",
  "color": "#3178c6",
  "desc": "Add static types to JavaScript so editors and compilers catch errors before users do.",
  "topics": [
   {
    "title": "Why TypeScript and Basic Types",
    "definition": "TypeScript is JavaScript plus a type system that checks your code while you write it. Types like string, number and boolean describe what values are allowed, and the compiler flags mismatches. Compiled output is plain JavaScript that runs anywhere.",
    "points": [
     "tsc compiles .ts to .js",
     "Types are erased at runtime",
     "string, number, boolean, null, undefined",
     "any disables checking; avoid it"
    ],
    "code": "let course: string = \"MCA\";\nlet semester: number = 1;\nlet active: boolean = true;\nconsole.log(course, semester, active);",
    "output": "Prints: MCA 1 true",
    "exercise": "Declare typed variables for name, age and isStudent, then try a wrong assignment.",
    "mistake": "Using any everywhere, losing all type safety.",
    "interview": {
     "q": "Does TypeScript run in the browser?",
     "a": "No; it compiles to JavaScript first, and types disappear in the output."
    }
   },
   {
    "title": "Type Inference, Arrays, Tuples and Enums",
    "definition": "TypeScript often infers types from initial values, so annotations are only needed where inference is unclear. Arrays use type[] syntax, tuples fix the type of each position, and enums name a set of related constants. Literal types restrict a value to specific options.",
    "points": [
     "let x = 5 infers number",
     "number[] is an array of numbers",
     "[string, number] is a tuple",
     "enum Direction { Up, Down }"
    ],
    "code": "let marks: number[] = [80, 92, 75];\nlet pair: [string, number] = [\"Asha\", 21];\ntype Size = \"S\" | \"M\" | \"L\";\nlet shirt: Size = \"M\";",
    "output": "Values are accepted; assigning shirt = 'XL' would error.",
    "exercise": "Model a product with a tuple for coordinates and a literal type for status.",
    "mistake": "Annotating everything even when inference is obvious, adding noise.",
    "interview": {
     "q": "What is a tuple?",
     "a": "An array with a fixed length and a known type at each position."
    }
   },
   {
    "title": "Interfaces and Type Aliases",
    "definition": "Interfaces describe the shape of objects: which properties exist and their types. Type aliases can name any type, including unions and primitives. Both let functions declare exactly what data they expect, catching missing or misspelled fields early.",
    "points": [
     "interface User { name: string; age?: number }",
     "? marks optional properties",
     "readonly prevents reassignment",
     "type can alias unions, interface cannot"
    ],
    "code": "interface Student { name: string; marks: number; }\nfunction grade(s: Student): string {\n  return s.marks >= 40 ? \"Pass\" : \"Fail\";\n}\nconsole.log(grade({ name: \"Ravi\", marks: 72 }));",
    "output": "Prints: Pass",
    "exercise": "Define a Product interface and a function returning its discounted price.",
    "mistake": "Using interface for a union type, which requires a type alias.",
    "interview": {
     "q": "Interface vs type alias?",
     "a": "Interfaces suit object shapes and can merge; aliases can name any type including unions."
    }
   },
   {
    "title": "Typed Functions",
    "definition": "Function parameters and return values can be annotated so wrong calls fail at compile time. Optional parameters use ?, defaults provide fallback values, and rest parameters collect extra arguments. Arrow functions follow the same rules as declarations.",
    "points": [
     "(a: number, b: number): number",
     "Optional params come after required ones",
     "void means no return value",
     "Rest: ...nums: number[]"
    ],
    "code": "function total(price: number, qty: number = 1): number {\n  return price * qty;\n}\nconsole.log(total(499, 3), total(499));",
    "output": "Prints: 1497 499",
    "exercise": "Write a typed average function using rest parameters.",
    "mistake": "Forgetting the return type on public functions, hiding mistakes.",
    "interview": {
     "q": "What does void mean as a return type?",
     "a": "The function returns nothing useful, like a logging function."
    }
   },
   {
    "title": "Classes, Access Modifiers and Inheritance",
    "definition": "TypeScript classes add access modifiers: public, private and protected control who can use members. Parameter properties declare and assign fields in one step. Classes can implement interfaces, guaranteeing they provide required methods.",
    "points": [
     "private hides members inside the class",
     "protected allows subclasses access",
     "implements checks an interface contract",
     "abstract classes cannot be instantiated"
    ],
    "code": "class Account {\n  constructor(private balance: number) {}\n  deposit(n: number){ this.balance += n; }\n  getBalance(){ return this.balance; }\n}\nconst a = new Account(1000); a.deposit(500);\nconsole.log(a.getBalance());",
    "output": "Prints: 1500",
    "exercise": "Create a Student class with private marks and a result method.",
    "mistake": "Accessing a private field from outside, which the compiler rejects.",
    "interview": {
     "q": "Is private enforced at runtime?",
     "a": "TypeScript private is compile-time only; #fields give true runtime privacy."
    }
   },
   {
    "title": "Generics: Reusable Type-Safe Code",
    "definition": "Generics let a function or class work with many types while remembering which one was used. A type parameter like <T> is a placeholder filled in at the call site. Arrays, promises and API helpers all rely on generics for precise types.",
    "points": [
     "function id<T>(x: T): T",
     "Constraints: <T extends object>",
     "Generic interfaces: ApiResponse<T>",
     "Inference usually fills T automatically"
    ],
    "code": "function first<T>(arr: T[]): T { return arr[0]; }\nconsole.log(first([10, 20]), first([\"a\", \"b\"]));",
    "output": "Prints: 10 a, with correct types for both calls.",
    "exercise": "Write a generic wrap function returning { value: T }.",
    "mistake": "Using any instead of a generic, losing the returned type.",
    "interview": {
     "q": "Why use generics over any?",
     "a": "Generics preserve type information, so callers keep checking and autocomplete."
    }
   },
   {
    "title": "Unions, Narrowing and Utility Types",
    "definition": "Union types allow a value to be one of several types, and narrowing checks like typeof refine it inside branches. Discriminated unions tag each variant, making switch handling exhaustive. Utility types such as Partial, Pick and Record transform existing types without rewriting them.",
    "points": [
     "string | number is a union",
     "typeof and in narrow types",
     "Partial<T> makes all props optional",
     "Pick<T,'id'> keeps selected props"
    ],
    "code": "function show(id: string | number) {\n  return typeof id === \"string\" ? id.toUpperCase() : id * 2;\n}\nconsole.log(show(\"abc\"), show(21));",
    "output": "Prints: ABC 42",
    "exercise": "Define a Shape discriminated union and compute area with a switch.",
    "mistake": "Accessing union properties before narrowing, which errors.",
    "interview": {
     "q": "What is type narrowing?",
     "a": "Refining a broad type to a specific one using runtime checks the compiler understands."
    }
   }
  ]
 },
 {
  "id": "json",
  "name": "JSON",
  "icon": "{ }",
  "color": "#f0b429",
  "desc": "Exchange data between apps and APIs in a lightweight, readable text format.",
  "topics": [
   {
    "title": "What JSON Is and Its Syntax",
    "definition": "JSON (JavaScript Object Notation) is a text format for structured data built from objects and arrays. Keys must be double-quoted strings, and values can be strings, numbers, booleans, null, objects or arrays. Despite the name, every major language reads and writes JSON.",
    "points": [
     "Objects use { }, arrays use [ ]",
     "Keys need double quotes",
     "No trailing commas allowed",
     "No comments in strict JSON"
    ],
    "code": "{\n  \"name\": \"Asha\",\n  \"age\": 21,\n  \"skills\": [\"Java\", \"SQL\"],\n  \"placed\": false\n}",
    "output": "A student record with name, age, skills list and placement flag.",
    "exercise": "Write JSON for a course with title, duration, topics array and free flag.",
    "mistake": "Using single quotes or trailing commas, which parsers reject.",
    "interview": {
     "q": "Is JSON valid JavaScript?",
     "a": "JSON is a subset of JavaScript object syntax, but stricter: quoted keys, no functions."
    }
   },
   {
    "title": "Objects, Arrays and Nesting",
    "definition": "Real data nests objects inside arrays and arrays inside objects to mirror relationships. A shop order contains an items array, each item an object with product and quantity. Keeping nesting shallow and consistent makes data easier to process.",
    "points": [
     "Arrays hold ordered lists of values",
     "Objects hold named fields",
     "Nest to model relationships",
     "Keep the same shape for every item"
    ],
    "code": "{\n  \"orderId\": 501,\n  \"items\": [\n    { \"product\": \"Mouse\", \"qty\": 2 },\n    { \"product\": \"Keyboard\", \"qty\": 1 }\n  ]\n}",
    "output": "Order 501 containing two line items.",
    "exercise": "Model a library: branches array, each with books array.",
    "mistake": "Mixing shapes in one array, e.g. some items missing qty.",
    "interview": {
     "q": "When do you use an array vs an object?",
     "a": "Arrays for ordered lists of similar items; objects for named fields of one thing."
    }
   },
   {
    "title": "Parsing and Stringifying in JavaScript",
    "definition": "JSON.parse converts JSON text into JavaScript values, and JSON.stringify does the reverse. APIs send text over the network, so parsing is the first step after fetching. Stringify can pretty-print with indentation for files and logs.",
    "points": [
     "JSON.parse(text) gives objects",
     "JSON.stringify(obj) gives text",
     "stringify(obj, null, 2) pretty-prints",
     "Functions and undefined are dropped"
    ],
    "code": "const text = '{\"name\":\"Ravi\",\"marks\":88}';\nconst obj = JSON.parse(text);\nconsole.log(obj.name, obj.marks);\nconsole.log(JSON.stringify(obj));",
    "output": "Prints: Ravi 88, then the JSON text again.",
    "exercise": "Parse a product JSON string and print its price with tax added.",
    "mistake": "Parsing an already-parsed object, which throws an error.",
    "interview": {
     "q": "What happens to Date objects in JSON.stringify?",
     "a": "They become ISO date strings; parsing back gives a string, not a Date."
    }
   },
   {
    "title": "JSON in APIs and Fetch",
    "definition": "Most web APIs accept and return JSON, declared with the Content-Type: application/json header. Fetch responses expose .json() to parse the body in one step. Sending data means stringifying the body and setting the method and headers.",
    "points": [
     "GET returns JSON resources",
     "POST sends a JSON body",
     "Check response.ok before parsing",
     "Handle network and parse errors"
    ],
    "code": "const res = await fetch(\"/api/students\");\nif (!res.ok) throw new Error(\"Failed: \" + res.status);\nconst students = await res.json();\nconsole.log(students.length);",
    "output": "Prints how many students the API returned.",
    "exercise": "POST a new student as JSON and log the server response.",
    "mistake": "Forgetting Content-Type, so the server cannot read the body.",
    "interview": {
     "q": "Why check response.ok?",
     "a": "Fetch only rejects on network failure; HTTP errors like 404 still resolve."
    }
   },
   {
    "title": "Validating JSON and JSON Schema",
    "definition": "Because JSON arrives from outside, validating its shape prevents crashes and bad data. JSON Schema declares required fields, types and ranges in a JSON document itself. Validators report exactly which field failed, which helps API consumers fix requests.",
    "points": [
     "type, required, properties are core keywords",
     "minimum/maximum bound numbers",
     "enum restricts allowed values",
     "Validate at system boundaries"
    ],
    "code": "{\n  \"type\": \"object\",\n  \"required\": [\"name\", \"age\"],\n  \"properties\": {\n    \"name\": { \"type\": \"string\" },\n    \"age\": { \"type\": \"integer\", \"minimum\": 0 }\n  }\n}",
    "output": "Only objects with a string name and non-negative age pass.",
    "exercise": "Write a schema for a product with price above zero.",
    "mistake": "Trusting incoming JSON without checking types or required fields.",
    "interview": {
     "q": "What is JSON Schema used for?",
     "a": "Declaring and validating the expected structure of JSON data."
    }
   },
   {
    "title": "JSON vs XML",
    "definition": "JSON and XML both structure data, but JSON is lighter and maps directly to programming-language objects. XML offers namespaces, attributes and mature schema tooling, suiting documents and enterprise contracts. Modern APIs overwhelmingly choose JSON for simplicity and smaller payloads.",
    "points": [
     "JSON is usually smaller",
     "XML supports attributes and namespaces",
     "JSON has native arrays and numbers",
     "XML suits document-style content"
    ],
    "code": "// JSON: {\"price\": 499, \"tags\": [\"sale\"]}\n<!-- XML: <price>499</price> with tags as elements -->",
    "output": "Same data, JSON form is shorter and typed.",
    "exercise": "Convert a small XML student record into JSON and compare sizes.",
    "mistake": "Choosing XML for a simple mobile API, adding parsing overhead.",
    "interview": {
     "q": "Why did JSON replace XML in APIs?",
     "a": "It is simpler, smaller and parses natively in browsers."
    }
   },
   {
    "title": "Storing JSON: Files, localStorage and Databases",
    "definition": "JSON works as a config file format, a browser storage format and even a database column type. localStorage stores strings only, so objects are stringified on save and parsed on load. Databases like PostgreSQL offer JSONB for querying inside documents.",
    "points": [
     "package.json configures Node projects",
     "localStorage needs stringify/parse",
     "JSONB columns allow indexed queries",
     "Guard against corrupted stored text"
    ],
    "code": "localStorage.setItem(\"cart\", JSON.stringify([{ id: 1, qty: 2 }]));\nconst cart = JSON.parse(localStorage.getItem(\"cart\") || \"[]\");\nconsole.log(cart[0].qty);",
    "output": "Prints: 2",
    "exercise": "Save user preferences to localStorage and read them back on load.",
    "mistake": "Storing sensitive tokens in localStorage where scripts can read them.",
    "interview": {
     "q": "Why stringify before localStorage?",
     "a": "localStorage only stores strings, so objects must be serialised."
    }
   }
  ]
 },
 {
  "id": "ajax",
  "name": "AJAX",
  "icon": "AJAX",
  "color": "#1e88e5",
  "desc": "Update parts of a page by exchanging data with the server in the background.",
  "topics": [
   {
    "title": "What AJAX Is and Why It Matters",
    "definition": "AJAX lets a page request data from the server without a full reload, then update only the changed part. Search suggestions, live scores and infinite scroll all rely on it. The name mentions XML, but modern AJAX almost always transfers JSON.",
    "points": [
     "Asynchronous: page stays responsive",
     "Partial updates, no full reload",
     "Usually JSON, despite the name",
     "Powers SPAs and live features"
    ],
    "code": "// Type in a search box -> request -> suggestions appear\n// The rest of the page never reloads.",
    "output": "Suggestions update as you type while the page stays put.",
    "exercise": "List three features on a site you use that must use AJAX.",
    "mistake": "Thinking AJAX is a language; it is a technique using JavaScript and HTTP.",
    "interview": {
     "q": "What does AJAX stand for?",
     "a": "Asynchronous JavaScript and XML, though JSON is now the usual data format."
    }
   },
   {
    "title": "XMLHttpRequest: The Original API",
    "definition": "XMLHttpRequest was the first browser API for background requests and still underlies older code and libraries. You open a request, set handlers for state changes, and send it. Its callback style is verbose compared with modern fetch, but it supports upload progress events.",
    "points": [
     "open(method, url) prepares the request",
     "onreadystatechange fires on progress",
     "readyState 4 means complete",
     "status 200 means success"
    ],
    "code": "const xhr = new XMLHttpRequest();\nxhr.open(\"GET\", \"/api/time\");\nxhr.onload = () => console.log(xhr.responseText);\nxhr.send();",
    "output": "Server time text prints when the response arrives.",
    "exercise": "Fetch a text file with XHR and display it in a paragraph.",
    "mistake": "Reading responseText before the load event fires.",
    "interview": {
     "q": "Why still learn XMLHttpRequest?",
     "a": "Legacy code uses it, and it uniquely reports upload progress."
    }
   },
   {
    "title": "Fetch API and Promises",
    "definition": "Fetch is the modern, promise-based way to make requests, returning a Response you then read as json, text or blob. Promises represent future values and chain with .then, while async/await makes the same flow read like normal code. Fetch is built into all modern browsers.",
    "points": [
     "fetch(url) returns a promise",
     "await res.json() parses the body",
     "async functions return promises",
     "try/catch handles failures with await"
    ],
    "code": "async function loadUsers(){\n  const res = await fetch(\"/api/users\");\n  const users = await res.json();\n  console.log(users.map(u => u.name));\n}\nloadUsers();",
    "output": "Prints an array of user names from the API.",
    "exercise": "Rewrite a .then chain using async/await.",
    "mistake": "Forgetting await, so you log a pending promise instead of data.",
    "interview": {
     "q": "Fetch vs XMLHttpRequest?",
     "a": "Fetch uses promises and cleaner syntax; XHR is callback-based with progress events."
    }
   },
   {
    "title": "Sending Data: POST, Headers and Forms",
    "definition": "Sending data means choosing a method, setting headers and providing a body. JSON bodies need stringifying plus a Content-Type header. FormData packages form fields and files as multipart data, which suits uploads without manual encoding.",
    "points": [
     "POST creates, PUT/PATCH updates",
     "Headers describe the body format",
     "FormData handles file uploads",
     "Never send passwords over plain HTTP"
    ],
    "code": "await fetch(\"/api/login\", {\n  method: \"POST\",\n  headers: { \"Content-Type\": \"application/json\" },\n  body: JSON.stringify({ email, password })\n});",
    "output": "Login credentials are sent as JSON to the server.",
    "exercise": "Submit a feedback form with fetch instead of a page reload.",
    "mistake": "Sending an object as body without JSON.stringify, producing [object Object].",
    "interview": {
     "q": "How do you upload a file with fetch?",
     "a": "Put the file in FormData and pass it as the body; the browser sets headers."
    }
   },
   {
    "title": "Status Codes, Errors and CORS",
    "definition": "HTTP status codes summarise outcomes: 2xx success, 4xx client errors, 5xx server errors. Fetch resolves even for 404, so check res.ok yourself. CORS is the browser rule that blocks reading cross-origin responses unless the server sends permission headers.",
    "points": [
     "200 OK, 201 Created, 404 Not Found",
     "500 means server-side failure",
     "CORS errors appear in the console",
     "Fix CORS on the server, not the client"
    ],
    "code": "const res = await fetch(\"/api/item/9\");\nif (res.status === 404) showMsg(\"Item not found\");\nelse if (!res.ok) showMsg(\"Error \" + res.status);",
    "output": "A friendly message appears instead of a broken page.",
    "exercise": "Handle 401 by redirecting to a login page.",
    "mistake": "Trying to bypass CORS from the browser; only the server can allow it.",
    "interview": {
     "q": "Why does fetch not reject on 404?",
     "a": "A 404 is still a successful HTTP exchange; only network failures reject."
    }
   },
   {
    "title": "Live Search, Debouncing and Polling",
    "definition": "Live features must balance freshness against server load. Debouncing waits until typing pauses before searching, cancelling stale requests with AbortController. Polling repeats requests on a timer for dashboards, while WebSockets suit truly instant updates.",
    "points": [
     "Debounce input by ~300ms",
     "AbortController cancels old requests",
     "setInterval powers simple polling",
     "Cache results to cut repeat calls"
    ],
    "code": "let timer;\ninput.addEventListener(\"input\", e => {\n  clearTimeout(timer);\n  timer = setTimeout(() => search(e.target.value), 300);\n});",
    "output": "Search runs once, 300ms after the user stops typing.",
    "exercise": "Add debouncing and request cancellation to a search box.",
    "mistake": "Firing a request on every keystroke, flooding the server.",
    "interview": {
     "q": "Debounce vs throttle?",
     "a": "Debounce waits for a pause; throttle limits calls to a fixed rate."
    }
   },
   {
    "title": "AJAX Security and Best Practices",
    "definition": "Background requests carry the same risks as normal ones: validate input on the server, escape data before inserting into HTML, and use HTTPS. Show loading and error states so users are never staring at a frozen page. Keep payloads small by requesting only needed fields.",
    "points": [
     "Escape data to prevent XSS",
     "CSRF tokens protect cookie-based POSTs",
     "Always show loading/error states",
     "Paginate large result sets"
    ],
    "code": "el.textContent = user.name; // safe\n// el.innerHTML = user.name; // risky if name has markup",
    "output": "User name displays as text, never as executable markup.",
    "exercise": "Add a spinner and retry button to a data-loading section.",
    "mistake": "Inserting API data with innerHTML without escaping.",
    "interview": {
     "q": "What is CSRF?",
     "a": "A forged request riding a logged-in user's cookies; tokens and SameSite cookies defend against it."
    }
   }
  ]
 },
 {
  "id": "svg",
  "name": "SVG",
  "icon": "SVG",
  "color": "#ffb13b",
  "desc": "Draw crisp, scalable vector graphics with markup that stays sharp at any size.",
  "topics": [
   {
    "title": "What SVG Is and Basic Shapes",
    "definition": "SVG (Scalable Vector Graphics) describes drawings with XML elements such as circle, rect and line. Because shapes are math, not pixels, they stay sharp when zoomed or printed. Logos, icons and charts are ideal SVG use cases.",
    "points": [
     "Vector shapes scale without blur",
     "Elements: rect, circle, ellipse, line, polygon",
     "Inline SVG lives directly in HTML",
     "CSS can style SVG shapes"
    ],
    "code": "<svg width=\"120\" height=\"80\">\n  <rect x=\"10\" y=\"10\" width=\"100\" height=\"60\" fill=\"teal\"/>\n  <circle cx=\"60\" cy=\"40\" r=\"18\" fill=\"orange\"/>\n</svg>",
    "output": "A teal rectangle with an orange circle in the centre.",
    "exercise": "Draw a simple house from a rectangle, triangle roof and door.",
    "mistake": "Using a raster PNG logo that blurs on large screens.",
    "interview": {
     "q": "SVG vs PNG?",
     "a": "SVG is scalable markup for graphics; PNG is fixed pixels, better for photos."
    }
   },
   {
    "title": "Paths: Lines, Curves and Commands",
    "definition": "The path element draws any shape using compact commands: M moves, L lines, C curves and Z closes. Paths power icons and illustrations exported from design tools. Understanding commands helps you tweak icons by hand.",
    "points": [
     "M x y moves the pen",
     "L draws a straight line",
     "C draws a cubic Bezier curve",
     "Z closes the shape"
    ],
    "code": "<svg viewBox=\"0 0 100 100\">\n  <path d=\"M10 80 L50 20 L90 80 Z\" fill=\"none\" stroke=\"purple\" stroke-width=\"4\"/>\n</svg>",
    "output": "A purple-outlined triangle is drawn.",
    "exercise": "Draw a heart or star using path commands.",
    "mistake": "Forgetting Z, leaving shapes unclosed so fills look wrong.",
    "interview": {
     "q": "What does the C command do?",
     "a": "Draws a cubic Bezier curve using two control points and an end point."
    }
   },
   {
    "title": "Fill, Stroke and Transforms",
    "definition": "Fill paints a shape's interior while stroke paints its outline, each with colour, width and dash options. Transforms move, rotate and scale groups of shapes around chosen points. Opacity and gradients add depth without images.",
    "points": [
     "fill and stroke set colours",
     "stroke-dasharray makes dashed lines",
     "transform: translate, rotate, scale",
     "Group shapes with <g>"
    ],
    "code": "<svg viewBox=\"0 0 100 100\">\n  <g transform=\"rotate(45 50 50)\">\n    <rect x=\"30\" y=\"30\" width=\"40\" height=\"40\" fill=\"none\" stroke=\"crimson\" stroke-width=\"3\" stroke-dasharray=\"6 4\"/>\n  </g>\n</svg>",
    "output": "A dashed crimson square rotated into a diamond.",
    "exercise": "Create a badge: circle, star and rotated text.",
    "mistake": "Rotating without a centre point, sending shapes off-canvas.",
    "interview": {
     "q": "Fill vs stroke?",
     "a": "Fill colours the inside; stroke colours the outline."
    }
   },
   {
    "title": "viewBox and Responsive SVG",
    "definition": "The viewBox defines the internal coordinate system that scales to fit the element's display size. With preserveAspectRatio, you control whether the drawing stretches or letterboxes. This makes one SVG work as a tiny icon and a large banner.",
    "points": [
     "viewBox='minX minY width height'",
     "Coordinates are unitless inside",
     "Width 100% makes it fluid",
     "preserveAspectRatio controls fitting"
    ],
    "code": "<svg viewBox=\"0 0 200 100\" width=\"100%\">\n  <circle cx=\"100\" cy=\"50\" r=\"40\" fill=\"steelblue\"/>\n</svg>",
    "output": "The circle scales smoothly with the container width.",
    "exercise": "Make an icon that scales from 24px to 200px without distortion.",
    "mistake": "Setting only width/height without viewBox, so scaling crops the art.",
    "interview": {
     "q": "What does viewBox do?",
     "a": "It maps internal coordinates to the displayed size, enabling responsive scaling."
    }
   },
   {
    "title": "Text, Gradients and Patterns",
    "definition": "SVG text is real, selectable text that can follow paths for curved labels. Gradients blend colours across shapes, and patterns tile small motifs as fills. Definitions in <defs> are referenced by id wherever needed.",
    "points": [
     "<text> renders selectable text",
     "linearGradient blends colours",
     "<pattern> tiles a fill",
     "<defs> stores reusable definitions"
    ],
    "code": "<svg viewBox=\"0 0 200 80\">\n  <defs><linearGradient id=\"g\" x1=\"0\" x2=\"1\">\n    <stop offset=\"0\" stop-color=\"#ff9800\"/>\n    <stop offset=\"1\" stop-color=\"#e91e63\"/>\n  </linearGradient></defs>\n  <rect width=\"200\" height=\"80\" fill=\"url(#g)\"/>\n</svg>",
    "output": "A rectangle filled with an orange-to-pink gradient.",
    "exercise": "Create gradient text for a logo heading.",
    "mistake": "Referencing a gradient id that is misspelled, leaving shapes black.",
    "interview": {
     "q": "Why put gradients in defs?",
     "a": "Defs content is not rendered directly; it is referenced by other elements."
    }
   },
   {
    "title": "Symbols, Use and Icon Systems",
    "definition": "The <symbol> and <use> elements define an icon once and stamp it many times at different sizes and colours. Icon systems ship one sprite file of symbols referenced across pages. currentColor lets icons inherit text colour from CSS.",
    "points": [
     "<symbol> defines a reusable icon",
     "<use href='#id'> stamps it",
     "fill='currentColor' inherits colour",
     "Sprites reduce repeated markup"
    ],
    "code": "<svg style=\"display:none\">\n  <symbol id=\"star\" viewBox=\"0 0 24 24\"><path d=\"M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z\"/></symbol>\n</svg>\n<svg width=\"24\" height=\"24\" fill=\"gold\"><use href=\"#star\"/></svg>",
    "output": "A gold star icon renders from the shared symbol.",
    "exercise": "Build a three-icon sprite: home, user and settings.",
    "mistake": "Copy-pasting full icon paths everywhere instead of using use.",
    "interview": {
     "q": "What is an SVG sprite?",
     "a": "One file holding many symbols, referenced by id wherever an icon is needed."
    }
   },
   {
    "title": "Animating and Making SVG Accessible",
    "definition": "CSS transitions and keyframes animate SVG properties like transform and opacity, while SMIL animates attributes declaratively. For accessibility, add role='img', a <title> inside the SVG, and aria-labels so screen readers describe the graphic. Decorative icons should be aria-hidden.",
    "points": [
     "CSS animates transform/opacity smoothly",
     "<title> inside SVG names it",
     "aria-hidden hides decoration",
     "Respect prefers-reduced-motion"
    ],
    "code": "<svg viewBox=\"0 0 50 50\" role=\"img\" aria-label=\"Loading spinner\">\n  <circle cx=\"25\" cy=\"25\" r=\"20\" fill=\"none\" stroke=\"teal\" stroke-width=\"5\" stroke-dasharray=\"90 40\">\n    <animateTransform attributeName=\"transform\" type=\"rotate\" from=\"0 25 25\" to=\"360 25 25\" dur=\"1s\" repeatCount=\"indefinite\"/>\n  </circle>\n</svg>",
    "output": "A teal dashed ring spins continuously as a loader.",
    "exercise": "Animate a heart icon scaling on hover with CSS.",
    "mistake": "Shipping meaningful icons with no accessible name.",
    "interview": {
     "q": "How do screen readers handle inline SVG?",
     "a": "They use its title/aria-label; without them the graphic may be skipped or unnamed."
    }
   }
  ]
 },
 {
  "id": "canvas",
  "name": "Canvas",
  "icon": "Canvas",
  "color": "#e44d26",
  "desc": "Draw and animate graphics pixel by pixel with JavaScript for games, charts and effects.",
  "topics": [
   {
    "title": "Canvas Setup and the 2D Context",
    "definition": "The <canvas> element is a blank bitmap you paint on through a drawing context obtained in JavaScript. The 2D context offers shapes, text and images; WebGL offers 3D. Set width and height attributes for resolution, separate from CSS display size.",
    "points": [
     "getContext('2d') returns the painter",
     "Width/height attributes set pixel size",
     "CSS size can differ and stretch",
     "Fallback text goes inside the tag"
    ],
    "code": "<canvas id=\"c\" width=\"300\" height=\"150\"></canvas>\n<script>\nconst ctx = document.getElementById(\"c\").getContext(\"2d\");\nctx.fillStyle = \"teal\";\nctx.fillRect(20, 20, 120, 80);\n</script>",
    "output": "A teal rectangle appears on the canvas.",
    "exercise": "Set up a canvas and draw three rectangles of different colours.",
    "mistake": "Setting only CSS size, leaving the default 300x150 bitmap stretched.",
    "interview": {
     "q": "Canvas vs SVG?",
     "a": "Canvas paints pixels via JavaScript; SVG keeps shapes as DOM elements."
    }
   },
   {
    "title": "Rectangles, Paths and Shapes",
    "definition": "Rectangles have direct methods, while other shapes are built as paths: begin, move, line or arc, then fill or stroke. Arcs draw circles and pie slices using start and end angles in radians. Closing a path connects back to its start.",
    "points": [
     "fillRect/strokeRect/clearRect for boxes",
     "beginPath starts a fresh shape",
     "arc(x,y,r,start,end) draws curves",
     "fill() paints inside, stroke() outlines"
    ],
    "code": "ctx.beginPath();\nctx.arc(150, 75, 50, 0, Math.PI * 2);\nctx.fillStyle = \"orange\";\nctx.fill();\nctx.strokeStyle = \"brown\";\nctx.stroke();",
    "output": "An orange circle with a brown outline.",
    "exercise": "Draw a pie chart slice using arc and lines to the centre.",
    "mistake": "Forgetting beginPath, so old shapes redraw with new styles.",
    "interview": {
     "q": "Why are canvas angles in radians?",
     "a": "Math functions use radians; multiply degrees by Math.PI/180 to convert."
    }
   },
   {
    "title": "Colours, Gradients, Shadows and Transparency",
    "definition": "fillStyle and strokeStyle accept colours, gradients and patterns. Linear and radial gradients blend colours across shapes, while shadow properties add soft depth. globalAlpha controls transparency for everything drawn afterwards.",
    "points": [
     "createLinearGradient(x0,y0,x1,y1)",
     "addColorStop positions colours",
     "shadowBlur and shadowOffset add depth",
     "globalAlpha ranges 0 to 1"
    ],
    "code": "const g = ctx.createLinearGradient(0, 0, 300, 0);\ng.addColorStop(0, \"#2196f3\");\ng.addColorStop(1, \"#9c27b0\");\nctx.fillStyle = g;\nctx.fillRect(0, 0, 300, 150);",
    "output": "The canvas fills with a blue-to-purple gradient.",
    "exercise": "Draw a sunset scene using a vertical gradient and a circle sun.",
    "mistake": "Leaving globalAlpha low, making later drawings faint.",
    "interview": {
     "q": "How do you reset shadow settings?",
     "a": "Set shadowColor to transparent or shadowBlur to 0."
    }
   },
   {
    "title": "Text and Images on Canvas",
    "definition": "Canvas draws text with font, fillText and textAlign, useful for labels and game scores. drawImage places loaded images, optionally cropping a sprite region or scaling to a size. Images must finish loading before drawing, or nothing appears.",
    "points": [
     "ctx.font sets size and family",
     "fillText(text, x, y) draws text",
     "drawImage(img, x, y, w, h) scales",
     "Wait for img.onload before drawing"
    ],
    "code": "const img = new Image();\nimg.onload = () => ctx.drawImage(img, 10, 10, 200, 120);\nimg.src = \"photo.jpg\";\nctx.font = \"bold 20px Arial\";\nctx.fillText(\"Score: 100\", 10, 145);",
    "output": "The photo appears with a bold score label beneath it.",
    "exercise": "Draw your name in large text over a gradient background.",
    "mistake": "Drawing an image before it loads, resulting in a blank canvas.",
    "interview": {
     "q": "Can canvas text be selected or read by screen readers?",
     "a": "No; it is pixels, so provide text alternatives outside the canvas."
    }
   },
   {
    "title": "Transforms and Saving State",
    "definition": "Transforms translate, rotate and scale the coordinate system itself, simplifying drawing at angles. save() and restore() snapshot the current state, including styles and transforms, so changes can be undone cleanly. This is essential when drawing many rotated objects.",
    "points": [
     "translate moves the origin",
     "rotate uses radians",
     "scale flips or stretches axes",
     "save/restore bracket temporary changes"
    ],
    "code": "ctx.save();\nctx.translate(150, 75);\nctx.rotate(Math.PI / 4);\nctx.fillRect(-40, -40, 80, 80);\nctx.restore();",
    "output": "A square rotated 45 degrees around the canvas centre.",
    "exercise": "Draw clock hands using rotation for each hour mark.",
    "mistake": "Rotating without translating, spinning around the top-left corner.",
    "interview": {
     "q": "What does save() store?",
     "a": "Styles, transforms, clipping and alpha, restored later by restore()."
    }
   },
   {
    "title": "Animation with requestAnimationFrame",
    "definition": "Animation redraws the scene each frame: clear, update positions, draw again. requestAnimationFrame syncs with the display refresh and pauses in background tabs, beating setInterval for smoothness. Delta time keeps movement speed consistent across refresh rates.",
    "points": [
     "Clear with clearRect each frame",
     "Update then draw, then request next frame",
     "Use timestamps for delta time",
     "cancelAnimationFrame stops the loop"
    ],
    "code": "let x = 0;\nfunction frame(){\n  ctx.clearRect(0, 0, 300, 150);\n  ctx.fillRect(x, 60, 30, 30);\n  x = (x + 2) % 300;\n  requestAnimationFrame(frame);\n}\nframe();",
    "output": "A square glides across the canvas and wraps around.",
    "exercise": "Animate a bouncing ball that reverses at the edges.",
    "mistake": "Using setInterval for animation, causing jank and wasted battery.",
    "interview": {
     "q": "Why requestAnimationFrame over setInterval?",
     "a": "It matches the screen refresh and pauses when the tab is hidden."
    }
   },
   {
    "title": "Mouse Interaction and Pixel Manipulation",
    "definition": "Canvas listens to mouse and touch events, converting page coordinates into canvas coordinates for drawing apps and games. getImageData exposes raw pixels for filters like grayscale or blur. High-DPI screens need scaling by devicePixelRatio for crisp lines.",
    "points": [
     "getBoundingClientRect maps coordinates",
     "mousedown/mousemove drive drawing",
     "getImageData reads RGBA pixels",
     "Scale by devicePixelRatio for retina"
    ],
    "code": "canvas.addEventListener(\"mousemove\", e => {\n  if (!e.buttons) return;\n  const r = canvas.getBoundingClientRect();\n  ctx.fillRect(e.clientX - r.left, e.clientY - r.top, 4, 4);\n});",
    "output": "Dragging the mouse paints small squares like a brush.",
    "exercise": "Build a mini paint app with colour choice and clear button.",
    "mistake": "Ignoring the canvas offset, so drawing appears shifted from the cursor.",
    "interview": {
     "q": "How do you make canvas crisp on retina screens?",
     "a": "Multiply canvas size by devicePixelRatio and scale the context to match."
    }
   }
  ]
 }
];
