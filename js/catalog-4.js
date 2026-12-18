window.CCC_EXTRA_4 = [
  {
    "id": "git",
    "name": "Git",
    "icon": "🌿",
    "color": "#F05032",
    "desc": "Git tracks every change in your code so you can experiment safely, undo mistakes and collaborate without overwriting each other's work.",
    "topics": [
      {
        "title": "What Is Git and Version Control",
        "definition": "Git is a distributed version control system that records snapshots of a project over time. Every developer has a full copy of the history, so work can continue offline and changes can be merged later.",
        "points": [
          "A repository (repo) is a project folder plus its complete history in a hidden .git folder.",
          "A commit is a saved snapshot with a message explaining why the change was made.",
          "Distributed means each clone holds the full history, unlike a single central server.",
          "Git tracks content, not just file names, so renames and edits are detected efficiently."
        ],
        "code": "git --version",
        "output": "git version 2.43.0",
        "exercise": "List three problems you would face if a team shared code by sending ZIP files, and note how Git solves each.",
        "mistake": "Confusing Git with GitHub: Git is the tool on your computer; GitHub is a website that hosts Git repositories.",
        "interview": {
          "q": "What does distributed version control mean?",
          "a": "Every clone contains the full project history, so developers can commit, branch and inspect history without a central server."
        }
      },
      {
        "title": "Installing and Configuring Git",
        "definition": "After installing Git, set your name and email once. Git stamps this identity on every commit, which is how teammates know who changed what.",
        "points": [
          "Use --global to apply settings to all your projects on this computer.",
          "core.editor chooses the editor Git opens for commit messages.",
          "git config --list shows your current settings.",
          "Use the same email as your hosting account so commits link to your profile."
        ],
        "code": "git config --global user.name \"Asha Verma\"\ngit config --global user.email \"asha@example.com\"\ngit config --list",
        "output": "user.name=Asha Verma\nuser.email=asha@example.com",
        "exercise": "Configure your name and email, then verify them with git config --list.",
        "mistake": "Skipping configuration, which makes Git refuse your first commit or record a wrong author.",
        "interview": {
          "q": "Where does Git store global configuration?",
          "a": "In ~/.gitconfig in the user's home directory, applying to every repository for that user."
        }
      },
      {
        "title": "Init, Add and Commit: The Staging Area",
        "definition": "Git work flows through three areas: the working directory where you edit, the staging area where you choose what goes into the next snapshot, and the repository where commits are stored.",
        "points": [
          "git init creates a new repository in the current folder.",
          "git add stages selected files; git add . stages everything changed.",
          "git commit -m \"message\" saves the staged snapshot permanently.",
          "Stage related changes together so each commit tells one clear story."
        ],
        "code": "git init\necho \"# My App\" > README.md\ngit add README.md\ngit commit -m \"Add project readme\"",
        "output": "Initialized empty Git repository\n[main (root-commit) a1b2c3d] Add project readme\n 1 file changed, 1 insertion(+)",
        "exercise": "Create a folder, initialise Git, add a file with your name, and make your first commit.",
        "mistake": "Committing with vague messages like 'fix' or 'update', which make history useless later.",
        "interview": {
          "q": "What is the staging area for?",
          "a": "It lets you choose exactly which changes go into the next commit, instead of committing every edit at once."
        }
      },
      {
        "title": "Status, Log and Diff: Reading History",
        "definition": "Before committing, check what changed. git status summarises the state, git diff shows line-by-line edits, and git log lists past commits.",
        "points": [
          "git status shows staged, unstaged and untracked files.",
          "git diff compares working files with the staging area; --staged compares staged with last commit.",
          "git log --oneline gives a compact one-line-per-commit history.",
          "git show <hash> displays one commit and its changes."
        ],
        "code": "git status\ngit log --oneline",
        "output": "On branch main\nChanges not staged for commit:\n\tmodified:   app.js\na1b2c3d Add project readme",
        "exercise": "Modify a committed file, view it with git diff, stage it, and check git diff --staged.",
        "mistake": "Committing blindly without git status, accidentally including temporary or secret files.",
        "interview": {
          "q": "How do you see changes that are already staged?",
          "a": "Run git diff --staged (or --cached) to compare the staging area with the last commit."
        }
      },
      {
        "title": "Branching and Merging",
        "definition": "A branch is a movable pointer to a commit, letting you build a feature in isolation. When the work is ready, merging combines the branch back into the main line.",
        "points": [
          "git switch -c feature/login creates and moves to a new branch.",
          "Commits on a branch do not affect main until merged.",
          "git merge feature/login brings those commits into the current branch.",
          "Delete merged branches to keep the repository tidy."
        ],
        "code": "git switch -c feature/login\n# edit files, then commit\ngit add . && git commit -m \"Add login form\"\ngit switch main\ngit merge feature/login",
        "output": "Switched to a new branch 'feature/login'\nMerge made by the 'ort' strategy.\n login.html | 20 ++++++++++++++++++++",
        "exercise": "Create a branch, add a new file on it, merge it into main, and delete the branch.",
        "mistake": "Doing all work directly on main, so unfinished code blocks everyone else.",
        "interview": {
          "q": "What is a fast-forward merge?",
          "a": "When main has not moved since the branch was created, Git simply moves the main pointer forward to the branch tip, with no merge commit."
        }
      },
      {
        "title": "Remote Repositories: Clone, Push and Pull",
        "definition": "A remote is a copy of your repository hosted elsewhere, such as GitHub. Clone downloads it, push uploads your commits, and pull downloads and merges new commits from teammates.",
        "points": [
          "origin is the default name for the remote you cloned from.",
          "git push -u origin main publishes main and remembers the pairing.",
          "git pull = fetch + merge; git fetch only downloads, without changing your files.",
          "Always pull before pushing to avoid rejected pushes."
        ],
        "code": "git clone https://github.com/user/project.git\ncd project\ngit pull origin main\ngit push origin main",
        "output": "Cloning into 'project'...\nAlready up to date.\nEverything up-to-date",
        "exercise": "Clone any public repository, inspect its log, then add it as a remote in a practice repo.",
        "mistake": "Force-pushing to a shared branch, which can erase teammates' commits.",
        "interview": {
          "q": "What is the difference between git fetch and git pull?",
          "a": "Fetch only downloads new commits for inspection; pull also merges them into your current branch."
        }
      },
      {
        "title": "Undoing Changes and Resolving Conflicts",
        "definition": "Git offers safe ways to undo: restore discards edits, reset moves the branch pointer, and revert creates a new commit that cancels an old one. A merge conflict happens when both sides edit the same lines and Git needs your decision.",
        "points": [
          "git restore file discards unstaged edits to that file.",
          "git revert <hash> is safe for shared history because it adds a new commit.",
          "git reset --soft HEAD~1 undoes the last commit but keeps changes staged.",
          "In a conflict, edit the marked sections, remove <<<<<<< markers, then add and commit."
        ],
        "code": "git restore app.js\ngit revert HEAD\n# after fixing conflict markers:\ngit add app.js\ngit commit -m \"Resolve merge conflict\"",
        "output": "[main e4f5a6b] Revert \"Add login form\"\n 1 file changed, 20 deletions(-)",
        "exercise": "Create a conflict by editing the same line on two branches, merge, and resolve it manually.",
        "mistake": "Using git reset --hard on shared commits, rewriting history others already depend on.",
        "interview": {
          "q": "When should you prefer revert over reset?",
          "a": "On shared or published history: revert adds a cancelling commit instead of rewriting commits others have pulled."
        }
      }
    ]
  },
  {
    "id": "mongodb",
    "name": "MongoDB",
    "icon": "🍃",
    "color": "#47A248",
    "desc": "MongoDB stores data as flexible JSON-like documents, making it a natural fit for apps whose data shape changes as they grow.",
    "topics": [
      {
        "title": "Documents and Collections",
        "definition": "MongoDB stores records as documents in BSON, a binary form of JSON, grouped into collections. Unlike table rows, documents in one collection may have different fields.",
        "points": [
          "A document is a set of field-value pairs, like a JSON object.",
          "Every document has a unique _id, generated automatically if you omit it.",
          "Collections are like tables, but without a fixed schema.",
          "Nested objects and arrays can live inside a single document."
        ],
        "code": "use mydb\ndb.users.insertOne({ name: \"Asha\", age: 22, skills: [\"Java\", \"SQL\"] })",
        "output": "{\n  acknowledged: true,\n  insertedId: ObjectId('665f1a2b3c4d5e6f7a8b9c0d')\n}",
        "exercise": "Create a products collection and insert a document with a nested price object.",
        "mistake": "Designing documents exactly like normalised SQL tables, forcing many slow joins (lookups) later.",
        "interview": {
          "q": "How is a MongoDB document different from a relational row?",
          "a": "A document can nest objects and arrays and need not share the same fields as others in its collection; a row follows a fixed table schema."
        }
      },
      {
        "title": "Inserting Documents",
        "definition": "insertOne adds a single document and insertMany adds a list in one round trip. MongoDB creates the collection automatically on first insert.",
        "points": [
          "insertMany accepts an array of documents.",
          "Provide your own _id only if you can guarantee uniqueness.",
          "Write results report acknowledged and the inserted ids.",
          "Ordered inserts stop at the first error; unordered continue past errors."
        ],
        "code": "db.products.insertMany([\n  { name: \"Pen\", price: 20, stock: 100 },\n  { name: \"Notebook\", price: 60, stock: 50 }\n])",
        "output": "{\n  acknowledged: true,\n  insertedIds: { '0': ObjectId('...'), '1': ObjectId('...') }\n}",
        "exercise": "Insert three students with different extra fields, such as one having a scholarship field.",
        "mistake": "Inserting numbers as strings (\"60\"), which breaks sorting and range queries later.",
        "interview": {
          "q": "What happens if you insert a duplicate _id?",
          "a": "MongoDB rejects it with a duplicate key error because _id has a unique index."
        }
      },
      {
        "title": "Querying with find and Filters",
        "definition": "db.collection.find(filter) returns documents matching conditions written as documents. Operators like $gt, $in and $or build richer conditions.",
        "points": [
          "find() with no filter returns every document in the collection.",
          "$gt, $gte, $lt, $lte compare values; $ne means not equal.",
          "$in matches any value in a list; $or matches any condition.",
          "Projection, the second argument, chooses which fields to return."
        ],
        "code": "db.products.find(\n  { price: { $gt: 30 } },\n  { name: 1, price: 1, _id: 0 }\n)",
        "output": "[ { name: 'Notebook', price: 60 } ]",
        "exercise": "Find students aged 20 or more who study Java, returning only name and age.",
        "mistake": "Forgetting that find returns a cursor; in shell it prints, but in code you must iterate or convert to an array.",
        "interview": {
          "q": "How do you query a field inside a nested document?",
          "a": "Use dot notation in quotes, for example { \"address.city\": \"Delhi\" }."
        }
      },
      {
        "title": "Updating and Deleting Documents",
        "definition": "updateOne and updateMany modify matching documents using operators such as $set and $inc. deleteOne and deleteMany remove them.",
        "points": [
          "$set changes fields, $unset removes them, $inc adds to a number.",
          "upsert: true inserts the document if no match is found.",
          "Always include a filter; an empty filter updates everything.",
          "Check matchedCount and modifiedCount in the result."
        ],
        "code": "db.products.updateOne(\n  { name: \"Pen\" },\n  { $inc: { stock: -5 }, $set: { offer: true } }\n)\ndb.products.deleteOne({ stock: 0 })",
        "output": "{\n  acknowledged: true,\n  matchedCount: 1,\n  modifiedCount: 1\n}",
        "exercise": "Give every product priced above 50 a 10 percent discount flag, then delete out-of-stock items.",
        "mistake": "Using a replacement document without operators by accident, wiping fields you meant to keep.",
        "interview": {
          "q": "What does $inc do if the field does not exist?",
          "a": "It creates the field with the increment value as its starting amount."
        }
      },
      {
        "title": "Indexes for Fast Queries",
        "definition": "An index is a sorted structure that lets MongoDB jump straight to matching documents instead of scanning the whole collection. The _id index exists by default.",
        "points": [
          "createIndex({ email: 1 }) builds an ascending index; -1 is descending.",
          "A unique index also prevents duplicate values.",
          "Compound indexes cover queries filtering on several fields together.",
          "explain() shows whether a query used an index or scanned (COLLSCAN)."
        ],
        "code": "db.users.createIndex({ email: 1 }, { unique: true })\ndb.users.find({ email: \"asha@example.com\" }).explain(\"executionStats\")",
        "output": "email_1\nstage: 'IXSCAN', totalDocsExamined: 1",
        "exercise": "Create an index on products.price and compare explain output before and after.",
        "mistake": "Indexing every field: each index slows writes and consumes memory.",
        "interview": {
          "q": "When does MongoDB still do a collection scan despite an index?",
          "a": "When the query cannot use the index prefix, or when matching most documents makes scanning cheaper."
        }
      },
      {
        "title": "The Aggregation Pipeline",
        "definition": "Aggregation processes documents through stages such as $match, $group and $sort, like an assembly line. It is MongoDB's tool for reports and analytics.",
        "points": [
          "$match filters early to reduce work in later stages.",
          "$group buckets documents by a key and computes $sum, $avg, $count.",
          "$project reshapes output fields; $sort and $limit order and trim.",
          "Stages run in the order you write them."
        ],
        "code": "db.orders.aggregate([\n  { $match: { status: \"paid\" } },\n  { $group: { _id: \"$city\", total: { $sum: \"$amount\" } } },\n  { $sort: { total: -1 } }\n])",
        "output": "[ { _id: 'Delhi', total: 12500 }, { _id: 'Pune', total: 8200 } ]",
        "exercise": "Group students by course and find the average marks per course, highest first.",
        "mistake": "Grouping before matching, forcing MongoDB to process documents you will throw away.",
        "interview": {
          "q": "What is the SQL equivalent of $group with $sum?",
          "a": "GROUP BY with SUM(), for example SELECT city, SUM(amount) FROM orders GROUP BY city."
        }
      },
      {
        "title": "Schema Design: Embedding vs Referencing",
        "definition": "Good MongoDB design follows how your app reads data. Embed related data inside one document when it is read together; reference another document by id when it grows large or is shared.",
        "points": [
          "Embed: an order containing its items, read in one query.",
          "Reference: a post storing authorId, fetched separately or with $lookup.",
          "Documents have a 16 MB size limit, so unbounded arrays must be referenced.",
          "Duplicate a little data (like author name) to avoid joins, and update it when it changes."
        ],
        "code": "db.orders.insertOne({\n  customer: \"Asha\",\n  items: [ { product: \"Pen\", qty: 2 }, { product: \"Notebook\", qty: 1 } ],\n  total: 100\n})",
        "output": "{\n  acknowledged: true,\n  insertedId: ObjectId('665f1a2b3c4d5e6f7a8b9c0e')\n}",
        "exercise": "Design a blog schema: decide what to embed in a post and what to reference, and justify each choice.",
        "mistake": "Embedding an ever-growing array such as all comments on a viral post, hitting the document size limit.",
        "interview": {
          "q": "When is referencing better than embedding?",
          "a": "When the related data is large, grows without bound, or is shared and updated independently, such as users referenced by many orders."
        }
      }
    ]
  },
  {
    "id": "aspnet",
    "name": "ASP.NET Core",
    "icon": "🔷",
    "color": "#512BD4",
    "desc": "ASP.NET Core is Microsoft's fast, cross-platform framework for building web APIs and websites with C# on Windows, Linux and macOS.",
    "topics": [
      {
        "title": "What ASP.NET Core Is and Project Structure",
        "definition": "ASP.NET Core is an open-source framework for building web apps and APIs in C#. A new project has Program.cs as the entry point, appsettings.json for configuration, and a .csproj file listing packages.",
        "points": [
          "Create apps with dotnet new webapi or dotnet new mvc.",
          "Program.cs builds the app, registers services and defines the request pipeline.",
          "appsettings.json holds connection strings and settings per environment.",
          "dotnet run starts the development server with hot reload via dotnet watch."
        ],
        "code": "dotnet new webapi -n ShopApi\ncd ShopApi\ndotnet run",
        "output": "info: Microsoft.Hosting.Lifetime[14]\n      Now listening on: http://localhost:5000",
        "exercise": "Create a webapi project, run it, and open the sample endpoint in your browser.",
        "mistake": "Editing generated files in bin or obj folders; they are build output and get overwritten.",
        "interview": {
          "q": "Why is ASP.NET Core called cross-platform?",
          "a": "It runs on .NET, which works on Windows, Linux and macOS, unlike the old Windows-only .NET Framework."
        }
      },
      {
        "title": "Minimal APIs and Routing",
        "definition": "Minimal APIs let you define endpoints directly in Program.cs with MapGet, MapPost and friends. Routing matches the URL and HTTP method to a handler.",
        "points": [
          "Route templates can capture values: /products/{id}.",
          "Handlers can return objects, which are serialised to JSON automatically.",
          "Results.Ok, Results.NotFound and Results.Created control status codes.",
          "Group related routes with MapGroup to share a prefix."
        ],
        "code": "var builder = WebApplication.CreateBuilder(args);\nvar app = builder.Build();\napp.MapGet(\"/hello/{name}\", (string name) => $\"Hello, {name}!\");\napp.Run();",
        "output": "GET /hello/Asha  ->  200 OK\n\"Hello, Asha!\"",
        "exercise": "Add endpoints to list products and fetch one product by id, returning 404 when missing.",
        "mistake": "Returning plain strings for errors instead of proper HTTP status codes clients can check.",
        "interview": {
          "q": "What decides which handler runs for a request?",
          "a": "Routing matches the request path and HTTP method against registered route templates, choosing the best match."
        }
      },
      {
        "title": "Controllers and the MVC Pattern",
        "definition": "For larger apps, controllers group related actions in classes. In MVC, models hold data, views render HTML with Razor, and controllers connect them.",
        "points": [
          "[ApiController] enables automatic validation and binding behaviour.",
          "[Route(\"api/[controller]\")] builds URLs from the class name.",
          "Action methods return IActionResult such as Ok(), NotFound() or View().",
          "Razor views mix HTML with C# using the @ symbol."
        ],
        "code": "[ApiController]\n[Route(\"api/[controller]\")]\npublic class ProductsController : ControllerBase\n{\n    [HttpGet(\"{id}\")]\n    public IActionResult Get(int id) => Ok(new { Id = id, Name = \"Pen\" });\n}",
        "output": "GET /api/products/5  ->  200 OK\n{\"id\":5,\"name\":\"Pen\"}",
        "exercise": "Create a StudentsController with GET all and GET by id actions returning sample data.",
        "mistake": "Putting database and business logic directly in controllers, making them huge and untestable.",
        "interview": {
          "q": "What does [ApiController] add?",
          "a": "Automatic model validation responses, binding source inference and problem-details error formatting."
        }
      },
      {
        "title": "Model Binding and Validation",
        "definition": "Model binding fills your method parameters and objects from the request: route values, query string, headers or JSON body. Data annotations then validate the values.",
        "points": [
          "[FromBody] reads JSON, [FromQuery] reads the query string, [FromRoute] reads the URL.",
          "Attributes like [Required] and [Range] declare validation rules.",
          "With [ApiController], invalid models automatically return 400.",
          "Records make clean, immutable request DTOs."
        ],
        "code": "public record CreateProduct(\n    [Required] string Name,\n    [Range(1, 100000)] decimal Price);\n\napp.MapPost(\"/products\", (CreateProduct p) => Results.Created($\"/products/1\", p));",
        "output": "POST /products {\"name\":\"Pen\",\"price\":20} -> 201 Created\n{\"name\":\"Pen\",\"price\":20}",
        "exercise": "Define a RegisterUser DTO with required email and a password of at least 8 characters.",
        "mistake": "Binding directly to database entities, letting clients set fields like IsAdmin they should never control.",
        "interview": {
          "q": "Where does model binding look for values by default?",
          "a": "Route values, query string and form data, plus the JSON body for complex types in API controllers."
        }
      },
      {
        "title": "Dependency Injection and Services",
        "definition": "ASP.NET Core has built-in dependency injection: register services once, and the framework supplies them to controllers and handlers that ask for them in their constructor.",
        "points": [
          "AddSingleton: one instance for the app lifetime.",
          "AddScoped: one instance per HTTP request, typical for DbContext.",
          "AddTransient: a new instance every time it is requested.",
          "Program against interfaces so implementations can be swapped and tested."
        ],
        "code": "builder.Services.AddScoped<IProductService, ProductService>();\n\npublic class ProductsController(IProductService service) : ControllerBase\n{\n    [HttpGet] public IActionResult Get() => Ok(service.GetAll());\n}",
        "output": "GET /api/products -> 200 OK\n[{\"id\":1,\"name\":\"Pen\"}]",
        "exercise": "Register a greeting service as scoped and inject it into a minimal API handler.",
        "mistake": "Registering a per-request service as singleton, leaking one user's data to others.",
        "interview": {
          "q": "Which lifetime suits a DbContext and why?",
          "a": "Scoped, so each request gets its own context and changes are tracked per request without cross-user sharing."
        }
      },
      {
        "title": "Entity Framework Core Basics",
        "definition": "EF Core is an object-relational mapper: you work with C# classes and LINQ, and it generates SQL. Migrations evolve the database schema as your model changes.",
        "points": [
          "DbContext represents a session with the database; DbSet<T> is a table.",
          "AddDbContext registers it with a connection string from configuration.",
          "dotnet ef migrations add creates a migration; database update applies it.",
          "LINQ queries like Where and OrderBy are translated to SQL."
        ],
        "code": "var products = await db.Products\n    .Where(p => p.Price > 50)\n    .OrderBy(p => p.Name)\n    .ToListAsync();",
        "output": "SELECT [p].[Id], [p].[Name], [p].[Price]\nFROM [Products] AS [p]\nWHERE [p].[Price] > 50\nORDER BY [p].[Name]",
        "exercise": "Create a Product entity, add a migration, insert two rows and query them with LINQ.",
        "mistake": "Calling ToList() before filtering, pulling the whole table into memory instead of filtering in SQL.",
        "interview": {
          "q": "What is a migration in EF Core?",
          "a": "A versioned set of schema changes generated from model changes, applied to bring the database in sync."
        }
      },
      {
        "title": "Middleware, Authentication and Configuration",
        "definition": "Every request passes through a pipeline of middleware components that can inspect, modify or short-circuit it. Authentication identifies the user; authorization decides what they may do.",
        "points": [
          "Middleware order matters: exception handling first, then HTTPS, routing, auth.",
          "UseAuthentication reads credentials; UseAuthorization enforces policies.",
          "[Authorize] protects an endpoint; [Authorize(Roles = \"Admin\")] checks roles.",
          "Secrets belong in environment variables or user-secrets, never in source code."
        ],
        "code": "builder.Services.AddAuthentication().AddJwtBearer();\nbuilder.Services.AddAuthorization();\nvar app = builder.Build();\napp.UseHttpsRedirection();\napp.UseAuthentication();\napp.UseAuthorization();\napp.MapGet(\"/profile\", () => \"Secret\").RequireAuthorization();",
        "output": "GET /profile (no token) -> 401 Unauthorized\nGET /profile (valid JWT) -> 200 OK \"Secret\"",
        "exercise": "Protect one endpoint with RequireAuthorization and test it with and without a token.",
        "mistake": "Calling UseAuthorization before UseAuthentication, so no user identity exists when policies run.",
        "interview": {
          "q": "What is the difference between authentication and authorization?",
          "a": "Authentication verifies who you are; authorization checks whether that identity is allowed to do something."
        }
      }
    ]
  },
  {
    "id": "django",
    "name": "Django",
    "icon": "🐍",
    "color": "#0C4B33",
    "desc": "Django is Python's batteries-included web framework: ORM, admin panel, authentication and forms come built in so you can ship quickly.",
    "topics": [
      {
        "title": "Django, MVT and Project Setup",
        "definition": "Django follows the Model-View-Template pattern: models define data, views handle requests, templates render HTML. A project contains settings; apps inside it hold features.",
        "points": [
          "Install with pip install django, then django-admin startproject mysite.",
          "python manage.py runserver starts the development server.",
          "Each app is created with startapp and registered in INSTALLED_APPS.",
          "settings.py holds database, template and security configuration."
        ],
        "code": "pip install django\ndjango-admin startproject mysite\ncd mysite\npython manage.py runserver",
        "output": "Watching for file changes with StatReloader\nStarting development server at http://127.0.0.1:8000/",
        "exercise": "Create a project and an app named blog, register it, and confirm the welcome page loads.",
        "mistake": "Leaving DEBUG = True in production, which exposes settings and stack traces to visitors.",
        "interview": {
          "q": "How does MVT differ from MVC?",
          "a": "Django's view acts like the controller and the template is the view; the model role is the same."
        }
      },
      {
        "title": "URLs and Views",
        "definition": "URL patterns in urls.py map paths to view functions. A view receives an HttpRequest and returns an HttpResponse.",
        "points": [
          "path('posts/<int:id>/', views.detail) captures typed values from the URL.",
          "Name routes with name='detail' and reverse them instead of hard-coding URLs.",
          "Views can return HttpResponse, JsonResponse or render a template.",
          "include() delegates a URL prefix to an app's own urls.py."
        ],
        "code": "# blog/urls.py\nfrom django.urls import path\nfrom . import views\nurlpatterns = [\n    path('', views.home, name='home'),\n    path('post/<int:id>/', views.detail, name='detail'),\n]\n\n# blog/views.py\nfrom django.http import HttpResponse\ndef home(request):\n    return HttpResponse('Welcome to my blog')",
        "output": "GET /  ->  200 OK\nWelcome to my blog",
        "exercise": "Add an about page view and URL, then link to it using the url template tag.",
        "mistake": "Hard-coding URLs in templates, so every link breaks when paths change.",
        "interview": {
          "q": "What does the <int:id> converter do?",
          "a": "It matches digits in the URL, converts them to a Python int and passes them to the view as id."
        }
      },
      {
        "title": "Templates and Static Files",
        "definition": "Django templates mix HTML with variables and tags. Template inheritance lets pages share a base layout, and static files (CSS, JS, images) are served separately.",
        "points": [
          "{{ variable }} prints a value; {% for %} and {% if %} add logic.",
          "{% extends 'base.html' %} with {% block content %} reuses layout.",
          "{% load static %} then {% static 'css/style.css' %} links assets.",
          "Filters transform values, e.g. {{ title|upper }}."
        ],
        "code": "<!-- base.html -->\n<html><body>\n<h1>My Blog</h1>\n{% block content %}{% endblock %}\n</body></html>\n\n<!-- home.html -->\n{% extends 'base.html' %}\n{% block content %}\n{% for post in posts %}<p>{{ post.title }}</p>{% endfor %}\n{% endblock %}",
        "output": "<h1>My Blog</h1>\n<p>First Post</p>\n<p>Second Post</p>",
        "exercise": "Build a base template with a navbar and a child page listing three posts.",
        "mistake": "Putting business logic in templates; keep templates for display and logic in views.",
        "interview": {
          "q": "Why use template inheritance?",
          "a": "Shared layout lives in one base file, so changing the header updates every page at once."
        }
      },
      {
        "title": "Models and Migrations",
        "definition": "A model is a Python class describing a database table. Migrations are generated files that create and evolve those tables as models change.",
        "points": [
          "Each field, like CharField or DateTimeField, becomes a column.",
          "makemigrations records model changes; migrate applies them.",
          "__str__ controls how objects appear in admin and shell.",
          "ForeignKey creates a many-to-one relationship with on_delete behaviour."
        ],
        "code": "from django.db import models\n\nclass Post(models.Model):\n    title = models.CharField(max_length=200)\n    body = models.TextField()\n    created = models.DateTimeField(auto_now_add=True)\n\n    def __str__(self):\n        return self.title",
        "output": "$ python manage.py makemigrations\nMigrations for 'blog': 0001_initial.py\n$ python manage.py migrate\nApplying blog.0001_initial... OK",
        "exercise": "Add an Author model and link Post to it with a ForeignKey, then migrate.",
        "mistake": "Editing the database by hand instead of through migrations, so teammates' databases drift apart.",
        "interview": {
          "q": "What is the difference between makemigrations and migrate?",
          "a": "makemigrations creates migration files from model changes; migrate applies them to the database."
        }
      },
      {
        "title": "QuerySets and the Admin Site",
        "definition": "The ORM lets you query with Python: Post.objects.filter(...) returns a lazy QuerySet. Registering models in admin gives a free data-management interface.",
        "points": [
          "filter() narrows, exclude() removes, get() fetches exactly one or raises.",
          "QuerySets are lazy: SQL runs only when results are used.",
          "order_by('-created') sorts newest first.",
          "createsuperuser makes an admin login for /admin/."
        ],
        "code": "posts = Post.objects.filter(title__icontains='django').order_by('-created')\nfor p in posts:\n    print(p.title)\n\n# blog/admin.py\nfrom django.contrib import admin\nfrom .models import Post\nadmin.site.register(Post)",
        "output": "Learning Django\nDjango Tips for Beginners",
        "exercise": "In the shell, create two posts, filter by a word in the title, and register Post in admin.",
        "mistake": "Using get() when multiple rows may match, which raises MultipleObjectsReturned.",
        "interview": {
          "q": "What does lazy evaluation of QuerySets give you?",
          "a": "You can chain filters and only one optimised SQL query runs when the results are finally needed."
        }
      },
      {
        "title": "Forms and Validation",
        "definition": "Django forms render fields, validate input and show errors. ModelForms generate a form directly from a model, and CSRF tokens protect submissions.",
        "points": [
          "is_valid() runs validation and fills cleaned_data with typed values.",
          "{% csrf_token %} is required in every POST form.",
          "form.save() on a ModelForm creates or updates the object.",
          "Redirect after a successful POST to prevent duplicate submissions on refresh."
        ],
        "code": "from django import forms\nfrom .models import Post\n\nclass PostForm(forms.ModelForm):\n    class Meta:\n        model = Post\n        fields = ['title', 'body']\n\ndef create(request):\n    form = PostForm(request.POST or None)\n    if form.is_valid():\n        form.save()\n        return redirect('home')\n    return render(request, 'create.html', {'form': form})",
        "output": "POST /create/ (valid data) -> 302 Redirect to /\nPOST /create/ (empty title) -> form re-shown with 'This field is required.'",
        "exercise": "Build a contact form with name, email and message, validating the email format.",
        "mistake": "Forgetting {% csrf_token %}, which makes every POST fail with a 403 error.",
        "interview": {
          "q": "Why redirect after a successful form POST?",
          "a": "It follows Post/Redirect/Get, so refreshing the page does not resubmit the form."
        }
      },
      {
        "title": "Authentication and Deployment Basics",
        "definition": "Django includes user accounts, login/logout views and permission checks. For deployment, turn off DEBUG, set ALLOWED_HOSTS and serve static files properly.",
        "points": [
          "UserCreationForm registers users with hashed passwords.",
          "@login_required protects a view from anonymous visitors.",
          "request.user tells you who is logged in.",
          "collectstatic gathers static files; gunicorn serves the app in production."
        ],
        "code": "from django.contrib.auth.decorators import login_required\n\n@login_required\ndef dashboard(request):\n    return render(request, 'dashboard.html', {'user': request.user})",
        "output": "GET /dashboard/ (logged out) -> 302 to /accounts/login/?next=/dashboard/\nGET /dashboard/ (logged in) -> 200 OK",
        "exercise": "Add login and logout pages and protect a profile view with login_required.",
        "mistake": "Storing passwords yourself instead of using Django's built-in hashing and auth views.",
        "interview": {
          "q": "Name two settings you must change before deploying.",
          "a": "DEBUG = False and ALLOWED_HOSTS set to your domain, plus a secret SECRET_KEY from the environment."
        }
      }
    ]
  },
  {
    "id": "mysql",
    "name": "MySQL",
    "icon": "🐬",
    "color": "#00758F",
    "desc": "MySQL is the world's most popular open-source relational database, powering everything from small websites to huge web platforms.",
    "topics": [
      {
        "title": "MySQL Basics: Databases and Tables",
        "definition": "MySQL organises data into databases containing tables of rows and columns. You define each column's type, and a primary key uniquely identifies every row.",
        "points": [
          "CREATE DATABASE and USE select where tables will live.",
          "Common types: INT, VARCHAR(n), DECIMAL, DATE, TEXT.",
          "PRIMARY KEY columns are unique and cannot be NULL.",
          "AUTO_INCREMENT generates ids automatically."
        ],
        "code": "CREATE DATABASE college;\nUSE college;\nCREATE TABLE students (\n  id INT PRIMARY KEY AUTO_INCREMENT,\n  name VARCHAR(50) NOT NULL,\n  marks INT\n);",
        "output": "Query OK, 1 row affected\nQuery OK, 0 rows affected",
        "exercise": "Create a library database with a books table: id, title, author and price.",
        "mistake": "Storing money in FLOAT, which introduces rounding errors; use DECIMAL instead.",
        "interview": {
          "q": "What does AUTO_INCREMENT do?",
          "a": "MySQL generates the next integer id automatically for each inserted row."
        }
      },
      {
        "title": "INSERT, SELECT and WHERE",
        "definition": "INSERT adds rows, SELECT reads them, and WHERE filters which rows are returned. These three statements cover most everyday database work.",
        "points": [
          "List columns in INSERT to stay safe if the table later changes.",
          "WHERE combines conditions with AND, OR and NOT.",
          "LIKE with % matches patterns, e.g. name LIKE 'A%'.",
          "IN and BETWEEN simplify lists and ranges."
        ],
        "code": "INSERT INTO students (name, marks) VALUES ('Asha', 88), ('Ravi', 74), ('Meera', 92);\nSELECT name, marks FROM students WHERE marks >= 80;",
        "output": "name  | marks\n------+------\nAsha  | 88\nMeera | 92",
        "exercise": "Insert five products and select those priced between 100 and 500.",
        "mistake": "Writing UPDATE or DELETE without WHERE, changing every row in the table.",
        "interview": {
          "q": "What is the difference between = and LIKE?",
          "a": "= matches an exact value; LIKE matches a pattern using % and _ wildcards."
        }
      },
      {
        "title": "Sorting, Limiting and Aggregates",
        "definition": "ORDER BY sorts results, LIMIT caps how many rows return, and aggregate functions like COUNT, SUM and AVG summarise groups with GROUP BY.",
        "points": [
          "ORDER BY marks DESC sorts highest first.",
          "LIMIT 10 OFFSET 20 pages through results.",
          "GROUP BY course with COUNT(*) counts rows per course.",
          "HAVING filters groups after aggregation; WHERE filters rows before."
        ],
        "code": "SELECT name, marks FROM students ORDER BY marks DESC LIMIT 2;\nSELECT COUNT(*) AS total, AVG(marks) AS average FROM students;",
        "output": "name  | marks\nMeera | 92\nAsha  | 88\ntotal | average\n3     | 84.6667",
        "exercise": "Find the top 3 students and the average marks, then count students scoring above 80.",
        "mistake": "Using WHERE to filter an aggregate like COUNT(*); that condition belongs in HAVING.",
        "interview": {
          "q": "When do you use HAVING instead of WHERE?",
          "a": "HAVING filters after GROUP BY aggregation, while WHERE filters individual rows before grouping."
        }
      },
      {
        "title": "Joins: Combining Tables",
        "definition": "Joins combine rows from related tables. INNER JOIN keeps only matches, LEFT JOIN keeps every left row even without a match.",
        "points": [
          "Join on the foreign key: ON students.course_id = courses.id.",
          "LEFT JOIN shows NULLs where the right table has no match.",
          "Table aliases (students s) shorten long queries.",
          "Self joins compare rows within the same table, e.g. employee and manager."
        ],
        "code": "SELECT s.name, c.title\nFROM students s\nINNER JOIN courses c ON s.course_id = c.id;",
        "output": "name  | title\n------+--------\nAsha  | DBMS\nRavi  | Java",
        "exercise": "Create courses and students tables, then list each student with their course, including students with no course.",
        "mistake": "Forgetting the ON condition, producing a cross join of every row with every row.",
        "interview": {
          "q": "What does LEFT JOIN return that INNER JOIN does not?",
          "a": "All rows from the left table, with NULLs for right-table columns when there is no match."
        }
      },
      {
        "title": "Constraints and Foreign Keys",
        "definition": "Constraints enforce rules inside the database itself: NOT NULL, UNIQUE, CHECK and FOREIGN KEY keep invalid data out no matter which app writes it.",
        "points": [
          "UNIQUE prevents duplicate emails or usernames.",
          "CHECK (marks BETWEEN 0 AND 100) rejects impossible values.",
          "FOREIGN KEY ensures course_id refers to a real course.",
          "ON DELETE CASCADE removes child rows with the parent; RESTRICT blocks deletion."
        ],
        "code": "CREATE TABLE enrollments (\n  student_id INT,\n  course_id INT,\n  PRIMARY KEY (student_id, course_id),\n  FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,\n  FOREIGN KEY (course_id) REFERENCES courses(id)\n);",
        "output": "Query OK, 0 rows affected\n-- inserting a non-existent student_id now fails with ERROR 1452",
        "exercise": "Add a UNIQUE constraint to an email column and test that duplicates are rejected.",
        "mistake": "Relying only on app-level validation, which other scripts or bugs can bypass.",
        "interview": {
          "q": "Why enforce rules with constraints instead of only in code?",
          "a": "The database is the last line of defence; constraints protect data from every application and manual query."
        }
      },
      {
        "title": "Indexes and EXPLAIN",
        "definition": "An index speeds up lookups on a column at the cost of extra storage and slower writes. EXPLAIN shows how MySQL plans to run a query.",
        "points": [
          "Index columns used in WHERE, JOIN and ORDER BY.",
          "A composite index (a, b) helps queries filtering on a, or a and b.",
          "EXPLAIN's type ALL means a full table scan; ref or range means an index is used.",
          "Too many indexes slow INSERT and UPDATE."
        ],
        "code": "CREATE INDEX idx_marks ON students(marks);\nEXPLAIN SELECT * FROM students WHERE marks > 80;",
        "output": "type: range, key: idx_marks, rows: 2\n-- before the index: type: ALL (full scan)",
        "exercise": "Run EXPLAIN on a query before and after adding an index and compare rows examined.",
        "mistake": "Indexing low-cardinality columns like gender, where the index rarely helps.",
        "interview": {
          "q": "Why can an index make writes slower?",
          "a": "Every insert or update must also maintain each index structure, adding work."
        }
      },
      {
        "title": "Transactions, Users and Backup",
        "definition": "A transaction groups statements so they all succeed or all roll back, keeping data consistent. Users and privileges control access, and mysqldump backs up data.",
        "points": [
          "START TRANSACTION, then COMMIT to save or ROLLBACK to undo.",
          "ACID: Atomicity, Consistency, Isolation, Durability.",
          "GRANT SELECT ON college.* TO 'reader'@'localhost' limits permissions.",
          "mysqldump college > backup.sql creates a restorable backup."
        ],
        "code": "START TRANSACTION;\nUPDATE accounts SET balance = balance - 500 WHERE id = 1;\nUPDATE accounts SET balance = balance + 500 WHERE id = 2;\nCOMMIT;",
        "output": "Query OK, 1 row affected\nQuery OK, 1 row affected\nQuery OK, 0 rows affected",
        "exercise": "Simulate a failed transfer with ROLLBACK and verify balances are unchanged; then dump the database.",
        "mistake": "Giving applications the root account instead of a least-privilege user.",
        "interview": {
          "q": "What does atomicity guarantee in a transaction?",
          "a": "Either every statement in the transaction is applied, or none of them are."
        }
      }
    ]
  },
  {
    "id": "postgresql",
    "name": "PostgreSQL",
    "icon": "🐘",
    "color": "#336791",
    "desc": "PostgreSQL is a powerful open-source relational database known for standards compliance, rich data types and reliability.",
    "topics": [
      {
        "title": "PostgreSQL and the psql Shell",
        "definition": "PostgreSQL is an advanced relational database; psql is its command-line client. Backslash commands like \\l and \\dt inspect databases and tables.",
        "points": [
          "createdb and psql -d name connect you to a database.",
          "\\l lists databases, \\dt lists tables, \\d table describes one.",
          "SQL statements end with a semicolon; psql commands do not.",
          "PostgreSQL identifiers are case-sensitive when quoted, lowercase otherwise."
        ],
        "code": "createdb college\npsql -d college\n\\dt",
        "output": "List of relations\n Schema |   Name   | Type  | Owner\n--------+----------+-------+-------\n public | students | table | asha",
        "exercise": "Create a database, connect with psql, and list its tables with \\dt.",
        "mistake": "Quoting identifiers with capitals like \"Students\", then being forced to quote them forever.",
        "interview": {
          "q": "How does PostgreSQL treat unquoted table names?",
          "a": "It folds them to lowercase, so Students and students refer to the same table."
        }
      },
      {
        "title": "Tables and Rich Data Types",
        "definition": "Beyond standard types, PostgreSQL offers SERIAL/IDENTITY keys, arrays, JSONB, UUID and precise NUMERIC, letting one table model more of your data.",
        "points": [
          "GENERATED ALWAYS AS IDENTITY creates auto-numbered ids.",
          "TEXT has no length limit penalty versus VARCHAR in PostgreSQL.",
          "BOOLEAN stores true/false; TIMESTAMPTZ stores timezone-aware times.",
          "CHECK and UNIQUE constraints work as in standard SQL."
        ],
        "code": "CREATE TABLE students (\n  id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  name TEXT NOT NULL,\n  marks INT CHECK (marks BETWEEN 0 AND 100),\n  enrolled_on DATE DEFAULT CURRENT_DATE\n);",
        "output": "CREATE TABLE",
        "exercise": "Create an events table with an identity id, title and timestamptz start time.",
        "mistake": "Using TIMESTAMP without timezone for global apps, causing confusing times across regions.",
        "interview": {
          "q": "When should you prefer TIMESTAMPTZ over TIMESTAMP?",
          "a": "Whenever times come from different timezones; it stores an absolute moment and displays it in the session timezone."
        }
      },
      {
        "title": "Filtering, Joins and Aggregates",
        "definition": "PostgreSQL supports full standard SQL: joins, grouping, and handy extras like ILIKE for case-insensitive matching and RETURNING to get rows back from writes.",
        "points": [
          "ILIKE matches patterns ignoring case.",
          "RETURNING id after INSERT gives the generated key in one query.",
          "STRING_AGG concatenates grouped values into one string.",
          "FILTER (WHERE ...) computes conditional aggregates."
        ],
        "code": "INSERT INTO students (name, marks) VALUES ('Asha', 88) RETURNING id;\nSELECT name FROM students WHERE name ILIKE 'a%';",
        "output": " id\n----\n  1\n name\n------\n Asha",
        "exercise": "Insert a student with RETURNING, then find names containing 'sh' ignoring case.",
        "mistake": "Fetching the new id with a second SELECT MAX(id) query, which races with other inserts.",
        "interview": {
          "q": "What does RETURNING do?",
          "a": "It returns columns from rows affected by INSERT, UPDATE or DELETE, avoiding a follow-up SELECT."
        }
      },
      {
        "title": "CTEs and Window Functions",
        "definition": "Common Table Expressions (WITH) name a subquery for readability. Window functions compute across related rows, like ranking students within each course, without collapsing them.",
        "points": [
          "WITH top AS (...) SELECT ... builds queries in readable steps.",
          "ROW_NUMBER() OVER (PARTITION BY course ORDER BY marks DESC) ranks per group.",
          "RANK() gives ties the same rank; DENSE_RANK() leaves no gaps.",
          "LAG and LEAD peek at previous and next rows."
        ],
        "code": "WITH ranked AS (\n  SELECT name, course, marks,\n         ROW_NUMBER() OVER (PARTITION BY course ORDER BY marks DESC) AS rn\n  FROM students\n)\nSELECT name, course, marks FROM ranked WHERE rn <= 3;",
        "output": " name  | course | marks\n-------+--------+-------\n Asha  | MCA    |    88\n Ravi  | MCA    |    74",
        "exercise": "Rank students within each course and show only the topper of every course.",
        "mistake": "Using GROUP BY when you need row-level detail plus a rank; that is a window function job.",
        "interview": {
          "q": "How is a window function different from GROUP BY?",
          "a": "GROUP BY collapses rows into one per group; window functions keep every row and add a computed value."
        }
      },
      {
        "title": "JSONB and Arrays",
        "definition": "JSONB stores JSON in a binary, indexable form, ideal for flexible attributes. Arrays store lists in a column, with operators to test membership.",
        "points": [
          "-> returns JSON, ->> returns text from a JSONB field.",
          "@> tests containment: data @> '{\"city\":\"Delhi\"}'.",
          "GIN indexes make JSONB and array searches fast.",
          "ANY(tags) checks if a value appears in an array column."
        ],
        "code": "CREATE TABLE profiles (id INT PRIMARY KEY, data JSONB);\nINSERT INTO profiles VALUES (1, '{\"city\":\"Delhi\",\"skills\":[\"SQL\",\"Python\"]}');\nSELECT data->>'city' AS city FROM profiles WHERE data @> '{\"city\":\"Delhi\"}';",
        "output": " city\n-------\n Delhi",
        "exercise": "Store product specs as JSONB and query products whose specs contain a given brand.",
        "mistake": "Putting everything in JSONB and losing type checks, constraints and easy joins for core fields.",
        "interview": {
          "q": "Why JSONB instead of plain JSON?",
          "a": "JSONB is stored decomposed and supports indexing and containment operators; plain JSON only preserves the exact text."
        }
      },
      {
        "title": "Indexes and Query Plans",
        "definition": "PostgreSQL offers B-tree, GIN, GiST and partial indexes. EXPLAIN ANALYZE runs a query and reports the real plan and timings.",
        "points": [
          "B-tree suits equality and range queries on most columns.",
          "Partial indexes cover only rows matching a WHERE clause, saving space.",
          "EXPLAIN ANALYZE shows actual rows and time per step.",
          "VACUUM and ANALYZE keep statistics fresh for the planner."
        ],
        "code": "CREATE INDEX idx_students_marks ON students(marks) WHERE marks >= 80;\nEXPLAIN ANALYZE SELECT * FROM students WHERE marks > 90;",
        "output": "Index Scan using idx_students_marks on students\n  Index Cond: (marks > 90)\nExecution Time: 0.08 ms",
        "exercise": "Compare EXPLAIN ANALYZE output for a query with and without an index.",
        "mistake": "Adding indexes blindly without checking the plan; unused indexes only slow writes.",
        "interview": {
          "q": "What extra information does EXPLAIN ANALYZE give over EXPLAIN?",
          "a": "It actually executes the query, showing real row counts and timings versus estimates."
        }
      },
      {
        "title": "Transactions, Roles and Backup",
        "definition": "PostgreSQL transactions are ACID and support savepoints. Roles manage login and permissions, and pg_dump creates logical backups.",
        "points": [
          "BEGIN, COMMIT and ROLLBACK control transactions.",
          "SAVEPOINT lets you undo part of a transaction.",
          "CREATE ROLE app LOGIN PASSWORD ...; GRANT SELECT ON ... limits access.",
          "pg_dump college > college.sql backs up; psql restores it."
        ],
        "code": "BEGIN;\nUPDATE accounts SET balance = balance - 500 WHERE id = 1;\nSAVEPOINT before_bonus;\nUPDATE accounts SET balance = balance + 500 WHERE id = 2;\nCOMMIT;",
        "output": "BEGIN\nUPDATE 1\nSAVEPOINT\nUPDATE 1\nCOMMIT",
        "exercise": "Create a read-only role, grant SELECT on students, and verify it cannot INSERT.",
        "mistake": "Running applications as the postgres superuser, so one bug can drop anything.",
        "interview": {
          "q": "What is a savepoint used for?",
          "a": "It marks a point inside a transaction you can roll back to without aborting the whole transaction."
        }
      }
    ]
  },
  {
    "id": "sqlite",
    "name": "SQLite",
    "icon": "🪶",
    "color": "#0F80CC",
    "desc": "SQLite is a tiny, serverless database engine that stores a whole database in one file, perfect for apps, prototypes and embedded use.",
    "topics": [
      {
        "title": "What SQLite Is: A Single-File Database",
        "definition": "SQLite is a library, not a server: your app reads and writes a single database file directly. It is the most widely deployed database in the world, inside phones and browsers.",
        "points": [
          "No server to install or manage; the file is the database.",
          "The sqlite3 command-line tool opens or creates a file.",
          "Zero configuration makes it ideal for local apps and testing.",
          "One writer at a time, but many simultaneous readers."
        ],
        "code": "sqlite3 college.db\n.tables",
        "output": "sqlite> .tables\n(no tables yet - a new empty database file was created)",
        "exercise": "Open a new database file with sqlite3 and check .tables and .mode.",
        "mistake": "Expecting user accounts and network access; SQLite has neither by design.",
        "interview": {
          "q": "Why is SQLite called serverless?",
          "a": "The engine runs inside your application process and accesses the file directly, with no separate server."
        }
      },
      {
        "title": "Creating Tables and Type Affinity",
        "definition": "SQLite uses type affinity instead of strict types: columns suggest a type, and values are converted when sensible. STRICT tables (3.37+) enforce types if you want them.",
        "points": [
          "INTEGER PRIMARY KEY auto-generates rowids.",
          "TEXT, REAL, BLOB and NUMERIC are the affinity families.",
          "NOT NULL, UNIQUE and CHECK constraints still apply.",
          ".schema shows the CREATE statements of your tables."
        ],
        "code": "CREATE TABLE students (\n  id INTEGER PRIMARY KEY,\n  name TEXT NOT NULL,\n  marks INTEGER CHECK (marks BETWEEN 0 AND 100)\n);\n.schema students",
        "output": "CREATE TABLE students (\n  id INTEGER PRIMARY KEY,\n  name TEXT NOT NULL,\n  marks INTEGER CHECK (marks BETWEEN 0 AND 100)\n);",
        "exercise": "Create a notes table with id, title and body, then view it with .schema.",
        "mistake": "Assuming VARCHAR(10) truncates long text; SQLite ignores the length.",
        "interview": {
          "q": "What is type affinity?",
          "a": "A column preference for a storage class; SQLite converts values to that type when it can, but does not strictly enforce it."
        }
      },
      {
        "title": "CRUD Queries in SQLite",
        "definition": "Standard SQL works: INSERT, SELECT, UPDATE and DELETE. Dot commands like .mode column and .headers on make shell output readable.",
        "points": [
          "INSERT INTO ... VALUES adds rows; last_insert_rowid() gives the new id.",
          "UPDATE and DELETE need WHERE to avoid touching all rows.",
          "LIKE is case-insensitive for ASCII by default.",
          "LIMIT and ORDER BY work as in other databases."
        ],
        "code": ".headers on\n.mode column\nINSERT INTO students (name, marks) VALUES ('Asha', 88), ('Ravi', 74);\nSELECT * FROM students WHERE marks > 80;",
        "output": "id  name  marks\n--  ----  -----\n1   Asha  88",
        "exercise": "Insert three students, update one mark, and delete the lowest scorer.",
        "mistake": "Forgetting .headers/.mode and misreading which value belongs to which column.",
        "interview": {
          "q": "How do you get the id of the row you just inserted?",
          "a": "SELECT last_insert_rowid(); returns the rowid of the most recent insert on that connection."
        }
      },
      {
        "title": "Joins, Aggregates and Views",
        "definition": "SQLite supports INNER and LEFT joins, GROUP BY aggregates, and views that save a query as a virtual table.",
        "points": [
          "Views simplify repeated complex queries.",
          "GROUP BY with COUNT, AVG summarises data.",
          "Subqueries can appear in WHERE and FROM.",
          "Window functions are supported since SQLite 3.25."
        ],
        "code": "CREATE VIEW toppers AS\nSELECT name, marks FROM students WHERE marks >= 85;\nSELECT * FROM toppers ORDER BY marks DESC;",
        "output": "name  marks\n----  -----\nAsha  88",
        "exercise": "Create a view of students scoring at least 75 and query it sorted by marks.",
        "mistake": "Expecting RIGHT JOIN in old SQLite versions; it was added only in 3.39.",
        "interview": {
          "q": "Does a view store data?",
          "a": "No, a view stores the query and runs it each time you select from it."
        }
      },
      {
        "title": "Transactions, WAL Mode and Foreign Keys",
        "definition": "Transactions keep multi-step changes atomic. WAL (write-ahead logging) mode improves concurrency, and foreign keys must be switched on per connection.",
        "points": [
          "BEGIN, COMMIT, ROLLBACK wrap related changes.",
          "PRAGMA journal_mode=WAL; allows readers while a writer works.",
          "PRAGMA foreign_keys=ON; is required or FK rules are ignored.",
          "Busy timeout helps when the file is briefly locked."
        ],
        "code": "PRAGMA foreign_keys=ON;\nPRAGMA journal_mode=WAL;\nBEGIN;\nINSERT INTO students (name, marks) VALUES ('Meera', 92);\nCOMMIT;",
        "output": "wal\n-- transaction committed, Meera added",
        "exercise": "Enable foreign keys, create parent and child tables, and test that a bad reference fails.",
        "mistake": "Assuming foreign keys are enforced by default; in SQLite they are off until enabled.",
        "interview": {
          "q": "Why use WAL mode?",
          "a": "Readers do not block the writer and vice versa, improving concurrency for app workloads."
        }
      },
      {
        "title": "Using SQLite from Python",
        "definition": "Python ships with the sqlite3 module. Connect, execute parameterised queries with ? placeholders, commit, and close.",
        "points": [
          "Use ? placeholders, never string formatting, to prevent SQL injection.",
          "cursor.execute runs one statement; executemany runs many.",
          "commit() saves changes; closing without commit discards them.",
          "row_factory = sqlite3.Row gives dict-like rows."
        ],
        "code": "import sqlite3\nconn = sqlite3.connect('college.db')\ncur = conn.cursor()\ncur.execute('INSERT INTO students (name, marks) VALUES (?, ?)', ('Asha', 88))\nconn.commit()\nfor row in cur.execute('SELECT name, marks FROM students'):\n    print(row)\nconn.close()",
        "output": "('Asha', 88)",
        "exercise": "Write a script that inserts two students from user input using placeholders and prints all rows.",
        "mistake": "Building SQL with f-strings from user input, opening the door to SQL injection.",
        "interview": {
          "q": "Why use ? placeholders instead of formatting values into SQL?",
          "a": "The driver escapes values safely, preventing SQL injection and quoting bugs."
        }
      },
      {
        "title": "Backup, PRAGMA and When Not to Use SQLite",
        "definition": "The .backup command copies a live database safely. PRAGMA statements inspect and tune the file. SQLite shines locally but is the wrong tool for high-write multi-server systems.",
        "points": [
          ".backup backup.db makes a consistent copy even during use.",
          "PRAGMA integrity_check verifies the file is healthy.",
          "VACUUM rebuilds the file and reclaims deleted space.",
          "Choose PostgreSQL/MySQL for many simultaneous writers or network access."
        ],
        "code": ".backup college-backup.db\nPRAGMA integrity_check;",
        "output": "ok",
        "exercise": "Back up your database, run integrity_check, and note one case where you would pick PostgreSQL instead.",
        "mistake": "Copying the .db file with cp while the app is writing, which can corrupt the copy.",
        "interview": {
          "q": "Name a workload where SQLite is a poor fit.",
          "a": "A busy multi-server web app with many concurrent writers needing network access and user permissions."
        }
      }
    ]
  },
  {
    "id": "aws",
    "name": "AWS",
    "icon": "☁️",
    "color": "#FF9900",
    "desc": "Amazon Web Services rents computing, storage and databases over the internet, so you pay only for what you use and scale on demand.",
    "topics": [
      {
        "title": "Cloud Computing and AWS Global Infrastructure",
        "definition": "Cloud computing means renting IT resources instead of buying servers. AWS organises the world into Regions, each with multiple Availability Zones (separate data centres) for resilience.",
        "points": [
          "On-demand pricing: pay per second or hour, no upfront hardware.",
          "A Region is a geographic area, e.g. ap-south-1 (Mumbai).",
          "Availability Zones isolate failures within a Region.",
          "Edge locations cache content close to users via CloudFront."
        ],
        "code": "aws ec2 describe-regions --query \"Regions[].RegionName\"",
        "output": "[\"ap-south-1\", \"us-east-1\", \"eu-west-1\", ...]",
        "exercise": "List AWS Regions with the CLI and pick the one closest to your users; note why latency matters.",
        "mistake": "Deploying everything in one Availability Zone, so one data-centre failure takes the app down.",
        "interview": {
          "q": "What is the difference between a Region and an Availability Zone?",
          "a": "A Region is a geographic area containing multiple isolated Availability Zones, each with its own power and networking."
        }
      },
      {
        "title": "IAM: Users, Roles and Policies",
        "definition": "IAM (Identity and Access Management) controls who can do what in your AWS account. Policies are JSON documents granting permissions; roles give temporary credentials to services and people.",
        "points": [
          "Never use the root account for daily work; enable MFA on it.",
          "Grant least privilege: only the permissions actually needed.",
          "Roles are assumed by EC2, Lambda etc., avoiding stored access keys.",
          "Groups attach policies to many users at once."
        ],
        "code": "aws iam create-user --user-name asha\naws iam attach-user-policy --user-name asha \\\n  --policy-arn arn:aws:iam::aws:policy/AmazonS3ReadOnlyAccess",
        "output": "{\n  \"User\": { \"UserName\": \"asha\", \"UserId\": \"AIDACKCEVSQ6C2EXAMPLE\" }\n}",
        "exercise": "Create a user with S3 read-only access and explain why read-only is safer than full access.",
        "mistake": "Hard-coding access keys in code or committing them to GitHub.",
        "interview": {
          "q": "Why prefer IAM roles over access keys for applications?",
          "a": "Roles provide short-lived, automatically rotated credentials, so there is no long-term secret to leak."
        }
      },
      {
        "title": "EC2: Virtual Servers in the Cloud",
        "definition": "EC2 provides virtual machines called instances. You choose an AMI (image), instance type (CPU/RAM), storage and security group rules, then connect over SSH.",
        "points": [
          "Instance types like t3.micro suit small workloads; sizes scale up.",
          "Security groups act as a firewall controlling inbound/outbound traffic.",
          "Key pairs authenticate SSH logins; keep the private key safe.",
          "Stop instances you are not using to avoid charges; storage may still cost."
        ],
        "code": "aws ec2 run-instances --image-id ami-0abcdef1234567890 \\\n  --instance-type t3.micro --key-name my-key --count 1",
        "output": "{\n  \"Instances\": [{ \"InstanceId\": \"i-0a1b2c3d4e5f67890\", \"State\": { \"Name\": \"pending\" } }]\n}",
        "exercise": "Launch a t3.micro, connect by SSH, install nginx, then terminate it and check billing impact.",
        "mistake": "Opening SSH (port 22) to 0.0.0.0/0, inviting brute-force attacks from the whole internet.",
        "interview": {
          "q": "What is an AMI?",
          "a": "An Amazon Machine Image: a template containing the OS and software used to launch an EC2 instance."
        }
      },
      {
        "title": "S3: Object Storage and Static Hosting",
        "definition": "S3 stores objects (files) in buckets with near-unlimited capacity and very high durability. It can also host static websites directly.",
        "points": [
          "Bucket names are globally unique across all AWS accounts.",
          "Objects are accessed by key, like a file path.",
          "Versioning keeps old copies; lifecycle rules archive or delete old data.",
          "Block public access by default; share via presigned URLs when needed."
        ],
        "code": "aws s3 mb s3://my-app-assets-123\naws s3 cp index.html s3://my-app-assets-123/\naws s3 ls s3://my-app-assets-123/",
        "output": "make_bucket: my-app-assets-123\nupload: ./index.html to s3://my-app-assets-123/index.html\n2026-12-18 10:00:00        512 index.html",
        "exercise": "Create a bucket, upload a file, and generate a presigned URL valid for one hour.",
        "mistake": "Making a bucket public to share one file, exposing everything else in it.",
        "interview": {
          "q": "How durable is S3 standard storage?",
          "a": "Designed for 99.999999999% (eleven nines) durability by replicating objects across multiple Availability Zones."
        }
      },
      {
        "title": "VPC: Your Private Network on AWS",
        "definition": "A VPC is an isolated virtual network where your resources live. Subnets split it into public parts reachable from the internet and private parts that are not.",
        "points": [
          "Public subnets route to an Internet Gateway; private ones use a NAT Gateway for outbound only.",
          "Route tables decide where traffic goes.",
          "Security groups guard instances; NACLs guard subnets.",
          "Put databases in private subnets, web servers in public ones."
        ],
        "code": "aws ec2 create-vpc --cidr-block 10.0.0.0/16\naws ec2 create-subnet --vpc-id vpc-0abc123 --cidr-block 10.0.1.0/24",
        "output": "{\n  \"Vpc\": { \"VpcId\": \"vpc-0abc123\", \"CidrBlock\": \"10.0.0.0/16\" }\n}",
        "exercise": "Sketch a VPC with one public and one private subnet and label where a web server and database belong.",
        "mistake": "Placing a database in a public subnet with a public IP, exposing it to the internet.",
        "interview": {
          "q": "What does a NAT Gateway allow private-subnet resources to do?",
          "a": "Reach the internet for updates and API calls without accepting inbound connections."
        }
      },
      {
        "title": "Managed Databases: RDS and DynamoDB",
        "definition": "RDS runs relational databases (MySQL, PostgreSQL) with automated backups and patching. DynamoDB is a serverless NoSQL key-value database that scales automatically.",
        "points": [
          "RDS Multi-AZ keeps a standby replica for automatic failover.",
          "Automated snapshots enable point-in-time restore.",
          "DynamoDB charges per request or provisioned capacity; no servers to manage.",
          "Choose RDS for joins and SQL, DynamoDB for huge scale key lookups."
        ],
        "code": "aws rds create-db-instance --db-instance-identifier college-db \\\n  --engine mysql --db-instance-class db.t3.micro \\\n  --allocated-storage 20 --master-username admin --master-user-password 'ChangeMe123!'",
        "output": "{\n  \"DBInstance\": { \"DBInstanceIdentifier\": \"college-db\", \"DBInstanceStatus\": \"creating\" }\n}",
        "exercise": "Compare RDS MySQL and DynamoDB for a college records app and justify your choice.",
        "mistake": "Leaving an RDS instance publicly accessible with a weak password.",
        "interview": {
          "q": "When is DynamoDB a better fit than RDS?",
          "a": "For massive, predictable key-based access patterns where automatic scaling matters more than joins and complex queries."
        }
      },
      {
        "title": "Lambda and Serverless Basics",
        "definition": "Lambda runs your code in response to events without managing servers. You pay per request and execution time, and it scales from zero to thousands of parallel runs.",
        "points": [
          "Triggers include API Gateway, S3 uploads and schedules (EventBridge).",
          "Functions are stateless; store data in S3 or DynamoDB.",
          "Cold starts add latency after idle periods.",
          "CloudWatch Logs collects function output for debugging."
        ],
        "code": "exports.handler = async (event) => {\n  const name = event.queryStringParameters?.name || 'World';\n  return { statusCode: 200, body: JSON.stringify({ message: `Hello, ${name}!` }) };\n};",
        "output": "GET /hello?name=Asha -> 200 OK\n{\"message\":\"Hello, Asha!\"}",
        "exercise": "Deploy a hello-world Lambda behind API Gateway and test it with different names.",
        "mistake": "Storing files on Lambda's local disk expecting them to persist between invocations.",
        "interview": {
          "q": "What does serverless actually mean here?",
          "a": "AWS manages the servers; you only supply code and pay for execution time, with automatic scaling."
        }
      }
    ]
  },
  {
    "id": "cyber-security",
    "name": "Cyber Security",
    "icon": "🛡️",
    "color": "#DC2626",
    "desc": "Cyber security protects systems, accounts and data from attacks using a mix of strong habits, correct configuration and layered defences.",
    "topics": [
      {
        "title": "The CIA Triad and Common Threats",
        "definition": "Security goals are summed up by the CIA triad: Confidentiality (only authorised people see data), Integrity (data is not altered) and Availability (systems work when needed). Threats include malware, phishing, ransomware and insider misuse.",
        "points": [
          "A vulnerability is a weakness; an exploit uses it; a threat actor attacks.",
          "Risk = likelihood x impact, guiding where to spend effort.",
          "Defence in depth layers controls so one failure is not fatal.",
          "The human factor causes most breaches, so training matters."
        ],
        "code": "# Check which ports your machine exposes\nss -tuln",
        "output": "Netid State  Local Address:Port\ntcp   LISTEN 0.0.0.0:22\ntcp   LISTEN 127.0.0.1:5432",
        "exercise": "For a college portal, give one example each of a confidentiality, integrity and availability failure.",
        "mistake": "Buying one expensive tool and ignoring basics like updates and backups.",
        "interview": {
          "q": "What does defence in depth mean?",
          "a": "Layering multiple independent controls so an attacker must defeat several, not just one."
        }
      },
      {
        "title": "Passwords, MFA and Hashing",
        "definition": "Strong unique passwords plus multi-factor authentication (MFA) stop most account takeovers. Systems must store passwords as salted hashes, never plain text.",
        "points": [
          "Use a password manager to generate long, unique passwords.",
          "MFA adds a second proof: app code, security key or biometrics.",
          "Hashing is one-way; bcrypt/argon2 are deliberately slow to resist cracking.",
          "A unique salt per password defeats rainbow tables."
        ],
        "code": "import bcrypt\npw = b'my-password'\nhashed = bcrypt.hashpw(pw, bcrypt.gensalt())\nprint(bcrypt.checkpw(pw, hashed))",
        "output": "True",
        "exercise": "Enable MFA on your email account and check whether your passwords are reused anywhere.",
        "mistake": "Reusing one password everywhere, so a single site leak unlocks all accounts.",
        "interview": {
          "q": "Why store hashes instead of encrypting passwords?",
          "a": "Encryption can be reversed with a key; a good hash cannot, so a database leak does not reveal passwords."
        }
      },
      {
        "title": "Phishing and Social Engineering",
        "definition": "Social engineering manipulates people rather than machines. Phishing emails and messages impersonate trusted senders to steal credentials or install malware.",
        "points": [
          "Check the sender address and hover links before clicking.",
          "Urgency and threats ('account closing today') are classic pressure tactics.",
          "Verify unusual requests through a separate channel, like calling the person.",
          "Report phishing to your IT team instead of just deleting it."
        ],
        "code": "# Inspect a suspicious link before opening it\ncurl -I https://example-login-verify.com",
        "output": "HTTP/2 200\nserver: nginx\n# Domain does not match the real bank - do not enter credentials",
        "exercise": "Find a sample phishing email online and list five red flags in it.",
        "mistake": "Entering credentials on a page reached from an email link instead of typing the real site address.",
        "interview": {
          "q": "What is spear phishing?",
          "a": "A targeted phishing attack personalised for a specific person or organisation using researched details."
        }
      },
      {
        "title": "Malware and Endpoint Protection",
        "definition": "Malware includes viruses, worms, trojans and ransomware that encrypts files for payment. Protection combines updates, antivirus/EDR, least privilege and tested backups.",
        "points": [
          "Keep OS and apps patched; most malware exploits known holes.",
          "Do not run unknown attachments or pirated software.",
          "Ransomware defence: offline, tested backups you can restore from.",
          "Least privilege limits what malware can damage if it runs."
        ],
        "code": "# Verify a downloaded file's integrity\nsha256sum setup.exe",
        "output": "9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08  setup.exe",
        "exercise": "Check that automatic updates are on and locate your latest backup; test restoring one file.",
        "mistake": "Paying ransomware demands, which funds criminals and often does not restore data.",
        "interview": {
          "q": "Why are offline backups critical against ransomware?",
          "a": "Ransomware encrypts everything it can reach, including connected backups; offline copies stay safe."
        }
      },
      {
        "title": "Network Security: Firewalls and VPNs",
        "definition": "Firewalls filter traffic by rules, segmenting networks so sensitive systems are not reachable from everywhere. VPNs encrypt traffic over untrusted networks like public Wi-Fi.",
        "points": [
          "Default-deny: block everything, allow only needed ports.",
          "Segment guest Wi-Fi, office systems and servers separately.",
          "A VPN creates an encrypted tunnel; it does not make you anonymous.",
          "Keep router firmware updated and change default admin passwords."
        ],
        "code": "# Allow HTTPS, deny everything else inbound (ufw example)\nsudo ufw allow 443/tcp\nsudo ufw default deny incoming\nsudo ufw enable",
        "output": "Firewall is active and enabled on system startup",
        "exercise": "List the open ports on your home router and close any you do not recognise.",
        "mistake": "Leaving router admin credentials as admin/admin, the first thing attackers try.",
        "interview": {
          "q": "What does a firewall rule 'allow 443/tcp' permit?",
          "a": "Inbound HTTPS web traffic on port 443; other ports remain blocked under default-deny."
        }
      },
      {
        "title": "Web Security and the OWASP Top 10",
        "definition": "The OWASP Top 10 lists the most critical web risks, including broken access control, injection and cross-site scripting (XSS). Most are prevented by careful coding habits.",
        "points": [
          "SQL injection: always use parameterised queries.",
          "XSS: escape user input before showing it in HTML.",
          "Broken access control: check permissions on the server for every request.",
          "Keep dependencies updated; known CVEs are easy targets."
        ],
        "code": "// Safe: parameterised query\nconst user = await db.query(\n  'SELECT * FROM users WHERE email = ?', [email]);\n\n// Dangerous: string concatenation\n// 'SELECT * FROM users WHERE email = ' + email",
        "output": "Query returns only the matching user;\ninput like ' OR 1=1 -- is treated as plain text, not SQL.",
        "exercise": "Review a login form you built: is the query parameterised and output escaped?",
        "mistake": "Trusting client-side validation only, which attackers bypass by sending requests directly.",
        "interview": {
          "q": "How does parameterisation stop SQL injection?",
          "a": "User input is sent separately from the query structure, so it can never be interpreted as SQL code."
        }
      },
      {
        "title": "Encryption, TLS and Incident Response",
        "definition": "Encryption scrambles data so only key holders can read it: TLS protects data in transit, disk encryption protects it at rest. When incidents happen, a prepared response plan limits damage.",
        "points": [
          "HTTPS (TLS) encrypts browser-server traffic and verifies site identity via certificates.",
          "Symmetric encryption uses one key; asymmetric uses a public/private pair.",
          "Encrypt backups and laptops in case of theft.",
          "Incident steps: detect, contain, eradicate, recover, then learn."
        ],
        "code": "# Check a site's TLS certificate\nopenssl s_client -connect example.com:443 -servername example.com </dev/null 2>/dev/null | grep -E 'subject|issuer|Verify'",
        "output": "subject=CN = example.com\nissuer=C = US, O = DigiCert Inc\nVerify return code: 0 (ok)",
        "exercise": "Visit a site, view its certificate details, and note the issuer and expiry date.",
        "mistake": "Rolling your own encryption instead of using proven libraries and protocols.",
        "interview": {
          "q": "What two things does TLS provide?",
          "a": "Confidentiality through encryption and authentication of the server through its certificate."
        }
      }
    ]
  }
];
