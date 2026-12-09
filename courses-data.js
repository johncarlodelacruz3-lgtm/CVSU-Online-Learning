const COURSES = {
"computer-science": { icon: "💻", title: "Computer Science", desc: "Learn programming and computer fundamentals.", about: "Based on DCIT 22A: Computer Programming 1, this course takes you from algorithms, flowcharts, and pseudocode into Python programming. You will cover the program development life cycle, variables, operators, decisions, loops, lists, strings, and functions.", modules: [
 { title: "Lecture 1 – Algorithms, Flowcharts, and Pseudocode", html: `<p><em>Lesson content is based on the DCIT 22A: Computer Programming 1 lecture slides by Dan Joseph Ortega, CvSU College of Engineering and Information Technology.</em></p>
<h3>What Is an Algorithm?</h3>
<p>An algorithm is a set of steps that produces a finite sequence of operations leading to the solution of a problem. Recipes, directions, and instructions are everyday examples. The Law of Equifinality says the same goal can be reached through different courses of action.</p>
<h3>Characteristics of an Algorithm</h3>
<ul><li><b>Input:</b> may or may not require input</li><li><b>Output:</b> produces at least one result</li><li><b>Definiteness:</b> every instruction is clear and unambiguous</li><li><b>Finiteness:</b> it ends after a finite number of steps</li></ul>
<h3>Example: Sorting Boxes</h3>
<p>Start at the leftmost box and go right one box at a time. If the box to the right is smaller, swap. If you reach the rightmost box and the boxes are still not sorted, start over.</p>
<h3>Flowcharts</h3>
<p>A flowchart is a diagram of an algorithm that is easier and quicker to understand. A program flowchart follows four rules: use only standard symbols, flow from top to bottom and left to right, give each symbol one entry and one exit (except Decision), and stay independent of any programming language.</p>
<ul><li><b>Terminal:</b> the start and end</li><li><b>Input/Output:</b> any input or output operation</li><li><b>Process:</b> any processing step</li><li><b>Decision:</b> a point where a choice decides the next action</li><li><b>Flow line and connectors:</b> link the symbols and parts of a flowchart</li></ul>
<h3>Pseudocode</h3>
<p>Pseudocode mixes natural language with the structure of a programming language. It is written for humans, cannot be compiled or run, and has no strict syntax rules.</p>
<pre><code>1. Start
2. Input num
3. IF num % 2 is equal to 0, then
       Print num is an even number
   ELSE
       Print num is an odd number
4. End</code></pre>
<p>The modulo operator (%) returns the remainder of a division. A remainder of zero when dividing by 2 means the number is even.</p>` },
 { title: "Lecture 1 Quiz", quiz: [
  { q: "Which characteristic means every instruction must be clear and unambiguous?", options: ["Finiteness", "Definiteness", "Input", "Output"], answer: 1 },
  { q: "Which flowchart symbol shows the start and end of a process?", options: ["Process", "Decision", "Terminal", "Flow line"], answer: 2 },
  { q: "Which operator gives the remainder of a division?", options: ["Modulo (%)", "Exponent (**)", "Equality (==)", "Addition (+)"], answer: 0 }
 ]},
 { title: "Lecture 2 – Introduction to Programming", html: `<h3>What Is a Program?</h3>
<p>A computer follows instructions; it does not understand human language. A <b>computer program</b> is a set of precise instructions written in a language the computer can understand. <b>Programming</b> is the art and science of writing them, using languages such as Python, Java, or C++. Think of a recipe: the recipe is the program, the chef is the computer, and the language it is written in is the programming language.</p>
<h3>The Program Development Life Cycle (PDLC)</h3>
<ul><li><b>Problem Definition:</b> What problem are we trying to solve?</li><li><b>Program Design:</b> How will we solve it? (algorithms and flowcharts)</li><li><b>Coding/Implementation:</b> writing the program in a programming language</li><li><b>Testing/Debugging:</b> finding and fixing errors (bugs)</li><li><b>Deployment &amp; Maintenance:</b> releasing the program and updating it over time</li></ul>
<h3>Anatomy of a Simple Program</h3>
<pre><code># This is a comment. It explains the code.
print("Hello, World!")</code></pre>
<ul><li><b>Comment (#):</b> ignored by the computer; notes for humans</li><li><b>Function (print()):</b> a pre-written block of code that does a specific task</li><li><b>Argument ("Hello, World!"):</b> the data you give to a function</li></ul>
<h3>Comments and Errors</h3>
<p>A good comment explains the code's purpose, such as <code># Calculate the final grade by averaging the scores</code>. A <b>syntax error</b> breaks the language's grammar rules, like misspelling <code>print</code> as <code>prnt</code>. A <b>logic error</b> lets the program run but gives the wrong result, which makes it harder to find. An error message is a clue, not a failure.</p>
<h3>Customizing print()</h3>
<pre><code>print("apples", "oranges", "bananas", sep=", ")   # apples, oranges, bananas
print("2025", "09", "22", sep="-")                  # 2025-09-22
print("First line.", end="---&gt;")
print("Second line.")                                # First line.---&gt;Second line.</code></pre>
<p>The <code>sep</code> argument sets the separator between items (default: a space). The <code>end</code> argument sets what is printed at the end (default: a newline). Escape characters such as <code>\\n</code> and <code>\\t</code> format text within a single string.</p>` },
 { title: "Lecture 2 Quiz", quiz: [
  { q: "What is the first phase of the Program Development Life Cycle?", options: ["Coding", "Testing", "Problem Definition", "Deployment"], answer: 2 },
  { q: "In Python, which symbol starts a comment?", options: ["//", "#", "/*", "--"], answer: 1 },
  { q: "In print(\"Welcome\"), the text \"Welcome\" is known as an:", options: ["Argument", "Function", "Comment", "Operator"], answer: 0 },
  { q: "An error where the program runs but produces the wrong result is a:", options: ["Syntax error", "Logic error", "Name error", "Comment error"], answer: 1 }
 ]},
 { title: "Lecture 3 – Operators, Variables, and Data Types", html: `<h3>Operators</h3>
<p>Operators are the "verbs" of programming. Python has three families: arithmetic (<code>+ - * / % // **</code>), relational (<code>&gt; &lt; == != &gt;= &lt;=</code>), and logical (<code>and or not</code>).</p>
<pre><code>a = 10
b = 3
print(a + b)    # 13
print(a % b)    # 1
print(a ** b)   # 1000</code></pre>
<h3>Variables</h3>
<p>No explicit declaration is needed. A variable is named storage for a value, and that value can change while the program runs.</p>
<pre><code>age = 20
name = "Dan"</code></pre>
<h3>Data Types</h3>
<ul><li><code>int</code>: whole numbers</li><li><code>float</code>: decimals</li><li><code>str</code>: text</li><li><code>bool</code>: True or False</li><li><code>list</code>: a collection of values</li></ul>
<pre><code>pi = 3.14
is_valid = True
fruits = ["apple", "banana", "mango"]</code></pre>
<h3>Type Casting</h3>
<pre><code>x = "100"
y = int(x)     # converts string to int
z = float(x)   # converts string to float</code></pre>
<h3>Input and Output</h3>
<p><code>input()</code> takes data from the user and <code>print()</code> displays output. Because <code>input()</code> reads text, wrap it in <code>int()</code> when you need a number.</p>
<pre><code>num1 = int(input("Enter first number: "))
num2 = int(input("Enter second number: "))
print("Sum =", num1 + num2)</code></pre>` },
 { title: "Lecture 3 Quiz", quiz: [
  { q: "Which data type is best for the value 3.14?", options: ["int", "str", "float", "bool"], answer: 2 },
  { q: "Why is int() wrapped around input() in the sum program?", options: ["To print the result", "To convert the typed text into a whole number", "To make the variable a list", "To add a comment"], answer: 1 },
  { q: "What is a variable?", options: ["A fixed value that can never change", "A type of error", "Named storage for a value that can change", "A loop"], answer: 2 }
 ]},
 { title: "Lecture 4 – Deep Dive on Operators", html: `<h3>Operators and Operands</h3>
<p>In <code>5 + 3</code>, the numbers 5 and 3 are the <b>operands</b> and the <code>+</code> is the <b>operator</b>.</p>
<h3>The Division Family</h3>
<p>Using 15 and 4:</p>
<ul><li><code>/</code> (true division): the exact answer, always a float. <code>15 / 4</code> is 3.75.</li><li><code>//</code> (floor division): how many times it fully fits, always an integer. <code>15 // 4</code> is 3.</li><li><code>%</code> (modulo): only the remainder. <code>15 % 4</code> is 3, because 15 = (4 * 3) + 3.</li></ul>
<h3>Relational Operators</h3>
<p>These give a True or False answer. Remember: <code>=</code> assigns a value, while <code>==</code> compares.</p>
<pre><code>x = 10
y = 5
print(x == y)   # False
print(x != y)   # True
print(x &gt; y)    # True
print(y &lt;= 5)   # True</code></pre>
<h3>Logical Operators</h3>
<p><code>and</code> needs both conditions True, <code>or</code> needs at least one, and <code>not</code> reverses a value.</p>
<pre><code>score = 85
attendance = 92
passed = score &gt;= 75 and attendance &gt;= 90
print("Student passed:", passed)   # True</code></pre>
<h3>Order of Operations</h3>
<p>Python evaluates parentheses first, then <code>**</code>, then <code>* / // %</code>, then <code>+ -</code>, then relational operators, then <code>not</code>, <code>and</code>, and <code>or</code>. When in doubt, use parentheses.</p>
<pre><code>result1 = 10 + 5 * 2     # 20
result2 = (10 + 5) * 2   # 30</code></pre>` },
 { title: "Lecture 4 Quiz", quiz: [
  { q: "What is 15 // 4 in Python?", options: ["3.75", "4", "3", "60"], answer: 2 },
  { q: "What is the value of 10 + 5 * 2?", options: ["30", "20", "25", "15"], answer: 1 },
  { q: "What does the == operator do?", options: ["Assigns a value", "Compares two values", "Divides two values", "Reverses a Boolean"], answer: 1 }
 ]},
 { title: "Lecture 5 – Decision Control Structures", html: `<h3>Why We Need Decisions</h3>
<p>Programs so far ran straight from top to bottom. Real problems need choices: if a grade is above 75 the student passes, and if the password is correct access is granted. Decision structures let a program choose which code to run based on a condition.</p>
<h3>The if Statement</h3>
<p>Start with <code>if</code>, add a condition that is True or False, end the line with a colon, and indent the code to run.</p>
<pre><code>age = 20
if age &gt;= 18:
    print("You are eligible to vote.")
print("Program has ended.")</code></pre>
<h3>if-else</h3>
<pre><code>grade = 72
if grade &gt;= 75:
    print("Congratulations, you passed!")
else:
    print("You did not meet the passing grade.")</code></pre>
<h3>if-elif-else</h3>
<p>Python checks each condition from top to bottom and runs only the first one that is True. The rest are skipped.</p>
<pre><code>score = 85
if score &gt;= 90:
    print("Grade: A")
elif score &gt;= 80:
    print("Grade: B")      # this runs
elif score &gt;= 70:
    print("Grade: C")      # skipped
else:
    print("Grade: F")</code></pre>
<h3>Nested if</h3>
<pre><code>is_member = True
purchase_total = 1500

if is_member == True:
    print("Welcome, valued member!")
    if purchase_total &gt;= 1000:
        print("You get an additional 10% discount!")
    else:
        print("Thank you for your purchase.")
else:
    print("Consider joining our membership program for discounts!")</code></pre>
<p>Remember the colon and proper indentation: indentation is how Python knows which code belongs to which block.</p>` },
 { title: "Lecture 5 Quiz", quiz: [
  { q: "With grade = 72, what does if grade >= 75 ... else print?", options: ["Congratulations, you passed!", "Nothing", "You did not meet the passing grade.", "An error message"], answer: 2 },
  { q: "With score = 85 and conditions >= 90, >= 80, >= 70 in an if-elif-else chain, which block runs?", options: ["Grade: A", "Grade: B", "Grade: C", "Grade: F"], answer: 1 },
  { q: "How does Python know which code belongs to an if block?", options: ["Curly braces", "Semicolons", "Indentation", "The word end"], answer: 2 }
 ]},
 { title: "Lecture 6A – Loops and the while Loop", html: `<h3>Why Loops? The DRY Principle</h3>
<p>Writing the same code again and again is tedious and error-prone. The DRY principle means "Don't Repeat Yourself": if you repeat a block of code, automate it with a loop. A loop makes the program jump backward so one block of code can run many times (iteration).</p>
<pre><code>for star in range(20):
    print("*", end="")
print()</code></pre>
<h3>The Four Pillars of a Loop</h3>
<ul><li><b>Control variable:</b> the variable the condition depends on</li><li><b>Initial value:</b> where it starts</li><li><b>Continuation condition:</b> a Boolean checked before each iteration</li><li><b>Update:</b> the change that pushes the loop toward its end</li></ul>
<h3>The while Loop</h3>
<p>A while loop is an <b>indefinite</b> loop. It repeats as long as its condition is True, so you do not need to know the number of iterations in advance.</p>
<pre><code>countdown = 5
while countdown &gt; 0:
    print(countdown)
    countdown -= 1
print("Blast off!")</code></pre>
<p>Forgetting the update line creates an <b>infinite loop</b>: countdown stays 5, the condition is always True, and 5 prints forever. Always give your loop an escape plan.</p>` },
 { title: "Lecture 6B – The for Loop, break, and continue", html: `<h3>The for Loop</h3>
<p>A for loop is a <b>definite</b> loop. It iterates over a known sequence, such as a list or a string.</p>
<h3>The range() Function</h3>
<ul><li><code>range(5)</code>: 0 to 4</li><li><code>range(1, 6)</code>: 1, 2, 3, 4, 5</li><li><code>range(0, 10, 2)</code>: 0, 2, 4, 6, 8</li><li><code>range(10, 0, -1)</code>: 10, 9, 8, ... 1</li></ul>
<h3>break and continue</h3>
<p>Use these inside an if statement. <code>break</code> is the emergency exit: it ends the loop immediately. <code>continue</code> is the skip button: it ends the current iteration and jumps to the top of the loop.</p>
<h3>The continue Trap</h3>
<pre><code>count = 10
while count &gt; 1:
    if count == 6:
        continue        # skips the update below
    print(count, end=" ")
    count -= 2</code></pre>
<p>This prints 10 and 8, then gets stuck. When count is 6, continue sends the program back to the top without updating count. Make sure your update statement is never skipped.</p>` },
 { title: "Lecture 6C – Nested Loops and Pythonic Features", html: `<h3>Nested Loops</h3>
<p>For every one iteration of the outer loop, the inner loop runs to completion, like processing every cell in a row before moving to the next row.</p>
<pre><code>for row in range(3):
    for column in range(4):
        print(f"({row},{column})", end=" ")
    print()</code></pre>
<h3>enumerate, zip, and List Comprehensions</h3>
<pre><code>students = ["Alice", "Bob", "Charlie"]
grades = [91, 85, 94]

for index, student in enumerate(students):      # index and value together
    print(f"{index}: {student}")

for student, grade in zip(students, grades):    # lists in parallel
    print(f"{student}'s grade is {grade}")

squares = [i ** 2 for i in range(10)]           # list comprehension
evens = [i for i in range(10) if i % 2 == 0]    # with a condition</code></pre>
<p><code>zip()</code> stops when the shortest list runs out.</p>
<h3>The Loop else Clause and pass</h3>
<p>A loop's <code>else</code> block runs only if the loop finishes normally, not when it ends with <code>break</code>. That is perfect for searches, such as checking whether a number is prime. <code>pass</code> does nothing; it is a placeholder that keeps your code valid until you write the real block. Unlike <code>continue</code>, it does not change the loop's flow.</p>` },
 { title: "Lecture 6 Quiz", quiz: [
  { q: "What does range(1, 6) produce?", options: ["1, 2, 3, 4, 5, 6", "0, 1, 2, 3, 4, 5", "1, 2, 3, 4, 5", "2, 3, 4, 5, 6"], answer: 2 },
  { q: "Which statement ends the current iteration and jumps to the top of the loop?", options: ["break", "pass", "continue", "else"], answer: 2 },
  { q: "What happens if a while loop never updates its control variable?", options: ["It runs once", "It becomes an infinite loop", "It skips the loop", "It prints a syntax error"], answer: 1 },
  { q: "What does [i ** 2 for i in range(10)] create?", options: ["The first 10 square numbers", "Ten copies of the number 2", "Only the even numbers", "A string"], answer: 0 }
 ]},
 { title: "Lecture 7 – Python Lists", html: `<h3>What Is a List?</h3>
<p>A variable holds one value, while a data structure organizes many. A list is an ordered, mutable sequence created with square brackets. Ordered means each item has a permanent position (its index), and mutable means you can add, remove, or change items after the list is created.</p>
<pre><code>shopping_cart = []
scores = [95, 88.5, 79, 100]
person_data = ["Alice", 28, 157.5, True]</code></pre>
<h3>Indexing and Slicing</h3>
<p>Indexing starts at zero, and negative indexes count from the end. A slice <code>[start:stop]</code> includes start and excludes stop.</p>
<pre><code>avengers = ["Iron Man", "Captain America", "Thor", "Hulk"]
print(avengers[0])    # Iron Man
print(avengers[-1])   # Hulk

numbers = [0, 10, 20, 30, 40, 50]
print(numbers[1:4])   # [10, 20, 30]</code></pre>
<h3>Changing Lists</h3>
<pre><code>heroes = ["Iron Man", "Captain America", "Thor"]
heroes[2] = "Black Widow"   # update an item
del heroes[0]               # delete by index</code></pre>
<h3>List Methods</h3>
<ul><li><code>append(item)</code> adds one item to the end</li><li><code>extend(other)</code> adds every element of another list. (<code>append</code> would add the whole list as a single item.)</li><li><code>insert(index, item)</code> adds an item at a position</li><li><code>remove(value)</code> removes the first match (ValueError if missing)</li><li><code>pop(index)</code> removes and returns an item. With no index, it removes the last one.</li></ul>
<h3>Operators, Searching, and Sorting</h3>
<pre><code>all_tasks = ["Wake up"] + ["Sleep"]      # concatenation
cheer = ["Go!"] * 3                       # repetition

if "Bob" in ["Alice", "Bob"]:             # membership
    print("Access granted.")

queue = ["P1", "P2", "P3"]
print(queue.index("P3"))                  # 2 (ValueError if missing)

scores = [95, 88, 100, 75, 92]
scores.sort()                             # in place: [75, 88, 92, 95, 100]
scores.sort(reverse=True)                 # descending order</code></pre>
<p><code>sort()</code> changes the original list and returns None, so never write <code>x = my_list.sort()</code>. Loop through a list with <code>for item in my_list:</code>.</p>` },
 { title: "Lecture 7 Quiz", quiz: [
  { q: "With numbers = [0, 10, 20, 30, 40, 50], what is numbers[1:4]?", options: ["[0, 10, 20, 30]", "[10, 20, 30]", "[10, 20, 30, 40]", "[20, 30, 40]"], answer: 1 },
  { q: "What is avengers[-1] if avengers = [\"Iron Man\", \"Captain America\", \"Thor\", \"Hulk\"]?", options: ["Iron Man", "Thor", "Hulk", "An error"], answer: 2 },
  { q: "How does append() differ from extend() when given another list?", options: ["They are identical", "append adds the whole list as one item; extend adds each element", "extend adds the list as one item; append adds each element", "append sorts the list"], answer: 1 },
  { q: "What does my_sorted = my_list.sort() store in my_sorted?", options: ["A new sorted list", "The original list", "None", "True"], answer: 2 }
 ]},
 { title: "Lecture 8 – Strings and String Functions", html: `<h3>What Is a String?</h3>
<p>A string is a sequence of characters in quotes. Like a list it has an order and indexes, but it is <b>immutable</b>: you cannot change a character in place. Strings can use single, double, or triple quotes (triple quotes make multiline strings).</p>
<h3>Indexing, Immutability, and Slicing</h3>
<pre><code>text = "Python"
print(text[0])     # P
print(text[-1])    # n
# text[6]          # IndexError: out of range

word = "Hello"
# word[0] = "J"    # TypeError: strings are immutable
word = "J" + word[1:]   # build a new string: "Jello"

s = "Computer Science"
print(s[0:8])      # Computer
print(s[9:])       # Science
print(s[::2])      # Cmue cec
print(s[::-1])     # ecneicS retupmoC</code></pre>
<h3>Operations and Iteration</h3>
<pre><code>"Data" + " " + "Base"    # "Data Base"
"Go! " * 3                # "Go! Go! Go! "
"a" in "Banana"           # True
len("Python")             # 6

for i, char in enumerate("Hi"):
    print(f"Index {i}: {char}")</code></pre>
<h3>String Methods</h3>
<p>String methods return a new string and do not change the original.</p>
<ul><li><b>Analysis (True/False):</b> <code>isalpha()</code>, <code>isdigit()</code>, <code>islower()</code>, <code>isupper()</code>, <code>startswith()</code>, <code>endswith()</code></li><li><b>Case:</b> <code>upper()</code>, <code>lower()</code>, <code>title()</code>, <code>capitalize()</code>, <code>swapcase()</code></li><li><b>Cleaning and searching:</b> <code>strip()</code> removes whitespace from both ends, <code>find(sub)</code> returns the index or -1, <code>replace(old, new)</code></li><li><b>Split and join:</b> <code>split(sep)</code> makes a list, <code>join(list)</code> makes a string</li></ul>
<pre><code>print("  apple  ".strip())                  # apple
print("I love Java".replace("Java", "Python"))   # I love Python
fruits = "apple,banana,grape".split(",")    # ['apple', 'banana', 'grape']
print(" ".join(["Hello", "World"]))         # Hello World</code></pre>
<h3>f-Strings</h3>
<pre><code>name = "Dan"
score = 95.49
print(f"Player {name} got {score:.1f} points.")   # Player Dan got 95.5 points.

x = 10
y = 15
z = 5
print(f"{x+y+z=} points for {name=}")   # x+y+z=30 points for name='Dan'</code></pre>
<p>The <code>=</code> inside an f-string (Python 3.8+) prints the expression and its value, which is great for debugging.</p>` },
 { title: "Lecture 8 Quiz", quiz: [
  { q: "What happens when you run word = \"Hello\" and then word[0] = \"J\"?", options: ["word becomes \"Jello\"", "A TypeError is raised", "Nothing happens", "An IndexError is raised"], answer: 1 },
  { q: "What is s[::-1] when s = \"Computer Science\"?", options: ["\"Computer Science\"", "\"Cmue cec\"", "\"ecneicS retupmoC\"", "\"Science\""], answer: 2 },
  { q: "What does \"apple\".find(\"z\") return?", options: ["0", "-1", "An error", "False"], answer: 1 },
  { q: "What does \"apple,banana,grape\".split(\",\") return?", options: ["A string", "A tuple of characters", "A list of three strings", "An integer"], answer: 2 }
 ]},
 { title: "Lecture 9 – Functions", html: `<h3>Why Functions?</h3>
<p>One long file of code becomes "spaghetti code": hard to read, hard to debug, and impossible to reuse. A function is a named block of code that does one specific job. Its benefits are <b>reusability</b> (write once, use many times), <b>abstraction</b> (you do not need to know how print() works to use it), and <b>organization</b>.</p>
<h3>Defining and Calling</h3>
<pre><code>def greet_user():              # definition
    print("Hello! Welcome back.")

greet_user()                   # call</code></pre>
<h3>Parameters and Arguments</h3>
<p>A <b>parameter</b> is the placeholder in the definition. An <b>argument</b> is the actual value sent when the function is called.</p>
<pre><code>def greet(name):               # name is the parameter
    print(f"Hello, {name}!")

greet("Dan")                   # "Dan" is the argument</code></pre>
<h3>return</h3>
<p>A function that only prints is a dead end. A function that returns gives data back for further calculation.</p>
<pre><code>def square(number):
    return number * number

result = square(4)             # 16
print(result + 10)             # 26</code></pre>
<h3>Default and Keyword Arguments</h3>
<pre><code>def describe_pet(pet_name, animal_type="dog"):
    print(f"I have a {animal_type} named {pet_name}.")

describe_pet("Willie")              # uses the default "dog"
describe_pet("Harry", "hamster")    # overrides the default

def calculate_total(price, tax):
    return price + tax

print(calculate_total(tax=5, price=100))   # order does not matter</code></pre>
<h3>Scope</h3>
<p><b>Local</b> variables exist only inside the function and disappear when it ends. <b>Global</b> variables are defined in the main body. Best practice: avoid changing globals inside functions. Pass data in as arguments and get data out with return values.</p>
<h3>Modern Python Features</h3>
<pre><code>def add_numbers(a: int, b: int) -&gt; int:   # type hints (Python 3.5+)
    return a + b

def pow(x, y, /, mod=None):                 # x and y are positional-only (3.8+)
    return (x ** y) % mod if mod else x ** y</code></pre>
<h3>*args, **kwargs, and Recursion</h3>
<pre><code>def make_pizza(*args):                # extra positional arguments, as a tuple
    print(f"Making a pizza with: {args}")

def make_pizza_kw(**kwargs):          # extra keyword arguments, as a dictionary
    for key, value in kwargs.items():
        print(f" - {key}: {value}")

def factorial(n):                     # a function that calls itself
    if n == 1:
        return 1                      # base case
    return n * factorial(n - 1)</code></pre>
<p>A recursive function needs a base case to stop, or it causes a RecursionError.</p>` },
 { title: "Lecture 9 Quiz", quiz: [
  { q: "In greet(\"Dan\"), what is \"Dan\"?", options: ["A parameter", "An argument", "A return value", "A function"], answer: 1 },
  { q: "Why is a function that returns more useful than one that only prints?", options: ["It runs faster", "It provides data for further calculation", "It needs no parameters", "It cannot cause errors"], answer: 1 },
  { q: "Where do variables defined inside a function exist?", options: ["Everywhere in the program", "Only inside that function", "Only in other functions", "Only in the main body"], answer: 1 },
  { q: "What does a recursive function need to avoid a RecursionError?", options: ["A global variable", "A base case", "A keyword argument", "A type hint"], answer: 1 }
 ]}
]},
"mathematics": { icon: "📐", title: "Mathematics", desc: "Improve your problem-solving and mathematical skills.", about: "Based on your MATH146 Calculus 1 lessons, this course covers differential calculus. You will study limits and continuity, derivatives and their rules, tangent lines, extrema and optimization, transcendental functions, related rates, L’Hôpital’s rule, and differentials. It then moves to functions of several variables: partial derivatives, gradients, tangent planes, and maxima and minima.", modules: [
 { title: "Lesson 1 – Limits, One-Sided Limits, and Limits at Infinity", html: `<p><em>Lesson content is based on your MATH146 Calculus 1 lesson slides and notes.</em></p>
<h3>The Idea of a Limit</h3>
<p>A limit describes how a function behaves as the independent variable approaches a given value. We write <code>lim<sub>x→a</sub> f(x) = L</code> when f(x) gets closer and closer to L as x gets closer and closer to a, from either side. The value of f at a itself does not matter. For example, with <code>f(x) = x² − x + 1</code>, the values of f(x) approach 3 as x approaches 2 from the left (f(1.99) = 2.97) and from the right (f(2.01) = 3.03), so the limit is 3.</p>
<h3>Limit Laws</h3>
<ul><li>The limit of a sum is the sum of the limits, and the limit of a difference is the difference of the limits.</li><li>The limit of a product is the product of the limits.</li><li>The limit of a quotient is the quotient of the limits, provided the limit of the denominator is not zero.</li><li>The limit of an nth root is the nth root of the limit.</li><li>Basic limits: <code>lim c = c</code> and <code>lim<sub>x→a</sub> x = a</code>.</li></ul>
<p>For most functions you can simply replace the variable by the value it approaches. If this gives the <b>indeterminate form 0/0</b>, simplify first by factoring or rationalizing to remove the common factor.</p>
<pre><code>lim (x² − 4)/(x − 2) as x→2:  (x−2)(x+2)/(x−2) = x + 2  →  4
lim (√(x+4) − 2)/x as x→0:   multiply by the conjugate  →  1/4</code></pre>
<h3>One-Sided Limits</h3>
<p><code>lim<sub>x→a⁻</sub> f(x)</code> is the left-hand limit and <code>lim<sub>x→a⁺</sub> f(x)</code> is the right-hand limit. The two-sided limit exists <b>if and only if</b> both one-sided limits exist and are equal.</p>
<h3>Limits at Infinity</h3>
<p>We write <code>x → +∞</code> when x increases without bound and <code>x → −∞</code> when it decreases without bound. This describes a function’s <b>end behavior</b>. For a rational function, divide the numerator and denominator by the highest power of x.</p>
<pre><code>lim 1/x as x→∞ = 0
lim (3x² + 1)/(x² − 5) as x→∞ = 3</code></pre>` },
 { title: "Lesson 2 – Infinite Limits, Asymptotes, and the Squeeze Theorem", html: `<h3>Infinite Limits</h3>
<p>Sometimes a limit fails to exist because the function values increase or decrease without bound. We write <code>lim f(x) = +∞</code> or <code>−∞</code>. The symbols ±∞ are not real numbers; they only describe how the limit fails to exist, so it is incorrect to treat them as numbers.</p>
<h3>Vertical and Horizontal Asymptotes</h3>
<ul><li>The line <b>x = a</b> is a <b>vertical asymptote</b> of f if at least one of the one-sided limits at a is +∞ or −∞. To find it, set the denominator equal to zero.</li><li>The line <b>y = b</b> is a <b>horizontal asymptote</b> of f if <code>lim<sub>x→+∞</sub> f(x) = b</code> or <code>lim<sub>x→−∞</sub> f(x) = b</code>. To find it, divide by the highest power of x.</li></ul>
<pre><code>f(x) = 1/(x − 2):     VA x = 2,  HA y = 0
f(x) = 2x/(x − 3):    VA x = 3,  HA y = 2</code></pre>
<h3>The Squeeze Theorem</h3>
<p>If <code>g(x) ≤ f(x) ≤ h(x)</code> near a (except possibly at a) and <code>lim g(x) = lim h(x) = L</code>, then <code>lim f(x) = L</code>.</p>
<pre><code>−x² ≤ x² sin(1/x) ≤ x²   so   lim x² sin(1/x) = 0 as x→0</code></pre>
<h3>Two Special Trigonometric Limits</h3>
<pre><code>lim sin x / x = 1        lim (1 − cos x)/x = 0      (as x→0)</code></pre>` },
 { title: "Lesson 3 – Continuity", html: `<h3>What Is Continuity?</h3>
<p>A continuous function has a graph with no breaks: you can draw it without lifting your pencil. The isolated points where a graph is not connected are called <b>discontinuities</b>.</p>
<h3>Definition: Continuity at a Point</h3>
<p>A function f is continuous at c if all three conditions hold:</p>
<ol><li>f(c) is defined</li><li><code>lim<sub>x→c</sub> f(x)</code> exists</li><li><code>lim<sub>x→c</sub> f(x) = f(c)</code></li></ol>
<p>If one or more of these fails, f is <b>discontinuous</b> at c.</p>
<ul><li><b>On an open interval (a, b):</b> continuous at every point of the interval.</li><li><b>On a closed interval [a, b]:</b> continuous on (a, b), continuous from the right at a, and continuous from the left at b.</li></ul>
<h3>Kinds of Discontinuity</h3>
<ul><li><b>Jump:</b> the left and right limits both exist but are different.</li><li><b>Removable:</b> the limit exists, but f(a) is undefined or different from the limit (a “hole” in the graph).</li><li><b>Infinite:</b> the function increases or decreases without bound near a (a vertical asymptote).</li></ul>
<h3>Example: Finding k</h3>
<pre><code>f(x) = (x² − 9)/(x − 3)   if x ≠ 3
f(x) = k                  if x = 3

lim (x² − 9)/(x − 3) = lim (x + 3) = 6, so f is continuous at 3 when k = 6.</code></pre>` },
 { title: "Lessons 1–3 Quiz", quiz: [
  { q: "If the left-hand limit at a is 2 and the right-hand limit at a is 5, then the two-sided limit at a:", options: ["Equals 2", "Equals 5", "Does not exist", "Equals 3.5"], answer: 2 },
  { q: "What is lim (x² − 4)/(x − 2) as x → 2?", options: ["0", "2", "4", "Does not exist"], answer: 2 },
  { q: "What is lim (3x² + 1)/(x² − 5) as x → ∞?", options: ["0", "∞", "3", "1/5"], answer: 2 },
  { q: "The line x = a is a vertical asymptote when:", options: ["f(a) = 0", "At least one one-sided limit at a is +∞ or −∞", "The limit at infinity equals a", "f is continuous at a"], answer: 1 },
  { q: "A removable discontinuity occurs when:", options: ["The left and right limits are different", "The limit exists but f(a) is undefined or different from it", "The function increases without bound", "The function is continuous"], answer: 1 }
 ]},
 { title: "Lesson 4 – The Derivative and Differentiation of Algebraic Functions", html: `<h3>The Derivative</h3>
<p>The derivative is a limit that gives both the slope of the tangent line to a curve and the instantaneous rate of change. Finding it is called <b>differentiation</b>.</p>
<pre><code>f′(x) = lim [f(x + h) − f(x)] / h     as h → 0</code></pre>
<p><b>Four-step rule</b> (with Δx in place of h): 1) find f(x + Δx), 2) subtract f(x) to get Δy, 3) divide by Δx, 4) take the limit as Δx → 0.</p>
<h3>Differentiation Formulas</h3>
<pre><code>Constant:           d/dx (c) = 0
Power rule:         d/dx (xⁿ) = n xⁿ⁻¹
Constant multiple:  d/dx (c f) = c f′
Sum / difference:   (f ± g)′ = f′ ± g′
Product rule:       (u v)′ = u v′ + v u′
Quotient rule:      (u / v)′ = (v u′ − u v′) / v²      (v ≠ 0)
Chain rule:         if y = f(u) and u = g(x), dy/dx = (dy/du)(du/dx)
Square root:        d/dx √u = u′ / (2√u)
nth root:           d/dx ⁿ√u = u′ / (n · ⁿ√(uⁿ⁻¹))</code></pre>
<p>These theorems are the heart of differential calculus: every later topic, from applications to transcendental functions, depends on them.</p>
<h3>Example</h3>
<pre><code>y = (x² + 1)³   →   dy/dx = 3(x² + 1)² · 2x = 6x (x² + 1)²</code></pre>` },
 { title: "Lesson 5 – Higher Derivatives and Implicit Differentiation", html: `<h3>Higher-Order Derivatives</h3>
<p>The derivative f′ is itself a function, so it may have a derivative: the second derivative f″, then f‴, and so on. Notations: f′, f″, f‴, f<sup>(n)</sup>, or in Leibniz notation dy/dx, d²y/dx², dⁿy/dxⁿ.</p>
<pre><code>f(x) = x⁴:   f′ = 4x³,  f″ = 12x²,  f‴ = 24x,  f⁗ = 24,  then 0</code></pre>
<h3>Explicit and Implicit Functions</h3>
<p>An equation y = f(x) defines y <b>explicitly</b>. An equation like <code>xy + y + 1 = x</code>, or <code>R(x, y) = 0</code>, defines y <b>implicitly</b> as a function of x. You do not need to solve for y in order to differentiate it.</p>
<h3>Steps in Implicit Differentiation</h3>
<ol><li>Differentiate both sides of the equation with respect to x (treat y as a function of x and use the chain rule).</li><li>Collect all the terms with dy/dx on one side.</li><li>Factor out dy/dx.</li><li>Solve for dy/dx.</li></ol>
<pre><code>x² + y² = 25
2x + 2y (dy/dx) = 0
dy/dx = −x / y</code></pre>` },
 { title: "Lesson 6 – Slope, Tangent Lines, and Normal Lines", html: `<h3>Slope of a Curve</h3>
<p>The derivative of f at a point P on the curve equals the slope of the tangent line at P: <code>m = f′(x₁)</code>.</p>
<h3>Equations of the Tangent and Normal Lines</h3>
<ul><li><b>Tangent line</b> at (x₁, y₁): <code>y − y₁ = m (x − x₁)</code>, where m = f′(x₁).</li><li><b>Normal line</b> (perpendicular to the tangent): <code>y − y₁ = −(1/m)(x − x₁)</code>, since perpendicular slopes are negative reciprocals.</li><li>If the tangent is horizontal (m = 0), the normal is vertical, x = x₁. If the tangent is vertical, the normal is horizontal.</li></ul>
<h3>Example</h3>
<pre><code>y = x² at (2, 4):   m = dy/dx = 2x = 4
Tangent:  y − 4 = 4(x − 2)      →  y = 4x − 4
Normal:   y − 4 = −(1/4)(x − 2) →  x + 4y = 18</code></pre>` },
 { title: "Lessons 4–6 Quiz", quiz: [
  { q: "What is d/dx (x⁵)?", options: ["x⁴", "5x⁴", "5x⁵", "4x⁵"], answer: 1 },
  { q: "What is the derivative of (x² + 1)³?", options: ["3(x² + 1)²", "6x (x² + 1)²", "6x (x² + 1)", "2x (x² + 1)²"], answer: 1 },
  { q: "What is d/dx [x² (x + 1)] by the product rule?", options: ["2x", "3x² + 2x", "x³ + x²", "3x² + 2"], answer: 1 },
  { q: "For x² + y² = 25, what is dy/dx?", options: ["x/y", "−x/y", "−y/x", "2x/y"], answer: 1 },
  { q: "If the tangent line at a point has slope 4, the normal line there has slope:", options: ["4", "−4", "1/4", "−1/4"], answer: 3 }
 ]},
 { title: "Lesson 7 – Analysis of Functions: Extrema, Concavity, and Rolle’s Theorem", html: `<h3>Increasing and Decreasing Functions</h3>
<p>If f′(x) &gt; 0 on an interval, f is increasing there (tangent lines have positive slope). If f′(x) &lt; 0, f is decreasing. If f′(x) = 0, f is constant.</p>
<h3>Rolle’s Theorem and the Mean-Value Theorem</h3>
<ul><li><b>Rolle’s theorem:</b> if f is continuous on [a, b], differentiable on (a, b), and f(a) = f(b), then there is at least one c in (a, b) with <code>f′(c) = 0</code> (a horizontal tangent).</li><li><b>Mean-value theorem:</b> if f is continuous on [a, b] and differentiable on (a, b), there is at least one c in (a, b) with <code>f′(c) = [f(b) − f(a)] / (b − a)</code>. The tangent at c is parallel to the secant line joining the endpoints.</li></ul>
<h3>Concavity and Inflection Points</h3>
<p>If f″(x) &gt; 0 on an interval, f is <b>concave up</b> (its graph lies above its tangent lines). If f″(x) &lt; 0, f is <b>concave down</b>. A point where the concavity changes is a <b>point of inflection</b>.</p>
<h3>Critical Points and the Derivative Tests</h3>
<p>A <b>critical point</b> is a point in the domain where f′ = 0 or f′ does not exist. If f′(x) = 0 it is also a <b>stationary point</b>. Relative extrema occur only at critical points.</p>
<ul><li><b>First derivative test:</b> where f′ changes from + to −, there is a relative maximum; from − to +, a relative minimum.</li><li><b>Second derivative test</b> (at a stationary point c): f″(c) &gt; 0 gives a relative minimum, f″(c) &lt; 0 gives a relative maximum, and f″(c) = 0 is inconclusive.</li></ul>
<h3>Example</h3>
<pre><code>f(x) = x³ − 3x² + 1
f′(x) = 3x(x − 2)    f″(x) = 6(x − 1)

Increasing for x &lt; 0 and x &gt; 2, decreasing for 0 &lt; x &lt; 2.
Concave down for x &lt; 1, concave up for x &gt; 1; inflection point (1, −1).
f″(0) = −6 &lt; 0: relative maximum at (0, 1).
f″(2) = 6 &gt; 0:  relative minimum at (2, −3).</code></pre>` },
 { title: "Lesson 8 – Maxima and Minima (Optimization) Problems", html: `<h3>Procedure for Applied Maximum and Minimum Problems</h3>
<ol><li>If needed, draw the figure and label the unknown parts with variables.</li><li>Determine the quantity to be maximized or minimized (the dependent variable).</li><li>Find a formula relating the variables.</li><li>Express the dependent variable in terms of a single independent variable.</li><li>Differentiate with respect to that variable.</li><li>Set the derivative equal to zero and solve for the critical numbers.</li><li>Confirm a maximum or minimum, check the allowed values, and answer the problem completely.</li></ol>
<h3>Example 1: Divide 120 into two parts so that the product of one part and the square of the other is a maximum</h3>
<pre><code>Let the parts be x and 120 − x.   P = x (120 − x)²
P′ = (120 − x)² − 2x (120 − x) = (120 − x)(120 − 3x)
P′ = 0  →  x = 40   (x = 120 gives P = 0)
The parts are 40 and 80.</code></pre>
<h3>Example 2: The largest box from a 16 in. × 10 in. sheet of cardboard</h3>
<p>Cut equal squares of side x from the corners and turn up the sides.</p>
<pre><code>V = x (16 − 2x)(10 − 2x) = 4x³ − 52x² + 160x
V′ = 12x² − 104x + 160 = 0  →  3x² − 26x + 40 = 0  →  x = 2 or x = 20/3
x = 20/3 ≈ 6.67 is rejected because 10 − 2x would be negative.
x = 2:  V = 2 · 12 · 6 = 144 in³ (the maximum volume)</code></pre>` },
 { title: "Lessons 7–8 Quiz", quiz: [
  { q: "Rolle’s theorem guarantees, under its conditions, that:", options: ["f′(c) = 0 for some c in (a, b)", "f has its maximum at a", "f is constant", "f″(c) = 0 for some c"], answer: 0 },
  { q: "If f′(x) > 0 on an interval, then f is:", options: ["Decreasing", "Constant", "Increasing", "Concave down"], answer: 2 },
  { q: "If f′(c) = 0 and f″(c) = −6, then f has a:", options: ["Relative minimum at c", "Relative maximum at c", "Point of inflection at c", "Vertical tangent at c"], answer: 1 },
  { q: "A point of inflection is a point where:", options: ["f′(x) = 0", "f is undefined", "The concavity changes", "f has a maximum"], answer: 2 },
  { q: "The largest box cut from a 16 in. × 10 in. sheet by removing corner squares has a volume of:", options: ["144 in³", "160 in³", "120 in³", "100 in³"], answer: 0 }
 ]},
 { title: "Lesson 9A – Logarithmic and Exponential Functions", html: `<h3>Logarithms</h3>
<p>Change of base: <code>log<sub>a</sub> x = ln x / ln a</code>. Laws: <code>ln(MN) = ln M + ln N</code>, <code>ln(M/N) = ln M − ln N</code>, and <code>ln(M<sup>p</sup>) = p ln M</code>.</p>
<h3>Differentiation Formulas (u is a function of x)</h3>
<pre><code>d/dx (ln u)     = u′ / u
d/dx (logₐ u)   = u′ / (u ln a)
d/dx (eᵘ)       = eᵘ · u′
d/dx (aᵘ)       = aᵘ · ln a · u′</code></pre>
<pre><code>d/dx ln(3x) = 3/(3x) = 1/x
d/dx e^(2x) = 2e^(2x)</code></pre>
<h3>Logarithmic Differentiation</h3>
<p>Use it for long products and quotients, and for functions with a variable in both the base and the exponent.</p>
<ol><li>Take the natural logarithm of both sides.</li><li>Simplify with the laws of logarithms.</li><li>Differentiate both sides implicitly with respect to x.</li><li>Solve for y′ and substitute the original expression for y.</li></ol>
<pre><code>y = xˣ
ln y = x ln x
y′/y = ln x + 1
y′ = xˣ (ln x + 1)</code></pre>` },
 { title: "Lesson 9B – Trigonometric, Inverse Trigonometric, and Hyperbolic Functions", html: `<h3>Trigonometric Functions</h3>
<pre><code>d/dx sin u = cos u · u′         d/dx cos u = −sin u · u′
d/dx tan u = sec² u · u′        d/dx cot u = −csc² u · u′
d/dx sec u = sec u tan u · u′   d/dx csc u = −csc u cot u · u′</code></pre>
<pre><code>d/dx sin(x²) = 2x cos(x²)</code></pre>
<h3>Inverse Trigonometric Functions</h3>
<pre><code>d/dx arcsin u = u′ / √(1 − u²)       d/dx arccos u = −u′ / √(1 − u²)
d/dx arctan u = u′ / (1 + u²)        d/dx arccot u = −u′ / (1 + u²)
d/dx arcsec u = u′ / (|u| √(u² − 1)) d/dx arccsc u = −u′ / (|u| √(u² − 1))</code></pre>
<h3>Hyperbolic Functions</h3>
<p>Identities: <code>cosh² x − sinh² x = 1</code> and <code>1 − tanh² x = sech² x</code>.</p>
<pre><code>d/dx sinh u = cosh u · u′       d/dx cosh u = sinh u · u′
d/dx tanh u = sech² u · u′      d/dx coth u = −csch² u · u′
d/dx sech u = −sech u tanh u · u′
d/dx csch u = −csch u coth u · u′</code></pre>` },
 { title: "Lesson 9 Quiz", quiz: [
  { q: "What is d/dx ln(3x)?", options: ["3/x", "1/x", "1/(3x)", "ln 3"], answer: 1 },
  { q: "What is d/dx e^(2x)?", options: ["e^(2x)", "2e^(2x)", "2x e^(2x − 1)", "e²"], answer: 1 },
  { q: "What is d/dx sin(x²)?", options: ["cos(x²)", "2x cos(x²)", "−2x sin(x²)", "2x sin(x²)"], answer: 1 },
  { q: "What is d/dx arctan x?", options: ["1/√(1 − x²)", "1/(1 + x²)", "−1/(1 + x²)", "sec² x"], answer: 1 },
  { q: "Logarithmic differentiation is especially useful for:", options: ["Sums of constants", "Variables in both base and exponent, or long products and quotients", "Only trigonometric functions", "Only linear functions"], answer: 1 }
 ]},
 { title: "Lesson 10 – Related Rates Problems", html: `<h3>Rates of Change</h3>
<p>If a particle moves along a line according to s = f(t), its velocity is the derivative ds/dt. In related rates problems, two or more variables are functions of time t and are connected by an equation. Differentiating that equation with respect to t (with the chain rule) relates their rates of change. A rate is <b>positive</b> if the variable increases with time and <b>negative</b> if it decreases.</p>
<h3>Strategy</h3>
<ol><li>Read the problem and draw a diagram.</li><li>Name the variables that change with time.</li><li>List what is given and what is required.</li><li>Write an equation relating the variables.</li><li>Differentiate both sides with respect to t.</li><li>Substitute the known values and solve for the required rate.</li></ol>
<h3>Example 1: The Ladder</h3>
<p>A 17 ft ladder leans against a wall. Its bottom is pulled away at 5 ft/s. How fast does the top move down when it is 8 ft above the ground?</p>
<pre><code>x² + y² = 17²        →   2x (dx/dt) + 2y (dy/dt) = 0
When y = 8, x = 15 and dx/dt = 5:
dy/dt = −(x/y)(dx/dt) = −(15/8)(5) = −75/8 ft/s
The top slides down at 75/8 ≈ 9.4 ft/s.</code></pre>
<h3>Example 2: The Tank</h3>
<p>Water flows into a vertical tank of radius 4 ft at 24 ft³/min. How fast is the surface rising?</p>
<pre><code>V = π r² h = 16π h   →   dV/dt = 16π (dh/dt)
24 = 16π (dh/dt)    →   dh/dt = 3/(2π) ≈ 0.48 ft/min</code></pre>` },
 { title: "Lesson 11 – Indeterminate Forms and L’Hôpital’s Rule", html: `<h3>Indeterminate Forms</h3>
<p>The forms <b>0/0</b>, <b>∞/∞</b>, <b>0·∞</b>, <b>∞ − ∞</b>, <b>0⁰</b>, <b>∞⁰</b>, and <b>1^∞</b> do not have a fixed value. The limit must be evaluated with another method.</p>
<h3>L’Hôpital’s Rule</h3>
<p>If <code>lim f(x)/g(x)</code> has the form 0/0 or ∞/∞, then <code>lim f(x)/g(x) = lim f′(x)/g′(x)</code>, provided the second limit exists. Differentiate the numerator and denominator separately (not the quotient rule). If the result is still indeterminate, apply the rule again.</p>
<pre><code>lim (x² − 4x + 3)/(x − 3) as x→3:   0/0  →  lim (2x − 4)/1 = 2
lim (1 − cos x)/x² as x→0:          0/0  →  lim sin x/(2x) = lim cos x/2 = 1/2</code></pre>
<h3>Other Forms</h3>
<ul><li><b>0 · ∞:</b> rewrite the product as a quotient, f·g = f/(1/g). Example: <code>lim x ln x</code> as x→0⁺ becomes <code>ln x / (1/x)</code> and tends to 0.</li><li><b>∞ − ∞:</b> combine into a single fraction, then apply the rule.</li><li><b>0⁰, ∞⁰, 1^∞:</b> set <code>y = f(x)^g(x)</code>, take ln of both sides so that <code>ln y = g(x) ln f(x)</code>, find that limit L, then the answer is e<sup>L</sup>. Example: <code>lim (1 + 1/x)ˣ = e</code> as x→∞.</li></ul>` },
 { title: "Lesson 12 – Differentials and Parametric Equations", html: `<h3>Differentials</h3>
<p>For y = f(x), the <b>differential of x</b> is dx = Δx, and the <b>differential of y</b> is <code>dy = f′(x) dx</code>. For small dx, the actual change Δy is approximately dy. Differential formulas mirror derivative formulas: <code>d(u ± v) = du ± dv</code>, <code>d(uv) = u dv + v du</code>, and so on.</p>
<pre><code>y = x³ + 5x − 1   →   dy = (3x² + 5) dx</code></pre>
<h3>Local Linear Approximation</h3>
<pre><code>f(x + Δx) ≈ f(x) + f′(x) Δx

Estimate √4.1:  f(x) = √x, x = 4, Δx = 0.1, f′(4) = 1/(2√4) = 1/4
√4.1 ≈ 2 + (1/4)(0.1) = 2.025</code></pre>
<h3>Parametric Equations</h3>
<p>A curve can be given by x = f(t) and y = g(t). By the chain rule:</p>
<pre><code>dy/dx = (dy/dt) / (dx/dt)           provided dx/dt ≠ 0
d²y/dx² = [d/dt (dy/dx)] / (dx/dt)

x = t², y = t³   →   dy/dx = 3t²/(2t) = 3t/2</code></pre>` },
 { title: "Lessons 10–12 Quiz", quiz: [
  { q: "In a related rates problem, you differentiate both sides of the equation with respect to:", options: ["x", "y", "Time t", "The radius"], answer: 2 },
  { q: "A quantity that decreases as time increases has a rate of change that is:", options: ["Positive", "Negative", "Zero", "Undefined"], answer: 1 },
  { q: "What is lim (1 − cos x)/x² as x → 0?", options: ["0", "1/2", "1", "∞"], answer: 1 },
  { q: "L’Hôpital’s Rule applies directly to limits of the form:", options: ["0/0 or ∞/∞", "0 + ∞", "1 + 1", "Any limit at all"], answer: 0 },
  { q: "For y = x³ + 5x − 1, the differential dy is:", options: ["3x² + 5", "(3x² + 5) dx", "(x³ + 5x) dx", "3x² dx"], answer: 1 }
 ]},
 { title: "Lesson 13 – Functions of Several Variables", html: `<h3>Functions of Two or More Variables</h3>
<p>The equation z = f(x, y) expresses z as a function of x and y: it assigns a unique real number to each point (x, y) in a set D of the xy-plane. Likewise w = f(x, y, z) is a function of three variables, and u = f(x₁, x₂, …, xₙ) of n variables. The <b>natural domain</b> is the set of all points where the formula gives a real value.</p>
<pre><code>z = √(y − x²):   defined only when y − x² ≥ 0, so the domain is y ≥ x²
z(0, 1) = √(1 − 0) = 1</code></pre>
<h3>Level Curves and Level Surfaces</h3>
<p>A <b>level curve</b> of z = f(x, y) is the curve f(x, y) = k in the xy-plane, where the function has a constant value k. A <b>level surface</b> of w = f(x, y, z) is the surface f(x, y, z) = k. For f(x, y) = x² + y², the level curves are circles centered at the origin.</p>
<h3>Limits and Continuity</h3>
<p><code>lim f(x, y) = L</code> as (x, y) → (a, b) means f(x, y) gets close to L no matter how (x, y) approaches (a, b). If two different paths give different values, the limit does not exist. A function is continuous at (a, b) if the limit exists and equals f(a, b).</p>
<pre><code>f(x, y) = xy/(x² + y²) at (0, 0): along y = mx the value is m/(1 + m²),
which depends on m, so the limit does not exist.</code></pre>` },
 { title: "Lesson 15A – Partial Derivatives", html: `<h3>Partial Derivatives</h3>
<p>To find the partial derivative of z = f(x, y) with respect to x, differentiate with respect to x while treating y as a <b>constant</b>. Notation: <code>∂f/∂x</code>, <code>f<sub>x</sub></code>, or <code>∂z/∂x</code>. Likewise <code>∂f/∂y</code> treats x as a constant.</p>
<pre><code>f(x, y) = x²y + 3xy² − y³
f_x = 2xy + 3y²
f_y = x² + 6xy − 3y²</code></pre>
<p><b>Geometric meaning:</b> f<sub>x</sub> is the rate of change of f in the x-direction (the slope of the surface in the x-direction); f<sub>y</sub> is the slope in the y-direction.</p>
<h3>Higher-Order Partials</h3>
<pre><code>f_xx = 2y     f_yy = 6x − 6y
f_xy = f_yx = 2x + 6y</code></pre>
<p>If the mixed partials are continuous, f<sub>xy</sub> = f<sub>yx</sub>.</p>
<h3>Differentials and the Chain Rule</h3>
<pre><code>Total differential:   dz = f_x dx + f_y dy
Chain rule:           if x = x(t), y = y(t),   dz/dt = f_x (dx/dt) + f_y (dy/dt)
Implicit form:        if F(x, y) = c,   dy/dx = −F_x / F_y</code></pre>` },
 { title: "Lesson 15B – Directional Derivatives, Gradients, and Tangent Planes", html: `<h3>The Gradient</h3>
<p>The gradient of f(x, y) is the vector <code>∇f = ⟨f<sub>x</sub>, f<sub>y</sub>⟩</code> (and ⟨f<sub>x</sub>, f<sub>y</sub>, f<sub>z</sub>⟩ for three variables).</p>
<h3>Directional Derivatives</h3>
<p>The rate of change of f in the direction of a <b>unit vector</b> u is <code>D<sub>u</sub> f = ∇f · u</code>.</p>
<ul><li>The gradient points in the direction of the <b>greatest rate of increase</b>, and that maximum rate is |∇f|.</li><li>The gradient is perpendicular to the level curve (or level surface) through the point.</li></ul>
<h3>Tangent Planes</h3>
<pre><code>Surface z = f(x, y) at (x₀, y₀, z₀):
z − z₀ = f_x(x₀, y₀)(x − x₀) + f_y(x₀, y₀)(y − y₀)

Surface F(x, y, z) = 0:
F_x (x − x₀) + F_y (y − y₀) + F_z (z − z₀) = 0
(∇F is the direction of the normal line.)</code></pre>
<h3>Example</h3>
<pre><code>f(x, y) = x² + y² at (1, 2):   ∇f = ⟨2x, 2y⟩ = ⟨2, 4⟩
D_u f for u = ⟨3, 4⟩/5:        (2·3 + 4·4)/5 = 22/5
Tangent plane at (1, 2, 5):    z − 5 = 2(x − 1) + 4(y − 2)  →  z = 2x + 4y − 5</code></pre>` },
 { title: "Lesson 16 – Maxima and Minima of Functions of Several Variables", html: `<h3>Critical Points</h3>
<p>A relative extremum of f(x, y) can occur only at a <b>critical point</b>, where f<sub>x</sub> = 0 and f<sub>y</sub> = 0 (or a partial derivative does not exist).</p>
<h3>The Second Partials Test</h3>
<p>At a critical point (a, b), compute <code>D = f<sub>xx</sub> f<sub>yy</sub> − (f<sub>xy</sub>)²</code>.</p>
<ul><li><b>D &gt; 0 and f<sub>xx</sub> &gt; 0:</b> relative minimum</li><li><b>D &gt; 0 and f<sub>xx</sub> &lt; 0:</b> relative maximum</li><li><b>D &lt; 0:</b> saddle point (neither a maximum nor a minimum)</li><li><b>D = 0:</b> the test is inconclusive</li></ul>
<h3>Examples</h3>
<pre><code>f(x, y) = x² + y² − 2x + 4y
f_x = 2x − 2 = 0, f_y = 2y + 4 = 0   →   critical point (1, −2)
f_xx = 2, f_yy = 2, f_xy = 0:  D = 4 &gt; 0 and f_xx &gt; 0
Relative minimum, with value f(1, −2) = −5.

f(x, y) = x² − y²  at (0, 0):  D = (2)(−2) − 0 = −4 &lt; 0   →   saddle point</code></pre>
<h3>Maxima and Minima Problems</h3>
<p>For applied problems, write the quantity to optimize as a function of two variables, find the critical points, and use the second partials test to decide whether each gives a maximum or a minimum.</p>` },
 { title: "Lessons 13–16 Quiz", quiz: [
  { q: "The level curves of f(x, y) = x² + y² are:", options: ["Straight lines", "Circles centered at the origin", "Parabolas", "Hyperbolas"], answer: 1 },
  { q: "When taking the partial derivative with respect to x, the variable y is treated as:", options: ["A variable that changes", "A constant", "Zero", "Equal to x"], answer: 1 },
  { q: "For f(x, y) = x²y + 3xy² − y³, what is f_x?", options: ["x² + 6xy − 3y²", "2xy + 3y²", "2y + 6xy", "2x + 6y"], answer: 1 },
  { q: "The gradient ∇f at a point points in the direction of:", options: ["The level curve", "The greatest rate of increase of f", "The least rate of increase of f", "Zero change"], answer: 1 },
  { q: "What does D < 0 in the second partials test tell you?", options: ["Relative minimum", "Relative maximum", "Saddle point", "The test is inconclusive"], answer: 2 },
  { q: "The tangent plane to z = x² + y² at (1, 2, 5) is:", options: ["z = 2x + 4y + 5", "z = 2x + 4y − 5", "z = x + 2y + 2", "z = x² + y² − 5"], answer: 1 }
 ]}
]},
"science": { icon: "🔬", title: "Science", desc: "Explore scientific concepts and discoveries.", about: "Based on the DepEd EASE Chemistry modules, this course explores how scientists study matter and the changes it undergoes. You will cover the scientific method and laboratory safety, mixtures, solutions, and gases, atoms and the periodic table, chemical formulas and reactions, the mole, and reaction rates and equilibrium, then see science applied in a sample research proposal.", modules: [
 { title: "Module 1 – Chemistry and You", html: `<p><em>Lesson content is based on the DepEd EASE Chemistry modules.</em></p>
<h3>What Is Chemistry?</h3>
<p>Chemistry is the central science. It deals with the composition of matter, its structure, and the changes in composition that matter undergoes. Pure science gathers information or discovers a pattern; when that information is applied to some use, it becomes technology.</p>
<h3>Branches of Chemistry</h3>
<ul><li><b>Organic:</b> compounds of carbon</li><li><b>Inorganic:</b> elements and their compounds, except carbon</li><li><b>Physical:</b> relations between physical properties of substances and their chemical formations</li><li><b>Biochemistry:</b> composition and changes in living species</li><li><b>Analytical:</b> the composition of substances and how to measure it</li></ul>
<h3>Where Chemistry Began</h3>
<ul><li><b>Age of alchemy:</b> mining and purifying gold, silver, and copper (<i>khemia</i> became <i>alchemy</i>)</li><li><b>Age of atomism:</b> Leucippus and Democritus believed matter was made of tiny particles called atoms</li><li><b>Modern chemistry:</b> Antoine Lavoisier, whose work led to the theory of combustion</li></ul>
<h3>The Scientific Method</h3>
<ol><li>State the problem</li><li>Gather information</li><li>Form a hypothesis (a testable prediction, or educated guess)</li><li>Perform experiments to test the hypothesis</li><li>Record and analyze data</li><li>State a conclusion</li></ol>
<p>A <b>theory</b> is the most logical explanation based on many observations. A <b>scientific fact</b> summarizes many experimental results that describe a pattern in nature.</p>
<h3>Scientific Measurement</h3>
<p>SI base units: length (meter, m), mass (kilogram, kg), time (second, s), electric current (ampere, A), temperature (kelvin, K), amount of substance (mole, mol), and luminous intensity (candela, cd). Prefixes change units by powers of ten: kilo (k) = 10<sup>3</sup>, centi (c) = 10<sup>-2</sup>, milli (m) = 10<sup>-3</sup>, micro (µ) = 10<sup>-6</sup>, nano (n) = 10<sup>-9</sup>. Scientific notation writes very large or very small numbers using powers of ten.</p>
<p><b>Significant figures</b> rules: all non-zero digits count; zeros between non-zero digits count (2804 has four); zeros to the left of the first non-zero digit do not (0.0003068 has four). In a graph, the dependent variable goes on the y-axis and the independent variable on the x-axis.</p>` },
 { title: "Module 2 – Laboratory Apparatus, Safety Rules, and Symbols", html: `<h3>Laboratory Apparatus</h3>
<ul><li><b>Measuring and containing liquids:</b> beaker, graduated cylinder (also measures irregular solids by water displacement), volumetric flask, Florence flask, Erlenmeyer flask, reagent bottles, test tubes</li><li><b>Transferring liquids:</b> pipette (small amounts of known volume), burette (accurate volume released through a stopcock), medicine dropper (one drop at a time), funnel (also holds filter paper)</li><li><b>Heating and support:</b> iron stand, iron ring, iron clamp, crucible tong, crucible and cover, evaporating dish</li><li><b>Other tools:</b> watch glass, mortar and pestle, triple beam balance (mass), thermometer, test tube brush</li></ul>
<h3>Laboratory Precautions</h3>
<ul><li><b>In the laboratory:</b> no food, drinks, or gum; wear safety goggles and an apron; keep the area clean; know where safety equipment is; report unsafe conditions at once.</li><li><b>Handling chemicals:</b> consider all chemicals dangerous; do not touch, taste, or smell them unless told to; check labels twice; never return unused chemicals to their original containers; <b>always add acid slowly to water</b>; handle flammable liquids away from flames.</li><li><b>Glassware and equipment:</b> lubricate glassware before inserting it into a stopper; pull a plug, not the cord; never put hot glassware in cold water; report damaged electrical equipment.</li><li><b>Heating:</b> turn off the gas after use; never leave a lit burner or a reacting mixture unattended; use tongs or heat-protective gloves.</li></ul>
<h3>Safety Symbols</h3>
<p>Disposal (special disposal required), biological (organisms that can harm humans), extreme heat (burns from hot or cold objects), sharp object, fume, electrical, corrosive (acids and bases that destroy tissue), toxic (poisonous substances), and radioactive (such as uranium and plutonium).</p>` },
 { title: "Modules 1–2 Quiz", quiz: [
  { q: "Which branch of chemistry studies the compounds of carbon?", options: ["Inorganic", "Organic", "Analytical", "Physical"], answer: 1 },
  { q: "Which step of the scientific method comes right after forming a hypothesis?", options: ["Stating the problem", "Stating a conclusion", "Performing experiments to test the hypothesis", "Gathering information"], answer: 2 },
  { q: "How many significant figures does 2804 have?", options: ["3", "4", "2", "5"], answer: 1 },
  { q: "When diluting an acid in the laboratory, you should always:", options: ["Add water quickly to the acid", "Add the acid slowly to water", "Heat the acid first", "Pour both into a closed bottle"], answer: 1 }
 ]},
 { title: "Module 3 – Classifying Matter as Pure Substances", html: `<h3>Matter</h3>
<p>Matter is anything that has mass and volume. By composition, matter is classified as <b>pure substances</b> or <b>mixtures</b>.</p>
<h3>Pure Substances</h3>
<ul><li>Always homogeneous: made up of only one kind of matter with a definite composition</li><li>Have definite melting and boiling points</li><li>Are either elements or compounds</li></ul>
<h3>Element or Compound?</h3>
<ul><li>An <b>element</b> is the simplest kind of matter. It cannot be broken down into simpler substances.</li><li>A <b>compound</b> is a chemical combination of two or more elements in a definite proportion by mass.</li></ul>` },
 { title: "Module 4 – Mixed Matter", html: `<h3>What Is a Mixture?</h3>
<p>A mixture is a physical combination of two or more pure substances. Its components can be mixed in any proportion, and its characteristics are a blend of the characteristics of the substances in it.</p>
<h3>Types of Mixtures</h3>
<ul><li><b>Solution:</b> the particles are too small to see, and light passes straight through (no scattering of light).</li><li><b>Suspension:</b> the particles are large and visible, and they settle on standing because of gravity. It does not show the Tyndall effect.</li><li><b>Colloid:</b> the particle size is between a solution and a suspension. Only a colloid shows the <b>Tyndall effect</b>, the scattering of light.</li></ul>
<h3>Separating Mixtures</h3>
<p>Ordinary physical processes can separate the components of a mixture: evaporation, distillation, using a magnet, hand picking, filtration, decantation, scooping, and paper chromatography.</p>` },
 { title: "Module 5 – Colloids", html: `<h3>What Is a Colloid?</h3>
<p>A colloid is a dispersion of particles of one substance (the <b>dispersed phase</b>) throughout a <b>dispersing medium</b> made of another substance. Colloids are classified by the phases of the dispersed material and the medium: <b>sol, gel, emulsion, foam, and aerosol</b>.</p>
<h3>Properties of Colloids</h3>
<ul><li><b>Tyndall effect:</b> colloid particles scatter visible light, which distinguishes a colloid from a regular solution.</li><li><b>Brownian motion:</b> colloid particles move in a random, zigzag fashion.</li><li><b>Adsorption:</b> colloids have a large surface area, so they adsorb a lot.</li><li><b>Electrical charge:</b> ions adsorbed on the surface give colloid particles a charge. Together with Brownian motion, this keeps them from clumping together (coagulating).</li></ul>
<h3>Preparing Colloids</h3>
<ul><li><b>Dispersion:</b> larger pieces are broken into colloidal size</li><li><b>Condensation:</b> tiny particles clump together into clusters of colloidal size</li></ul>` },
 { title: "Modules 3–5 Quiz", quiz: [
  { q: "Matter is anything that has:", options: ["Color and shape", "Mass and volume", "Energy only", "Weight only"], answer: 1 },
  { q: "A compound is:", options: ["A physical mixture of elements", "Any substance that dissolves in water", "A chemical combination of two or more elements in a definite proportion by mass", "The simplest form of matter"], answer: 2 },
  { q: "Which type of mixture shows the Tyndall effect?", options: ["Solution", "Suspension", "Colloid", "Pure substance"], answer: 2 },
  { q: "The random, zigzag movement of colloid particles is called:", options: ["Adsorption", "Brownian motion", "Diffusion", "Condensation"], answer: 1 }
 ]},
 { title: "Module 6 – Colligative Properties of Solutions", html: `<h3>What Are Colligative Properties?</h3>
<p>Colligative (collective) properties depend only on the <b>number of solute particles</b> in a solution, not on the nature of the particles. The four colligative properties are vapor pressure, osmotic pressure, boiling point, and freezing point.</p>
<ul><li><b>Vapor pressure (Raoult’s law):</b> the vapor pressure of a solvent over a solution equals the mole fraction of the solvent times the vapor pressure of the pure solvent.</li><li><b>Osmotic pressure:</b> the pressure required to stop osmosis.</li><li><b>Boiling point:</b> the solution’s boiling point is always greater than the pure solvent’s.</li><li><b>Freezing point:</b> the solution’s freezing point is always less than the pure solvent’s.</li></ul>
<h3>Key Equations (nonelectrolytes)</h3>
<pre><code>Raoult's Law:             P1 = P1° X1
Osmotic pressure:         Π = MRT
Boiling point elevation:  ΔTb = Kb m
Freezing point lowering:  ΔTf = Kf m</code></pre>
<p>For electrolytes, multiply by the <b>van’t Hoff factor (i)</b>, which measures how much the electrolyte dissociates into ions (for example, ΔTb = i Kb m).</p>
<h3>Tonicity of Cells</h3>
<ul><li><b>Hypertonic</b> solution: higher particle concentration than the cell, so the cell shrinks</li><li><b>Hypotonic</b> solution: lower particle concentration than the cell, so the cell swells</li><li><b>Isotonic</b> solution: the same osmotic strength on both sides of the membrane</li></ul>` },
 { title: "Module 7 – Solutions", html: `<h3>What Is a Solution?</h3>
<p>A solution is a homogeneous mixture of two or more substances. It is clear, has a variable composition, does not settle, and can be separated by physical means. The <b>solute</b> is the substance dissolved and the <b>solvent</b> is the material it dissolves in. Solutions are described as dilute or concentrated by the relative amount of solute.</p>
<h3>Dissolving and Solubility</h3>
<ul><li>Dissolving involves energy changes: it is <b>endothermic</b> if more energy is absorbed than evolved, and <b>exothermic</b> if more is evolved than absorbed.</li><li><b>Solubility</b> is the maximum amount of solute that dissolves in a solvent at a specific temperature. It is affected by temperature, pressure, and the nature of the solvent.</li><li>Higher temperature usually increases the solubility of solids and liquids but decreases the solubility of gases. Higher pressure increases the solubility of a gas in a liquid.</li><li>The <b>rate of dissolving</b> is faster with greater surface area, stirring, and higher temperature.</li></ul>
<h3>Saturation</h3>
<p><b>Unsaturated:</b> holds less solute than it can dissolve. <b>Saturated:</b> no more solute will dissolve. <b>Supersaturated:</b> holds more solute than a saturated solution.</p>
<h3>Expressing Concentration</h3>
<pre><code>Percent by mass (%m/m) = mass of solute / mass of solution x 100%
Percent by volume (%v/v) = volume of solute / volume of solution x 100%
Mole fraction XA = moles of A / total moles of all components
Molarity (M) = moles of solute / liters of solution
Molality (m) = moles of solute / kilograms of solvent
Dilution: C1V1 = C2V2</code></pre>
<p>Numerical values of pH tell whether a solution is acidic or basic.</p>` },
 { title: "Modules 6–7 Quiz", quiz: [
  { q: "Colligative properties depend on:", options: ["The nature of the solute only", "The number of solute particles, not their nature", "The color of the solution", "The container used"], answer: 1 },
  { q: "Compared with the pure solvent, a solution has a:", options: ["Lower boiling point and higher freezing point", "Higher boiling point and lower freezing point", "Same boiling and freezing points", "Higher boiling and freezing points"], answer: 1 },
  { q: "Molarity is the moles of solute per:", options: ["Kilogram of solvent", "Liter of solution", "Mole of solvent", "Gram of solution"], answer: 1 },
  { q: "A solution holding more solute than a saturated solution is:", options: ["Unsaturated", "Dilute", "Supersaturated", "Isotonic"], answer: 2 }
 ]},
 { title: "Module 8 – Behavior of Gases", html: `<h3>Kinetic Molecular Theory (KMT)</h3>
<p>The KMT explains what happens at the molecular level to produce the changes we observe in gases. Its assumptions:</p>
<ul><li>Gas molecules are separated by distances much bigger than their own size, so their total volume is negligible.</li><li>They are in constant motion and collide often with one another and with the container walls without losing kinetic energy.</li><li>The molecules neither attract nor repel one another.</li></ul>
<h3>Gases, Liquids, and Solids</h3>
<p>Attractions between liquid and solid molecules are much greater than between gas molecules. Liquid molecules are close together, so a liquid has a definite volume but no specific shape. Solid particles are close together in fixed positions, giving a solid a definite volume.</p>
<h3>Diffusion and Effusion</h3>
<ul><li><b>Diffusion:</b> the gradual mixing of two gases through random particle motion</li><li><b>Effusion:</b> gas particles passing through a very small opening</li><li><b>Graham’s law:</b> at constant temperature and pressure, the rates of effusion or diffusion of two gases are inversely proportional to the square roots of their molar masses</li></ul>` },
 { title: "Module 9 – Gas Laws", html: `<h3>Standard Conditions</h3>
<p><b>STP</b> (standard temperature and pressure) is 1 atm and 273 K.</p>
<h3>The Gas Laws</h3>
<ul><li><b>Boyle’s law:</b> at constant temperature, volume varies inversely with pressure.</li><li><b>Charles’ law:</b> at constant pressure, volume varies directly with temperature.</li><li><b>Gay-Lussac’s law:</b> at constant volume, pressure is proportional to temperature.</li><li><b>Combined gas law:</b> pressure, volume, and temperature can change together.</li><li><b>Ideal gas law:</b> relates pressure, volume, and temperature to the number of moles.</li></ul>
<pre><code>Boyle:      P1V1 = P2V2
Charles:    V1T2 = V2T1        (V1/T1 = V2/T2)
Combined:   P1V1/T1 = P2V2/T2
Ideal gas:  PV = nRT</code></pre>
<p>In gas law calculations, temperature must be in kelvin.</p>` },
 { title: "Modules 8–9 Quiz", quiz: [
  { q: "According to the kinetic molecular theory, gas molecules:", options: ["Are held in fixed positions", "Are in constant motion and neither attract nor repel one another", "Always lose energy when they collide", "Take up most of the container’s volume"], answer: 1 },
  { q: "According to Graham’s law, rates of effusion are inversely proportional to the:", options: ["Temperatures of the gases", "Square roots of their molar masses", "Volumes of the containers", "Pressures of the gases"], answer: 1 },
  { q: "Boyle’s law says that at constant temperature, the volume of a gas varies:", options: ["Directly with pressure", "Inversely with pressure", "Directly with the number of moles", "Not at all"], answer: 1 },
  { q: "Which equation is the ideal gas law?", options: ["P1V1 = P2V2", "V1T2 = V2T1", "PV = nRT", "ΔTb = Kb m"], answer: 2 }
 ]},
 { title: "Module 10 – What’s Inside the Atom", html: `<h3>Early Ideas and Laws</h3>
<p>According to modern atomic theory, all elements are made of atoms, and compounds form when atoms of different elements join.</p>
<ul><li><b>Law of Conservation of Mass:</b> the total mass of reactants equals the total mass of products.</li><li><b>Law of Definite Proportions:</b> the proportion by mass of the elements in a compound is always the same.</li></ul>
<h3>Subatomic Particles</h3>
<ul><li><b>Electron:</b> negative charge</li><li><b>Proton:</b> positive charge; the number of protons is the atomic number</li><li><b>Neutron:</b> no charge</li></ul>
<p>Protons plus neutrons give the <b>mass number</b>. The difference between the numbers of protons and electrons gives the atom’s charge. <b>Isotopes</b> are atoms with the same atomic number but different mass numbers, and many are used to diagnose or treat diseases. An element’s atomic mass depends on its isotopes’ mass numbers and relative abundance.</p>
<h3>Radioactivity and the Nuclear Model</h3>
<ul><li><b>Radioactivity</b> is the spontaneous emission of radiation by a material. The three types are alpha (α), beta (β), and gamma (γ).</li><li>Radiation can be detected with dosimeters, fluorescent materials, cloud chambers, and Geiger counters. It is dangerous.</li><li><b>Half-life</b> is the time it takes half of a radioactive material to change into another material.</li><li>The alpha-gold foil experiment led to the nuclear model: a small nucleus with protons and neutrons, mostly empty space, and electrons moving around the nucleus.</li></ul>
<h3>Atomic Spectra</h3>
<p>A wave has five properties: crest, trough, wavelength, amplitude, and frequency. When heated, an atom’s electrons absorb energy and jump from the ground state to an excited state. The light released by a heated element is its <b>emission spectrum</b>, while its <b>absorption spectrum</b> shows the energy its electrons can absorb.</p>` },
 { title: "Module 11 – Atoms in the Periodic Table", html: `<h3>Development of the Periodic Table</h3>
<ul><li><b>Dobereiner:</b> grouped elements in threes (law of triads)</li><li><b>Newlands:</b> arranged elements by increasing atomic mass; every eighth element had similar properties (law of octaves)</li><li><b>Mendeleev:</b> devised the first periodic table and predicted three new elements. The periodic law says properties show a periodic pattern when elements are arranged by increasing atomic number.</li></ul>
<h3>Organization of the Table</h3>
<p>The table has 7 periods (rows) and 18 groups (columns). Four groups with notably similar members are Group IA (alkali metals), Group IIA (alkaline earth metals), Group VIIA (halogens), and Group VIIIA (noble gases). Berzelius devised the element symbols.</p>
<ul><li><b>Metals:</b> lustrous, malleable, ductile, good conductors of heat; on the left side</li><li><b>Nonmetals:</b> diverse properties; on the upper right side</li><li><b>Metalloids:</b> properties of both metals and nonmetals</li></ul>
<h3>Periodic Trends</h3>
<ul><li><b>Atomic radius:</b> increases down a group and decreases across a period</li><li><b>Ionization energy:</b> energy needed to remove an electron</li><li><b>Electron affinity:</b> energy change when an atom gains an electron</li><li><b>Electronegativity:</b> an atom’s attraction for electrons in a chemical bond</li></ul>
<p>Left to right across a period, ionization energy, electronegativity, and electron affinity increase, so atomic radius decreases. Going down a group the opposite happens.</p>
<h3>Electron Configuration</h3>
<p>Electron configuration is the distribution of electrons among an atom’s orbitals. The sublevels hold: <b>s</b> 2 electrons, <b>p</b> 6, <b>d</b> 10, and <b>f</b> 14. An energy level holds at most 2n<sup>2</sup> electrons (2, 8, 18, 32). Electrons in the highest energy level are <b>valence electrons</b>.</p>` },
 { title: "Modules 10–11 Quiz", quiz: [
  { q: "Which subatomic particle has no electrical charge?", options: ["Proton", "Electron", "Neutron", "Nucleus"], answer: 2 },
  { q: "Isotopes are atoms with the same:", options: ["Mass number but different atomic numbers", "Atomic number but different mass numbers", "Number of electrons only", "Name but different symbols"], answer: 1 },
  { q: "Who devised the first periodic table and predicted three new elements?", options: ["Dobereiner", "Newlands", "Mendeleev", "Berzelius"], answer: 2 },
  { q: "Going down a group in the periodic table, atomic radius:", options: ["Decreases", "Stays the same", "Increases", "Disappears"], answer: 2 }
 ]},
 { title: "Module 12 – Chemical Nomenclature", html: `<h3>Chemical Symbols</h3>
<p>Today’s symbols come from the ideas of Lavoisier, Dalton, and Berzelius. Berzelius’ rules: for nonmetals use the initial letter only; for metals that share an initial with another element, use the first two letters; if those are also shared, add to the initial the first consonant they do not share. Examples: S (sulfur), Si (silicon), Sn (tin, from <i>stannum</i>), Cu (copper, from <i>cuprum</i>).</p>
<h3>Chemical Formulas</h3>
<p>A chemical formula expresses the atoms in a compound using element symbols, with subscripts showing how many atoms of each. A formula can be empirical, molecular, or structural. The system for naming a compound depends on whether it is binary, ionic or covalent, ternary, or an acid or base.</p>
<h3>Naming Binary Compounds and Acids</h3>
<ul><li><b>Binary compounds</b> have two different elements. Name the cation first, then the anion with the ending “-ide.”</li><li><b>Binary acids</b> contain hydrogen and one other nonmetal and follow the pattern “hydro-(root)-ic acid”: HF is hydrofluoric acid, H<sub>2</sub>S is hydrosulfuric acid, HBr is hydrobromic acid.</li></ul>
<h3>Empirical and Molecular Formulas</h3>
<ul><li><b>Empirical formula:</b> divide each subscript of the molecular formula by the greatest common factor. The simplest whole numbers are the empirical subscripts.</li><li><b>Molecular formula:</b> find the mass of the empirical unit, work out how many empirical units are in the molecule, then write the molecular formula.</li></ul>` },
 { title: "Module 13 – Chemical Reactions", html: `<h3>Three Fundamental Laws</h3>
<ul><li><b>Law of Conservation of Mass (Lavoisier):</b> mass is neither created nor destroyed, so the number of atoms of each kind must be equal on both sides of an equation.</li><li><b>Law of Definite Proportions (Proust):</b> a compound always contains the same proportion of elements by mass. That is why you may never change subscripts when balancing.</li><li><b>Law of Multiple Proportions:</b> when two elements form a series of compounds, the masses of the second element that combine with 1 gram of the first reduce to small whole-number ratios.</li></ul>
<h3>Writing Chemical Equations</h3>
<p><b>Reactants</b> are on the left and <b>products</b> on the right. The arrow (→) means “to produce,” and the plus sign (+) means “to combine with.” Show physical states after each substance: (g) gas, (l) liquid, (s) solid, (aq) in water solution.</p>
<h3>Balancing Equations</h3>
<ol><li>Write the equation, making sure the formulas are correct.</li><li>Balance each kind of atom by placing coefficients on the left of each substance.</li><li>Check that the equation obeys the Law of Conservation of Mass.</li></ol>` },
 { title: "Module 15 – Changes That Matter Undergoes", html: `<h3>Physical and Chemical Changes</h3>
<p>Phase changes, like a solid becoming a liquid or a liquid becoming a gas, change the phase of a substance. A <b>chemical change</b> always forms a new substance. Signs of a chemical change include a change of color, evolution of a gas, and formation of a precipitate. Materials present before the reaction are the <b>reactants</b>, and those after are the <b>products</b>.</p>
<h3>Four Types of Chemical Reactions</h3>
<ul><li><b>Combination (synthesis):</b> two or more reactants form one product. A + Z → AZ</li><li><b>Decomposition:</b> one reactant forms two or more products. AZ → A + Z</li><li><b>Single replacement:</b> an element replaces another element in a compound. A + TZ → AZ + T</li><li><b>Double displacement:</b> two compounds “exchange partners.” AD + TZ → AZ + TD</li></ul>
<p><b>Neutralization</b> is a special double displacement in which an acid and a base react to form a salt and water.</p>
<h3>Chemical Changes Around Us</h3>
<p>The environment is one big chemical system with many complex and vital reactions. Many chemical changes also have technological applications that improve quality of life and are used profitably in industry.</p>` },
 { title: "Modules 12–15 Quiz", quiz: [
  { q: "When naming a binary ionic compound, the name order is:", options: ["Anion first, then cation", "Cation first, then anion ending in “-ide”", "Alphabetical order", "Metal always last"], answer: 1 },
  { q: "The Law of Conservation of Mass says that in a chemical reaction:", options: ["Mass increases", "Mass is neither created nor destroyed", "Products always weigh less", "Reactants disappear"], answer: 1 },
  { q: "Which of these is NOT a sign of a chemical change?", options: ["Change of color", "Evolution of a gas", "Formation of a precipitate", "Change of shape only"], answer: 3 },
  { q: "The reaction A + TZ → AZ + T is a:", options: ["Combination reaction", "Decomposition reaction", "Single replacement reaction", "Double displacement reaction"], answer: 2 }
 ]},
 { title: "Module 16 – Stoichiometry", html: `<h3>The Mole</h3>
<p>A mole is 6.02 × 10<sup>23</sup> particles (<b>Avogadro’s number</b>), the amount of substance in exactly 12 g of carbon-12. One mole of Mg has 6.02 × 10<sup>23</sup> atoms, one mole of H<sub>2</sub>O has 6.02 × 10<sup>23</sup> molecules, and one mole of NaCl has 6.02 × 10<sup>23</sup> ion pairs. The <b>molar mass</b> is the mass of one mole: 24 g of Mg, 18 g of H<sub>2</sub>O, 58 g of NaCl.</p>
<h3>Solving Stoichiometry Problems</h3>
<pre><code>particles  ->  x 1/6.02x10^23  ->  moles  ->  x molar mass  ->  mass
(and the reverse: divide by molar mass, multiply by 6.02x10^23)</code></pre>
<ul><li><b>Mole to particles:</b> moles × Avogadro’s number</li><li><b>Mole to mass:</b> moles × molar mass (and mass ÷ molar mass gives moles)</li><li><b>Mass to mass:</b> convert the mass of A to moles, use the mole ratio from the balanced equation to find moles of B, then convert to mass of B</li></ul>
<h3>Applications</h3>
<ul><li><b>Limiting reagent:</b> the reactant that is totally consumed. The <b>excess reagent</b> is not totally consumed.</li><li><b>Percent composition:</b> the mass of an element divided by the molar mass of the compound.</li><li><b>Empirical formula:</b> treat the percent composition as masses, convert to moles, and divide by the smallest number of moles to get the subscripts.</li></ul>` },
 { title: "Module 17 – Reaction Rates and Equilibrium", html: `<h3>Heat and Reaction Rates</h3>
<ul><li><b>Exothermic</b> reactions give off heat; <b>endothermic</b> reactions absorb heat.</li><li><b>Law of mass action:</b> the rate of a reaction is directly proportional to the concentration of the reacting system.</li><li><b>Catalysts</b> change the rate of a reaction. Positive catalysts speed it up; inhibitors (negative catalysts) slow it down. <b>Enzymes</b> are biological catalysts in the body.</li></ul>
<h3>Chemical Equilibrium</h3>
<p>Chemical equilibrium is reached when the rates of the forward and reverse reactions are equal. <b>Le Chatelier’s principle:</b> when stress is applied to a system at equilibrium, the system responds to relieve the stress. The <b>equilibrium constant (Kc)</b> is the ratio of equilibrium concentrations of products to reactants, each raised to its stoichiometric coefficient.</p>
<h3>Equilibrium in the Body</h3>
<p><b>Acidosis</b> is a condition in which blood pH falls below 7.35. <b>Alkalosis</b> is a condition in which blood pH rises above 7.45.</p>` },
 { title: "Modules 16–17 Quiz", quiz: [
  { q: "What is Avogadro’s number?", options: ["6.02 × 10²⁰", "1.60 × 10⁻¹⁹", "6.02 × 10²³", "3.00 × 10⁸"], answer: 2 },
  { q: "One mole of water (H₂O) has a mass of about:", options: ["10 g", "18 g", "6 g", "58 g"], answer: 1 },
  { q: "The limiting reagent is the reactant that is:", options: ["Not consumed at all", "Totally consumed in the reaction", "Always a gas", "Always the catalyst"], answer: 1 },
  { q: "Chemical equilibrium is reached when:", options: ["The forward and reverse reaction rates are equal", "All reactants are used up", "The temperature reaches zero", "Only the forward reaction continues"], answer: 0 }
 ]},
 { title: "Applying Science – A Sample Research Proposal", html: `<p><em>Adapted from a thesis proposal presented by Alma G. Arguelles.</em></p>
<h3>The Study</h3>
<p>“The Effect of Using With and Without Bokashi in the Growth and Yield in Radish (<i>Raphanus sativus</i>).” Radish is a nutritious root vegetable whose greens are an excellent source of vitamin C. The proposal points out that some producers use chemical (inorganic) fertilizers, which may harm consumers’ health.</p>
<h3>Bokashi</h3>
<p>Bokashi is an organic fertilizer made by fermenting organic matter. It is a rapid-working fertilizer, enhances microbial diversity, supplies nutrients to plants, enhances their photosynthetic capacity, and is environment friendly.</p>
<h3>Objectives</h3>
<ul><li><b>Growth:</b> number of leaves, width of leaves, length of leaves</li><li><b>Yield:</b> length of root, diameter of root, weight of harvested roots</li></ul>
<h3>Materials and Methods</h3>
<ul><li><b>Materials:</b> radish seeds, bokashi, triple beam balance, meter stick, foot rule, vernier caliper, thermohygrometer, calculator</li><li><b>Design:</b> a two-factor experiment analyzed with a T-test. Factor A is with bokashi and Factor B is without bokashi, and each treatment is replicated three times.</li><li><b>Steps:</b> procure and prepare materials, prepare the area and growing media, care for the plants, and harvest.</li><li><b>Data gathered:</b> days to germination, number of leaves, length and width of leaves, plant height, weight of harvested radish, and incidence of pests and diseases.</li></ul>
<p>The proposal follows the scientific method from this course: a problem, a testable question, an experiment with a comparison group, recorded measurements, and analysis.</p>` },
 { title: "Research Proposal Quiz", quiz: [
  { q: "Bokashi is an organic fertilizer made by:", options: ["Mining minerals", "Fermenting organic matter", "Burning plant waste", "Mixing chemical salts"], answer: 1 },
  { q: "Which of these is a measure of yield, not growth?", options: ["Number of leaves", "Width of leaves", "Weight of harvested roots", "Length of leaves"], answer: 2 },
  { q: "In this experiment, “with bokashi” and “without bokashi” are the:", options: ["Hypotheses", "Treatments being compared", "Conclusions", "Safety rules"], answer: 1 }
 ]}
]},
"english": { icon: "📖", title: "English", desc: "Build your communication skills and your understanding of the English language.", about: "Based on your GNED 05 chapters, this course builds the communication skills you need in school, work, and daily life. You will study the essentials and models of communication, how human needs shape the way we communicate, intercultural communication and globalization, and the varieties and registers of English.", modules: [
 { title: "Chapter 1, Lesson 1A – What Is Communication?", html: `<p><em>Lesson content is based on the GNED 05 chapters.</em></p>
<h3>What Is Communication?</h3>
<p>The word “communication” comes from the Latin <b>communis</b>, meaning “to share.” It is an essential part of life and necessary for human existence. Communication is the act of sharing information and understanding from one person to another.</p>
<h3>Communication Is a Process</h3>
<ul><li>It is sharing ideas, opinions, and information through speaking, writing, or using signs.</li><li>It is an active way of helping others understand what you mean.</li><li>It needs clear messages, confident speaking, careful listening, reading, and responding to others.</li></ul>
<h3>Communication Is Symbolic</h3>
<p>Communication uses symbols like words, gestures, writing, or touch to share meaning. These symbols help people talk about the past, explain the present, and imagine the future.</p>
<h3>Communication and Other Fields of Study</h3>
<ul><li><b>Psychologists</b> study the causes and effects of communication on people’s behavior and thinking.</li><li><b>Sociologists and anthropologists</b> study how communication works within societies and cultures.</li><li><b>Political scientists</b> study how communication influences government and politics.</li><li><b>Zoologists</b> study how animals send signals to each other.</li><li><b>In the humanities</b>, communication is often linked to performing arts and public speaking, ways of expressing ideas and emotions to an audience.</li></ul>` },
 { title: "Chapter 1, Lesson 1B – Elements and Types of Communication", html: `<h3>Elements of Communication</h3>
<ol><li><b>Sender (encoder):</b> creates a message to be sent.</li><li><b>Receiver (decoder):</b> listens, decodes the message, and responds appropriately.</li><li><b>Message:</b> the idea put into words.</li><li><b>Channel:</b> the medium the encoder uses to send the message.</li><li><b>Noise:</b> anything that interferes with the communication process.</li><li><b>Feedback:</b> the response the receiver sends back to the encoder.</li><li><b>Context:</b> how formal or personal the communication situation is.</li></ol>
<h3>Four Kinds of Noise</h3>
<ul><li><b>Physical:</b> loud noise, static sound, or poor lighting</li><li><b>Psychological:</b> the mental or emotional state of the participants</li><li><b>Semantic:</b> caused by jargon and cultural background</li><li><b>Physiological:</b> limitations of the human body and mind, such as physical health, fatigue, and mental condition</li></ul>
<h3>Types of Communication</h3>
<ol><li><b>Intrapersonal:</b> communicating with your own thoughts, spoken or written</li><li><b>Interpersonal:</b> face-to-face interactions</li><li><b>Small group:</b> every person actively participates with the other members</li><li><b>Public:</b> conveying information, ideas, or messages to a broad audience</li><li><b>Mass:</b> messages addressed to a wide audience without any personal contact</li></ol>` },
 { title: "Lesson 1 Quiz", quiz: [
  { q: "The word “communication” comes from the Latin “communis,” meaning:", options: ["To speak", "To share", "To listen", "To write"], answer: 1 },
  { q: "Which element is the response the receiver sends back to the sender?", options: ["Channel", "Noise", "Feedback", "Context"], answer: 2 },
  { q: "Noise caused by jargon and cultural background is called:", options: ["Physical noise", "Psychological noise", "Semantic noise", "Physiological noise"], answer: 2 },
  { q: "Which type of communication is communicating with your own thoughts?", options: ["Interpersonal", "Intrapersonal", "Public", "Mass"], answer: 1 }
 ]},
 { title: "Chapter 1, Lesson 2A – Communication and Human Needs", html: `<h3>Why Is Communication Important?</h3>
<p>Communication helps people connect and live better. It is a basic skill everyone needs, and people spend a lot of time communicating every day. Remember: “It’s not just how much we communicate, but also the quality of our communication that matters.”</p>
<h3>Physical Needs</h3>
<p>Communication is important for physical health. People are social beings and cannot stay healthy in isolation. Close relationships improve health, while social isolation can harm it and can lead to sickness such as heart disease.</p>
<h3>Identity Needs</h3>
<p>Communication helps us understand who we are. Our self-image is shaped by how others see and talk to us, and from childhood we build our identity based on how parents and others treat us. We use communication to show who we are and who we want to be. Our identity changes as we grow, and communication helps us build and express it.</p>
<h3>Social Needs</h3>
<p>People need others to survive and grow. Communication helps build, maintain, and strengthen relationships such as friendships, and it allows us to express our feelings freely.</p>
<h3>Practical Needs</h3>
<p>Communication helps us do daily tasks, like buying something or explaining to a doctor where it hurts. It makes tasks clear and effective, which is important for both small and big tasks.</p>` },
 { title: "Chapter 1, Lesson 2B – Linear and Transactional Models", html: `<h3>The Linear Model</h3>
<p>The oldest and simplest model of communication. The sender <b>encodes</b> (puts into words or symbols) ideas and feelings into a message. The receiver <b>decodes</b> (understands) the message. The channel is how the message is sent (spoken, written, text, and so on), and it affects how clear the message is.</p>
<h3>Linear vs. Transactional</h3>
<p><b>Linear</b> is one-way. <b>Transactional</b> is two-way, ongoing communication.</p>
<h3>Main Features of the Transactional Model</h3>
<ol><li><b>Sending and receiving happen at the same time.</b> You are both sender and receiver, like when talking with a friend.</li><li><b>People are called communicators.</b> During a video call, you and your cousin are both speaking, listening, and reacting at once.</li><li><b>Communication is fluid, not static.</b> It changes with your past experiences, current mood, and relationship.</li><li><b>Your current relationship affects how you talk.</b> With a best friend you are relaxed and joking; with a chairperson you are formal and respectful.</li><li><b>Communication is relational, not individual.</b> You build it together, like a partnership, as in a group project discussion where everyone shares ideas and adjusts to one another.</li></ol>` },
 { title: "Lesson 2 Quiz", quiz: [
  { q: "Which model of communication is one-way?", options: ["Transactional", "Linear", "Relational", "Fluid"], answer: 1 },
  { q: "In the transactional model, the people communicating are called:", options: ["Senders only", "Receivers only", "Communicators", "Channels"], answer: 2 },
  { q: "Which need is being met when communication helps us understand who we are?", options: ["Physical", "Identity", "Social", "Practical"], answer: 1 },
  { q: "Explaining to a doctor where it hurts mainly serves which need?", options: ["Social", "Identity", "Physical", "Practical"], answer: 3 }
 ]},
 { title: "Chapter 2, Part A – Intercultural Communication and Barriers", html: `<h3>Globalization</h3>
<p>Globalization is the growing closeness of the world. It is about how trade, investment, and cultural wealth move across borders more easily, turning the globe into one big “village.”</p>
<h3>Intercultural Communication</h3>
<p>The exchange of information and ideas between people from different cultures or backgrounds. It focuses on how differences in language, values, beliefs, and customs affect the way people understand each other.</p>
<h3>Intercultural Communication Barriers</h3>
<ul><li><b>Anxiety or high stress:</b> feeling nervous or uneasy with unfamiliar cultures can lead to withdrawal, misunderstandings, or defensive behavior.</li><li><b>Assuming similarity or differences:</b> believing “we’re all the same” can lead to misreading cultural norms and inappropriate expectations.</li><li><b>Ethnocentrism:</b> viewing one’s own culture as the standard or superior and judging others by that lens.</li><li><b>Stereotyping:</b> assumptions based on oversimplified or biased beliefs about a cultural group.</li><li><b>Incompatible communication code:</b> people from different cultures have different beliefs or practices, so what is normal for one may not be for another.</li><li><b>Incompatible norms and values:</b> different cultures follow different beliefs, rules, or traditions, causing confusion and disagreement.</li></ul>` },
 { title: "Chapter 2, Part B – Intercultural Understanding and Techniques", html: `<h3>Characteristics of Intercultural Understanding</h3>
<ul><li><b>Motivation:</b> the drive to engage and interact with others, and a strong desire to connect with people from diverse backgrounds. It enhances success and effectiveness in communication.</li><li><b>Tolerance for ambiguity:</b> accepting uncertainty and unpredictable situations. It helps overcome cultural and language barriers and encourages communication despite limited understanding.</li><li><b>Open-mindedness:</b> willingness to accept cultural differences, to listen actively, and to respect others’ perspectives. It creates a safe space for honest communication.</li></ul>
<h3>Communicative Techniques in Intercultural Communication</h3>
<p><b>Personal strength</b></p>
<ul><li><b>Self-concept:</b> how you see and understand yourself, including your beliefs, values, abilities, and identity</li><li><b>Self-disclosure:</b> sharing personal information, thoughts, or feelings with others</li><li><b>Self-monitoring:</b> being aware of how you present yourself and adjusting your behavior to fit the situation or people around you</li><li><b>Social relaxation:</b> feeling comfortable, at ease, and less anxious when communicating</li></ul>
<p><b>Communication skills</b></p>
<ul><li><b>Message skills:</b> sending and receiving clear, effective, and appropriate messages</li><li><b>Behavioral flexibility:</b> adjusting your actions depending on the situation or people involved</li><li><b>Interaction management:</b> knowing when and how to start, continue, or end a conversation smoothly</li><li><b>Social skills:</b> abilities that help you connect, build relationships, and communicate well</li></ul>
<p><b>Psychological adaptation</b></p>
<ul><li><b>Consideration and respect:</b> valuing others’ feelings, beliefs, and opinions</li><li><b>Honesty and truth:</b> being sincere and truthful</li><li><b>Recognizes cultural differences:</b> aware that people have different traditions and ways of thinking</li><li><b>Understands cultural identity:</b> accepts that culture shapes who a person is</li></ul>` },
 { title: "Chapter 2 Quiz", quiz: [
  { q: "Viewing one’s own culture as the standard or superior is called:", options: ["Stereotyping", "Ethnocentrism", "Open-mindedness", "Self-monitoring"], answer: 1 },
  { q: "Assumptions based on oversimplified or biased beliefs about a cultural group are:", options: ["Stereotyping", "Self-disclosure", "Motivation", "Globalization"], answer: 0 },
  { q: "Which characteristic means accepting uncertainty and unpredictable situations?", options: ["Motivation", "Open-mindedness", "Tolerance for ambiguity", "Social relaxation"], answer: 2 },
  { q: "Being aware of how you present yourself and adjusting your behavior to the situation is:", options: ["Self-concept", "Self-disclosure", "Self-monitoring", "Interaction management"], answer: 2 }
 ]},
 { title: "Chapter 3, Part A – Varieties of English", html: `<h3>Introduction</h3>
<p>Communication today is global and borderless, largely due to globalization. English serves as the world’s <b>lingua franca</b>, used in business, media, and cultural exchange. It has many varieties with different accents and pronunciations. These differences show the cultures of the people who use it and make the language richer and more flexible.</p>
<h3>1. Regional Varieties</h3>
<p>Regional varieties, also known as dialects, are forms of a language spoken in specific geographic areas. They can differ in pronunciation (accent), vocabulary (words used), and grammar or sentence structure. Examples include British English (UK), American English (USA), Australian English, and Indian English.</p>
<p>For example, American English uses <i>elevator</i>, <i>apartment</i>, and <i>center</i>, while British English uses <i>lift</i>, <i>flat</i>, and <i>centre</i>.</p>
<h3>2. Societal Varieties</h3>
<p>Societal varieties, also known as <b>sociolects</b>, are associated with particular social groups. They can be influenced by class, ethnicity, age, and gender.</p>
<ul><li><b>Upper class:</b> often uses Received Pronunciation (RP) and more formal words, like the polite and refined speech of the British aristocracy.</li><li><b>Working class:</b> uses different words and grammar from middle or upper-class speech, including informal terms like “mate” for “friend” or “granny” for “grandmother,” and casual language such as double negatives (“I ain’t doing nothing”).</li><li><b>Gender:</b> studies show women often use more polite words, soft phrases, and tag questions, while men usually speak more directly and confidently.</li><li><b>Age:</b> teenagers often use slang, while older people use words common in the past. Jobs use jargon, like “stat” in medicine, “debug” in tech, and “hashtag” or “flex” on social media.</li></ul>` },
 { title: "Chapter 3, Part B – Registers in English", html: `<h3>3. Situational Varieties (Registers)</h3>
<p>Situational varieties, or <b>registers</b>, are determined by the context in which language is used.</p>
<ul><li><b>Formal register:</b> used in official or serious contexts, such as academic writing or speeches.</li><li><b>Informal register:</b> used in casual or familiar settings, like conversations with friends or family.</li><li><b>Technical register:</b> specific to particular fields or professions, such as medical or legal jargon. Examples: court proceedings, contracts, and other legal documents; the journalistic register in news articles, feature stories, and editorials; and the literary register in novels and poems.</li></ul>
<h3>Why Registers Matter</h3>
<p>Registers show how English adapts to fit different contexts and purposes, reflecting the flexibility and richness of the language.</p>` },
 { title: "Chapter 3 Quiz", quiz: [
  { q: "Regional varieties of English can differ in:", options: ["Only spelling", "Pronunciation, vocabulary, and grammar", "Only handwriting", "Nothing at all"], answer: 1 },
  { q: "Varieties of language associated with particular social groups are called:", options: ["Registers", "Sociolects", "Channels", "Jargon"], answer: 1 },
  { q: "Which register is used in academic writing and speeches?", options: ["Informal", "Regional", "Formal", "Technical"], answer: 2 },
  { q: "Medical and legal jargon are examples of which register?", options: ["Informal", "Regional", "Formal", "Technical"], answer: 3 }
 ]}
]},
"social-sciences": { icon: "🌍", title: "Social Sciences", desc: "Learn about society, culture and human behavior.", about: "Based on GNED 02 (Ethics), this course looks at how people decide what is right and wrong. You will study philosophy and ethics, morals and moral standards, culture and relativism, Asian and Filipino values, moral character and virtue, moral decision-making, and the major ethical frameworks of Aristotle, Aquinas, Kant, and the utilitarians.", modules: [
 { title: "Lesson 1 – Ethics and Philosophy", html: `<p><em>Lesson content is based on the GNED 02 handouts.</em></p>
<h3>Ethics</h3>
<p>The word comes from the Greek <b>ethos</b>, meaning a characteristic way of doing things or a body of customs. Ethics deals with the principles that guide an action, behavior, conduct, or decision. It is a branch of philosophy and a rational way of deciding what is good for the individual or society, not just for the self.</p>
<h3>Philosophy</h3>
<p>Pythagoras first coined the word: <b>philos</b> (love) + <b>sophia</b> (wisdom) = love of wisdom. For the Greeks, “love” means passion: the search for meaning and the desire to discover. A philosopher starts from wonder, bewilderment, or curiosity, and does not simply accept prevailing information. Everything is scrutinized and questioned until a fair, rational answer is found.</p>
<p><b>Process:</b> ideas → examine → questions → locate the problem → find a rational answer or solution.</p>
<h3>Three Concepts of Love</h3>
<ul><li><b>Eros:</b> passionate desire, the “love of the body”</li><li><b>Philia:</b> fondness, appreciation, friendship, the “love of the soul”</li><li><b>Agape:</b> the highest form of love, parental and sacrificial love</li></ul>
<h3>Three Classifications of Men</h3>
<p>Lovers of pleasure, lovers of success, and lovers of wisdom.</p>
<h3>Why Philosophy Matters</h3>
<ul><li><b>In academe:</b> it develops comprehension, systematizes learning, and sharpens critical thinking.</li><li><b>In life:</b> it helps you develop your own principles to direct your life.</li></ul>
<h3>Imperatives of Ethics</h3>
<ul><li><b>Human freedom:</b> freedom is meaningless without responsibility for one’s actions.</li><li><b>Existence of God:</b> without God, humans would find no reason to do good and avoid evil.</li><li><b>Immortality of the soul:</b> without it, good deeds go unrewarded and evildoers go unpunished.</li></ul>` },
 { title: "Lesson 1 Quiz", quiz: [
  { q: "“Ethos,” the root of the word ethics, means:", options: ["A characteristic way of doing things or body of customs", "Love of wisdom", "The highest form of love", "The search for pleasure"], answer: 0 },
  { q: "Who first coined the word philosophy?", options: ["Socrates", "Pythagoras", "Aristotle", "Kant"], answer: 1 },
  { q: "Which kind of love is the highest form, linked to sacrificial love?", options: ["Eros", "Philia", "Agape", "Ethos"], answer: 2 }
 ]},
 { title: "Lesson 2 – Morals, Ethics, and Morality", html: `<h3>Morals, Ethics, and Morality</h3>
<ul><li><b>Morals</b> are an individual’s code of behavior. They may come from religion, culture, principles, or beliefs, and they may or may not be rational.</li><li><b>Ethics</b> is a rational way of deciding what is good for the individual or society, viewed from the ultimate principles known by human reason.</li><li><b>Morality</b> is a judgment attributed to a behavior that follows from a decision based on philosophical principles.</li></ul>
<h3>Ultimate vs. Immediate Causes</h3>
<p>Ethics looks at the <b>ultimate</b> cause, the root or underlying cause of a problem, not just the immediate (proximate) cause. Addressing only immediate causes is a quick fix. Addressing the ultimate cause eliminates the whole series of immediate causes back to the first one. This is called <b>root cause analysis</b>.</p>
<h3>Example: The Drug Addiction Problem</h3>
<ul><li><b>Immediate cause:</b> drugs. The quick-fix approach is to eliminate the addicts, dealers, and drug lords. The results are short term.</li><li><b>Ultimate causes:</b> peer pressure, family history of addiction, lack of family involvement, early use, low self-esteem, stress, trauma or abuse, relationship problems, and the nature of some jobs.</li><li><b>Ultimate approach:</b> eliminate the causes of addiction and rehabilitate the addicts through the correct process. If the causes are gone, no one will buy drugs even when they are in the market. It is a long process, but it is the only way.</li></ul>` },
 { title: "Lesson 2 Quiz", quiz: [
  { q: "Which of these may or may not be rational?", options: ["Ethics", "Morals", "Philosophy", "Root cause analysis"], answer: 1 },
  { q: "Ethics asks us to look at the:", options: ["Most popular cause", "Ultimate (root) cause", "Nearest cause only", "Cheapest cause to fix"], answer: 1 },
  { q: "Addressing only the immediate causes of a problem is:", options: ["A long-term solution", "A quick fix with short-term results", "Root cause analysis", "The only correct approach"], answer: 1 }
 ]},
 { title: "Lesson 3A – Moral Standards, Dilemmas, and Freedom", html: `<h3>Moral and Non-Moral Standards</h3>
<ul><li><b>Moral standards</b> deal with matters that can seriously injure or benefit human beings. Authoritative bodies do not form or change them. Communities, generations, and families build them from tradition and culture, and they are tied to special emotions (such as guilt after lying) and a special vocabulary.</li><li><b>Non-moral standards</b> are unrelated to moral considerations. Examples: dining etiquette, fashion standards, and rules in games.</li></ul>
<h3>Dilemmas</h3>
<p>A <b>dilemma</b> is a difficult situation where you must choose between two or more alternatives. A <b>moral dilemma</b> is a conflict between the moral rightness of a decision and the quality of the result it produces, or a forced choice between two good things.</p>
<ul><li><b>Personal dilemma:</b> two options, neither of which resolves the situation in an ethically acceptable way</li><li><b>Organizational dilemma:</b> a company’s values or principles conflict with a decision it must make</li><li><b>Systematic dilemma:</b> based on moral rule violations that harm others; it concerns each member’s compliance with the expected code of conduct</li></ul>
<h3>Freedom</h3>
<p>Freedom is the power or right to act, speak, or think without hindrance. In philosophy it involves free will as opposed to determinism.</p>
<ul><li><b>Kant:</b> freedom is the highest order of life and the source of all value.</li><li><b>St. Augustine:</b> humans are physically free yet bound to obey the law. There is a difference between “like to do” and “ought to do.”</li><li><b>Quito (2008):</b> no ethics is possible without freedom. Humans are responsible only for acts done freely.</li></ul>
<h3>Reason, Impartiality, and the Moral Agent</h3>
<p>Kant argued that morality is based on reason alone. Knowing the rules is not enough; people must live them. <b>Impartiality</b> means decisions are objective, not based on bias or prejudice.</p>
<p>A <b>moral agent</b> is a being capable of acting with reference to right and wrong, someone who can discern right from wrong and be held accountable. Moral agents have an enduring self with free will, understanding of the facts, and moral sentiments such as remorse and concern for others.</p>` },
 { title: "Lesson 3B – Culture and Relativism", html: `<h3>Culture</h3>
<p>Culture is the aggregate of learned beliefs, attitudes, values, norms, and customs of a society, shared and passed from generation to generation. It changes with time.</p>
<h3>Types of Culture</h3>
<ul><li><b>High culture:</b> linked with the elite, upper class</li><li><b>Cultural diversity:</b> different cultures existing alongside each other</li><li><b>Subculture:</b> culture enjoyed by a small group within society</li><li><b>Popular culture:</b> high culture made available to the masses by the media</li><li><b>Multiculturalism:</b> different ethnic groups living alongside each other</li><li><b>Global culture:</b> a feature of globalization, from migration, travel, and media</li></ul>
<h3>Why Culture Matters</h3>
<p>Culture affects our perceptions, influences our behavior (including moral behavior), shapes our personalities, and shapes our value and belief systems. Moral behavior is what one believes to be the right thing to do, and morals are the standards people follow to live cooperatively in groups.</p>
<h3>Relativism</h3>
<ul><li><b>Cultural relativism:</b> beliefs, values, and practices are viewed from the viewpoint of the culture itself. Morality depends on culture.</li><li><b>Moral relativism:</b> moral judgments are true or false only relative to a standpoint, and there is no universal or absolute set of moral principles. (“To each her own”; “Who am I to judge?”)</li><li><b>Ethical relativism:</b> an action is right or wrong depending on the moral norms of the society where it is practiced.</li></ul>
<p>Moral relativism comes in three kinds. <b>Descriptive</b> (cultural relativism): moral standards are culturally defined. <b>Meta-ethical:</b> societies make moral choices based on their own beliefs, customs, and practices. <b>Normative:</b> all societies should accept each other’s differing moral values, since there are no universal principles.</p>` },
 { title: "Lesson 3 Quiz", quiz: [
  { q: "Which of these is a non-moral standard?", options: ["Telling the truth", "Dining etiquette", "Not harming others", "Keeping promises"], answer: 1 },
  { q: "Which dilemma arises when a company’s values conflict with a decision it must make?", options: ["Personal", "Organizational", "Systematic", "Cultural"], answer: 1 },
  { q: "Which type of culture is enjoyed by a small group within society?", options: ["High culture", "Popular culture", "Subculture", "Global culture"], answer: 2 },
  { q: "The theory that an action is right or wrong depending on the moral norms of the society where it is practiced is:", options: ["Ethical relativism", "Impartiality", "Universalism", "Utilitarianism"], answer: 0 }
 ]},
 { title: "Lesson 4 – Asian Character and Filipino Values", html: `<h3>The Asian Character</h3>
<p>Asia has many ancient cultures with diverse religions and life philosophies, yet broad similarities run through the region. Asians seldom show extreme emotions and strive to appear polite and controlled. They value strong, lifelong emotional relationships, expect to care for elderly parents and be cared for in old age, and are known for being academically intelligent and competitive.</p>
<h3>Buddhism</h3>
<p>Buddhism began in South Asia around the 5th century B.C.E. with Siddhartha Gautama, the Buddha. Life is a cycle of suffering and rebirth, and enlightenment (nirvana) lets one escape it. The Buddha taught the <b>Four Noble Truths</b>:</p>
<ul><li><b>Suffering (dukkha):</b> everyone suffers in some way</li><li><b>Origin of suffering (samudāya):</b> suffering comes from desire (tanhā)</li><li><b>Cessation of suffering (nirodha):</b> it is possible to stop suffering</li><li><b>Path (magga):</b> the Middle Way, the steps to enlightenment</li></ul>
<p><b>Karma</b> is how a person’s past good or bad actions affect them in the future.</p>
<h3>Confucianism</h3>
<p>Confucius (551–479 B.C.E.) was a philosopher and teacher whose ideas shaped much of Chinese culture. Confucianism is an ethical guide to life and strong character. Its golden rule: “Do not do unto others what you would not want others to do unto you.” A person of good moral character affects the world around them through “cosmic harmony.” <b>Filial piety</b>, devotion to family, is key, since the family is the most important group for Confucian ethics. Emperor Wu Di made it the state ideology during the Han Dynasty.</p>
<h3>Filipino Positive Values</h3>
<ul><li><b>Pakikipagkapwa-tao:</b> sense of justice and fairness, concern for and empathy with others</li><li><b>Humor, flexibility, and creativity</b></li><li><b>Hard work, religiosity, hospitality</b></li><li><b>Bayanihan:</b> a close relationship with neighbors</li><li><b>Respect:</b> using “po” and “opo” with elders</li><li><b>Bravery, dignity, gratefulness, honesty, helpfulness, thriftiness</b></li><li><b>Family-oriented:</b> willing to sacrifice for loved ones</li></ul>
<h3>Filipino Negative Values</h3>
<ul><li><b>Crab mentality:</b> preventing someone from achieving something out of jealousy or envy</li><li><b>Filipino time:</b> being minutes or hours behind standard time</li><li><b>Colonial mentality:</b> preferring foreign things over our own</li><li><b>Ningas kugon:</b> great enthusiasm at the start of a project that fades away</li><li><b>Procrastination, gossiping, lack of discipline, and fatalism</b> (“come what may”)</li><li><b>Corruption:</b> one of the biggest social ills, embedded deep in the system</li></ul>` },
 { title: "Lesson 4 Quiz", quiz: [
  { q: "According to the second Noble Truth in Buddhism, suffering comes from:", options: ["Karma alone", "Desire", "Nirvana", "The emperor"], answer: 1 },
  { q: "What is the golden rule of Confucianism?", options: ["Do not do unto others what you would not want others to do unto you", "Seek pleasure and avoid pain", "Obey only the law", "Everyone is born in suffering"], answer: 0 },
  { q: "Which Filipino value is described as preventing someone from achieving something out of envy?", options: ["Bayanihan", "Ningas kugon", "Crab mentality", "Fatalism"], answer: 2 }
 ]},
 { title: "Lesson 5 – Values, Moral Character, and Virtue", html: `<h3>Values</h3>
<p>Values are deeply held beliefs that guide how people behave, make decisions, and judge what is right, important, or worthwhile. The word comes from <b>valere</b>, “to be of worth.” Examples: choosing honesty even when lying is easier, or prioritizing family over personal leisure.</p>
<h3>Moral Values (Slattengren, 2018)</h3>
<p>Moral values are principles that guide us in deciding right from wrong. Practiced consistently, they become virtues.</p>
<ul><li><b>Acceptance:</b> respecting different opinions</li><li><b>Compassion:</b> caring for those who suffer</li><li><b>Courage:</b> doing what is right despite fear</li><li><b>Equality:</b> treating everyone with equal dignity</li><li><b>Fairness:</b> giving what is deserved</li><li><b>Generosity:</b> giving time or resources</li><li><b>Honesty:</b> being truthful</li><li><b>Integrity:</b> acting consistently with your principles</li><li><b>Kindness, perseverance, politeness, respect, responsibility, and self-control</b></li></ul>
<h3>How Moral Values and Character Form</h3>
<p>Moral values develop through family, school and teachers, religion, society and culture, personal reflection and experience, emotions (empathy, guilt, compassion), and cognitive development. Moral character, the stable set of traits that guides consistent moral behavior, forms through repeated practice, role models, social expectations, reflection and self-discipline, and education and moral reasoning.</p>
<p><b>Values → Habits → Character → Virtue.</b> A virtue is a habitual good character.</p>
<h3>Cardinal and Theological Virtues</h3>
<ul><li><b>Prudence:</b> practical wisdom, knowing what to do in particular circumstances</li><li><b>Justice:</b> giving everyone their due</li><li><b>Temperance:</b> curbing the sensitive appetites</li><li><b>Fortitude:</b> staying resolute against overwhelming odds</li><li><b>Faith, Hope, and Charity</b> are the theological virtues</li></ul>
<h3>Kohlberg’s Stages of Moral Development</h3>
<ul><li><b>Level 1, Pre-conventional (self-interest):</b> Stage 1, obedience and punishment; Stage 2, individualism and exchange (“I’ll help you if you help me”)</li><li><b>Level 2, Conventional (pleasing others and following rules):</b> Stage 3, being liked or gaining approval; Stage 4, law and order</li><li><b>Level 3, Post-conventional (universal principles):</b> Stage 5, social contract and rights (unjust laws can change); Stage 6, universal ethical principles based on conscience and justice</li></ul>` },
 { title: "Lesson 5 Quiz", quiz: [
  { q: "Which sequence shows how virtue forms?", options: ["Character → Values → Habits → Virtue", "Values → Habits → Character → Virtue", "Virtue → Character → Habits → Values", "Habits → Virtue → Values → Character"], answer: 1 },
  { q: "Which of these is a theological virtue?", options: ["Prudence", "Justice", "Faith", "Temperance"], answer: 2 },
  { q: "At Kohlberg’s Stage 4 (Law and Order), what counts as “right”?", options: ["Avoiding punishment", "Being liked by others", "Obeying laws and maintaining social order", "Following universal ethical principles"], answer: 2 }
 ]},
 { title: "Lesson 6 – The Human Act and Moral Decision-Making", html: `<h3>The Human Act</h3>
<p>A human act is any action that proceeds from the deliberate and free will of a person. It is morally accountable only if it has three constituents:</p>
<ul><li><b>Knowledge:</b> the person understands what they are doing and its consequences</li><li><b>Freedom:</b> the person is not forced or threatened</li><li><b>Voluntariness:</b> the act is done with both knowledge and freedom</li></ul>
<p>Only acts done knowingly, freely, and willingly can be rewarded or punished.</p>
<h3>Feelings and Moral Decisions</h3>
<p>Emotions can inspire great good or great harm. Positive and negative emotions alike can cloud judgment if excessive, leading to biased or impulsive decisions.</p>
<ul><li><b>Kant: reason first.</b> Morality comes from rational thinking and universal moral principles (the Categorical Imperative).</li><li><b>Hume: sentiments first.</b> Moral decisions come from emotions or moral sentiments. People often react instinctively, then use reasoning to justify the choice.</li></ul>
<h3>Five Approaches to Moral Decisions</h3>
<ul><li><b>Utilitarian:</b> the greatest good for the greatest number</li><li><b>Rights:</b> respect the rights and dignity of every individual</li><li><b>Fairness/Justice:</b> treat everyone equally unless there is a morally relevant reason not to</li><li><b>Common good:</b> benefit the community and society as a whole</li><li><b>Virtue:</b> act in ways that reflect good character</li></ul>
<h3>Reason and Impartiality</h3>
<p>Reason helps us make sense of facts and decide how to act. Impartiality means decisions rest on fairness, not bias, because all persons are morally equal. For Kant, moral actions are based on reason, not happiness, since happiness differs from person to person. Animals and children act on impulse, so they are not morally responsible.</p>
<h3>The 7-Step Moral Reasoning Model (Davis, 1999)</h3>
<p>1) State the problem. 2) Check the facts. 3) Identify relevant factors. 4) List options. 5) Test options (harm test, publicity test, reversibility test). 6) Make a choice. 7) Review the decision and improve future practices.</p>
<h3>Moral Courage, Will, and Reason</h3>
<p><b>Moral courage</b> is acting on moral conviction despite risks or opposition, even alone. Unlike impulsive behavior, it requires careful reasoning. For Kant, good will is good in itself because it wills what is morally right. For St. Thomas Aquinas, reason identifies what is good and the will (the rational appetite) chooses and pursues it.</p>` },
 { title: "Lesson 6 Quiz", quiz: [
  { q: "A human act is morally accountable only if it is done with:", options: ["Knowledge, freedom, and voluntariness", "Pleasure and success", "Good intentions only", "The approval of others"], answer: 0 },
  { q: "Which approach chooses the action that produces the greatest good for the greatest number?", options: ["Rights approach", "Virtue approach", "Utilitarian approach", "Common good approach"], answer: 2 },
  { q: "In the 7-step moral reasoning model, what comes right after “Check the facts”?", options: ["Make a choice", "Identify relevant factors", "List options", "Review the decision"], answer: 1 },
  { q: "According to Hume, moral decisions first come from:", options: ["Pure reason", "Law", "Emotions or moral sentiments", "Authority"], answer: 2 }
 ]},
 { title: "Lesson 7A – Oriental Sages, Greek Thinkers, and Aquinas", html: `<h3>The Oriental Sages: Buddha, Lao Tzu, Confucius</h3>
<p>Humans originally shared unity with the ultimate reality (Summum Bonum/Brahman). When a person is born as an individual self (Atman), selfish desires appear and cause suffering, frustration, restlessness, and misery. The human task is to overcome selfish desires and return to ultimate reality through discipline, virtue, wisdom, and harmony.</p>
<h3>The Greek Triumvirate</h3>
<ul><li><b>Socrates:</b> true happiness comes from a good, examined life. “The unexamined life is not worth living.”</li><li><b>Plato:</b> the soul is imprisoned in the body, and liberation comes through meditation, self-discipline, and imitating one’s ideal form.</li><li><b>Aristotle:</b> humans are body + soul and reason + passion. Happiness (<i>eudaimonia</i>) comes from a virtuous life.</li></ul>
<h3>Aristotle’s Virtue Ethics</h3>
<ul><li><b>Telos:</b> purpose, goal, or end. The human telos is happiness through a life of reason and virtue. Instrumental ends are done for something else (studying → degree → job); intrinsic ends are done for their own sake (honesty, compassion).</li><li><b>Virtue as habit:</b> virtues develop through constant practice and deliberate choice.</li><li><b>Happiness:</b> not pleasure, but the perfection of the human person through wisdom and virtue.</li><li><b>Golden mean:</b> virtue lies between excess and deficiency (too much eating is gluttony, too little is weakness). It does not apply to intrinsically evil acts like murder.</li></ul>
<h3>St. Thomas Aquinas</h3>
<p>Aquinas combines Aristotle’s philosophy with Christian theology. Earthly happiness is incomplete, and final happiness is union with God. Humans need both virtue (from reason) and grace (from God).</p>
<p>A <b>just law</b> must be reasonable, properly promulgated, made by competent authority, and for the common good. <b>Natural law</b> says God gave all things a natural order and purpose, and humans, through reason, follow it: do good and avoid evil.</p>
<ul><li><b>Prudence:</b> right judgment, through counsel, judgment, and command</li><li><b>Temperance:</b> self-control over physical pleasures</li><li><b>Courage (fortitude):</b> moderates fear and strengthens resolve</li><li><b>Justice:</b> giving others what they are due</li></ul>
<p><b>The Seven Deadly Sins:</b> pride, greed, gluttony, lust, sloth, envy, and anger (wrath).</p>` },
 { title: "Lesson 7B – Kant: Good Will, Duty, and Rights", html: `<h3>The Good Will</h3>
<p>We cannot control the outcomes of our actions, only the motivation behind them. The only thing good without qualification is the <b>good will</b>. Courage, wealth, and health can be used for good or bad, and even happiness is good only if one is worthy of it. Moral worth means acting <b>from duty</b>, not merely in accordance with duty. A shopkeeper who treats customers fairly out of self-interest is not acting morally.</p>
<h3>The Categorical Imperative</h3>
<p>A categorical imperative commands an action that is necessary in itself, universally and unconditionally, regardless of desires or consequences. If honesty is a moral law, one must be honest even when it leads to bad outcomes. Acts are praiseworthy when done out of duty, not for expected results or personal gain.</p>
<h3>Rights</h3>
<p>A right is what is due to a person, a moral power to do or not do something. Rights come from human dignity, limit how others may act toward us, and imply duties. Morally, rights are given by God or nature; legally, they are granted and regulated by law.</p>
<ul><li><b>Essential properties (Bauzon, 2002):</b> <i>coaction</i> (the power to prevent a violation and seek redress), <i>limitation</i> (rights have boundaries), and <i>collision</i> (when rights conflict, priority goes to the more universal, graver, or better-founded right).</li><li><b>Fundamental rights (Aquinas):</b> life (the highest right), private property, marriage, and physical freedom.</li><li><b>Kinds of rights:</b> natural and acquired, public and private, positive and negative, alienable and inalienable, perfect (legally enforceable) and imperfect.</li><li><b>Limitations:</b> rights must align with natural law (no right to do evil), every right matches a duty, rights may be limited to preserve social order, and human limitations apply.</li><li><b>Moral rights of creators:</b> attribution, integrity, and protection against derogatory treatment of their work.</li></ul>` },
 { title: "Lesson 7C – Utilitarianism", html: `<h3>What Is Utilitarianism?</h3>
<p>Utilitarianism was founded by Jeremy Bentham and John Stuart Mill. An action is right if it promotes happiness and wrong if it produces unhappiness, where happiness means pleasure and the absence of pain. It counts the happiness of everyone affected, not just the person acting.</p>
<p>It focuses on <b>consequences</b>, the opposite of Kant’s duty ethics: the agent’s motive does not decide morality, the results do. It differs from egoism (pursuing only self-interest) and from deontological ethics (duties independent of outcomes).</p>
<h3>Two Types</h3>
<ul><li><b>Act utilitarianism:</b> choose the action that gives the greatest happiness in each situation</li><li><b>Rule utilitarianism:</b> follow rules that generally produce the most happiness</li></ul>
<h3>Why Businesses Favor It</h3>
<p>It matches cost-benefit analysis, accepts that not everyone benefits (it looks at net utility), fits win-lose business realities, and is flexible across timeframes and financial or non-financial factors. Managers often prioritize shareholder goals but still weigh employees and the community.</p>` },
 { title: "Lesson 7 Quiz", quiz: [
  { q: "In Aristotle’s ethics, “telos” means:", options: ["Pleasure", "Purpose, goal, or end", "Law", "Emotion"], answer: 1 },
  { q: "According to the principle of moderation, virtue lies:", options: ["In excess", "In deficiency", "Between excess and deficiency", "In avoiding all pleasure"], answer: 2 },
  { q: "According to Kant, an act has moral worth when it is done:", options: ["For personal gain", "Because of expected results", "From duty, not merely in accordance with duty", "Because others approve"], answer: 2 },
  { q: "Utilitarianism judges an action mainly by its:", options: ["Motive", "Consequences", "Tradition", "Legality"], answer: 1 }
 ]}
]}
};

// Number of modules completed in a course (saved by the course pages)
function getProgress(slug) {
    let n = 0;
    try { n = parseInt(localStorage.getItem("cvsu-learn-" + slug)) || 0; } catch (e) {}
    return Math.min(n, COURSES[slug].modules.length);
}
