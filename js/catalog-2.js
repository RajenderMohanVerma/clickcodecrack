/* ClickCodeCrack extra catalog 2 — original concise tutorials: data, maths and AI. */
window.CCC_EXTRA_2 = [
{
  "id": "numpy",
  "name": "NumPy",
  "icon": "NP",
  "color": "#013243",
  "desc": "Fast n-dimensional arrays and vectorised maths for scientific Python.",
  "topics": [
    {
      "title": "NumPy Arrays and the ndarray",
      "definition": "NumPy stores numbers in an ndarray, a compact block of values that all share one data type. Unlike a Python list, an array supports whole-array maths executed in fast compiled code.",
      "points": ["shape gives the size of each dimension and ndim counts the dimensions.", "dtype fixes how each value is stored, for example int64 or float64.", "Element-wise operators such as + and * act position by position, not by joining lists."],
      "code": "import numpy as np\nmarks = np.array([72, 85, 90])\nprint(marks + 5)\nprint(marks.shape, marks.dtype)",
      "output": "[77 90 95]\n(3,) int64",
      "exercise": "Create an array of five temperatures in Celsius and convert all of them to Fahrenheit in one expression.",
      "mistake": "Expecting list behaviour: [1, 2] + [3] joins lists, but arrays add matching positions and need compatible shapes.",
      "interview": {"q": "Why is NumPy faster than Python lists for numeric work?", "a": "Values sit in one contiguous typed block, so vectorised operations run in compiled code without per-element Python overhead."}
    },
    {
      "title": "Creating Arrays: arange, linspace and Friends",
      "definition": "NumPy can generate arrays from ranges, evenly spaced points, or constant fills instead of typing every value. Choosing the right creator makes grids, axes and initial weights clear and reproducible.",
      "points": ["np.arange(start, stop, step) excludes stop, like range.", "np.linspace(start, stop, num) includes both ends and suits plotting axes.", "np.zeros, np.ones and np.full create shaped arrays of a repeated value.", "np.eye builds an identity matrix used in linear algebra."],
      "code": "import numpy as np\nprint(np.arange(0, 10, 3))\nprint(np.linspace(0, 1, 5))\nprint(np.zeros((2, 3), dtype=int))",
      "output": "[0 3 6 9]\n[0.   0.25 0.5  0.75 1.  ]\n[[0 0 0]\n [0 0 0]]",
      "exercise": "Make 11 evenly spaced x-values from -5 to 5, then a 3x3 identity matrix.",
      "mistake": "Using arange with float steps and expecting an exact final value; floating rounding can add or drop the last point, so prefer linspace.",
      "interview": {"q": "When do you choose linspace over arange?", "a": "When the number of points and both endpoints matter, such as a graph axis; arange fits when the step size matters."}
    },
    {
      "title": "Indexing, Slicing and Boolean Masking",
      "definition": "Indexing picks elements by position, slicing takes a range, and a boolean mask keeps only elements where a condition is true. Together they replace most hand-written filtering loops.",
      "points": ["a[1:4] returns positions 1, 2 and 3; negative indices count from the end.", "A mask such as a > 50 has the same shape as a and selects matching values.", "Two-dimensional access uses a[row, column], and a[:, 0] takes a whole column.", "Basic slices are views, so editing a slice can change the original array."],
      "code": "import numpy as np\nscores = np.array([42, 67, 89, 55, 91])\nprint(scores[1:4])\nprint(scores[scores >= 60])",
      "output": "[67 89 55]\n[67 89 91]",
      "exercise": "From a 4x4 array of numbers 1 to 16, print the second row, the last column and every value divisible by 3.",
      "mistake": "Writing scores[scores >= 60 and scores < 90]; use & with parentheses, because and cannot combine arrays element-wise.",
      "interview": {"q": "What is the difference between a view and a copy in NumPy?", "a": "A view shares memory with the original, so changes show in both; a copy owns separate memory and is independent."}
    },
    {
      "title": "Shape, Reshape and Broadcasting",
      "definition": "Reshape rearranges the same values into new dimensions without changing their count. Broadcasting lets NumPy stretch smaller shapes so operations between differently shaped arrays still work.",
      "points": ["reshape(-1, 3) lets NumPy infer the row count from the total size.", "Shapes broadcast when dimensions match or one of them equals 1.", "Adding a row vector to a matrix applies that row to every row.", "Use np.newaxis or reshape(-1, 1) to turn a row into a column."],
      "code": "import numpy as np\ngrid = np.arange(6).reshape(2, 3)\nprint(grid)\nprint(grid + np.array([10, 20, 30]))",
      "output": "[[0 1 2]\n [3 4 5]]\n[[10 21 32]\n [13 24 35]]",
      "exercise": "Reshape np.arange(12) into 3 rows, then subtract the column means from every row using broadcasting.",
      "mistake": "Reshaping to a size that does not match the element count, which raises an error instead of padding with zeros.",
      "interview": {"q": "State the broadcasting rule in one line.", "a": "Align shapes from the right; each pair of dimensions must be equal or one must be 1, otherwise the operation fails."}
    },
    {
      "title": "Vectorised Operations and Universal Functions",
      "definition": "Universal functions, or ufuncs, apply a maths operation to every element at once, such as sqrt or exp. Vectorising removes slow Python loops and states the maths directly.",
      "points": ["np.sqrt, np.log, np.sin and np.abs work element-wise on any shape.", "np.where(condition, x, y) picks values element by element without a loop.", "Comparisons return boolean arrays that feed masks and np.where.", "Chained ufuncs can create temporary arrays; the out parameter can reuse memory."],
      "code": "import numpy as np\nx = np.array([1.0, 4.0, 9.0, 16.0])\nprint(np.sqrt(x))\nprint(np.where(x > 5, 'big', 'small'))",
      "output": "[1. 2. 3. 4.]\n['small' 'small' 'big' 'big']",
      "exercise": "Given prices and quantities as arrays, compute line totals and flag totals above 1000 with np.where.",
      "mistake": "Calling math.sqrt on an array; the math module handles single numbers, so use np.sqrt for arrays.",
      "interview": {"q": "What makes an operation vectorised?", "a": "It is expressed over whole arrays and executed in compiled loops, avoiding an explicit Python loop over each element."}
    },
    {
      "title": "Aggregations Along Axes",
      "definition": "Aggregation functions such as sum, mean and max collapse an array into fewer values. The axis argument decides whether you summarise down the rows or across the columns.",
      "points": ["axis=0 collapses rows and gives one result per column.", "axis=1 collapses columns and gives one result per row.", "keepdims=True preserves dimensions so the result broadcasts back cleanly.", "argmax returns the position of the largest value, not the value itself."],
      "code": "import numpy as np\nsales = np.array([[10, 20, 30], [5, 15, 25]])\nprint(sales.sum(axis=0))\nprint(sales.mean(axis=1))",
      "output": "[15 35 55]\n[20. 15.]",
      "exercise": "For a marks array of students by subjects, print each student's average and each subject's highest mark.",
      "mistake": "Mixing up the axes: axis=0 does not mean 'per row', it means the row dimension disappears.",
      "interview": {"q": "How do you normalise each column of a matrix to zero mean?", "a": "Subtract X.mean(axis=0) from X; broadcasting applies the per-column means to every row."}
    },
    {
      "title": "Linear Algebra and Random Numbers",
      "definition": "The linalg module solves equations, multiplies matrices and finds eigenvalues, the maths behind regression and PCA. The random module with a seeded Generator produces repeatable simulated data.",
      "points": ["A @ B is matrix multiplication; A * B multiplies element by element.", "np.linalg.solve(A, b) solves Ax = b faster and more stably than inverting A.", "np.linalg.eig returns eigenvalues and eigenvectors of a square matrix.", "np.random.default_rng(seed) makes random results reproducible across runs."],
      "code": "import numpy as np\nA = np.array([[2.0, 1.0], [1.0, 3.0]])\nb = np.array([5.0, 10.0])\nprint(np.linalg.solve(A, b))\nrng = np.random.default_rng(42)\nprint(rng.integers(1, 7, size=5))",
      "output": "[1. 3.]\n[1 5 4 3 3]",
      "exercise": "Solve 3x + y = 9 and x + 2y = 8 with np.linalg.solve, then verify by multiplying A @ x.",
      "mistake": "Computing np.linalg.inv(A) @ b to solve equations; solve is quicker and numerically safer.",
      "interview": {"q": "Why seed a random generator in experiments?", "a": "A fixed seed makes simulated data and splits identical on every run, so results can be reproduced and debugged."}
    }
  ]
},
{
  "id": "pandas",
  "name": "Pandas",
  "icon": "PD",
  "color": "#150458",
  "desc": "Labelled tables for cleaning, joining and analysing real-world data.",
  "topics": [
    {
      "title": "Series and DataFrame Basics",
      "definition": "A Series is one labelled column of data, and a DataFrame is a table of Series sharing the same row index. Labels make selection readable where raw positions would be cryptic.",
      "points": ["df['marks'] returns a Series; df[['name', 'marks']] returns a DataFrame.", "The index labels rows and can be dates, IDs or names instead of 0, 1, 2.", "df.shape, df.dtypes and df.head() are the first three inspection calls.", "Each column has its own dtype, so text and numbers can share one table."],
      "code": "import pandas as pd\ndf = pd.DataFrame({'name': ['Asha', 'Ravi'], 'marks': [88, 76]})\nprint(df)\nprint(df['marks'].mean())",
      "output": "   name  marks\n0  Asha     88\n1  Ravi     76\n82.0",
      "exercise": "Build a DataFrame of four products with price and stock columns, then print the total stock value.",
      "mistake": "Treating a DataFrame like a list of rows; think column-first, because most pandas operations act on columns.",
      "interview": {"q": "How is a DataFrame different from a NumPy array?", "a": "A DataFrame has labelled rows and columns with a dtype per column, while an ndarray is unlabelled with one dtype overall."}
    },
    {
      "title": "Reading and Writing CSV, Excel and JSON",
      "definition": "Pandas reads files into DataFrames with read_csv, read_excel and read_json, and writes them back with the matching to_ methods. Parsing options handle headers, dates and messy separators at load time.",
      "points": ["parse_dates converts date text into real timestamps while reading.", "usecols loads only the columns you need from a wide file.", "index=False in to_csv stops pandas writing the row numbers as a column.", "na_values tells the reader which strings, such as 'NA' or '-', mean missing."],
      "code": "import pandas as pd\nfrom io import StringIO\ndf = pd.read_csv(StringIO('city,temp\\nDelhi,38\\nPune,31'))\nprint(df)\nprint(df.to_csv(index=False))",
      "output": "    city  temp\n0  Delhi    38\n1   Pune    31\ncity,temp\nDelhi,38\nPune,31",
      "exercise": "Save a small DataFrame to CSV without the index, read it back, and confirm the shape matches.",
      "mistake": "Forgetting index=False, which adds an unnamed index column that pollutes the file on the next read.",
      "interview": {"q": "How do you read a CSV that is too large for memory?", "a": "Use chunksize in read_csv to process the file in pieces, or load only needed columns with usecols and lean dtypes."}
    },
    {
      "title": "Selecting and Filtering with loc and iloc",
      "definition": "loc selects by label and boolean condition, while iloc selects by integer position. Filtering rows with a condition is the everyday way to answer questions about a table.",
      "points": ["df.loc[df['marks'] > 80, 'name'] filters rows and picks one column.", "iloc slices exclude the end position, but loc label slices include it.", "Combine conditions with & and |, wrapping each condition in parentheses.", "isin checks membership in a list of allowed values."],
      "code": "import pandas as pd\ndf = pd.DataFrame({'name': ['Asha', 'Ravi', 'Meera'], 'marks': [88, 76, 95]})\nprint(df.loc[df['marks'] >= 85, 'name'].tolist())\nprint(df.iloc[0])",
      "output": "['Asha', 'Meera']\nname     Asha\nmarks      88\nName: 0, dtype: object",
      "exercise": "From an orders table, select orders above 500 from the cities Delhi or Mumbai using isin and &.",
      "mistake": "Chained indexing like df[df.marks > 80]['grade'] = 'A', which may edit a copy; assign through loc in one step.",
      "interview": {"q": "loc versus iloc: what is the key difference?", "a": "loc works with index labels and conditions and includes slice endpoints; iloc works with positions and excludes the end."}
    },
    {
      "title": "Cleaning Data: Missing Values, Duplicates and Types",
      "definition": "Real data arrives with gaps, repeated rows and numbers stored as text. Cleaning fills or drops missing values, removes duplicates and converts columns to correct types before analysis.",
      "points": ["df.isna().sum() counts missing values per column.", "fillna with a median suits skewed numeric columns better than the mean.", "drop_duplicates keeps the first copy unless subset names key columns.", "pd.to_numeric with errors='coerce' turns bad text into NaN instead of crashing."],
      "code": "import pandas as pd\nimport numpy as np\ndf = pd.DataFrame({'age': [21, np.nan, 21, 30], 'city': ['Pune', 'Delhi', 'Pune', 'Goa']})\ndf['age'] = df['age'].fillna(df['age'].median())\nprint(df.drop_duplicates().reset_index(drop=True))",
      "output": "    age   city\n0  21.0   Pune\n1  21.0  Delhi\n2  30.0    Goa",
      "exercise": "Clean a marks column containing '85', 'absent' and '' into numbers, filling gaps with the class median.",
      "mistake": "Dropping every row with any missing value, which can delete most of the dataset when one column is sparse.",
      "interview": {"q": "When should you drop missing data instead of filling it?", "a": "When very few rows are affected or the value cannot be estimated honestly; filling invented values can bias results."}
    },
    {
      "title": "GroupBy, Aggregation and Pivot Tables",
      "definition": "GroupBy splits rows into groups, applies a summary such as mean or sum, and combines the results into one row per group. Pivot tables reshape those summaries into a readable grid.",
      "points": ["df.groupby('city')['sales'].sum() totals sales per city.", "agg accepts several functions at once, such as ['mean', 'count'].", "transform returns group statistics aligned to the original rows.", "pivot_table cross-tabulates two categories with values in the cells."],
      "code": "import pandas as pd\ndf = pd.DataFrame({'city': ['Delhi', 'Pune', 'Delhi'], 'sales': [100, 80, 150]})\nprint(df.groupby('city')['sales'].agg(['sum', 'mean']))",
      "output": "       sum   mean\ncity              \nDelhi  250  125.0\nPune    80   80.0",
      "exercise": "Group a students table by class and report count, average marks and top marks per class.",
      "mistake": "Averaging already-averaged group means to get an overall mean; weight by group size or aggregate the raw data.",
      "interview": {"q": "What does the split-apply-combine pattern mean?", "a": "Data is split into groups, a function is applied to each group, and the pieces are combined into one result."}
    },
    {
      "title": "Merging, Joining and Concatenating Tables",
      "definition": "Merge combines two tables on shared key columns, like a SQL join, while concat stacks tables along rows or columns. Choosing the join type decides which unmatched rows survive.",
      "points": ["how='inner' keeps only matching keys; 'left' keeps every left row.", "Validate keys with validate='one_to_many' to catch accidental row explosion.", "Suffixes rename overlapping non-key columns from both sides.", "pd.concat with ignore_index=True renumbers stacked rows cleanly."],
      "code": "import pandas as pd\nstudents = pd.DataFrame({'id': [1, 2], 'name': ['Asha', 'Ravi']})\nmarks = pd.DataFrame({'id': [1, 2], 'marks': [88, 76]})\nprint(students.merge(marks, on='id'))",
      "output": "   id  name  marks\n0   1  Asha     88\n1   2  Ravi     76",
      "exercise": "Left-join an orders table with a customers table and list orders whose customer details are missing.",
      "mistake": "Merging on a key with duplicates on both sides, silently multiplying rows; check key uniqueness first.",
      "interview": {"q": "Inner join versus left join in pandas merge?", "a": "Inner keeps only keys present in both tables; left keeps all left rows and fills right columns with NaN where unmatched."}
    },
    {
      "title": "Time Series and Resampling",
      "definition": "With a DatetimeIndex, pandas can slice by date strings, shift values for comparisons and resample frequent data into daily or monthly summaries. These tools power sales, weather and sensor analysis.",
      "points": ["pd.to_datetime converts text dates; set_index makes them the row labels.", "df['2026-01'] selects a whole month by partial string matching.", "resample('ME').sum() rolls daily rows into month-end totals.", "rolling(window=7).mean() smooths noise with a moving average."],
      "code": "import pandas as pd\nidx = pd.date_range('2026-01-01', periods=4, freq='D')\ns = pd.Series([10, 20, 30, 40], index=idx)\nprint(s.resample('2D').sum())",
      "output": "2026-01-01    30\n2026-01-03    70\nFreq: 2D, dtype: int64",
      "exercise": "Create 30 days of daily sales and compute a 7-day rolling average plus weekly totals.",
      "mistake": "Resampling before sorting by date or converting to datetime, which produces wrong or empty groups.",
      "interview": {"q": "What is the difference between resample and rolling?", "a": "Resample changes the time frequency, such as daily to monthly; rolling keeps the frequency and summarises a sliding window."}
    }
  ]
},
{
  "id": "scipy",
  "name": "SciPy",
  "icon": "SC",
  "color": "#0054a6",
  "desc": "Optimisation, integration, signals and statistics built on NumPy.",
  "topics": [
    {
      "title": "Sparse Matrices",
      "definition": "A sparse matrix stores only its non-zero entries, so huge mostly-empty tables fit in memory. Recommendation systems, text data and graph problems all rely on this compression.",
      "points": ["CSR format suits row slicing and matrix-vector products.", "CSC format suits column operations and some solvers.", "Density is the fraction of non-zero entries; low density favours sparse.", "Convert with .toarray() only when the dense form is small enough."],
      "code": "import numpy as np\nfrom scipy import sparse\nm = sparse.csr_matrix(np.array([[0, 5, 0], [3, 0, 0]]))\nprint(m.nnz, m.shape)\nprint(m @ np.array([1, 2, 3]))",
      "output": "2 (2, 3)\n[10  3]",
      "exercise": "Build a sparse matrix from a user-item rating grid with mostly zeros and report its density.",
      "mistake": "Calling .toarray() on a million-by-million sparse matrix, which tries to allocate the full dense grid and runs out of memory.",
      "interview": {"q": "When does a sparse matrix beat a dense one?", "a": "When most entries are zero, storage and multiplication cost scale with the non-zero count instead of rows times columns."}
    },
    {
      "title": "Linear Algebra with scipy.linalg",
      "definition": "scipy.linalg extends NumPy with specialised solvers for structured matrices, decompositions and matrix functions. It is the toolkit for least squares, eigenvalues and stable factorisations.",
      "points": ["lstsq finds the best-fit solution when equations outnumber unknowns.", "lu, qr and cholesky factor a matrix for repeated fast solves.", "eigh handles symmetric matrices faster and more stably than eig.", "Decompositions expose rank and conditioning problems in data."],
      "code": "import numpy as np\nfrom scipy import linalg\nA = np.array([[1.0, 1.0], [1.0, 2.0], [1.0, 3.0]])\nb = np.array([2.0, 3.0, 5.0])\nx, *_ = linalg.lstsq(A, b)\nprint(np.round(x, 2))",
      "output": "[0.33 1.5]",
      "exercise": "Fit a straight line to five (x, y) points using lstsq and compare with np.polyfit.",
      "mistake": "Inverting a nearly singular matrix and trusting the result; check the condition number with linalg.cond first.",
      "interview": {"q": "Why use QR decomposition for least squares?", "a": "QR is numerically stable and avoids squaring the condition number the way normal equations do."}
    },
    {
      "title": "Optimisation: minimise and curve_fit",
      "definition": "scipy.optimize finds inputs that minimise a cost function or fit a model curve to data. It underpins parameter estimation, portfolio tuning and model training.",
      "points": ["minimize needs a starting guess x0 and improves it iteratively.", "Bounds and constraints keep solutions inside sensible ranges.", "curve_fit estimates parameters of a function you define.", "The result object reports success, the optimum and the final cost."],
      "code": "from scipy.optimize import minimize\nf = lambda x: (x[0] - 3) ** 2 + (x[1] + 1) ** 2\nres = minimize(f, x0=[0, 0])\nprint(res.x.round(2), round(res.fun, 4))",
      "output": "[ 3. -1.] 0.0",
      "exercise": "Use curve_fit to estimate a and b in y = a * exp(b * x) from noisy sample points.",
      "mistake": "Starting far from any good region and landing in a local minimum; try several starting points for non-convex costs.",
      "interview": {"q": "What does curve_fit return besides parameters?", "a": "The covariance matrix of the estimates, whose diagonal square roots give parameter standard errors."}
    },
    {
      "title": "Numerical Integration and ODEs",
      "definition": "scipy.integrate computes definite integrals with quad and solves ordinary differential equations with solve_ivp. These model accumulated quantities and systems that change over time.",
      "points": ["quad returns both the integral value and an error estimate.", "solve_ivp steps a derivative function dy/dt = f(t, y) forward in time.", "t_span sets the interval and t_eval chooses output time points.", "Stiff systems may need the Radau or BDF method instead of RK45."],
      "code": "from scipy.integrate import quad\nvalue, error = quad(lambda x: x ** 2, 0, 3)\nprint('integral:', round(value, 2))",
      "output": "integral: 9.0",
      "exercise": "Model exponential decay dy/dt = -0.5y with solve_ivp and print y at t = 0, 2 and 4.",
      "mistake": "Passing a function that returns an array where quad expects a single float per call.",
      "interview": {"q": "When is numerical integration needed over a formula?", "a": "When the integrand has no closed-form antiderivative or only exists as measured data points."}
    },
    {
      "title": "Interpolation with interp1d and Splines",
      "definition": "Interpolation estimates values between known data points, filling gaps in measurements or resampling curves. Splines give smooth estimates by joining polynomial pieces.",
      "points": ["interp1d with kind='linear' connects neighbouring points with straight lines.", "Cubic splines keep the curve and its slope smooth at the knots.", "fill_value='extrapolate' extends beyond the data range, at your own risk.", "RegularGridInterpolator handles multi-dimensional grids."],
      "code": "import numpy as np\nfrom scipy.interpolate import interp1d\nf = interp1d([0, 1, 2], [0, 1, 4], kind='quadratic')\nprint(f([0.5, 1.5]))",
      "output": "[0.25 2.25]",
      "exercise": "Interpolate hourly temperature readings to estimate the temperature every 15 minutes.",
      "mistake": "Extrapolating far beyond measured data and treating the guess as reliable; models diverge quickly outside their range.",
      "interview": {"q": "Interpolation versus regression: what differs?", "a": "Interpolation passes through the known points to estimate between them; regression fits an overall trend and need not touch any point."}
    },
    {
      "title": "Signal Processing and the FFT",
      "definition": "scipy.signal filters noisy measurements and finds peaks, while the FFT reveals which frequencies a signal contains. Audio, ECG and vibration analysis all start here.",
      "points": ["butter designs a filter; filtfilt applies it without phase shift.", "find_peaks locates peaks with height and distance conditions.", "np.fft.rfft converts a real signal into frequency components.", "The sampling rate caps detectable frequency at half its value (Nyquist)."],
      "code": "import numpy as np\nfrom scipy.signal import find_peaks\nsignal = np.array([0, 2, 1, 3, 1, 4, 0])\npeaks, _ = find_peaks(signal)\nprint(peaks)",
      "output": "[1 3 5]",
      "exercise": "Generate a sine wave plus noise, smooth it with a Butterworth filter, and compare peak counts.",
      "mistake": "Filtering with filtfilt on very short signals, where edge padding distorts the ends.",
      "interview": {"q": "What does the FFT tell you about a signal?", "a": "How much of each frequency it contains, turning a time-domain waveform into a frequency spectrum."}
    },
    {
      "title": "Statistical Tests with scipy.stats",
      "definition": "scipy.stats provides probability distributions and hypothesis tests such as the t-test and chi-square test. Each test returns a statistic and a p-value for judging evidence.",
      "points": ["ttest_ind compares the means of two independent groups.", "chi2_contingency tests association between categorical variables.", "Distribution objects offer pdf, cdf and ppf methods.", "A small p-value is evidence against the null hypothesis, not proof."],
      "code": "from scipy import stats\na = [85, 88, 90, 87, 86]\nb = [78, 80, 79, 82, 81]\nprint(round(stats.ttest_ind(a, b).pvalue, 4))",
      "output": "0.0002",
      "exercise": "Test whether two classes differ in average marks, then check the same data with a Mann-Whitney U test.",
      "mistake": "Running many tests and reporting only the significant one, which inflates false positives.",
      "interview": {"q": "What exactly is a p-value?", "a": "The probability of seeing results at least as extreme as yours if the null hypothesis were true."}
    }
  ]
},
{
  "id": "matplotlib",
  "name": "Matplotlib",
  "icon": "MP",
  "color": "#11557c",
  "desc": "Publication-quality charts, from quick plots to custom figures.",
  "topics": [
    {
      "title": "Figures, Axes and pyplot",
      "definition": "A Figure is the whole canvas and each Axes is one plotting area inside it. The object-oriented style, creating fig and ax explicitly, scales from one chart to complex layouts.",
      "points": ["plt.subplots() returns a figure and its axes together.", "Call methods on ax, such as ax.plot and ax.set_title.", "figsize sets the canvas size in inches; dpi controls sharpness.", "plt.show() displays interactively, while savefig writes a file."],
      "code": "import matplotlib.pyplot as plt\nfig, ax = plt.subplots(figsize=(6, 4))\nax.plot([1, 2, 3], [10, 25, 18])\nax.set_title('Weekly Sales')\nfig.savefig('sales.png')\nprint('saved')",
      "output": "saved",
      "exercise": "Create a figure with a line of your weekly study hours and save it as study.png.",
      "mistake": "Mixing plt.plot state-machine calls with ax methods in one script, which makes later edits apply to the wrong axes.",
      "interview": {"q": "Figure versus Axes: what is the difference?", "a": "The Figure is the entire image; an Axes is a single plot area with its own scales inside that figure."}
    },
    {
      "title": "Line, Scatter and Bar Charts",
      "definition": "Line charts show trends over an ordered axis, scatter plots show relationships between two numeric variables, and bar charts compare categories. Choosing the right type is half of honest visualisation.",
      "points": ["ax.plot suits continuous trends; add marker='o' to show data points.", "ax.scatter can encode a third variable with colour or size.", "ax.bar compares categories; barh reads better with long labels.", "Alpha transparency reveals overlapping scatter points."],
      "code": "import matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nax.bar(['Jan', 'Feb', 'Mar'], [120, 150, 135], color='teal')\nax.set_ylabel('Orders')\nfig.savefig('orders.png')\nprint('bar chart saved')",
      "output": "bar chart saved",
      "exercise": "Plot height versus weight for ten people as a scatter, then monthly rainfall as bars.",
      "mistake": "Starting a bar chart's y-axis above zero, which exaggerates small differences between bars.",
      "interview": {"q": "When is a scatter plot better than a line chart?", "a": "When both variables are numeric measurements and you want to see correlation, clusters or outliers rather than a trend."}
    },
    {
      "title": "Labels, Legends, Ticks and Styling",
      "definition": "Titles, axis labels and legends tell the reader what a chart means without guessing. Tick formatting and a consistent style turn a draft plot into a presentable figure.",
      "points": ["Every axis needs a label with units, such as 'Temperature (°C)'.", "label= inside plot calls feeds ax.legend().", "ax.tick_params and formatters control tick size and number format.", "plt.style.use('ggplot') applies a ready-made visual theme."],
      "code": "import matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nax.plot([1, 2, 3], [2, 4, 3], label='Product A')\nax.plot([1, 2, 3], [1, 3, 5], label='Product B')\nax.set_xlabel('Month')\nax.set_ylabel('Sales (lakh)')\nax.legend()\nfig.savefig('compare.png')\nprint('styled chart saved')",
      "output": "styled chart saved",
      "exercise": "Restyle a two-line chart with a legend outside the plot area and gridlines on the y-axis only.",
      "mistake": "Relying on colour alone to separate lines; add markers or line styles so the chart survives greyscale printing.",
      "interview": {"q": "What three elements make a chart self-explanatory?", "a": "A clear title, labelled axes with units, and a legend or direct labels identifying each series."}
    },
    {
      "title": "Subplots and GridSpec Layouts",
      "definition": "Subplots place several charts in one figure so related views can be compared side by side. GridSpec gives finer control when panels need different sizes.",
      "points": ["plt.subplots(2, 2) returns a 2x2 grid of axes to index.", "sharex and sharey align scales across panels for fair comparison.", "fig.tight_layout() prevents titles and labels from overlapping.", "GridSpec spans let one panel stretch across multiple cells."],
      "code": "import matplotlib.pyplot as plt\nfig, axes = plt.subplots(1, 2, figsize=(8, 3))\naxes[0].plot([1, 2, 3], [3, 5, 4])\naxes[0].set_title('Trend')\naxes[1].bar(['A', 'B'], [7, 5])\naxes[1].set_title('Totals')\nfig.tight_layout()\nfig.savefig('panels.png')\nprint('two panels saved')",
      "output": "two panels saved",
      "exercise": "Build a 2x2 dashboard of line, bar, scatter and histogram panels sharing one figure title.",
      "mistake": "Forgetting tight_layout, so neighbouring subplot titles collide with axis labels.",
      "interview": {"q": "Why share axes between subplots?", "a": "Shared scales keep comparisons honest and remove repeated tick labels, reducing clutter."}
    },
    {
      "title": "Histograms, Box Plots and Violin Plots",
      "definition": "Distribution plots show how values spread, where they centre and whether outliers exist. Histograms count values in bins, while box and violin plots summarise quartiles and shape.",
      "points": ["Bin count changes a histogram's story; try a few values.", "A box plot marks median, quartiles and outlier points.", "Violin plots add the full density shape around the box.", "density=True normalises a histogram so areas sum to one."],
      "code": "import matplotlib.pyplot as plt\nmarks = [55, 62, 70, 72, 75, 78, 80, 84, 88, 92]\nfig, ax = plt.subplots()\nax.hist(marks, bins=5, edgecolor='white')\nax.set_xlabel('Marks')\nax.set_ylabel('Students')\nfig.savefig('marks.png')\nprint('histogram saved')",
      "output": "histogram saved",
      "exercise": "Compare marks of two classes with side-by-side box plots and note median and spread differences.",
      "mistake": "Using too few bins, which hides bimodality, or too many, which turns noise into fake patterns.",
      "interview": {"q": "What does the box in a box plot represent?", "a": "The interquartile range from the 25th to 75th percentile, with a line at the median."}
    },
    {
      "title": "Heatmaps, Images and Contour Plots",
      "definition": "Heatmaps colour a grid of values, imshow displays image-like arrays, and contours join points of equal height. These views suit correlation matrices, maps and two-variable functions.",
      "points": ["ax.imshow(matrix) renders a 2D array as coloured cells.", "A colourbar explains what the colours mean numerically.", "Annotate cells with values when exact numbers matter.", "ax.contour draws level lines; contourf fills between them."],
      "code": "import matplotlib.pyplot as plt\nimport numpy as np\ndata = np.array([[1.0, 0.8], [0.8, 1.0]])\nfig, ax = plt.subplots()\nimg = ax.imshow(data, cmap='viridis', vmin=0, vmax=1)\nfig.colorbar(img, ax=ax)\nfig.savefig('heatmap.png')\nprint('heatmap saved')",
      "output": "heatmap saved",
      "exercise": "Draw a correlation heatmap for a small DataFrame and annotate each cell with its value.",
      "mistake": "Omitting the colourbar or using a rainbow palette, leaving readers unable to map colour to value.",
      "interview": {"q": "Why prefer perceptually uniform colormaps like viridis?", "a": "Equal numeric steps look like equal colour steps, and they stay readable for colour-blind viewers."}
    },
    {
      "title": "Annotations and Saving Publication Figures",
      "definition": "Annotations point out the one value a reader must notice, such as a peak or an event date. Saving with the right format and resolution keeps figures sharp in reports and slides.",
      "points": ["ax.annotate adds text with an arrow to a chosen point.", "ax.axhline and axvline mark thresholds and event dates.", "PNG suits slides; PDF or SVG keeps vector sharpness for print.", "bbox_inches='tight' trims empty margins when saving."],
      "code": "import matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nax.plot([1, 2, 3, 4], [10, 30, 25, 40])\nax.annotate('Peak: 40', xy=(4, 40), xytext=(2.6, 42),\n            arrowprops=dict(arrowstyle='->'))\nfig.savefig('peak.pdf', bbox_inches='tight')\nprint('annotated figure saved')",
      "output": "annotated figure saved",
      "exercise": "Annotate the maximum point of a temperature line and export the figure as both PNG and PDF.",
      "mistake": "Saving at screen dpi and stretching the image in a report, producing blurry text.",
      "interview": {"q": "PNG or PDF for a journal figure, and why?", "a": "PDF, because vector lines and text stay sharp at any size; PNG is a fixed-resolution raster."}
    }
  ]
},
{
  "id": "statistics",
  "name": "Statistics",
  "icon": "ST",
  "color": "#7c3aed",
  "desc": "Summarise data, quantify uncertainty and test claims with evidence.",
  "topics": [
    {
      "title": "Populations, Samples and Types of Data",
      "definition": "A population is every unit you care about, while a sample is the subset you actually measure. Data is categorical or numerical, and that type decides which summaries make sense.",
      "points": ["Parameters describe populations; statistics estimate them from samples.", "Nominal data has unordered categories, ordinal data has ranked ones.", "Discrete values are counted, continuous values are measured.", "Random sampling protects against selection bias."],
      "code": "import statistics as st\nsample = [72, 85, 90, 68, 77]\nprint(st.mean(sample))\nprint(len(sample))",
      "output": "78.4\n5",
      "exercise": "Classify these as nominal, ordinal, discrete or continuous: blood group, star rating, siblings, height.",
      "mistake": "Surveying only volunteers and generalising to everyone; a biased sample cannot be fixed by a bigger sample.",
      "interview": {"q": "Parameter versus statistic: what is the difference?", "a": "A parameter is a fixed population value, usually unknown; a statistic is computed from a sample to estimate it."}
    },
    {
      "title": "Centre and Spread: Mean, Median and Standard Deviation",
      "definition": "Centre measures such as mean and median locate typical values, while spread measures show how far values scatter around them. Reporting both prevents a single average from hiding the real picture.",
      "points": ["The median resists outliers; the mean is pulled toward them.", "Variance averages squared distances from the mean.", "Standard deviation returns spread to the original units.", "The interquartile range covers the middle half of the data."],
      "code": "import statistics as st\ndata = [10, 12, 12, 14, 100]\nprint(st.mean(data), st.median(data))\nprint(round(st.pstdev(data), 2))",
      "output": "29.6 12\n35.08",
      "exercise": "Compute mean, median and standard deviation of monthly incomes with and without one very large salary.",
      "mistake": "Quoting only the mean for skewed data like income, where the median describes a typical person better.",
      "interview": {"q": "Why square deviations in variance instead of using absolute values?", "a": "Squaring penalises large deviations more and makes variance mathematically convenient for sums of independent variables."}
    },
    {
      "title": "Probability Rules and Bayes' Theorem",
      "definition": "Probability measures uncertainty between 0 and 1, with rules for combining events. Bayes' theorem updates a prior belief with new evidence to give a posterior probability.",
      "points": ["P(A or B) = P(A) + P(B) - P(A and B).", "Independent events multiply: P(A and B) = P(A) x P(B).", "Bayes: P(A|B) = P(B|A) x P(A) / P(B).", "Base rates matter: rare conditions stay unlikely even after a positive test."],
      "code": "# Disease rate 1%, test sensitivity 99%, false positive 5%\nprior = 0.01\nposterior = 0.99 * prior / (0.99 * prior + 0.05 * 0.99)\nprint(round(posterior, 3))",
      "output": "0.167",
      "exercise": "A bag has 3 red and 7 blue balls. Find P(red), then P(second red given first was red) without replacement.",
      "mistake": "Ignoring the base rate and assuming a 99% accurate test means a positive result is 99% likely true.",
      "interview": {"q": "State Bayes' theorem and name each term.", "a": "Posterior equals likelihood times prior divided by evidence: P(A|B) = P(B|A)P(A)/P(B)."}
    },
    {
      "title": "Random Variables and Common Distributions",
      "definition": "A random variable assigns numbers to uncertain outcomes, and its distribution describes how likely each value is. Normal, binomial and Poisson distributions model most everyday phenomena.",
      "points": ["The normal distribution is symmetric and fixed by mean and standard deviation.", "Binomial counts successes in a fixed number of yes/no trials.", "Poisson counts events in a fixed interval, such as calls per hour.", "About 68% of normal data lies within one standard deviation of the mean."],
      "code": "from scipy import stats\n# Height ~ Normal(170, 8): P(height > 186)\nprint(round(1 - stats.norm.cdf(186, 170, 8), 4))\n# P(exactly 3 heads in 5 tosses)\nprint(round(stats.binom.pmf(3, 5, 0.5), 4))",
      "output": "0.0228\n0.3125",
      "exercise": "Model defective items in a batch of 50 with p = 0.02 and find P(at most 1 defective).",
      "mistake": "Assuming every dataset is normal; counts, incomes and waiting times usually are not.",
      "interview": {"q": "Which distribution models arrivals per hour, and why?", "a": "Poisson, because it counts independent events occurring at a constant average rate in a fixed interval."}
    },
    {
      "title": "Sampling, Central Limit Theorem and Confidence Intervals",
      "definition": "Sample means vary from sample to sample, but the central limit theorem says their distribution becomes approximately normal as size grows. A confidence interval turns that variation into a plausible range for the true mean.",
      "points": ["Standard error = standard deviation / square root of sample size.", "Larger samples shrink the interval, but with diminishing returns.", "A 95% interval uses roughly mean +/- 2 standard errors.", "The CLT works even when the original data is not normal."],
      "code": "import numpy as np\nrng = np.random.default_rng(1)\nsample = rng.normal(50, 10, size=100)\nmean, se = sample.mean(), sample.std(ddof=1) / 10\nprint(round(mean - 1.96 * se, 1), round(mean + 1.96 * se, 1))",
      "output": "47.6 50.9",
      "exercise": "Simulate 1000 sample means from a skewed distribution and check how normal their histogram looks.",
      "mistake": "Reading a 95% confidence interval as a 95% chance the true value is inside this one interval; the method, not the interval, carries the 95%.",
      "interview": {"q": "How does quadrupling sample size affect interval width?", "a": "Standard error halves because it scales with 1/sqrt(n), so the interval becomes about half as wide."}
    },
    {
      "title": "Hypothesis Testing, p-Values and Errors",
      "definition": "A hypothesis test weighs data against a null hypothesis of no effect, summarised by a p-value. Decisions balance Type I errors, false alarms, against Type II errors, missed effects.",
      "points": ["Reject the null when p is below the chosen significance level, often 0.05.", "Statistical significance is not practical importance; check effect size.", "Power rises with sample size, effect size and lower noise.", "Pre-registering the test prevents hunting for significance."],
      "code": "from scipy import stats\nbefore = [60, 62, 58, 65, 61]\nafter = [66, 68, 64, 70, 67]\nresult = stats.ttest_rel(before, after)\nprint('p < 0.001:', result.pvalue < 0.001)",
      "output": "p < 0.001: True",
      "exercise": "Design a test for whether a new teaching method raises scores: state hypotheses, test choice and error risks.",
      "mistake": "Treating p = 0.06 as 'no effect' and p = 0.04 as 'proven'; both are similar evidence on a continuum.",
      "interview": {"q": "Type I versus Type II error?", "a": "Type I rejects a true null (false positive); Type II fails to reject a false null (false negative)."}
    },
    {
      "title": "Correlation and Linear Regression",
      "definition": "Correlation measures how strongly two variables move together on a -1 to 1 scale. Linear regression fits the best straight line to predict one variable from another.",
      "points": ["Pearson r captures linear association only.", "R-squared is the share of variance the model explains.", "The slope is the expected change in y per unit change in x.", "Residual plots reveal curves and outliers the summary hides."],
      "code": "import numpy as np\nx = np.array([1, 2, 3, 4, 5])\ny = np.array([2, 4, 5, 4, 6])\nprint(round(np.corrcoef(x, y)[0, 1], 3))\nslope, intercept = np.polyfit(x, y, 1)\nprint(round(slope, 2), round(intercept, 2))",
      "output": "0.853\n0.8 1.8",
      "exercise": "Regress exam marks on study hours for eight students and interpret the slope in plain words.",
      "mistake": "Claiming causation from correlation; a third variable may drive both, as ice-cream sales and drowning share summer.",
      "interview": {"q": "Why can a strong correlation still mislead?", "a": "Confounding, reverse causation or a curved relationship can produce association without a direct causal effect."}
    }
  ]
},
{
  "id": "math",
  "name": "Math",
  "icon": "MA",
  "color": "#dc2626",
  "desc": "Core mathematics for computing: logic, calculus and linear algebra.",
  "topics": [
    {
      "title": "Sets, Logic and Number Systems",
      "definition": "Sets collect distinct objects and logic combines true/false statements with AND, OR and NOT. Binary, octal and hexadecimal number systems are how computers store and display values.",
      "points": ["Union joins sets, intersection keeps common elements, difference removes them.", "De Morgan's laws swap AND/OR when negating a compound statement.", "Each hex digit equals exactly four binary bits.", "Two's complement represents negative integers in fixed-width binary."],
      "code": "a = {1, 2, 3, 4}\nb = {3, 4, 5}\nprint(a & b, a | b, a - b)\nprint(bin(13), hex(255))",
      "output": "{3, 4} {1, 2, 3, 4, 5} {1, 2}\n0b1101 0xff",
      "exercise": "Convert 45 to binary and hex, then verify with Python's int(x, base) in reverse.",
      "mistake": "Assuming 0.1 is exact in binary; like 1/3 in decimal, it repeats forever and is stored approximately.",
      "interview": {"q": "Why do programmers use hexadecimal for memory addresses?", "a": "It is compact and maps cleanly to bytes: two hex digits per byte, four bits per digit."}
    },
    {
      "title": "Functions, Limits and Continuity",
      "definition": "A function maps each input to exactly one output, and a limit describes the value it approaches near a point. Continuity means the graph has no jumps, holes or breaks.",
      "points": ["Domain is allowed inputs; range is produced outputs.", "A limit can exist even where the function is undefined.", "Continuous at a point: limit equals the function value there.", "Composition feeds one function's output into another."],
      "code": "def f(x):\n    return (x ** 2 - 1) / (x - 1) if x != 1 else None\nfor x in [0.9, 0.99, 1.01, 1.1]:\n    print(x, round(f(x), 3))",
      "output": "0.9 1.9\n0.99 1.99\n1.01 2.01\n1.1 2.1",
      "exercise": "Show numerically that (x^2 - 4)/(x - 2) approaches 4 as x approaches 2.",
      "mistake": "Plugging in the point itself and declaring no limit when you get 0/0; simplify or approach from both sides.",
      "interview": {"q": "What three conditions make f continuous at a point?", "a": "f is defined there, the limit exists there, and the limit equals the function value."}
    },
    {
      "title": "Derivatives, Gradients and the Chain Rule",
      "definition": "A derivative measures instantaneous rate of change, the slope of a curve at a point. Gradients extend this to many variables and point in the direction of steepest increase.",
      "points": ["Power rule: derivative of x^n is n*x^(n-1).", "The chain rule multiplies derivatives through nested functions.", "Setting the derivative to zero finds candidate maxima and minima.", "Gradient descent steps opposite the gradient to reduce a loss."],
      "code": "def f(x):\n    return x ** 2 - 4 * x + 7\n# numeric derivative at x = 3\nh = 1e-5\nprint(round((f(3 + h) - f(3 - h)) / (2 * h), 4))",
      "output": "2.0",
      "exercise": "Differentiate 3x^3 - 5x + 2 by hand, then verify numerically at x = 2.",
      "mistake": "Forgetting the inner derivative in the chain rule, for example writing d/dx of (2x+1)^3 as 3(2x+1)^2 without the factor 2.",
      "interview": {"q": "Why does gradient descent subtract the gradient?", "a": "The gradient points uphill toward steepest increase, so moving against it decreases the loss fastest locally."}
    },
    {
      "title": "Integrals and Multivariable Calculus",
      "definition": "An integral accumulates a quantity, such as area under a curve or total change from a rate. Partial derivatives and multiple integrals extend calculus to functions of several variables.",
      "points": ["The fundamental theorem links integrals and derivatives as inverses.", "A definite integral gives a number; an indefinite one gives a family plus C.", "Partial derivatives vary one variable while holding others fixed.", "Double integrals accumulate over a region, giving volume under a surface."],
      "code": "import numpy as np\nx = np.linspace(0, 3, 10001)\narea = np.trapezoid(x ** 2, x)\nprint(round(area, 3))",
      "output": "9.0",
      "exercise": "Estimate the area under sin(x) from 0 to pi numerically and compare with the exact value 2.",
      "mistake": "Dropping the constant of integration, which loses the whole family of antiderivatives.",
      "interview": {"q": "What does a partial derivative mean physically?", "a": "The rate of change with respect to one variable while every other variable is held constant."}
    },
    {
      "title": "Vectors, Matrices and Linear Systems",
      "definition": "Vectors represent quantities with direction and magnitude, and matrices transform them by rotation, scaling or projection. Solving Ax = b finds inputs that a transformation maps to a target output.",
      "points": ["The dot product measures alignment; zero means perpendicular.", "Matrix multiplication composes transformations, and order matters.", "The determinant scales area or volume; zero means the matrix is singular.", "Rank counts independent rows or columns."],
      "code": "import numpy as np\nA = np.array([[2.0, 1.0], [1.0, 3.0]])\nprint(A @ np.array([1.0, 3.0]))\nprint(round(np.linalg.det(A), 1))",
      "output": "[5. 10.]\n5.0",
      "exercise": "Check whether vectors [1, 2] and [2, -1] are perpendicular using the dot product.",
      "mistake": "Assuming AB equals BA for matrices; multiplication is generally not commutative.",
      "interview": {"q": "What does a zero determinant tell you?", "a": "The matrix is singular: it squashes space to a lower dimension and has no inverse, so Ax = b may have no or infinite solutions."}
    },
    {
      "title": "Eigenvalues, SVD and the Maths of PCA",
      "definition": "Eigenvectors are directions a matrix only stretches, scaled by their eigenvalues. The singular value decomposition factorises any matrix and powers PCA, compression and recommendation systems.",
      "points": ["Av = lambda v defines an eigenvector v with eigenvalue lambda.", "SVD writes A = U S Vt with orthogonal U and V.", "Large singular values carry the most information in the data.", "PCA keeps top components to reduce dimensions with least loss."],
      "code": "import numpy as np\nA = np.array([[2.0, 0.0], [0.0, 3.0]])\nvalues, vectors = np.linalg.eig(A)\nprint(values)\nprint(np.linalg.svd(A, compute_uv=False))",
      "output": "[2. 3.]\n[3. 2.]",
      "exercise": "Compress a small greyscale image array with SVD keeping only the top 5 singular values.",
      "mistake": "Applying eig to non-square matrices; use SVD, which works for any shape.",
      "interview": {"q": "How does PCA use eigenvalues?", "a": "It eigendecomposes the covariance matrix; top eigenvectors are directions of maximum variance and become the principal components."}
    },
    {
      "title": "Combinatorics, Recurrence and Graph Basics",
      "definition": "Combinatorics counts arrangements and selections, recurrences define sequences from earlier terms, and graphs model connections between nodes. These underpin algorithm analysis and network problems.",
      "points": ["Permutations count order, combinations ignore it: nCr = n! / (r!(n-r)!).", "The pigeonhole principle forces a collision when items exceed boxes.", "Recurrences like T(n) = 2T(n/2) + n describe divide-and-conquer costs.", "A tree with n nodes always has exactly n - 1 edges."],
      "code": "from math import comb, perm\nprint(comb(10, 3), perm(10, 3))\n# handshake count in a complete graph of 6 people\nprint(comb(6, 2))",
      "output": "120 720\n15",
      "exercise": "Count ways to choose a 4-person committee from 12 students, then ways to seat them in a row.",
      "mistake": "Using permutations when order does not matter, overcounting committees by r! .",
      "interview": {"q": "Why does a tree on n nodes have n-1 edges?", "a": "It is connected with no cycles; adding any edge creates a cycle and removing any disconnects it, fixing the count at n-1."}
    }
  ]
},
{
  "id": "data-science",
  "name": "Data Science",
  "icon": "DS",
  "color": "#0891b2",
  "desc": "Turn raw data into decisions with analysis, models and storytelling.",
  "topics": [
    {
      "title": "The Data Science Lifecycle and Problem Framing",
      "definition": "A data science project moves from a business question through data collection, analysis and modelling to a decision. Framing the question and success metric first prevents building the wrong solution well.",
      "points": ["Define the decision, the metric and the baseline before touching data.", "A simple rule-based baseline exposes whether modelling adds value.", "Iterate: findings often reframe the original question.", "Ship an answer stakeholders can act on, not just a model file."],
      "code": "# Frame before modelling\nquestion = 'Which users will churn next month?'\nmetric = 'recall at top 10% risk scores'\nbaseline = 'flag users inactive 30+ days'\nprint(question)\nprint(metric, '|', baseline)",
      "output": "Which users will churn next month?\nrecall at top 10% risk scores | flag users inactive 30+ days",
      "exercise": "Frame a project to reduce delivery delays: write the decision, metric, baseline and data you would need.",
      "mistake": "Starting with a favourite algorithm before agreeing what success looks like in business terms.",
      "interview": {"q": "How do you start an ambiguous data science project?", "a": "Clarify the decision and metric, build a simple baseline, explore the data, then iterate with stakeholders on findings."}
    },
    {
      "title": "Data Collection: SQL, APIs and Files",
      "definition": "Data arrives from databases via SQL, from services via APIs, and from files such as CSV or JSON. Reliable collection records sources, timestamps and extraction logic so results can be reproduced.",
      "points": ["SQL joins and filters shape data before it reaches Python.", "APIs need pagination handling, rate-limit respect and retries.", "Log row counts and date ranges for every extract.", "Store raw data untouched; clean in a separate, repeatable step."],
      "code": "import sqlite3\nimport pandas as pd\nconn = sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE sales (city TEXT, amount INT)')\nconn.executemany('INSERT INTO sales VALUES (?, ?)', [('Delhi', 100), ('Pune', 80), ('Delhi', 150)])\nprint(pd.read_sql('SELECT city, SUM(amount) AS total FROM sales GROUP BY city', conn))",
      "output": "    city  total\n0  Delhi    250\n1   Pune     80",
      "exercise": "Write a SQL query for monthly order counts and load the result into a DataFrame.",
      "mistake": "Editing the raw extract by hand, so nobody can reproduce the analysis from source later.",
      "interview": {"q": "Why keep raw data immutable?", "a": "It preserves an audit trail and lets you rerun cleaning steps differently without recollecting data."}
    },
    {
      "title": "Exploratory Data Analysis (EDA)",
      "definition": "EDA is the detective phase: distributions, missingness, outliers and relationships are inspected before any modelling. Good EDA finds data errors early and suggests which features will matter.",
      "points": ["Start with shape, dtypes, missing counts and duplicate checks.", "Histograms and box plots reveal skew and outliers per column.", "Correlation heatmaps flag redundant or leaky features.", "Compare groups, such as churned versus retained, on key variables."],
      "code": "import pandas as pd\ndf = pd.DataFrame({'age': [21, 35, 35, 120], 'income': [30, 55, 60, 58]})\nprint(df.describe().round(1))\nprint(df.isna().sum().to_dict())",
      "output": "         age  income\ncount    4.0     4.0\nmean    52.8    50.8\nstd     45.3    14.0\nmin     21.0    30.0\n25%     31.5    48.8\n50%     35.0    56.5\n75%     56.2    58.5\nmax    120.0    60.0\n{'age': 0, 'income': 0}",
      "exercise": "Run EDA on a dataset of your choice and list three data-quality issues plus two patterns worth modelling.",
      "mistake": "Modelling before looking at the data, so an impossible age of 120 silently distorts every result.",
      "interview": {"q": "What are the first five checks in EDA?", "a": "Shape, column types, missing values, duplicates, and distributions with outliers for numeric columns."}
    },
    {
      "title": "Feature Engineering",
      "definition": "Feature engineering transforms raw columns into signals a model can learn from, such as ratios, date parts and category encodings. It often improves results more than switching algorithms.",
      "points": ["One-hot encoding turns categories into 0/1 columns for linear models.", "Scaling puts features on comparable ranges for distance-based models.", "Date parts like weekday or month capture seasonal patterns.", "Aggregates such as average spend per user summarise history."],
      "code": "import pandas as pd\ndf = pd.DataFrame({'city': ['Delhi', 'Pune', 'Delhi'], 'spend': [500, 300, 700], 'visits': [5, 3, 7]})\ndf['spend_per_visit'] = df['spend'] / df['visits']\nprint(pd.get_dummies(df, columns=['city']))",
      "output": "   spend  visits  spend_per_visit  city_Delhi  city_Pune\n0    500       5            100.0        True      False\n1    300       3            100.0       False       True\n2    700       7            100.0        True      False",
      "exercise": "Engineer three features from a signup date and purchase history that might predict repeat buying.",
      "mistake": "Building features from future information, like total lifetime spend, which leaks the answer into training.",
      "interview": {"q": "What is target leakage in feature engineering?", "a": "Using information that would not be available at prediction time, inflating offline scores that collapse in production."}
    },
    {
      "title": "A/B Testing and Experiment Design",
      "definition": "An A/B test randomly splits users between a control and a variant to measure causal impact. Randomisation, a pre-chosen metric and enough sample size make the comparison trustworthy.",
      "points": ["Random assignment balances known and unknown confounders.", "Decide the primary metric and duration before launching.", "Peeking early and stopping on significance inflates false positives.", "Report effect size with a confidence interval, not just p-values."],
      "code": "from statsmodels.stats.proportion import proportions_ztest\n# 120/1000 converted in A, 150/1000 in B\nstat, p = proportions_ztest([150, 120], [1000, 1000])\nprint(round(p, 4))",
      "output": "0.0496",
      "exercise": "Design an A/B test for a new checkout button: metric, split, sample size reasoning and stopping rule.",
      "mistake": "Running the test until it looks significant, then stopping; fixed horizons or sequential methods are required.",
      "interview": {"q": "Why randomise instead of comparing before and after?", "a": "Before-after confounds the change with time effects like seasonality; randomisation isolates the variant's causal impact."}
    },
    {
      "title": "From Analysis to Model: Baselines and Validation",
      "definition": "Before advanced modelling, a baseline sets the bar and a validation scheme estimates real-world performance. Time-based splits matter when data arrives over time.",
      "points": ["Baselines include predicting the mean, majority class or last value.", "Hold out a test set that is touched only for final scoring.", "Split time series by date, never randomly, to avoid future leakage.", "Track experiments with data version, features and metric together."],
      "code": "from sklearn.dummy import DummyClassifier\nfrom sklearn.metrics import accuracy_score\nX = [[1], [2], [3], [4]]\ny = [0, 0, 0, 1]\nmodel = DummyClassifier(strategy='most_frequent').fit(X, y)\nprint(accuracy_score(y, model.predict(X)))",
      "output": "0.75",
      "exercise": "Build a majority-class baseline for an imbalanced dataset and explain why accuracy flatters it.",
      "mistake": "Randomly splitting time-ordered data, letting the model train on the future and report fantasy scores.",
      "interview": {"q": "Why must a model beat a dumb baseline?", "a": "If it cannot beat predicting the majority or the mean, its complexity adds cost without predictive value."}
    },
    {
      "title": "Storytelling, Dashboards and Deployment",
      "definition": "Analysis only matters when decision-makers understand and trust it, through clear charts, dashboards and documented caveats. Deployment puts models behind APIs or scheduled jobs with monitoring for drift.",
      "points": ["Lead with the finding and recommendation, then show evidence.", "One chart should carry one message with a takeaway title.", "Monitor input drift and prediction quality after launch.", "Version models and keep a rollback path."],
      "code": "# A takeaway-style summary for stakeholders\nfinding = 'Users inactive 14+ days churn 3x more often.'\naction = 'Send a win-back offer at day 10 of inactivity.'\nprint(finding)\nprint('Action:', action)",
      "output": "Users inactive 14+ days churn 3x more often.\nAction: Send a win-back offer at day 10 of inactivity.",
      "exercise": "Turn a chart you made into a three-line story: finding, evidence and recommended action.",
      "mistake": "Dumping every chart into a deck with no narrative, leaving stakeholders to guess the conclusion.",
      "interview": {"q": "What is model drift and how do you catch it?", "a": "Input data or relationships change over time, degrading predictions; monitor feature distributions and live performance against thresholds."}
    }
  ]
},
{
  "id": "machine-learning",
  "name": "Machine Learning",
  "icon": "ML",
  "color": "#16a34a",
  "desc": "Algorithms that learn patterns from data to predict and classify.",
  "topics": [
    {
      "title": "Types of Machine Learning and the Train-Test Split",
      "definition": "Supervised learning predicts labels, unsupervised learning finds structure without labels, and reinforcement learning learns from rewards. Holding out test data estimates how a model performs on unseen examples.",
      "points": ["Classification predicts categories; regression predicts numbers.", "Clustering and dimensionality reduction are unsupervised staples.", "The test set must never influence training or tuning decisions.", "Stratified splits preserve class ratios in imbalanced data."],
      "code": "from sklearn.model_selection import train_test_split\nX = list(range(10))\ny = [0, 1] * 5\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=42)\nprint(len(X_train), len(X_test))",
      "output": "7 3",
      "exercise": "Classify these tasks: spam detection, house prices, customer segments, game-playing agent.",
      "mistake": "Reporting training accuracy as model quality; a model can memorise training data and fail on new data.",
      "interview": {"q": "Supervised versus unsupervised learning?", "a": "Supervised learns from labelled examples to predict outcomes; unsupervised finds patterns like clusters in unlabelled data."}
    },
    {
      "title": "Linear and Logistic Regression",
      "definition": "Linear regression fits a weighted sum of features to predict a number, while logistic regression passes that sum through a sigmoid to predict class probability. Both are fast, interpretable baselines.",
      "points": ["Coefficients show each feature's direction and strength.", "Regularisation (Ridge, Lasso) shrinks weights to fight overfitting.", "Logistic output is a probability; a threshold makes the class call.", "Features should be scaled when comparing coefficient sizes."],
      "code": "from sklearn.linear_model import LinearRegression\nX = [[1], [2], [3], [4]]\ny = [3, 5, 7, 9]\nmodel = LinearRegression().fit(X, y)\nprint(model.coef_, model.intercept_, model.predict([[5]]))",
      "output": "[2.] 1.0 [11.]",
      "exercise": "Fit logistic regression to predict pass/fail from study hours and inspect predicted probabilities.",
      "mistake": "Using plain linear regression for classification, producing predictions outside the 0 to 1 probability range.",
      "interview": {"q": "Ridge versus Lasso regularisation?", "a": "Ridge shrinks all coefficients smoothly; Lasso can drive some exactly to zero, performing feature selection."}
    },
    {
      "title": "Decision Trees, Random Forests and Gradient Boosting",
      "definition": "Decision trees split data by feature thresholds, random forests average many trees trained on samples, and gradient boosting builds trees sequentially to fix earlier errors. Tree ensembles dominate tabular data competitions.",
      "points": ["Trees need no feature scaling and capture non-linear patterns.", "Depth limits and min_samples_leaf control overfitting.", "Random forests reduce variance by averaging decorrelated trees.", "Boosting reduces bias but needs careful learning-rate tuning."],
      "code": "from sklearn.ensemble import RandomForestClassifier\nX = [[1, 2], [2, 3], [8, 9], [9, 8]]\ny = [0, 0, 1, 1]\nmodel = RandomForestClassifier(n_estimators=50, random_state=42).fit(X, y)\nprint(model.predict([[1, 1], [9, 9]]))",
      "output": "[0 1]",
      "exercise": "Train a decision tree on the iris dataset and print its depth and feature importances.",
      "mistake": "Growing an unlimited-depth tree that memorises noise; prune or use an ensemble.",
      "interview": {"q": "Bagging versus boosting?", "a": "Bagging trains models in parallel on bootstrap samples to cut variance; boosting trains sequentially on errors to cut bias."}
    },
    {
      "title": "KNN, SVM and Naive Bayes",
      "definition": "K-nearest neighbours classifies by the majority label nearby, support vector machines maximise the margin between classes, and Naive Bayes applies Bayes' theorem with an independence assumption. Each suits different data shapes.",
      "points": ["KNN needs scaled features because distance drives decisions.", "SVM kernels let linear boundaries bend in higher dimensions.", "Naive Bayes is fast and strong for text classification.", "Choose k or C by cross-validation, not by gut feel."],
      "code": "from sklearn.neighbors import KNeighborsClassifier\nX = [[1], [2], [3], [10], [11], [12]]\ny = [0, 0, 0, 1, 1, 1]\nmodel = KNeighborsClassifier(n_neighbors=3).fit(X, y)\nprint('near 2.5 and 10.5:', model.predict([[2.5], [10.5]]))",
      "output": "near 2.5 and 10.5: [0 1]",
      "exercise": "Compare KNN with k = 1, 5 and 15 on a noisy dataset using cross-validation scores.",
      "mistake": "Feeding unscaled features to KNN or SVM, so the largest-unit feature dominates every distance.",
      "interview": {"q": "Why is Naive Bayes called naive?", "a": "It assumes features are independent given the class, which is rarely true yet often works well in practice."}
    },
    {
      "title": "Clustering: K-Means, Hierarchical and DBSCAN",
      "definition": "Clustering groups similar points without labels, for segmentation, anomaly spotting and compression. K-Means uses centroids, hierarchical clustering builds a merge tree, and DBSCAN groups by density.",
      "points": ["K-Means needs k chosen in advance; the elbow method helps.", "Scale features so no single unit dominates distance.", "DBSCAN finds odd shapes and labels sparse points as noise.", "Silhouette score rates how tight and separated clusters are."],
      "code": "from sklearn.cluster import KMeans\nX = [[1, 1], [1, 2], [9, 9], [9, 8]]\nmodel = KMeans(n_clusters=2, n_init=10, random_state=42).fit(X)\nprint(sorted(model.labels_[:2]), sorted(model.labels_[2:]))",
      "output": "[0, 0] [1, 1]",
      "exercise": "Cluster mall customers by income and spending score, then describe each segment in words.",
      "mistake": "Running K-Means on unscaled data where income in rupees swamps age in years.",
      "interview": {"q": "When is DBSCAN better than K-Means?", "a": "When clusters have irregular shapes or outliers must be flagged as noise rather than forced into a cluster."}
    },
    {
      "title": "Dimensionality Reduction with PCA",
      "definition": "Principal component analysis rotates data onto directions of maximum variance and keeps the top few. It compresses features, denoises data and enables 2D visualisation of high-dimensional sets.",
      "points": ["Always scale features before PCA so variance is comparable.", "Explained variance ratio tells how much information each component keeps.", "Components are combinations of original features, losing direct meaning.", "PCA is linear; t-SNE and UMAP capture non-linear structure for plots."],
      "code": "from sklearn.decomposition import PCA\nfrom sklearn.preprocessing import StandardScaler\nX = [[1, 2], [2, 4], [3, 6], [4, 8]]\nX_scaled = StandardScaler().fit_transform(X)\npca = PCA(n_components=1).fit(X_scaled)\nprint(pca.explained_variance_ratio_.round(3))",
      "output": "[1.]",
      "exercise": "Reduce a 10-feature dataset to 2 components and report total explained variance.",
      "mistake": "Fitting PCA on the full dataset before splitting, leaking test information into training features.",
      "interview": {"q": "Why scale before PCA?", "a": "PCA chases variance, so features with large units would dominate components regardless of importance."}
    },
    {
      "title": "Model Evaluation, Cross-Validation and Tuning",
      "definition": "Evaluation metrics must match the cost of errors: precision, recall and F1 for classification, RMSE and MAE for regression. Cross-validation rotates held-out folds for a stabler score, and tuning searches hyperparameters against it.",
      "points": ["Accuracy misleads on imbalanced classes; inspect the confusion matrix.", "K-fold CV averages scores over k train-validation splits.", "Grid search tries all combos; random search explores wider spaces cheaply.", "Pipelines bundle preprocessing with the model to prevent leakage."],
      "code": "from sklearn.model_selection import cross_val_score\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.datasets import load_iris\nX, y = load_iris(return_X_y=True)\nscores = cross_val_score(RandomForestClassifier(random_state=42), X, y, cv=5)\nprint(len(scores), 'folds, mean above 0.9:', scores.mean() > 0.9)",
      "output": "5 folds, mean above 0.9: True",
      "exercise": "Tune max_depth of a decision tree with GridSearchCV and report the best cross-validated score.",
      "mistake": "Tuning hyperparameters on the test set, which quietly turns it into training data.",
      "interview": {"q": "Precision versus recall: when does each matter most?", "a": "Precision when false alarms are costly, like spam filters; recall when misses are costly, like disease screening."}
    }
  ]
},
{
  "id": "ai",
  "name": "AI",
  "icon": "AI",
  "color": "#9333ea",
  "desc": "Search, reasoning and neural networks behind intelligent systems.",
  "topics": [
    {
      "title": "What Is AI? Agents and Rationality",
      "definition": "Artificial intelligence builds systems that perceive an environment and act to achieve goals. A rational agent chooses actions expected to maximise its performance measure given what it knows.",
      "points": ["Narrow AI masters one task; general AI remains a research goal.", "Agents sense through sensors and act through actuators.", "Environment types vary: observable or hidden, static or dynamic.", "Performance measures define success, so design them carefully."],
      "code": "# A tiny reflex agent: thermostat\ndef thermostat(temp, target=24):\n    if temp < target - 1:\n        return 'HEAT'\n    if temp > target + 1:\n        return 'COOL'\n    return 'IDLE'\nprint([thermostat(t) for t in [20, 24, 28]])",
      "output": "['HEAT', 'IDLE', 'COOL']",
      "exercise": "Describe a vacuum-cleaner agent: its sensors, actions, environment type and performance measure.",
      "mistake": "Equating AI with human-like thinking; most deployed AI is narrow optimisation against a defined objective.",
      "interview": {"q": "What makes an agent rational rather than perfect?", "a": "It picks the action with the best expected outcome given its knowledge, without requiring omniscience about the environment."}
    },
    {
      "title": "Search: BFS, DFS and A*",
      "definition": "Search explores a graph of states to find a path from start to goal. Breadth-first guarantees the shortest path, depth-first uses little memory, and A* uses a heuristic to head toward the goal.",
      "points": ["BFS expands level by level using a queue.", "DFS dives deep using a stack and can wander far.", "A* ranks nodes by cost so far plus estimated cost remaining.", "An admissible heuristic never overestimates, keeping A* optimal."],
      "code": "from collections import deque\ngraph = {'A': ['B', 'C'], 'B': ['D'], 'C': ['D'], 'D': []}\nqueue, seen, order = deque(['A']), {'A'}, []\nwhile queue:\n    node = queue.popleft()\n    order.append(node)\n    for nxt in graph[node]:\n        if nxt not in seen:\n            seen.add(nxt)\n            queue.append(nxt)\nprint(order)",
      "output": "['A', 'B', 'C', 'D']",
      "exercise": "Implement A* on a small grid with Manhattan distance and compare nodes visited against BFS.",
      "mistake": "Using a heuristic that overestimates remaining cost, which breaks A* optimality.",
      "interview": {"q": "Why is BFS memory-hungry compared with DFS?", "a": "BFS stores the whole frontier level, which can grow exponentially, while DFS stores only one path plus siblings."}
    },
    {
      "title": "Knowledge Representation and Logical Reasoning",
      "definition": "Knowledge-based AI stores facts and rules, then derives new conclusions by inference. Propositional and first-order logic give precise meanings to statements and proofs.",
      "points": ["Modus ponens: from A and A implies B, conclude B.", "A knowledge base must stay consistent, with no contradictions.", "First-order logic adds objects, predicates and quantifiers.", "Forward chaining derives facts; backward chaining proves goals."],
      "code": "facts = {'rain'}\nrules = [('rain', 'wet_ground'), ('wet_ground', 'slippery')]\nchanged = True\nwhile changed:\n    changed = False\n    for premise, conclusion in rules:\n        if premise in facts and conclusion not in facts:\n            facts.add(conclusion)\n            changed = True\nprint(sorted(facts))",
      "output": "['rain', 'slippery', 'wet_ground']",
      "exercise": "Write rules for a course advisor: prerequisites imply eligibility, and derive who can take Machine Learning.",
      "mistake": "Confusing 'A implies B' with 'B implies A'; wet ground does not prove it rained.",
      "interview": {"q": "Forward versus backward chaining?", "a": "Forward chaining starts from facts and derives conclusions; backward chaining starts from a goal and works back to supporting facts."}
    },
    {
      "title": "Constraint Satisfaction and Game Playing",
      "definition": "Constraint satisfaction assigns values to variables under rules, as in timetabling and Sudoku. Game-playing AI uses minimax with alpha-beta pruning to choose moves against an opponent.",
      "points": ["Backtracking search assigns variables one by one, undoing dead ends.", "Choosing the most constrained variable first prunes the search.", "Minimax assumes the opponent plays optimally against you.", "Alpha-beta pruning skips branches that cannot affect the decision."],
      "code": "# Minimax on a tiny game tree: MAX picks, then MIN picks\ntree = [[3, 5], [2, 9]]\nmin_choices = [min(branch) for branch in tree]\nprint(min_choices, max(min_choices))",
      "output": "[3, 2] 3",
      "exercise": "Solve a 4-queens puzzle with backtracking and count the solutions.",
      "mistake": "Searching the full game tree without pruning or depth limits, which explodes combinatorially.",
      "interview": {"q": "What does alpha-beta pruning save?", "a": "It skips evaluating branches that cannot beat the current best option, often searching far fewer nodes for the same decision."}
    },
    {
      "title": "Neural Networks and Backpropagation",
      "definition": "A neural network layers weighted sums and non-linear activations to learn complex mappings. Backpropagation computes gradients of the loss with the chain rule so weights can improve by gradient descent.",
      "points": ["Without non-linear activations, stacked layers collapse to one linear map.", "ReLU is the default hidden activation: max(0, x).", "Loss functions score predictions; cross-entropy suits classification.", "Learning rate too high diverges, too low crawls."],
      "code": "import numpy as np\ndef relu(x):\n    return np.maximum(0, x)\nx = np.array([1.0, 2.0])\nW = np.array([[0.5, -1.0], [1.5, 0.5]])\nprint(relu(W @ x))",
      "output": "[0.  2.5]",
      "exercise": "Train a one-hidden-layer network on XOR and explain why a single perceptron cannot solve it.",
      "mistake": "Skipping input normalisation, which makes gradient descent slow and unstable.",
      "interview": {"q": "What does backpropagation actually compute?", "a": "The gradient of the loss with respect to every weight, via the chain rule, so each weight knows how to reduce error."}
    },
    {
      "title": "Convolutional Networks and Computer Vision",
      "definition": "Convolutional neural networks slide small learned filters over images to detect edges, textures and objects. Pooling shrinks feature maps, and transfer learning reuses models pretrained on huge image sets.",
      "points": ["Filters share weights across positions, cutting parameters drastically.", "Early layers learn edges; deeper layers learn object parts.", "Data augmentation (flips, crops) fights overfitting.", "Fine-tuning a pretrained model beats training from scratch on small data."],
      "code": "import numpy as np\nimage = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9]], dtype=float)\nedge_filter = np.array([[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]], dtype=float)\nprint(int((image * edge_filter).sum()))",
      "output": "12",
      "exercise": "Apply a blur filter and an edge filter to a small image array and compare outputs.",
      "mistake": "Training a deep CNN from scratch on a few hundred images instead of fine-tuning a pretrained backbone.",
      "interview": {"q": "Why do CNNs suit images better than plain MLPs?", "a": "Local filters and weight sharing exploit spatial structure and translation invariance with far fewer parameters."}
    },
    {
      "title": "Sequence Models, Transformers and NLP",
      "definition": "Recurrent networks process sequences step by step, while transformers use attention to weigh every token against every other in parallel. Attention powers modern language models, translation and summarisation.",
      "points": ["Tokenisation splits text into subword units the model embeds.", "Self-attention scores how much each token should attend to others.", "Positional encoding injects word order into transformers.", "Pretraining then fine-tuning adapts one model to many tasks."],
      "code": "import numpy as np\n# Attention weights for one query over three keys\nscores = np.array([2.0, 1.0, 0.1])\nweights = np.exp(scores) / np.exp(scores).sum()\nprint(weights.round(3))",
      "output": "[0.659 0.242 0.099]",
      "exercise": "Compute attention weights by hand for scores [1, 1, 1] and explain what equal weights mean.",
      "mistake": "Treating word embeddings as fixed dictionary meanings; transformer representations depend on context.",
      "interview": {"q": "What problem did attention solve for sequence models?", "a": "It lets the model directly relate distant tokens in parallel, avoiding the vanishing-gradient bottleneck of step-by-step recurrence."}
    }
  ]
},
{
  "id": "gen-ai",
  "name": "Gen AI",
  "icon": "GA",
  "color": "#db2777",
  "desc": "Large language models, prompting, RAG, agents and diffusion.",
  "topics": [
    {
      "title": "How LLMs Work: Tokens, Embeddings and Next-Token Prediction",
      "definition": "Large language models split text into tokens, embed them as vectors and predict the next token from context. Trained on vast text, this simple objective produces translation, coding and reasoning-like behaviour.",
      "points": ["Context window limits how much text the model can consider.", "Temperature controls randomness: low is focused, high is varied.", "Embeddings place similar meanings near each other in vector space.", "Models predict plausible text, which is not the same as verified truth."],
      "code": "# Toy next-token probabilities\nprobs = {'sat': 0.6, 'slept': 0.25, 'ran': 0.15}\nbest = max(probs, key=probs.get)\nprint('The cat', best)",
      "output": "The cat sat",
      "exercise": "Tokenise a sentence with an online tokenizer and note how numbers and rare words split.",
      "mistake": "Assuming fluent output is factual; LLMs can state falsehoods confidently, so verify important claims.",
      "interview": {"q": "What is a token in an LLM?", "a": "A chunk of text, often a subword piece, that the model reads and generates as one unit from its vocabulary."}
    },
    {
      "title": "Prompt Engineering: Instructions, Examples and Structure",
      "definition": "Prompt engineering shapes model behaviour through clear instructions, examples and output formats. Few-shot examples and structured schemas make responses consistent enough to use in software.",
      "points": ["State the role, task, constraints and output format explicitly.", "Few-shot examples teach format better than long descriptions.", "Ask for JSON with named fields when code will parse the reply.", "Break complex tasks into steps the model follows in order."],
      "code": "prompt = '''Classify the review as POSITIVE or NEGATIVE.\nReview: \"Battery died in a day.\" -> NEGATIVE\nReview: \"Superb camera and screen.\" -> POSITIVE\nReview: \"{text}\" ->'''\nprint(prompt.format(text='Loved the delivery speed.'))",
      "output": "Classify the review as POSITIVE or NEGATIVE.\nReview: \"Battery died in a day.\" -> NEGATIVE\nReview: \"Superb camera and screen.\" -> POSITIVE\nReview: \"Loved the delivery speed.\" ->",
      "exercise": "Write a few-shot prompt that extracts name, city and amount from messy payment messages as JSON.",
      "mistake": "Vague prompts like 'summarise this nicely' with no length, audience or format, giving unusable variance.",
      "interview": {"q": "Zero-shot versus few-shot prompting?", "a": "Zero-shot gives only instructions; few-shot adds worked examples so the model copies the pattern and format."}
    },
    {
      "title": "Embeddings, Vector Search and RAG",
      "definition": "Retrieval-augmented generation embeds documents into vectors, retrieves the chunks closest to a question, and grounds the model's answer in them. RAG adds private or fresh knowledge without retraining.",
      "points": ["Chunk documents into passages small enough to stay on-topic.", "Cosine similarity ranks chunks by meaning, not exact words.", "Cite retrieved sources so answers can be checked.", "Retrieval quality caps answer quality: garbage in, garbage out."],
      "code": "import numpy as np\ndocs = {'refund policy': [1.0, 0.1], 'shipping times': [0.2, 1.0]}\nquery = np.array([0.9, 0.2])\nfor name, vec in docs.items():\n    v = np.array(vec)\n    print(name, round(float(query @ v / (np.linalg.norm(query) * np.linalg.norm(v))), 3))",
      "output": "refund policy 0.993\nshipping times 0.404",
      "exercise": "Sketch a RAG pipeline for college FAQs: chunking, embedding, retrieval, prompt and citations.",
      "mistake": "Stuffing whole documents into the prompt instead of retrieving relevant chunks, wasting context and diluting focus.",
      "interview": {"q": "RAG versus fine-tuning: when each?", "a": "RAG for changing or private facts with citations; fine-tuning for behaviour, style and format the model must internalise."}
    },
    {
      "title": "Fine-Tuning, LoRA and Alignment (RLHF/DPO)",
      "definition": "Fine-tuning adapts a pretrained model on task examples, and LoRA does it cheaply by training small adapter matrices. Alignment methods such as RLHF and DPO steer outputs toward human preferences.",
      "points": ["LoRA freezes base weights and learns low-rank updates.", "Instruction tuning teaches models to follow requests, not just continue text.", "Preference data ranks better versus worse answers for DPO.", "A few hundred quality examples often beat thousands of noisy ones."],
      "code": "# LoRA idea: train a small update instead of the full matrix\nimport numpy as np\nW = np.random.default_rng(0).normal(size=(1000, 1000))\nrank = 8\ntrainable = 2 * 1000 * rank\nprint('full:', W.size, 'lora:', trainable)",
      "output": "full: 1000000 lora: 16000",
      "exercise": "Compare full fine-tuning and LoRA on cost, storage and risk of forgetting for a support chatbot.",
      "mistake": "Fine-tuning to teach facts that change weekly; retrieval handles fresh facts better.",
      "interview": {"q": "Why does LoRA save so much compute?", "a": "Only small low-rank adapter matrices train while the huge base model stays frozen, cutting memory and optimiser cost."}
    },
    {
      "title": "Diffusion Models and Image Generation",
      "definition": "Diffusion models learn to reverse a gradual noising process, turning random noise into an image guided by a text prompt. Each denoising step refines structure, then detail.",
      "points": ["Training adds noise; generation removes it step by step.", "Text conditioning steers generation toward the prompt.", "Guidance scale trades prompt adherence against diversity.", "Seeds make generations reproducible."],
      "code": "# One toy denoising step toward a target value\nimport numpy as np\nrng = np.random.default_rng(7)\nx = rng.normal()\nfor step in range(5):\n    x = x + 0.4 * (2.0 - x)\n    print(step, round(float(x), 3))",
      "output": "0 0.801\n1 1.28\n2 1.568\n3 1.741\n4 1.845",
      "exercise": "Generate the same prompt at guidance scales 3, 7 and 15 and describe the differences.",
      "mistake": "Expecting exact text or correct hands in generated images without checking; diffusion models still fumble fine detail.",
      "interview": {"q": "How does a diffusion model create an image?", "a": "It starts from pure noise and iteratively denoises it, conditioned on the prompt, until a coherent image emerges."}
    },
    {
      "title": "AI Agents and Tool Use",
      "definition": "An AI agent loops: reason about a goal, call tools such as search, calculators or APIs, observe results and continue. Tool use grounds the model in real data and actions beyond text.",
      "points": ["Function calling makes the model emit structured tool arguments.", "Keep tools narrow, typed and validated before execution.", "Limit steps and budget so loops cannot run forever.", "Log every tool call for debugging and audit."],
      "code": "def calculator(a, b, op):\n    return {'add': a + b, 'multiply': a * b}[op]\n# Agent step: model requests a tool, system runs it\ntool_call = {'name': 'calculator', 'args': {'a': 17, 'b': 24, 'op': 'multiply'}}\nresult = calculator(**tool_call['args'])\nprint(tool_call['name'], '->', result)",
      "output": "calculator -> 408",
      "exercise": "Design three tools for a study-planner agent and write their argument schemas.",
      "mistake": "Letting an agent run unvalidated code or payments without confirmation; tools need guardrails and approvals.",
      "interview": {"q": "What separates an agent from a chatbot?", "a": "An agent plans multi-step actions and uses tools to affect or query the world, iterating on observations until the goal is met."}
    },
    {
      "title": "Evaluation, Guardrails and Hallucination Control",
      "definition": "Gen AI systems need evaluation sets, automated checks and guardrails before and after launch. Measuring faithfulness, refusal behaviour and format compliance catches failures users would otherwise find.",
      "points": ["Build a golden set of representative prompts with expected behaviour.", "Check outputs for format, toxicity, PII and policy violations.", "Ground answers in retrieved sources and require citations.", "Monitor live traffic for drift, abuse and rising failure rates."],
      "code": "# Simple faithfulness check: answer terms must appear in source\nsource = 'The refund window is 30 days from delivery.'\nanswer = 'You can get a refund within 30 days.'\nkey_terms = ['refund', '30 days']\nprint(all(term in source.lower() for term in key_terms))",
      "output": "True",
      "exercise": "Write ten evaluation prompts for a college helpdesk bot, including two it must refuse or escalate.",
      "mistake": "Shipping on a few hand-picked demo prompts with no regression set, so every prompt tweak breaks unknown cases.",
      "interview": {"q": "How do you reduce hallucinations in production?", "a": "Ground with retrieval and citations, constrain formats, lower temperature for factual tasks, and evaluate faithfulness on a golden set."}
    }
  ]
},
{
  "id": "r",
  "name": "R",
  "icon": "R>",
  "color": "#276dc3",
  "desc": "Statistical computing and graphics, beloved by data analysts.",
  "topics": [
    {
      "title": "R Basics: Vectors and Data Types",
      "definition": "R is built around vectors: even a single number is a vector of length one, and operations apply element-wise automatically. The c() function combines values, and assignment uses the <- arrow.",
      "points": ["c(1, 2, 3) builds a numeric vector; quotes make character data.", "Arithmetic recycles shorter vectors to match longer ones.", "Indexing starts at 1, unlike Python.", "NA marks missing values and propagates through calculations."],
      "code": "marks <- c(72, 85, 90, 68)\nprint(marks + 5)\nprint(mean(marks))\nprint(marks[2])",
      "output": "[1] 77 90 95 73\n[1] 78.75\n[1] 85",
      "exercise": "Create a vector of five city temperatures and print the maximum, minimum and range.",
      "mistake": "Indexing from 0 as in Python; marks[0] returns an empty vector in R.",
      "interview": {"q": "What does vector recycling mean in R?", "a": "When vectors differ in length, the shorter one repeats to match the longer, with a warning if lengths are not multiples."}
    },
    {
      "title": "Data Frames, Lists and Factors",
      "definition": "A data frame is R's table of equal-length columns, a list holds mixed objects of any shape, and a factor stores categorical values with fixed levels. These three structures cover most analysis data.",
      "points": ["df$marks extracts a column; df[1, ] takes the first row.", "str(df) and summary(df) give instant structure overviews.", "Factors suit categories like grade or city with known levels.", "Lists nest anything, including other data frames and models."],
      "code": "students <- data.frame(name = c('Asha', 'Ravi'), marks = c(88, 76))\nprint(students)\nprint(students$marks)",
      "output": "  name marks\n1 Asha    88\n2 Ravi    76\n[1] 88 76",
      "exercise": "Build a data frame of products with price and a factor column for category, then run summary().",
      "mistake": "Letting strings become factors unintentionally in old code; check column classes with str() before modelling.",
      "interview": {"q": "Data frame versus list in R?", "a": "A data frame is a list of equal-length columns forming a table; a plain list can hold elements of any type and length."}
    },
    {
      "title": "Data Wrangling with dplyr and the Pipe",
      "definition": "The dplyr package gives readable verbs — filter, select, mutate, summarise — chained with the pipe operator. Pipelines read top to bottom like the analysis steps they perform.",
      "points": ["filter keeps rows, select keeps columns, mutate adds columns.", "group_by plus summarise computes per-group statistics.", "arrange sorts rows; desc() reverses the order.", "The |> pipe passes the left result as the next function's first argument."],
      "code": "library(dplyr)\ndf <- data.frame(city = c('Delhi', 'Pune', 'Delhi'), sales = c(100, 80, 150))\ndf |> group_by(city) |> summarise(total = sum(sales))",
      "output": "# A tibble: 2 x 2\n  city  total\n  <chr>  <dbl>\n1 Delhi    250\n2 Pune      80",
      "exercise": "Using dplyr, filter orders above 500, add a tax column and summarise revenue by city.",
      "mistake": "Using = instead of == inside filter, which errors or silently misbehaves depending on context.",
      "interview": {"q": "Why do analysts love the pipe operator?", "a": "It turns nested function calls into a linear, readable sequence of transformation steps."}
    },
    {
      "title": "Visualisation with ggplot2",
      "definition": "ggplot2 builds charts in layers: data, aesthetic mappings and geometric shapes. Adding layers with + composes scatter plots, smooths, facets and themes into publication graphics.",
      "points": ["aes() maps variables to position, colour and size.", "geom_point, geom_col and geom_histogram choose the mark type.", "facet_wrap splits one chart into panels per category.", "Themes and labs polish titles, labels and styling."],
      "code": "library(ggplot2)\ndf <- data.frame(hours = c(1, 2, 3, 4), marks = c(55, 65, 72, 85))\nggplot(df, aes(x = hours, y = marks)) +\n  geom_point(size = 3) +\n  geom_smooth(method = 'lm', se = FALSE) +\n  labs(title = 'Study Hours vs Marks')",
      "output": "# A scatter plot of marks rising with study hours,\n# with a straight trend line and the given title.",
      "exercise": "Plot sepal length versus width from the iris dataset, coloured by species, with facets.",
      "mistake": "Putting fixed colours inside aes(), which creates a legend entry instead of setting the colour.",
      "interview": {"q": "What is the grammar of graphics idea behind ggplot2?", "a": "Charts are composed from independent layers — data, mappings, geometries, scales — that combine predictably."}
    },
    {
      "title": "Functions, Control Flow and the Apply Family",
      "definition": "Functions package reusable logic, if and for control flow, and the apply family runs a function over rows, columns or list elements without explicit loops. Vectorised thinking keeps R code short and fast.",
      "points": ["function(x) { ... } defines a function; last expression returns.", "sapply simplifies list results into a vector when possible.", "lapply always returns a list, safe for mixed outputs.", "Vectorised ifelse handles element-wise conditions."],
      "code": "grade <- function(m) ifelse(m >= 60, 'Pass', 'Fail')\nprint(grade(c(45, 72, 88)))\nprint(sapply(list(a = 1:3, b = 4:6), sum))",
      "output": "[1] \"Fail\" \"Pass\" \"Pass\"\n a  b \n 6 15 ",
      "exercise": "Write a function that returns BMI category from weight and height, then apply it to a data frame column.",
      "mistake": "Growing a vector inside a loop with c(result, x), which copies repeatedly; pre-allocate or use sapply.",
      "interview": {"q": "lapply versus sapply?", "a": "Both apply a function over elements; lapply returns a list, sapply tries to simplify the result to a vector or matrix."}
    },
    {
      "title": "Statistical Tests and Linear Models in R",
      "definition": "R was built for statistics: t-tests, chi-square tests and lm for linear models are one-liners with rich summaries. Formula syntax like marks ~ hours states the model directly.",
      "points": ["lm(y ~ x, data = df) fits regression; summary shows coefficients and p-values.", "t.test compares two group means with a confidence interval.", "aov runs analysis of variance across several groups.", "plot(model) gives diagnostic charts for assumptions."],
      "code": "df <- data.frame(hours = c(1, 2, 3, 4, 5), marks = c(50, 58, 65, 72, 80))\nmodel <- lm(marks ~ hours, data = df)\nprint(round(coef(model), 2))",
      "output": "(Intercept)       hours \n      42.80        7.40 ",
      "exercise": "Fit marks ~ hours + attendance, interpret both coefficients and check R-squared.",
      "mistake": "Reading only p-values from summary() and ignoring effect sizes and residual diagnostics.",
      "interview": {"q": "What does the formula marks ~ hours mean?", "a": "Model marks as a function of hours: marks is the response, hours the predictor, with an intercept by default."}
    },
    {
      "title": "Reproducible Reports with Quarto and Shiny",
      "definition": "Quarto documents mix prose, code and output into reports that regenerate from source, ending copy-paste errors. Shiny turns R code into interactive web apps with inputs and reactive outputs.",
      "points": ["Code chunks run on render, so numbers always match the data.", "Quarto outputs HTML, PDF and slides from one source.", "Shiny reactivity re-runs only outputs affected by changed inputs.", "renv locks package versions for reproducible environments."],
      "code": "# Quarto chunk example\n# ```{r}\n# summary(cars)\n# ```\n# Shiny skeleton\nlibrary(shiny)\nui <- fluidPage(sliderInput('n', 'Rows', 1, 50, 10), tableOutput('tbl'))\nserver <- function(input, output) {\n  output$tbl <- renderTable(head(mtcars, input$n))\n}\n# shinyApp(ui, server)",
      "output": "# Rendering produces a report with live results;\n# the Shiny app shows a slider controlling table rows.",
      "exercise": "Turn an analysis script into a Quarto report with two charts and a written conclusion.",
      "mistake": "Pasting numbers into a report by hand, so they silently go stale when the data changes.",
      "interview": {"q": "Why is literate programming valuable in data work?", "a": "Code, results and explanation live together and rerun end to end, making analyses reproducible and auditable."}
    }
  ]
}
];
