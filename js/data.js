// ClickCodeCrack — original course catalog, testimonials, mentors, FAQ and
// LogicLagao question bank. All content written for ClickCodeCrack.
// Works in the browser (window.CCC_DATA) and in Node (module.exports) for /api/courses.
(function (root) {
  'use strict';

  var CATEGORIES = [
    { id: 'placement', name: 'Placement Prep', icon: '🎯', tagline: 'Aptitude, Coding Rounds & Interviews', hue: 152 },
    { id: 'dsa', name: 'DSA & System Design', icon: '🧩', tagline: 'Problem Solving, Step by Step', hue: 199 },
    { id: 'ai', name: 'AI & Data Science', icon: '🤖', tagline: 'Python, Data, ML & GenAI', hue: 262 },
    { id: 'gate', name: 'GATE', icon: '📘', tagline: 'Core CS Subjects & PYQs', hue: 24 },
    { id: 'dev', name: 'Development', icon: '💻', tagline: 'Web, Backend & Real Projects', hue: 174 },
    { id: 'cloud', name: 'Cloud & DevOps', icon: '☁️', tagline: 'AWS, Docker & Deployment', hue: 217 }
  ];

  // type: 'Live' | 'Self-Paced' · level: 'Beginner' | 'Beginner to Advanced' | 'Intermediate'
  var COURSES = [
    {
      id: 'placement-sprint', title: 'Placement Sprint: Aptitude, Coding & Interview Prep', cat: 'placement',
      type: 'Live', level: 'Beginner to Advanced', rating: 4.8, reviews: 2314, interested: 48200,
      duration: '10 Weeks', lessons: 86, price: 4999, mrp: 9999, seats: 7, popular: true,
      instructor: 'Ananya Sharma', role: 'Placement Mentor, Ex-Product Company SDE',
      desc: 'A complete placement plan in simple language. You will practice aptitude, coding rounds, core CS questions and HR interviews in one clear order, so you always know what to study next.',
      learn: ['Aptitude shortcuts for speed and accuracy', '50 most-asked coding patterns', 'DBMS, OS and CN interview questions', 'HR answers with real examples', 'Weekly mock tests with rank analysis', 'Resume and LinkedIn profile review'],
      modules: ['Aptitude Foundation: Numbers, Percentages & Ratio', 'Coding Patterns: Arrays, Strings & Hashing', 'Core CS Rapid Revision: DBMS, OS, CN, OOP', 'Technical Interview Practice Rounds', 'HR Round, Resume & Final Mock Interviews'],
      outcomes: ['Face campus drives with a clear plan', 'Solve coding rounds faster with patterns', 'Answer HR questions with confidence']
    },
    {
      id: 'campus-interview-masterclass', title: 'Campus Interview Masterclass: HR + Technical Rounds', cat: 'placement',
      type: 'Self-Paced', level: 'Beginner', rating: 4.7, reviews: 1186, interested: 21400,
      duration: '4 Weeks', lessons: 42, price: 1999, mrp: 3999, popular: false,
      instructor: 'Rohit Verma', role: 'Career Coach & Interview Trainer',
      desc: 'Learn what interviewers actually check in campus rounds. Short lessons, sample answers and practice tasks help you speak clearly, even if English is not your first language.',
      learn: ['Tell me about yourself — a simple structure', 'Project explanation in 2 minutes', 'Common HR questions with sample answers', 'Body language and communication basics', 'Technical rapid-fire question practice', 'What to do one day before the interview'],
      modules: ['Interview Basics & First Impression', 'HR Questions with Sample Answers', 'Project & Technical Discussion Practice', 'Mock Interview Tasks & Self Review'],
      outcomes: ['Introduce yourself without fear', 'Explain your project clearly', 'Handle tricky HR questions calmly']
    },
    {
      id: 'resume-mock-bootcamp', title: 'Resume, LinkedIn & Mock Interview Bootcamp', cat: 'placement',
      type: 'Live', level: 'Intermediate', rating: 4.9, reviews: 864, interested: 15800,
      duration: '3 Weeks', lessons: 28, price: 2999, mrp: 5999, seats: 4, popular: false,
      instructor: 'Ananya Sharma', role: 'Placement Mentor, Ex-Product Company SDE',
      desc: 'Turn your resume into a shortlist-ready profile. Live resume reviews, LinkedIn fixes and two full mock interviews with personal feedback.',
      learn: ['ATS-friendly resume format', 'Project bullets that show impact', 'LinkedIn headline and about section', 'GitHub profile that recruiters like', 'Mock interview feedback report', 'Salary and offer discussion basics'],
      modules: ['Resume Audit & ATS Fixes', 'LinkedIn & GitHub Profile Makeover', 'Mock Interview 1: Technical Round', 'Mock Interview 2: HR Round & Feedback'],
      outcomes: ['A clean, ATS-ready resume', 'A LinkedIn profile recruiters notice', 'Real mock interview experience']
    },
    {
      id: 'dsa-java-complete', title: 'DSA Foundation to Advanced in Java', cat: 'dsa',
      type: 'Live', level: 'Beginner to Advanced', rating: 4.9, reviews: 5120, interested: 96400,
      duration: '16 Weeks', lessons: 164, price: 7999, mrp: 14999, seats: 9, popular: true,
      instructor: 'Vikram Singh', role: 'DSA Mentor, 8+ Years Teaching Experience',
      desc: 'Data Structures and Algorithms from zero, in easy English with dry runs for every topic. Each concept is followed by practice questions, so logic becomes a habit, not a fear.',
      learn: ['Arrays, strings and two-pointer technique', 'Linked list, stack and queue from scratch', 'Trees, BST and heap with visual dry runs', 'Graphs: BFS, DFS and shortest path', 'Dynamic programming without confusion', 'Time and space complexity in simple words'],
      modules: ['Java Basics & Complexity Analysis', 'Arrays, Strings, Sorting & Searching', 'Linked List, Stack, Queue & Hashing', 'Trees, Heap & Recursion Mastery', 'Graphs & Dynamic Programming', 'Interview Problem Marathon'],
      outcomes: ['Solve medium DSA questions on your own', 'Explain your approach in interviews', 'Build a strong problem-solving habit']
    },
    {
      id: 'system-design-beginners', title: 'System Design for Beginners: HLD & LLD Basics', cat: 'dsa',
      type: 'Live', level: 'Intermediate', rating: 4.8, reviews: 1492, interested: 28700,
      duration: '8 Weeks', lessons: 64, price: 8999, mrp: 16999, seats: 5, popular: true,
      instructor: 'Kavita Rao', role: 'Senior Engineer & System Design Mentor',
      desc: 'System design explained like a story, not a textbook. Learn how big apps handle lakhs of users, with simple diagrams and beginner-friendly examples.',
      learn: ['Client, server and database basics', 'Load balancer and caching in simple words', 'SQL vs NoSQL — when to use which', 'Design a URL shortener step by step', 'Design a chat app and a news feed', 'LLD: classes, objects and design patterns'],
      modules: ['System Design Thinking & Building Blocks', 'Databases, Caching & Load Balancing', 'HLD Practice: URL Shortener & Chat App', 'HLD Practice: Feed, Search & Notifications', 'LLD Basics & Interview Presentation'],
      outcomes: ['Answer design questions with a structure', 'Draw clear architecture diagrams', 'Speak confidently in senior rounds']
    },
    {
      id: 'coding-patterns-150', title: '150 Coding Patterns Practice Course', cat: 'dsa',
      type: 'Self-Paced', level: 'Beginner to Advanced', rating: 4.7, reviews: 2038, interested: 39100,
      duration: '12 Weeks', lessons: 150, price: 3499, mrp: 6999, popular: false,
      instructor: 'Vikram Singh', role: 'DSA Mentor, 8+ Years Teaching Experience',
      desc: 'Most interview questions repeat a small set of patterns. This course teaches 25 patterns with 150 hand-picked questions, hints and video explanations.',
      learn: ['Sliding window and two pointers', 'Fast and slow pointers', 'Binary search on answer', 'Backtracking templates', 'DP patterns: knapsack, LCS, grid', 'How to recognise a pattern in 1 minute'],
      modules: ['Array & String Patterns', 'Linked List & Tree Patterns', 'Graph & Backtracking Patterns', 'Dynamic Programming Patterns', 'Mixed Revision & Timed Tests'],
      outcomes: ['Recognise question patterns quickly', 'Practice with a fixed daily target', 'Revise everything before interviews']
    },
    {
      id: 'data-science-starter', title: 'Data Science Starter: Python, SQL & Dashboards', cat: 'ai',
      type: 'Live', level: 'Beginner', rating: 4.8, reviews: 1764, interested: 34600,
      duration: '12 Weeks', lessons: 118, price: 6999, mrp: 12999, seats: 8, popular: true,
      instructor: 'Priya Nair', role: 'Data Scientist & Analytics Mentor',
      desc: 'Start data science from zero. Learn Python, clean real data, write SQL queries and build dashboards that you can show in interviews and on LinkedIn.',
      learn: ['Python for data work, step by step', 'Pandas: clean and explore real datasets', 'SQL queries for analysis and interviews', 'Charts that tell a clear story', 'Excel to dashboard workflow', 'Two portfolio-ready data projects'],
      modules: ['Python & Jupyter Setup', 'Pandas & Data Cleaning', 'SQL for Data Analysis', 'Visualisation & Dashboards', 'Capstone: Real Dataset Project'],
      outcomes: ['Analyse a dataset end to end', 'Write interview-level SQL queries', 'Show two data projects in your portfolio']
    },
    {
      id: 'ml-simple-steps', title: 'Machine Learning in Simple Steps', cat: 'ai',
      type: 'Self-Paced', level: 'Intermediate', rating: 4.7, reviews: 1320, interested: 25900,
      duration: '10 Weeks', lessons: 96, price: 5999, mrp: 11999, popular: false,
      instructor: 'Priya Nair', role: 'Data Scientist & Analytics Mentor',
      desc: 'Machine learning without heavy maths fear. Every algorithm is explained with a daily-life example first, then code, then a small project.',
      learn: ['Regression and classification basics', 'Decision trees and random forest', 'K-means clustering with examples', 'Train-test split and model accuracy', 'Feature engineering basics', 'Deploy a model with a simple web page'],
      modules: ['ML Thinking & Data Preparation', 'Regression & Classification Models', 'Trees, Ensembles & Clustering', 'Model Evaluation & Tuning', 'Mini Project: Prediction App'],
      outcomes: ['Build and evaluate ML models', 'Explain algorithms in interviews', 'Deploy a small ML project']
    },
    {
      id: 'genai-developers', title: 'Generative AI for Developers: Build Smart Apps', cat: 'ai',
      type: 'Live', level: 'Intermediate', rating: 4.9, reviews: 987, interested: 42300,
      duration: '6 Weeks', lessons: 58, price: 9999, mrp: 19999, seats: 6, popular: true,
      instructor: 'Arjun Mehta', role: 'AI Engineer & GenAI Mentor',
      desc: 'Build real AI features into your apps: chatbots, document question-answering and smart search. Practical projects, clear concepts, no hype.',
      learn: ['How LLMs work, in simple words', 'Prompt engineering that actually works', 'Embeddings and vector search basics', 'Build a chatbot over your own documents', 'AI APIs: cost, limits and safety', 'Deploy a GenAI project end to end'],
      modules: ['LLM Basics & Prompt Engineering', 'Embeddings & Smart Search', 'Chatbot with Your Documents (RAG)', 'AI APIs, Cost & Safety', 'Capstone: Ship a GenAI App'],
      outcomes: ['Add AI features to any app', 'Build a document chatbot project', 'Talk about GenAI confidently in interviews']
    },
    {
      id: 'gate-cs-complete', title: 'GATE CS Complete Prep: Core Subjects', cat: 'gate',
      type: 'Live', level: 'Beginner to Advanced', rating: 4.8, reviews: 2210, interested: 31800,
      duration: '24 Weeks', lessons: 240, price: 8999, mrp: 17999, seats: 11, popular: true,
      instructor: 'Suresh Kumar', role: 'GATE Mentor, 10+ Years Teaching Experience',
      desc: 'All GATE CS core subjects in one plan: DSA, DBMS, OS, CN, TOC, COA and Compiler Design. Concepts first, then previous-year questions for every topic.',
      learn: ['Subject-wise concept classes in order', 'Previous-year questions after each topic', 'Short notes for last-month revision', 'Weekly subject tests with solutions', 'Rank-focused test series', 'Doubt sessions every week'],
      modules: ['Engineering Maths & Aptitude', 'DSA, Algorithms & Programming', 'DBMS, OS & Computer Networks', 'TOC, Compiler Design & COA', 'Full Mock Tests & Revision'],
      outcomes: ['Cover the full GATE syllabus with a plan', 'Practice PYQs topic by topic', 'Revise fast with short notes']
    },
    {
      id: 'gate-aptitude-sprint', title: 'GATE Aptitude & Engineering Maths Sprint', cat: 'gate',
      type: 'Self-Paced', level: 'Beginner', rating: 4.6, reviews: 743, interested: 12400,
      duration: '6 Weeks', lessons: 66, price: 2499, mrp: 4999, popular: false,
      instructor: 'Suresh Kumar', role: 'GATE Mentor, 10+ Years Teaching Experience',
      desc: 'Aptitude and maths carry easy marks in GATE. This sprint course covers every high-weightage topic with shortcuts and timed practice sets.',
      learn: ['Percentages, ratio and speed shortcuts', 'Probability and statistics basics', 'Linear algebra for GATE', 'Calculus important question types', 'Logical reasoning patterns', 'Timed practice sets with solutions'],
      modules: ['Numerical Aptitude Shortcuts', 'Probability & Statistics', 'Linear Algebra & Calculus', 'Reasoning & Timed Practice'],
      outcomes: ['Score confidently in aptitude section', 'Solve maths questions faster', 'Avoid common silly mistakes']
    },
    {
      id: 'gate-pyq-lab', title: 'GATE Previous Year Questions Practice Lab', cat: 'gate',
      type: 'Self-Paced', level: 'Intermediate', rating: 4.7, reviews: 689, interested: 11200,
      duration: '8 Weeks', lessons: 120, price: 2999, mrp: 5999, popular: false,
      instructor: 'Suresh Kumar', role: 'GATE Mentor, 10+ Years Teaching Experience',
      desc: 'Topic-wise GATE PYQs with step-by-step solutions. See exactly how questions repeat and which concepts the exam loves the most.',
      learn: ['Topic-wise PYQs with full solutions', 'Repeated concept tracking', 'NAT question solving technique', 'Negative marking strategy', 'Subject-wise performance report', 'Last 10 years paper analysis'],
      modules: ['DSA & Algorithms PYQs', 'DBMS & OS PYQs', 'CN, TOC & Compiler PYQs', 'Full Paper Practice & Analysis'],
      outcomes: ['Understand the real exam pattern', 'Focus on high-repeat topics', 'Improve accuracy under time pressure']
    },
    {
      id: 'mern-fullstack', title: 'Full-Stack Web Development with MERN', cat: 'dev',
      type: 'Live', level: 'Beginner to Advanced', rating: 4.9, reviews: 4318, interested: 78500,
      duration: '20 Weeks', lessons: 210, price: 11999, mrp: 24999, seats: 10, popular: true,
      instructor: 'Arjun Mehta', role: 'Full-Stack Developer & AI Engineer',
      desc: 'Become a job-ready full-stack developer. HTML to React, Node APIs to MongoDB, with four real projects and deployment on the internet.',
      learn: ['HTML, CSS and responsive design', 'JavaScript deep dive with projects', 'React: components, hooks and routing', 'Node, Express and REST APIs', 'MongoDB and authentication with JWT', 'Deploy full-stack apps on the cloud'],
      modules: ['Web Foundations: HTML, CSS, JavaScript', 'React Frontend Development', 'Node, Express & REST APIs', 'MongoDB, Auth & Security', 'Capstone Projects & Deployment'],
      outcomes: ['Build and deploy full-stack apps', 'Show four projects in interviews', 'Apply for full-stack roles with confidence']
    },
    {
      id: 'java-spring-boot', title: 'Java Backend with Spring Boot', cat: 'dev',
      type: 'Live', level: 'Intermediate', rating: 4.8, reviews: 1954, interested: 36700,
      duration: '14 Weeks', lessons: 132, price: 9999, mrp: 19999, seats: 7, popular: false,
      instructor: 'Kavita Rao', role: 'Senior Engineer & System Design Mentor',
      desc: 'Backend development the way companies do it. Core Java, Spring Boot APIs, databases, security and microservices basics with two solid projects.',
      learn: ['Core Java and OOP in depth', 'Spring Boot REST APIs step by step', 'MySQL with JPA and Hibernate', 'Spring Security and JWT login', 'Testing and clean code practices', 'Microservices basics with Docker'],
      modules: ['Core Java & OOP Mastery', 'Spring Boot APIs & Databases', 'Security, JWT & Testing', 'Microservices & Deployment', 'Backend Capstone Project'],
      outcomes: ['Build production-style backend APIs', 'Handle auth and databases confidently', 'Crack Java backend interviews']
    },
    {
      id: 'frontend-pro-react', title: 'Frontend Pro: HTML, CSS, JavaScript & React', cat: 'dev',
      type: 'Self-Paced', level: 'Beginner', rating: 4.7, reviews: 2876, interested: 52900,
      duration: '12 Weeks', lessons: 144, price: 4499, mrp: 8999, popular: false,
      instructor: 'Neha Gupta', role: 'Frontend Developer & UI Mentor',
      desc: 'Frontend from zero to React, with beautiful projects at every step. Mobile-first design, animations and real-world UI patterns included.',
      learn: ['Semantic HTML and modern CSS', 'Flexbox, Grid and responsive layouts', 'JavaScript DOM and API projects', 'React components and hooks', 'Forms, routing and state basics', 'Deploy your portfolio website'],
      modules: ['HTML & CSS Foundations', 'JavaScript for the Browser', 'React Essentials', 'Projects, Portfolio & Deployment'],
      outcomes: ['Build responsive websites on your own', 'Create a portfolio that gets noticed', 'Start frontend job applications']
    },
    {
      id: 'devops-starter', title: 'DevOps Starter: Linux, Git, Docker & CI/CD', cat: 'cloud',
      type: 'Live', level: 'Beginner to Advanced', rating: 4.8, reviews: 1543, interested: 29800,
      duration: '12 Weeks', lessons: 108, price: 8499, mrp: 16999, seats: 8, popular: true,
      instructor: 'Rahul Yadav', role: 'DevOps Engineer & Cloud Mentor',
      desc: 'DevOps in a clear order: Linux, Git, Docker, CI/CD pipelines and monitoring. Hands-on labs in every class, no theory-only lectures.',
      learn: ['Linux commands for daily DevOps work', 'Git and GitHub team workflow', 'Docker images and containers', 'CI/CD pipeline with GitHub Actions', 'Nginx and server deployment basics', 'Monitoring and log basics'],
      modules: ['Linux & Shell Scripting Basics', 'Git, GitHub & Team Workflow', 'Docker & Container Basics', 'CI/CD Pipelines Hands-On', 'Deployment Project & Monitoring'],
      outcomes: ['Deploy apps like a DevOps engineer', 'Build CI/CD pipelines confidently', 'Clear DevOps interview basics']
    },
    {
      id: 'aws-cloud-path', title: 'AWS Cloud Practitioner to Associate Path', cat: 'cloud',
      type: 'Self-Paced', level: 'Beginner', rating: 4.7, reviews: 1108, interested: 22600,
      duration: '10 Weeks', lessons: 92, price: 5499, mrp: 10999, popular: false,
      instructor: 'Rahul Yadav', role: 'DevOps Engineer & Cloud Mentor',
      desc: 'AWS from the very basics to associate-level concepts. Every service is explained with a simple example and a small hands-on task.',
      learn: ['Cloud basics and AWS global infrastructure', 'EC2, S3 and IAM in simple words', 'VPC networking without confusion', 'Databases on AWS: RDS and DynamoDB', 'Billing, free tier and cost safety', 'Certification exam practice questions'],
      modules: ['Cloud & AWS Foundations', 'Compute, Storage & IAM', 'Networking & Databases on AWS', 'Exam Practice & Revision'],
      outcomes: ['Use core AWS services confidently', 'Prepare for AWS certification', 'Avoid surprise cloud bills']
    },
    {
      id: 'kubernetes-hands-on', title: 'Kubernetes & Cloud Deployment Hands-On', cat: 'cloud',
      type: 'Live', level: 'Intermediate', rating: 4.8, reviews: 876, interested: 18400,
      duration: '8 Weeks', lessons: 72, price: 9499, mrp: 18999, seats: 5, popular: false,
      instructor: 'Rahul Yadav', role: 'DevOps Engineer & Cloud Mentor',
      desc: 'Kubernetes taught with real deployments, not slides. Pods, services, scaling and rolling updates — practice everything on a live cluster.',
      learn: ['Pods, deployments and services', 'ConfigMaps, secrets and volumes', 'Scaling and rolling updates', 'Ingress and load balancing basics', 'Helm charts introduction', 'Troubleshooting common cluster issues'],
      modules: ['Kubernetes Core Concepts', 'Deployments, Services & Scaling', 'Storage, Config & Secrets', 'Ingress, Helm & Troubleshooting'],
      outcomes: ['Deploy apps on Kubernetes', 'Debug cluster issues step by step', 'Speak confidently in DevOps rounds']
    }
  ];

  var TESTIMONIALS = [
    { name: 'Aman Gupta', meta: 'MCA Student, Delhi', course: 'DSA Foundation to Advanced in Java', stars: 5,
      text: 'DSA pehle bahut tough lagta tha. Yahan har topic dry run ke saath samjhaya gaya, isliye logic khud banne laga. Ab medium questions bina solution dekhe solve ho jate hain.' },
    { name: 'Sneha Patel', meta: 'B.Tech Final Year, Pune', course: 'Placement Sprint', stars: 5,
      text: 'Placement ki taiyaari me sabse badi problem thi — kahan se start karun. Is course ne ek clear order diya: aptitude, coding, core CS, phir HR. Mock tests se confidence bahut badha.' },
    { name: 'Mohd. Faizan', meta: 'Fresher, Lucknow', course: 'Full-Stack Web Development with MERN', stars: 5,
      text: 'Main zero se start kiya tha. HTML se lekar deployment tak sab step by step tha aur projects real the. Portfolio ready hai aur interviews me project explain karna easy ho gaya.' },
    { name: 'Kajal Verma', meta: 'GATE Aspirant, Indore', course: 'GATE CS Complete Prep', stars: 4,
      text: 'Subject-wise plan aur har topic ke baad PYQs — ye combination best hai. Short notes last month revision ke liye bahut kaam aaye. Doubt sessions bhi regular hote hain.' },
    { name: 'Deepak Kumar', meta: 'Working Professional, Bengaluru', course: 'DevOps Starter', stars: 5,
      text: 'Office ke saath seekhna mushkil hota hai, lekin labs hands-on the isliye concepts turant clear hue. Docker aur CI/CD pipeline ab main khud setup kar leta hoon.' },
    { name: 'Ritu Singh', meta: 'BCA Student, Jaipur', course: 'Data Science Starter', stars: 5,
      text: 'Python aur SQL bilkul basic se start hua. Dashboard project banane ke baad LinkedIn par share kiya to teachers ne bhi appreciate kiya. Language bahut simple rakhi gayi hai.' }
  ];

  var MENTORS = [
    { name: 'Vikram Singh', role: 'DSA Mentor', detail: '8+ Years Teaching · 40,000+ Students Guided', initial: 'VS', hue: 199 },
    { name: 'Ananya Sharma', role: 'Placement Mentor', detail: 'Ex-Product Company SDE · Interview Trainer', initial: 'AS', hue: 152 },
    { name: 'Arjun Mehta', role: 'Full-Stack & GenAI Mentor', detail: 'Builds Production Web & AI Apps', initial: 'AM', hue: 262 },
    { name: 'Priya Nair', role: 'Data Science Mentor', detail: 'Data Scientist · Analytics & ML', initial: 'PN', hue: 330 }
  ];

  var FAQS = [
    { q: 'I am a complete beginner. Where should I start?',
      a: 'Start with a Beginner level course in your goal category. If your goal is a job, the Placement Sprint gives you a full order. If you want to build websites, start with Frontend Pro or the MERN course. Every course page clearly shows its level, so you will never feel lost.' },
    { q: 'What is the difference between Live and Self-Paced courses?',
      a: 'Live courses have scheduled classes, doubt sessions and a mentor who tracks your batch. Self-Paced courses give you recorded lessons that you can watch anytime, at your own speed. Both include projects, practice questions and a completion certificate.' },
    { q: 'Will I get a certificate after completing a course?',
      a: 'Yes. When you finish all modules of a course, you receive a verifiable completion certificate that you can add to your resume and LinkedIn profile.' },
    { q: 'How does the LogicLagao Daily Challenge work?',
      a: 'Every day you get one fresh DSA or logic question. Pick an option, see the explanation instantly, and build your daily streak. It takes two minutes and keeps your problem-solving habit alive.' },
    { q: 'Can I learn on my mobile phone?',
      a: 'Yes. ClickCodeCrack is fully mobile-friendly and can be installed on your phone like an app. Tap the Install App button, and the site will open full-screen from your home screen, just like a normal app.' },
    { q: 'Is the code playground really free?',
      a: 'Yes. The live HTML, CSS and JavaScript playground, all ready templates and the LogicLagao daily challenge are completely free, with no time limit. Paid plans add full courses, certificates, live batches and mentor support.' },
    { q: 'Can schools or teams learn together on ClickCodeCrack?',
      a: 'Yes. The playground works in any browser with zero installation, so a whole class can start in minutes. For classroom or team pricing, write to rajendramohan7800@gmail.com and we will set up a plan that fits your group.' },
    { q: 'What if a course does not suit me?',
      a: 'Write to us within 7 days of enrollment and our team will help you switch to a better-fit course or process a refund as per our refund policy. No complicated forms, just one email.' }
  ];

  // LogicLagao Daily Challenge bank — real DSA/logic MCQs with explanations.
  var LOGIC_QUESTIONS = [
    { topic: 'Arrays', q: 'An array has n elements. In the worst case, how many comparisons does linear search make to find an element that is NOT present?',
      options: ['1', 'n/2', 'n', 'log n'], answer: 2,
      explain: 'Linear search checks elements one by one. If the element is absent, it must check all n elements before concluding. So worst case is n comparisons, i.e. O(n).' },
    { topic: 'Binary Search', q: 'Binary search on a sorted array of 1024 elements needs at most how many comparisons?',
      options: ['10', '11', '32', '1024'], answer: 1,
      explain: 'Each comparison halves the search space: 1024 → 512 → ... → 1 takes 10 halvings, plus the final check makes 11 comparisons at most (log2(1024) + 1).' },
    { topic: 'Stack', q: 'You push 1, 2, 3, 4 onto a stack, then pop twice, then push 5. What is on top of the stack now?',
      options: ['2', '3', '4', '5'], answer: 3,
      explain: 'Push 1,2,3,4 → top is 4. Pop twice removes 4 and 3, top becomes 2. Push 5 makes 5 the new top. Stack follows LIFO: Last In, First Out.' },
    { topic: 'Queue', q: 'Which data structure is used for Breadth First Search (BFS) traversal of a graph?',
      options: ['Stack', 'Queue', 'Heap', 'Hash Map'], answer: 1,
      explain: 'BFS explores level by level, so nodes discovered first must be visited first — that is FIFO order, which a queue provides. DFS uses a stack instead.' },
    { topic: 'Sorting', q: 'What is the average time complexity of Quick Sort?',
      options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'], answer: 1,
      explain: 'On average, Quick Sort partitions the array into roughly equal halves, giving O(n log n). The O(n²) case happens only with consistently bad pivots.' },
    { topic: 'Hashing', q: 'Why does a hash map give average O(1) search time?',
      options: ['It keeps keys sorted', 'It computes the bucket index directly from the key', 'It uses binary search internally', 'It stores keys in a balanced tree'], answer: 1,
      explain: 'The hash function converts the key into an index, so the map jumps straight to the right bucket instead of scanning. Collisions are rare with a good hash function, hence average O(1).' },
    { topic: 'Trees', q: 'A binary tree has 15 nodes and is a perfect binary tree. What is its height (root at height 0)?',
      options: ['3', '4', '5', '15'], answer: 0,
      explain: 'A perfect binary tree of height h has 2^(h+1) − 1 nodes. 2^(h+1) − 1 = 15 gives h + 1 = 4, so h = 3.' },
    { topic: 'Recursion', q: 'What does this function return for f(4)?  f(n): if n <= 1 return 1; return n * f(n - 1)',
      options: ['10', '12', '24', '4'], answer: 2,
      explain: 'This is factorial: f(4) = 4 × 3 × 2 × 1 = 24. Each call waits for the smaller call to return, then multiplies.' },
    { topic: 'Linked List', q: 'In a singly linked list, deleting the first node takes how much time?',
      options: ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'], answer: 2,
      explain: 'You only move the head pointer to the second node — one step, no traversal. So it is O(1). Deleting the last node is O(n) because you must find the second-last node.' },
    { topic: 'Complexity', q: 'A loop runs n times, and inside it another loop runs n times. What is the total time complexity?',
      options: ['O(n)', 'O(2n)', 'O(n²)', 'O(n log n)'], answer: 2,
      explain: 'The inner loop runs fully for every outer iteration: n × n = n² operations, so the complexity is O(n²).' },
    { topic: 'Two Pointers', q: 'To check if a string is a palindrome in O(1) extra space, the best approach is:',
      options: ['Reverse the string and compare', 'Two pointers from both ends moving inward', 'Sort the characters', 'Use a stack for all characters'], answer: 1,
      explain: 'Two pointers compare matching characters from both ends without creating a new string, so extra space is O(1) and time is O(n).' },
    { topic: 'Dynamic Programming', q: 'The main idea behind Dynamic Programming is:',
      options: ['Divide and conquer with sorting', 'Store answers of subproblems and reuse them', 'Always pick the greedy choice', 'Use recursion without base case'], answer: 1,
      explain: 'DP saves results of overlapping subproblems in a table (memoization/tabulation) so each subproblem is solved only once, turning exponential recursion into polynomial time.' },
    { topic: 'Graphs', q: 'A graph has 5 vertices and is a complete graph (every pair connected). How many edges does it have?',
      options: ['5', '10', '15', '25'], answer: 1,
      explain: 'Edges in a complete graph = n(n−1)/2 = 5×4/2 = 10. Each vertex connects to 4 others, and every edge is counted twice.' },
    { topic: 'Bit Logic', q: 'What is the value of 5 XOR 3? (5 = 101, 3 = 011 in binary)',
      options: ['1', '6', '7', '8'], answer: 1,
      explain: 'XOR gives 1 where bits differ: 101 XOR 011 = 110, which is 6 in decimal.' },
    { topic: 'Heap', q: 'In a min-heap, where is the smallest element always found?',
      options: ['At a leaf node', 'At the root', 'In the middle', 'It can be anywhere'], answer: 1,
      explain: 'Min-heap property: every parent is smaller than its children, so the minimum always sits at the root. That is why peek-min is O(1).' },
    { topic: 'Strings', q: 'How many substrings does the string "abc" have (non-empty)?',
      options: ['3', '6', '7', '9'], answer: 1,
      explain: 'Substrings: a, b, c, ab, bc, abc = 6. Formula: n(n+1)/2 = 3×4/2 = 6.' }
  ];

  var SKILLS = ['Java', 'Python', 'DSA', 'React', 'Node.js', 'SQL', 'Spring Boot', 'Machine Learning',
    'Generative AI', 'AWS', 'Docker', 'Kubernetes', 'System Design', 'DBMS', 'Operating Systems',
    'Computer Networks', 'GATE CS', 'Aptitude', 'Interview Prep', 'MongoDB'];

  var DATA = {
    brand: 'ClickCodeCrack',
    tagline: 'Click Karo. Code Karo. Crack Karo.',
    categories: CATEGORIES,
    courses: COURSES,
    testimonials: TESTIMONIALS,
    mentors: MENTORS,
    faqs: FAQS,
    logicQuestions: LOGIC_QUESTIONS,
    skills: SKILLS
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = DATA;
  root.CCC_DATA = DATA;
})(typeof window !== 'undefined' ? window : globalThis);
