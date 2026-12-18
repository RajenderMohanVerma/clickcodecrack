window.CCC_COURSE_GATE = [
 {
  "title": "Module 1: Engineering Mathematics and Discrete Mathematics",
  "assignment": "Solve one problem from each area: rank of a 3x3 matrix, a Bayes theorem question, a counting problem using inclusion-exclusion, and a graph problem on handshaking lemma. Write every step, then re-solve the same set after two days without looking at the solutions.",
  "test": [
   {
    "q": "Rank of matrix [[1,2],[2,4]] is",
    "options": [
     "0",
     "1",
     "2",
     "Cannot say"
    ],
    "answer": 1
   },
   {
    "q": "If P(A)=0.4, P(B)=0.5 and A,B are independent, P(A and B) equals",
    "options": [
     "0.9",
     "0.2",
     "0.1",
     "0.45"
    ],
    "answer": 1
   },
   {
    "q": "Number of edges in a tree with 12 vertices is",
    "options": [
     "12",
     "11",
     "10",
     "24"
    ],
    "answer": 1
   }
  ],
  "topics": [
   {
    "title": "Linear algebra",
    "definition": "Linear algebra studies vectors, vector spaces and linear transformations. A set of vectors is linearly independent when no vector is a combination of the others, and the dimension of a space is the size of its largest independent set. GATE questions usually test rank, basis, dimension and whether a system has a unique, infinite or no solution.",
    "points": [
     "Rank = number of non-zero rows in row-echelon form = dimension of row space",
     "Ax=b has a solution iff rank(A)=rank([A|b])",
     "Unique solution iff rank(A)=number of unknowns n",
     "Nullity = n - rank(A); rank + nullity = n"
    ],
    "code": "System: x+2y=5, 2x+4y=10.\nRow2 = 2 x Row1, so rank(A)=1, rank([A|b])=1, n=2.\nConsistent but rank<n, so infinitely many solutions.\nLet y=t, then x=5-2t.",
    "output": "Infinitely many solutions: (x,y)=(5-2t, t) for any t.",
    "exercise": "For x+y+z=6, x-y=1, 2x+z=7, find rank(A), rank([A|b]) and the solution type.",
    "mistake": "Calling a system inconsistent just because rank<n. Rank<n with equal augmented rank means infinite solutions, not none.",
    "interview": {
     "q": "Practice (GATE-style MCQ): If A is 3x5 with rank 3, nullity of A is? (A)0 (B)2 (C)3 (D)5",
     "a": "Answer (B) 2. Nullity = n - rank = 5-3 = 2."
    }
   },
   {
    "title": "Matrices and determinants",
    "definition": "A matrix is a rectangular array of numbers, and its determinant is a single value defined only for square matrices. Determinant zero means the matrix is singular, its rows are dependent and it has no inverse. Properties such as det(AB)=det(A)det(B) and the effect of row operations are tested repeatedly.",
    "points": [
     "det(AB)=det(A)det(B); det(A transpose)=det(A); det(kA)=k^n det(A) for n x n",
     "Swapping two rows changes sign; adding a multiple of one row to another keeps det unchanged",
     "A inverse exists iff det(A) is not 0; A inverse = adj(A)/det(A)",
     "For triangular matrix, det = product of diagonal entries"
    ],
    "code": "A=[[2,1],[3,4]]\ndet(A)=2*4-1*3=5, non-zero so inverse exists.\nadj(A)=[[4,-1],[-3,2]]\nA inverse=(1/5)[[4,-1],[-3,2]]",
    "output": "det(A)=5 and A inverse = [[0.8,-0.2],[-0.6,0.4]].",
    "exercise": "Compute det of [[1,2,3],[0,4,5],[0,0,6]] using the triangular shortcut and verify by expansion.",
    "mistake": "Using det(A+B)=det(A)+det(B), which is false. Determinant distributes over multiplication, not addition.",
    "interview": {
     "q": "Practice (GATE-style NAT): If A is 3x3 with det(A)=4, find det(2A).",
     "a": "Answer 32. det(2A)=2^3 x det(A)=8x4=32."
    }
   },
   {
    "title": "Eigenvalues and eigenvectors",
    "definition": "An eigenvector of a square matrix A is a non-zero vector v that only gets scaled by A, written Av = lambda v, where lambda is the eigenvalue. Eigenvalues are roots of the characteristic equation det(A - lambda I)=0. Their sum equals the trace and their product equals the determinant, two fast checks in numerical questions.",
    "points": [
     "Characteristic equation: det(A - lambda I)=0",
     "Sum of eigenvalues = trace(A); product = det(A)",
     "Eigenvalues of triangular matrix are its diagonal entries",
     "Symmetric matrix has real eigenvalues and orthogonal eigenvectors"
    ],
    "code": "A=[[2,1],[1,2]]\ndet(A-lambda I)=(2-lambda)^2-1=0\nlambda^2-4lambda+3=0, so lambda=1 or 3.\nCheck: sum=4=trace, product=3=det.",
    "output": "Eigenvalues are 1 and 3; eigenvectors are (1,-1) for 1 and (1,1) for 3.",
    "exercise": "Find eigenvalues of [[3,0],[0,-1]] and verify sum and product against trace and determinant.",
    "mistake": "Accepting v=0 as an eigenvector. The zero vector satisfies Av=lambda v for every lambda, so it is excluded by definition.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Eigenvalues of [[5,2],[0,5]] are? (A)5,5 (B)5,2 (C)2,2 (D)0,5",
     "a": "Answer (A) 5,5. It is upper triangular, so eigenvalues are diagonal entries."
    }
   },
   {
    "title": "Calculus",
    "definition": "Calculus for GATE covers limits, continuity, differentiability, maxima-minima, definite integrals and partial derivatives. A function is continuous at a point when left limit, right limit and value all agree, and differentiable implies continuous but not the reverse. Most numericals reduce to applying standard limits and derivative tests carefully.",
    "points": [
     "Standard limit: sin x / x tends to 1 as x tends to 0",
     "Differentiable implies continuous; |x| at 0 is continuous but not differentiable",
     "Critical points: f'(x)=0 or undefined; f''>0 gives local minimum",
     "Integral from a to b of f = F(b)-F(a) where F'=f"
    ],
    "code": "f(x)=x^3-3x. f'(x)=3x^2-3=3(x-1)(x+1).\nCritical points x=1,-1. f''(x)=6x.\nf''(-1)=-6<0 so local max at x=-1, f(-1)=2.\nf''(1)=6>0 so local min at x=1, f(1)=-2.",
    "output": "Local maximum 2 at x=-1; local minimum -2 at x=1.",
    "exercise": "Evaluate limit of (1-cos x)/x^2 as x tends to 0 using a standard limit or series.",
    "mistake": "Assuming every critical point is a maximum or minimum. It can also be a point of inflection, as in x^3 at 0.",
    "interview": {
     "q": "Practice (GATE-style NAT): Value of integral from 0 to 1 of 3x^2 dx is?",
     "a": "Answer 1. Antiderivative x^3, evaluated 1^3-0^3=1."
    }
   },
   {
    "title": "Probability and statistics",
    "definition": "Probability measures uncertainty, with Bayes theorem reversing conditional probability and random variables summarising outcomes numerically. Expectation is the long-run average, variance measures spread, and common distributions include binomial, Poisson, exponential and normal. GATE favours Bayes, independence, expectation of sums and distribution identification.",
    "points": [
     "P(A|B)=P(B|A)P(A)/P(B)  (Bayes theorem)",
     "Independent events: P(A and B)=P(A)P(B)",
     "E[X+Y]=E[X]+E[Y] always; Var(X+Y)=Var(X)+Var(Y) only if independent",
     "Binomial mean=np, variance=np(1-p); Poisson mean=variance=lambda"
    ],
    "code": "Bag: 3 red, 2 blue. Draw 2 without replacement.\nP(both red)=(3/5)(2/4)=6/20=0.3.\nExpected reds in 2 draws = 2 x (3/5)=1.2 by linearity.",
    "output": "P(both red)=0.3; expected number of red balls = 1.2.",
    "exercise": "A test is 99% accurate and disease rate is 1%. Use Bayes to find P(disease | positive) and explain the surprising result.",
    "mistake": "Treating P(A|B) and P(B|A) as equal. Bayes questions are designed to punish exactly this swap.",
    "interview": {
     "q": "Practice (GATE-style MCQ): A fair die is rolled. P(sum is even) for two dice is? (A)1/4 (B)1/3 (C)1/2 (D)2/3",
     "a": "Answer (C) 1/2. 18 of 36 outcomes have even sum."
    }
   },
   {
    "title": "Sets and relations",
    "definition": "A set is a collection of distinct elements, and a relation on a set is a subset of its Cartesian product. Relations are classified by reflexivity, symmetry, antisymmetry and transitivity, giving equivalence relations and partial orders. Counting relations and checking properties on small sets are standard GATE patterns.",
    "points": [
     "Power set of an n-element set has 2^n elements",
     "Relations from A (m elements) to B (n elements): 2^(mn)",
     "Equivalence relation: reflexive + symmetric + transitive",
     "Partial order: reflexive + antisymmetric + transitive"
    ],
    "code": "A={1,2,3}, R={(1,1),(2,2),(3,3),(1,2),(2,1)}\nReflexive: yes. Symmetric: yes, (1,2) and (2,1) both present.\nTransitive: check (1,2),(2,1) gives (1,1) present; all chains hold.\nSo R is an equivalence relation with classes {1,2} and {3}.",
    "output": "R is an equivalence relation; equivalence classes are {1,2} and {3}.",
    "exercise": "On A={1,2,3,4}, test whether divisibility relation is a partial order, checking all three properties.",
    "mistake": "Confusing symmetric with antisymmetric, or thinking a relation must be one of them. Many relations are neither.",
    "interview": {
     "q": "Practice (GATE-style NAT): Number of reflexive relations on a 3-element set is?",
     "a": "Answer 64. Diagonal 3 pairs forced in, remaining 9-3=6 pairs free: 2^6=64."
    }
   },
   {
    "title": "Functions",
    "definition": "A function maps each input to exactly one output, and it may be injective (one-one), surjective (onto) or bijective (both). Counting functions between finite sets uses powers and permutations, while composition order matters. GATE mixes counting formulas with checking injectivity of formulas like x^2 on different domains.",
    "points": [
     "Functions from m-set to n-set: n^m",
     "Injective functions (m<=n): n!/(n-m)!",
     "Bijective functions between equal n-sets: n!",
     "(g o f)(x)=g(f(x)); composition is generally not commutative"
    ],
    "code": "f(x)=x^2 from R to R: not injective since f(2)=f(-2), not surjective since -1 has no preimage.\nSame formula from [0,infinity) to [0,infinity): injective and surjective, hence bijective.\nDomain and codomain decide the answer, not formula alone.",
    "output": "x^2 is bijective only after restricting domain and codomain to non-negative reals.",
    "exercise": "Count injective and total functions from a 3-element set to a 5-element set.",
    "mistake": "Judging injectivity from the formula while ignoring domain. x^2 fails on R but works on non-negative reals.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Number of onto functions from a 3-set to a 2-set is? (A)6 (B)8 (C)4 (D)2",
     "a": "Answer (A) 6. Total 2^3=8 minus 2 constant functions = 6."
    }
   },
   {
    "title": "Propositional and predicate logic",
    "definition": "Propositional logic combines statements with AND, OR, NOT, implication and biconditional, evaluated by truth tables. Predicate logic adds quantifiers: for all and there exists, over a domain. GATE tests tautologies, equivalences like contrapositive, and translating English sentences with nested quantifiers correctly.",
    "points": [
     "p -> q is false only when p true and q false; equivalent to (not p) or q",
     "Contrapositive of p->q is (not q)->(not p), logically equivalent",
     "De Morgan: not(p and q)=(not p) or (not q)",
     "Negation swaps quantifiers: not(for all x P(x)) = exists x (not P(x))"
    ],
    "code": "Check: (p->q) equivalent to ((not q)->(not p))?\nCase p=T,q=F: LHS false; RHS: (not q)=T,(not p)=F so T->F=false. Match.\nOther three rows give true on both sides.\nHence they are equivalent (contrapositive).",
    "output": "Implication and its contrapositive have identical truth tables.",
    "exercise": "Write the negation of: For every student, there exists a book that the student has read.",
    "mistake": "Reading p->q as its converse q->p. Only the contrapositive is equivalent; converse and inverse are not.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Which is a tautology? (A)p and not p (B)p or not p (C)p->not p (D)not p->p",
     "a": "Answer (B). p or not p is true in every row."
    }
   },
   {
    "title": "Combinatorics",
    "definition": "Combinatorics counts arrangements and selections: permutations when order matters, combinations when it does not. Pigeonhole principle, inclusion-exclusion and stars-and-bars handle constrained counting. GATE numericals usually hide a simple model inside a story, so identifying order and repetition is the whole battle.",
    "points": [
     "Permutations: P(n,r)=n!/(n-r)!; combinations C(n,r)=n!/(r!(n-r)!)",
     "With repetition, r selections from n types: C(n+r-1, r) stars and bars",
     "Inclusion-exclusion: |A union B|=|A|+|B|-|A intersect B|",
     "Pigeonhole: n+1 items in n boxes forces a box with at least 2"
    ],
    "code": "Committee of 3 from 5 men and 4 women with at least 2 women.\nCase 2W1M: C(4,2)xC(5,1)=6x5=30.\nCase 3W: C(4,3)=4. Total=34.",
    "output": "34 committees satisfy the condition.",
    "exercise": "How many 4-digit numbers have all distinct digits and are even? Split by last digit zero versus non-zero.",
    "mistake": "Using permutations where order does not matter, inflating the count by r! . Decide order first, formula second.",
    "interview": {
     "q": "Practice (GATE-style NAT): Number of ways to arrange letters of LEVEL is?",
     "a": "Answer 30. 5!/(2!2!)=120/4=30, since L and E repeat twice."
    }
   },
   {
    "title": "Recurrence relations",
    "definition": "A recurrence defines each term from earlier terms, like Fibonacci or T(n)=2T(n/2)+n from merge sort. Homogeneous linear recurrences are solved by characteristic roots, and divide-and-conquer recurrences by the Master theorem or recursion tree. GATE expects both exact solutions for small recurrences and asymptotic bounds for algorithm recurrences.",
    "points": [
     "Characteristic roots r1,r2 distinct: a_n = A r1^n + B r2^n",
     "Repeated root r: a_n=(A+Bn) r^n",
     "Master theorem compares f(n) with n^(log_b a)",
     "Recursion tree: sum work level by level"
    ],
    "code": "a_n=5a_(n-1)-6a_(n-2), a_0=0, a_1=1.\nCharacteristic: r^2-5r+6=0, roots 2 and 3.\na_n=A2^n+B3^n. a_0: A+B=0. a_1: 2A+3B=1.\nSolving A=-1,B=1, so a_n=3^n-2^n.",
    "output": "Closed form a_n = 3^n - 2^n; check a_2=9-4=5=5x1-6x0 correct.",
    "exercise": "Solve T(n)=T(n-1)+n with T(0)=0 by unrolling, and state its Theta bound.",
    "mistake": "Applying Master theorem to subtractive recurrences like T(n)=T(n-1)+n. Master theorem needs division of n, not subtraction.",
    "interview": {
     "q": "Practice (GATE-style MCQ): T(n)=2T(n/2)+n solves to? (A)Theta(n) (B)Theta(n log n) (C)Theta(n^2) (D)Theta(log n)",
     "a": "Answer (B) Theta(n log n), the merge sort recurrence."
    }
   },
   {
    "title": "Graph theory",
    "definition": "A graph consists of vertices joined by edges, directed or undirected, weighted or unweighted. Key results include the handshaking lemma, tree characterisations, bipartite testing by odd cycles, and Euler and Hamiltonian path conditions. GATE graph questions are often one theorem applied carefully rather than heavy computation.",
    "points": [
     "Handshaking: sum of degrees = 2 x number of edges",
     "Tree: connected, acyclic, edges = vertices - 1 (any two imply third)",
     "Bipartite iff no odd-length cycle",
     "Euler circuit exists in connected graph iff every vertex has even degree"
    ],
    "code": "Degrees are 3,3,2,2,2. Sum=12, so edges=12/2=6.\nVertices=5, edges=6 > 5-1, so graph cannot be a tree; it must contain a cycle.\nTwo vertices have odd degree, so an Euler trail exists but no Euler circuit.",
    "output": "6 edges; contains a cycle; Euler trail exists, Euler circuit does not.",
    "exercise": "A connected graph has 10 vertices and 9 edges. Prove it is a tree and state how many leaves it must have at minimum.",
    "mistake": "Assuming edges=vertices-1 alone makes a tree. Without connectedness it could be a forest plus a cycle component.",
    "interview": {
     "q": "Practice (GATE-style MCQ): A complete graph K5 has how many edges? (A)5 (B)10 (C)20 (D)25",
     "a": "Answer (B) 10. C(5,2)=10."
    }
   }
  ]
 },
 {
  "title": "Module 2: Digital Logic",
  "assignment": "Design a 2-bit comparator using gates, simplify its output expressions with a K-map, and verify all 16 input combinations in a truth table. Then draw timing behaviour of a D flip-flop for a given clock and input sequence.",
  "test": [
   {
    "q": "2's complement of 0101 (4-bit) is",
    "options": [
     "1010",
     "1011",
     "0101",
     "1111"
    ],
    "answer": 1
   },
   {
    "q": "A 4-variable K-map has how many cells?",
    "options": [
     "8",
     "12",
     "16",
     "4"
    ],
    "answer": 2
   },
   {
    "q": "Which flip-flop has no invalid input state?",
    "options": [
     "SR",
     "JK",
     "T only",
     "None"
    ],
    "answer": 1
   }
  ],
  "topics": [
   {
    "title": "Number systems",
    "definition": "Number systems represent values in bases such as binary, octal, decimal and hexadecimal, with positional weights powers of the base. Conversion uses repeated division for integers and repeated multiplication for fractions. GATE tests conversions, range of representations and signed number formats.",
    "points": [
     "Binary to hex: group 4 bits; binary to octal: group 3 bits",
     "n-bit unsigned range: 0 to 2^n - 1",
     "n-bit 2's complement range: -2^(n-1) to 2^(n-1)-1",
     "Fraction conversion: multiply by base, take integer part repeatedly"
    ],
    "code": "Convert (1011.101) base2 to decimal.\nInteger: 8+0+2+1=11.\nFraction: 1/2+0/4+1/8=0.625.\nTotal = 11.625. In hex, group bits: 1011=B, .1010=A, so B.A hex.",
    "output": "(1011.101)2 = 11.625 decimal = (B.A)16.",
    "exercise": "Convert (0.1) decimal to binary up to 6 fractional bits and note why it never terminates.",
    "mistake": "Grouping bits from the left for integer part instead of from the binary point. Groups must start at the point.",
    "interview": {
     "q": "Practice (GATE-style NAT): Decimal value of (110101) base2 is?",
     "a": "Answer 53. 32+16+0+4+0+1=53."
    }
   },
   {
    "title": "Binary arithmetic",
    "definition": "Binary arithmetic follows the same column rules as decimal, with carries in base 2, and subtraction is usually done by adding the 2's complement. Overflow in signed addition occurs when two same-sign numbers produce an opposite-sign result. GATE asks for overflow detection, complement subtraction and Booth-style reasoning at a basic level.",
    "points": [
     "2's complement: invert bits and add 1",
     "Overflow iff carry into sign bit differs from carry out of sign bit",
     "Adding numbers of opposite signs never overflows",
     "1's complement has two zeros; 2's complement has one"
    ],
    "code": "Compute 7-3 in 4-bit 2's complement.\n7=0111. -3: 0011 invert 1100, +1 =1101.\n0111+1101=1 0100, discard carry: 0100=4.",
    "output": "7-3=4, result bits 0100, no overflow.",
    "exercise": "Add 5+6 in 4-bit signed arithmetic and show overflow using both sign rule and carry rule.",
    "mistake": "Treating the final carry-out as overflow. Carry-out is normal in subtraction; overflow is about sign bits.",
    "interview": {
     "q": "Practice (GATE-style MCQ): 4-bit 2's complement range is? (A)-7 to 7 (B)-8 to 7 (C)-8 to 8 (D)0 to 15",
     "a": "Answer (B) -8 to 7."
    }
   },
   {
    "title": "Boolean algebra",
    "definition": "Boolean algebra is the algebra of 0 and 1 with AND, OR and NOT, governed by identities like absorption, consensus and De Morgan laws. Simplification reduces gate count and cost. GATE tests identity recognition, duals, complements and counting minterms or maxterms of an expression.",
    "points": [
     "Absorption: A + AB = A; A(A+B)=A",
     "Consensus: AB + A'C + BC = AB + A'C",
     "De Morgan: (AB)' = A'+B'; (A+B)' = A'B'",
     "Dual: swap AND/OR and 0/1; complement also complements literals"
    ],
    "code": "Simplify F = AB + A'B.\nF = B(A+A') = B x 1 = B.\nCheck truth table: when B=1, F=1 for both A values; when B=0, F=0.",
    "output": "F simplifies to just B; one wire replaces three gates.",
    "exercise": "Simplify F = A + A'B using absorption-like identity A + A'B = A+B, and verify by truth table.",
    "mistake": "Cancelling terms like ordinary algebra, e.g. writing A+AB = B. Boolean OR has no subtraction or cancellation.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Complement of A + BC is? (A)A'(B'+C') (B)A'+BC (C)A(B+C) (D)A'B'C'",
     "a": "Answer (A). By De Morgan: A' . (BC)' = A'(B'+C')."
    }
   },
   {
    "title": "Logic gates",
    "definition": "Logic gates implement Boolean functions in hardware: AND, OR, NOT, NAND, NOR, XOR and XNOR. NAND and NOR are universal because any function can be built from either alone. GATE asks for gate counts, NAND-only or NOR-only realisations, and outputs for given waveforms.",
    "points": [
     "XOR: output 1 when inputs differ; XNOR when they are equal",
     "NAND and NOR are universal gates; AND, OR, XOR alone are not",
     "NOT from NAND: tie both inputs together",
     "Propagation delay adds along the longest path"
    ],
    "code": "Build XOR using NAND gates only: F = A'B + AB'.\nStandard realisation needs 4 NAND gates:\nD=NAND(A,B); E=NAND(A,D); G=NAND(B,D); F=NAND(E,G).\nCheck A=1,B=0: D=1,E=0,G=1,F=NAND(0,1)=1 correct.",
    "output": "XOR built with 4 NAND gates; output 1 exactly when inputs differ.",
    "exercise": "Realise F=AB+C using NAND gates only and count gates, converting sum-of-products form.",
    "mistake": "Claiming XOR is universal. XOR with constants gives only XOR/XNOR/NOT, never AND.",
    "interview": {
     "q": "Practice (GATE-style NAT): Minimum 2-input NAND gates to implement NOT A is?",
     "a": "Answer 1. Tie both inputs of one NAND to A."
    }
   },
   {
    "title": "Boolean function simplification",
    "definition": "Simplification finds a minimal sum-of-products or product-of-sums form, reducing literals and gates. Algebraic methods use identities, while tabular Quine-McCluskey handles many variables systematically. GATE focuses on prime implicants, essential prime implicants and minimal cover.",
    "points": [
     "Prime implicant: maximal group of 1s that cannot be enlarged",
     "Essential prime implicant covers a minterm no other prime implicant covers",
     "Minimal SOP: choose all essential PIs first, then cover the rest",
     "Don't cares may be used in grouping but need not be covered"
    ],
    "code": "F(A,B,C)=sum m(1,3,5,7).\nAll minterms have C=1: groups combine to single term C.\nF=C. One literal instead of four 3-literal products.",
    "output": "Minimal form F = C.",
    "exercise": "Find prime and essential prime implicants of F=sum m(0,1,2,5,6,7) and a minimal cover.",
    "mistake": "Including a don't-care minterm in the final cover as if it must be covered. Don't cares only help grouping.",
    "interview": {
     "q": "Practice (GATE-style MCQ): F=sum m(0,2,4,6) in variables A,B,C simplifies to? (A)A (B)B (C)C' (D)A'",
     "a": "Answer (C) C'. All listed minterms have C=0."
    }
   },
   {
    "title": "K-map",
    "definition": "A Karnaugh map arranges truth-table cells so adjacent cells differ in one variable, letting groups of 1,2,4,8 cells cancel variables. It is the fastest manual minimisation for up to four or five variables. GATE tests grouping with don't cares, wrap-around adjacency and POS minimisation by grouping zeros.",
    "points": [
     "Group sizes must be powers of two: 1,2,4,8,16",
     "Larger group = fewer literals in the term",
     "Edges wrap: leftmost and rightmost columns are adjacent",
     "Grouping 0s gives minimal POS; grouping 1s gives minimal SOP"
    ],
    "code": "F(A,B,C,D)=sum m(0,1,2,3,8,9,10,11).\nThese are exactly cells with B=0 (two rows of four, wrapping as one group of 8).\nF = B'.",
    "output": "Minimal SOP is F = B', a single literal.",
    "exercise": "Minimise F=sum m(1,3,7,11,15)+d(0,2,5) with a 4-variable K-map, marking each group.",
    "mistake": "Making a group of 3 or 6 cells. Only power-of-two rectangular groups (with wrap) are valid.",
    "interview": {
     "q": "Practice (GATE-style MCQ): In a K-map, a group of 8 cells in 4 variables leaves how many literals? (A)0 (B)1 (C)2 (D)3",
     "a": "Answer (B) 1. Each doubling removes one variable: 4-3=1."
    }
   },
   {
    "title": "Combinational circuits",
    "definition": "Combinational circuits produce outputs depending only on present inputs, with no memory: multiplexers, decoders, encoders, adders and comparators. A multiplexer can implement any function of its select variables, a favourite GATE trick. Questions cover function implementation, gate counts and hazards.",
    "points": [
     "2^n-to-1 MUX: n select lines; can implement any function of n variables",
     "Decoder n-to-2^n activates exactly one output; with OR gates implements SOP",
     "Full adder: Sum=A xor B xor Cin; Carry=AB+Cin(A xor B)",
     "Encoder is inverse of decoder; priority encoder resolves multiple inputs"
    ],
    "code": "Implement F(A,B,C)=sum m(1,2,6,7) with 4-to-1 MUX, selects A,B.\nAB=00: F=C so I0=C. AB=01: F=C' so I1=C'.\nAB=10: F=0 so I2=0. AB=11: F=1 so I3=1.",
    "output": "MUX inputs I0=C, I1=C', I2=0, I3=1 with selects A,B realise F.",
    "exercise": "Implement a full adder sum and carry using one 8-to-1 MUX each, listing data inputs.",
    "mistake": "Feeding a variable to MUX data input when it is already a select line, double-counting it.",
    "interview": {
     "q": "Practice (GATE-style NAT): Select lines needed for a 32-to-1 multiplexer?",
     "a": "Answer 5, since 2^5=32."
    }
   },
   {
    "title": "Sequential circuits",
    "definition": "Sequential circuits have memory, so outputs depend on present inputs and past state stored in flip-flops. They are modelled as finite state machines, Mealy when output depends on input and state, Moore when only on state. GATE tests state tables, state reduction, sequence detectors and counting states.",
    "points": [
     "Mealy: output = f(state, input); Moore: output = f(state)",
     "n flip-flops give at most 2^n states",
     "State reduction merges equivalent states with same outputs and transitions",
     "Setup time before clock edge, hold time after; violating causes metastability"
    ],
    "code": "Design detector for sequence 101 (Mealy, overlapping).\nStates: S0 nothing, S1 seen 1, S2 seen 10.\nFrom S2 on input 1: output 1, go to S1 (suffix 1 can start next match).\n3 states need 2 flip-flops.",
    "output": "Overlapping 101 detector needs 3 states, hence 2 flip-flops.",
    "exercise": "Draw state diagram for a Moore detector of 110 and count states, comparing with Mealy version.",
    "mistake": "Forgetting overlap: after detecting 101, the last 1 may begin the next occurrence.",
    "interview": {
     "q": "Practice (GATE-style MCQ): A Moore machine output depends on? (A)Input only (B)State only (C)State and input (D)Clock only",
     "a": "Answer (B) state only."
    }
   },
   {
    "title": "Flip-flops",
    "definition": "Flip-flops store one bit and change state on a clock edge according to their characteristic equation. SR has an invalid state, JK removes it by toggling, D copies input, and T toggles when enabled. GATE tests excitation tables, conversions between flip-flop types and timing of cascaded flip-flops.",
    "points": [
     "D: Qnext=D; T: Qnext=T xor Q; JK: Qnext=J Q' + K' Q",
     "SR invalid when S=R=1; JK with J=K=1 toggles",
     "Excitation table reverses characteristic table for design",
     "Master-slave / edge triggering avoids race-around in JK"
    ],
    "code": "D flip-flop with Q=0, D sequence over clocks: 1,1,0,1.\nAfter edges Q becomes 1, then 1, then 0, then 1.\nOutput is input delayed by one clock period.",
    "output": "Q sequence after each clock: 1, 1, 0, 1.",
    "exercise": "Convert a JK flip-flop into a T flip-flop by choosing J and K, and verify with characteristic equation.",
    "mistake": "Using level-triggered JK with J=K=1 and long clock pulse, causing race-around multiple toggles.",
    "interview": {
     "q": "Practice (GATE-style MCQ): JK flip-flop with J=1,K=1 and Q=0 gives Qnext? (A)0 (B)1 (C)Invalid (D)Unchanged",
     "a": "Answer (B) 1. J=K=1 toggles the state."
    }
   },
   {
    "title": "Counters and registers",
    "definition": "Counters cycle through a sequence of states, synchronous when all flip-flops share one clock and asynchronous (ripple) when each clocks the next. Registers shift or store parallel data, and ring or Johnson counters use feedback. GATE tests modulus, flip-flop count, ripple delay and state sequences.",
    "points": [
     "Mod-n counter needs ceil(log2 n) flip-flops",
     "Ripple counter max frequency limited by total propagation delay n x t_pd",
     "Ring counter: n flip-flops, n states; Johnson: n flip-flops, 2n states",
     "Shift register: serial-in serial-out delays data by n clocks"
    ],
    "code": "Design mod-10 (decade) counter.\nNeed ceil(log2 10)=4 flip-flops (16 states, use 10).\nCount 0..9 then reset to 0 using NAND of Q3 and Q1 (1010 detection) to clear.",
    "output": "Decade counter uses 4 flip-flops, resetting after state 9.",
    "exercise": "How many flip-flops for mod-60 counter, and what is max clock frequency if each flip-flop delay is 10 ns in ripple form?",
    "mistake": "Assuming mod-n needs n flip-flops. It needs log2 n, rounded up.",
    "interview": {
     "q": "Practice (GATE-style NAT): States in a 5-bit Johnson counter?",
     "a": "Answer 10. Johnson counter gives 2n=10 states."
    }
   }
  ]
 },
 {
  "title": "Module 3: Computer Organization and Architecture",
  "assignment": "For a 5-stage pipeline, compute CPI and speedup for 100 instructions with given stall cycles, then compute average memory access time for a two-level cache with stated hit rates and penalties. Show formulas before substituting numbers.",
  "test": [
   {
    "q": "AMAT with hit time 1 ns, miss rate 5%, miss penalty 100 ns is",
    "options": [
     "1 ns",
     "5 ns",
     "6 ns",
     "100 ns"
    ],
    "answer": 2
   },
   {
    "q": "In a 5-stage pipeline, ideal CPI is",
    "options": [
     "5",
     "1",
     "0.2",
     "2"
    ],
    "answer": 1
   },
   {
    "q": "Which addressing mode uses PC plus offset?",
    "options": [
     "Immediate",
     "Register",
     "PC-relative",
     "Stack"
    ],
    "answer": 2
   }
  ],
  "topics": [
   {
    "title": "Computer organization fundamentals",
    "definition": "Computer organization describes how hardware units - CPU, memory, I/O and buses - are connected and controlled, while architecture is what the programmer sees. The von Neumann model stores instructions and data in one memory, creating the fetch-execute cycle. GATE tests performance equations, bus widths and the memory hierarchy idea.",
    "points": [
     "CPU time = instruction count x CPI x clock cycle time",
     "Von Neumann bottleneck: single path between CPU and memory",
     "Word size, address bus width and data bus width are distinct",
     "Amdahl law: speedup limited by non-parallel fraction"
    ],
    "code": "Program: 2x10^9 instructions, CPI=1.5, clock 3 GHz.\nCycles=2x10^9 x 1.5=3x10^9.\nTime=3x10^9 / 3x10^9 per sec = 1 second.",
    "output": "Execution time = 1 second.",
    "exercise": "If 80% of a program is parallelised on 4 cores, compute speedup by Amdahl law.",
    "mistake": "Confusing clock rate with performance. Higher GHz with worse CPI can be slower overall.",
    "interview": {
     "q": "Practice (GATE-style NAT): 10^9 instructions, CPI 2, 2 GHz clock. Time in seconds?",
     "a": "Answer 1. Cycles=2x10^9, divided by 2x10^9 Hz = 1 s."
    }
   },
   {
    "title": "Instruction set architecture",
    "definition": "The instruction set architecture defines instructions, registers, data types and addressing modes visible to software. RISC designs use simple fixed-length instructions and load-store access, while CISC offers complex variable-length instructions. GATE compares RISC/CISC, counts instruction formats and computes bits for opcode fields.",
    "points": [
     "RISC: fixed length, load-store, many registers, simple decoding",
     "CISC: variable length, memory operands allowed, complex instructions",
     "Opcode bits: n instructions need ceil(log2 n) bits",
     "Expanding opcode gives more short instructions by reserving prefixes"
    ],
    "code": "16-bit instruction, 4-bit opcode, two register fields of 4 bits each.\nRemaining bits=16-4-4-4=4 bits for immediate/offset.\nRegisters addressable=2^4=16, opcodes=16.",
    "output": "Format leaves 4 bits for immediate; 16 registers and 16 opcodes.",
    "exercise": "Design expanding opcode: 3 instructions of one format and many of another in 8 bits; count possibilities.",
    "mistake": "Assuming more instructions always means faster. Simple instructions with low CPI often win.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Load-store architecture means? (A)ALU ops only on registers (B)No registers (C)No memory (D)Stack only",
     "a": "Answer (A). Only load/store touch memory; ALU works on registers."
    }
   },
   {
    "title": "Addressing modes",
    "definition": "Addressing modes specify how an instruction finds its operand: immediate, register, direct, indirect, indexed, base-register and PC-relative among others. Each mode trades instruction size, flexibility and memory accesses. GATE asks to compute effective address and count memory references per mode.",
    "points": [
     "Immediate: operand in instruction, zero memory access for operand",
     "Indirect: instruction points to address of operand, extra memory access",
     "Indexed: EA = base register + index / displacement",
     "PC-relative: EA = PC + offset, used for branches"
    ],
    "code": "Instruction at address 1000, PC after fetch=1004, offset field=50, PC-relative branch.\nEffective target=1004+50=1054.\nIf offset were -20, target=984, a backward branch for loops.",
    "output": "Branch target address = 1054.",
    "exercise": "For base=2000, index=30, displacement=5, compute EA in base-indexed mode and state memory accesses.",
    "mistake": "Using PC value before fetch instead of after. PC-relative uses updated PC, a classic off-by-one trap.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Which mode needs most memory accesses for operand? (A)Immediate (B)Register (C)Indirect (D)Direct",
     "a": "Answer (C) indirect, it follows a pointer in memory first."
    }
   },
   {
    "title": "CPU organization",
    "definition": "CPU organisation covers datapath and control unit: registers, ALU, buses and the control signals sequencing each instruction. Hardwired control is fast but inflexible; microprogrammed control stores control words in ROM and is easier to modify. GATE tests datapath timing, control word size and single versus multi-cycle design.",
    "points": [
     "Single-cycle: CPI=1 but cycle time set by slowest instruction",
     "Multi-cycle: shorter cycle, CPI>1, hardware reuse",
     "Hardwired control: combinational logic, fast",
     "Microprogrammed: control store holds microinstructions"
    ],
    "code": "Microprogram: 64 microinstructions, each control word 20 bits plus next-address field.\nNext address needs log2 64=6 bits.\nControl store size=64 x (20+6)=1664 bits.",
    "output": "Control store = 64 words x 26 bits = 1664 bits.",
    "exercise": "Compare single-cycle and multi-cycle for load (5 steps) vs jump (3 steps) in total time.",
    "mistake": "Thinking CPI=1 always fastest. A long cycle time can make single-cycle slower overall.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Microprogrammed control is mainly? (A)Faster (B)Easier to modify (C)No ROM (D)Only for RISC",
     "a": "Answer (B) easier to modify and design complex control."
    }
   },
   {
    "title": "ALU",
    "definition": "The arithmetic logic unit performs addition, subtraction, AND, OR, shifts and comparisons, setting flags such as zero, carry, sign and overflow. Fast adders use carry lookahead to compute carries in parallel instead of rippling. GATE tests flag behaviour, adder delay and Booth multiplication basics.",
    "points": [
     "Flags: Z zero, C carry, S sign, V overflow",
     "Carry lookahead: generate G=A.B, propagate P=A xor B",
     "Overflow in signed addition: same-sign inputs, opposite-sign result",
     "Shifting left by 1 multiplies by 2 (if no overflow)"
    ],
    "code": "Add 0111 (7) + 0001 (1) in 4-bit signed.\nResult 1000 = -8. Same-sign positives gave negative: overflow V=1.\nCarry out C=0, Zero Z=0, Sign S=1.",
    "output": "Result 1000 with V=1, S=1, C=0, Z=0 - signed overflow occurred.",
    "exercise": "Compute 5-9 in 4-bit 2's complement and list all four flags.",
    "mistake": "Equating carry flag with overflow. They differ: carry is unsigned, overflow is signed.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Ripple carry adder delay grows as? (A)O(1) (B)O(log n) (C)O(n) (D)O(n^2)",
     "a": "Answer (C) O(n); carry lookahead reduces it to O(log n)."
    }
   },
   {
    "title": "Pipelining",
    "definition": "Pipelining overlaps instruction stages - fetch, decode, execute, memory, write-back - so ideally one instruction finishes every cycle. Speedup approaches number of stages for long instruction streams, minus pipeline fill and drain. GATE computes pipeline time, throughput and speedup with stalls.",
    "points": [
     "Ideal speedup = number of stages k (for many instructions)",
     "Time for n instructions, k stages: (k+n-1) cycles",
     "Throughput = n / total time; latency of one instruction unchanged",
     "Pipeline registers between stages add overhead"
    ],
    "code": "k=5 stages, n=100 instructions, no stalls.\nCycles=5+100-1=104.\nNon-pipelined cycles=500. Speedup=500/104=4.81.\nApproaches 5 as n grows.",
    "output": "104 cycles, speedup about 4.81.",
    "exercise": "Compute cycles and speedup for 20 instructions in a 4-stage pipeline with 3 stall cycles total.",
    "mistake": "Claiming pipelining reduces single instruction latency. It improves throughput, latency stays similar.",
    "interview": {
     "q": "Practice (GATE-style NAT): Cycles for 10 instructions in 5-stage pipeline, no stalls?",
     "a": "Answer 14. k+n-1=5+10-1=14."
    }
   },
   {
    "title": "Pipeline hazards",
    "definition": "Hazards are situations preventing the next instruction from executing in its cycle: structural (resource conflict), data (dependence) and control (branch) hazards. Forwarding, stalling, branch prediction and delayed branching are standard fixes. GATE traces dependencies and counts stall cycles in code fragments.",
    "points": [
     "RAW data hazard: read after write on same register",
     "Forwarding/bypassing removes most ALU-to-ALU stalls",
     "Load-use hazard still needs 1 stall even with forwarding",
     "Control hazard: branch outcome unknown at fetch time"
    ],
    "code": "ADD R1,R2,R3 followed by SUB R4,R1,R5 (uses R1).\nWithout forwarding: SUB must wait until write-back, 2 stalls in 5-stage pipe.\nWith forwarding from EX/MEM: result forwarded, 0 stalls.",
    "output": "2 stalls without forwarding; 0 stalls with forwarding.",
    "exercise": "Insert NOPs or reorder instructions to remove stalls in a load followed by dependent add.",
    "mistake": "Assuming forwarding fixes load-use hazard. Load data arrives after MEM stage, so one bubble remains.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Which is a control hazard cause? (A)Cache miss (B)Branch instruction (C)Register write (D)ALU delay",
     "a": "Answer (B) branch instruction."
    }
   },
   {
    "title": "Cache memory",
    "definition": "Cache is small fast memory exploiting temporal and spatial locality, organised as direct-mapped, set-associative or fully associative. An address splits into tag, index and offset fields. GATE computes field sizes, hit/miss for access sequences, AMAT and replacement effects.",
    "points": [
     "Address = tag | index | block offset; offset bits = log2 block size",
     "Sets = cache size / (block size x associativity)",
     "AMAT = hit time + miss rate x miss penalty",
     "LRU replacement evicts least recently used block"
    ],
    "code": "Cache 32 KB, block 64 B, 4-way associative, 32-bit address.\nOffset=log2 64=6 bits. Sets=32768/(64x4)=128, index=7 bits.\nTag=32-7-6=19 bits.",
    "output": "Offset 6 bits, index 7 bits, tag 19 bits.",
    "exercise": "Trace accesses 0,64,0,128,0 on a direct-mapped cache with 2 sets of 64B blocks; mark hits and misses.",
    "mistake": "Using cache size directly for index bits in associative cache. Divide by associativity first.",
    "interview": {
     "q": "Practice (GATE-style NAT): Miss rate 2%, hit 1 ns, penalty 50 ns. AMAT in ns?",
     "a": "Answer 2. 1 + 0.02x50 = 2 ns."
    }
   },
   {
    "title": "Main memory",
    "definition": "Main memory (RAM) holds running programs, addressed by rows and columns in DRAM with refresh, while SRAM is faster and used for cache. Memory interleaving spreads consecutive addresses across banks to increase bandwidth. GATE tests address decoding chips needed, bandwidth and interleaving calculations.",
    "points": [
     "Chips needed = (total capacity / chip capacity) with width matching",
     "Bandwidth = bus width in bytes x transfer rate",
     "Interleaving: address bits select bank for parallel access",
     "DRAM needs refresh; SRAM does not"
    ],
    "code": "Build 1 MB memory from 256K x 4-bit chips.\nWidth: need 8/4=2 chips per row. Depth: 1M/256K=4 rows.\nTotal chips=2x4=8.",
    "output": "8 chips of 256Kx4 build 1 MB (1M x 8).",
    "exercise": "How many 64Kx8 chips build 512 KB, and how many address lines does the memory need?",
    "mistake": "Counting only capacity ratio and forgetting bit-width. Both depth and width must match.",
    "interview": {
     "q": "Practice (GATE-style NAT): Address lines for 4 MB byte-addressable memory?",
     "a": "Answer 22. 4 MB = 2^22 bytes."
    }
   },
   {
    "title": "Virtual memory basics",
    "definition": "Virtual memory gives each process a large private address space, translated by page tables with TLB caching translations. Page faults bring pages from disk, making effective access time very sensitive to fault rate. This topic bridges organisation and OS; GATE tests translation steps and effective access time.",
    "points": [
     "Virtual address = page number | offset; offset unchanged in translation",
     "TLB hit avoids page-table memory access",
     "Effective access time rises sharply with page fault rate",
     "Page size larger: smaller page table, more internal fragmentation"
    ],
    "code": "TLB hit time 10 ns, memory 100 ns, TLB hit ratio 90%.\nHit: 10+100=110 ns. Miss: 10+100(page table)+100(data)=210 ns.\nEAT=0.9x110+0.1x210=99+21=120 ns.",
    "output": "Effective access time = 120 ns.",
    "exercise": "Recompute EAT with 2-level page table and same TLB hit ratio; compare.",
    "mistake": "Forgetting data access after page table walk. Translation plus data means at least two accesses on TLB miss.",
    "interview": {
     "q": "Practice (GATE-style MCQ): TLB mainly reduces? (A)Page faults (B)Address translation time (C)Disk size (D)Fragmentation",
     "a": "Answer (B) address translation time."
    }
   },
   {
    "title": "I/O organization",
    "definition": "I/O organisation connects devices through controllers using programmed I/O, interrupt-driven I/O or DMA. DMA transfers blocks directly between device and memory, freeing CPU except for setup and completion interrupt. GATE computes transfer times, interrupt overhead and DMA versus programmed comparisons.",
    "points": [
     "Programmed I/O: CPU polls status, wastes cycles",
     "Interrupt I/O: device signals when ready, CPU context switches",
     "DMA: controller moves block, cycle stealing from bus",
     "Memory-mapped I/O shares address space; isolated I/O has separate space"
    ],
    "code": "Transfer 10 KB by DMA at 10 MB/s; CPU setup 5 microseconds.\nTransfer time=10240/10^7=1.024 ms, CPU free during it.\nProgrammed I/O at 1 microsecond per byte would occupy CPU 10.24 ms.",
    "output": "DMA finishes in about 1.03 ms with CPU mostly free; programmed I/O blocks CPU about 10.24 ms.",
    "exercise": "A device interrupts every 100 microseconds, handler takes 5 microseconds. Compute CPU overhead percentage.",
    "mistake": "Thinking DMA needs no CPU at all. CPU still sets up registers and handles completion interrupt.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Best for bulk disk transfer? (A)Polling (B)Programmed I/O (C)DMA (D)Busy waiting",
     "a": "Answer (C) DMA."
    }
   }
  ]
 },
 {
  "title": "Module 4: Programming and Data Structures",
  "assignment": "Write C programs for reversing a linked list, checking balanced parentheses with a stack, and level-order tree traversal with a queue. For each, state time and space complexity and test with empty and single-element inputs.",
  "test": [
   {
    "q": "Worst-case search in a balanced BST with n nodes is",
    "options": [
     "O(1)",
     "O(log n)",
     "O(n)",
     "O(n log n)"
    ],
    "answer": 1
   },
   {
    "q": "Which structure gives LIFO order?",
    "options": [
     "Queue",
     "Stack",
     "Heap",
     "Graph"
    ],
    "answer": 1
   },
   {
    "q": "In C, *p where p points to int x gives",
    "options": [
     "Address of x",
     "Value of x",
     "Size of x",
     "Type of x"
    ],
    "answer": 1
   }
  ],
  "topics": [
   {
    "title": "C programming fundamentals",
    "definition": "C fundamentals for GATE include data types, operators, precedence, control flow, functions, storage classes and parameter passing. Integer division, operator precedence and short-circuit evaluation cause most trick questions. Output-prediction questions require exact simulation, not approximate reading.",
    "points": [
     "Integer division truncates: 7/2=3, 7%2=1; -7/2=-3 in C99",
     "Precedence: * / % above + - above relational above && above ||",
     "&& and || short-circuit: right side may not evaluate",
     "static local retains value between calls; auto does not"
    ],
    "code": "int a=5; printf(\"%d %d\", a++, ++a);\nEvaluation order of arguments is unspecified in C.\nDifferent compilers may print 5 7 or 6 7.\nSuch code is undefined/unspecified - GATE tests recognising this.",
    "output": "Output is unspecified; modifying a twice without sequence point is not portable.",
    "exercise": "Predict output: int x=10; if(x>5 && ++x>10) printf(\"%d\",x); Trace short-circuit.",
    "mistake": "Assuming left-to-right argument evaluation in printf. C does not guarantee it.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Value of 2+3*4%5 in C is? (A)14 (B)4 (C)20 (D)2",
     "a": "Answer (B) 4. 3*4=12, 12%5=2, 2+2=4."
    }
   },
   {
    "title": "Pointers",
    "definition": "A pointer stores an address, dereferencing accesses the pointed value, and pointer arithmetic scales by the size of the pointed type. Arrays decay to pointers in most expressions, so a[i] equals *(a+i). GATE tests pointer arithmetic, pointer to pointer, dangling pointers and function pointers at a basic level.",
    "points": [
     "p+1 advances by sizeof(*p) bytes",
     "a[i] is identical to *(a+i); i[a] also works",
     "&*p = p and *&x = x",
     "NULL pointer must not be dereferenced"
    ],
    "code": "int a[]={10,20,30,40}; int *p=a;\nprintf(\"%d %d\", *(p+2), p[3]);\np+2 points to a[2]=30; p[3]=a[3]=40.",
    "output": "Prints 30 40.",
    "exercise": "Swap two integers using pointers in a function and explain why pass-by-value swap fails.",
    "mistake": "Adding 1 to a pointer expecting 1 byte movement. It moves by element size, e.g. 4 bytes for int.",
    "interview": {
     "q": "Practice (GATE-style MCQ): If int is 4 bytes and p=1000 (int*), p+3 is? (A)1003 (B)1012 (C)1004 (D)1030",
     "a": "Answer (B) 1012. 1000+3x4."
    }
   },
   {
    "title": "Recursion",
    "definition": "Recursion solves a problem by calling itself on smaller input until a base case stops the calls. Each call adds a stack frame, so depth costs memory and missing base case causes stack overflow. GATE traces recursive functions, counts calls and converts recursion to recurrence relations.",
    "points": [
     "Every recursion needs base case and progress toward it",
     "Call stack depth = maximum nesting of calls",
     "Tail recursion can be optimised to loop by compiler",
     "Recurrence T(n) describes recursive running time"
    ],
    "code": "fact(n): if n<=1 return 1 else return n*fact(n-1).\nfact(4)=4*fact(3)=4*3*fact(2)=4*3*2*fact(1)=24.\nMaximum stack depth 4 frames.",
    "output": "fact(4)=24 with 4 nested calls.",
    "exercise": "Trace fib(5) call tree and count total calls; explain exponential blowup without memoisation.",
    "mistake": "Forgetting base case or making recursive call with same n, causing infinite recursion.",
    "interview": {
     "q": "Practice (GATE-style NAT): Calls made by naive fib(4) including the first call? fib(0)=fib(1)=1 base.",
     "a": "Answer 9. Call counts: C(0)=C(1)=1, C(2)=3, C(3)=5, C(4)=9."
    }
   },
   {
    "title": "Arrays",
    "definition": "An array stores same-type elements contiguously, giving O(1) access by index but O(n) insertion or deletion in the middle. Row-major order decides address calculation for 2D arrays in C. GATE tests address formulas, searching bounds and array-based algorithm complexity.",
    "points": [
     "Address a[i] = base + i x element size (0-indexed)",
     "2D row-major: base + (i x cols + j) x size",
     "Access O(1); insert/delete middle O(n) due to shifting",
     "Array name decays to pointer to first element"
    ],
    "code": "int a[3][4], base 1000, element 4 bytes. Address of a[2][1]?\nOffset elements=2x4+1=9. Bytes=36.\nAddress=1000+36=1036.",
    "output": "a[2][1] is at address 1036.",
    "exercise": "Compute address of a[1][2] in column-major order for same array and compare.",
    "mistake": "Using rows instead of columns in row-major formula. Stride is number of columns.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Inserting at beginning of n-array costs? (A)O(1) (B)O(log n) (C)O(n) (D)O(n^2)",
     "a": "Answer (C) O(n), all elements shift."
    }
   },
   {
    "title": "Strings",
    "definition": "Strings in C are char arrays ending with null character '\\0', so a string of length n needs n+1 bytes. Library functions like strlen, strcpy and strcmp rely on that terminator. GATE tests string output, manual implementations and pattern matching basics like naive search complexity.",
    "points": [
     "String literal automatically null-terminated; char s[]=\"hi\" uses 3 bytes",
     "strlen counts characters before '\\0', O(n)",
     "strcmp returns 0 only when strings equal",
     "Naive pattern search worst case O(n x m)"
    ],
    "code": "char s[]=\"GATE\"; printf(\"%d %d\", sizeof(s), strlen(s));\nsizeof includes null: 5. strlen excludes null: 4.",
    "output": "Prints 5 4.",
    "exercise": "Write a function to reverse a string in place using two pointers, O(n) time O(1) extra space.",
    "mistake": "Allocating exactly n bytes for n-character string and forgetting the null terminator, causing overflow.",
    "interview": {
     "q": "Practice (GATE-style MCQ): char *p=\"abc\"; p[0]='x'; This is? (A)Fine (B)Undefined, literal is read-only (C)Prints xbc (D)Compile error always",
     "a": "Answer (B). Modifying string literal is undefined behaviour."
    }
   },
   {
    "title": "Linked lists",
    "definition": "A linked list chains nodes with data and next pointers, allowing O(1) insertion at a known position but O(n) search and no random access. Variants include singly, doubly and circular lists. GATE tests reversal, cycle detection with Floyd pointers, middle element and insertion/deletion pointer updates.",
    "points": [
     "Insert at head O(1); search O(n); no index access",
     "Floyd cycle detection: slow moves 1, fast moves 2; meet means cycle",
     "Doubly list: extra prev pointer, deletion easier, more memory",
     "Circular list: last node points back to head"
    ],
    "code": "List 1->2->3->NULL. Reverse iteratively:\nprev=NULL,curr=1: next=2, 1->NULL, prev=1,curr=2.\nSimilarly 2->1, then 3->2. Head=3: 3->2->1.",
    "output": "Reversed list 3->2->1 in O(n) time, O(1) extra space.",
    "exercise": "Find middle node in one pass using slow/fast pointers and state which middle for even length.",
    "mistake": "Losing the rest of list by overwriting next before saving it during insertion or reversal.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Deleting a given node (not tail) in singly list with only its pointer can be done by? (A)Impossible (B)Copy next data, delete next (C)Traverse from head only (D)Sort list",
     "a": "Answer (B). Copy successor data and bypass successor node."
    }
   },
   {
    "title": "Stacks",
    "definition": "A stack is last-in-first-out, with push and pop at the top, used for expression evaluation, parentheses matching, recursion and undo. Infix to postfix conversion uses operator precedence with a stack. GATE tests postfix evaluation, conversion traces and stack permutation possibilities.",
    "points": [
     "Push/pop/peek O(1)",
     "Postfix evaluation: operand push, operator pops two operands",
     "Parentheses matching: push opening, match closing",
     "Function call stack stores return address and locals"
    ],
    "code": "Evaluate postfix 5 3 + 2 * :\nPush 5, push 3, + pops 3,5 pushes 8.\nPush 2, * pops 2,8 pushes 16.",
    "output": "Result 16, i.e. (5+3)x2.",
    "exercise": "Convert infix A+B*C-D to postfix showing stack contents at each step.",
    "mistake": "Popping operands in wrong order for subtraction/division in postfix: first popped is right operand.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Postfix of A*(B+C) is? (A)ABC+* (B)AB+C* (C)A*BC+ (D)ABC*+",
     "a": "Answer (A) ABC+*."
    }
   },
   {
    "title": "Queues",
    "definition": "A queue is first-in-first-out, with enqueue at rear and dequeue at front, used in BFS, scheduling and buffering. Circular queues reuse array space with modulo arithmetic, and deques allow both ends. GATE tests circular queue full/empty conditions and queue-based algorithm traces.",
    "points": [
     "Enqueue/dequeue O(1) with front and rear pointers",
     "Circular queue full: (rear+1)%size == front (one slot wasted)",
     "BFS uses queue; DFS uses stack",
     "Priority queue is usually heap, not FIFO"
    ],
    "code": "Circular queue size 5, front=3, rear=2 where rear is next insertion slot.\nElements occupy slots 3,4,0,1 (4 elements), slot 2 kept empty.\nFull check: (rear+1)%5=(2+1)%5=3=front, so queue is full.\nDequeue from slot3, front becomes 4, freeing space for enqueue at slot2.",
    "output": "Queue is full with 4 elements in size 5 (one slot wasted); after dequeue, enqueue at slot 2 is allowed.",
    "exercise": "Simulate enqueue/dequeue sequence on size-4 circular queue and mark front/rear each step.",
    "mistake": "Using front==rear for both empty and full without a count or wasted slot, making states ambiguous.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Which traversal uses a queue? (A)DFS (B)BFS (C)Inorder (D)Postorder",
     "a": "Answer (B) BFS explores level by level."
    }
   },
   {
    "title": "Trees",
    "definition": "A tree is a hierarchical structure with root, children, leaves and height, and binary trees limit each node to two children. Traversals inorder, preorder, postorder and level-order visit nodes in defined sequences. GATE tests traversal reconstruction, height/node relations and full/complete/perfect tree properties.",
    "points": [
     "Binary tree height h (edges) has at most 2^(h+1)-1 nodes",
     "Full binary tree: every node 0 or 2 children; leaves = internal + 1",
     "Preorder+inorder uniquely reconstructs a binary tree",
     "Level-order uses queue; other traversals use recursion/stack"
    ],
    "code": "Tree: root 1, left 2 (children 4,5), right 3.\nPreorder: 1 2 4 5 3. Inorder: 4 2 5 1 3.\nPostorder: 4 5 2 3 1. Level-order: 1 2 3 4 5.",
    "output": "Pre 1 2 4 5 3; In 4 2 5 1 3; Post 4 5 2 3 1.",
    "exercise": "Reconstruct tree from preorder 1 2 4 5 3 and inorder 4 2 5 1 3, drawing each split.",
    "mistake": "Thinking preorder+postorder always uniquely reconstructs binary tree. Without full-tree condition it does not.",
    "interview": {
     "q": "Practice (GATE-style NAT): Minimum height (edges) of binary tree with 15 nodes?",
     "a": "Answer 3. Perfect tree height 3 holds 2^4-1=15 nodes."
    }
   },
   {
    "title": "Binary search trees",
    "definition": "A binary search tree keeps left subtree keys smaller and right subtree keys larger than the node, so inorder traversal gives sorted order. Search, insert and delete cost O(h), which is O(log n) when balanced but O(n) when skewed. GATE tests insertion order shape, deletion cases and BST validation bounds.",
    "points": [
     "Inorder of BST is sorted ascending",
     "Search/insert/delete O(h); worst O(n) skewed",
     "Delete: leaf remove; one child bypass; two children use inorder successor",
     "AVL/red-black keep height O(log n) by rotations"
    ],
    "code": "Insert 50,30,70,20,40 into empty BST.\n50 root; 30 left, 70 right; 20 left of 30; 40 right of 30.\nInorder: 20 30 40 50 70 sorted. Height 2 edges.",
    "output": "Balanced shape with root 50, height 2, inorder sorted.",
    "exercise": "Insert keys 1,2,3,4,5 in order, draw skewed tree and state search cost for 5.",
    "mistake": "Checking only parent-child order to validate BST. A node must satisfy bounds from all ancestors.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Inorder traversal of BST gives? (A)Random (B)Sorted order (C)Reverse always (D)Level order",
     "a": "Answer (B) sorted order."
    }
   },
   {
    "title": "Heaps",
    "definition": "A heap is a complete binary tree with heap-order: parent smaller than children in min-heap, larger in max-heap, usually stored in an array. Insert and extract-min cost O(log n), peek O(1), and build-heap is O(n). GATE tests heapify traces, array indices and heap sort complexity.",
    "points": [
     "Array heap: children of i at 2i+1, 2i+2; parent at (i-1)/2",
     "Insert: append then bubble up; extract: move last to root, bubble down",
     "Build heap by heapify bottom-up is O(n), not O(n log n)",
     "Heap sort: O(n log n) time, O(1) extra space, not stable"
    ],
    "code": "Min-heap array [2,5,3,9,7]. Extract min:\nRemove 2, move last 7 to root: [7,5,3,9].\nBubble down: swap with smaller child 3: [3,5,7,9]. Valid heap.",
    "output": "Extracted 2; new heap [3,5,7,9].",
    "exercise": "Insert 1 into heap [3,5,7,9] showing bubble-up swaps.",
    "mistake": "Claiming heap array is sorted. Only root is extreme; rest is partially ordered.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Build-heap complexity for n elements is? (A)O(n log n) (B)O(n) (C)O(log n) (D)O(n^2)",
     "a": "Answer (B) O(n) by bottom-up heapify analysis."
    }
   },
   {
    "title": "Graph representation",
    "definition": "Graphs are stored as adjacency matrix, adjacency list or edge list, trading space against query speed. Matrix gives O(1) edge check but O(V^2) space; list gives O(V+E) space and fast neighbour iteration. GATE computes storage, degree from matrix and traversal complexity under each representation.",
    "points": [
     "Adjacency matrix space O(V^2); edge check O(1)",
     "Adjacency list space O(V+E); neighbours iterated in degree time",
     "BFS/DFS: O(V+E) with list, O(V^2) with matrix",
     "Undirected matrix symmetric; row sum = degree"
    ],
    "code": "Undirected graph 4 vertices, edges 1-2,2-3,3-1,3-4.\nDegrees: deg1=2,deg2=2,deg3=3,deg4=1. Sum=8=2E, E=4.\nMatrix 16 entries; adjacency list stores 8 directed entries.",
    "output": "Degrees 2,2,3,1; matrix 16 cells versus list 8 entries.",
    "exercise": "For sparse graph V=1000,E=2000 compare matrix vs list memory in entries.",
    "mistake": "Choosing matrix for huge sparse graph, wasting O(V^2) memory and traversal time.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Best representation for sparse graph traversal? (A)Matrix (B)Adjacency list (C)Edge matrix only (D)Incidence matrix",
     "a": "Answer (B) adjacency list, O(V+E)."
    }
   },
   {
    "title": "Hashing",
    "definition": "Hashing maps keys to table slots with a hash function, resolving collisions by chaining or open addressing such as linear probing. Load factor alpha = n/m controls performance, average O(1) when table is not overloaded. GATE computes probe sequences, clustering effects and expected probes.",
    "points": [
     "Load factor alpha=n/m; chaining average search O(1+alpha)",
     "Linear probing: h, h+1, h+2... causes primary clustering",
     "Quadratic probing reduces primary clustering; double hashing best",
     "Good hash distributes keys uniformly; division method h=k mod m"
    ],
    "code": "Table size 7, h(k)=k mod 7, linear probing. Insert 10,17,24.\n10->3. 17->3 occupied, probe 4. 24->3,4 occupied, probe 5.\nFinal: slot3=10, slot4=17, slot5=24.",
    "output": "Keys placed at slots 3,4,5 after probing.",
    "exercise": "Insert same keys with chaining and compare search cost for key 24.",
    "mistake": "Forgetting deleted slots in open addressing need tombstones, else search stops early and misses keys.",
    "interview": {
     "q": "Practice (GATE-style NAT): Load factor with 30 keys in table size 40 is?",
     "a": "Answer 0.75. 30/40=0.75."
    }
   }
  ]
 },
 {
  "title": "Module 5: Algorithms",
  "assignment": "Implement binary search, merge sort and Dijkstra on small inputs, trace each step in a table, and write the recurrence or invariant that proves correctness and complexity for each.",
  "test": [
   {
    "q": "Merge sort worst-case time is",
    "options": [
     "O(n)",
     "O(n log n)",
     "O(n^2)",
     "O(log n)"
    ],
    "answer": 1
   },
   {
    "q": "Dijkstra fails with",
    "options": [
     "Positive weights",
     "Negative edge weights",
     "Undirected graph",
     "Heap"
    ],
    "answer": 1
   },
   {
    "q": "0/1 knapsack is solved optimally by",
    "options": [
     "Greedy by ratio",
     "Dynamic programming",
     "BFS",
     "Sorting only"
    ],
    "answer": 1
   }
  ],
  "topics": [
   {
    "title": "Algorithm analysis",
    "definition": "Algorithm analysis measures time and space as functions of input size, considering worst, average and best cases. Correctness is argued with loop invariants, and efficiency with growth rates ignoring constants. GATE asks to count operations in nested loops and compare algorithms asymptotically.",
    "points": [
     "Worst case gives guarantee; average needs input distribution",
     "Count dominant operations in innermost loop",
     "Space includes input, auxiliary and recursion stack",
     "Loop invariant: true before, during and after loop"
    ],
    "code": "for i=1..n: for j=1..i: print.\nInner runs 1+2+...+n=n(n+1)/2 times.\nTime Theta(n^2), extra space O(1).",
    "output": "Prints n(n+1)/2 times; Theta(n^2) time.",
    "exercise": "Count executions in loop where inner variable doubles each time (j=1;j<n;j*=2) inside outer n loop.",
    "mistake": "Counting lines of code instead of executions. Nested loop body may run n^2 times.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Loop i=n; while i>1: i=i/2 runs? (A)O(n) (B)O(log n) (C)O(n log n) (D)O(1)",
     "a": "Answer (B) O(log n)."
    }
   },
   {
    "title": "Asymptotic notations",
    "definition": "Big-O bounds growth from above, Omega from below and Theta tightly from both sides, for sufficiently large n. Comparing functions uses limits, logarithms and known hierarchies from log n to n! . GATE tests ordering functions and proving or disproving bounds with constants.",
    "points": [
     "f=O(g) if f<=c g for n>=n0, some c>0",
     "f=Theta(g) iff f=O(g) and f=Omega(g)",
     "Hierarchy: log n < n < n log n < n^2 < 2^n < n!",
     "Log base does not matter asymptotically; exponent base does"
    ],
    "code": "Compare n^2 and 100n log n for large n.\nRatio n^2/(n log n)=n/log n tends to infinity.\nSo n^2 grows faster; 100n log n = O(n^2) but not Theta(n^2).",
    "output": "n^2 dominates 100n log n eventually despite constant 100.",
    "exercise": "Order: 2^n, n^3, n log n, sqrt(n), n! by growth and justify one adjacent pair by limit.",
    "mistake": "Saying O(n^2) algorithm is always slower than O(n log n) for all n. Constants matter for small n.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Which grows fastest? (A)n^2 (B)2^n (C)n log n (D)n^3",
     "a": "Answer (B) 2^n exponential beats polynomial."
    }
   },
   {
    "title": "Searching and sorting",
    "definition": "Searching ranges from linear O(n) to binary O(log n) on sorted data, while sorting algorithms differ in comparisons, stability and extra space. Comparison sorting needs Omega(n log n), but counting/radix sort beat it using key structure. GATE tests traces, stability, pivot behaviour and lower bounds.",
    "points": [
     "Binary search needs sorted array, O(log n)",
     "Merge sort stable O(n log n), O(n) extra; quicksort average O(n log n), worst O(n^2)",
     "Heap sort O(n log n) in-place, not stable",
     "Counting sort O(n+k) when key range k small"
    ],
    "code": "Binary search 23 in [5,9,14,23,31,40]:\nmid index2=14<23, search right half [23,31,40].\nmid=31>23, search [23], found at index3. 3 comparisons.",
    "output": "Found 23 at index 3 in 3 comparisons.",
    "exercise": "Trace one partition step of quicksort with last-element pivot on [7,2,9,4,3].",
    "mistake": "Applying binary search to unsorted data or linked list expecting O(log n); linked list middle access is O(n).",
    "interview": {
     "q": "Practice (GATE-style MCQ): Which sort is stable? (A)Heap sort (B)Quick sort typical (C)Merge sort (D)Selection sort typical",
     "a": "Answer (C) merge sort."
    }
   },
   {
    "title": "Divide and conquer",
    "definition": "Divide and conquer splits problem into subproblems, solves recursively and combines results, as in merge sort, quicksort and binary search. Recurrences T(n)=aT(n/b)+f(n) are solved by Master theorem. GATE focuses on recurrence solving and recognising when combine step dominates.",
    "points": [
     "Merge sort T(n)=2T(n/2)+O(n)=O(n log n)",
     "Binary search T(n)=T(n/2)+O(1)=O(log n)",
     "Karatsuba multiplication O(n^1.58) beats naive O(n^2)",
     "Master theorem cases compare f(n) with n^(log_b a)"
    ],
    "code": "T(n)=4T(n/2)+n. Here a=4,b=2, n^(log_2 4)=n^2.\nf(n)=n is polynomially smaller than n^2, case 1.\nT(n)=Theta(n^2).",
    "output": "T(n)=Theta(n^2) by Master theorem case 1.",
    "exercise": "Solve T(n)=2T(n/2)+n log n and state which Master case or why extended case needed.",
    "mistake": "Applying Master theorem when subproblem sizes unequal like T(n)=T(n/3)+T(2n/3)+n without recursion tree.",
    "interview": {
     "q": "Practice (GATE-style MCQ): T(n)=8T(n/2)+n^2 solves to? (A)Theta(n^2) (B)Theta(n^3) (C)Theta(n^2 log n) (D)Theta(n)",
     "a": "Answer (B) Theta(n^3). n^(log_2 8)=n^3 dominates n^2."
    }
   },
   {
    "title": "Greedy algorithms",
    "definition": "Greedy algorithms make locally best choices hoping for global optimum, valid only when greedy-choice property and optimal substructure hold. Activity selection, Huffman coding and fractional knapsack are classic successes; 0/1 knapsack is classic failure. GATE tests exchange arguments and counterexamples.",
    "points": [
     "Activity selection: pick earliest finishing compatible activity",
     "Fractional knapsack greedy by value/weight ratio works",
     "Huffman: repeatedly merge two smallest frequencies",
     "Greedy needs proof; local optimum not always global"
    ],
    "code": "Activities (start,finish): (1,3),(2,5),(4,6),(6,8),(5,9).\nPick earliest finish (1,3); next compatible earliest finish (4,6); next (6,8).\nTotal 3 activities, optimal.",
    "output": "Selected (1,3),(4,6),(6,8): 3 activities.",
    "exercise": "Give 0/1 knapsack counterexample where ratio-greedy fails but fractional succeeds.",
    "mistake": "Applying greedy to 0/1 knapsack or coin systems without checking canonical property.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Huffman coding minimises? (A)Max code length only (B)Weighted path length (C)Number symbols (D)Alphabet size",
     "a": "Answer (B) weighted external path length."
    }
   },
   {
    "title": "Dynamic programming",
    "definition": "Dynamic programming solves overlapping subproblems once, storing answers in a table, when optimal substructure holds. Top-down memoisation and bottom-up tabulation give same complexity with different overhead. GATE tests DP formulation, table size, transition and reconstructing solution for knapsack, LCS, edit distance.",
    "points": [
     "Identify state, transition, base case, order of filling",
     "0/1 knapsack O(nW) pseudo-polynomial",
     "LCS recurrence: match adds 1 diagonal, else max of top/left",
     "Memoisation turns exponential recursion polynomial"
    ],
    "code": "LCS of ABC and AC: table fill.\nA matches A:1. B vs C no: carry 1. C matches C: diagonal+1=2.\nLCS length 2, sequence AC.",
    "output": "LCS length 2 (AC).",
    "exercise": "Fill knapsack table for items (w,v)=(2,3),(3,4),(4,5), capacity 5, and reconstruct chosen items.",
    "mistake": "Using DP where greedy already optimal and simpler, or forgetting overlapping subproblems requirement.",
    "interview": {
     "q": "Practice (GATE-style MCQ): DP is applicable when problem has? (A)Overlapping subproblems and optimal substructure (B)Only recursion (C)Sorted input (D)Graph cycles",
     "a": "Answer (A)."
    }
   },
   {
    "title": "Backtracking",
    "definition": "Backtracking builds solutions incrementally and abandons partial candidates that violate constraints, searching a state-space tree with pruning. N-Queens, graph colouring, subset sum and Hamiltonian cycle are standard. GATE estimates search tree size and effect of pruning or ordering.",
    "points": [
     "DFS on state-space tree with constraint check at each node",
     "Pruning cuts branches that cannot lead to solution",
     "Worst case still exponential; ordering heuristics help practice",
     "Backtrack restores state after exploring a choice"
    ],
    "code": "Subset sum: set {3,4,5}, target 9.\nTry include 3: need 6 from {4,5}: include 4 need2 fail, exclude4 include5 need1 fail, backtrack.\nExclude 3: include4+5=9 success. Solution {4,5}.",
    "output": "Subset {4,5} sums to 9 found after backtracking from branch containing 3.",
    "exercise": "Trace 4-Queens placement row by row showing first backtrack point.",
    "mistake": "Exploring full permutations without early constraint check, losing pruning benefit.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Backtracking is essentially? (A)BFS (B)DFS with pruning (C)Greedy (D)DP table",
     "a": "Answer (B) depth-first search with pruning."
    }
   },
   {
    "title": "Graph traversal",
    "definition": "Breadth-first search explores level by level with a queue and finds shortest paths in unweighted graphs, while depth-first search dives deep with stack/recursion and yields discovery/finish times. Both run O(V+E) with adjacency lists. GATE traces visit order, parent trees and edge classification.",
    "points": [
     "BFS: queue, distance in edges from source",
     "DFS: stack/recursion, timestamps discover/finish",
     "Both O(V+E) adjacency list",
     "DFS detects cycle in directed graph via back edge to ancestor"
    ],
    "code": "Graph: 1-2,1-3,2-4,3-4. BFS from 1:\nVisit1, enqueue2,3. Visit2 enqueue4. Visit3 (4 seen). Visit4.\nOrder 1,2,3,4; distances 0,1,1,2.",
    "output": "BFS order 1 2 3 4 with distances 0,1,1,2.",
    "exercise": "Run DFS from 1 on same graph, listing discovery/finish times and tree edges.",
    "mistake": "Marking visited at dequeue time in BFS causing duplicate enqueue; mark when enqueuing.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Shortest path in unweighted graph is found by? (A)DFS (B)BFS (C)Prim (D)Kruskal",
     "a": "Answer (B) BFS."
    }
   },
   {
    "title": "Shortest paths",
    "definition": "Shortest path algorithms match graph type: BFS unweighted, Dijkstra non-negative weights with priority queue, Bellman-Ford handles negative edges and detects negative cycles, Floyd-Warshall all pairs. GATE traces relaxation steps and chooses correct algorithm for constraints.",
    "points": [
     "Dijkstra O(E log V) with binary heap, non-negative only",
     "Bellman-Ford O(VE), relax all edges V-1 times",
     "Floyd-Warshall O(V^3) DP over intermediate vertices",
     "Relaxation: if dist[u]+w < dist[v], update dist[v]"
    ],
    "code": "Dijkstra from A: edges A-B4, A-C2, C-B1, B-D5, C-D8.\nDist A0,C2. From C: B=min(4,2+1)=3, D=10.\nFrom B: D=min(10,3+5)=8. Final B3,C2,D8.",
    "output": "Shortest distances: B=3, C=2, D=8 via A-C-B-D.",
    "exercise": "Run Bellman-Ford one iteration order and show distance updates with a negative edge.",
    "mistake": "Running Dijkstra with negative edges; a settled node might later improve.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Negative edges but no negative cycle: use? (A)Dijkstra (B)Bellman-Ford (C)BFS (D)Prim",
     "a": "Answer (B) Bellman-Ford."
    }
   },
   {
    "title": "Minimum spanning trees",
    "definition": "A minimum spanning tree connects all vertices with minimum total edge weight and no cycles, found by Kruskal sorting edges with union-find or Prim growing one tree with a priority queue. Cut property justifies both. GATE traces edge selection and counts MST weight/uniqueness.",
    "points": [
     "MST has V-1 edges, minimum total weight",
     "Kruskal O(E log E): sort edges, add if no cycle (DSU)",
     "Prim O(E log V): grow tree by cheapest crossing edge",
     "Distinct edge weights imply unique MST"
    ],
    "code": "Edges: A-B1,B-C2,A-C4,C-D3,B-D5.\nKruskal picks A-B1, B-C2, next C-D3 (A-C4 would form cycle later skipped order: actually sorted 1,2,3,4,5 picks 1,2,3).\nTotal weight=1+2+3=6, 3 edges for 4 vertices.",
    "output": "MST edges AB,BC,CD with total weight 6.",
    "exercise": "Run Prim starting at A on same graph and compare edge order with Kruskal.",
    "mistake": "Adding cheapest edge overall in Prim even if it does not touch current tree; that is Kruskal logic.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Kruskal mainly uses which structure? (A)Stack (B)Union-Find (C)Queue (D)Hash table only",
     "a": "Answer (B) union-find for cycle checks."
    }
   },
   {
    "title": "Complexity analysis",
    "definition": "Complexity classes P, NP, NP-complete and NP-hard classify decision problems by verification and reduction. A problem in NP has polynomially verifiable certificates; NP-complete problems are hardest in NP via polynomial reductions. GATE tests class membership, reduction direction and examples like SAT, clique, TSP decision.",
    "points": [
     "P: solvable in polynomial time; NP: verifiable in polynomial time",
     "NP-complete: in NP and every NP problem reduces to it",
     "Reduction A to B: solving B solves A; direction matters",
     "Optimisation TSP is NP-hard; decision TSP is NP-complete"
    ],
    "code": "Show clique decision in NP: certificate is set of k vertices.\nVerifier checks all pairs among them are edges: O(k^2) checks.\nPolynomial verification, so clique is in NP.",
    "output": "Clique certificate verified in O(k^2), hence in NP.",
    "exercise": "Explain why proving P=NP would follow from polynomial algorithm for SAT alone.",
    "mistake": "Reducing in wrong direction: to prove B hard, reduce known hard A to B, not B to A.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Which is NP-complete? (A)Sorting (B)SAT (C)Shortest path (D)MST",
     "a": "Answer (B) SAT, first proved NP-complete."
    }
   }
  ]
 },
 {
  "title": "Module 6: Theory of Computation",
  "assignment": "Design a DFA for strings ending with 01, an NFA for strings containing 101, convert one regular expression to a grammar, and classify five given languages in the Chomsky hierarchy with one-line justifications.",
  "test": [
   {
    "q": "Language a^n b^n (n>=0) is",
    "options": [
     "Regular",
     "Context-free not regular",
     "Only recursively enumerable",
     "Finite"
    ],
    "answer": 1
   },
   {
    "q": "DFA with n states, equivalent NFA minimum states can be",
    "options": [
     "Always n",
     "At most n, possibly fewer",
     "Always 2^n",
     "Infinite"
    ],
    "answer": 1
   },
   {
    "q": "Halting problem is",
    "options": [
     "Decidable",
     "Undecidable",
     "Regular",
     "Context-free"
    ],
    "answer": 1
   }
  ],
  "topics": [
   {
    "title": "Formal languages",
    "definition": "A formal language is a set of strings over an alphabet, studied through grammars that generate and automata that accept them. Operations like union, concatenation and Kleene star build new languages. GATE tests string counting, language operations and distinguishing language from grammar.",
    "points": [
     "Alphabet Sigma finite symbols; Sigma* all strings including empty",
     "Language is subset of Sigma*; empty language differs from {epsilon}",
     "Kleene star L* includes epsilon and repetitions; L+ excludes epsilon unless in L",
     "Grammar generates, automaton recognises same language"
    ],
    "code": "Sigma={a,b}. Strings of length exactly 2: aa,ab,ba,bb = 2^2=4.\nLength at most 2: 1+2+4=7 including epsilon.\nIf L={ab}, L*={epsilon,ab,abab,...}.",
    "output": "4 strings length 2; 7 strings length at most 2.",
    "exercise": "List L^2 and L* up to length 4 for L={a,bb} over alphabet {a,b}.",
    "mistake": "Confusing empty language (no strings) with language containing empty string {epsilon}.",
    "interview": {
     "q": "Practice (GATE-style NAT): Strings over {0,1} of length exactly 5?",
     "a": "Answer 32. 2^5=32."
    }
   },
   {
    "title": "Finite automata",
    "definition": "Finite automata have finitely many states and read input symbol by symbol, accepting if they end in a final state. They model regular languages and are used in lexical analysis and protocol design. GATE designs automata for patterns like divisibility, parity and substring conditions.",
    "points": [
     "FA = states, alphabet, transition function, start, finals",
     "No memory beyond current state: cannot count unboundedly",
     "Accept if after whole input state is final",
     "Dead/trap state handles invalid continuations"
    ],
    "code": "DFA for binary strings divisible by 3: states remainders 0,1,2.\nStart/final state 0. On bit b: r -> (2r+b) mod3.\nInput 110=6: 0-1->1, -1->0 (3 mod3), -0->0 accept.",
    "output": "110 accepted since 6 divisible by 3; remainder-state DFA works.",
    "exercise": "Design DFA for strings over {a,b} with even number of a's, minimising states.",
    "mistake": "Trying to count equal a's and b's with finite states; unbounded counting impossible for FA.",
    "interview": {
     "q": "Practice (GATE-style NAT): Minimum DFA states for strings ending with 01 over {0,1}?",
     "a": "Answer 3. States: nothing useful, seen 0, seen 01 (final)."
    }
   },
   {
    "title": "DFA and NFA",
    "definition": "A DFA has exactly one transition per symbol per state, while an NFA may have many, none, or epsilon moves, accepting if any path accepts. Subset construction converts NFA to DFA with at most 2^n states. GATE tests conversion, state counts and equivalence.",
    "points": [
     "DFA deterministic; NFA nondeterministic choices plus epsilon",
     "NFA to DFA subset construction: DFA state = set of NFA states",
     "NFA and DFA accept exactly same class: regular languages",
     "Epsilon closure: states reachable by epsilon moves"
    ],
    "code": "NFA for strings ending in 01 guesses position: start loops on 0,1, on 0 may go to q1, q1 on1 to final q2.\nSubset construction yields DFA states {q0},{q0,q1},{q0,q2} essentially 3 states.\nMatches minimum DFA for ending 01.",
    "output": "NFA with guessing converts to 3-state DFA.",
    "exercise": "Convert NFA accepting (a|b)*abb to DFA by subset construction, listing reachable subsets only.",
    "mistake": "Claiming NFA more powerful than DFA. They are equivalent in language class, NFA only more succinct.",
    "interview": {
     "q": "Practice (GATE-style MCQ): NFA with 4 states converts to DFA with at most? (A)4 (B)8 (C)16 (D)64",
     "a": "Answer (C) 16 = 2^4 subsets."
    }
   },
   {
    "title": "Regular expressions",
    "definition": "Regular expressions describe regular languages using union, concatenation and Kleene star, with shorthand like + and ?. They convert to NFA via Thompson construction and are used in search tools. GATE tests language described by expression, equivalence and shortest string questions.",
    "points": [
     "Operators precedence: star highest, concatenation, union lowest",
     "(a|b)* = all strings over {a,b}",
     "a*b* means some a's then some b's, not interleaved",
     "RE to NFA Thompson; NFA to RE by state elimination"
    ],
    "code": "RE (0|1)*01 describes strings ending with 01.\nShortest string: 01 length2.\n101 matches: prefix1 then 01. 010 does not end 01, rejected.",
    "output": "Language is all binary strings ending in 01; shortest 01.",
    "exercise": "Write RE for strings over {a,b} containing at least two consecutive a's.",
    "mistake": "Reading a*b* as any mix of a and b. Once b starts, no a can follow.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Shortest string in (ab)*a is? (A)epsilon (B)a (C)ab (D)aba",
     "a": "Answer (B) a, zero repetitions then a."
    }
   },
   {
    "title": "Regular languages",
    "definition": "Regular languages are exactly those recognised by finite automata, described by regular expressions and generated by regular grammars. Closure properties and pumping lemma prove non-regularity. GATE heavily tests closure under operations and pumping lemma arguments.",
    "points": [
     "Closed under union, intersection, complement, concatenation, star, reversal",
     "Pumping lemma: long string xyz, |xy|<=p, |y|>0, xy^i z in L all i",
     "Finite languages are regular",
     "Minimal DFA unique up to isomorphism; Myhill-Nerode counts states"
    ],
    "code": "Prove a^n b^n not regular by pumping: assume pumping length p, take s=a^p b^p.\nxy within first p symbols so y is all a's, |y|>0.\nPump up xy^2z has more a's than b's, not in language. Contradiction.",
    "output": "a^n b^n is not regular by pumping lemma.",
    "exercise": "Use closure to show L regular implies reverse(L) regular by reversing DFA transitions idea.",
    "mistake": "Using pumping lemma to prove a language IS regular. It only proves non-regularity; condition is necessary not sufficient.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Which is regular? (A)a^n b^n (B)a*b* (C)palindromes (D)a^n b^n c^n",
     "a": "Answer (B) a*b*."
    }
   },
   {
    "title": "Context-free grammars",
    "definition": "Context-free grammars have productions A -> alpha where left side is single non-terminal, generating languages like balanced parentheses and a^n b^n. Parse trees show derivations; ambiguity means two parse trees for one string. GATE tests grammar design, ambiguity, CNF conversion and derivation counts.",
    "points": [
     "CFG production: single non-terminal on left",
     "Ambiguous grammar: some string has two parse trees / leftmost derivations",
     "Chomsky normal form: A->BC or A->a",
     "CFL closed under union, concatenation, star; not intersection/complement"
    ],
    "code": "Grammar S->aSb | epsilon generates a^n b^n.\nDerive aabb: S=>aSb=>aaSbb=>aabb (S=>epsilon).\nEach a added matches one b, counts equal.",
    "output": "aabb derived in 3 steps; grammar generates a^n b^n.",
    "exercise": "Write grammar for palindromes over {a,b} and derive abba.",
    "mistake": "Calling grammar ambiguous because a string has two derivations that are same parse tree in different order. Ambiguity needs different trees.",
    "interview": {
     "q": "Practice (GATE-style MCQ): S->SS | a is? (A)Unambiguous (B)Ambiguous for aaa (C)Regular only (D)Not CFG",
     "a": "Answer (B). aaa has two parse trees."
    }
   },
   {
    "title": "Pushdown automata",
    "definition": "A pushdown automaton is finite automaton plus a stack, recognising context-free languages by matching nested structure. Acceptance by final state or empty stack are equivalent. GATE designs PDA for a^n b^n, palindromes (nondeterministic) and compares deterministic versus nondeterministic PDA power.",
    "points": [
     "PDA = FA + stack; DPDA weaker than NPDA",
     "NPDA recognises all CFL; DPDA recognises deterministic CFL",
     "Stack gives unbounded memory but only top accessible",
     "PDA equivalent to CFG in language class"
    ],
    "code": "PDA for a^n b^n: push A for each a read.\nOn b's, pop one A per b. Accept if input ends and stack back to bottom marker.\naabb: push,push,pop,pop accept. aab: one A remains, reject.",
    "output": "aabb accepted, aab rejected by push-pop matching.",
    "exercise": "Describe PDA for even palindromes ww^R and why nondeterminism guesses middle.",
    "mistake": "Assuming DPDA equals NPDA like DFA/NFA. For PDA, nondeterminism adds power.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Language recognised by NPDA is? (A)Regular (B)Context-free (C)Context-sensitive only (D)All languages",
     "a": "Answer (B) context-free."
    }
   },
   {
    "title": "Turing machines",
    "definition": "A Turing machine has finite control plus infinite tape it can read, write and move on, formalising computation itself. Variants like multi-tape or nondeterministic TM have same language power, with at most polynomial slowdown. GATE tests TM design intuition, decidability links and Church-Turing thesis.",
    "points": [
     "TM: tape infinite, head moves L/R, halt accept/reject",
     "Multi-tape and nondeterministic TM equivalent in power to single-tape",
     "Recognisable (RE) vs decidable (recursive): halting guaranteed only in decidable",
     "Church-Turing thesis: TM captures intuitive computability"
    ],
    "code": "TM deciding a^n b^n: repeatedly mark one a and one b, sweep tape.\nIf all marked evenly accept; mismatch reject. Always halts.\nHence language decidable, also context-free.",
    "output": "a^n b^n decidable by marking TM that always halts.",
    "exercise": "Sketch TM that increments binary number on tape, handling carry propagation.",
    "mistake": "Thinking more tapes means more languages recognised. It only affects speed.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Nondeterministic TM compared to deterministic TM recognises? (A)More languages (B)Same languages (C)Fewer (D)Only regular",
     "a": "Answer (B) same class, possibly faster."
    }
   },
   {
    "title": "Decidability",
    "definition": "A language is decidable if a Turing machine halts on every input with accept/reject answer. Many finite-automaton and CFG questions - emptiness, equivalence for DFA, membership for CFG - are decidable. GATE classifies problems as decidable or not and uses closure of decidable languages.",
    "points": [
     "Decidable = recursive = TM always halts",
     "DFA emptiness, equivalence, membership decidable",
     "CFG membership decidable via CYK O(n^3)",
     "Decidable languages closed under complement, union, intersection"
    ],
    "code": "Decide DFA emptiness: graph reachability from start state.\nIf any final state reachable, language non-empty else empty.\nFinite graph search always halts.",
    "output": "DFA emptiness decidable by reachability check.",
    "exercise": "Explain algorithm deciding whether two DFAs accept same language using product and symmetric difference.",
    "mistake": "Assuming recognisable implies decidable. Recogniser may loop forever on non-members.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Which is decidable? (A)Halting problem (B)DFA equivalence (C)TM equivalence (D)Post correspondence",
     "a": "Answer (B) DFA equivalence."
    }
   },
   {
    "title": "Undecidability",
    "definition": "Undecidable problems have no algorithm halting correctly on all inputs, proved by diagonalisation and reduction from halting problem. Rice theorem says every non-trivial semantic property of TM languages is undecidable. GATE tests reduction direction and classifying TM problems.",
    "points": [
     "Halting problem undecidable by diagonal argument",
     "Reduce known undecidable A to B to prove B undecidable",
     "Rice theorem: non-trivial property of RE language undecidable",
     "Undecidable does not mean unsolvable for specific instances"
    ],
    "code": "Suppose halting decider H exists. Build D that on input <M> does opposite of H(M,M).\nRun D on itself: D halts iff H says it does not halt. Contradiction.\nSo no halting decider exists.",
    "output": "Diagonalisation proves halting problem undecidable.",
    "exercise": "Use Rice theorem to argue emptiness of TM language undecidable, checking non-triviality.",
    "mistake": "Reducing new problem to halting to prove hardness. Direction must be halting to new problem.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Rice theorem applies to properties of? (A)TM description syntax (B)Language recognised by TM (C)DFA states (D)Grammar length",
     "a": "Answer (B) semantic language properties."
    }
   },
   {
    "title": "Language hierarchy",
    "definition": "Chomsky hierarchy nests language classes: regular inside context-free inside context-sensitive inside recursively enumerable, with decidable between CSL and RE. Each level has grammar restrictions and machine model. GATE places given languages at lowest correct level and tests strictness examples.",
    "points": [
     "Regular < CFL < CSL < Decidable? CSL inside decidable, decidable inside RE",
     "Machines: FA < PDA < LBA < TM",
     "a^n b^n CFL not regular; a^n b^n c^n CSL not CFL",
     "RE not closed under complement; decidable closed under complement"
    ],
    "code": "Classify a^n b^n c^n: pumping for CFL shows not context-free.\nLinear bounded automaton can check equal counts, so context-sensitive.\nHence lowest class CSL, also decidable.",
    "output": "a^n b^n c^n is context-sensitive, not context-free.",
    "exercise": "Place palindromes, a*b*, halting language and a^n b^n in hierarchy with justification.",
    "mistake": "Placing decidable outside RE. Every decidable language is recognisable, so decidable subset of RE.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Correct inclusion is? (A)CFL subset Regular (B)Regular subset CFL (C)RE subset Decidable (D)CSL subset CFL",
     "a": "Answer (B) regular subset of CFL."
    }
   }
  ]
 },
 {
  "title": "Module 7: Compiler Design and Operating Systems",
  "assignment": "Tokenise a small C expression, build its parse tree, write three-address code, then simulate round-robin scheduling and page replacement (FIFO vs LRU) on given sequences, tabulating every step.",
  "test": [
   {
    "q": "Lexical analyser mainly produces",
    "options": [
     "Parse tree",
     "Tokens",
     "Object code",
     "Symbol values only"
    ],
    "answer": 1
   },
   {
    "q": "Which scheduling can cause starvation?",
    "options": [
     "Round robin",
     "FCFS",
     "SJF",
     "All equally"
    ],
    "answer": 2
   },
   {
    "q": "Belady anomaly is associated with",
    "options": [
     "LRU",
     "FIFO page replacement",
     "Optimal",
     "LFU"
    ],
    "answer": 1
   }
  ],
  "topics": [
   {
    "title": "Compiler phases",
    "definition": "A compiler translates source to target through analysis phases - lexical, syntax, semantic - and synthesis phases - intermediate code, optimisation, code generation, with symbol table and error handling throughout. GATE asks which phase detects which error and order of phases.",
    "points": [
     "Lexical: characters to tokens; syntax: tokens to parse tree",
     "Semantic: type checking, scope rules",
     "Intermediate code machine-independent; optimisation improves it",
     "Symbol table shared across phases"
    ],
    "code": "Code: int x = 2.5 + y where y undeclared.\nLexical fine, syntax fine.\nSemantic phase reports undeclared y and possible type mismatch int vs float.",
    "output": "Errors caught in semantic analysis, not lexical/syntax.",
    "exercise": "Classify errors: missing semicolon, undeclared variable, division by zero constant - by phase.",
    "mistake": "Thinking compiler executes program. It translates; runtime errors occur during execution.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Type checking is done in? (A)Lexical (B)Syntax (C)Semantic analysis (D)Code generation",
     "a": "Answer (C) semantic analysis."
    }
   },
   {
    "title": "Lexical analysis",
    "definition": "Lexical analysis scans characters into tokens - identifiers, keywords, numbers, operators - using regular expressions and finite automata, discarding whitespace and comments. Longest match and priority rules resolve ambiguities like keyword versus identifier. GATE counts tokens and designs recognisers.",
    "points": [
     "Token = type + attribute value, e.g. id with name",
     "Regular expressions define token patterns; DFA recognises",
     "Longest match rule: <= is one token not < and =",
     "Keywords recognised before identifiers by priority"
    ],
    "code": "Statement: int count = count + 10;\nTokens: int, id(count), =, id(count), +, num(10), ; = 7 tokens.\nWhitespace ignored.",
    "output": "7 tokens produced.",
    "exercise": "Tokenise a>=b && c!=0 listing token types, watching longest match.",
    "mistake": "Counting characters as tokens. count is one identifier token, not five.",
    "interview": {
     "q": "Practice (GATE-style NAT): Tokens in x = a + b * 2 ; ?",
     "a": "Answer 8. x,=,a,+,b,*,2,; ."
    }
   },
   {
    "title": "Syntax analysis",
    "definition": "Syntax analysis checks token sequence against grammar and builds parse tree, using top-down or bottom-up parsers. Ambiguity, left recursion and FIRST/FOLLOW sets decide parser suitability. GATE computes FIRST/FOLLOW and traces derivations.",
    "points": [
     "Parse tree shows grammatical structure; AST drops punctuation",
     "FIRST(alpha): terminals starting strings derived from alpha",
     "FOLLOW(A): terminals that can appear after A",
     "Left recursion breaks top-down recursive descent"
    ],
    "code": "Grammar E->E+T | T; T->id. Left recursive in E.\nEliminate: E->T E'; E'->+T E' | epsilon; T->id.\nNow suitable for top-down parsing.",
    "output": "Left recursion removed: E->TE', E'->+TE'|epsilon.",
    "exercise": "Compute FIRST and FOLLOW for S->Aa, A->b|epsilon.",
    "mistake": "Including epsilon in FOLLOW sets. FOLLOW contains terminals and $ only.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Syntax analyser input is? (A)Characters (B)Tokens (C)Object code (D)Assembly",
     "a": "Answer (B) tokens from lexical analyser."
    }
   },
   {
    "title": "Parsing",
    "definition": "Parsing algorithms include LL(1) top-down predictive, LR bottom-up shift-reduce family SLR, LALR, CLR, and recursive descent. LR handles larger grammar class; conflicts shift-reduce and reduce-reduce signal grammar issues. GATE compares parser power and traces stacks.",
    "points": [
     "LL(1): one lookahead, leftmost derivation, no left recursion",
     "LR: shift-reduce, handles left recursion, rightmost derivation reversed",
     "Power: LR(1) > LALR(1) > SLR(1) > LL(1) roughly",
     "Dangling else causes shift-reduce conflict"
    ],
    "code": "Shift-reduce parse id+id with E->E+T|T,T->F,F->id simplified:\nShift id, reduce to F,T,E. Shift +, shift id, reduce F,T. Reduce E+T to E.\nAccept.",
    "output": "Input accepted by shift-reduce sequence ending in start symbol.",
    "exercise": "Show why grammar with common prefix needs left factoring for LL(1), with example.",
    "mistake": "Claiming LL(1) handles all CFG. Many grammars need LR or are ambiguous.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Which parser is bottom-up? (A)LL(1) (B)Recursive descent (C)LR(1) (D)Predictive",
     "a": "Answer (C) LR(1)."
    }
   },
   {
    "title": "Syntax-directed translation",
    "definition": "Syntax-directed translation attaches semantic actions or attributes to grammar productions, computing values during parsing. Synthesised attributes flow up the tree; inherited attributes flow down or sideways. S-attributed definitions suit bottom-up, L-attributed suit top-down. GATE evaluates attribute values on parse trees.",
    "points": [
     "Synthesised attribute: computed from children",
     "Inherited attribute: computed from parent/siblings",
     "S-attributed: only synthesised; L-attributed: inherited from left siblings/parent",
     "SDD defines rules; SDT embeds actions in productions"
    ],
    "code": "Calculator: E->E1+T {E.val=E1.val+T.val}; T->num {T.val=num.val}.\nParse 3+4: T values 3 and 4 synthesise up.\nE.val=7 at root.",
    "output": "Expression value 7 computed by synthesised attributes.",
    "exercise": "Write SDD for binary number value where inherited attribute carries position weight.",
    "mistake": "Using inherited attribute in pure bottom-up S-attributed evaluation; value not yet known.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Synthesised attributes are evaluated in order? (A)Top-down only (B)Bottom-up (C)Random (D)Never",
     "a": "Answer (B) bottom-up, children before parent."
    }
   },
   {
    "title": "Intermediate code generation",
    "definition": "Intermediate code such as three-address code, quadruples, triples and DAG represents program in machine-independent form easing optimisation and retargeting. Expressions break into temporaries with one operator each. GATE writes TAC for expressions, arrays, boolean short-circuit and control flow.",
    "points": [
     "Three-address: x = y op z, at most one operator",
     "Quadruple fields: op, arg1, arg2, result",
     "Short-circuit boolean code jumps without computing full value",
     "Backpatching fills jump targets later"
    ],
    "code": "TAC for a = b + c * d:\nt1 = c * d\nt2 = b + t1\na = t2",
    "output": "Three instructions with temporaries t1,t2 respecting precedence.",
    "exercise": "Write TAC with backpatching idea for if (a<b) x=1 else x=2.",
    "mistake": "Evaluating both sides of && in TAC when short-circuit required, changing semantics with side effects.",
    "interview": {
     "q": "Practice (GATE-style NAT): Temporaries needed for (a+b)*(c+d) in TAC?",
     "a": "Answer 3. t1=a+b, t2=c+d, t3=t1*t2."
    }
   },
   {
    "title": "Code optimization",
    "definition": "Optimisation improves intermediate code without changing meaning: constant folding, copy propagation, dead code elimination, common subexpression elimination, loop invariant code motion and strength reduction. Basic blocks and control flow graphs structure analysis. GATE identifies optimisation applied and counts blocks.",
    "points": [
     "Constant folding: 2*3 becomes 6 at compile time",
     "Common subexpression: compute a+b once, reuse",
     "Loop invariant motion: hoist unchanging computation out",
     "Dead code elimination removes unused assignments"
    ],
    "code": "Code: x=2*3; y=x+4; z=y; print y.\nFold x=6, propagate y=10, z assignment dead if z unused, remove.\nOptimised: y=10; print y.",
    "output": "Reduced to y=10; print y by folding, propagation, dead-code removal.",
    "exercise": "Apply strength reduction to loop computing i*4 each iteration, replacing multiply by addition.",
    "mistake": "Optimising away code with side effects like function calls assuming pure. Meaning must be preserved.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Replacing x*2 by x+x or shift is? (A)Dead code (B)Strength reduction (C)Copy propagation (D)Loop unrolling",
     "a": "Answer (B) strength reduction."
    }
   },
   {
    "title": "Code generation",
    "definition": "Code generation maps intermediate code to target assembly, selecting instructions, allocating registers and scheduling. Register allocation via graph colouring assigns variables to limited registers, spilling to memory when needed. GATE estimates instruction cost and register needs using Sethi-Ullman style reasoning.",
    "points": [
     "Instruction selection: tree pattern matching to target ops",
     "Register allocation graph colouring: interference graph, k colours = k registers",
     "Spilling stores variable to memory when registers insufficient",
     "Peephole optimisation cleans small instruction windows"
    ],
    "code": "Expression (a+b)*(c+d) register need: compute left in R1, right needs R2, multiply R1=R1*R2.\nMinimum 2 registers if evaluation order chosen well.\nWith 1 register, spill one subresult to memory.",
    "output": "2 registers suffice; 1 register forces a spill.",
    "exercise": "Colour interference graph of 4 variables where all interfere; how many registers needed without spill?",
    "mistake": "Assuming unlimited registers in cost estimates. Spills add load/store cost.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Graph colouring in compilers is used for? (A)Parsing (B)Register allocation (C)Lexical analysis (D)Linking",
     "a": "Answer (B) register allocation."
    }
   },
   {
    "title": "Process management",
    "definition": "A process is a program in execution with PCB storing state, registers, memory and scheduling information. States include new, ready, running, waiting and terminated, with context switch saving/restoring PCB. GATE traces state transitions and computes context switch overhead.",
    "points": [
     "PCB: process control block, kernel data per process",
     "Ready: waiting for CPU; waiting/blocked: waiting for I/O/event",
     "Context switch is pure overhead, no useful work",
     "Fork creates child copy; exec replaces program image"
    ],
    "code": "Process does CPU burst, requests disk read: running -> waiting.\nI/O completes: waiting -> ready (not directly running).\nScheduler dispatches: ready -> running.",
    "output": "I/O completion moves process to ready queue, awaiting dispatch.",
    "exercise": "Draw state diagram labelling transitions dispatch, timeout, I/O request, I/O completion.",
    "mistake": "Saying I/O completion moves process straight to running. It goes to ready; scheduler decides.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Context switch time is? (A)Useful work (B)Overhead (C)Zero always (D)User time",
     "a": "Answer (B) overhead."
    }
   },
   {
    "title": "CPU scheduling",
    "definition": "CPU scheduling picks ready process by FCFS, SJF/SRTF, priority or round robin, optimising waiting time, turnaround, response time and throughput. SJF optimal for average waiting but needs burst prediction and can starve. GATE computes Gantt charts and averages precisely.",
    "points": [
     "Turnaround = completion - arrival; waiting = turnaround - burst",
     "SRTF preemptive SJF gives minimum average waiting",
     "Round robin quantum small: better response, more context switches",
     "Aging prevents starvation in priority scheduling"
    ],
    "code": "Jobs arrival 0: P1 burst6,P2 burst2,P3 burst4. SJF order P2,P3,P1.\nCompletions 2,6,12. Waiting: P2=0,P3=2,P1=6. Average=8/3=2.67.",
    "output": "SJF average waiting time 2.67 units.",
    "exercise": "Compute round-robin quantum2 schedule for same jobs with Gantt chart and average turnaround.",
    "mistake": "Using completion time as waiting time. Subtract arrival and burst correctly.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Algorithm minimising average waiting time is? (A)FCFS (B)SJF (C)Round robin (D)Priority random",
     "a": "Answer (B) SJF/SRTF."
    }
   },
   {
    "title": "Threads",
    "definition": "Threads are lightweight execution units within a process sharing code, data and files but having own stack, registers and program counter. User-level threads are fast but blocking call blocks all; kernel threads are scheduled independently. GATE compares process vs thread cost and models many-to-one etc.",
    "points": [
     "Threads share address space; processes isolated",
     "Each thread own stack and PC; heap shared",
     "User threads: library managed, fast switch, blocking problem",
     "Kernel threads: OS scheduled, can run parallel on multicore"
    ],
    "code": "Web server: thread per request shares cache data in heap, each thread own stack for request locals.\nCreating thread cheaper than process, no new address space.\nCrash in one thread can corrupt shared data for all.",
    "output": "Threads share heap/code, separate stacks; cheap but less isolation.",
    "exercise": "Compare many-to-one vs one-to-one threading for blocking I/O and multicore use.",
    "mistake": "Saying threads have separate heap. Heap is shared; stack is per-thread.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Threads of same process share? (A)Stack (B)PC (C)Code and data (D)Registers",
     "a": "Answer (C) code and data segment."
    }
   },
   {
    "title": "Process synchronization",
    "definition": "Synchronisation coordinates concurrent processes accessing shared data, preventing race conditions in critical sections. Solutions must ensure mutual exclusion, progress and bounded waiting. GATE analyses Peterson solution, test-and-set, and race outcomes on shared counters.",
    "points": [
     "Critical section: code accessing shared data",
     "Requirements: mutual exclusion, progress, bounded waiting",
     "Race condition: outcome depends on execution order",
     "Atomic hardware instructions: test-and-set, compare-and-swap"
    ],
    "code": "Counter=5. Two processes each do read, increment, write.\nBoth read 5, both write 6. Final 6 not 7: one update lost.\nMutex around increment forces serial: final 7.",
    "output": "Unsynchronised increments give 6; with mutex give 7.",
    "exercise": "Show interleaving where producer-consumer without synchronisation overflows buffer.",
    "mistake": "Thinking disabling interrupts works on multiprocessor. Other CPU still runs.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Race condition occurs due to? (A)Shared data unsynchronised access (B)Large memory (C)Slow disk (D)Many files",
     "a": "Answer (A)."
    }
   },
   {
    "title": "Semaphores",
    "definition": "Semaphores are integer variables accessed by atomic wait (P) and signal (V) operations, binary for mutex and counting for resource pools. Classic problems: producer-consumer, readers-writers, dining philosophers. GATE traces semaphore values and deadlock/starvation in given code.",
    "points": [
     "wait(S): decrement, block if negative; signal(S): increment, wake one",
     "Binary semaphore 0/1 acts like mutex",
     "Counting semaphore tracks available resource instances",
     "Initial value matters: mutex starts 1, empty slots start buffer size"
    ],
    "code": "Producer-consumer buffer size 3: empty=3, full=0, mutex=1.\nProducer adds item: wait(empty)=2, wait(mutex), add, signal(mutex), signal(full)=1.\nConsumer can now proceed.",
    "output": "After one produce: empty=2, full=1, mutex back to 1.",
    "exercise": "Trace two producers filling size-2 buffer and show blocking on empty semaphore.",
    "mistake": "Swapping wait order mutex before empty causing deadlock when buffer full and consumer needs mutex.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Binary semaphore initialised to 1 is used as? (A)Counter (B)Mutex lock (C)Buffer (D)Scheduler",
     "a": "Answer (B) mutex lock."
    }
   },
   {
    "title": "Deadlocks",
    "definition": "Deadlock is circular waiting where each process holds resources others need, requiring four conditions: mutual exclusion, hold and wait, no preemption, circular wait. Handling: prevention, avoidance with Banker algorithm, detection/recovery, or ignore. GATE runs Banker safety and resource allocation graph cycle checks.",
    "points": [
     "Four necessary conditions all must hold for deadlock",
     "Banker algorithm checks safe state before granting request",
     "Resource allocation graph cycle with single instance implies deadlock",
     "Prevention breaks one condition, e.g. ordering resources"
    ],
    "code": "Banker: processes P1,P2, available=1 unit. P1 holds2 needs1 more max3; P2 holds1 needs1 max2.\nAvailable1 can satisfy either need, finish releases holdings, then other finishes.\nState safe.",
    "output": "Safe sequence exists (P1,P2 or P2,P1), no deadlock.",
    "exercise": "Given allocation/max matrices compute need matrix and test safety sequence step by step.",
    "mistake": "Calling every unsafe state deadlocked. Unsafe only means deadlock possible, not certain.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Banker algorithm is for deadlock? (A)Prevention (B)Avoidance (C)Detection only (D)Ignoring",
     "a": "Answer (B) avoidance."
    }
   },
   {
    "title": "Memory management",
    "definition": "Memory management allocates RAM to processes via contiguous allocation, paging or segmentation, handling fragmentation. First-fit, best-fit, worst-fit choose holes differently; compaction fights external fragmentation. GATE computes fragmentation and allocation outcomes.",
    "points": [
     "Internal fragmentation: wasted inside allocated block",
     "External fragmentation: free space scattered in small holes",
     "Best-fit smallest sufficient hole; first-fit first sufficient",
     "Compaction shuffles memory, costly, needs relocation"
    ],
    "code": "Holes sizes 10,4,20,8 KB. Request 6 KB.\nFirst-fit picks 10 hole. Best-fit picks 8 hole. Worst-fit picks 20 hole.\nRemaining holes differ for future requests.",
    "output": "First 10, best 8, worst 20 KB hole chosen for 6 KB request.",
    "exercise": "Allocate requests 12,8,15 KB into holes 20,10,18 using best-fit and list leftover holes.",
    "mistake": "Confusing internal vs external fragmentation definitions; paging has internal, segmentation external.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Paging suffers mainly from? (A)External fragmentation (B)Internal fragmentation (C)No fragmentation (D)Deadlock",
     "a": "Answer (B) internal fragmentation in last page."
    }
   },
   {
    "title": "Paging and segmentation",
    "definition": "Paging divides memory into fixed frames and process into pages, eliminating external fragmentation; segmentation divides by logical units with base-limit protection. Address translation uses page table or segment table. GATE computes page numbers, offsets, table sizes and TLB effective time.",
    "points": [
     "Virtual address: page number + offset; offset size = log2 page size",
     "Page table entries = virtual space / page size",
     "Segmentation: segment number + offset, check limit",
     "Multi-level paging saves memory for sparse address spaces"
    ],
    "code": "Virtual address 32-bit, page size 4 KB=2^12.\nOffset 12 bits, page number 20 bits.\nPage table entries=2^20=1,048,576. At 4 bytes each, table 4 MB per process.",
    "output": "Offset 12 bits, about 1M entries, 4 MB page table.",
    "exercise": "Translate virtual address 8196 with page size 4096 and given frame mapping for page 2.",
    "mistake": "Using page size in KB directly as offset bits. Convert to power of two first.",
    "interview": {
     "q": "Practice (GATE-style NAT): Page size 8 KB, offset bits?",
     "a": "Answer 13. 8 KB=2^13."
    }
   },
   {
    "title": "Virtual memory",
    "definition": "Virtual memory demand-pages from disk, replacing pages by FIFO, LRU, optimal or clock algorithms when frames full. Thrashing occurs when working set exceeds frames and page faults dominate. GATE simulates replacement, counts faults and applies working-set / Belady anomaly concepts.",
    "points": [
     "Page fault: referenced page not in frame, load from disk",
     "Optimal replacement evicts farthest future use, lower bound",
     "LRU evicts least recently used, approximates optimal",
     "Thrashing: more time paging than executing"
    ],
    "code": "Frames=3, reference 1,2,3,1,4,1. LRU:\nLoad1,2,3 faults3. 1 hit. 4 fault evict LRU 2. 1 hit.\nTotal faults=4.",
    "output": "LRU gives 4 page faults for sequence.",
    "exercise": "Simulate FIFO on same sequence and compare fault count with LRU and optimal.",
    "mistake": "Assuming more frames always fewer faults with FIFO. Belady anomaly shows opposite possible.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Optimal page replacement evicts page? (A)Least recently used (B)Not used longest in future (C)Oldest loaded (D)Most used",
     "a": "Answer (B)."
    }
   },
   {
    "title": "File systems",
    "definition": "File systems organise data into files and directories, allocating disk blocks contiguously, linked or indexed, with inodes storing metadata. Free space managed by bitmap or free list. GATE computes maximum file size from inode pointers, disk access counts and directory operations.",
    "points": [
     "Inode: metadata plus direct/indirect block pointers",
     "Linked allocation: sequential access fine, random access slow",
     "Indexed allocation supports random access via index block",
     "Bitmap free-space: 1 bit per block"
    ],
    "code": "Inode: 10 direct pointers, block size 4 KB.\nDirect capacity=10x4KB=40 KB.\nSingle indirect: 4KB/4B=1024 pointers x4KB=4 MB extra.",
    "output": "Direct 40 KB plus single-indirect 4 MB capacity.",
    "exercise": "Compute max file size with 12 direct, single, double indirect, block 1 KB, pointer 4 bytes.",
    "mistake": "Counting filename inside inode. Names live in directory entries pointing to inode number.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Random access best supported by? (A)Linked allocation (B)Indexed allocation (C)Tape (D)Contiguous only",
     "a": "Answer (B) indexed allocation."
    }
   }
  ]
 },
 {
  "title": "Module 8: Database Management Systems",
  "assignment": "Design ER diagram and relational schema for a library system, write five SQL queries including join, group by and nested query, and normalise a given relation to BCNF showing functional dependencies at each step.",
  "test": [
   {
    "q": "Primary key must be",
    "options": [
     "Nullable",
     "Unique and not null",
     "Duplicate allowed",
     "Foreign"
    ],
    "answer": 1
   },
   {
    "q": "BCNF requires every determinant to be",
    "options": [
     "Foreign key",
     "Candidate key",
     "Non-key",
     "Composite"
    ],
    "answer": 1
   },
   {
    "q": "SQL clause filtering groups is",
    "options": [
     "WHERE",
     "HAVING",
     "ORDER BY",
     "LIMIT"
    ],
    "answer": 1
   }
  ],
  "topics": [
   {
    "title": "DBMS architecture",
    "definition": "DBMS architecture separates external, conceptual and internal schemas, giving logical and physical data independence. Components include query processor, transaction manager, storage manager and buffer manager. GATE tests three-schema mapping, data independence examples and file system versus DBMS advantages.",
    "points": [
     "External view per user; conceptual overall logical; internal physical storage",
     "Logical independence: conceptual change without external change",
     "Physical independence: storage change without conceptual change",
     "ACID, concurrency, recovery distinguish DBMS from files"
    ],
    "code": "Add new column to conceptual schema; existing external view selecting old columns still works.\nThat is logical data independence.\nMoving table to SSD/index change without query change is physical independence.",
    "output": "Schema change examples show logical vs physical independence.",
    "exercise": "Give one change each level of three-schema architecture and state which independence protects users.",
    "mistake": "Calling view a stored table copy. View is virtual, computed from base tables.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Three-schema architecture provides? (A)Data independence (B)More redundancy (C)No security (D)Slower queries always",
     "a": "Answer (A) data independence."
    }
   },
   {
    "title": "ER model",
    "definition": "Entity-relationship model designs database with entities, attributes and relationships, including weak entities, keys and cardinality constraints. ER diagrams convert to relational tables by rules for strong/weak entities and many-to-many relationships. GATE counts tables after conversion and identifies keys.",
    "points": [
     "Strong entity has own key; weak entity needs owner key plus partial key",
     "M:N relationship becomes separate table with both keys",
     "1:N relationship: foreign key on N side",
     "Multivalued attribute becomes separate table"
    ],
    "code": "Student - Enrolls - Course is M:N.\nTables: Student(sid), Course(cid), Enrolls(sid,cid,grade).\nEnrolls primary key (sid,cid). Total 3 tables.",
    "output": "M:N conversion gives 3 tables, Enrolls key (sid,cid).",
    "exercise": "Convert ER with weak entity Dependent of Employee to tables, stating primary keys.",
    "mistake": "Making separate table for 1:N relationship unnecessarily; foreign key suffices.",
    "interview": {
     "q": "Practice (GATE-style NAT): Tables for two entities with M:N relationship, no other attributes?",
     "a": "Answer 3. Two entity tables plus relationship table."
    }
   },
   {
    "title": "Relational model",
    "definition": "Relational model stores data in tables (relations) of tuples and attributes, with keys enforcing uniqueness and foreign keys enforcing referential integrity. Candidate, primary, super and foreign keys are distinguished precisely. GATE identifies keys from functional dependencies and integrity violations.",
    "points": [
     "Superkey uniquely identifies tuple; candidate key minimal superkey",
     "Primary key chosen candidate key, not null",
     "Foreign key references primary key of another (or same) table",
     "Relation is set of tuples: no duplicates, order irrelevant"
    ],
    "code": "Relation Enroll(sid,cid,grade), sid+cid determine grade.\n(sid,cid) candidate key. (sid,cid,grade) superkey not candidate.\nsid alone not key since student takes many courses.",
    "output": "Candidate key (sid,cid); larger set only superkey.",
    "exercise": "Find all candidate keys of R(A,B,C) with AB->C and C->B, showing closures.",
    "mistake": "Calling every superkey a candidate key. Minimality required.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Foreign key ensures? (A)Uniqueness (B)Referential integrity (C)Sorting (D)Normalisation",
     "a": "Answer (B) referential integrity."
    }
   },
   {
    "title": "Relational algebra",
    "definition": "Relational algebra is procedural query language with selection, projection, union, difference, Cartesian product, rename, plus derived join, intersection and division. Query equivalence and optimisation push selections early. GATE evaluates algebra expressions on small tables and translates SQL to algebra.",
    "points": [
     "Sigma selection rows; pi projection columns (removes duplicates)",
     "Join = product + selection on matching condition",
     "Division answers for-all queries",
     "Union/difference need union-compatible schemas"
    ],
    "code": "Emp(name,dept,salary). Query names in IT dept:\npi_name(sigma_dept='IT'(Emp)).\nSelection first reduces rows, projection keeps name, duplicates removed.",
    "output": "Expression pi_name(sigma_dept=IT(Emp)) gives IT employee names.",
    "exercise": "Write algebra for employees earning more than their manager using rename and join.",
    "mistake": "Forgetting projection removes duplicates in algebra, unlike SQL SELECT without DISTINCT.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Division operator is used for queries with? (A)Exists (B)For all (C)Count (D)Sort",
     "a": "Answer (B) for-all type queries."
    }
   },
   {
    "title": "SQL",
    "definition": "SQL is declarative language for defining, querying and modifying relational data, with SELECT-FROM-WHERE-GROUP BY-HAVING-ORDER BY logical order. Joins, subqueries, aggregation and NULL three-valued logic are heavily tested. GATE predicts query output on given tables, including duplicates and NULL behaviour.",
    "points": [
     "Logical order: FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY",
     "WHERE filters rows before grouping; HAVING filters groups",
     "COUNT(*) counts rows; COUNT(col) ignores NULLs",
     "NULL comparisons yield UNKNOWN, not true/false"
    ],
    "code": "SELECT dept, COUNT(*) FROM Emp GROUP BY dept HAVING COUNT(*)>2;\nGroups employees by dept, keeps departments with more than 2 employees.\nWHERE could not use COUNT(*) here.",
    "output": "Query lists departments having over 2 employees with counts.",
    "exercise": "Write query for second highest salary without LIMIT, handling duplicates correctly.",
    "mistake": "Using = NULL instead of IS NULL. Comparison with NULL never true.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Which removes duplicate rows? (A)UNIQUE clause (B)DISTINCT (C)GROUP only (D)ORDER BY",
     "a": "Answer (B) DISTINCT."
    }
   },
   {
    "title": "Functional dependencies",
    "definition": "Functional dependency X->Y means X values determine Y values uniquely in every valid instance. Attribute closure, Armstrong axioms and canonical cover reason about implications. GATE computes closures, candidate keys and minimal covers.",
    "points": [
     "Armstrong: reflexivity, augmentation, transitivity",
     "Closure X+ : all attributes determined by X",
     "X is superkey iff X+ = all attributes",
     "Canonical cover removes redundant FDs and extraneous attributes"
    ],
    "code": "R(A,B,C,D), FDs A->B, B->C, A->D.\nA+ : start A, add B,D, from B add C. A+=ABCD.\nSo A is candidate key (single attribute minimal).",
    "output": "A+ = ABCD, hence A is candidate key.",
    "exercise": "Compute closure of B and find candidate keys for R(A,B,C) with A->B, BC->A.",
    "mistake": "Inferring FD from one sample instance. FD must hold for all valid instances, sample can only disprove.",
    "interview": {
     "q": "Practice (GATE-style MCQ): If X->Y and Y->Z then X->Z by? (A)Reflexivity (B)Augmentation (C)Transitivity (D)Union only",
     "a": "Answer (C) transitivity."
    }
   },
   {
    "title": "Normalization",
    "definition": "Normalisation decomposes relations to remove redundancy and update anomalies, through 1NF atomic values, 2NF no partial dependency, 3NF no transitive dependency and BCNF every determinant a candidate key. Decomposition should be lossless and dependency preserving where possible. GATE checks normal form and decomposition quality.",
    "points": [
     "1NF atomic; 2NF no partial dependency on part of key; 3NF no transitive",
     "BCNF stricter than 3NF; BCNF may lose dependency preservation",
     "Lossless join test via common attributes being key of one part",
     "Denormalisation trades redundancy for query speed deliberately"
    ],
    "code": "R(sid,course,instructor), sid+course key, instructor depends on course only: course->instructor partial dependency.\nViolates 2NF. Decompose: (sid,course) and (course,instructor).\nLossless since common course key of second.",
    "output": "Decomposition into Enroll(sid,course), CourseInfo(course,instructor) reaches BCNF.",
    "exercise": "Check highest normal form of R(A,B,C) with AB->C, C->B and justify.",
    "mistake": "Thinking BCNF always dependency preserving. Classic AB->C,C->B example shows loss.",
    "interview": {
     "q": "Practice (GATE-style MCQ): 3NF allows determinant non-key if dependent attribute is? (A)Non-prime (B)Prime (C)Foreign (D)Null",
     "a": "Answer (B) prime attribute exception in 3NF."
    }
   },
   {
    "title": "Transactions",
    "definition": "A transaction is logical unit of work that must execute atomically, moving through states active, partially committed, committed, failed, aborted. Schedules interleave transactions; serializability ensures correctness. GATE traces schedules, recoverability and cascading aborts.",
    "points": [
     "Transaction states: active, partially committed, committed/failed/aborted",
     "Schedule: interleaving preserving each transaction order",
     "Recoverable schedule: commit only after transactions it read from commit",
     "Cascading abort: one abort forces others reading its data to abort"
    ],
    "code": "T1 writes X, T2 reads X, T2 commits, then T1 aborts.\nT2 read uncommitted data and already committed: schedule not recoverable.\nStrict 2PL would prevent T2 reading until T1 ends.",
    "output": "Schedule is non-recoverable; strict locking prevents it.",
    "exercise": "Classify schedule by recoverable, cascadeless and strict properties with justification.",
    "mistake": "Confusing transaction commit with each write reaching disk immediately; WAL ensures durability.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Atomicity means transaction? (A)Partially done ok (B)All or nothing (C)Fast (D)Parallel only",
     "a": "Answer (B) all or nothing."
    }
   },
   {
    "title": "ACID properties",
    "definition": "ACID properties guarantee transaction reliability: atomicity all-or-nothing, consistency valid state to valid state, isolation concurrent as if serial, durability committed data survives crash. Mechanisms include logging, locking/MVCC and constraints. GATE matches scenario to property violated.",
    "points": [
     "Atomicity via undo logging / rollback",
     "Consistency via constraints, triggers, correct transactions",
     "Isolation via locking, timestamp, MVCC",
     "Durability via redo logging, write-ahead log"
    ],
    "code": "Transfer 100 from A to B: debit A, crash before credit B.\nAtomicity rolls back debit, money not lost.\nAfter commit and crash, durability keeps both changes via log redo.",
    "output": "Crash mid-transfer rolled back; committed transfer survives crash.",
    "exercise": "Give banking example violating each ACID property separately.",
    "mistake": "Attributing consistency solely to DBMS; application transaction logic also must preserve invariants.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Durability is ensured mainly by? (A)Locking (B)Write-ahead logging (C)Indexing (D)Normalisation",
     "a": "Answer (B) write-ahead logging."
    }
   },
   {
    "title": "Concurrency control",
    "definition": "Concurrency control protocols - two-phase locking, timestamp ordering, optimistic validation, MVCC - schedule transactions safely. Strict 2PL holds exclusive locks till commit preventing cascading aborts but may deadlock. GATE tests lock compatibility, 2PL phases and deadlock detection.",
    "points": [
     "2PL: growing phase acquire locks, shrinking release; no acquire after release",
     "Shared lock for read, exclusive for write; S-S compatible, X conflicts all",
     "Strict 2PL: hold X locks till commit/abort",
     "Deadlock detection via wait-for graph cycle"
    ],
    "code": "T1 holds X lock on A, requests B. T2 holds X on B, requests A.\nWait-for graph T1->T2->T1 cycle: deadlock.\nVictim aborted, locks released, other proceeds.",
    "output": "Cycle in wait-for graph confirms deadlock.",
    "exercise": "Show schedule allowed by 2PL but not strict 2PL and its cascading abort risk.",
    "mistake": "Releasing lock then acquiring another claiming 2PL. That violates two-phase rule.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Shared locks are compatible with? (A)Exclusive (B)Shared (C)None (D)Write lock",
     "a": "Answer (B) shared-shared compatible."
    }
   },
   {
    "title": "Serializability",
    "definition": "A schedule is conflict-serializable if its precedence graph is acyclic, view-serializable under weaker conditions. Conflict operations are read-write, write-read, write-write on same item by different transactions. GATE builds precedence graphs and tests serializability orders.",
    "points": [
     "Conflict: same data item, different transactions, at least one write",
     "Precedence graph edge Ti->Tj if Ti operation conflicts before Tj",
     "Acyclic graph iff conflict-serializable; topological order is serial order",
     "View serializability weaker, NP-complete to test generally"
    ],
    "code": "Schedule: R1(X), W2(X), W1(Y), R2(Y).\nX conflict R1 before W2: T1->T2. Y conflict W1 before R2: T1->T2.\nGraph acyclic, serial order T1 then T2.",
    "output": "Conflict-serializable with order T1,T2.",
    "exercise": "Add operation creating cycle in above graph and prove not conflict-serializable.",
    "mistake": "Treating read-read as conflict. It is not; need at least one write.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Precedence graph cycle means schedule is? (A)Conflict serializable (B)Not conflict serializable (C)Serial (D)Recoverable",
     "a": "Answer (B) not conflict-serializable."
    }
   },
   {
    "title": "Indexing",
    "definition": "Indexes speed search at cost of storage and update overhead, using B+ trees for range queries and hashing for equality. Clustered index determines physical order; secondary indexes point to records. GATE computes B+ tree order, height, fanout and search cost.",
    "points": [
     "B+ tree: data only in leaves, leaves linked for range scan",
     "Order m: max m children, min ceil(m/2) except root",
     "Height small due to high fanout, few disk accesses",
     "Hash index equality only, no range/order queries"
    ],
    "code": "B+ tree order 100 (100 pointers/node), 1,000,000 records.\nLeaf capacity approx 99 records, leaves about 10101.\nLevels: root covers 100 internal nodes covering 10000 leaves approx, height about 3.\nSearch about 3 disk accesses.",
    "output": "About 3 levels, so roughly 3 page accesses per search.",
    "exercise": "Compute minimum keys in B+ tree node order 5 and maximum records with height 2.",
    "mistake": "Using hash index for range query salary between values. Hash destroys order.",
    "interview": {
     "q": "Practice (GATE-style MCQ): B+ tree preferred over B tree for databases mainly due to? (A)Linked leaves range scan (B)No keys (C)Hashing (D)Smaller fanout",
     "a": "Answer (A) linked leaves support range scans."
    }
   }
  ]
 },
 {
  "title": "Module 9: Computer Networks and Complete GATE Preparation",
  "assignment": "Subnet a /24 network for 4 departments, trace a web page request through DNS, TCP and HTTP, then attempt a 30-question timed mixed set and log every error by topic, question type and cause before re-attempting wrong questions after three days.",
  "test": [
   {
    "q": "Usable hosts in a /26 subnet are",
    "options": [
     "64",
     "62",
     "30",
     "126"
    ],
    "answer": 1
   },
   {
    "q": "TCP provides",
    "options": [
     "Unreliable datagrams",
     "Reliable ordered byte stream",
     "Broadcast only",
     "No flow control"
    ],
    "answer": 1
   },
   {
    "q": "In GATE MCQ 1-mark wrong answer penalty is typically",
    "options": [
     "0",
     "-1/3",
     "-1",
     "-2/3"
    ],
    "answer": 1
   }
  ],
  "topics": [
   {
    "title": "Network architecture",
    "definition": "Network architecture defines components, topologies and switching methods connecting hosts: circuit switching reserves path, packet switching shares links statistically. Performance metrics are bandwidth, latency, throughput and jitter. GATE computes transmission, propagation and end-to-end delay.",
    "points": [
     "Transmission delay = packet size / bandwidth",
     "Propagation delay = distance / signal speed",
     "Packet switching statistical multiplexing; circuit switching reserved",
     "Throughput limited by bottleneck link"
    ],
    "code": "Packet 12,000 bits, link 10 Mbps, distance 2000 km, speed 2x10^8 m/s.\nTransmission=12000/10^7=1.2 ms.\nPropagation=2x10^6/2x10^8=10 ms. Total approx 11.2 ms ignoring queueing.",
    "output": "Delay about 11.2 ms, propagation dominates.",
    "exercise": "Compute delay for 1 MB file over 100 Mbps link 500 km away, separating both delays.",
    "mistake": "Adding bandwidths of serial links. Bottleneck minimum decides throughput.",
    "interview": {
     "q": "Practice (GATE-style NAT): Transmission delay ms for 8000 bits on 8 Mbps link?",
     "a": "Answer 1 ms. 8000/8x10^6=0.001 s."
    }
   },
   {
    "title": "OSI and TCP/IP models",
    "definition": "OSI seven layers and TCP/IP four/five layers organise protocols by function, each layer adding header encapsulation. Devices operate at layers: hub physical, switch data link, router network. GATE maps protocols and devices to layers and counts encapsulation overhead.",
    "points": [
     "OSI: Physical, Data Link, Network, Transport, Session, Presentation, Application",
     "TCP/IP: Link, Internet, Transport, Application",
     "Encapsulation adds header at each layer going down",
     "Router layer3, switch layer2, hub layer1"
    ],
    "code": "HTTP data 1000 bytes, TCP header20, IP header20, Ethernet header/trailer18.\nFrame size=1000+20+20+18=1058 bytes.\nOverhead=58/1058=5.5 percent approx.",
    "output": "Frame 1058 bytes, overhead about 5.5%.",
    "exercise": "Map FTP, TCP, IP, Ethernet, DNS to OSI layers and justify each.",
    "mistake": "Placing IP at transport layer. IP is network/internet layer; TCP/UDP transport.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Switch operates mainly at OSI layer? (A)1 (B)2 (C)3 (D)7",
     "a": "Answer (B) data link layer 2."
    }
   },
   {
    "title": "Data link layer",
    "definition": "Data link layer frames bits, detects errors, controls access to shared medium and may provide reliable delivery with ARQ protocols. Framing methods include byte stuffing, bit stuffing and length fields. GATE computes efficiency of stop-and-wait, Go-Back-N and selective repeat.",
    "points": [
     "Stop-and-wait efficiency = 1/(1+2a), a=propagation/transmission",
     "Go-Back-N sender window up to 2^m -1; selective repeat up to 2^(m-1)",
     "Bit stuffing inserts 0 after five consecutive 1s in HDLC",
     "Sliding window pipelines frames to fill link"
    ],
    "code": "Bandwidth-delay product: link 1 Mbps, RTT 40 ms, frame 1000 bits.\nFrames in flight needed=1e6 x 0.04/1000=40 frames.\nStop-and-wait sends 1 per RTT, utilisation about 1/40=2.5 percent approx ignoring ack.",
    "output": "Need window about 40 frames for full utilisation.",
    "exercise": "Compute efficiency Go-Back-N window 7 when a=2 and compare stop-and-wait.",
    "mistake": "Using window 2^m for Go-Back-N; must be 2^m-1 to avoid ambiguity.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Selective repeat receiver window maximum for m-bit sequence is? (A)2^m (B)2^m-1 (C)2^(m-1) (D)m",
     "a": "Answer (C) 2^(m-1)."
    }
   },
   {
    "title": "Error detection and correction",
    "definition": "Error detection uses parity, checksum and CRC; correction uses Hamming codes with redundant bits locating single-bit errors. CRC division by generator polynomial detects burst errors. GATE computes CRC remainder, Hamming distance and redundant bits needed.",
    "points": [
     "Hamming distance d detects d-1 errors, corrects floor((d-1)/2)",
     "Redundant bits r: 2^r >= m+r+1 for single error correction",
     "CRC: append zeros, modulo-2 division, remainder is FCS",
     "Checksum ones-complement sum detects many errors, weaker than CRC"
    ],
    "code": "Data 1101, generator 1011 (degree3). Append 000: 1101000.\nModulo-2 divide by 1011 gives remainder 001 (verify by XOR steps).\nTransmitted codeword 1101001.",
    "output": "CRC remainder 001, codeword 1101001.",
    "exercise": "Find redundant bits for 11-bit data Hamming code and positions of parity bits.",
    "mistake": "Claiming CRC corrects errors. CRC detects; retransmission or FEC corrects.",
    "interview": {
     "q": "Practice (GATE-style NAT): Minimum Hamming distance to correct 2 errors?",
     "a": "Answer 5. Need d>=2t+1=5."
    }
   },
   {
    "title": "MAC protocols",
    "definition": "Medium access protocols coordinate shared channel: ALOHA random access, CSMA/CD Ethernet collision detection, CSMA/CA Wi-Fi avoidance, and token passing. Efficiency formulas and minimum frame size for collision detection are GATE favourites.",
    "points": [
     "Pure ALOHA max efficiency 18.4%; slotted ALOHA 36.8%",
     "CSMA/CD: listen before and while transmitting, jam and backoff",
     "Minimum Ethernet frame ensures collision detected before finish",
     "CSMA/CA uses RTS/CTS and ACK in wireless"
    ],
    "code": "Ethernet 10 Mbps, max distance 2500 m, speed 2x10^8, RTT propagation=2x2500/2e8=25 microsec.\nMin frame bits=10e6 x 25e-6=250 bits, standard rounds to 512 bits /64 bytes with repeaters margin.",
    "output": "Minimum frame about 512 bits in classic Ethernet.",
    "exercise": "Compare throughput pure vs slotted ALOHA at offered load G=0.5 using formulas.",
    "mistake": "Using CSMA/CD in Wi-Fi; wireless cannot reliably detect collision while transmitting, uses CA.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Slotted ALOHA maximum throughput is about? (A)18% (B)37% (C)63% (D)100%",
     "a": "Answer (B) 37%, 1/e."
    }
   },
   {
    "title": "IP addressing",
    "definition": "IP addressing assigns logical addresses, classful historically and CIDR classless today with prefix lengths. Subnetting borrows host bits to create networks, supernetting aggregates routes. GATE computes network, broadcast, host range and subnet counts.",
    "points": [
     "Network address: IP AND mask; broadcast: network OR inverted mask",
     "Hosts per subnet 2^h -2 excluding network/broadcast",
     "CIDR /24 mask 255.255.255.0",
     "Private ranges 10/8, 172.16/12, 192.168/16"
    ],
    "code": "IP 192.168.1.130/26. Block size 64, subnets .0,.64,.128,.192.\n130 in .128 subnet: network 192.168.1.128, broadcast .191.\nUsable hosts .129 to .190, total 62.",
    "output": "Network .128, broadcast .191, 62 usable hosts.",
    "exercise": "Subnet 172.16.0.0/16 into 8 equal subnets, listing prefix and first three ranges.",
    "mistake": "Counting network and broadcast as usable hosts in normal subnets.",
    "interview": {
     "q": "Practice (GATE-style NAT): Subnets from /24 borrowing 3 bits?",
     "a": "Answer 8. 2^3=8 subnets, each /27."
    }
   },
   {
    "title": "IPv4 and IPv6",
    "definition": "IPv4 uses 32-bit addresses with header fields TTL, protocol, fragmentation; IPv6 uses 128-bit, simplified header, no broadcast, autoconfiguration and extension headers. Transition uses dual stack and tunnelling. GATE compares headers, address notation and fragmentation behaviour.",
    "points": [
     "IPv4 32-bit dotted decimal; IPv6 128-bit hex colon",
     "IPv6 no header checksum, routers do not fragment",
     "IPv4 fragmentation at routers, reassembly at destination",
     "NAT maps private to public, breaks end-to-end principle"
    ],
    "code": "IPv6 address compress 2001:0db8:0000:0000:0000:ff00:0042:8329.\nLongest zero run compressed once: 2001:db8::ff00:42:8329.\nLeading zeros in groups dropped.",
    "output": "Compressed form 2001:db8::ff00:42:8329.",
    "exercise": "Compute IPv4 header checksum concept steps and state why IPv6 removed it.",
    "mistake": "Compressing two separate zero runs with :: twice; ambiguous, allowed once.",
    "interview": {
     "q": "Practice (GATE-style MCQ): IPv6 address size is? (A)32 bits (B)64 bits (C)128 bits (D)256 bits",
     "a": "Answer (C) 128 bits."
    }
   },
   {
    "title": "Routing algorithms",
    "definition": "Routing finds best paths using distance-vector Bellman-Ford distributed updates or link-state Dijkstra with flooded topology. Count-to-infinity, split horizon and poison reverse address DV problems. GATE traces table updates and Dijkstra from router view.",
    "points": [
     "Distance vector: share tables with neighbours, Bellman-Ford",
     "Link state: flood LSAs, each router runs Dijkstra",
     "RIP distance vector hop count; OSPF link state cost",
     "Count-to-infinity in DV after link failure"
    ],
    "code": "Dijkstra from A: A-B2,A-C5,B-C1,B-D4,C-D1.\nDist B2. Via B, C=min(5,3)=3. Via C, D=min(6,4)=4.\nPaths: C via B, D via B-C.",
    "output": "Distances B2,C3,D4.",
    "exercise": "Simulate distance-vector update after link cost increase showing count-to-infinity risk.",
    "mistake": "Assuming distance vector knows full topology. It only knows neighbour advertisements.",
    "interview": {
     "q": "Practice (GATE-style MCQ): OSPF is based on? (A)Distance vector (B)Link state (C)Flooding data (D)Static only",
     "a": "Answer (B) link state."
    }
   },
   {
    "title": "TCP and UDP",
    "definition": "TCP gives reliable ordered byte stream with connection setup, flow control, congestion control and retransmission; UDP gives lightweight datagrams for DNS, streaming, gaming. Port numbers multiplex applications. GATE traces three-way handshake, sequence numbers and window calculations.",
    "points": [
     "TCP handshake SYN, SYN-ACK, ACK; teardown FIN/ACK",
     "Sequence numbers count bytes; ACK is next expected byte",
     "UDP header 8 bytes; TCP header minimum 20 bytes",
     "Flow control receiver window prevents sender overflow"
    ],
    "code": "Client sends 1000 bytes seq 5001-6000. Server ACK number?\nACK = next expected = 6001.\nIf server also sends data, its seq independent direction.",
    "output": "ACK number 6001.",
    "exercise": "Trace connection close with FIN sequence numbers consuming one sequence number each.",
    "mistake": "Thinking UDP guarantees order because IP usually delivers. UDP offers no reliability/order.",
    "interview": {
     "q": "Practice (GATE-style MCQ): DNS typically uses? (A)TCP only (B)UDP port 53 (C)ICMP (D)SMTP",
     "a": "Answer (B) UDP port 53, TCP for large responses/zone transfer."
    }
   },
   {
    "title": "Congestion control",
    "definition": "Congestion control prevents network overload: TCP slow start exponential growth, congestion avoidance linear AIMD, fast retransmit/recovery on duplicate ACKs. Random early detection and explicit notification help routers. GATE computes cwnd evolution per RTT and throughput.",
    "points": [
     "Slow start: cwnd doubles per RTT until ssthresh",
     "Congestion avoidance: cwnd increases about 1 MSS per RTT",
     "Timeout: ssthresh=cwnd/2, cwnd=1 MSS; 3 dup ACK fast retransmit",
     "Effective window min(cwnd, receiver window)"
    ],
    "code": "cwnd=1 MSS, ssthresh=8. Slow start per RTT: 1,2,4,8.\nReach ssthresh, switch congestion avoidance: 9,10,11 per RTT.\nLoss by timeout at 11: ssthresh=5 (floor), cwnd=1.",
    "output": "cwnd sequence 1,2,4,8,9,10,11 then reset on timeout.",
    "exercise": "Trace cwnd with fast retransmit loss at cwnd16, stating ssthresh and new cwnd for Reno.",
    "mistake": "Confusing flow control (receiver) with congestion control (network).",
    "interview": {
     "q": "Practice (GATE-style MCQ): AIMD stands for? (A)Additive increase multiplicative decrease (B)Automatic IP management (C)ACK in duplicate (D)Adaptive interface mode",
     "a": "Answer (A)."
    }
   },
   {
    "title": "Application layer protocols",
    "definition": "Application protocols define services users see: HTTP web, DNS naming, FTP file transfer, SMTP mail sending, POP/IMAP retrieval, DHCP configuration. Most use client-server over TCP/UDP ports. GATE maps protocol, port, transport and stateful/stateless nature.",
    "points": [
     "HTTP stateless, cookies add state; HTTPS adds TLS",
     "DHCP DORA: Discover Offer Request Ack, UDP",
     "SMTP push mail to server; IMAP/POP retrieve",
     "FTP separate control 21 and data 20/active-passive"
    ],
    "code": "Browser opens https site: DNS query UDP53, TCP handshake 443, TLS handshake, HTTP GET.\nServer responds 200 with HTML, browser fetches embedded objects.\nPersistent connection reuses TCP for multiple requests.",
    "output": "DNS, TCP, TLS, HTTP GET sequence for web page.",
    "exercise": "Trace DHCP client obtaining IP from broadcast discover to acknowledgement, noting broadcast/unicast.",
    "mistake": "Calling HTTP stateful natively. Cookies/session mechanisms add state.",
    "interview": {
     "q": "Practice (GATE-style MCQ): DHCP server port is? (A)53 (B)67 (C)80 (D)25",
     "a": "Answer (B) UDP 67 server, 68 client."
    }
   },
   {
    "title": "DNS HTTP FTP SMTP",
    "definition": "These four protocols cover naming, web, file and mail: DNS hierarchical distributed database, HTTP request-response methods, FTP control/data channels, SMTP envelope commands. GATE asks record types, status codes, methods idempotency and mail flow.",
    "points": [
     "DNS records A IPv4, AAAA IPv6, MX mail, CNAME alias, NS delegation",
     "HTTP GET safe/idempotent; POST generally neither",
     "Status 200 OK, 301 redirect, 404 not found, 500 server error",
     "SMTP ports 25/587; mail retrieval IMAP 143, POP3 110"
    ],
    "code": "Mail to user@example.com: sender SMTP queries DNS MX for example.com.\nConnects to mail server port25, HELO, MAIL FROM, RCPT TO, DATA.\nRecipient reads via IMAP, mail stays on server.",
    "output": "MX lookup then SMTP delivery, IMAP retrieval.",
    "exercise": "Write HTTP request/response lines for GET /index.html and 404 case.",
    "mistake": "Using A record for mail routing; MX record specifies mail exchanger.",
    "interview": {
     "q": "Practice (GATE-style MCQ): HTTP status 404 means? (A)OK (B)Redirect (C)Not found (D)Server error",
     "a": "Answer (C) not found."
    }
   },
   {
    "title": "General Aptitude",
    "definition": "General Aptitude carries significant GATE marks covering verbal ability, numerical computation, reasoning, data interpretation and spatial aptitude. It rewards accuracy and speed with school-level concepts applied carefully. Strategy is daily mixed practice, not last-week cramming.",
    "points": [
     "Verbal: grammar, vocabulary in context, reading inference",
     "Numerical: percentages, ratio, speed, probability basics",
     "Data interpretation read axes/units before calculating",
     "Spatial: paper folding, rotation, mirror images"
    ],
    "code": "Price rises 20% then falls 20%: start100 ->120 ->96.\nNet change -4%, not zero, because bases differ.",
    "output": "Net 4% decrease.",
    "exercise": "Solve mixture, work-time and data-table set of 10 questions in 15 minutes, logging errors.",
    "mistake": "Ignoring aptitude as easy marks; it can decide rank bands.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Average of first 10 natural numbers is? (A)5 (B)5.5 (C)6 (D)4.5",
     "a": "Answer (B) 5.5. Sum55/10."
    }
   },
   {
    "title": "Subject-wise practice",
    "definition": "Subject-wise practice builds depth one subject at a time: learn concepts, solve topic questions, then mixed subject test and error review. Weightage guides order but weak high-weight topics deserve priority. GATE preparation needs cycles of study, test, analyse, revise.",
    "points": [
     "Learn, practice, test, analyse, revise loop per subject",
     "Track accuracy and time per topic, not just total solved",
     "Redo wrong questions after gap without seeing solution",
     "Prioritise high-weight plus weak areas"
    ],
    "code": "Week plan: OS concepts Mon-Tue, topic questions Wed, subject test Thu 60 min.\nFri analyse errors: 5 scheduling calculation, 3 page replacement.\nWeekend redo those types, then move to DBMS.",
    "output": "Subject cycle with error-driven revision built in.",
    "exercise": "Make two-week subject plan balancing college work, with test and revision slots fixed.",
    "mistake": "Only watching lectures without solving; recognition is not recall under exam pressure.",
    "interview": {
     "q": "Practice (GATE-style MSQ): Effective subject practice includes? (A)Timed tests (B)Error log (C)Only highlighting notes (D)Redo wrong questions",
     "a": "Answer (A),(B),(D). Highlighting alone does not build solving skill."
    }
   },
   {
    "title": "Previous Year Questions PYQs",
    "definition": "Previous year questions reveal exam pattern, depth and repeated concepts; solving them topic-wise after learning and paper-wise later is standard preparation. This topic is about using past papers as study material in your own preparation. Always solve before reading solutions and note concept behind each question.",
    "points": [
     "Topic-wise PYQ after finishing topic; full papers near exam",
     "Note concept and trap, not just answer option",
     "Repeated concepts signal high-yield areas",
     "Simulate exam timing in later phase"
    ],
    "code": "After finishing paging, solve 15 past paging questions timed 30 minutes.\nScore 11/15, errors: TLB EAT formula twice, page table size once.\nRevise those formulas, redo wrong three after 3 days.",
    "output": "PYQ set used diagnostically, errors drive revision.",
    "exercise": "Create topic-wise PYQ tracker columns: date, score, time, error cause, redo date.",
    "mistake": "Memorising answers of past questions. Exam repeats concepts with changed numbers.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Best first use of past papers topic-wise is? (A)Memorise options (B)Identify concept patterns and weaknesses (C)Skip theory (D)Only count marks",
     "a": "Answer (B). This is a practice question, not a past paper question."
    }
   },
   {
    "title": "Numerical Answer Type questions",
    "definition": "Numerical Answer Type questions require typing a number, often with range tolerance, and carry no negative marking in GATE pattern. They test exact calculation in topics like probability, cache, scheduling and networks. Unit and rounding care decides marks.",
    "points": [
     "No options to guess from; exact method essential",
     "No negative marking for NAT in GATE pattern; attempt all",
     "Check units: bits vs bytes, ms vs seconds",
     "Estimate magnitude to catch decimal errors"
    ],
    "code": "AMAT hit1ns miss rate4% penalty80ns: 1+0.04x80=4.2ns.\nMagnitude plausible between hit and penalty.\nEnter 4.2 in required unit ns.",
    "output": "Answer 4.2 ns.",
    "exercise": "Solve 10 NAT calculations writing unit at each step and final estimate check.",
    "mistake": "Leaving NAT blank fearing penalty; attempt with best calculated value.",
    "interview": {
     "q": "Practice (GATE-style NAT): 25% of 240 plus 10% of 300 equals?",
     "a": "Answer 90. 60+30=90."
    }
   },
   {
    "title": "Multiple Choice Questions",
    "definition": "Multiple Choice Questions have one correct option and negative marking, so elimination and partial knowledge matter. Options often encode common mistakes like off-by-one or formula swap. Read negation words NOT/EXCEPT carefully and verify units before marking.",
    "points": [
     "Eliminate options violating bounds or units",
     "Negative marking: guess only with reasonable elimination",
     "Watch NOT, EXCEPT, maximum/minimum wording",
     "Plug option back into condition to verify"
    ],
    "code": "Question asks minimum frames, options 2,3,4,5. Working gives at least 3.2 frames.\nFrames integer, minimum satisfying is 4, not 3.\nCeiling step is the trap.",
    "output": "Answer 4 frames after ceiling.",
    "exercise": "Practice set marking confidence per MCQ and review overconfident errors separately.",
    "mistake": "Choosing first matching option without reading all; later option may be more precise.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Which is NOT a transport protocol? (A)TCP (B)UDP (C)IP (D)SCTP",
     "a": "Answer (C) IP is network layer."
    }
   },
   {
    "title": "Multiple Select Questions",
    "definition": "Multiple Select Questions have one or more correct options, no negative marking in GATE pattern but no partial credit: exact set needed. Evaluate each option independently as true/false instead of hunting single answer. They test complete concept coverage.",
    "points": [
     "Judge every option independently",
     "No partial marks: missing one correct option loses all",
     "No negative marking pattern: attempt all MSQ",
     "Beware options true in special case but not generally"
    ],
    "code": "Options about BST: inorder sorted true; height always log n false; search O(h) true; duplicates handling varies statement check.\nSelect only universally true options set.\nOne false inclusion spoils whole question.",
    "output": "Select exact true set after independent checking.",
    "exercise": "Convert five MCQ topics into MSQ by writing four statements and marking each true/false with reason.",
    "mistake": "Stopping after finding one correct option in MSQ; others may also be correct.",
    "interview": {
     "q": "Practice (GATE-style MSQ): Which are sorting algorithms? (A)Merge sort (B)Dijkstra (C)Heap sort (D)BFS",
     "a": "Answer (A) and (C)."
    }
   },
   {
    "title": "Topic-wise mock tests",
    "definition": "Topic-wise mocks check mastery of one area under time, exposing formula gaps and calculation slips before full syllabus tests. Short frequent tests with immediate analysis beat rare long tests early. Track score trend per topic across attempts.",
    "points": [
     "30-45 minute topic test after completing topic",
     "Analyse every wrong and guessed question",
     "Repeat topic after revision with fresh questions",
     "Record time per question type"
    ],
    "code": "Paging mock 20 questions 30 min: score14, time overrun on EAT questions.\nAction: formula sheet drill 20 min, redo 6 wrong.\nRetest next week target 17+ within time.",
    "output": "Mock result converted to specific drill and retest target.",
    "exercise": "Schedule topic mocks for weakest three subjects this week with analysis slots.",
    "mistake": "Taking mocks without analysis; same mistakes repeat.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Main purpose of topic mock is? (A)Rank prediction only (B)Diagnose topic gaps (C)Replace study (D)Memorise answers",
     "a": "Answer (B) diagnose gaps."
    }
   },
   {
    "title": "Full-length mock tests",
    "definition": "Full-length mocks simulate three-hour GATE paper with virtual calculator, mixed subjects and aptitude, building stamina and paper strategy. Analyse by subject, question type, time spent and error cause. Frequency increases near exam, with revision between mocks.",
    "points": [
     "Simulate exact duration, no pauses, calculator only virtual",
     "Two-pass strategy: easy first, mark tough for return",
     "Analyse time sink questions and accuracy by section",
     "Space mocks with revision days between"
    ],
    "code": "Mock score 58/100: aptitude 12/15, core 46/85. Errors: 8 concept,6 calculation,4 misread.\nPlan: concept revision DBMS/OS, calculation drill NAT, misread checklist.\nNext mock after 4 days targeted work.",
    "output": "Analysis splits errors into actionable categories.",
    "exercise": "Create mock analysis sheet template and fill after next full test before checking rank.",
    "mistake": "Taking daily full mocks without revision; fatigue without learning.",
    "interview": {
     "q": "Practice (GATE-style MCQ): In full mock, stuck question best action is? (A)Spend 15 min (B)Mark and move on (C)Guess immediately always (D)Leave paper",
     "a": "Answer (B) mark and return later."
    }
   },
   {
    "title": "Time management",
    "definition": "Time management in preparation and exam balances high-weight subjects, revision cycles and question-level pacing. In paper, average under two minutes per mark guides skipping decisions. Weekly plans with buffer absorb college and life disruptions.",
    "points": [
     "Plan weekly targets by subject and revision, keep buffer",
     "Exam pacing: about 1.8 min per mark average",
     "Easy questions first secure marks and confidence",
     "Track actual study hours vs planned honestly"
    ],
    "code": "3-hour paper 100 marks: 180/100=1.8 min per mark.\n1-mark question stuck beyond 3 minutes: mark, move.\nReturn in second pass with remaining time.",
    "output": "Pacing rule derived from total time per mark.",
    "exercise": "Audit last week hours by subject and rebalance toward weak high-weight area.",
    "mistake": "Spending equal time on all subjects regardless weightage and strength.",
    "interview": {
     "q": "Practice (GATE-style NAT): Minutes per mark in 180-minute 100-mark paper?",
     "a": "Answer 1.8 minutes per mark."
    }
   },
   {
    "title": "Revision and formula sheets",
    "definition": "Revision converts learned material into exam recall through spaced repetition, formula sheets, error notebooks and active problem solving. One-page sheets per subject with conditions of formulas prevent misapplication. Final weeks shift from new topics to revision and mocks.",
    "points": [
     "Spaced revision: 1 day, 3 days, 1 week, 1 month",
     "Formula sheet includes when formula applies and units",
     "Error notebook records trap and correct method",
     "Active recall: solve before reading notes"
    ],
    "code": "Cache formula sheet entry: AMAT=hit+miss rate x penalty; note penalty includes access time definition check.\nExample with numbers beside formula.\nRevise sheet before topic mock.",
    "output": "Formula with condition and example prevents misuse.",
    "exercise": "Make one-page formula sheet for OS scheduling and memory with two worked mini-examples.",
    "mistake": "Copying entire notes as formula sheet; too long to revise quickly.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Best revision method is? (A)Reread passively (B)Active recall solving (C)Highlight more (D)New topics only",
     "a": "Answer (B) active recall."
    }
   },
   {
    "title": "Accuracy and negative marking strategy",
    "definition": "Accuracy strategy weighs expected value of guessing under negative marking: MCQ 1-mark penalty one-third, 2-mark penalty two-thirds in GATE pattern, NAT/MSQ no negative. Eliminating options raises expected value. Personal mock data should set attempt threshold.",
    "points": [
     "Expected value guess = p x marks - (1-p) x penalty",
     "Random guess 4 options 1-mark: 0.25 -0.75/3=0 expected",
     "Eliminate one option: p=1/3, EV positive for 1-mark",
     "NAT/MSQ attempt all, no negative pattern"
    ],
    "code": "1-mark MCQ, eliminated 2 options, p=0.5.\nEV=0.5x1 -0.5x(1/3)=0.5-0.167=0.333 positive.\nAttempt worthwhile.",
    "output": "Positive expected value 0.33, attempt the question.",
    "exercise": "From last mock, compute accuracy on guessed vs confident questions and set personal threshold.",
    "mistake": "Blind guessing all MCQ; expected value around zero with variance risk.",
    "interview": {
     "q": "Practice (GATE-style MCQ): Random guess 1-mark MCQ expected value approx? (A)1 (B)0.5 (C)0 (D)-1",
     "a": "Answer (C) about 0."
    }
   }
  ]
 }
];
