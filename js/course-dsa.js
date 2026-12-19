window.CCC_COURSE_DSA = [
 {
  "title": "Module 1: Programming Foundations and Complexity Analysis",
  "assignment": "Pick five small problems (sum of digits, reverse a number, check prime, find maximum, count vowels). For each, write pseudocode first, draw a flowchart, code it in Java, and state its time and space complexity with best, average and worst cases where they differ.",
  "test": [
   {
    "q": "Which notation gives an upper bound on growth rate?",
    "options": [
     "Big Omega",
     "Big O",
     "Big Theta",
     "Little omega"
    ],
    "answer": 1
   },
   {
    "q": "What is the time complexity of binary search on n sorted elements?",
    "options": [
     "O(n)",
     "O(log n)",
     "O(n log n)",
     "O(1)"
    ],
    "answer": 1
   },
   {
    "q": "A recursive function must always have:",
    "options": [
     "A loop",
     "A global variable",
     "A base case",
     "Two parameters"
    ],
    "answer": 2
   }
  ],
  "topics": [
   {
    "title": "Problem-solving techniques",
    "definition": "Problem solving means turning a vague task into clear steps a computer can follow: understand the input and output, try small examples by hand, find a pattern, then code and test. Like planning a journey before leaving, you first decide the destination and route, not start walking randomly. Most DSA problems become easy once you can explain the solution in plain words.",
    "points": [
     "Read constraints first: they hint at the allowed complexity, e.g. n=10^5 usually needs O(n log n) or better",
     "Solve a tiny example by hand and watch what changes at each step",
     "Look for known patterns: two pointers, sliding window, hashing, recursion, greedy, DP",
     "Pseudocode: take input -> process step by step -> print output; test edge cases: empty, one element, duplicates, large values",
     "Time/space: state both before coding, so you know if the approach can pass"
    ],
    "code": "public class Main {\n  public static void main(String[] args) {\n    int[] a = {4, 9, 2, 7};\n    int max = a[0];              // assume first is biggest\n    for (int x : a) if (x > max) max = x;\n    System.out.println(\"Maximum = \" + max);\n  }\n}",
    "output": "Dry run: max=4, see 9 -> max=9, 2 and 7 do not change it. Output: Maximum = 9. Time O(n), space O(1).",
    "exercise": "Given marks of 10 students, find the second highest mark without sorting. First write your plan in 4 plain sentences.",
    "mistake": "Jumping straight to code without examples, then getting stuck on edge cases like an empty array or all equal values.",
    "interview": {
     "q": "How do you approach a new coding problem in an interview?",
     "a": "Clarify input/output and constraints, solve a small example aloud, propose a brute force, improve it with a pattern, state complexity, then code and test edge cases."
    }
   },
   {
    "title": "Algorithms",
    "definition": "An algorithm is a clear, finite set of steps that solves a problem for every valid input. It says what to do, in what order, and when to stop, without depending on any programming language. A good algorithm is correct first and efficient second, because a fast wrong answer is useless. The same problem can have many algorithms, and we choose the one whose time and memory grow slowly enough for the given input size.",
    "points": [
     "Five qualities: input, output, definiteness (each step is clear), finiteness (it stops) and effectiveness (each step can actually be done)",
     "Correctness means the right output for all valid inputs, including edge cases like empty input, one element and duplicates",
     "Efficiency is measured by how time and extra memory grow with input size n, not by seconds on one computer",
     "Example idea: to find the maximum, assume the first value is the maximum, compare every other value once, and update when a bigger value appears",
     "An algorithm is language independent; the same steps can become Java, Python or C code"
    ],
    "code": "ALGORITHM FindMaximum(a):\n  max <- a[0]\n  FOR each x in a:\n    IF x > max THEN max <- x\n  RETURN max\n\nJava: int max=a[0]; for(int x:a) if(x>max) max=x;",
    "output": "Dry run on [4, 9, 2, 7]: max starts 4, becomes 9, then stays 9. Output: 9. Time O(n) because each element is checked once, extra space O(1).",
    "exercise": "Write an algorithm in plain steps to count how many numbers in an array are even. State its time and space complexity and one edge case you handled.",
    "mistake": "Writing steps that work only for the sample input, for example assuming the array is never empty or that the answer is always present.",
    "interview": {
     "q": "Practice (interview-style): What is the difference between an algorithm and a program?",
     "a": "An algorithm is the language-independent logic with clear finite steps. A program is that logic written in a specific language, with syntax, data types and input-output details added."
    }
   },
   {
    "title": "Pseudocode",
    "definition": "Pseudocode is an algorithm written in simple English-like lines that show the logic without strict programming syntax. It uses familiar words such as IF, WHILE, FOR and RETURN, and indentation to show which lines belong together. Pseudocode helps you plan and discuss a solution before worrying about semicolons or data types. Once the pseudocode is correct, converting it line by line into Java is mostly mechanical.",
    "points": [
     "Use one clear action per line and indent the lines inside IF, FOR and WHILE blocks",
     "Write the stopping condition of every loop explicitly so the reader can see why it ends",
     "Name variables by meaning, such as sum, count and max, instead of x1 and x2",
     "Keep pseudocode shorter than real code: skip imports, class declarations and print formatting",
     "Test pseudocode by dry running it on a small example and one edge case before coding"
    ],
    "code": "PSEUDOCODE SumOfDigits(n):\n  sum <- 0\n  WHILE n > 0:\n    sum <- sum + (n mod 10)\n    n <- n / 10        (integer division)\n  RETURN sum\n\nJava: while(n>0){ sum += n%10; n/=10; }",
    "output": "Dry run for n=472: digits added are 2, then 7, then 4. Output: sum = 13. Time O(number of digits), extra space O(1).",
    "exercise": "Write pseudocode to check whether a number is prime, dry run it for 2, 9 and 29, then convert it to Java.",
    "mistake": "Writing pseudocode that is only Java with changed spelling, or hiding the main logic inside vague lines like 'process the array'.",
    "interview": {
     "q": "Practice (interview-style): Why write pseudocode before code in an interview?",
     "a": "It lets you agree the logic and edge cases with the interviewer quickly, catch mistakes early, and then write code that follows a tested plan instead of debugging logic and syntax together."
    }
   },
   {
    "title": "Flowcharts",
    "definition": "A flowchart is a diagram of an algorithm using standard shapes: oval for start/end, parallelogram for input/output, rectangle for a process, and diamond for a decision with yes/no branches. Like a road map, it shows every path the program can take, which makes missing cases visible before coding.",
    "points": [
     "Oval = start/end, parallelogram = input/output, rectangle = process, diamond = decision",
     "Arrows show the order of execution; every decision branch must be labelled",
     "Pseudocode for even/odd: read n -> if n%2==0 print Even else print Odd",
     "Flowcharts help most for branching and loop logic, not for long calculations",
     "Complexity still comes from loops in the chart: one loop over n items is O(n)"
    ],
    "code": "public class Main {\n  public static void main(String[] args) {\n    int n = 7;\n    // Diamond decision: is n % 2 == 0 ?\n    if (n % 2 == 0) System.out.println(n + \" is Even\");\n    else System.out.println(n + \" is Odd\");\n  }\n}",
    "output": "Dry run: 7 % 2 = 1, decision is false, take the Odd branch. Output: 7 is Odd. Time O(1), space O(1).",
    "exercise": "Draw a flowchart to find the largest of three numbers, then code it and test all orderings.",
    "mistake": "Using a rectangle for a decision or forgetting to label the yes/no branches, which makes the chart ambiguous.",
    "interview": {
     "q": "Which flowchart symbol represents a decision?",
     "a": "A diamond, with labelled outgoing branches for each possible outcome, usually Yes and No."
    }
   },
   {
    "title": "Time complexity",
    "definition": "Time complexity describes how the running time of an algorithm grows as input size n grows, counting basic operations rather than seconds. Checking every student in a class to find one name takes longer with more students, so it is linear. It lets us compare solutions fairly on any computer.",
    "points": [
     "Count how operations grow with n; ignore constants and smaller terms",
     "One loop over n: O(n); nested loops: O(n^2); halving each time: O(log n)",
     "Pseudocode: for i in 0..n-1 compare a[i] with target",
     "Always state which input size n refers to",
     "Time O(n) with space O(1) for a simple scan"
    ],
    "code": "public class Main {\n  public static void main(String[] args) {\n    int[] a = {5, 3, 8, 1};\n    int target = 8, index = -1;\n    for (int i = 0; i < a.length; i++)\n      if (a[i] == target) { index = i; break; }\n    System.out.println(\"Found at index \" + index);\n  }\n}",
    "output": "Dry run: checks 5, 3, then 8 matches at i=2. Output: Found at index 2. Worst time O(n), space O(1).",
    "exercise": "Count the operations in a loop that prints all pairs (i,j) for n=4 and predict the count for n=100.",
    "mistake": "Measuring time in milliseconds on your laptop instead of growth rate; a faster machine hides a bad algorithm only for small n.",
    "interview": {
     "q": "Why do we ignore constants in time complexity?",
     "a": "For large n the fastest-growing term dominates; constants depend on hardware, so Big O compares growth, not exact seconds."
    }
   },
   {
    "title": "Space complexity",
    "definition": "Space complexity is the extra memory an algorithm needs as input grows, apart from the input itself. Copying a whole notebook to sort its pages needs space proportional to pages, while swapping two pages in place needs almost none. It matters on phones and in interviews where memory is limited.",
    "points": [
     "Count auxiliary space: extra arrays, hash maps and recursion call stack",
     "In-place algorithms use O(1) extra space",
     "Pseudocode: create copy array of size n -> O(n) space; two variables -> O(1)",
     "Recursion depth d adds O(d) stack space even without arrays",
     "Trade-off: extra space often buys faster time, e.g. hashing"
    ],
    "code": "public class Main {\n  public static void main(String[] args) {\n    int[] a = {1, 2, 3, 4};\n    int[] reversed = new int[a.length]; // O(n) extra space\n    for (int i = 0; i < a.length; i++)\n      reversed[i] = a[a.length - 1 - i];\n    for (int x : reversed) System.out.print(x + \" \");\n  }\n}",
    "output": "Output: 4 3 2 1. Time O(n), space O(n) for the new array; swapping ends in place would be O(1) space.",
    "exercise": "Reverse an array in place using two pointers and explain why its space complexity is O(1).",
    "mistake": "Forgetting that recursion uses stack space, or counting the input array itself as auxiliary space.",
    "interview": {
     "q": "Is a recursive factorial O(1) space?",
     "a": "No. Each call waits on the stack, so n calls use O(n) space, unlike an iterative loop which is O(1)."
    }
   },
   {
    "title": "Big O notation",
    "definition": "Big O notation describes the upper bound of growth: the worst the running time can grow, up to a constant factor. Saying a trip takes O(n) is like saying the fare grows at most in proportion to distance. Common orders from fastest to slowest: O(1), O(log n), O(n), O(n log n), O(n^2), O(2^n).",
    "points": [
     "Keep only the dominant term: 3n^2 + 5n + 7 becomes O(n^2)",
     "O(1) constant, O(log n) halving, O(n) linear, O(n log n) good sorting, O(n^2) nested loops",
     "Pseudocode: nested loops over n give n*n operations -> O(n^2)",
     "Big O is about large n; for tiny n a slower-order algorithm can still be faster",
     "Space is also expressed in Big O, e.g. O(n) extra array"
    ],
    "code": "public class Main {\n  public static void main(String[] args) {\n    int n = 4, count = 0;\n    for (int i = 0; i < n; i++)\n      for (int j = 0; j < n; j++) count++;\n    System.out.println(\"Operations = \" + count);\n  }\n}",
    "output": "Dry run: inner loop runs 4 times for each of 4 outer runs. Output: Operations = 16 = n^2, so time O(n^2), space O(1).",
    "exercise": "Simplify 5n + 100, n log n + n, and 2^n + n^3 into Big O and rank them for large n.",
    "mistake": "Keeping constants like O(3n) or adding smaller terms; also confusing Big O with exact time.",
    "interview": {
     "q": "Arrange O(n), O(1), O(n^2), O(log n), O(n log n) in increasing order.",
     "a": "O(1) < O(log n) < O(n) < O(n log n) < O(n^2) for sufficiently large n."
    }
   },
   {
    "title": "Big Omega and Big Theta",
    "definition": "Big Omega, written Ω, gives a lower bound: the work grows at least this fast for large inputs. Big Theta, written Θ, gives a tight bound: the work grows at the same rate as the stated function, within constant factors. Big O is the matching upper bound, so Theta holds exactly when the same function is both an O bound and an Ω bound. These notations describe bounds on growth, and they are not the same thing as best, average and worst cases.",
    "points": [
     "f(n) = Ω(g(n)) means f(n) >= c x g(n) for some positive constant c and all large n",
     "f(n) = Θ(g(n)) means c1 x g(n) <= f(n) <= c2 x g(n) for positive constants c1 and c2 and all large n",
     "A loop that always scans all n elements is Ω(n), O(n) and therefore Θ(n)",
     "Binary search is Ω(1) in the best case and Θ(log n) in the worst case, showing bounds and cases are separate ideas",
     "Use Theta only when you can justify both sides; a loose upper bound alone is only Big O"
    ],
    "code": "int sum = 0;\nfor (int x : a) sum += x;   // body runs exactly n times\nSystem.out.println(sum);",
    "output": "For a = [2, 4, 6, 8] the output is 20 and the loop body runs 4 times. For n elements it always runs n times, so time is Θ(n) and extra space is O(1).",
    "exercise": "Give Ω, O and Θ bounds for finding the maximum of an unsorted array, and explain why no correct algorithm can avoid looking at every element.",
    "mistake": "Saying Omega means best case and Theta means average case. They are lower and tight bounds; each bound can be stated for a best, average or worst case.",
    "interview": {
     "q": "Practice (interview-style): If f(n) = Θ(n log n), what can you conclude?",
     "a": "f grows proportionally to n log n for large n: it is O(n log n) and Ω(n log n), so n log n describes its growth rate tightly up to constant factors."
    }
   },
   {
    "title": "Best average worst cases",
    "definition": "For the same algorithm, running time can depend on the input. Best case is the luckiest input, worst case the unluckiest, and average case the expected time over typical inputs. Searching for a name at the top of a list is instant; at the bottom or absent, you scan everything.",
    "points": [
     "Linear search: best O(1) first element, worst O(n) last/absent, average O(n)",
     "Quick sort: average O(n log n), worst O(n^2) with bad pivots",
     "Pseudocode: stop as soon as target found, so position decides cost",
     "Interviews usually ask worst case; mention average when it differs",
     "Space can also vary, e.g. recursion depth in quick sort"
    ],
    "code": "public class Main {\n  public static void main(String[] args) {\n    int[] a = {10, 20, 30, 40};\n    int target = 10, steps = 0;\n    for (int x : a) { steps++; if (x == target) break; }\n    System.out.println(\"Steps = \" + steps);\n  }\n}",
    "output": "Dry run: first element matches, steps=1 (best case). Output: Steps = 1. Worst case would be 4 steps, O(n); space O(1).",
    "exercise": "For bubble sort with early exit, describe best, average and worst case inputs and complexities.",
    "mistake": "Assuming best case means the algorithm is fast overall, or reporting average case without saying over what inputs.",
    "interview": {
     "q": "What is the worst case of quick sort and when does it occur?",
     "a": "O(n^2), when pivots are repeatedly the smallest or largest element, e.g. already sorted input with first-element pivot."
    }
   },
   {
    "title": "Recursion basics",
    "definition": "Recursion is a method where a function solves a problem by calling itself on a smaller input. Every recursive function needs a base case that answers directly and a recursive case that moves closer to that base case. Each call waits on the call stack while the smaller call finishes, so deep recursion uses extra memory. Recursion fits problems with a self-similar structure, such as factorial, tree traversal and divide and conquer.",
    "points": [
     "Base case: the smallest input answered without another call, such as fact(0) = 1",
     "Recursive case: reduce the problem, for example fact(n) = n x fact(n-1)",
     "Progress check: every call must move towards the base case or the calls never stop",
     "Call stack depth equals the number of waiting calls, so space is O(depth)",
     "Repeated overlapping calls, as in naive Fibonacci, can make recursion very slow without memoization"
    ],
    "code": "static int fact(int n) {\n  if (n == 0) return 1;        // base case\n  return n * fact(n - 1);      // smaller problem\n}\n// fact(5)",
    "output": "Dry run: fact(5) = 5 x fact(4) = 5 x 4 x 3 x 2 x 1 x fact(0). Output: 120. Time O(n), stack space O(n).",
    "exercise": "Write a recursive function to compute the sum 1 + 2 + ... + n. Dry run it for n = 4 and state the stack depth.",
    "mistake": "Forgetting the base case or reducing in the wrong direction, which causes endless calls and a StackOverflowError.",
    "interview": {
     "q": "Practice (interview-style): What two parts must every recursive function have?",
     "a": "A base case that stops the calls and a recursive case that calls the function on a smaller input which moves towards the base case."
    }
   },
   {
    "title": "Recurrence relations",
    "definition": "A recurrence relation expresses the cost T(n) of a problem of size n using the cost of smaller sizes plus the extra work done at this level. For example, factorial gives T(n) = T(n-1) + O(1), while merge sort gives T(n) = 2T(n/2) + O(n). Solving a recurrence means finding a simple growth rate such as O(n) or O(n log n). The main tools are repeated substitution, recursion trees and the Master Theorem for divide and conquer forms.",
    "points": [
     "Write the recurrence from the code: count the recursive calls, their sizes and the non-recursive work",
     "T(n) = T(n-1) + c unrolls to n steps of constant work, so T(n) = Θ(n)",
     "T(n) = 2T(n/2) + n has log n levels with O(n) work per level, so T(n) = Θ(n log n)",
     "Master Theorem applies to T(n) = aT(n/b) + f(n) and compares f(n) with n raised to log base b of a",
     "Naive Fibonacci gives T(n) = T(n-1) + T(n-2) + O(1), which grows exponentially"
    ],
    "code": "Merge sort cost:\n  T(n) = 2T(n/2) + n      (two halves + merge)\n  Level 0: n\n  Level 1: n/2 + n/2 = n\n  Levels: log2(n) + 1\n  Total: n x (log2(n) + 1)",
    "output": "For n = 8 there are 4 levels with total work 8 each, giving 32 units. So T(n) = Θ(n log n), matching merge sort.",
    "exercise": "Solve T(n) = T(n/2) + O(1) by substitution and name one algorithm with this recurrence.",
    "mistake": "Dropping the non-recursive work term, or applying the Master Theorem to a recurrence that is not of the form aT(n/b) + f(n).",
    "interview": {
     "q": "Practice (interview-style): What is the solution of T(n) = 2T(n/2) + O(1)?",
     "a": "The recursion tree has about n leaves and O(1) work at each of roughly 2n nodes, so T(n) = Θ(n)."
    }
   }
  ]
 },
 {
  "title": "Module 2: Arrays and Strings",
  "assignment": "Build a small marks manager in Java: store marks in a 1D array, subject-wise marks in a 2D array, then implement search, sort, prefix-sum range queries and a sliding-window maximum average. Write the complexity of each operation in comments.",
  "test": [
   {
    "q": "Accessing a[i] in an array takes:",
    "options": [
     "O(n)",
     "O(log n)",
     "O(1)",
     "O(n^2)"
    ],
    "answer": 2
   },
   {
    "q": "Two-pointer technique usually needs the array to be:",
    "options": [
     "Sorted",
     "Reversed",
     "Empty",
     "Of size 1"
    ],
    "answer": 0
   },
   {
    "q": "Prefix sums answer a range sum query in:",
    "options": [
     "O(n)",
     "O(1) after O(n) build",
     "O(log n)",
     "O(n^2)"
    ],
    "answer": 1
   }
  ],
  "topics": [
   {
    "title": "One-dimensional arrays",
    "definition": "A one-dimensional array stores elements of the same type in a row of numbered boxes called indices, starting from 0. Like seats in a cinema row, seat number lets you reach any seat directly. In Java, arrays have a fixed size once created.",
    "points": [
     "Declaration: int[] a = new int[5]; or int[] a = {10,20,30};",
     "Index access a[i] is O(1); a.length gives size",
     "Pseudocode: for i 0..n-1 read/print a[i]",
     "Traversal is O(n) time, O(1) extra space",
     "Default values: 0 for numbers, false for boolean, null for objects"
    ],
    "code": "public class Main {\n  public static void main(String[] args) {\n    int[] marks = {78, 85, 90, 66};\n    int sum = 0;\n    for (int m : marks) sum += m;\n    System.out.println(\"Average = \" + (sum / marks.length));\n  }\n}",
    "output": "Dry run: sum=78+85+90+66=319, 319/4=79 integer division. Output: Average = 79. Time O(n), space O(1) extra.",
    "exercise": "Store 7 daily temperatures and print the hottest day index and value.",
    "mistake": "Accessing a[a.length] instead of a[a.length-1], causing ArrayIndexOutOfBoundsException.",
    "interview": {
     "q": "Why is array access O(1)?",
     "a": "Elements lie contiguously, so address = base + index * element size, computed in one step."
    }
   },
   {
    "title": "Two-dimensional arrays",
    "definition": "A two-dimensional array is a table of rows and columns, like a chessboard or a marks sheet with students as rows and subjects as columns. In Java it is an array of arrays, so rows can even have different lengths.",
    "points": [
     "int[][] m = new int[3][4]; means 3 rows, 4 columns",
     "m.length = rows, m[0].length = columns of first row",
     "Pseudocode: for each row, for each column, process m[r][c]",
     "Full traversal costs O(rows*cols) time",
     "Row-major order: Java stores each row as its own array"
    ],
    "code": "public class Main {\n  public static void main(String[] args) {\n    int[][] m = {{80, 90}, {70, 60}, {95, 85}};\n    for (int r = 0; r < m.length; r++) {\n      int total = 0;\n      for (int c = 0; c < m[r].length; c++) total += m[r][c];\n      System.out.println(\"Student \" + (r+1) + \" total \" + total);\n    }\n  }\n}",
    "output": "Output: Student 1 total 170, Student 2 total 130, Student 3 total 180. Time O(rows*cols), space O(1) extra.",
    "exercise": "Print column-wise totals of a 3x3 matrix and find the largest element with its position.",
    "mistake": "Swapping row and column limits in loops, which breaks on non-square matrices.",
    "interview": {
     "q": "How is a 2D array stored in Java?",
     "a": "As an array of references, each pointing to a separate 1D row array, so rows may have different lengths (jagged arrays)."
    }
   },
   {
    "title": "Array operations",
    "definition": "Common array operations are traversal, insertion, deletion, searching and updating. Because size is fixed and elements sit together, inserting in the middle means shifting everyone right, like making space in a crowded bench. That shifting is what makes insertion and deletion O(n).",
    "points": [
     "Insert at end of a partially filled array: O(1); in middle: O(n) shifting",
     "Delete: shift left to fill the gap, O(n)",
     "Pseudocode insert at pos: shift a[n-1..pos] right, place value, n++",
     "Update by index is O(1); search unsorted is O(n)",
     "Use ArrayList when size changes often; it grows automatically"
    ],
    "code": "public class Main {\n  public static void main(String[] args) {\n    int[] a = new int[6];\n    a[0]=10; a[1]=20; a[2]=40; int n=3, pos=2, val=30;\n    for (int i=n; i>pos; i--) a[i]=a[i-1]; // shift right\n    a[pos]=val; n++;\n    for (int i=0;i<n;i++) System.out.print(a[i]+\" \");\n  }\n}",
    "output": "Dry run: 40 shifts right, 30 placed at index 2. Output: 10 20 30 40. Time O(n) worst, space O(1).",
    "exercise": "Delete the element at a given index from an array and print the remaining elements.",
    "mistake": "Shifting in the wrong direction during insertion, overwriting values before copying them.",
    "interview": {
     "q": "Why is insertion in a linked list O(1) but in an array O(n)?",
     "a": "A linked list only changes pointers at the node, while an array must shift all following elements to keep them contiguous."
    }
   },
   {
    "title": "Searching",
    "definition": "Searching means finding whether a value exists and where. In an unsorted array you check one by one (linear search); in a sorted array you can halve the range each time (binary search), like finding a word in a dictionary by opening the middle.",
    "points": [
     "Linear search: O(n), works on any order",
     "Binary search: O(log n), needs sorted data",
     "Pseudocode binary: lo=0, hi=n-1; while lo<=hi check mid",
     "Return index if found, else -1",
     "For repeated searches, sorting once O(n log n) pays off"
    ],
    "code": "public class Main {\n  public static void main(String[] args) {\n    int[] a = {2, 5, 8, 12, 16, 23};\n    int target = 12, lo = 0, hi = a.length - 1, ans = -1;\n    while (lo <= hi) {\n      int mid = lo + (hi - lo) / 2;\n      if (a[mid] == target) { ans = mid; break; }\n      else if (a[mid] < target) lo = mid + 1;\n      else hi = mid - 1;\n    }\n    System.out.println(\"Index = \" + ans);\n  }\n}",
    "output": "Dry run: mid=2 value 8 <12, lo=3; mid=4 value 16 >12, hi=3; mid=3 value 12 found. Output: Index = 3. Time O(log n), space O(1).",
    "exercise": "Find the first occurrence of a target in a sorted array with duplicates using binary search.",
    "mistake": "Using binary search on unsorted data, or computing mid as (lo+hi)/2 which can overflow for huge indices.",
    "interview": {
     "q": "When is linear search better than binary search?",
     "a": "For small or unsorted data, or a single search, because sorting first costs O(n log n)."
    }
   },
   {
    "title": "Sorting basics",
    "definition": "Sorting arranges elements in order, usually ascending. Simple methods compare neighbours and swap (bubble), pick the smallest each time (selection), or insert each element into its place (insertion), like arranging playing cards in your hand. These are O(n^2) but easy and fine for small data.",
    "points": [
     "Bubble: repeatedly swap adjacent out-of-order pairs",
     "Selection: find minimum of unsorted part, swap to front",
     "Insertion: take next element, shift larger ones right, insert",
     "Pseudocode insertion: for i 1..n-1, key=a[i], shift while a[j]>key",
     "All three: O(n^2) average; insertion is O(n) on nearly sorted data"
    ],
    "code": "public class Main {\n  public static void main(String[] args) {\n    int[] a = {5, 2, 4, 1};\n    for (int i = 1; i < a.length; i++) {\n      int key = a[i], j = i - 1;\n      while (j >= 0 && a[j] > key) { a[j+1] = a[j]; j--; }\n      a[j+1] = key;\n    }\n    for (int x : a) System.out.print(x + \" \");\n  }\n}",
    "output": "Dry run: 2 inserts before 5; 4 between 2 and5; 1 at front. Output: 1 2 4 5. Time O(n^2) worst, space O(1).",
    "exercise": "Sort names of five students alphabetically using insertion sort on a String array.",
    "mistake": "Forgetting that Arrays.sort on objects is stable but on primitives uses dual-pivot quicksort; also sorting a copy when original order was needed.",
    "interview": {
     "q": "Which basic sort is best for nearly sorted data and why?",
     "a": "Insertion sort, because each element shifts only a few places, giving close to O(n) time."
    }
   },
   {
    "title": "String manipulation",
    "definition": "A string is a sequence of characters. In Java, String is immutable: every change creates a new string, like rewriting a printed page instead of editing it. For heavy building, StringBuilder edits in place and is much faster.",
    "points": [
     "Use equals() to compare content, == compares references",
     "charAt, substring, length, indexOf are common methods",
     "Pseudocode reverse: use StringBuilder reverse or two pointers",
     "Concatenating in a loop with + can become O(n^2); StringBuilder is O(n)",
     "Convert to char array with toCharArray() for in-place work"
    ],
    "code": "public class Main {\n  public static void main(String[] args) {\n    String s = \"level\";\n    String rev = new StringBuilder(s).reverse().toString();\n    System.out.println(s + \" palindrome? \" + s.equals(rev));\n    int vowels = 0;\n    for (char c : s.toCharArray())\n      if (\"aeiou\".indexOf(c) >= 0) vowels++;\n    System.out.println(\"Vowels = \" + vowels);\n  }\n}",
    "output": "Output: level palindrome? true, Vowels = 2. Time O(n), space O(n) for the reversed copy.",
    "exercise": "Count words in a sentence and print the longest word, handling extra spaces.",
    "mistake": "Comparing strings with ==, which may fail even when text is equal.",
    "interview": {
     "q": "Why is String immutable in Java?",
     "a": "For security, caching, hashcode consistency and safe sharing between threads; changes create new objects."
    }
   },
   {
    "title": "Two-pointer technique",
    "definition": "Two pointers move from both ends or at different speeds to solve pair and palindrome problems in one pass. On a sorted array, if the sum of the two ends is too small, move the left pointer right; too big, move the right pointer left. Like closing a book from both covers towards the middle.",
    "points": [
     "Needs sorted order for sum problems; palindrome needs only symmetry",
     "Pseudocode: l=0, r=n-1; while l<r compare and move one pointer",
     "Each pointer moves at most n steps, so O(n) time, O(1) space",
     "Fast/slow pointers find middle or detect cycles in linked lists",
     "Replaces nested loops O(n^2) with a single scan"
    ],
    "code": "public class Main {\n  public static void main(String[] args) {\n    int[] a = {1, 3, 5, 7, 9};\n    int target = 12, l = 0, r = a.length - 1;\n    while (l < r) {\n      int sum = a[l] + a[r];\n      if (sum == target) { System.out.println(a[l]+\" + \"+a[r]+\" = \"+target); break; }\n      else if (sum < target) l++; else r--;\n    }\n  }\n}",
    "output": "Dry run: 1+9=10 <12, l moves; 3+9=12 found. Output: 3 + 9 = 12. Time O(n), space O(1).",
    "exercise": "Remove duplicates from a sorted array in place using slow and fast pointers.",
    "mistake": "Applying sum two-pointers on an unsorted array, where moving a pointer has no guaranteed direction.",
    "interview": {
     "q": "Why does two-pointer pair sum work only on sorted arrays?",
     "a": "Sorted order tells us whether moving left increases or moving right decreases the sum, so no pair is skipped."
    }
   },
   {
    "title": "Sliding window",
    "definition": "A sliding window keeps a contiguous subarray and slides it one step at a time, adding the entering element and removing the leaving one instead of re-summing everything. Like looking through a train window: the view changes a little at each step. It turns O(n*k) subarray problems into O(n).",
    "points": [
     "Fixed window: sum first k, then add a[i], subtract a[i-k]",
     "Variable window: expand right, shrink left while condition breaks",
     "Pseudocode: windowSum += a[i]; if i>=k windowSum -= a[i-k]",
     "Track best answer after each slide",
     "Time O(n), space O(1) for sums; O(k) if storing window contents"
    ],
    "code": "public class Main {\n  public static void main(String[] args) {\n    int[] a = {2, 1, 5, 1, 3, 2};\n    int k = 3, sum = 0, best = 0;\n    for (int i = 0; i < a.length; i++) {\n      sum += a[i];\n      if (i >= k) sum -= a[i - k];\n      if (i >= k - 1) best = Math.max(best, sum);\n    }\n    System.out.println(\"Max sum of 3 = \" + best);\n  }\n}",
    "output": "Dry run: windows sum 8,7,9,6. Output: Max sum of 3 = 9. Time O(n), space O(1).",
    "exercise": "Find the longest substring without repeating characters using a variable window and a set.",
    "mistake": "Forgetting to remove the leaving element, or shrinking the window before recording the answer.",
    "interview": {
     "q": "When should you use sliding window instead of prefix sums?",
     "a": "When the window size or condition changes dynamically, e.g. longest subarray with sum at most K with positive numbers."
    }
   },
   {
    "title": "Prefix sums",
    "definition": "A prefix sum array stores running totals: pref[i] is the sum of the first i elements. Then sum of any range [l,r] is pref[r+1]-pref[l] in O(1), like an odometer reading: distance between two readings is just their difference. Build once, answer many queries fast.",
    "points": [
     "pref[0]=0; pref[i+1]=pref[i]+a[i]",
     "Range sum l..r inclusive = pref[r+1]-pref[l]",
     "Pseudocode build: for i, pref[i+1]=pref[i]+a[i]",
     "Build O(n) time and O(n) space; each query O(1)",
     "2D prefix sums answer rectangle sums with inclusion-exclusion"
    ],
    "code": "public class Main {\n  public static void main(String[] args) {\n    int[] a = {3, 1, 4, 1, 5};\n    int[] pref = new int[a.length + 1];\n    for (int i = 0; i < a.length; i++) pref[i+1] = pref[i] + a[i];\n    int l = 1, r = 3;\n    System.out.println(\"Sum[1..3] = \" + (pref[r+1] - pref[l]));\n  }\n}",
    "output": "Dry run: pref = 0,3,4,8,9,14; pref[4]-pref[1]=9-3=6 (1+4+1). Output: Sum[1..3] = 6. Build O(n), query O(1), space O(n).",
    "exercise": "Answer 5 range-sum queries on an array and also count subarrays whose sum equals K using prefix sums with a hash map.",
    "mistake": "Off-by-one errors between pref indices and array indices; test with l=0.",
    "interview": {
     "q": "How do prefix sums help count subarrays with sum K?",
     "a": "If pref[j]-pref[i]=K then pref[i]=pref[j]-K, so a hash map of earlier prefix counts gives O(n) total."
    }
   },
   {
    "title": "Matrix problems",
    "definition": "Matrix problems treat a 2D grid as data with rows, columns, diagonals and neighbours. Common tasks are transpose, rotate 90 degrees, spiral traversal and searching in a row/column sorted matrix. Think of it as a city map: position (r,c) and moves up, down, left, right.",
    "points": [
     "Transpose: result[c][r] = a[r][c]",
     "Rotate 90 clockwise: transpose then reverse each row",
     "Pseudocode spiral: keep top,bottom,left,right boundaries and shrink",
     "Sorted matrix search: start top-right, move left if too big, down if too small: O(m+n)",
     "Full scan O(m*n); extra space depends on output matrix"
    ],
    "code": "public class Main {\n  public static void main(String[] args) {\n    int[][] a = {{1,2,3},{4,5,6},{7,8,9}};\n    int n = a.length;\n    for (int r = 0; r < n; r++) {\n      for (int c = 0; c < n; c++)\n        System.out.print(a[n-1-c][r] + \" \"); // rotated\n      System.out.println();\n    }\n  }\n}",
    "output": "Output rows: 7 4 1 / 8 5 2 / 9 6 3, the matrix rotated 90 degrees clockwise. Time O(n^2), space O(1) extra besides printing.",
    "exercise": "Print a matrix in spiral order and search a target in a matrix sorted row-wise and column-wise.",
    "mistake": "Confusing a[r][c] with a[c][r] during transpose/rotation; always test on a non-symmetric example.",
    "interview": {
     "q": "How do you rotate a matrix 90 degrees in place?",
     "a": "Transpose it, then reverse each row; both steps are in place, giving O(n^2) time and O(1) extra space."
    }
   }
  ]
 },
 {
  "title": "Module 3: Linked Lists Stacks and Queues",
  "assignment": "Implement a singly linked list with insert, delete, reverse and cycle detection, then build a stack and a circular queue using arrays. Test each with empty, one-element and many-element cases and note complexities.",
  "test": [
   {
    "q": "Inserting at the head of a singly linked list is:",
    "options": [
     "O(n)",
     "O(1)",
     "O(log n)",
     "O(n^2)"
    ],
    "answer": 1
   },
   {
    "q": "A stack follows which order?",
    "options": [
     "FIFO",
     "LIFO",
     "Random",
     "Sorted"
    ],
    "answer": 1
   },
   {
    "q": "Floyd cycle detection uses:",
    "options": [
     "Two pointers at different speeds",
     "Sorting",
     "Hashing only",
     "Recursion only"
    ],
    "answer": 0
   }
  ],
  "topics": [
   {
    "title": "Singly linked lists",
    "definition": "A singly linked list is a chain of nodes where each node holds data and a reference to the next node; the last points to null. Like a treasure hunt, each clue tells you where the next clue is, but you cannot jump directly to the fifth clue. Insertion at the head is fast, access by index is slow.",
    "points": [
     "Node = data + next reference; head points to first node",
     "Access/search by position is O(n); insert/delete at head O(1)",
     "Pseudocode traverse: temp=head; while temp!=null print, temp=temp.next",
     "No fixed size; nodes allocated as needed",
     "Extra space O(n) for nodes and references"
    ],
    "code": "public class Main {\n  static class Node { int data; Node next; Node(int d){data=d;} }\n  public static void main(String[] args) {\n    Node head = new Node(10);\n    head.next = new Node(20);\n    head.next.next = new Node(30);\n    for (Node t = head; t != null; t = t.next)\n      System.out.print(t.data + \" -> \");\n    System.out.println(\"null\");\n  }\n}",
    "output": "Output: 10 -> 20 -> 30 -> null. Traversal time O(n), space O(n) for three nodes.",
    "exercise": "Build a list of 5 numbers by inserting at the head and print it; notice the reversed order.",
    "mistake": "Losing the head reference while traversing, after which the whole list is unreachable.",
    "interview": {
     "q": "Array vs linked list: when is each better?",
     "a": "Arrays give O(1) index access and cache efficiency; linked lists give O(1) insert/delete at a known node and dynamic size."
    }
   },
   {
    "title": "Doubly linked lists",
    "definition": "A doubly linked list node points to both next and previous nodes, so you can walk forwards and backwards like a train where each coach connects to the one ahead and behind. It uses more memory but deletion of a known node and reverse traversal become easy.",
    "points": [
     "Node = prev + data + next; head.prev and tail.next are null",
     "Insert/delete must update up to four references",
     "Pseudocode delete node x: x.prev.next=x.next; x.next.prev=x.prev",
     "Traversal either direction O(n); delete known node O(1)",
     "Java LinkedList is doubly linked and implements Deque"
    ],
    "code": "public class Main {\n  static class Node { int data; Node prev, next; Node(int d){data=d;} }\n  public static void main(String[] args) {\n    Node a=new Node(1), b=new Node(2), c=new Node(3);\n    a.next=b; b.prev=a; b.next=c; c.prev=b;\n    System.out.print(\"Forward: \");\n    for (Node t=a;t!=null;t=t.next) System.out.print(t.data+\" \");\n    System.out.print(\"\\nBackward: \");\n    for (Node t=c;t!=null;t=t.prev) System.out.print(t.data+\" \");\n  }\n}",
    "output": "Output: Forward: 1 2 3, Backward: 3 2 1. Time O(n), space O(n) with two references per node.",
    "exercise": "Insert a node after a given value in a doubly linked list, updating all four links.",
    "mistake": "Updating next pointers but forgetting prev pointers, corrupting backward traversal.",
    "interview": {
     "q": "Where are doubly linked lists used in real software?",
     "a": "Browser back/forward history, undo/redo, LRU cache and music playlist next/previous."
    }
   },
   {
    "title": "Circular linked lists",
    "definition": "In a circular linked list the last node points back to the first instead of null, forming a ring like players sitting in a circle passing a ball. There is no end, so traversal must stop when you return to the start. It suits round-robin scheduling and circular buffers.",
    "points": [
     "Tail.next = head; a single node points to itself",
     "Keep a tail pointer for O(1) insert at both ends",
     "Pseudocode traverse: do { print; t=t.next } while t!=head",
     "Check empty list before traversing to avoid infinite loop",
     "Insert/delete O(1) at ends with tail pointer, search O(n)"
    ],
    "code": "public class Main {\n  static class Node { int data; Node next; Node(int d){data=d;} }\n  public static void main(String[] args) {\n    Node a=new Node(1), b=new Node(2), c=new Node(3);\n    a.next=b; b.next=c; c.next=a; // ring\n    Node t=a;\n    do { System.out.print(t.data+\" \"); t=t.next; } while (t!=a);\n  }\n}",
    "output": "Output: 1 2 3 and stops on returning to head. Time O(n), space O(n).",
    "exercise": "Simulate round-robin: rotate through 4 processes printing each twice using a circular list.",
    "mistake": "Traversing with while(t!=null) which never ends because no node points to null.",
    "interview": {
     "q": "What is the advantage of keeping a tail pointer in a circular list?",
     "a": "Tail.next is head, so insertion at both head and tail becomes O(1) without traversal."
    }
   },
   {
    "title": "Insertion in a linked list",
    "definition": "Insertion in a linked list means creating a new node and changing a few next pointers so the node joins the chain. Inserting at the head is O(1) because only the head pointer changes. Inserting at the tail or at a given position first needs a walk to find the previous node, which takes O(n) time in a singly linked list. The order of pointer changes matters, because overwriting a next pointer too early can lose the rest of the list.",
    "points": [
     "Head insertion: newNode.next = head, then head = newNode; time O(1)",
     "Tail insertion: walk to the last node, then set last.next = newNode; time O(n), or O(1) if a tail pointer is kept",
     "Position insertion: stop at the node before the position, link newNode.next to its next, then link that node to newNode",
     "Always connect the new node to the following node before changing the previous node's next pointer",
     "Handle the empty list and position 0 as special cases of head insertion"
    ],
    "code": "static class Node { int val; Node next; Node(int v){ val=v; } }\n// insert 5 at head of 10 -> 20\nNode head = new Node(10); head.next = new Node(20);\nNode x = new Node(5);\nx.next = head;      // first link new node to old head\nhead = x;           // then move head",
    "output": "List becomes 5 -> 10 -> 20. Head insertion is O(1) time and O(1) extra space apart from the new node itself.",
    "exercise": "Write insertAtPosition(head, pos, value) for a singly linked list and test pos = 0, a middle position and the end.",
    "mistake": "Doing head = newNode before saving the old head in newNode.next, which disconnects and loses the whole remaining list.",
    "interview": {
     "q": "Practice (interview-style): Why is head insertion O(1) in a linked list but O(n) in an array?",
     "a": "A linked list only changes two pointers at the head. An array must shift every existing element one place to make room at index 0."
    }
   },
   {
    "title": "Deletion from a linked list",
    "definition": "Deletion from a linked list means bypassing a node by pointing its previous node to the node after it. Removing the head is O(1) because head simply moves to head.next. Removing a value or a position first needs a walk to find the previous node, so it takes O(n) time in a singly linked list. The removed node is then unreachable and Java's garbage collector reclaims it.",
    "points": [
     "Head deletion: head = head.next; check first that the list is not empty",
     "Value deletion: walk with prev and curr until curr holds the value, then set prev.next = curr.next",
     "Position deletion: walk to the node before the position and bypass the next node",
     "Deleting the only node makes head null, which represents the empty list",
     "Return the possibly new head, because deletion can change which node is first"
    ],
    "code": "// delete value 20 from 10 -> 20 -> 30\nNode prev = head;              // 10\nNode curr = head.next;         // 20\nif (curr.val == 20) prev.next = curr.next;  // 10 -> 30",
    "output": "List becomes 10 -> 30. Finding the node took O(n) worst-case time and O(1) extra space; the bypass itself is O(1).",
    "exercise": "Write deleteValue(head, value) that also works when the value is at the head or not present at all.",
    "mistake": "Forgetting the head case, so deleting the first value fails, or dereferencing curr.next when curr is null.",
    "interview": {
     "q": "Practice (interview-style): Given only a pointer to a node in a singly linked list, how can you delete it in O(1)?",
     "a": "Copy the next node's value into this node and bypass the next node. This works only when the node is not the tail."
    }
   },
   {
    "title": "Linked list reversal",
    "definition": "Reversing a singly linked list means flipping every next pointer so the chain runs in the opposite direction. The iterative method walks the list once keeping three pointers: prev, curr and next. At each step it saves next, points curr back to prev, then advances all three pointers. When curr becomes null, prev is the new head of the reversed list.",
    "points": [
     "Three pointers: prev starts null, curr starts at head, next saves curr.next before it is overwritten",
     "Each step: next = curr.next; curr.next = prev; prev = curr; curr = next",
     "Time is O(n) because each node is visited once, and extra space is O(1)",
     "Recursive reversal reverses the rest first, then fixes pointers, but uses O(n) stack space",
     "Empty and single-node lists are already reversed, so they need no special code in the iterative method"
    ],
    "code": "Node prev = null, curr = head;\nwhile (curr != null) {\n  Node next = curr.next;  // save before overwriting\n  curr.next = prev;       // flip the arrow\n  prev = curr;            // advance prev\n  curr = next;            // advance curr\n}\nhead = prev;              // new head",
    "output": "1 -> 2 -> 3 becomes 3 -> 2 -> 1. Time O(n), extra space O(1).",
    "exercise": "Reverse a linked list recursively and compare its space complexity with the iterative method.",
    "mistake": "Overwriting curr.next before saving it, which loses the unprocessed part of the list forever.",
    "interview": {
     "q": "Practice (interview-style): Reverse a singly linked list in place and state the complexity.",
     "a": "Use prev, curr and next pointers, flip each arrow once, and return prev as the new head. Time O(n), extra space O(1)."
    }
   },
   {
    "title": "Cycle detection in a linked list",
    "definition": "A cycle in a linked list means some node's next pointer points back to an earlier node, so walking the list never reaches null. Floyd's tortoise and hare method moves one pointer by one step and another by two steps. If there is a cycle, the fast pointer eventually laps the slow one and they meet. If the fast pointer reaches null, there is no cycle.",
    "points": [
     "Slow moves 1 step, fast moves 2 steps; on a cycle they must meet inside the loop",
     "Check fast != null and fast.next != null before moving fast two steps",
     "Time is O(n) and extra space is O(1), better than storing visited nodes in a hash set",
     "To find the cycle start: reset one pointer to head, move both one step at a time, and they meet at the start",
     "Cycle length is found by walking from the meeting point until you return to it"
    ],
    "code": "Node slow = head, fast = head;\nwhile (fast != null && fast.next != null) {\n  slow = slow.next;\n  fast = fast.next.next;\n  if (slow == fast) return true;   // cycle found\n}\nreturn false;                       // fast reached null",
    "output": "For 1 -> 2 -> 3 -> 2 (cycle back to 2), slow and fast meet inside the loop, so the answer is true. Time O(n), space O(1).",
    "exercise": "Extend Floyd's method to return the node where the cycle begins, and test it on a list whose cycle starts at the head.",
    "mistake": "Comparing node values instead of node references; equal values in different nodes do not mean a cycle.",
    "interview": {
     "q": "Practice (interview-style): Why must the fast pointer meet the slow pointer inside a cycle?",
     "a": "Once both are in the cycle, fast gains one step per move on slow, so the gap shrinks by one each time and must reach zero."
    }
   },
   {
    "title": "Stack implementation",
    "definition": "A stack is a last-in-first-out (LIFO) structure: push adds on top, pop removes from top, peek only looks. Like a stack of plates, you take the top plate first. Stacks power undo, bracket matching, expression evaluation and DFS.",
    "points": [
     "Push, pop, peek, isEmpty are all O(1)",
     "Array implementation: top index; linked list: head is top",
     "Pseudocode push x: top++; a[top]=x. Pop: return a[top--]",
     "Check overflow (array full) and underflow (pop empty)",
     "Java: use ArrayDeque as stack; avoid legacy Stack class"
    ],
    "code": "public class Main {\n  public static void main(String[] args) {\n    java.util.ArrayDeque<Integer> st = new java.util.ArrayDeque<>();\n    st.push(10); st.push(20); st.push(30);\n    System.out.println(\"Top = \" + st.peek());\n    System.out.println(\"Popped = \" + st.pop());\n    System.out.println(\"Now top = \" + st.peek());\n  }\n}",
    "output": "Output: Top = 30, Popped = 30, Now top = 20. Each operation O(1), space O(n).",
    "exercise": "Check whether brackets in a string like {[()]} are balanced using a stack.",
    "mistake": "Popping or peeking an empty stack, or using pop when you only wanted to peek.",
    "interview": {
     "q": "How does a stack evaluate postfix expressions?",
     "a": "Push operands; on an operator pop two operands, apply it, push the result; the final value remains on top."
    }
   },
   {
    "title": "Queue implementation",
    "definition": "A queue is first-in-first-out (FIFO): enqueue adds at the rear, dequeue removes from the front, like people in a ticket line. Queues power BFS, printer jobs, task scheduling and buffering data streams.",
    "points": [
     "Enqueue, dequeue, peek are O(1) with front/rear pointers",
     "Array queue wastes front space; circular array or linked list fixes it",
     "Pseudocode enqueue: rear++; a[rear]=x. Dequeue: return a[front++]",
     "Linked list queue keeps head (front) and tail (rear)",
     "Java: ArrayDeque or LinkedList through Queue interface"
    ],
    "code": "public class Main {\n  public static void main(String[] args) {\n    java.util.Queue<String> q = new java.util.ArrayDeque<>();\n    q.offer(\"Asha\"); q.offer(\"Ravi\"); q.offer(\"Meena\");\n    System.out.println(\"Serving \" + q.poll());\n    System.out.println(\"Next is \" + q.peek());\n  }\n}",
    "output": "Output: Serving Asha, Next is Ravi, because FIFO serves the earliest arrival first. Operations O(1), space O(n).",
    "exercise": "Simulate a printer queue of 5 jobs, printing them in arrival order.",
    "mistake": "Removing from the rear (making it a stack) or shifting the whole array on every dequeue, which is O(n).",
    "interview": {
     "q": "Queue vs stack: one real use of each?",
     "a": "Queue: BFS level order and job scheduling. Stack: undo history and bracket matching."
    }
   },
   {
    "title": "Circular queue",
    "definition": "A circular queue wraps the array ends together using modulo arithmetic, so freed front slots get reused instead of wasted. Like seats around a round table, after the last seat comes the first again. It is the standard fixed-size buffer design.",
    "points": [
     "Indices move as (index+1)%capacity",
     "Full when (rear+1)%capacity == front; empty when front==rear (one slot kept free) or track size",
     "Pseudocode enqueue: rear=(rear+1)%cap; a[rear]=x; size++",
     "All operations O(1), space O(capacity)",
     "Used in ring buffers, CPU scheduling and streaming"
    ],
    "code": "public class Main {\n  public static void main(String[] args) {\n    int cap=5; int[] q=new int[cap]; int front=0, rear=0, size=0;\n    for(int v:new int[]{1,2,3}){ q[rear]=v; rear=(rear+1)%cap; size++; }\n    System.out.println(\"Dequeued \" + q[front]); front=(front+1)%cap; size--;\n    q[rear]=4; rear=(rear+1)%cap; size++;\n    while(size>0){ System.out.print(q[front]+\" \"); front=(front+1)%cap; size--; }\n  }\n}",
    "output": "Output: Dequeued 1, then remaining 2 3 4 in order. Operations O(1), space O(capacity).",
    "exercise": "Implement a circular queue class with enqueue, dequeue, isFull and isEmpty, testing wrap-around.",
    "mistake": "Confusing full and empty because front equals rear in both; track size or waste one slot.",
    "interview": {
     "q": "Why use modulo in a circular queue?",
     "a": "It wraps indices back to 0 after the last slot, reusing freed space and keeping operations O(1)."
    }
   },
   {
    "title": "Deque",
    "definition": "A deque (double-ended queue) allows insertion and deletion at both front and rear, like a line where people can join or leave from either end. It can act as both stack and queue, and is the backbone of sliding-window maximum problems.",
    "points": [
     "addFirst, addLast, removeFirst, removeLast, peekFirst/Last: all O(1) amortized",
     "Java ArrayDeque is the usual implementation",
     "Pseudocode sliding max: keep indices with decreasing values in deque",
     "Palindrome check: compare removeFirst with removeLast",
     "Space O(n); ArrayDeque grows as needed"
    ],
    "code": "public class Main {\n  public static void main(String[] args) {\n    java.util.ArrayDeque<Integer> d = new java.util.ArrayDeque<>();\n    d.addLast(20); d.addFirst(10); d.addLast(30);\n    System.out.println(d); // [10, 20, 30]\n    System.out.println(\"Removed front \" + d.removeFirst());\n    System.out.println(\"Removed rear \" + d.removeLast());\n    System.out.println(\"Left \" + d);\n  }\n}",
    "output": "Output: [10, 20, 30], Removed front 10, Removed rear 30, Left [20]. Operations O(1), space O(n).",
    "exercise": "Check if a string is a palindrome using a deque of characters.",
    "mistake": "Using LinkedList methods that search by index, or expecting ArrayDeque to allow null elements; it does not.",
    "interview": {
     "q": "How does a deque solve sliding window maximum in O(n)?",
     "a": "It stores candidate indices in decreasing value order; front is always the window maximum, each index enters/leaves once."
    }
   },
   {
    "title": "Monotonic stack",
    "definition": "A monotonic stack is a stack that keeps its elements in increasing or decreasing order by popping elements that break the order before pushing a new one. It answers questions like next greater element for every position in one pass. Each element is pushed once and popped at most once, so the total time is O(n) even though there is a loop inside a loop. We usually store indices instead of values so distances can be computed.",
    "points": [
     "Next greater element: keep a decreasing stack; when a bigger value arrives, it is the answer for popped smaller elements",
     "Next smaller element uses an increasing stack, with the comparison reversed",
     "Store indices to answer distance questions such as daily temperatures or stock span",
     "Strict versus non-strict comparison decides how equal elements are treated; choose based on the problem",
     "Applications: next greater or smaller element, largest rectangle in histogram, trapping rain water"
    ],
    "code": "int[] a = {2, 1, 5, 3};\nint[] ans = new int[a.length];\nDeque<Integer> st = new ArrayDeque<>(); // indices, decreasing values\nfor (int i = 0; i < a.length; i++) {\n  while (!st.isEmpty() && a[st.peek()] < a[i]) ans[st.pop()] = a[i];\n  st.push(i);\n}\nwhile (!st.isEmpty()) ans[st.pop()] = -1;",
    "output": "Next greater elements of [2, 1, 5, 3] are [5, 5, -1, -1]. Time O(n), space O(n) for the stack.",
    "exercise": "Find the previous smaller element for every position in [4, 5, 2, 10, 8] using an increasing stack.",
    "mistake": "Claiming O(n^2) because of the inner while loop, or storing values when the question asks for distances between indices.",
    "interview": {
     "q": "Practice (interview-style): Why is a monotonic stack solution O(n) despite a nested loop?",
     "a": "Each index is pushed exactly once and popped at most once, so the total number of stack operations across the whole run is O(n)."
    }
   },
   {
    "title": "Monotonic queue",
    "definition": "A monotonic queue is a deque that keeps candidates for the maximum or minimum of a sliding window in order. When a new element arrives, smaller elements at the back are removed because the new element is both bigger and stays in the window longer. Elements that slide out of the window are removed from the front. The front of the deque is always the current window maximum, giving O(n) total time.",
    "points": [
     "Use a deque of indices whose values are decreasing for window maximum, increasing for window minimum",
     "Before pushing index i, pop from the back while the back value is less than or equal to a[i]",
     "Pop from the front when the front index is outside the window, that is index <= i - k",
     "Each index enters and leaves the deque at most once, so total time is O(n)",
     "Classic use: maximum or minimum of every subarray of fixed size k"
    ],
    "code": "int[] a = {1, 3, -1, -3, 5}; int k = 3;\nDeque<Integer> dq = new ArrayDeque<>(); // indices, decreasing values\nfor (int i = 0; i < a.length; i++) {\n  while (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();\n  while (!dq.isEmpty() && a[dq.peekLast()] <= a[i]) dq.pollLast();\n  dq.offerLast(i);\n  if (i >= k - 1) System.out.print(a[dq.peekFirst()] + \" \");\n}",
    "output": "Window maximums for k = 3 are 3, 3, 5. Time O(n), space O(k) for the deque.",
    "exercise": "Find the minimum of every window of size 2 in [4, 2, 7, 1, 5] using a monotonic queue.",
    "mistake": "Forgetting to remove the front index when it leaves the window, so an old maximum keeps being reported.",
    "interview": {
     "q": "Practice (interview-style): Why can smaller elements at the back be discarded when a bigger element arrives?",
     "a": "The bigger element is larger and remains in the window at least as long, so the smaller older elements can never become the window maximum."
    }
   }
  ]
 },
 {
  "title": "Module 4: Searching and Sorting Algorithms",
  "assignment": "Implement all sorting algorithms from this module in one Java file, run them on random, sorted and reverse-sorted arrays of size 1000, and tabulate comparisons and time. Add a note on stability and memory for each.",
  "test": [
   {
    "q": "Merge sort worst-case time is:",
    "options": [
     "O(n^2)",
     "O(n log n)",
     "O(n)",
     "O(log n)"
    ],
    "answer": 1
   },
   {
    "q": "Which sort is not comparison based?",
    "options": [
     "Quick sort",
     "Heap sort",
     "Counting sort",
     "Merge sort"
    ],
    "answer": 2
   },
   {
    "q": "Binary search requires:",
    "options": [
     "Linked list",
     "Sorted array",
     "Hash table",
     "Tree"
    ],
    "answer": 1
   }
  ],
  "topics": [
   {
    "title": "Linear search",
    "definition": "Linear search checks elements one by one from the start until the target is found or the list ends. Like searching a pile of papers page by page, it needs no ordering but can be slow for large piles. It is the right choice for small or unsorted data.",
    "points": [
     "Pseudocode: for i 0..n-1 if a[i]==target return i; return -1",
     "Best O(1), worst and average O(n), space O(1)",
     "Works on arrays, lists and any sequence",
     "Sentinel variant removes the bounds check inside the loop",
     "For many searches, sort + binary search or hashing wins"
    ],
    "code": "public class Main {\n  public static void main(String[] args) {\n    int[] a={7,3,9,1,5}; int target=1, idx=-1;\n    for(int i=0;i<a.length;i++) if(a[i]==target){idx=i;break;}\n    System.out.println(target+\" at index \"+idx);\n  }\n}",
    "output": "Dry run: checks 7,3,9 then 1 matches at i=3. Output: 1 at index 3. Time O(n) worst, space O(1).",
    "exercise": "Find all positions where a target occurs, not just the first.",
    "mistake": "Continuing to scan after finding the target when only the first occurrence is needed, wasting time.",
    "interview": {
     "q": "When is linear search optimal?",
     "a": "On unsorted data with no preprocessing allowed, any correct search must inspect elements until found, so O(n) worst is unavoidable."
    }
   },
   {
    "title": "Binary search",
    "definition": "Binary search repeatedly halves a sorted range: compare the middle element, discard the half that cannot contain the target. Like guessing a number with 'higher/lower' hints, each guess halves the possibilities, so a million elements need only about 20 steps.",
    "points": [
     "Pseudocode: lo=0,hi=n-1; while lo<=hi { mid; compare; move lo or hi }",
     "Time O(log n), space O(1) iterative, O(log n) recursive stack",
     "Variants find first/last occurrence, insertion point, lower/upper bound",
     "Also searches answer space: smallest x such that condition holds",
     "Requires random access; poor on linked lists"
    ],
    "code": "public class Main {\n  public static void main(String[] args) {\n    int[] a={1,3,5,7,9,11}; int target=7;\n    int lo=0,hi=a.length-1,ans=-1;\n    while(lo<=hi){ int mid=lo+(hi-lo)/2;\n      if(a[mid]==target){ans=mid;break;}\n      else if(a[mid]<target) lo=mid+1; else hi=mid-1; }\n    System.out.println(\"Index = \"+ans);\n  }\n}",
    "output": "Dry run: mid value 5 <7, search right half; mid value 9 >7; mid value 7 found. Output: Index = 3. Time O(log n), space O(1).",
    "exercise": "Find the square root floor of a number using binary search on the answer.",
    "mistake": "Infinite loop from not moving lo/hi past mid, or overflow in (lo+hi)/2.",
    "interview": {
     "q": "How many comparisons does binary search need for n=1,000,000?",
     "a": "At most ceil(log2(1,000,000)) = 20 comparisons."
    }
   },
   {
    "title": "Bubble sort",
    "definition": "Bubble sort repeatedly compares adjacent pairs and swaps them if out of order, so the largest element bubbles to the end each pass, like bubbles rising in water. With an early-exit flag it detects an already sorted array in one pass.",
    "points": [
     "Pseudocode: for i, for j< n-i-1, if a[j]>a[j+1] swap",
     "Worst/average O(n^2), best O(n) with swapped flag",
     "Stable and in-place, space O(1)",
     "After pass i, last i elements are in final place",
     "Only suitable for teaching and tiny inputs"
    ],
    "code": "public class Main {\n  public static void main(String[] args) {\n    int[] a={5,1,4,2};\n    for(int i=0;i<a.length-1;i++){\n      boolean swapped=false;\n      for(int j=0;j<a.length-i-1;j++)\n        if(a[j]>a[j+1]){int t=a[j];a[j]=a[j+1];a[j+1]=t;swapped=true;}\n      if(!swapped) break;\n    }\n    for(int x:a) System.out.print(x+\" \");\n  }\n}",
    "output": "Dry run pass1: 1 4 2 5; pass2: 1 2 4 5. Output: 1 2 4 5. Time O(n^2) worst, space O(1).",
    "exercise": "Count the number of swaps bubble sort makes; relate it to inversion count.",
    "mistake": "Running inner loop to n-1 every pass instead of shrinking it, or forgetting the early exit.",
    "interview": {
     "q": "Is bubble sort stable?",
     "a": "Yes, if equal adjacent elements are never swapped, their original order is preserved."
    }
   },
   {
    "title": "Selection sort",
    "definition": "Selection sort finds the minimum of the unsorted part and swaps it into place, repeating until done. Like picking the shortest player first for a line-up, then the next shortest. It makes very few swaps, at most n-1, but always scans everything.",
    "points": [
     "Pseudocode: for i, min=i; for j>i if a[j]<a[min] min=j; swap a[i],a[min]",
     "Time O(n^2) in all cases, space O(1)",
     "Not stable in the standard swap version",
     "Swaps at most n-1, useful when writes are costly",
     "No early exit benefit on sorted data"
    ],
    "code": "public class Main {\n  public static void main(String[] args) {\n    int[] a={64,25,12,22};\n    for(int i=0;i<a.length-1;i++){\n      int min=i;\n      for(int j=i+1;j<a.length;j++) if(a[j]<a[min]) min=j;\n      int t=a[i];a[i]=a[min];a[min]=t;\n    }\n    for(int x:a) System.out.print(x+\" \");\n  }\n}",
    "output": "Dry run: min 12 swaps to front; then 22; then 25. Output: 12 22 25 64. Time O(n^2), space O(1).",
    "exercise": "Modify selection sort to also place the maximum at the end in each pass.",
    "mistake": "Swapping inside the inner loop whenever a smaller element appears, turning it into a different, slower algorithm.",
    "interview": {
     "q": "Why is selection sort not stable?",
     "a": "Swapping the minimum into place can jump an element over an equal element, changing their relative order."
    }
   },
   {
    "title": "Insertion sort",
    "definition": "Insertion sort builds a sorted prefix by taking each new element and shifting larger elements right until its correct slot opens. It mirrors sorting cards in hand and is excellent for small or nearly sorted data, which is why real libraries use it for tiny subarrays.",
    "points": [
     "Pseudocode: for i 1..n-1 { key=a[i]; shift while a[j]>key; place key }",
     "Worst/average O(n^2), best O(n) sorted, space O(1)",
     "Stable and in-place; online: works as data arrives",
     "Binary insertion sort reduces comparisons to O(n log n) but shifts remain O(n^2)",
     "Used inside TimSort and introsort for small runs"
    ],
    "code": "public class Main {\n  public static void main(String[] args) {\n    int[] a={9,3,7,3,1};\n    for(int i=1;i<a.length;i++){\n      int key=a[i],j=i-1;\n      while(j>=0 && a[j]>key){a[j+1]=a[j];j--;}\n      a[j+1]=key;\n    }\n    for(int x:a) System.out.print(x+\" \");\n  }\n}",
    "output": "Output: 1 3 3 7 9, equal 3s keep original order (stable). Time O(n^2) worst, space O(1).",
    "exercise": "Sort students by marks using insertion sort on objects and verify stability with equal marks.",
    "mistake": "Using >= in the shift condition, which moves equal elements and breaks stability.",
    "interview": {
     "q": "Why do library sorts switch to insertion sort for small arrays?",
     "a": "Low constant overhead and O(n) behaviour on nearly sorted runs beat divide-and-conquer overhead at small sizes."
    }
   },
   {
    "title": "Merge sort",
    "definition": "Merge sort splits the array in half, sorts each half recursively, then merges the two sorted halves like merging two sorted piles of papers. It guarantees O(n log n) in all cases and is stable, at the cost of O(n) extra memory.",
    "points": [
     "Pseudocode: sort(l,mid), sort(mid+1,r), merge with two pointers",
     "Recurrence T(n)=2T(n/2)+O(n) gives O(n log n) always",
     "Space O(n) for temporary array; stable if left wins ties",
     "Ideal for linked lists and external sorting of huge files",
     "Java Arrays.sort for objects uses TimSort, a merge-sort family"
    ],
    "code": "public class Main {\n  static void merge(int[] a,int l,int m,int r){\n    int[] t=new int[r-l+1]; int i=l,j=m+1,k=0;\n    while(i<=m && j<=r) t[k++]= a[i]<=a[j]? a[i++] : a[j++];\n    while(i<=m) t[k++]=a[i++];\n    while(j<=r) t[k++]=a[j++];\n    System.arraycopy(t,0,a,l,t.length);\n  }\n  static void sort(int[] a,int l,int r){\n    if(l>=r) return; int m=(l+r)/2;\n    sort(a,l,m); sort(a,m+1,r); merge(a,l,m,r);\n  }\n  public static void main(String[] args){\n    int[] a={38,27,43,3,9}; sort(a,0,a.length-1);\n    for(int x:a) System.out.print(x+\" \");\n  }\n}",
    "output": "Output: 3 9 27 38 43. Time O(n log n) in all cases, space O(n).",
    "exercise": "Count inversions in an array while merge sorting.",
    "mistake": "Allocating a new temp array in every merge without need, or taking right element on ties and losing stability.",
    "interview": {
     "q": "Why is merge sort preferred for linked lists?",
     "a": "Merging needs only pointer changes, no random access and no extra array, so it sorts a list in O(n log n) with O(log n) stack."
    }
   },
   {
    "title": "Quick sort",
    "definition": "Quick sort picks a pivot, partitions elements smaller to its left and larger to its right, then sorts both sides. Like organising a class around a height marker, everyone shorter stands left, taller right. Average O(n log n) with tiny constants makes it the fastest general sort in practice.",
    "points": [
     "Pseudocode partition: pivot=a[hi]; i=lo; for j, if a[j]<pivot swap a[i++],a[j]; place pivot",
     "Average O(n log n), worst O(n^2) with bad pivots",
     "In-place, space O(log n) average stack; not stable",
     "Random or median-of-three pivot avoids worst case on sorted data",
     "Java primitive Arrays.sort uses dual-pivot quicksort"
    ],
    "code": "public class Main {\n  static void sort(int[] a,int lo,int hi){\n    if(lo>=hi) return;\n    int pivot=a[hi], i=lo;\n    for(int j=lo;j<hi;j++) if(a[j]<pivot){int t=a[i];a[i]=a[j];a[j]=t;i++;}\n    int t=a[i];a[i]=a[hi];a[hi]=t;\n    sort(a,lo,i-1); sort(a,i+1,hi);\n  }\n  public static void main(String[] args){\n    int[] a={10,7,8,9,1,5}; sort(a,0,a.length-1);\n    for(int x:a) System.out.print(x+\" \");\n  }\n}",
    "output": "Dry run: pivot 5 partitions to 1,5,... then sides sort. Output: 1 5 7 8 9 10. Average O(n log n), worst O(n^2), space O(log n) average.",
    "exercise": "Implement quickselect to find the kth smallest element in average O(n).",
    "mistake": "Choosing first element as pivot on sorted input, causing O(n^2) and deep recursion.",
    "interview": {
     "q": "Quick sort vs merge sort: which would you pick and why?",
     "a": "Quick sort for in-memory primitive data (in-place, fast constants); merge sort when stability or guaranteed O(n log n) matters."
    }
   },
   {
    "title": "Heap sort",
    "definition": "Heap sort first builds a max-heap where every parent is at least as big as its children, then repeatedly moves the maximum root to the end and restores the heap. Like a tournament where the strongest player always surfaces to the top.",
    "points": [
     "Build heap bottom-up in O(n) using heapify",
     "Pseudocode: for i=n/2-1 downto 0 heapify; then swap root with end, heapify smaller heap",
     "Time O(n log n) in all cases, space O(1), not stable",
     "Heapify compares node with children 2i+1 and 2i+2",
     "Slower in practice than quick sort due to cache-unfriendly jumps"
    ],
    "code": "public class Main {\n  static void heapify(int[] a,int n,int i){\n    int largest=i,l=2*i+1,r=2*i+2;\n    if(l<n && a[l]>a[largest]) largest=l;\n    if(r<n && a[r]>a[largest]) largest=r;\n    if(largest!=i){int t=a[i];a[i]=a[largest];a[largest]=t;heapify(a,n,largest);}\n  }\n  public static void main(String[] args){\n    int[] a={4,10,3,5,1}; int n=a.length;\n    for(int i=n/2-1;i>=0;i--) heapify(a,n,i);\n    for(int i=n-1;i>0;i--){int t=a[0];a[0]=a[i];a[i]=t;heapify(a,i,0);}\n    for(int x:a) System.out.print(x+\" \");\n  }\n}",
    "output": "Output: 1 3 4 5 10. Time O(n log n) always, space O(1) besides recursion stack O(log n).",
    "exercise": "Find the kth largest element using a min-heap of size k instead of full sorting.",
    "mistake": "Building the heap by inserting one by one O(n log n) when bottom-up build is O(n), or wrong child index formulas.",
    "interview": {
     "q": "Why is building a heap O(n) and not O(n log n)?",
     "a": "Most nodes are near the leaves with tiny height; summing work over levels converges to O(n)."
    }
   },
   {
    "title": "Counting sort",
    "definition": "Counting sort counts how many times each value occurs, then writes values out in order using prefix sums of counts. Like counting votes per candidate instead of comparing voters. It is linear when the value range k is small, e.g. marks from 0 to 100.",
    "points": [
     "Pseudocode: count frequencies, prefix-sum counts, place elements stably from the end",
     "Time O(n+k), space O(n+k) where k is value range",
     "Not comparison based, so it can beat O(n log n)",
     "Stable version places from last to first",
     "Useless when range is huge, e.g. values up to 10^9"
    ],
    "code": "public class Main {\n  public static void main(String[] args) {\n    int[] a={4,2,2,8,3,3,1}; int max=8;\n    int[] count=new int[max+1];\n    for(int x:a) count[x]++;\n    int idx=0;\n    for(int v=0;v<=max;v++) while(count[v]-->0) a[idx++]=v;\n    for(int x:a) System.out.print(x+\" \");\n  }\n}",
    "output": "Dry run: counts give one 1, two 2s, two 3s, one 4, one 8. Output: 1 2 2 3 3 4 8. Time O(n+k), space O(k) here.",
    "exercise": "Sort an array of ages 0-120 and characters of a lowercase string using counting sort.",
    "mistake": "Using counting sort with a huge range causing memory blow-up, or forgetting negative values need an offset.",
    "interview": {
     "q": "Why does counting sort not violate the O(n log n) sorting lower bound?",
     "a": "The bound applies to comparison sorts; counting sort uses value information directly instead of comparisons."
    }
   },
   {
    "title": "Radix sort",
    "definition": "Radix sort sorts numbers digit by digit, from least significant to most, using a stable counting sort at each digit. Like sorting files first by last letter of the name, then second-last, until the whole name is ordered. It is linear for fixed-width keys.",
    "points": [
     "Pseudocode: for exp=1; max/exp>0; exp*=10 counting-sort by digit (a[i]/exp)%10",
     "Time O(d*(n+k)) for d digits, space O(n+k)",
     "Each digit pass must be stable or earlier work is destroyed",
     "Works for integers and fixed-length strings",
     "Base choice trades passes against counting array size"
    ],
    "code": "public class Main {\n  public static void main(String[] args) {\n    int[] a={170,45,75,90,2};\n    for(int exp=1; exp<=100; exp*=10){\n      int[] count=new int[10]; int[] out=new int[a.length];\n      for(int x:a) count[(x/exp)%10]++;\n      for(int i=1;i<10;i++) count[i]+=count[i-1];\n      for(int i=a.length-1;i>=0;i--) out[--count[(a[i]/exp)%10]]=a[i];\n      System.arraycopy(out,0,a,0,a.length);\n    }\n    for(int x:a) System.out.print(x+\" \");\n  }\n}",
    "output": "Dry run: after units 170,90,2,45,75; tens 2,45,170,75,90; hundreds final. Output: 2 45 75 90 170. Time O(d*(n+10)), space O(n).",
    "exercise": "Sort 5-digit roll numbers with radix sort and count the passes needed.",
    "mistake": "Sorting most-significant digit first with plain counting sort, or using an unstable digit pass.",
    "interview": {
     "q": "Why must each radix pass be stable?",
     "a": "Stability preserves the order achieved by lower digits when higher digits tie, which is exactly what LSD radix relies on."
    }
   },
   {
    "title": "Stability in sorting",
    "definition": "A sorting algorithm is stable if elements with equal keys keep their original relative order after sorting. Stability matters when records are sorted by one field after another, such as sorting students by name and then by marks. Merge sort, insertion sort and bubble sort are stable when implemented carefully. Quick sort, heap sort and selection sort are generally not stable because swaps can jump equal elements past each other.",
    "points": [
     "Equal keys keep input order in a stable sort; this is about equal elements, not about speed",
     "Stable: merge sort, insertion sort, bubble sort, counting sort and radix sort with careful implementation",
     "Not stable in standard form: quick sort, heap sort and selection sort",
     "Multi-key sorting trick: sort by the least important key first using a stable sort, then by the next key",
     "Stability can be forced by attaching the original index as a tie-breaker, at extra space cost"
    ],
    "code": "// records: (name, marks) already sorted by name\n// A 80, B 70, C 80  -> stable sort by marks:\n// B 70, A 80, C 80   (A stays before C, as in input)\n// an unstable sort might give B 70, C 80, A 80",
    "output": "With a stable sort, A remains before C because both have 80 marks and A came first. The output order of equal keys matches the input order.",
    "exercise": "Sort pairs (city, age) first by age and then stably by city, and check that ages stay ordered inside each city.",
    "mistake": "Calling a sort stable just because it gives sorted output; stability is specifically about the order of equal elements.",
    "interview": {
     "q": "Practice (interview-style): Why does radix sort need a stable sort in each digit pass?",
     "a": "Each pass sorts by one digit while preserving the order created by previous lower-digit passes; without stability that earlier ordering would be destroyed."
    }
   },
   {
    "title": "In-place sorting",
    "definition": "An in-place sorting algorithm rearranges elements inside the original array using only O(1) extra memory, apart from a few variables. Bubble sort, selection sort, insertion sort and heap sort are in-place. Quick sort is usually called in-place even though its recursion stack uses O(log n) average extra space. Merge sort is not in-place in its standard form because merging needs an auxiliary array of size O(n).",
    "points": [
     "In-place means O(1) auxiliary space; the input array itself does not count as extra",
     "In-place: bubble, selection, insertion and heap sort; quick sort except for its call stack",
     "Not in-place: standard merge sort O(n), counting sort O(n + k), radix sort O(n + k)",
     "In-place does not mean stable: heap sort and selection sort are in-place but unstable",
     "Choose in-place sorting when memory is tight, but check the time complexity trade-off"
    ],
    "code": "// selection sort: in-place, O(1) extra space\nfor (int i = 0; i < a.length - 1; i++) {\n  int min = i;\n  for (int j = i + 1; j < a.length; j++)\n    if (a[j] < a[min]) min = j;\n  int t = a[i]; a[i] = a[min]; a[min] = t;  // swap inside array\n}",
    "output": "Sorting [5, 2, 4, 1] gives [1, 2, 4, 5] using only a few variables. Time O(n^2), extra space O(1).",
    "exercise": "Classify bubble sort, merge sort, heap sort and counting sort as in-place or not, with the extra space of each.",
    "mistake": "Saying quick sort uses O(1) space without mentioning recursion stack, or calling merge sort in-place because it sorts the same array eventually.",
    "interview": {
     "q": "Practice (interview-style): Is heap sort stable and in-place?",
     "a": "Heap sort is in-place with O(1) extra space and O(n log n) time, but it is not stable because heap swaps can reorder equal elements."
    }
   }
  ]
 },
 {
  "title": "Module 5: Trees and Heaps",
  "assignment": "Implement a binary search tree with insert, search, delete and all traversals; add a min-heap priority queue for task scheduling and a trie for word suggestions. Test with skewed and balanced inputs and compare heights.",
  "test": [
   {
    "q": "Inorder traversal of a BST gives:",
    "options": [
     "Random order",
     "Sorted order",
     "Reverse order",
     "Level order"
    ],
    "answer": 1
   },
   {
    "q": "Height of a balanced binary tree with n nodes is:",
    "options": [
     "O(n)",
     "O(log n)",
     "O(n^2)",
     "O(1)"
    ],
    "answer": 1
   },
   {
    "q": "A heap property for max-heap means:",
    "options": [
     "Parent <= children",
     "Parent >= children",
     "Left < right always",
     "Tree is sorted"
    ],
    "answer": 1
   }
  ],
  "topics": [
   {
    "title": "Tree terminology",
    "definition": "A tree is a hierarchy of nodes connected by edges, with one root at the top and no cycles, like a family tree or folder structure. Leaves have no children, internal nodes do, and height measures the longest downward path.",
    "points": [
     "Root, parent, child, sibling, leaf, ancestor, descendant, subtree",
     "Depth of node = edges from root; height = longest path to a leaf",
     "Degree = number of children; binary tree degree at most 2",
     "Pseudocode height: if null return -1 else 1+max(height(left),height(right))",
     "n nodes always have n-1 edges in a tree"
    ],
    "code": "public class Main {\n  static class Node{int d;Node l,r;Node(int d){this.d=d;}}\n  static int height(Node n){ return n==null?-1:1+Math.max(height(n.l),height(n.r)); }\n  public static void main(String[] args){\n    Node root=new Node(1); root.l=new Node(2); root.r=new Node(3); root.l.l=new Node(4);\n    System.out.println(\"Height = \"+height(root));\n  }\n}",
    "output": "Dry run: longest path 1-2-4 has 2 edges. Output: Height = 2. Time O(n), space O(height) stack.",
    "exercise": "Count leaves and internal nodes in a given binary tree.",
    "mistake": "Confusing height measured in nodes vs edges; state your convention, as answers differ by one.",
    "interview": {
     "q": "Maximum nodes in a binary tree of height h (edges)?",
     "a": "2^(h+1)-1, achieved by a perfect binary tree where every level is full."
    }
   },
   {
    "title": "Binary trees",
    "definition": "A binary tree node has at most two children, left and right. Special forms are full (0 or 2 children), complete (filled level by level, used in heaps), perfect (all levels full) and skewed (a chain, behaving like a linked list).",
    "points": [
     "Array representation: children of i at 2i+1 and 2i+2, parent at (i-1)/2",
     "Complete trees store efficiently in arrays with no gaps",
     "Pseudocode insert level-order: BFS queue, attach to first node missing a child",
     "Skewed tree operations degrade to O(n)",
     "Space O(n) for nodes or array"
    ],
    "code": "public class Main {\n  public static void main(String[] args){\n    Integer[] tree={1,2,3,4,5,null,7}; // level order\n    for(int i=0;i<tree.length;i++) if(tree[i]!=null)\n      System.out.println(\"Node \"+tree[i]+\" at index \"+i);\n    System.out.println(\"Children of index 1: \"+tree[3]+\" and \"+tree[4]);\n  }\n}",
    "output": "Output lists nodes with indices and children of 2 are 4 and 5. Access by index O(1), space O(n).",
    "exercise": "Build a binary tree from level-order input including nulls, then print its height.",
    "mistake": "Using array representation for a skewed tree, wasting exponential space on nulls.",
    "interview": {
     "q": "Difference between complete and full binary tree?",
     "a": "Full: every node has 0 or 2 children. Complete: all levels full except possibly last, filled left to right."
    }
   },
   {
    "title": "Tree traversals",
    "definition": "Traversal visits every node in a defined order. Preorder (root,left,right) copies a tree, inorder (left,root,right) sorts a BST, postorder (left,right,root) deletes or evaluates expressions, and level order (BFS) goes floor by floor like reading a building level by level.",
    "points": [
     "Pseudocode inorder: inorder(left); print root; inorder(right)",
     "Level order uses a queue; DFS orders use recursion or stack",
     "All traversals O(n) time; stack/queue space O(height) or O(width)",
     "Morris traversal achieves inorder with O(1) extra space",
     "Expression trees: inorder gives infix, postorder gives postfix"
    ],
    "code": "public class Main {\n  static class Node{int d;Node l,r;Node(int d){this.d=d;}}\n  static void inorder(Node n){ if(n==null)return; inorder(n.l); System.out.print(n.d+\" \"); inorder(n.r); }\n  static void preorder(Node n){ if(n==null)return; System.out.print(n.d+\" \"); preorder(n.l); preorder(n.r); }\n  public static void main(String[] args){\n    Node root=new Node(2); root.l=new Node(1); root.r=new Node(3);\n    System.out.print(\"Inorder: \"); inorder(root);\n    System.out.print(\"\\nPreorder: \"); preorder(root);\n  }\n}",
    "output": "Output: Inorder: 1 2 3, Preorder: 2 1 3. Time O(n), stack space O(height).",
    "exercise": "Print level order with each level on a new line, and reconstruct a tree from preorder + inorder.",
    "mistake": "Mixing up order of root visit; remember pre/in/post refers to root position.",
    "interview": {
     "q": "Can you reconstruct a binary tree from preorder alone?",
     "a": "No, generally ambiguous; preorder plus inorder (with distinct values) determines it uniquely."
    }
   },
   {
    "title": "Binary Search Trees",
    "definition": "A binary search tree keeps left subtree values smaller and right subtree values larger than the node, so search discards half the tree at each step like binary search. If insertions arrive sorted, it degenerates into a chain and operations become O(n), which balanced trees fix.",
    "points": [
     "Search/insert/delete average O(log n), worst O(n) skewed",
     "Pseudocode search: if target<node go left, if greater go right",
     "Delete: leaf remove; one child splice; two children replace with inorder successor",
     "Inorder traversal yields sorted order",
     "Space O(n); recursion stack O(height)"
    ],
    "code": "public class Main {\n  static class Node{int d;Node l,r;Node(int d){this.d=d;}}\n  static Node insert(Node n,int v){ if(n==null)return new Node(v);\n    if(v<n.d)n.l=insert(n.l,v); else if(v>n.d)n.r=insert(n.r,v); return n; }\n  static boolean search(Node n,int v){ if(n==null)return false;\n    if(v==n.d)return true; return v<n.d?search(n.l,v):search(n.r,v); }\n  public static void main(String[] args){\n    Node root=null; for(int v:new int[]{50,30,70,20,40}) root=insert(root,v);\n    System.out.println(\"40 present? \"+search(root,40));\n    System.out.println(\"99 present? \"+search(root,99));\n  }\n}",
    "output": "Output: 40 present? true, 99 present? false. Average O(log n) per operation, worst O(n).",
    "exercise": "Implement BST deletion for all three cases and find kth smallest using inorder counting.",
    "mistake": "Inserting sorted data into a plain BST and expecting O(log n); it becomes a linked list.",
    "interview": {
     "q": "How to validate that a binary tree is a BST?",
     "a": "Pass an allowed (min,max) range down recursion; each node must lie inside its range, not just compare with parent."
    }
   },
   {
    "title": "AVL trees",
    "definition": "An AVL tree is a self-balancing BST where heights of left and right subtrees of every node differ by at most one. After insertion or deletion, rotations restore balance, like rebalancing a mobile hanging from strings. This guarantees O(log n) operations always.",
    "points": [
     "Balance factor = height(left)-height(right), must be -1,0,1",
     "Four rotation cases: LL right, RR left, LR left-right, RL right-left",
     "Pseudocode insert: BST insert, update height, rotate if |balance|>1",
     "Search/insert/delete O(log n) worst case; space O(n)",
     "Stricter balance than Red-Black: faster search, more rotations on update"
    ],
    "code": "public class Main {\n  static class Node{int d,h=1;Node l,r;Node(int d){this.d=d;}}\n  static int h(Node n){return n==null?0:n.h;}\n  static Node rightRotate(Node y){Node x=y.l;Node t=x.r;x.r=y;y.l=t;\n    y.h=1+Math.max(h(y.l),h(y.r));x.h=1+Math.max(h(x.l),h(x.r));return x;}\n  public static void main(String[] args){\n    Node root=new Node(30); root.l=new Node(20); root.l.l=new Node(10);\n    root=rightRotate(root); // LL case\n    System.out.println(\"New root = \"+root.d);\n    System.out.println(\"Left = \"+root.l.d+\", Right = \"+root.r.d);\n  }\n}",
    "output": "Dry run: chain 30-20-10 rotates right. Output: New root = 20, Left = 10, Right = 30. Rotation O(1), operations O(log n).",
    "exercise": "Insert 10,20,30,40,50 into an AVL tree on paper, marking each rotation.",
    "mistake": "Updating heights in wrong order after rotation: update the demoted node before the new root.",
    "interview": {
     "q": "Why is AVL height O(log n)?",
     "a": "Balance condition forces node count to grow exponentially with height (Fibonacci-like), so height is logarithmic in n."
    }
   },
   {
    "title": "Red-Black trees",
    "definition": "A Red-Black tree is a balanced BST where each node is coloured red or black under rules that keep the longest root-to-leaf path at most twice the shortest. It balances less strictly than AVL, so updates need fewer rotations, which is why Java TreeMap and many libraries use it.",
    "points": [
     "Rules: root black; red nodes have black children; every root-to-null path has equal black count",
     "Insert as red, then recolour/rotate to fix red-red violations",
     "Pseudocode fix: while parent is red, use uncle colour to decide recolour vs rotate",
     "Operations O(log n) worst case; at most 2 rotations per insert",
     "Space O(n) plus one colour bit per node"
    ],
    "code": "public class Main {\n  public static void main(String[] args){\n    java.util.TreeMap<Integer,String> map=new java.util.TreeMap<>(); // Red-Black inside\n    map.put(30,\"C\"); map.put(10,\"A\"); map.put(20,\"B\");\n    System.out.println(map); // sorted by key\n    System.out.println(\"Floor of 25 = \"+map.floorKey(25));\n  }\n}",
    "output": "Output: {10=A, 20=B, 30=C}, Floor of 25 = 20. Operations O(log n), space O(n).",
    "exercise": "Use TreeMap to find ceiling, floor and keys in a range for a set of exam scores.",
    "mistake": "Trying to implement Red-Black deletion from memory without cases; in interviews explain rules and use TreeMap in code.",
    "interview": {
     "q": "AVL vs Red-Black: which for read-heavy vs write-heavy?",
     "a": "AVL for read-heavy (stricter balance, faster search); Red-Black for write-heavy (fewer rotations)."
    }
   },
   {
    "title": "Heaps",
    "definition": "A heap is a complete binary tree where each parent is greater (max-heap) or smaller (min-heap) than its children, stored neatly in an array. The extreme element sits at the root ready in O(1), like the top card always being the highest. Heaps power priority queues and heap sort.",
    "points": [
     "Children of i: 2i+1, 2i+2; parent: (i-1)/2",
     "Insert: append at end, bubble up O(log n)",
     "Extract root: move last to root, heapify down O(log n)",
     "Pseudocode heapify: swap with larger child until property holds",
     "Build heap from array in O(n); peek O(1)"
    ],
    "code": "public class Main {\n  public static void main(String[] args){\n    java.util.PriorityQueue<Integer> minHeap=new java.util.PriorityQueue<>();\n    for(int v:new int[]{5,1,8,3}) minHeap.offer(v);\n    while(!minHeap.isEmpty()) System.out.print(minHeap.poll()+\" \");\n  }\n}",
    "output": "Output: 1 3 5 8, smallest first. Insert/extract O(log n), peek O(1), space O(n).",
    "exercise": "Find the kth largest element in a stream using a min-heap of size k.",
    "mistake": "Assuming a heap array is fully sorted; only the root is guaranteed extreme.",
    "interview": {
     "q": "How to get a max-heap in Java PriorityQueue?",
     "a": "Pass Collections.reverseOrder() comparator; default is a min-heap by natural ordering."
    }
   },
   {
    "title": "Priority queues",
    "definition": "A priority queue removes the most important element first rather than the oldest, like a hospital emergency room treating critical patients before minor ones. It is normally implemented with a heap, giving O(log n) insert and extract.",
    "points": [
     "Offer/poll O(log n), peek O(1)",
     "Custom comparator defines priority, e.g. higher marks first",
     "Pseudocode top-k: keep min-heap of size k, replace root when bigger arrives",
     "Uses: Dijkstra, Huffman coding, scheduling, merging sorted lists",
     "Java PriorityQueue iteration order is not sorted"
    ],
    "code": "public class Main {\n  public static void main(String[] args){\n    java.util.PriorityQueue<String> pq=new java.util.PriorityQueue<>(\n      (a,b)->Integer.compare(b.length(),a.length())); // longest first\n    pq.offer(\"cat\"); pq.offer(\"elephant\"); pq.offer(\"dog\");\n    while(!pq.isEmpty()) System.out.print(pq.poll()+\" \");\n  }\n}",
    "output": "Output: elephant cat dog (cat before dog, equal length order unspecified). Operations O(log n), space O(n).",
    "exercise": "Schedule tasks by priority and deadline using a priority queue of custom objects.",
    "mistake": "Expecting PriorityQueue to be stable for equal priorities; add a sequence number tie-breaker if needed.",
    "interview": {
     "q": "How does Dijkstra use a priority queue?",
     "a": "It repeatedly extracts the unvisited node with smallest tentative distance, giving O((V+E) log V)."
    }
   },
   {
    "title": "Tries",
    "definition": "A trie stores strings character by character in a tree, sharing common prefixes, like a dictionary where all words starting with 'ca' share the same path. Search and prefix queries take time proportional to word length, independent of how many words are stored.",
    "points": [
     "Node: children map/array of size alphabet + isEnd flag",
     "Insert/search/prefix: walk characters, O(L) for length L",
     "Pseudocode insert: for each char, create child if absent; mark end",
     "Space can be large: O(total characters * alphabet) with arrays; use HashMap children",
     "Uses: autocomplete, spell check, IP routing, word games"
    ],
    "code": "public class Main {\n  static class Node{ java.util.Map<Character,Node> ch=new java.util.HashMap<>(); boolean end; }\n  public static void main(String[] args){\n    Node root=new Node();\n    for(String w:new String[]{\"cat\",\"car\",\"dog\"}){\n      Node cur=root;\n      for(char c:w.toCharArray()) cur=cur.ch.computeIfAbsent(c,k->new Node());\n      cur.end=true;\n    }\n    Node cur=root; boolean ok=true;\n    for(char c:\"car\".toCharArray()){ cur=cur.ch.get(c); if(cur==null){ok=false;break;} }\n    System.out.println(\"car present? \"+(ok&&cur.end));\n  }\n}",
    "output": "Output: car present? true. Insert/search O(L), space O(total distinct prefixes).",
    "exercise": "Implement autocomplete: given a prefix, list all stored words with that prefix using DFS.",
    "mistake": "Forgetting the isEnd flag, so prefixes of words are wrongly reported as complete words.",
    "interview": {
     "q": "Trie vs hash set for word lookup?",
     "a": "Hash set is O(L) average too and simpler; trie wins for prefix queries and ordered listing."
    }
   },
   {
    "title": "Segment trees",
    "definition": "A segment tree stores answers for intervals in a binary tree so range queries and point updates both take O(log n). Like a company hierarchy where each manager knows the total of their team, a query combines O(log n) managers instead of asking every employee.",
    "points": [
     "Leaf = array element; internal node combines children (sum/min/max)",
     "Build O(n), query/update O(log n), space O(4n) array",
     "Pseudocode query: if segment inside range return value; if outside return neutral; else combine halves",
     "Lazy propagation extends to range updates in O(log n)",
     "Use when both queries and updates are frequent; prefix sums fail with updates"
    ],
    "code": "public class Main {\n  static int[] seg; static int[] a={1,3,5,7,9};\n  static void build(int node,int l,int r){ if(l==r){seg[node]=a[l];return;}\n    int m=(l+r)/2; build(node*2,l,m); build(node*2+1,m+1,r); seg[node]=seg[node*2]+seg[node*2+1]; }\n  static int query(int node,int l,int r,int ql,int qr){ if(qr<l||r<ql)return 0;\n    if(ql<=l&&r<=qr)return seg[node]; int m=(l+r)/2;\n    return query(node*2,l,m,ql,qr)+query(node*2+1,m+1,r,ql,qr); }\n  public static void main(String[] args){ seg=new int[4*a.length]; build(1,0,a.length-1);\n    System.out.println(\"Sum[1..3] = \"+query(1,0,a.length-1,1,3)); }\n}",
    "output": "Dry run: range 1..3 combines segments 3,5,7. Output: Sum[1..3] = 15. Query O(log n), build O(n), space O(4n).",
    "exercise": "Build a segment tree for range minimum queries with point updates.",
    "mistake": "Using neutral element 0 for minimum queries; neutral for min is infinity, for max is -infinity.",
    "interview": {
     "q": "Segment tree vs Fenwick tree?",
     "a": "Fenwick is simpler and smaller for prefix sums; segment tree handles min/max, range updates with lazy, and more general queries."
    }
   },
   {
    "title": "Fenwick trees",
    "definition": "A Fenwick tree (binary indexed tree) supports prefix sums and point updates in O(log n) with a compact array, using the lowest set bit to jump between responsible ranges. Like accounting ledgers where each page totals a block of entries, a prefix sum adds O(log n) page totals.",
    "points": [
     "Update: i += i & -i while i<=n; prefix query: i -= i & -i while i>0",
     "1-indexed internal array; range sum = prefix(r)-prefix(l-1)",
     "Pseudocode add(i,delta): for(; i<=n; i+=i&-i) bit[i]+=delta",
     "Build O(n), update/query O(log n), space O(n)",
     "Also counts inversions and order statistics with frequencies"
    ],
    "code": "public class Main {\n  static int[] bit; static int n;\n  static void add(int i,int delta){ for(i++; i<=n; i+=i&-i) bit[i]+=delta; }\n  static int prefix(int i){ int s=0; for(i++; i>0; i-=i&-i) s+=bit[i]; return s; }\n  public static void main(String[] args){ int[] a={1,3,5,7}; n=a.length; bit=new int[n+1];\n    for(int i=0;i<n;i++) add(i,a[i]);\n    System.out.println(\"Sum[1..2] = \"+(prefix(2)-prefix(0))); }\n}",
    "output": "Dry run: prefix(2)=1+3+5=9, prefix(0)=1, difference 8. Output: Sum[1..2] = 8. Operations O(log n), space O(n).",
    "exercise": "Count inversions in an array using a Fenwick tree over compressed values.",
    "mistake": "Using 0-indexed loops directly; i & -i is zero at i=0 causing infinite loop.",
    "interview": {
     "q": "What does i & -i give?",
     "a": "The lowest set bit of i, which determines the range length each Fenwick cell is responsible for."
    }
   }
  ]
 },
 {
  "title": "Module 6: Hashing and Graphs",
  "assignment": "Implement a hash map with chaining, then model your city routes as a graph and run BFS, DFS, Dijkstra and Kruskal on it. Compare adjacency list vs matrix memory for sparse and dense graphs.",
  "test": [
   {
    "q": "Average lookup in a good hash table is:",
    "options": [
     "O(n)",
     "O(log n)",
     "O(1)",
     "O(n log n)"
    ],
    "answer": 2
   },
   {
    "q": "BFS uses which structure?",
    "options": [
     "Stack",
     "Queue",
     "Heap",
     "Trie"
    ],
    "answer": 1
   },
   {
    "q": "Dijkstra fails when edges have:",
    "options": [
     "Zero weight",
     "Negative weight",
     "Large weight",
     "Integer weight"
    ],
    "answer": 1
   }
  ],
  "topics": [
   {
    "title": "Hash tables",
    "definition": "A hash table stores key-value pairs in buckets chosen by a hash function, giving average O(1) insert, search and delete. Like a library where a book's code tells you exactly which shelf to check instead of scanning every shelf. Java HashMap is the everyday implementation.",
    "points": [
     "Load factor = entries/buckets; resize (rehash) when it grows, Java default 0.75",
     "Average O(1), worst O(n) if many collisions",
     "Pseudocode put: bucket=hash(key)%size; store in bucket list",
     "Keys need consistent equals and hashCode",
     "No order guarantee; LinkedHashMap keeps insertion order, TreeMap sorts"
    ],
    "code": "public class Main {\n  public static void main(String[] args){\n    java.util.HashMap<String,Integer> marks=new java.util.HashMap<>();\n    marks.put(\"Asha\",90); marks.put(\"Ravi\",75); marks.put(\"Asha\",95);\n    System.out.println(\"Asha = \"+marks.get(\"Asha\"));\n    System.out.println(\"Size = \"+marks.size());\n  }\n}",
    "output": "Output: Asha = 95 (updated, not duplicated), Size = 2. Average O(1) operations, space O(n).",
    "exercise": "Count word frequencies in a paragraph and print the most frequent word.",
    "mistake": "Using a mutable object as key and changing fields used in hashCode, making the entry unfindable.",
    "interview": {
     "q": "Why must equal objects have equal hash codes?",
     "a": "Lookup goes to the bucket chosen by hashCode; if equal keys hashed differently, the stored entry would never be found."
    }
   },
   {
    "title": "Hash functions",
    "definition": "A hash function converts a key into a bucket index, spreading keys evenly like shuffling cards before dealing. Good functions are fast, deterministic and uniform; poor ones cluster keys into few buckets and degrade performance to a linked list scan.",
    "points": [
     "Index = (hash(key) & 0x7fffffff) % tableSize, or bitmask for power-of-two sizes",
     "Java String hash: h = 31*h + c for each character",
     "Pseudocode: hash=0; for char c hash=hash*31+c; return abs(hash)%size",
     "Avalanche effect: small key change gives very different hash",
     "Cryptographic hashes (SHA) are for security, too slow for tables"
    ],
    "code": "public class Main {\n  public static void main(String[] args){\n    String[] keys={\"cat\",\"dog\",\"rat\",\"car\"};\n    int size=7;\n    for(String k:keys){\n      int h=0; for(char c:k.toCharArray()) h=h*31+c;\n      System.out.println(k+\" -> bucket \"+Math.floorMod(h,size));\n    }\n  }\n}",
    "output": "Output shows each key mapped to a bucket 0-6; different keys may share a bucket (collision). Computing hash O(key length).",
    "exercise": "Design a hash for integer keys and test distribution of 100 random keys into 10 buckets.",
    "mistake": "Using key % size with keys that are multiples of size, sending everything to bucket 0.",
    "interview": {
     "q": "What makes a good hash function for a table?",
     "a": "Deterministic, fast, and uniform distribution over buckets for typical keys, minimising collisions."
    }
   },
   {
    "title": "Collision handling",
    "definition": "A collision occurs when two keys land in the same bucket. Chaining stores a list (or tree) per bucket; open addressing probes other slots like finding the next free parking space. Java HashMap uses chaining and converts long chains to red-black trees.",
    "points": [
     "Chaining: bucket holds linked list; search scans that list",
     "Linear probing: try next slot; causes clustering",
     "Quadratic probing and double hashing reduce clustering",
     "Pseudocode linear probe insert: while slot occupied, i=(i+1)%size",
     "Keep load factor moderate to keep probes/chains short; average O(1), worst O(n) or O(log n) with tree bins"
    ],
    "code": "public class Main {\n  public static void main(String[] args){\n    int size=5; String[] table=new String[size];\n    for(String k:new String[]{\"A\",\"F\",\"K\"}){ // hashes collide mod 5 for demo\n      int i=(k.charAt(0))%size;\n      while(table[i]!=null) i=(i+1)%size; // linear probing\n      table[i]=k;\n    }\n    for(int i=0;i<size;i++) System.out.println(i+\": \"+table[i]);\n  }\n}",
    "output": "Output shows colliding keys placed in successive free slots. Average O(1) at low load, space O(table size).",
    "exercise": "Implement chaining with an array of ArrayLists and support put/get for string keys.",
    "mistake": "Deleting from open addressing by simply clearing the slot, which breaks probe chains for other keys; use tombstones.",
    "interview": {
     "q": "Chaining vs open addressing?",
     "a": "Chaining handles high load and deletion easily but uses pointers; open addressing is cache-friendly but sensitive to load factor."
    }
   },
   {
    "title": "Graph representation",
    "definition": "A graph models connections: vertices (cities, users, pages) and edges (roads, friendships, links), directed or undirected, weighted or unweighted. Representation choice decides speed: adjacency list for sparse graphs, matrix for dense graphs and O(1) edge checks.",
    "points": [
     "Adjacency list: each vertex stores neighbours; space O(V+E)",
     "Adjacency matrix: V x V grid; space O(V^2), edge check O(1)",
     "Pseudocode addEdge(u,v): adj[u].add(v); if undirected adj[v].add(u)",
     "Degree = number of incident edges; weighted edges carry cost",
     "Most real graphs (social, road) are sparse, so lists win"
    ],
    "code": "public class Main {\n  public static void main(String[] args){\n    int V=4; java.util.List<java.util.List<Integer>> adj=new java.util.ArrayList<>();\n    for(int i=0;i<V;i++) adj.add(new java.util.ArrayList<>());\n    int[][] edges={{0,1},{0,2},{1,3},{2,3}};\n    for(int[] e:edges){ adj.get(e[0]).add(e[1]); adj.get(e[1]).add(e[0]); }\n    for(int i=0;i<V;i++) System.out.println(i+\" -> \"+adj.get(i));\n  }\n}",
    "output": "Output: 0->[1,2], 1->[0,3], 2->[0,3], 3->[1,2]. Space O(V+E), neighbour iteration proportional to degree.",
    "exercise": "Build a directed graph of course prerequisites and print indegree of each course.",
    "mistake": "Adding only one direction for an undirected edge, making traversal miss connections.",
    "interview": {
     "q": "When is adjacency matrix better?",
     "a": "Dense graphs or when O(1) edge existence checks dominate and V is small enough for V^2 memory."
    }
   },
   {
    "title": "BFS",
    "definition": "Breadth-first search explores a graph level by level using a queue, visiting all neighbours before going deeper, like ripples spreading in a pond. In unweighted graphs, the first time BFS reaches a node is via a shortest path in edges.",
    "points": [
     "Pseudocode: queue start, mark visited; poll, enqueue unvisited neighbours",
     "Time O(V+E), space O(V) for queue and visited",
     "Gives shortest path (edges) and level distances",
     "Uses: social network degrees, web crawling, grid flood fill",
     "Mark visited when enqueueing, not when dequeueing"
    ],
    "code": "public class Main {\n  public static void main(String[] args){\n    java.util.List<java.util.List<Integer>> adj=java.util.List.of(\n      java.util.List.of(1,2),java.util.List.of(0,3),java.util.List.of(0,3),java.util.List.of(1,2));\n    boolean[] vis=new boolean[4]; java.util.Queue<Integer> q=new java.util.ArrayDeque<>();\n    q.offer(0); vis[0]=true;\n    while(!q.isEmpty()){ int u=q.poll(); System.out.print(u+\" \");\n      for(int v:adj.get(u)) if(!vis[v]){vis[v]=true;q.offer(v);} }\n  }\n}",
    "output": "Output: 0 1 2 3 level by level. Time O(V+E), space O(V).",
    "exercise": "Find shortest path in an unweighted grid maze using BFS with parent tracking.",
    "mistake": "Marking visited late, causing the same node to enter the queue many times.",
    "interview": {
     "q": "Why does BFS give shortest paths in unweighted graphs?",
     "a": "Nodes are processed in increasing distance order because the queue is FIFO, so first discovery is via fewest edges."
    }
   },
   {
    "title": "DFS",
    "definition": "Depth-first search dives as deep as possible along one path before backtracking, using recursion or a stack, like exploring a maze by always taking the first turning and retracing dead ends. It underpins cycle detection, topological sort and connected components.",
    "points": [
     "Pseudocode: mark visited; for each neighbour if unvisited dfs(neighbour)",
     "Time O(V+E), space O(V) stack worst case",
     "Iterative version uses explicit stack to avoid recursion depth issues",
     "Timestamps (discovery/finish) classify edges in directed graphs",
     "Uses: maze solving, dependency resolution, articulation points"
    ],
    "code": "public class Main {\n  static java.util.List<java.util.List<Integer>> adj; static boolean[] vis;\n  static void dfs(int u){ vis[u]=true; System.out.print(u+\" \");\n    for(int v:adj.get(u)) if(!vis[v]) dfs(v); }\n  public static void main(String[] args){\n    adj=java.util.List.of(java.util.List.of(1,2),java.util.List.of(0,3),\n      java.util.List.of(0,3),java.util.List.of(1,2));\n    vis=new boolean[4]; dfs(0);\n  }\n}",
    "output": "Output: 0 1 3 2, diving deep first. Time O(V+E), space O(V).",
    "exercise": "Detect a cycle in an undirected graph using DFS with parent tracking.",
    "mistake": "Recursion depth overflow on a long chain graph; switch to iterative stack for very deep graphs.",
    "interview": {
     "q": "BFS vs DFS for finding any path?",
     "a": "Both O(V+E); DFS uses less frontier memory in wide graphs and suits backtracking, BFS guarantees shortest unweighted path."
    }
   },
   {
    "title": "Connected components",
    "definition": "A connected component is a maximal group of vertices reachable from each other, like separate islands with bridges inside each island but none between. Counting components tells you how fragmented a network is; flood fill on grids is the same idea.",
    "points": [
     "Pseudocode: for each unvisited node, BFS/DFS and count++, marking its component",
     "Time O(V+E), space O(V)",
     "Directed version is strongly connected components (Kosaraju/Tarjan)",
     "Grid islands: DFS on land cells in 4 directions",
     "Union-Find also counts components as edges are added"
    ],
    "code": "public class Main {\n  public static void main(String[] args){\n    java.util.List<java.util.List<Integer>> adj=java.util.List.of(\n      java.util.List.of(1),java.util.List.of(0),java.util.List.of(3),\n      java.util.List.of(2),java.util.List.of());\n    boolean[] vis=new boolean[5]; int comp=0;\n    for(int s=0;s<5;s++) if(!vis[s]){ comp++;\n      java.util.ArrayDeque<Integer> st=new java.util.ArrayDeque<>(); st.push(s); vis[s]=true;\n      while(!st.isEmpty()){int u=st.pop(); for(int v:adj.get(u)) if(!vis[v]){vis[v]=true;st.push(v);}} }\n    System.out.println(\"Components = \"+comp);\n  }\n}",
    "output": "Output: Components = 3 ({0,1},{2,3},{4}). Time O(V+E), space O(V).",
    "exercise": "Count islands in a binary grid and find the largest island size.",
    "mistake": "Forgetting isolated vertices: they are components of size one and must be counted.",
    "interview": {
     "q": "How to check if an undirected graph is a tree?",
     "a": "It is connected (one component) and has exactly V-1 edges, equivalently connected and acyclic."
    }
   },
   {
    "title": "Topological sorting",
    "definition": "Topological sort orders tasks so every prerequisite comes before the task that needs it, like dressing: socks before shoes. It exists only for directed acyclic graphs (DAGs); a cycle means impossible dependencies.",
    "points": [
     "Kahn algorithm: repeatedly remove nodes with indegree 0 using a queue",
     "Pseudocode: compute indegrees, queue zeros, output node, reduce neighbours",
     "DFS postorder reversed also gives topological order",
     "Time O(V+E), space O(V); if output size < V, a cycle exists",
     "Uses: build systems, course planning, spreadsheet formulas"
    ],
    "code": "public class Main {\n  public static void main(String[] args){\n    int V=4; java.util.List<java.util.List<Integer>> adj=new java.util.ArrayList<>();\n    for(int i=0;i<V;i++) adj.add(new java.util.ArrayList<>());\n    int[] indeg=new int[V];\n    int[][] edges={{0,1},{0,2},{1,3},{2,3}}; // 0 before 1,2; both before 3\n    for(int[] e:edges){adj.get(e[0]).add(e[1]); indeg[e[1]]++;}\n    java.util.Queue<Integer> q=new java.util.ArrayDeque<>();\n    for(int i=0;i<V;i++) if(indeg[i]==0) q.offer(i);\n    while(!q.isEmpty()){int u=q.poll(); System.out.print(u+\" \");\n      for(int v:adj.get(u)) if(--indeg[v]==0) q.offer(v);}\n  }\n}",
    "output": "Output: 0 1 2 3, a valid order respecting all edges. Time O(V+E), space O(V).",
    "exercise": "Order 6 courses with prerequisites and detect if the plan is impossible.",
    "mistake": "Applying topological sort to a graph with a cycle and trusting partial output.",
    "interview": {
     "q": "How does Kahn algorithm detect a cycle?",
     "a": "If fewer than V nodes are output, remaining nodes all have indegree > 0, meaning they lie on or depend on a cycle."
    }
   },
   {
    "title": "Shortest path algorithms",
    "definition": "Shortest path problems ask for minimum total weight route between vertices, like the cheapest travel plan. The right algorithm depends on weights: BFS for unweighted, Dijkstra for non-negative, Bellman-Ford for negative edges, Floyd-Warshall for all pairs.",
    "points": [
     "Single source: BFS O(V+E), Dijkstra O((V+E) log V), Bellman-Ford O(VE)",
     "All pairs: Floyd-Warshall O(V^3), Johnson for sparse with negatives",
     "Pseudocode relaxation: if dist[u]+w < dist[v], update dist[v]",
     "Negative cycle reachable means no well-defined shortest path",
     "Store parent pointers to reconstruct the actual route"
    ],
    "code": "public class Main {\n  public static void main(String[] args){\n    int V=3; int INF=1_000_000;\n    int[][] d={{0,4,1},{INF,0,2},{INF,INF,0}};\n    for(int k=0;k<V;k++) for(int i=0;i<V;i++) for(int j=0;j<V;j++)\n      d[i][j]=Math.min(d[i][j], d[i][k]+d[k][j]); // Floyd-Warshall\n    System.out.println(\"0 to 1 shortest = \"+d[0][1]);\n  }\n}",
    "output": "Dry run: direct 0->1 is 4, via 2 is 1+2=3. Output: 0 to 1 shortest = 3. Floyd-Warshall O(V^3), space O(V^2).",
    "exercise": "Compute all-pairs shortest paths for 5 cities and print the distance matrix.",
    "mistake": "Running Dijkstra with negative edges, or adding INF + weight causing overflow in Floyd-Warshall.",
    "interview": {
     "q": "Which algorithm for unweighted shortest path and why?",
     "a": "BFS, O(V+E), because levels correspond exactly to edge-count distance."
    }
   },
   {
    "title": "Dijkstra's algorithm",
    "definition": "Dijkstra's algorithm finds the shortest distance from one source to every node in a graph with non-negative edge weights. It repeatedly picks the unvisited node with the smallest known distance and relaxes its outgoing edges, meaning it checks whether going through this node gives neighbours a shorter path. A min-heap makes picking the smallest distance fast. Once a node is taken out of the heap with its smallest distance, that distance is final.",
    "points": [
     "Works only when all edge weights are non-negative; negative edges can break the greedy choice",
     "Relaxation: if dist[u] + w < dist[v], update dist[v] and push v into the heap",
     "With a binary heap the time is O((V + E) log V) and space is O(V + E)",
     "Skip stale heap entries whose stored distance is larger than the current dist value",
     "Used in maps and routing where road lengths or travel times are never negative"
    ],
    "code": "// edges: 0->1 (4), 0->2 (1), 2->1 (2), 1->3 (1), 2->3 (5)\n// dist starts [0, INF, INF, INF]\n// pop 0: dist = [0, 4, 1, INF]\n// pop 2: dist = [0, 3, 1, 6]\n// pop 1: dist = [0, 3, 1, 4]\n// pop 3: done",
    "output": "Shortest distances from node 0 are [0, 3, 1, 4], with path 0 -> 2 -> 1 -> 3 costing 4. Time O((V + E) log V).",
    "exercise": "Run Dijkstra by hand on a 5-node graph where the direct edge from the source is not part of the shortest path.",
    "mistake": "Using Dijkstra on a graph with negative edge weights, or marking a node visited when it is pushed instead of when it is popped with the smallest distance.",
    "interview": {
     "q": "Practice (interview-style): Why does Dijkstra fail with negative edge weights?",
     "a": "A node removed from the heap is assumed final, but a later path through a negative edge could still give it a smaller distance, so the greedy choice is unsafe."
    }
   },
   {
    "title": "Bellman-Ford algorithm",
    "definition": "The Bellman-Ford algorithm finds shortest paths from one source even when some edge weights are negative, as long as no negative cycle is reachable. It relaxes every edge V-1 times, because a shortest simple path uses at most V-1 edges. One extra round of relaxation detects a negative cycle: if any distance still improves, such a cycle exists. It is slower than Dijkstra but more general.",
    "points": [
     "Relax all E edges, repeat V-1 times; after round i, paths using up to i edges are correct",
     "Time is O(V x E) and space is O(V) for distances, plus the edge list",
     "A V-th round that still relaxes an edge proves a reachable negative cycle",
     "Handles negative edges, unlike Dijkstra, but not negative cycles reachable from the source",
     "Used where negative weights appear, such as currency exchange arbitrage detection"
    ],
    "code": "// edges: 0->1 (4), 0->2 (5), 1->2 (-3), 2->3 (2)\n// dist start [0, INF, INF, INF]\n// round 1 relaxations give dist [0, 4, 1, 3]\n// further rounds change nothing",
    "output": "Shortest distances from 0 are [0, 4, 1, 3] using the negative edge 1 -> 2. Time O(V x E); no distance improves in the extra round, so there is no negative cycle.",
    "exercise": "Add an edge 3 -> 1 with weight -5 to the example and show how the extra round detects the negative cycle.",
    "mistake": "Stopping after one pass over the edges, or reporting shortest paths when a negative cycle makes distances decrease forever.",
    "interview": {
     "q": "Practice (interview-style): Why are exactly V-1 relaxation rounds enough?",
     "a": "A shortest path without cycles has at most V-1 edges, and each round extends correct paths by at least one more edge, so V-1 rounds cover every simple path."
    }
   },
   {
    "title": "Minimum spanning trees",
    "definition": "A minimum spanning tree (MST) connects all vertices with minimum total edge weight and no cycles, like laying the cheapest cable network linking every house. An MST of V vertices always has V-1 edges; it is not the same as shortest paths from a source.",
    "points": [
     "Cut property: lightest edge crossing any cut belongs to some MST",
     "Cycle property: heaviest edge on any cycle is in no MST",
     "Pseudocode idea: grow tree by cheapest safe edge (Prim) or sort edges (Kruskal)",
     "Both O(E log V) typical; space O(V+E)",
     "Uses: network design, clustering, approximation for TSP"
    ],
    "code": "public class Main {\n  public static void main(String[] args){\n    int[][] edges={{0,1,1},{0,2,4},{1,2,2},{1,3,5},{2,3,3}};\n    java.util.Arrays.sort(edges,(a,b)->a[2]-b[2]);\n    int[] parent={0,1,2,3};\n    java.util.function.IntUnaryOperator find=new java.util.function.IntUnaryOperator(){\n      public int applyAsInt(int x){ while(parent[x]!=x){parent[x]=parent[parent[x]];x=parent[x];} return x; }};\n    int total=0,used=0;\n    for(int[] e:edges){int ru=find.applyAsInt(e[0]),rv=find.applyAsInt(e[1]);\n      if(ru!=rv){parent[ru]=rv;total+=e[2];used++;}}\n    System.out.println(\"MST weight = \"+total+\", edges = \"+used);\n  }\n}",
    "output": "Dry run: picks weights 1,2,3. Output: MST weight = 6, edges = 3. Kruskal O(E log E), space O(V).",
    "exercise": "Find MST weight for a campus network of 6 buildings and list chosen edges.",
    "mistake": "Confusing MST with shortest path tree; MST minimises total network cost, not distances from a root.",
    "interview": {
     "q": "Is the MST always unique?",
     "a": "Only if all edge weights are distinct; equal weights can allow multiple MSTs with same total weight."
    }
   },
   {
    "title": "Prim's algorithm",
    "definition": "Prim's algorithm builds a minimum spanning tree by growing one tree from a starting node. At each step it adds the cheapest edge that connects a node inside the tree to a node outside it. A min-heap stores candidate edges so the cheapest crossing edge is found quickly. It works on connected, undirected, weighted graphs and suits dense graphs well.",
    "points": [
     "Start anywhere; repeatedly add the minimum-weight edge crossing from the tree to outside",
     "Use a priority queue of edges or of best distance to each outside node, with lazy deletion of stale entries",
     "Time is O(E log V) with a binary heap and space is O(V + E)",
     "The tree always stays connected, unlike Kruskal which grows a forest",
     "If the graph is disconnected, Prim produces a minimum spanning forest by restarting at each component"
    ],
    "code": "// edges: 0-1 (2), 0-2 (3), 1-2 (1), 1-3 (4), 2-3 (5)\n// start {0}: cheapest crossing 0-1 (2) -> tree {0,1}\n// cheapest crossing 1-2 (1) -> tree {0,1,2}\n// cheapest crossing 1-3 (4) -> tree {0,1,2,3}",
    "output": "MST edges are 0-1, 1-2 and 1-3 with total weight 2 + 1 + 4 = 7. Time O(E log V).",
    "exercise": "Run Prim's algorithm starting from a different node on the same graph and confirm the total MST weight is unchanged.",
    "mistake": "Adding the cheapest edge overall even when both ends are already in the tree, which creates a cycle instead of growing the tree.",
    "interview": {
     "q": "Practice (interview-style): Why does adding the cheapest crossing edge keep the tree minimum?",
     "a": "By the cut property, the minimum-weight edge crossing any cut belongs to some minimum spanning tree, and Prim always adds exactly that edge for the cut between tree and rest."
    }
   },
   {
    "title": "Kruskal's algorithm",
    "definition": "Kruskal's algorithm builds a minimum spanning tree by considering edges from cheapest to most expensive and adding an edge only if it does not form a cycle. A disjoint set union structure tracks which nodes are already connected, so cycle checking is almost O(1). The result grows as a forest that gradually merges into one tree. It suits sparse graphs and edge-list input.",
    "points": [
     "Sort all edges by weight: O(E log E), which dominates the total time",
     "Add an edge if find(u) != find(v), then union the two sets; otherwise skip it",
     "Stop after V-1 edges are added for a connected graph",
     "DSU with path compression and union by rank makes each operation almost constant time",
     "On a disconnected graph it naturally produces a minimum spanning forest"
    ],
    "code": "// edges sorted: 1-2 (1), 0-1 (2), 0-2 (3), 1-3 (4), 2-3 (5)\n// take 1-2, take 0-1, skip 0-2 (cycle), take 1-3 -> 3 edges, stop",
    "output": "MST edges are 1-2, 0-1 and 1-3 with total weight 7, the same weight as Prim gives. Time O(E log E), space O(V + E).",
    "exercise": "Run Kruskal on a graph where the two cheapest edges share a node and the third cheapest forms a cycle, and explain the skip.",
    "mistake": "Forgetting to skip cycle-forming edges, or using Kruskal on a directed graph where spanning tree rules differ.",
    "interview": {
     "q": "Practice (interview-style): Prim or Kruskal for a dense graph given as an adjacency matrix?",
     "a": "Prim with a simple array is O(V^2) without a heap, which beats sorting all E edges when E is close to V^2, so Prim is preferred for dense graphs."
    }
   }
  ]
 },
 {
  "title": "Module 7: Algorithmic Problem-Solving Techniques",
  "assignment": "Solve one problem with each technique: backtracking N-Queens (n=8), greedy activity selection, DP coin change, divide and conquer maximum subarray, and bit manipulation single number. Write why the technique fits each problem.",
  "test": [
   {
    "q": "Dynamic programming needs which two properties?",
    "options": [
     "Sorting and hashing",
     "Overlapping subproblems and optimal substructure",
     "Greedy choice only",
     "Randomisation"
    ],
    "answer": 1
   },
   {
    "q": "Backtracking differs from brute force by:",
    "options": [
     "Pruning invalid partial solutions early",
     "Using more memory",
     "Sorting first",
     "Using queues"
    ],
    "answer": 0
   },
   {
    "q": "x & (x-1) does what?",
    "options": [
     "Doubles x",
     "Clears lowest set bit",
     "Sets all bits",
     "Reverses bits"
    ],
    "answer": 1
   }
  ],
  "topics": [
   {
    "title": "Recursion",
    "definition": "Recursion solves a problem through smaller instances of itself until a base case stops the chain. It fits naturally nested structures like trees and folders within folders. Each call gets its own stack frame, so depth costs memory and very deep recursion overflows.",
    "points": [
     "Identify base case, recursive case and progress measure",
     "Pseudocode: solve(n)= if small return answer; combine(solve(smaller))",
     "Recurrence gives time; depth gives stack space",
     "Tail recursion can be converted to a loop",
     "Memoize when subproblems repeat"
    ],
    "code": "public class Main {\n  static int sum(int n){ return n==0?0:n+sum(n-1); }\n  static void printDown(int n){ if(n==0)return; System.out.print(n+\" \"); printDown(n-1); }\n  public static void main(String[] args){\n    System.out.println(\"Sum 1..5 = \"+sum(5));\n    printDown(5);\n  }\n}",
    "output": "Output: Sum 1..5 = 15, then 5 4 3 2 1. Time O(n), stack space O(n).",
    "exercise": "Reverse a string recursively and compute power x^n with fast exponentiation recursion.",
    "mistake": "Missing base case or recursing on same-size input, causing StackOverflowError.",
    "interview": {
     "q": "Recursion vs iteration?",
     "a": "Recursion is clearer for trees/divide-and-conquer but uses stack space; iteration is leaner for simple linear processes."
    }
   },
   {
    "title": "Backtracking",
    "definition": "Backtracking builds a solution step by step, abandoning a partial path as soon as it breaks a rule and trying the next option. Like solving a maze or Sudoku, you pencil a choice, explore, and erase on failure. Pruning is what makes it faster than blind brute force.",
    "points": [
     "Pseudocode: choose, recurse, unchoose (undo state)",
     "Prune early with constraints to cut the search tree",
     "Worst case still exponential, e.g. N-Queens, subsets O(2^n)",
     "State must be restored exactly after each branch",
     "Uses: permutations, subsets, Sudoku, word search, N-Queens"
    ],
    "code": "public class Main {\n  static void subsets(int[] a,int i,java.util.List<Integer> cur){\n    if(i==a.length){System.out.println(cur);return;}\n    cur.add(a[i]); subsets(a,i+1,cur);       // choose\n    cur.remove(cur.size()-1); subsets(a,i+1,cur); // unchoose\n  }\n  public static void main(String[] args){ subsets(new int[]{1,2},0,new java.util.ArrayList<>()); }\n}",
    "output": "Output: [1, 2], [1], [2], []. Time O(2^n), space O(n) recursion depth.",
    "exercise": "Generate all permutations of 'abc' and solve N-Queens for n=4 printing one solution.",
    "mistake": "Forgetting to undo a choice, so later branches see polluted state.",
    "interview": {
     "q": "How is backtracking different from DFS?",
     "a": "Backtracking is DFS on a solution-space tree with constraint pruning and state undo; DFS is generic graph traversal."
    }
   },
   {
    "title": "Greedy algorithms",
    "definition": "A greedy algorithm makes the locally best choice at each step hoping it leads to a global optimum, like always taking the largest coin first for change in standard currency. It works only when the greedy-choice property holds, which must be argued, not assumed.",
    "points": [
     "Sort by finishing time for activity selection: classic greedy proof by exchange",
     "Pseudocode activities: sort by end; take first; take next starting after last end",
     "Usually O(n log n) due to sorting, space O(1) or O(n)",
     "Counterexamples exist: coin systems where greedy fails, 0/1 knapsack",
     "Huffman coding and Prim/Dijkstra are greedy algorithms"
    ],
    "code": "public class Main {\n  public static void main(String[] args){\n    int[][] act={{1,3},{2,4},{3,5},{0,6},{5,7}}; // start,end\n    java.util.Arrays.sort(act,(a,b)->a[1]-b[1]);\n    int count=0,lastEnd=-1;\n    for(int[] a:act) if(a[0]>=lastEnd){count++;lastEnd=a[1];\n      System.out.println(\"Take \"+a[0]+\"-\"+a[1]);}\n    System.out.println(\"Max activities = \"+count);\n  }\n}",
    "output": "Output takes 1-3, 3-5, 5-7. Max activities = 3. Time O(n log n), space O(1) extra.",
    "exercise": "Find minimum coins for amount 36 with denominations 1,2,5,10,20 greedily, then find a coin system where greedy fails.",
    "mistake": "Applying greedy to 0/1 knapsack or general coin change without proof; DP is needed there.",
    "interview": {
     "q": "Why does earliest-finish greedy work for activity selection?",
     "a": "It leaves maximum room for remaining activities; an exchange argument shows any optimal solution can swap in the earliest-finishing activity."
    }
   },
   {
    "title": "Dynamic programming",
    "definition": "Dynamic programming (DP) solves problems with overlapping subproblems by solving each once and storing answers, like writing down intermediate totals instead of re-adding. It needs optimal substructure: an optimal solution built from optimal sub-solutions.",
    "points": [
     "Steps: define state, transition, base cases, order of computation",
     "Pseudocode coin change: dp[x]=1+min(dp[x-coin]) over coins",
     "Time = states * transition cost; space often reducible to one row",
     "Classic: Fibonacci, knapsack, LCS, edit distance, coin change",
     "Draw the table for small input before coding"
    ],
    "code": "public class Main {\n  public static void main(String[] args){\n    int[] coins={1,2,5}; int amount=11;\n    int[] dp=new int[amount+1]; java.util.Arrays.fill(dp,amount+1); dp[0]=0;\n    for(int x=1;x<=amount;x++) for(int c:coins)\n      if(c<=x) dp[x]=Math.min(dp[x],dp[x-c]+1);\n    System.out.println(\"Min coins for 11 = \"+dp[amount]);\n  }\n}",
    "output": "Dry run: 11 = 5+5+1. Output: Min coins for 11 = 3. Time O(amount*coins), space O(amount).",
    "exercise": "Solve 0/1 knapsack for 4 items and print the DP table.",
    "mistake": "Defining state vaguely, e.g. dp[i] without saying exactly what it represents, leading to wrong transitions.",
    "interview": {
     "q": "How do you recognise a DP problem?",
     "a": "Choices with overlapping subproblems and optimal substructure, often phrased as count ways, min/max cost, or can-reach."
    }
   },
   {
    "title": "Memoization",
    "definition": "Memoization is top-down DP: write the natural recursion, cache each result in a map or array, and return cached values instead of recomputing. Naive Fibonacci recomputes exponentially; memoized it is linear, like noting answers in a notebook during an exam practice.",
    "points": [
     "Pseudocode: if cache has n return it; compute; store; return",
     "Only computes states actually reached, unlike tabulation",
     "Recursion depth still costs stack space",
     "Use -1 sentinel only when answers cannot be -1; else use map/Boolean visited",
     "Time = number of states * transition cost"
    ],
    "code": "public class Main {\n  static long[] memo=new long[100];\n  static long fib(int n){ if(n<2)return n;\n    if(memo[n]!=0)return memo[n];\n    return memo[n]=fib(n-1)+fib(n-2); }\n  public static void main(String[] args){ System.out.println(\"fib(50) = \"+fib(50)); }\n}",
    "output": "Output: fib(50) = 12586269025, instant instead of exponential. Time O(n), space O(n).",
    "exercise": "Memoize climbing-stairs counting and grid paths from top-left to bottom-right.",
    "mistake": "Using 0 as 'not computed' sentinel when 0 is a valid answer, causing recomputation or wrong results.",
    "interview": {
     "q": "Memoization vs tabulation?",
     "a": "Memoization is top-down recursion with cache, computing only needed states; tabulation is bottom-up loops filling all states in order."
    }
   },
   {
    "title": "Tabulation",
    "definition": "Tabulation is bottom-up DP: fill a table from smallest subproblems upward so every needed value is ready when used. It avoids recursion overhead and often allows space optimisation to just the previous row or few variables.",
    "points": [
     "Pseudocode fib: dp[0]=0,dp[1]=1; for i 2..n dp[i]=dp[i-1]+dp[i-2]",
     "Order must respect dependencies between states",
     "Space can shrink when transition uses only recent states",
     "Time O(states*transition), space O(states) or less",
     "Easier to reason about iteration order than recursion for some problems"
    ],
    "code": "public class Main {\n  public static void main(String[] args){\n    int n=10; long a=0,b=1; // only previous two values kept\n    for(int i=2;i<=n;i++){ long c=a+b; a=b; b=c; }\n    System.out.println(\"fib(10) = \"+b);\n  }\n}",
    "output": "Dry run sequence reaches 55 at n=10. Output: fib(10) = 55. Time O(n), space O(1) after optimisation.",
    "exercise": "Tabulate longest common subsequence for 'abcde' and 'ace' and print the table.",
    "mistake": "Filling table in an order where a state is used before it is computed, e.g. wrong loop direction in knapsack.",
    "interview": {
     "q": "Why iterate capacity backwards in 0/1 knapsack 1D DP?",
     "a": "To prevent reusing the same item multiple times within one iteration, which would make it unbounded knapsack."
    }
   },
   {
    "title": "Divide and conquer",
    "definition": "Divide and conquer solves a problem by splitting it into smaller subproblems of the same type, solving each recursively, and combining their answers. Merge sort, quick sort and binary search all follow this pattern, though binary search discards one half instead of solving both. The combine step and the number of subproblems decide the total cost, usually written as a recurrence. The method works best when subproblems are independent and combining is cheap.",
    "points": [
     "Three steps: divide the input, conquer each part recursively, combine the partial answers",
     "Merge sort: T(n) = 2T(n/2) + O(n), giving Θ(n log n)",
     "Binary search: T(n) = T(n/2) + O(1), giving Θ(log n) because one half is discarded",
     "Subproblems should be independent; overlapping subproblems call for dynamic programming instead",
     "Recursion depth is usually O(log n) when the size halves, keeping stack space small"
    ],
    "code": "static int binarySearch(int[] a, int lo, int hi, int key) {\n  if (lo > hi) return -1;\n  int mid = lo + (hi - lo) / 2;\n  if (a[mid] == key) return mid;\n  return key < a[mid] ? binarySearch(a, lo, mid - 1, key)\n                      : binarySearch(a, mid + 1, hi, key);\n}",
    "output": "Searching 7 in [1, 3, 5, 7, 9]: mid value 5 is smaller, so search the right half and find 7 at index 3. Time O(log n), stack space O(log n).",
    "exercise": "Write the recurrence for finding both minimum and maximum by divide and conquer and solve it.",
    "mistake": "Splitting the problem but doing O(n) work at every level without reducing total work, or recomputing overlapping subproblems many times.",
    "interview": {
     "q": "Practice (interview-style): How is divide and conquer different from dynamic programming?",
     "a": "Divide and conquer subproblems are independent, while dynamic programming is used when subproblems overlap and their answers should be stored and reused."
    }
   },
   {
    "title": "Branch and bound",
    "definition": "Branch and bound solves optimisation problems by exploring a tree of partial choices, called branches, while keeping a bound on the best answer any branch can still reach. If a branch's bound cannot beat the best complete answer found so far, the whole branch is pruned without exploring it. It is used for problems like the travelling salesman problem, job assignment and 0/1 knapsack when an exact answer is needed. Good bounds and a good first solution make pruning much stronger.",
    "points": [
     "Branch: split the problem by fixing one choice, such as taking or skipping an item",
     "Bound: an optimistic estimate, for example current value plus a fractional-knapsack estimate of the rest",
     "Prune a node when its bound is no better than the best complete answer found",
     "Search order matters: best-first search using a priority queue often finds strong answers early",
     "Worst case is still exponential; pruning helps in practice but gives no polynomial guarantee"
    ],
    "code": "// 0/1 knapsack, capacity 5\n// items (weight, value): A(2,6), B(3,7), C(4,9)\n// branch take A: bound allows B -> value 13, weight 5 (best = 13)\n// branch skip A, take C: value 9, remaining capacity 1\n// bound 9 + small fraction < 13 -> prune this branch",
    "output": "Best value is 13 by taking A and B, and the skip-A branch is pruned by its bound. Worst-case time remains exponential in the number of items.",
    "exercise": "Apply branch and bound by hand to a 4-item knapsack and mark which nodes your bound prunes.",
    "mistake": "Using a bound that is not truly optimistic, which can prune the branch containing the real optimum and give a wrong answer.",
    "interview": {
     "q": "Practice (interview-style): How is branch and bound different from backtracking?",
     "a": "Backtracking prunes branches that violate constraints, while branch and bound prunes branches whose optimistic bound cannot beat the best solution found so far in an optimisation problem."
    }
   },
   {
    "title": "Bit manipulation",
    "definition": "Bit manipulation works directly on binary digits using AND, OR, XOR, NOT and shifts, giving very fast tricks for sets, parity and powers of two. XOR cancels pairs, so the single unpaired number in an array reveals itself, like identical twins leaving the room.",
    "points": [
     "x&1 checks odd; x&(x-1) clears lowest set bit; x&(x-1)==0 means power of two",
     "XOR: a^a=0, a^0=a; shift left multiplies by 2, right divides",
     "Pseudocode single number: ans=0; for x ans^=x",
     "Bitmask DP represents subsets in O(2^n) states",
     "Mind sign bit and overflow; use long for large shifts"
    ],
    "code": "public class Main {\n  public static void main(String[] args){\n    int[] a={4,1,2,1,2}; int ans=0;\n    for(int x:a) ans^=x;\n    System.out.println(\"Single number = \"+ans);\n    int n=12; System.out.println(\"Set bits in 12 = \"+Integer.bitCount(n));\n  }\n}",
    "output": "Dry run: pairs cancel by XOR leaving 4. Output: Single number = 4, Set bits in 12 = 2 (1100). Time O(n), space O(1).",
    "exercise": "Check power of two, swap two numbers with XOR, and count set bits without library help.",
    "mistake": "Shifting by 32 or more on int, or using signed right shift >> when unsigned >>> was intended.",
    "interview": {
     "q": "How to check if the ith bit is set?",
     "a": "(n >> i) & 1 == 1, or (n & (1 << i)) != 0."
    }
   },
   {
    "title": "String matching algorithms",
    "definition": "String matching finds a pattern inside a text. Naive checking is O(n*m); KMP precomputes longest prefix-suffix (LPS) so the text pointer never moves back, giving O(n+m). Rabin-Karp uses rolling hash to compare windows quickly, like checking fingerprints instead of full faces.",
    "points": [
     "KMP pseudocode: build LPS of pattern; scan text, on mismatch fall back via LPS",
     "Rabin-Karp: rolling hash window, verify on hash match to avoid false positives",
     "Z-algorithm and Boyer-Moore are other linear/sublinear options",
     "Java indexOf is highly optimised; implement KMP for learning/interviews",
     "Space O(m) for LPS"
    ],
    "code": "public class Main {\n  public static void main(String[] args){\n    String text=\"ababcabcab\", pat=\"abcab\";\n    int[] lps=new int[pat.length()];\n    for(int i=1,len=0;i<pat.length();){\n      if(pat.charAt(i)==pat.charAt(len)) lps[i++]=++len;\n      else if(len>0) len=lps[len-1]; else lps[i++]=0; }\n    int i=0,j=0,found=-1;\n    while(i<text.length()){\n      if(text.charAt(i)==pat.charAt(j)){i++;j++; if(j==pat.length()){found=i-j;break;}}\n      else if(j>0) j=lps[j-1]; else i++; }\n    System.out.println(\"Pattern at index \"+found);\n  }\n}",
    "output": "Output: Pattern at index 2. KMP time O(n+m), space O(m).",
    "exercise": "Find all occurrences of a pattern in text with KMP, including overlapping matches.",
    "mistake": "Restarting pattern from zero on every mismatch without LPS fallback, degenerating to naive O(n*m) on repetitive text.",
    "interview": {
     "q": "What does LPS array store in KMP?",
     "a": "For each prefix of pattern, length of longest proper prefix that is also a suffix, used to skip rechecking characters."
    }
   }
  ]
 },
 {
  "title": "Module 8: Advanced DSA and Algorithm Analysis",
  "assignment": "Implement DSU with path compression, find bridges in a small network, and write a one-page analysis classifying five problems into P, NP, NP-hard or NP-complete with justification. Add amortized analysis of a dynamic array you implement.",
  "test": [
   {
    "q": "DSU find with path compression is almost:",
    "options": [
     "O(n)",
     "O(log n)",
     "O(alpha(n)) near constant",
     "O(n^2)"
    ],
    "answer": 2
   },
   {
    "q": "If P = NP were proved, then:",
    "options": [
     "NP-complete problems become polynomial",
     "Sorting becomes O(1)",
     "Graphs disappear",
     "Nothing changes"
    ],
    "answer": 0
   },
   {
    "q": "Amortized cost of ArrayList add is:",
    "options": [
     "O(n)",
     "O(1)",
     "O(log n)",
     "O(n^2)"
    ],
    "answer": 1
   }
  ],
  "topics": [
   {
    "title": "Disjoint Set Union",
    "definition": "Disjoint Set Union (Union-Find) maintains groups of elements and answers 'are these connected?' while merging groups, like tracking friend circles that keep merging. Path compression and union by rank make operations almost constant time.",
    "points": [
     "Find returns group representative; union merges two groups",
     "Pseudocode find(x): if parent[x]!=x parent[x]=find(parent[x]); return parent[x]",
     "Union by size/rank keeps trees shallow",
     "Amortized O(alpha(n)), inverse Ackermann, practically constant",
     "Uses: Kruskal MST, dynamic connectivity, image segmentation"
    ],
    "code": "public class Main {\n  static int[] parent={0,1,2,3,4};\n  static int find(int x){ if(parent[x]!=x) parent[x]=find(parent[x]); return parent[x]; }\n  static void union(int a,int b){ parent[find(a)]=find(b); }\n  public static void main(String[] args){ union(0,1); union(1,2); union(3,4);\n    System.out.println(\"0 and 2 connected? \"+(find(0)==find(2)));\n    System.out.println(\"0 and 3 connected? \"+(find(0)==find(3))); }\n}",
    "output": "Output: 0 and 2 connected? true, 0 and 3 connected? false. Amortized near O(1) per operation, space O(n).",
    "exercise": "Count connected components after each edge addition in a stream using DSU.",
    "mistake": "Forgetting path compression or union by rank in skewed unions, degrading find to O(n).",
    "interview": {
     "q": "Why is DSU used in Kruskal algorithm?",
     "a": "It tests in near-constant time whether an edge connects different components or would form a cycle."
    }
   },
   {
    "title": "Advanced graph algorithms",
    "definition": "Advanced graph algorithms extend BFS/DFS/Dijkstra ideas: A* search with heuristics for maps, Johnson for all-pairs with negative edges, Floyd-Warshall, bipartite matching, Eulerian paths and 0-1 BFS for edges of weight 0 or 1 using a deque.",
    "points": [
     "0-1 BFS: push front for 0-edge, back for 1-edge, O(V+E)",
     "A*: priority = dist + heuristic estimate; admissible heuristic keeps optimality",
     "Pseudocode 0-1 BFS relax: if better, addFirst/addLast by weight",
     "Bipartite check: 2-colour with BFS; odd cycle means not bipartite",
     "Choose by weight structure: unweighted, 0/1, non-negative, negative, all-pairs"
    ],
    "code": "public class Main {\n  public static void main(String[] args){\n    int V=4; java.util.List<int[]>[] adj=new java.util.ArrayList[V];\n    for(int i=0;i<V;i++) adj[i]=new java.util.ArrayList<>();\n    int[][] edges={{0,1,0},{0,2,1},{1,2,0},{1,3,1},{2,3,0}};\n    for(int[] e:edges){adj[e[0]].add(new int[]{e[1],e[2]});adj[e[1]].add(new int[]{e[0],e[2]});}\n    int[] dist=new int[V]; java.util.Arrays.fill(dist,999); dist[0]=0;\n    java.util.ArrayDeque<Integer> dq=new java.util.ArrayDeque<>(); dq.offer(0);\n    while(!dq.isEmpty()){int u=dq.pollFirst();\n      for(int[] e:adj[u]) if(dist[u]+e[1]<dist[e[0]]){dist[e[0]]=dist[u]+e[1];\n        if(e[1]==0)dq.offerFirst(e[0]); else dq.offerLast(e[0]);}}\n    System.out.println(java.util.Arrays.toString(dist));\n  }\n}",
    "output": "Output: [0, 0, 0, 0] via zero edges 0-1-2-3. 0-1 BFS time O(V+E), space O(V).",
    "exercise": "Check if a graph is bipartite and find an Eulerian path in a small graph.",
    "mistake": "Using plain BFS on weighted graphs or Dijkstra where 0-1 BFS is simpler and faster.",
    "interview": {
     "q": "When does A* beat Dijkstra?",
     "a": "When a good admissible heuristic focuses search toward the goal, expanding far fewer nodes, common in maps and games."
    }
   },
   {
    "title": "Network flow basics",
    "definition": "Network flow models sending maximum flow from source to sink through edges with capacities, like water through pipes. Max-flow min-cut theorem says maximum flow equals minimum cut capacity. Ford-Fulkerson augments along paths in residual graph; Edmonds-Karp uses BFS for polynomial guarantee.",
    "points": [
     "Residual graph keeps reverse edges to undo flow decisions",
     "Pseudocode: while augmenting path exists in residual, push bottleneck flow",
     "Edmonds-Karp O(VE^2); Dinic faster in practice",
     "Uses: bipartite matching, project selection, traffic, circulation",
     "Integer capacities give integer max flow"
    ],
    "code": "public class Main {\n  public static void main(String[] args){\n    // source 0 ->1 cap10, 0->2 cap5, 1->3 cap8, 2->3 cap10, 1->2 cap3 ; sink 3\n    int[][] cap={{0,10,5,0},{0,0,3,8},{0,0,0,10},{0,0,0,0}};\n    int flow=0;\n    while(true){ int[] parent=new int[4]; java.util.Arrays.fill(parent,-1); parent[0]=0;\n      java.util.Queue<Integer> q=new java.util.ArrayDeque<>(); q.offer(0);\n      while(!q.isEmpty()&&parent[3]==-1){int u=q.poll();\n        for(int v=0;v<4;v++) if(parent[v]==-1&&cap[u][v]>0){parent[v]=u;q.offer(v);}}\n      if(parent[3]==-1) break;\n      int aug=Integer.MAX_VALUE;\n      for(int v=3;v!=0;v=parent[v]) aug=Math.min(aug,cap[parent[v]][v]);\n      for(int v=3;v!=0;v=parent[v]){cap[parent[v]][v]-=aug;cap[v][parent[v]]+=aug;}\n      flow+=aug; }\n    System.out.println(\"Max flow = \"+flow);\n  }\n}",
    "output": "Dry run augments 8 via 1, then 5 via 2, then 2 via 1-2. Output: Max flow = 15. Edmonds-Karp O(VE^2), space O(V^2) here.",
    "exercise": "Model bipartite matching of students to projects as max flow and solve a small case.",
    "mistake": "Forgetting reverse residual edges, which prevents correcting earlier greedy flow choices.",
    "interview": {
     "q": "State max-flow min-cut theorem.",
     "a": "Maximum source-sink flow value equals minimum total capacity of edges whose removal disconnects source from sink."
    }
   },
   {
    "title": "Strongly connected components",
    "definition": "In a directed graph, a strongly connected component (SCC) is a maximal set where every node reaches every other, like a group of one-way streets where you can still loop back to any start. Kosaraju uses two DFS passes; Tarjan uses one pass with lowlink values.",
    "points": [
     "Kosaraju pseudocode: DFS order on G, then DFS on reversed G in reverse finish order",
     "Tarjan: discovery time + lowlink; root of SCC when low==disc",
     "Time O(V+E), space O(V+E) for reversed graph in Kosaraju",
     "Condensing SCCs gives a DAG of components",
     "Uses: dependency cycles, social communities, 2-SAT"
    ],
    "code": "public class Main {\n  static java.util.List<java.util.List<Integer>> adj,radj; static boolean[] vis;\n  static java.util.ArrayDeque<Integer> order=new java.util.ArrayDeque<>();\n  static void dfs1(int u){vis[u]=true;for(int v:adj.get(u))if(!vis[v])dfs1(v);order.push(u);}\n  static void dfs2(int u,java.util.List<Integer> comp){vis[u]=true;comp.add(u);for(int v:radj.get(u))if(!vis[v])dfs2(v,comp);}\n  public static void main(String[] args){\n    adj=java.util.List.of(java.util.List.of(1),java.util.List.of(2),java.util.List.of(0,3),java.util.List.of());\n    radj=new java.util.ArrayList<>(); for(int i=0;i<4;i++)radj.add(new java.util.ArrayList<>());\n    for(int u=0;u<4;u++)for(int v:adj.get(u))radj.get(v).add(u);\n    vis=new boolean[4]; for(int i=0;i<4;i++)if(!vis[i])dfs1(i);\n    java.util.Arrays.fill(vis,false);\n    while(!order.isEmpty()){int u=order.pop();if(!vis[u]){java.util.List<Integer> c=new java.util.ArrayList<>();dfs2(u,c);System.out.println(\"SCC \"+c);}}\n  }\n}",
    "output": "Output: SCC [0, 1, 2] (order may vary) and SCC [3]. Time O(V+E), space O(V+E).",
    "exercise": "Find SCCs in a course dependency graph and identify cyclic dependency groups.",
    "mistake": "Running Kosaraju second pass on original graph instead of reversed graph.",
    "interview": {
     "q": "How does SCC help solve 2-SAT?",
     "a": "Formula is unsatisfiable iff some variable and its negation lie in same SCC of implication graph."
    }
   },
   {
    "title": "Bridges in a graph",
    "definition": "A bridge is an edge whose removal increases the number of connected components of an undirected graph. In simple words, it is a road whose closure disconnects some place completely. Bridges are found with one DFS that records discovery time disc and the lowest discovery time reachable, called low. An edge u-v, where v is a DFS child of u, is a bridge when low[v] is greater than disc[u].",
    "points": [
     "disc[u] is the time DFS first visits u; low[u] is the smallest disc reachable from u using tree edges and one back edge",
     "Edge u-v is a bridge if low[v] > disc[u], meaning v's side has no back edge to u or above",
     "Time is O(V + E) with adjacency lists and space is O(V + E)",
     "Edges inside a cycle are never bridges because the cycle gives an alternate route",
     "Applications: finding critical links in networks and roads whose failure splits a region"
    ],
    "code": "// graph: 0-1, 1-2, 2-0 (triangle), 2-3\n// DFS from 0: disc = [0,1,2,3]\n// low[3] = 3 > disc[2] = 2  -> edge 2-3 is a bridge\n// triangle edges have back edges, so none is a bridge",
    "output": "The only bridge is 2-3; removing it isolates node 3. Time O(V + E), space O(V + E).",
    "exercise": "Find all bridges in a square cycle with one diagonal and one tail edge attached to a corner.",
    "mistake": "Treating a back edge to the parent as a real back edge; the parent edge must be excluded when updating low, or no bridge is ever reported.",
    "interview": {
     "q": "Practice (interview-style): What condition makes DFS tree edge u-v a bridge?",
     "a": "low[v] > disc[u]: the subtree of v cannot reach u or any ancestor of u except through the edge u-v itself."
    }
   },
   {
    "title": "Articulation points",
    "definition": "An articulation point, also called a cut vertex, is a node whose removal increases the number of connected components. It is a junction whose failure splits the network into separate parts. One DFS with disc and low values finds all such nodes. A non-root node u is an articulation point if it has a child v with low[v] >= disc[u], and the DFS root is one if it has more than one DFS child.",
    "points": [
     "Non-root rule: u is a cut vertex if some child v has low[v] >= disc[u]",
     "Root rule: the DFS root is a cut vertex only if it has at least two DFS children",
     "Note the greater-than-or-equal here, versus strictly greater for bridges",
     "Time is O(V + E) and space is O(V + E) using adjacency lists",
     "A leaf node is never an articulation point because removing it disconnects nothing else"
    ],
    "code": "// graph: 0-1, 1-2, 2-0 (triangle), 2-3, 3-4\n// removing 2 separates {0,1} from {3,4} -> articulation\n// removing 3 separates 4 -> articulation\n// removing 0, 1 or 4 keeps the rest connected",
    "output": "Articulation points are 2 and 3. Time O(V + E), space O(V + E).",
    "exercise": "Find articulation points in two triangles sharing exactly one common node, and explain why that node qualifies.",
    "mistake": "Applying the non-root rule to the DFS root, or using the bridge condition with strict greater-than for cut vertices.",
    "interview": {
     "q": "Practice (interview-style): Why is the root rule different for articulation points?",
     "a": "The root has no ancestors, so the low condition cannot apply; it separates the graph exactly when DFS reaches separate subtrees through different children."
    }
   },
   {
    "title": "Advanced dynamic programming",
    "definition": "Advanced DP includes DP on trees, bitmask DP for subsets, digit DP, DP with monotonic queue optimisation and interval DP. The core skill stays state design: what information must be remembered so future decisions are independent of the past.",
    "points": [
     "Bitmask DP: dp[mask][i] for TSP, O(n^2 2^n)",
     "Tree DP: DFS returns values combining children, e.g. tree diameter, house robber on tree",
     "Pseudocode TSP: dp[mask][last]=min over prev dp[mask without last][prev]+cost",
     "Interval DP: dp[l][r] over increasing length, e.g. matrix chain",
     "Optimisations: prefix sums, monotonic deque, divide and conquer DP optimisation"
    ],
    "code": "public class Main {\n  public static void main(String[] args){\n    int[][] cost={{0,10,15},{10,0,20},{15,20,0}}; int n=3;\n    int[][] dp=new int[1<<n][n];\n    for(int[] row:dp) java.util.Arrays.fill(row,1_000_000);\n    dp[1][0]=0;\n    for(int mask=0;mask<(1<<n);mask++) for(int last=0;last<n;last++){\n      if(dp[mask][last]>=1_000_000) continue;\n      for(int nxt=0;nxt<n;nxt++) if((mask&(1<<nxt))==0)\n        dp[mask|(1<<nxt)][nxt]=Math.min(dp[mask|(1<<nxt)][nxt],dp[mask][last]+cost[last][nxt]); }\n    int ans=Integer.MAX_VALUE; int full=(1<<n)-1;\n    for(int last=1;last<n;last++) ans=Math.min(ans,dp[full][last]+cost[last][0]);\n    System.out.println(\"TSP tour = \"+ans);\n  }\n}",
    "output": "Output: TSP tour = 45. Bitmask DP time O(n^2 2^n), space O(n 2^n).",
    "exercise": "Solve assignment problem with bitmask DP for 4 workers and 4 jobs.",
    "mistake": "State missing a needed dimension, e.g. forgetting last city in TSP, making transitions impossible to define correctly.",
    "interview": {
     "q": "When is bitmask DP feasible?",
     "a": "When n is about 20 or less, since 2^n states must fit time and memory."
    }
   },
   {
    "title": "Computational complexity",
    "definition": "Computational complexity studies resources needed to solve problems as input grows, classifying problems by difficulty. It explains why some problems scale to millions of inputs while others choke at thirty, guiding algorithm choice and expectations.",
    "points": [
     "Time/space complexity as functions of input size",
     "Polynomial O(n^k) considered tractable; exponential generally intractable",
     "Pseudocode analysis: count dominant operations in terms of n",
     "Reductions transfer hardness between problems",
     "Input size is bits needed to encode input, important for numeric algorithms"
    ],
    "code": "public class Main {\n  public static void main(String[] args){\n    for(int n:new int[]{10,20,30}){\n      System.out.println(\"n=\"+n+\" n^2=\"+(n*n)+\" 2^n=\"+(1L<<n));\n    }\n  }\n}",
    "output": "Output shows n^2 grows 100,400,900 while 2^n explodes to about 1,073,741,824 at n=30. Illustrates polynomial vs exponential.",
    "exercise": "Estimate runtime growth for O(n^3) and O(2^n) when n doubles from 20 to 40.",
    "mistake": "Calling an algorithm efficient just because it is fast on tiny test inputs.",
    "interview": {
     "q": "Why is input size measured in bits?",
     "a": "A number N needs log N bits; an O(N) algorithm is exponential in input size, called pseudo-polynomial."
    }
   },
   {
    "title": "P NP NP-hard NP-complete",
    "definition": "P contains problems solvable in polynomial time. NP contains problems whose solutions can be verified in polynomial time. NP-complete problems are the hardest in NP; NP-hard are at least as hard but may not be in NP. Whether P equals NP is the famous open question.",
    "points": [
     "P: sorting, shortest path, MST",
     "NP-complete: SAT, TSP decision, knapsack decision, graph colouring",
     "Pseudocode verify TSP tour: check permutation and sum <= K in O(n)",
     "If any NP-complete problem gets polynomial algorithm, P=NP",
     "Practical approach: approximation, heuristics, meet-in-the-middle, constraints exploitation"
    ],
    "code": "public class Main {\n  public static void main(String[] args){\n    int[][] cost={{0,10,15},{10,0,20},{15,20,0}};\n    int[] tour={0,1,2,0}; int sum=0;\n    for(int i=0;i<tour.length-1;i++) sum+=cost[tour[i]][tour[i+1]];\n    System.out.println(\"Tour cost \"+sum+\", within 50? \"+(sum<=50));\n  }\n}",
    "output": "Output: Tour cost 45, within 50? true. Verification O(n) shows TSP decision is in NP; finding best tour is NP-hard.",
    "exercise": "Classify: sorting, subset sum, halting problem, shortest path, chess outcome. Justify each.",
    "mistake": "Saying NP means 'not polynomial' or NP-hard means 'in NP'; NP is nondeterministic polynomial verification.",
    "interview": {
     "q": "What is a polynomial-time reduction?",
     "a": "Transforming problem A into B in polynomial time so solving B solves A; used to prove NP-completeness."
    }
   },
   {
    "title": "Amortized analysis",
    "definition": "Amortized analysis averages cost over a sequence of operations, showing occasional expensive steps are paid for by many cheap ones. ArrayList doubling occasionally copies everything, yet average append is O(1), like saving small amounts regularly for a rare big expense.",
    "points": [
     "Methods: aggregate, accounting (credits), potential function",
     "Pseudocode dynamic array: if full, double capacity and copy",
     "Total copying for n appends is O(n), so amortized O(1) each",
     "Stack with multipop and binary counter increment are classic examples",
     "Amortized differs from average case: guarantee over any sequence"
    ],
    "code": "public class Main {\n  public static void main(String[] args){\n    java.util.ArrayList<Integer> list=new java.util.ArrayList<>();\n    long start=System.nanoTime();\n    for(int i=0;i<100000;i++) list.add(i);\n    System.out.println(\"Size = \"+list.size());\n    System.out.println(\"Last = \"+list.get(list.size()-1));\n  }\n}",
    "output": "Output: Size = 100000, Last = 99999, quickly despite periodic resizing. Amortized O(1) per add, space O(n).",
    "exercise": "Implement your own dynamic array with doubling and count total copy operations for 100 inserts.",
    "mistake": "Claiming every single add is O(1) worst case; resizing add is O(n), only amortized O(1).",
    "interview": {
     "q": "Amortized vs average-case analysis?",
     "a": "Amortized bounds total cost over any sequence of operations; average case assumes a probability distribution over inputs."
    }
   }
  ]
 },
 {
  "title": "Module 9: Placement and Interview Preparation",
  "assignment": "Run a 14-day sprint: daily 3 problems (1 easy, 1 medium, 1 pattern revision), two timed mock tests per week, and a mistake notebook. End with a full mock interview recorded and reviewed against a checklist: clarification, approach, complexity, code, tests.",
  "test": [
   {
    "q": "First step when given an interview problem should be:",
    "options": [
     "Start coding immediately",
     "Clarify input, output and constraints",
     "Ask for hint",
     "Write brute force silently"
    ],
    "answer": 1
   },
   {
    "q": "Which pattern fits 'longest substring without repeating characters'?",
    "options": [
     "Binary search",
     "Sliding window",
     "Union-Find",
     "Greedy"
    ],
    "answer": 1
   },
   {
    "q": "After coding in an interview you should:",
    "options": [
     "Stop talking",
     "Dry-run with examples and edge cases",
     "Delete code",
     "Ask salary"
    ],
    "answer": 1
   }
  ],
  "topics": [
   {
    "title": "Easy medium hard problems",
    "definition": "Plan: build a ladder, not a pile. Easy problems teach syntax fluency and basic patterns in 10-15 minutes each; medium problems combine two ideas and are the core of placements; hard problems train optimisation and are attempted after mediums feel routine. Track accuracy and time per level weekly and promote yourself only when the current level is consistent, like increasing weights in training.",
    "points": [
     "Pattern map easy: arrays, strings, hash map, two pointers basics",
     "Medium: sliding window, BFS/DFS, DP 1D, binary search on answer",
     "Hard: advanced DP, graph algorithms, segment tree, complex backtracking",
     "Pseudocode session: warm-up easy, main mediums, one hard attempt with editorial review",
     "Complexity goal: state time/space for every solution before checking editorial"
    ],
    "code": "public class Main {\n  // Starter set: solve in order, 15/30/45 minutes\n  // Easy: Two Sum | Medium: Longest Substring | Hard: Median of Two Sorted Arrays\n  static int[] twoSum(int[] a,int target){\n    java.util.Map<Integer,Integer> seen=new java.util.HashMap<>();\n    for(int i=0;i<a.length;i++){\n      if(seen.containsKey(target-a[i])) return new int[]{seen.get(target-a[i]),i};\n      seen.put(a[i],i);\n    }\n    return new int[]{-1,-1};\n  }\n  public static void main(String[] args){\n    System.out.println(java.util.Arrays.toString(twoSum(new int[]{2,7,11,15},9)));\n  }\n}",
    "output": "Output: [0, 1]. Hash-map two sum time O(n), space O(n); use it as the easy-level benchmark solution.",
    "exercise": "Timed steps: Day 1-2 solve 6 easy in 15 min each; Day 3-5 solve 6 medium in 30 min; Day 6 attempt 1 hard for 45 min then study editorial; Day 7 redo all failed problems closed-book.",
    "mistake": "Only solving easy problems for comfort, or jumping to hard problems and copying editorials without building medium-level fluency.",
    "interview": {
     "q": "How many problems should I solve for placements?",
     "a": "Quality over count: roughly 150-250 well-understood problems across patterns, each redone after a gap, beats 500 copied solutions."
    }
   },
   {
    "title": "LeetCode-style questions",
    "definition": "Plan: treat each LeetCode-style question as an interview simulation. Read constraints to guess target complexity, name the pattern aloud, code clean Java with meaningful names, then test edge cases before submitting. Maintain a sheet with problem, pattern, key trick, complexity and date to redo, because revision of tricks is what transfers to unseen questions.",
    "points": [
     "Constraint clues: n<=20 suggests exponential/bitmask, n=10^5 needs O(n log n), n=10^6 needs O(n)",
     "Pattern first, code second: hashing, window, pointers, BFS, DP",
     "Pseudocode template: clarify -> brute force -> optimise -> code -> test",
     "Write helper methods instead of one giant main",
     "Complexity: mention both time and space in submission notes"
    ],
    "code": "public class Main {\n  // Problem: move zeroes to end keeping order, in place\n  public static void main(String[] args){\n    int[] a={0,1,0,3,12}; int insert=0;\n    for(int x:a) if(x!=0) a[insert++]=x;\n    while(insert<a.length) a[insert++]=0;\n    System.out.println(java.util.Arrays.toString(a));\n  }\n}",
    "output": "Output: [1, 3, 12, 0, 0]. Time O(n), space O(1); a classic easy-medium in-place pattern.",
    "exercise": "Timed steps: pick 5 unseen problems, 25 minutes each with a visible timer; no editorial until timer ends; then 10 minutes reviewing and logging the trick.",
    "mistake": "Reading editorial after 2 minutes of struggle, which builds recognition of solutions but not problem-solving ability.",
    "interview": {
     "q": "What do constraints n=10^5 usually imply?",
     "a": "Solution around O(n log n) or O(n); O(n^2) will time out, so look for hashing, sorting, window or heap patterns."
    }
   },
   {
    "title": "Coding interview patterns",
    "definition": "Plan: master about fifteen reusable patterns and learn their trigger phrases. 'Subarray with condition' hints sliding window or prefix sums, 'kth largest' hints heap, 'all combinations' hints backtracking, 'shortest in grid' hints BFS, 'intervals' hints sorting plus greedy or sweep line. Pattern recognition is the real interview skill.",
    "points": [
     "Core patterns: two pointers, sliding window, fast/slow, merge intervals, cyclic sort",
     "Search patterns: binary search, BFS, DFS, topological sort, union-find",
     "Optimisation: DP, greedy, heap top-k, monotonic stack",
     "Pseudocode drill: read problem, write pattern name and why in one line before coding",
     "Complexity target known per pattern, e.g. window O(n), heap top-k O(n log k)"
    ],
    "code": "public class Main {\n  // Pattern: merge intervals (sort by start, sweep)\n  public static void main(String[] args){\n    int[][] in={{1,3},{2,6},{8,10},{15,18}};\n    java.util.Arrays.sort(in,(a,b)->a[0]-b[0]);\n    java.util.List<int[]> out=new java.util.ArrayList<>();\n    for(int[] cur:in){\n      if(out.isEmpty()||cur[0]>out.get(out.size()-1)[1]) out.add(cur.clone());\n      else out.get(out.size()-1)[1]=Math.max(out.get(out.size()-1)[1],cur[1]);\n    }\n    for(int[] x:out) System.out.print(java.util.Arrays.toString(x)+\" \");\n  }\n}",
    "output": "Output: [1, 6] [8, 10] [15, 18]. Time O(n log n) for sort, space O(n).",
    "exercise": "Timed steps: 20 problem statements, 2 minutes each to only name pattern and complexity; then solve the 5 you misclassified, 25 minutes each.",
    "mistake": "Memorising solutions problem-by-problem instead of learning trigger phrases that identify patterns in new problems.",
    "interview": {
     "q": "Which pattern for 'minimum window substring' and why?",
     "a": "Variable sliding window with frequency counts: expand to satisfy, shrink to minimise, O(n)."
    }
   },
   {
    "title": "Company-level questions",
    "definition": "Plan: prepare by company style, not rumours. Service companies test arrays, strings, sorting and basic OOP coding; product companies add DP, graphs, trees and system design basics. Build a 30-question company set mixing aptitude-style coding, core CS MCQs (OS, DBMS, networks) and HR answers, and revise previously asked topics from your college placement cell data.",
    "points": [
     "Tier plan: fundamentals + easy-medium coding for service roles",
     "Product plan: medium-hard DSA, complexity depth, core CS, projects explanation",
     "Pseudocode prep sheet: topic, questions done, weak areas, last revised date",
     "Prepare 2-minute project explanation: problem, tech, your role, challenge, result",
     "Complexity questions are asked verbally, practise speaking them"
    ],
    "code": "public class Main {\n  // Common company question: rotate array by k in place\n  static void reverse(int[] a,int l,int r){ while(l<r){int t=a[l];a[l++]=a[r];a[r--]=t;} }\n  public static void main(String[] args){\n    int[] a={1,2,3,4,5,6,7}; int k=3%a.length;\n    reverse(a,0,a.length-1); reverse(a,0,k-1); reverse(a,k,a.length-1);\n    System.out.println(java.util.Arrays.toString(a));\n  }\n}",
    "output": "Output: [5, 6, 7, 1, 2, 3, 4]. Time O(n), space O(1) using three reversals.",
    "exercise": "Timed steps: simulate a company round: 2 coding questions in 60 minutes, then 15 minutes core CS MCQs, then 10 minutes project explanation aloud.",
    "mistake": "Preparing only DSA and neglecting core subjects, aptitude and project explanation, which decide many campus rounds.",
    "interview": {
     "q": "How to answer 'tell me about your project'?",
     "a": "Problem it solves, tech stack, your specific contribution, one hard bug/challenge, and measurable outcome, in about two minutes."
    }
   },
   {
    "title": "Mock interviews",
    "definition": "Plan: run mocks like real interviews: a partner or recording, 45 minutes, think aloud continuously, clarify before coding, and finish with testing and complexity. Review with a scorecard: communication, approach, code quality, edge cases, time management. Two reviewed mocks beat ten unreviewed ones.",
    "points": [
     "Structure: clarify 3 min, examples 3 min, approach 7 min, code 20 min, test 7 min, follow-ups 5 min",
     "Think aloud: interviewer grades reasoning, not silent typing",
     "Pseudocode first on shared editor, then convert to Java",
     "Prepare questions to ask interviewer about team and work",
     "Complexity and trade-offs stated without being prompted"
    ],
    "code": "public class Main {\n  // Mock problem: valid parentheses, explain stack choice aloud\n  static boolean valid(String s){\n    java.util.ArrayDeque<Character> st=new java.util.ArrayDeque<>();\n    for(char c:s.toCharArray()){\n      if(c=='('||c=='['||c=='{') st.push(c);\n      else { if(st.isEmpty()) return false; char top=st.pop();\n        if((c==')'&&top!='(')||(c==']'&&top!='[')||(c=='}'&&top!='{')) return false; }\n    }\n    return st.isEmpty();\n  }\n  public static void main(String[] args){ System.out.println(valid(\"{[()]}\")); System.out.println(valid(\"(]\")); }\n}",
    "output": "Output: true, then false. Time O(n), space O(n); narrate why stack matches nesting order.",
    "exercise": "Timed steps: schedule 2 mocks this week, 45 minutes each; score yourself within 10 minutes after; redo the same problem next day in 20 minutes.",
    "mistake": "Coding silently and presenting finished code; interviewers cannot credit reasoning they never heard.",
    "interview": {
     "q": "What if you get stuck in an interview?",
     "a": "State what you tried, simplify to brute force, ask for a hint politely, and keep communicating; partial progress with clarity scores better than silence."
    }
   },
   {
    "title": "Timed coding tests",
    "definition": "Plan: online assessments reward speed plus accuracy under a clock. Practise with strict timers, learn to skip and return, and keep a personal Java template ready: fast input, common imports, helper methods. In the test, solve the easiest question first to bank marks, then allocate remaining time by marks.",
    "points": [
     "Template ready: Scanner/BufferedReader, Arrays, collections imports",
     "Pseudocode time plan: read all questions 5 min, easiest first, reserve 10 min for testing",
     "Test with sample, edge and large input mentally before submit",
     "Partial marks: brute force that passes small tests beats blank",
     "Complexity check against constraints before final submit"
    ],
    "code": "public class Main {\n  // Fast template starter for timed tests\n  public static void main(String[] args) throws Exception {\n    java.io.BufferedReader br=new java.io.BufferedReader(new java.io.InputStreamReader(System.in));\n    String line=br.readLine();\n    if(line==null){ System.out.println(\"No input: template ready\"); return; }\n    int n=Integer.parseInt(line.trim());\n    long sum=0; String[] parts=br.readLine().trim().split(\"\\\\s+\");\n    for(int i=0;i<n;i++) sum+=Long.parseLong(parts[i]);\n    System.out.println(sum);\n  }\n}",
    "output": "With no input it prints template ready; with n and numbers it prints their sum. Reading O(n), space O(n) for split parts.",
    "exercise": "Timed steps: 90-minute test simulation with 3 questions; mark time per question; review which question should have been skipped earlier.",
    "mistake": "Spending 50 minutes on the hardest question first and leaving easy marks unattempted.",
    "interview": {
     "q": "How to handle a question you cannot optimise in a test?",
     "a": "Submit a correct brute force for partial marks, note it, move on, and return only if time remains."
    }
   },
   {
    "title": "Problem-solving strategies",
    "definition": "Plan: use a fixed strategy checklist for every problem: restate, examples, brute force, bottleneck, pattern, complexity, code, test. When stuck, change representation (draw it), shrink input, think reverse, or search memory of similar problems. Strategy turns panic into procedure.",
    "points": [
     "Bottleneck method: find repeated work in brute force, remove it with hashing/window/DP",
     "Pseudocode checklist written at top of rough page for every problem",
     "Edge list: empty, single, duplicates, negatives, overflow, large n",
     "Invariant thinking: what stays true each loop iteration",
     "Complexity proof in one sentence before coding"
    ],
    "code": "public class Main {\n  // Strategy demo: max subarray, brute O(n^2) -> Kadane O(n) by removing repeated sums\n  public static void main(String[] args){\n    int[] a={-2,1,-3,4,-1,2,1,-5,4};\n    int best=a[0],cur=a[0];\n    for(int i=1;i<a.length;i++){ cur=Math.max(a[i],cur+a[i]); best=Math.max(best,cur); }\n    System.out.println(\"Max subarray sum = \"+best);\n  }\n}",
    "output": "Output: Max subarray sum = 6 from [4,-1,2,1]. Kadane time O(n), space O(1).",
    "exercise": "Timed steps: take 4 past failed problems; for each spend 5 minutes only on checklist and bottleneck, then 20 minutes coding; compare with your old approach.",
    "mistake": "Randomly trying tricks without analysing why brute force is slow, leading to lucky guesses instead of repeatable method.",
    "interview": {
     "q": "How do you improve a brute-force solution systematically?",
     "a": "Identify the repeated or wasteful work, then match it to a tool: hashing for lookups, window for subarrays, DP for overlapping subproblems, sorting for order."
    }
   },
   {
    "title": "Complete DSA revision",
    "definition": "Plan: revise in cycles, not once. Week cycle: arrays/strings, lists/stack/queue, searching/sorting, trees/heaps, hashing/graphs, techniques, advanced topics. For each topic keep a one-page sheet: definitions, complexities, template code, three representative problems. Spaced repetition: redo problems after 1 day, 1 week, 1 month.",
    "points": [
     "One-page sheet per module with complexity table",
     "Pseudocode templates: BFS, DFS, binary search, DP, backtracking, Dijkstra",
     "Redo log: problem, date solved, date redone, mistakes",
     "Mix topics in revision sets to practise pattern choice",
     "Complexity table memorised: sorting, graph, tree operations"
    ],
    "code": "public class Main {\n  // Revision templates in one place: BFS skeleton\n  public static void main(String[] args){\n    java.util.List<java.util.List<Integer>> adj=java.util.List.of(\n      java.util.List.of(1,2),java.util.List.of(0),java.util.List.of(0));\n    boolean[] vis=new boolean[3]; java.util.Queue<Integer> q=new java.util.ArrayDeque<>();\n    q.offer(0); vis[0]=true;\n    while(!q.isEmpty()){int u=q.poll(); System.out.print(u+\" \");\n      for(int v:adj.get(u)) if(!vis[v]){vis[v]=true;q.offer(v);}}\n    System.out.println(\"\\nTemplates to revise: BFS DFS binary-search DP backtracking\");\n  }\n}",
    "output": "Output: 0 1 2 then template list. BFS O(V+E); revision goal is instant template recall.",
    "exercise": "Timed steps: 7-day cycle, 90 minutes daily: 30 min sheets, 45 min mixed problems, 15 min mistake notebook; Sunday full mock test.",
    "mistake": "Re-reading notes passively without solving; revision must be active recall and timed redoing.",
    "interview": {
     "q": "What should a DSA revision sheet contain?",
     "a": "Core definitions, complexity table, code templates, pattern triggers and representative problems with key tricks."
    }
   },
   {
    "title": "Competitive programming practice",
    "definition": "Plan: competitive programming builds speed, edge-case discipline and mathematical thinking beyond interviews. Practise on Codeforces/CodeChef style sets by rating band, upsolve problems you missed, and learn fast IO, modular arithmetic and common number theory. Balance it with placement preparation so breadth does not replace depth.",
    "points": [
     "Rating plan: solve slightly above comfort level, upsolve every contest",
     "Toolkit: fast IO, mod operations, prefix sums, binary search, graph templates",
     "Pseudocode contest: read all, solve easiest first, test edge cases before submit",
     "Learn from editorials after genuine attempt, implement yourself",
     "Complexity limits strict: estimate operations, about 10^8 simple ops per second rough guide"
    ],
    "code": "public class Main {\n  // CP toolkit: modular exponentiation\n  static long modPow(long base,long exp,long mod){\n    long res=1%mod;\n    while(exp>0){ if((exp&1)==1) res=res*base%mod; base=base*base%mod; exp>>=1; }\n    return res;\n  }\n  public static void main(String[] args){\n    System.out.println(\"2^10 mod 1000 = \"+modPow(2,10,1000));\n  }\n}",
    "output": "Output: 2^10 mod 1000 = 24. Time O(log exp), space O(1).",
    "exercise": "Timed steps: one virtual contest weekly, 2 hours; upsolve missed problems within 48 hours; log new tricks in toolkit file.",
    "mistake": "Chasing rating by solving only easy problems, or copying editorial code without reimplementing and testing.",
    "interview": {
     "q": "Interview prep vs competitive programming difference?",
     "a": "Interviews value communication, clean code and medium patterns; CP values speed, hard algorithms and strict limits. Both strengthen problem solving."
    }
   }
  ]
 }
];
