/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Course, Lesson, QuizQuestion, StudyGroup, Badge, StudentProfile } from "../types";
const API_URL = import.meta.env.VITE_API_URL;

// FIXED CODE FOR mockData.ts (Line 9 se 17 tak change karein):
export const initialStudentProfile: StudentProfile = {
  name: "New Learner",
  email: "guest@bytepath.com",
  streakDays: 0,
  points: 0,
  completedQuizzes: 0,
  avatarUrl: "https://api.dicebear.com/7.x/bottts/svg?seed=BytePath",
  currentLessonId: "py-1",
  currentCourseId: "python-fundamentals"
};

// Real and Updated Courses List
export const coursesList: Course[] = [
  {
    id: "python-fundamentals",
    title: "Python Fundamentals",
    description: "The definitive starting point for modern developers. Master syntax, data structures, and automation logic.",
    badgeIcon: "Terminal",
    level: "Beginner",
    popular: true,
    totalLessons: 5,
    enrolledStudents: "14k+",
    enrolledCount: 14000,
    progressPercent: 40,
    status: "active"
  }
];

// Expanded and Structured Lessons List (Python + JavaScript mapped to courseId)
export const lessonsList: Lesson[] = [
  /* --- PYTHON COURSE LESSONS --- */
  /* --- MODULE 1: FUNDAMENTALS --- */
{
  id: "py-1",
  courseId: "python-fundamentals",
  number: "Lesson 1",
  title: "Introduction to Variables",
  conceptIntro: "Think of a variable as a labeled storage box inside your computer's memory. In programming, variables hold information that can change.",
  creatingVariablesIntro: "Python is dynamically typed. This means you do not need to explicitly declare the type of data before creating it. Just use the assignment operator (=).",
  exampleCode: `# Storing information\nuser_age = 21\nplatform_name = "CodeSeekho"\n\nprint(user_age)\nprint(platform_name)`,
  exampleOutput: `21\nCodeSeekho`,
  proTip: "Variable names cannot start with a number and must be completely case-sensitive. 'Score' and 'score' are two entirely unique entities!",
  previousLessonId: null,
  nextLessonId: "py-2"
},
{
  id: "py-2",
  courseId: "python-fundamentals",
  number: "Lesson 2",
  title: "Data Types Mastery",
  conceptIntro: "Every value in Python belongs to a standard classification category, enabling the interpreter to know what calculations are possible.",
  creatingVariablesIntro: "The fundamental types include Integers (int), Floats (decimals), Strings (text wrapped in quotes), and Booleans (True or False).",
  exampleCode: `score = 100          # int\naccuracy = 94.5      # float\nusername = "Zain"    # str\nis_passed = True     # bool\n\nprint(type(accuracy))`,
  exampleOutput: `<class 'float'>`,
  proTip: "You can cast types explicitly! Wrapping an integer inside str(5) converts it instantly to raw text for string operations.",
  previousLessonId: "py-1",
  nextLessonId: "py-3"
},
{
  id: "py-3",
  courseId: "python-fundamentals",
  number: "Lesson 3",
  title: "Strings & String Methods",
  conceptIntro: "Strings are sequences of characters used to represent text. Python provides many built-in methods to manipulate them easily.",
  creatingVariablesIntro: "Common string methods include .upper(), .lower(), .strip(), .replace(), and slicing using [start:end] notation.",
  exampleCode: `name = "  Python Coder  "\n\nprint(name.strip())\nprint(name.upper())\nprint(name.strip().replace("Coder", "Master"))\nprint(name.strip()[0:6])`,
  exampleOutput: `Python Coder\n  PYTHON CODER  \nPython Master\nPython`,
  proTip: "Strings are immutable in Python — methods like .upper() return a NEW string, they don't change the original variable unless you reassign it.",
  previousLessonId: "py-2",
  nextLessonId: "py-4"
},
{
  id: "py-4",
  courseId: "python-fundamentals",
  number: "Lesson 4",
  title: "Basic Input/Output",
  conceptIntro: "Programs often need to interact with users. Python's input() function reads data typed by a user, while print() displays output.",
  creatingVariablesIntro: "input() always returns a string, even if the user types a number — so you often need to convert it using int() or float().",
  exampleCode: `# Simulating user input\nage_input = "25"  # normally: input("Enter your age: ")\nage = int(age_input)\n\nprint("You are", age, "years old.")\nprint(f"Next year you'll be {age + 1}.")`,
  exampleOutput: `You are 25 years old.\nNext year you'll be 26.`,
  proTip: "f-strings (f\"...\") are the modern, cleanest way to insert variables directly into printed text — much easier than using commas or + signs.",
  previousLessonId: "py-3",
  nextLessonId: "py-5"
},
{
  id: "py-5",
  courseId: "python-fundamentals",
  number: "Lesson 5",
  title: "Operators (Arithmetic, Comparison, Logical)",
  conceptIntro: "Operators let you perform calculations, compare values, and combine conditions. They are the building blocks of decision-making logic.",
  creatingVariablesIntro: "Arithmetic: + - * / % **. Comparison: == != > < >= <=. Logical: and, or, not — used to combine multiple conditions.",
  exampleCode: `age = 20\nhas_id = True\n\ncan_enter = age >= 18 and has_id\nprint(can_enter)\n\nremainder = 17 % 5\nprint(remainder)`,
  exampleOutput: `True\n2`,
  proTip: "The % (modulo) operator returns the REMAINDER of a division — it's the classic trick for checking if a number is even or odd.",
  previousLessonId: "py-4",
  nextLessonId: "py-6"
},
{
  id: "py-6",
  courseId: "python-fundamentals",
  number: "Lesson 6",
  title: "Control Flow Logic",
  conceptIntro: "Control flow defines the path your program takes during execution. Conditionals allow your software to make smart runtime decisions.",
  creatingVariablesIntro: "Use keywords (if, elif, else) evaluated against boolean operators, structuring block execution via strict space layouts.",
  exampleCode: `score = 85\n\nif score >= 90:\n    print("Grade: A")\nelif score >= 80:\n    print("Grade: B")\nelse:\n    print("Keep Practicing!")`,
  exampleOutput: "Grade: B",
  proTip: "Python depends 100% on strict structural indentation instead of curly braces to segment logical branches. Be consistent!",
  previousLessonId: "py-5",
  nextLessonId: "py-7"
},
/* --- MODULE 2: LOOPS & COLLECTIONS --- */
{
  id: "py-7",
  courseId: "python-fundamentals",
  number: "Lesson 7",
  title: "for Loops",
  conceptIntro: "Loops let you repeat a block of code multiple times without writing it over and over. The 'for' loop is used to iterate over a sequence.",
  creatingVariablesIntro: "A for loop typically works with range() to repeat a set number of times, or directly over items in a list, string, or other iterable.",
  exampleCode: `for i in range(5):\n    print(i)\n\nfor letter in "Hi":\n    print(letter)`,
  exampleOutput: `0\n1\n2\n3\n4\nH\ni`,
  proTip: "range(5) generates numbers 0 through 4 — it stops BEFORE the number you give it, not including it.",
  previousLessonId: "py-6",
  nextLessonId: "py-8"
},
{
  id: "py-8",
  courseId: "python-fundamentals",
  number: "Lesson 8",
  title: "while Loops",
  conceptIntro: "A while loop repeats a block of code as long as a given condition remains True. It's useful when you don't know exactly how many times to loop.",
  creatingVariablesIntro: "Always ensure the condition eventually becomes False, otherwise the loop will run forever — this is called an infinite loop.",
  exampleCode: `count = 0\n\nwhile count < 3:\n    print("Counting:", count)\n    count += 1\n\nprint("Done!")`,
  exampleOutput: `Counting: 0\nCounting: 1\nCounting: 2\nDone!`,
  proTip: "count += 1 is shorthand for count = count + 1. Forgetting to update your loop variable is the #1 cause of infinite loops!",
  previousLessonId: "py-7",
  nextLessonId: "py-9"
},
{
  id: "py-9",
  courseId: "python-fundamentals",
  number: "Lesson 9",
  title: "Lists — Basics",
  conceptIntro: "A list is an ordered collection that can hold multiple values in a single variable. Lists are one of Python's most commonly used data structures.",
  creatingVariablesIntro: "Lists are created using square brackets []. You can access items using their index, starting from 0.",
  exampleCode: `fruits = ["apple", "banana", "cherry"]\n\nprint(fruits[0])\nprint(fruits[2])\nprint(len(fruits))`,
  exampleOutput: `apple\ncherry\n3`,
  proTip: "Negative indexing works too! fruits[-1] gives you the LAST item in the list without needing to know its length.",
  previousLessonId: "py-8",
  nextLessonId: "py-10"
},
{
  id: "py-10",
  courseId: "python-fundamentals",
  number: "Lesson 10",
  title: "List Methods & Slicing",
  conceptIntro: "Lists come with built-in methods to add, remove, and rearrange items. Slicing lets you extract a portion of a list.",
  creatingVariablesIntro: "Common methods: .append() adds an item, .remove() deletes a specific value, .sort() orders the list. Slicing uses [start:end].",
  exampleCode: `numbers = [5, 3, 8, 1]\nnumbers.append(9)\nnumbers.sort()\n\nprint(numbers)\nprint(numbers[1:3])`,
  exampleOutput: `[1, 3, 5, 8, 9]\n[3, 5]`,
  proTip: ".sort() modifies the list in place and returns None — don't write numbers = numbers.sort(), it will erase your list!",
  previousLessonId: "py-9",
  nextLessonId: "py-11"
},
{
  id: "py-11",
  courseId: "python-fundamentals",
  number: "Lesson 11",
  title: "Tuples & Sets",
  conceptIntro: "Tuples are like lists but immutable (cannot be changed after creation). Sets store unique, unordered values with no duplicates.",
  creatingVariablesIntro: "Tuples use parentheses (): coordinates = (10, 20). Sets use curly braces {}: unique_items = {1, 2, 3}.",
  exampleCode: `coordinates = (10, 20)\nprint(coordinates[0])\n\nnumbers = {1, 2, 2, 3, 3, 3}\nprint(numbers)`,
  exampleOutput: `10\n{1, 2, 3}`,
  proTip: "Sets automatically remove duplicates — a great trick for quickly finding unique values in a list: set(my_list).",
  previousLessonId: "py-10",
  nextLessonId: "py-12"
},
{
  id: "py-12",
  courseId: "python-fundamentals",
  number: "Lesson 12",
  title: "Dictionaries",
  conceptIntro: "A dictionary stores data as key-value pairs, allowing you to look up values instantly using a unique key instead of a numeric index.",
  creatingVariablesIntro: "Dictionaries use curly braces {} with key: value pairs. Access values using square brackets with the key name.",
  exampleCode: `student = {"name": "Ayesha", "age": 21, "course": "Python"}\n\nprint(student["name"])\nstudent["age"] = 22\nprint(student)`,
  exampleOutput: `Ayesha\n{'name': 'Ayesha', 'age': 22, 'course': 'Python'}`,
  proTip: "Use .get('key') instead of ['key'] when you're unsure if a key exists — it returns None instead of crashing with an error.",
  previousLessonId: "py-11",
  nextLessonId: null
},
/* --- MODULE 3: FUNCTIONS & REUSABILITY --- */
{
  id: "py-13",
  courseId: "python-fundamentals",
  number: "Lesson 13",
  title: "Defining Functions",
  conceptIntro: "Functions are cleanly packaged blocks of logic designed to solve repetitive steps, making code reusable and organized.",
  creatingVariablesIntro: "Define a function using the 'def' keyword followed by a name and parentheses. Call it later by writing its name with ().",
  exampleCode: `def send_welcome(name):\n    return "Welcome to CodeSeekho, " + name\n\nmessage = send_welcome("Ayesha")\nprint(message)`,
  exampleOutput: "Welcome to CodeSeekho, Ayesha",
  proTip: "Keep functions targeted! A single function should do exactly one job cleanly to avoid confusing, tangled code.",
  previousLessonId: "py-12",
  nextLessonId: "py-14"
},
{
  id: "py-14",
  courseId: "python-fundamentals",
  number: "Lesson 14",
  title: "Function Arguments & Return Values",
  conceptIntro: "Functions can accept multiple inputs (arguments) and send back a result using the 'return' keyword.",
  creatingVariablesIntro: "You can also set default values for arguments, so the function still works even if the caller doesn't provide that value.",
  exampleCode: `def calculate_total(price, tax=0.1):\n    return price + (price * tax)\n\nprint(calculate_total(100))\nprint(calculate_total(100, 0.2))`,
  exampleOutput: `110.00000000000001\n120.0`,
  proTip: "Without a 'return' statement, a function automatically returns None — a common source of confusing bugs for beginners.",
  previousLessonId: "py-13",
  nextLessonId: "py-15"
},
{
  id: "py-15",
  courseId: "python-fundamentals",
  number: "Lesson 15",
  title: "*args and **kwargs",
  conceptIntro: "Sometimes you don't know how many arguments a function will receive. *args and **kwargs let functions accept a flexible number of inputs.",
  creatingVariablesIntro: "*args collects extra positional arguments into a tuple. **kwargs collects extra keyword arguments into a dictionary.",
  exampleCode: `def add_all(*args):\n    return sum(args)\n\nprint(add_all(1, 2, 3, 4))\n\ndef show_info(**kwargs):\n    print(kwargs)\n\nshow_info(name="Ali", age=22)`,
  exampleOutput: `10\n{'name': 'Ali', 'age': 22}`,
  proTip: "The names 'args' and 'kwargs' are just convention — the important part is the * and ** symbols before them.",
  previousLessonId: "py-14",
  nextLessonId: "py-16"
},
{
  id: "py-16",
  courseId: "python-fundamentals",
  number: "Lesson 16",
  title: "Lambda Functions",
  conceptIntro: "A lambda function is a small, anonymous function defined in a single line, useful for short, throwaway operations.",
  creatingVariablesIntro: "Syntax: lambda arguments: expression. Lambdas are often used with functions like sorted() or map() as quick inline logic.",
  exampleCode: `square = lambda x: x * x\nprint(square(5))\n\nnumbers = [3, 1, 4, 1, 5]\nsorted_nums = sorted(numbers, key=lambda x: -x)\nprint(sorted_nums)`,
  exampleOutput: `25\n[5, 4, 3, 1, 1]`,
  proTip: "Lambdas can only contain a single expression — no multiple lines or statements like if/else blocks with multiple lines.",
  previousLessonId: "py-15",
  nextLessonId: "py-17"
},
{
  id: "py-17",
  courseId: "python-fundamentals",
  number: "Lesson 17",
  title: "Recursion Basics",
  conceptIntro: "Recursion is when a function calls itself to solve a smaller version of the same problem, eventually reaching a stopping condition.",
  creatingVariablesIntro: "Every recursive function needs a 'base case' to stop the recursion, otherwise it will call itself forever and crash.",
  exampleCode: `def factorial(n):\n    if n == 1:\n        return 1\n    return n * factorial(n - 1)\n\nprint(factorial(5))`,
  exampleOutput: `120`,
  proTip: "Always design the base case FIRST when writing recursive functions — it's the safety net that stops infinite calls.",
  previousLessonId: "py-16",
  nextLessonId: null
},
/* --- MODULE 4: INTERMEDIATE CONCEPTS --- */
{
  id: "py-18",
  courseId: "python-fundamentals",
  number: "Lesson 18",
  title: "List Comprehensions",
  conceptIntro: "List comprehensions provide a concise way to create lists based on existing sequences, replacing longer for-loop code with a single readable line.",
  creatingVariablesIntro: "Syntax: [expression for item in iterable if condition]. The optional 'if' filters which items get included.",
  exampleCode: `numbers = [1, 2, 3, 4, 5]\n\nsquares = [n * n for n in numbers]\nprint(squares)\n\nevens = [n for n in numbers if n % 2 == 0]\nprint(evens)`,
  exampleOutput: `[1, 4, 9, 16, 25]\n[2, 4]`,
  proTip: "List comprehensions are often faster and more Pythonic than writing an equivalent for loop with .append() calls.",
  previousLessonId: "py-17",
  nextLessonId: "py-19"
},
{
  id: "py-19",
  courseId: "python-fundamentals",
  number: "Lesson 19",
  title: "Exception Handling",
  conceptIntro: "Errors can crash your program unexpectedly. Exception handling lets you catch and manage errors gracefully instead of letting the program stop.",
  creatingVariablesIntro: "Use try/except blocks: code inside 'try' is attempted, and if it fails, the matching 'except' block runs instead of crashing.",
  exampleCode: `try:\n    result = 10 / 0\nexcept ZeroDivisionError:\n    print("Cannot divide by zero!")\nfinally:\n    print("Execution finished.")`,
  exampleOutput: `Cannot divide by zero!\nExecution finished.`,
  proTip: "The 'finally' block always runs, whether an error occurred or not — perfect for cleanup tasks like closing files.",
  previousLessonId: "py-18",
  nextLessonId: "py-20"
},
{
  id: "py-20",
  courseId: "python-fundamentals",
  number: "Lesson 20",
  title: "File Handling",
  conceptIntro: "Python lets you read from and write to files on your computer, enabling programs to save and retrieve data beyond a single run.",
  creatingVariablesIntro: "Use open() with a mode: 'w' to write, 'r' to read, 'a' to append. The 'with' statement automatically closes the file safely.",
  exampleCode: `with open("notes.txt", "w") as file:\n    file.write("Hello, Python!")\n\nwith open("notes.txt", "r") as file:\n    content = file.read()\n    print(content)`,
  exampleOutput: `Hello, Python!`,
  proTip: "Always use 'with open(...) as file' instead of manually calling open() and close() — it prevents file corruption if an error occurs.",
  previousLessonId: "py-19",
  nextLessonId: "py-21"
},
{
  id: "py-21",
  courseId: "python-fundamentals",
  number: "Lesson 21",
  title: "Modules & Imports",
  conceptIntro: "Modules are files containing reusable Python code. Python's standard library provides many built-in modules for common tasks.",
  creatingVariablesIntro: "Use 'import module_name' to bring in a module, or 'from module_name import specific_function' to import just one piece.",
  exampleCode: `import math\n\nprint(math.sqrt(16))\nprint(math.pi)\n\nfrom random import randint\nprint(randint(1, 10))`,
  exampleOutput: `4.0\n3.141592653589793\n(a random number between 1 and 10)`,
  proTip: "You can create your own modules too! Any .py file can be imported into another file using its filename (without .py).",
  previousLessonId: "py-20",
  nextLessonId: "py-22"
},
{
  id: "py-22",
  courseId: "python-fundamentals",
  number: "Lesson 22",
  title: "Working with JSON",
  conceptIntro: "JSON (JavaScript Object Notation) is a widely-used format for storing and exchanging data, especially with APIs and web services.",
  creatingVariablesIntro: "Python's built-in 'json' module converts between JSON strings and Python dictionaries using json.dumps() and json.loads().",
  exampleCode: `import json\n\ndata = {"name": "Ayesha", "age": 21}\njson_string = json.dumps(data)\nprint(json_string)\n\nparsed = json.loads(json_string)\nprint(parsed["name"])`,
  exampleOutput: `{"name": "Ayesha", "age": 21}\nAyesha`,
  proTip: "json.dumps() converts Python objects TO a JSON string; json.loads() converts a JSON string BACK to a Python object. Easy to remember: 'dump' out, 'load' in.",
  previousLessonId: "py-21",
  nextLessonId: null
},
/* --- MODULE 5: OBJECT-ORIENTED PROGRAMMING --- */
{
  id: "py-23",
  courseId: "python-fundamentals",
  number: "Lesson 23",
  title: "Introduction to OOP (Classes & Objects)",
  conceptIntro: "Object-Oriented Programming organizes code around 'objects' that bundle data and behavior together, modeling real-world entities in your programs.",
  creatingVariablesIntro: "A class is a blueprint for creating objects. Use the 'class' keyword, then create instances (objects) from that blueprint.",
  exampleCode: `class Dog:\n    pass\n\nmy_dog = Dog()\nmy_dog.name = "Buddy"\n\nprint(my_dog.name)\nprint(type(my_dog))`,
  exampleOutput: `Buddy\n<class '__main__.Dog'>`,
  proTip: "Class names conventionally use PascalCase (like 'Dog', 'StudentProfile') while variables use snake_case (like 'my_dog').",
  previousLessonId: "py-22",
  nextLessonId: "py-24"
},
{
  id: "py-24",
  courseId: "python-fundamentals",
  number: "Lesson 24",
  title: "__init__ and Instance Attributes",
  conceptIntro: "The __init__ method runs automatically when a new object is created, letting you set up initial data (attributes) for that specific object.",
  creatingVariablesIntro: "Every method inside a class takes 'self' as its first parameter, referring to the specific object calling that method.",
  exampleCode: `class Dog:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\nmy_dog = Dog("Buddy", 3)\nprint(my_dog.name, my_dog.age)`,
  exampleOutput: `Buddy 3`,
  proTip: "'self' isn't a Python keyword — it's just a strong convention. You could technically name it anything, but never do that in real code!",
  previousLessonId: "py-23",
  nextLessonId: "py-25"
},
{
  id: "py-25",
  courseId: "python-fundamentals",
  number: "Lesson 25",
  title: "Methods & Inheritance",
  conceptIntro: "Methods are functions defined inside a class that describe an object's behavior. Inheritance lets a new class reuse and extend an existing class.",
  creatingVariablesIntro: "A child class inherits attributes and methods from a parent class by writing class Child(Parent):, and can add or override behavior.",
  exampleCode: `class Animal:\n    def speak(self):\n        return "Some sound"\n\nclass Cat(Animal):\n    def speak(self):\n        return "Meow"\n\nmy_cat = Cat()\nprint(my_cat.speak())`,
  exampleOutput: `Meow`,
  proTip: "Overriding a parent method (like 'speak' here) lets each child class customize behavior while still sharing the parent's structure.",
  previousLessonId: "py-24",
  nextLessonId: "py-26"
},
{
  id: "py-26",
  courseId: "python-fundamentals",
  number: "Lesson 26",
  title: "Polymorphism & Encapsulation",
  conceptIntro: "Polymorphism lets different classes respond to the same method call in their own way. Encapsulation restricts direct access to certain data.",
  creatingVariablesIntro: "A single underscore (_variable) signals 'internal use only' by convention. Double underscore (__variable) triggers name mangling for stronger privacy.",
  exampleCode: `class BankAccount:\n    def __init__(self, balance):\n        self.__balance = balance\n\n    def get_balance(self):\n        return self.__balance\n\naccount = BankAccount(500)\nprint(account.get_balance())`,
  exampleOutput: `500`,
  proTip: "Python doesn't enforce true 'private' variables like some languages — the double underscore is a strong hint, not an unbreakable lock.",
  previousLessonId: "py-25",
  nextLessonId: "py-27"
},
{
  id: "py-27",
  courseId: "python-fundamentals",
  number: "Lesson 27",
  title: "Magic/Dunder Methods",
  conceptIntro: "Dunder (double underscore) methods let your custom objects work with Python's built-in functions and operators, like print() or len().",
  creatingVariablesIntro: "__str__ controls how an object appears when printed. __len__ lets len() work on your object. There are many more for operators like +.",
  exampleCode: `class Book:\n    def __init__(self, title):\n        self.title = title\n\n    def __str__(self):\n        return f"Book: {self.title}"\n\nmy_book = Book("Python 101")\nprint(my_book)`,
  exampleOutput: `Book: Python 101`,
  proTip: "Without a __str__ method, printing an object shows an ugly memory address like <__main__.Book object at 0x...> instead of readable text.",
  previousLessonId: "py-26",
  nextLessonId: null
},
/* --- MODULE 6: ADVANCED PYTHON --- */
{
  id: "py-28",
  courseId: "python-fundamentals",
  number: "Lesson 28",
  title: "Decorators",
  conceptIntro: "A decorator is a function that wraps another function to add extra behavior without modifying the original function's code.",
  creatingVariablesIntro: "Use the @decorator_name syntax right above a function definition. The decorator receives the function as an argument and returns a modified version.",
  exampleCode: `def shout(func):\n    def wrapper():\n        result = func()\n        return result.upper()\n    return wrapper\n\n@shout\ndef greet():\n    return "hello"\n\nprint(greet())`,
  exampleOutput: `HELLO`,
  proTip: "Decorators are widely used in real frameworks — Flask uses @app.route() to turn regular functions into web page handlers!",
  previousLessonId: "py-27",
  nextLessonId: "py-29"
},
{
  id: "py-29",
  courseId: "python-fundamentals",
  number: "Lesson 29",
  title: "Generators & Iterators",
  conceptIntro: "Generators produce values one at a time using 'yield', saving memory by not storing the entire sequence at once — ideal for large data.",
  creatingVariablesIntro: "A generator function uses 'yield' instead of 'return'. Each call to next() resumes the function right where it left off.",
  exampleCode: `def count_up_to(limit):\n    count = 1\n    while count <= limit:\n        yield count\n        count += 1\n\nfor num in count_up_to(3):\n    print(num)`,
  exampleOutput: `1\n2\n3`,
  proTip: "Unlike a list, a generator doesn't hold all values in memory at once — it computes each value only when requested, saving huge amounts of memory.",
  previousLessonId: "py-28",
  nextLessonId: "py-30"
},
{
  id: "py-30",
  courseId: "python-fundamentals",
  number: "Lesson 30",
  title: "Closures & Scope",
  conceptIntro: "A closure is a function that remembers variables from its enclosing scope, even after that outer function has finished executing.",
  creatingVariablesIntro: "Use 'nonlocal' to modify a variable from an enclosing (but not global) scope, and 'global' to modify a truly global variable from inside a function.",
  exampleCode: `def make_counter():\n    count = 0\n    def increment():\n        nonlocal count\n        count += 1\n        return count\n    return increment\n\ncounter = make_counter()\nprint(counter())\nprint(counter())`,
  exampleOutput: `1\n2`,
  proTip: "Closures are the foundation behind decorators — understanding them deeply will make advanced Python patterns much clearer.",
  previousLessonId: "py-29",
  nextLessonId: "py-31"
},
{
  id: "py-31",
  courseId: "python-fundamentals",
  number: "Lesson 31",
  title: "Regular Expressions (Regex)",
  conceptIntro: "Regular expressions let you search, match, and manipulate text using powerful pattern-matching rules, essential for validating and extracting data.",
  creatingVariablesIntro: "Python's 're' module provides functions like re.search(), re.findall(), and re.match() to work with patterns.",
  exampleCode: `import re\n\ntext = "Contact us at support@codeseekho.com"\nmatch = re.search(r"[\\w.-]+@[\\w.-]+", text)\n\nif match:\n    print(match.group())`,
  exampleOutput: `support@codeseekho.com`,
  proTip: "The 'r' before a regex pattern string (like r\"...\") creates a 'raw string', preventing Python from misinterpreting backslashes.",
  previousLessonId: "py-30",
  nextLessonId: "py-32"
},
{
  id: "py-32",
  courseId: "python-fundamentals",
  number: "Lesson 32",
  title: "Final Capstone Project",
  conceptIntro: "Consolidate everything you've learned — variables, loops, functions, OOP, and error handling — by building a complete, working mini-application.",
  creatingVariablesIntro: "Build a simple Contact Book system using a class to store contacts, with methods to add, view, and search entries safely using exception handling.",
  exampleCode: `class ContactBook:\n    def __init__(self):\n        self.contacts = {}\n\n    def add_contact(self, name, phone):\n        self.contacts[name] = phone\n\n    def find_contact(self, name):\n        try:\n            return self.contacts[name]\n        except KeyError:\n            return "Contact not found."\n\nbook = ContactBook()\nbook.add_contact("Ayesha", "0300-1234567")\nprint(book.find_contact("Ayesha"))\nprint(book.find_contact("Ali"))`,
  exampleOutput: `0300-1234567\nContact not found.`,
  proTip: "Congratulations on reaching the capstone! Real-world projects combine exactly these building blocks — classes, dictionaries, and error handling working together.",
  previousLessonId: "py-31",
  nextLessonId: null
},
];

// Expanded Multi-Question Quiz Matrix mapped to specific lesson ids
export const quizQuestionsList: QuizQuestion[] = [
 /* --- QUIZ: py-1 (Introduction to Variables) --- */
{
  id: "q-py1-1", lessonId: "py-1", number: 1, total: 5, difficulty: "Beginner",
  question: "Which of these is a valid Python variable name?",
  options: ["2nd_variable", "_my_variable", "my-variable", "my$variable"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Variables can start with a letter or underscore.",
  explanationError: "Incorrect. Variables cannot start with digits or contain hyphens/symbols like $.",
  hint: "Letters or underscores first — no special symbols allowed."
},
{
  id: "q-py1-2", lessonId: "py-1", number: 2, total: 5, difficulty: "Beginner",
  question: "What symbol is used to assign a value to a variable in Python?",
  options: ["==", "=>", "=", "::"],
  correctAnswerIndex: 2,
  explanationSuccess: "Correct! A single = sign assigns a value.",
  explanationError: "Incorrect. == is used for comparison, not assignment.",
  hint: "Think of a single character, not a comparison operator."
},
{
  id: "q-py1-3", lessonId: "py-1", number: 3, total: 5, difficulty: "Beginner",
  question: "Are 'Score' and 'score' treated as the same variable in Python?",
  options: ["Yes, Python ignores case", "No, Python is case-sensitive", "Only inside functions", "Only if declared with 'let'"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Python is case-sensitive, so these are two different variables.",
  explanationError: "Incorrect. Python treats uppercase and lowercase differently.",
  hint: "Think about capitalization mattering."
},
{
  id: "q-py1-4", lessonId: "py-1", number: 4, total: 5, difficulty: "Beginner",
  question: "What will `print(user_age)` do if user_age = 21?",
  options: ["Prints 'user_age'", "Prints 21", "Throws an error", "Prints nothing"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! It prints the value stored in the variable.",
  explanationError: "Incorrect. print() outputs the variable's stored value, not its name.",
  hint: "print() shows the value, not the label."
},
{
  id: "q-py1-5", lessonId: "py-1", number: 5, total: 5, difficulty: "Intermediate",
  question: "Do you need to declare a variable's type before assigning a value in Python?",
  options: ["Yes, always", "No, Python is dynamically typed", "Only for numbers", "Only for strings"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Python infers the type automatically at runtime.",
  explanationError: "Incorrect. Unlike some languages, Python does not require explicit type declarations.",
  hint: "Recall the term 'dynamically typed' from the lesson."
},

/* --- QUIZ: py-2 (Data Types Mastery) --- */
{
  id: "q-py2-1", lessonId: "py-2", number: 1, total: 5, difficulty: "Beginner",
  question: "What data type is the value 94.5?",
  options: ["int", "float", "str", "bool"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Decimal numbers are floats.",
  explanationError: "Incorrect. Numbers with decimal points are floats, not integers.",
  hint: "Look for the decimal point."
},
{
  id: "q-py2-2", lessonId: "py-2", number: 2, total: 5, difficulty: "Beginner",
  question: "Which function checks the data type of a variable?",
  options: ["typeof()", "type()", "datatype()", "check()"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! type() reveals a variable's data type.",
  explanationError: "Incorrect. typeof() is JavaScript syntax, not Python.",
  hint: "It's a short, simple built-in function name."
},
{
  id: "q-py2-3", lessonId: "py-2", number: 3, total: 5, difficulty: "Beginner",
  question: "What will str(5) return?",
  options: ["5 (as an integer)", "'5' (as text)", "An error", "5.0"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! str() converts values into text/string form.",
  explanationError: "Incorrect. str() explicitly converts the value into a string type.",
  hint: "Think about what 'str' stands for."
},
{
  id: "q-py2-4", lessonId: "py-2", number: 4, total: 5, difficulty: "Beginner",
  question: "Which of these is a boolean value?",
  options: ["'True'", "True", "1.0", "\"yes\""],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! True (without quotes) is a boolean.",
  explanationError: "Incorrect. 'True' in quotes is a string, not a boolean.",
  hint: "Booleans are not wrapped in quotes."
},
{
  id: "q-py2-5", lessonId: "py-2", number: 5, total: 5, difficulty: "Intermediate",
  question: "What is the data type of the result of 10 / 2 in Python 3?",
  options: ["int", "float", "str", "bool"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Division (/) always returns a float in Python 3, even if divisible evenly.",
  explanationError: "Incorrect. The / operator always produces a float result.",
  hint: "Regular division always returns decimals in Python 3."
},

/* --- QUIZ: py-3 (Strings & String Methods) --- */
{
  id: "q-py3-1", lessonId: "py-3", number: 1, total: 5, difficulty: "Beginner",
  question: "Which method removes leading/trailing whitespace from a string?",
  options: [".trim()", ".strip()", ".clean()", ".remove()"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! .strip() removes whitespace from both ends.",
  explanationError: "Incorrect. .trim() is JavaScript syntax; Python uses .strip().",
  hint: "Python's version of 'trim' has a different name."
},
{
  id: "q-py3-2", lessonId: "py-3", number: 2, total: 5, difficulty: "Beginner",
  question: "What does 'hello'.upper() return?",
  options: ["'hello'", "'HELLO'", "'Hello'", "An error"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! .upper() converts all characters to uppercase.",
  explanationError: "Incorrect. .upper() capitalizes every letter in the string.",
  hint: "Think about what 'upper' means for letters."
},
{
  id: "q-py3-3", lessonId: "py-3", number: 3, total: 5, difficulty: "Intermediate",
  question: "What does \"Python\"[0:3] return?",
  options: ["'Pyt'", "'yth'", "'Pytho'", "'Python'"],
  correctAnswerIndex: 0,
  explanationSuccess: "Correct! Slicing [0:3] grabs characters from index 0 up to (not including) index 3.",
  explanationError: "Incorrect. The end index in slicing is exclusive.",
  hint: "Remember: the end number in slicing is not included."
},
{
  id: "q-py3-4", lessonId: "py-3", number: 4, total: 5, difficulty: "Beginner",
  question: "Are strings mutable in Python (can you change them in place)?",
  options: ["Yes", "No", "Only with .upper()", "Only single characters"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Strings are immutable — methods return new strings instead of modifying the original.",
  explanationError: "Incorrect. Once created, a string's characters cannot be changed directly.",
  hint: "Recall the Pro Tip about string methods returning NEW strings."
},
{
  id: "q-py3-5", lessonId: "py-3", number: 5, total: 5, difficulty: "Intermediate",
  question: "What does 'CodeSeekho'.replace('Seekho', 'Master') return?",
  options: ["'CodeSeekho'", "'CodeMaster'", "'Master'", "An error"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! .replace() swaps the given substring with the new one.",
  explanationError: "Incorrect. .replace(old, new) substitutes occurrences of 'old' with 'new'.",
  hint: "The method replaces one substring with another."
},

/* --- QUIZ: py-4 (Basic Input/Output) --- */
{
  id: "q-py4-1", lessonId: "py-4", number: 1, total: 5, difficulty: "Beginner",
  question: "What data type does input() always return?",
  options: ["int", "float", "str", "bool"],
  correctAnswerIndex: 2,
  explanationSuccess: "Correct! input() always returns a string, even if the user types numbers.",
  explanationError: "Incorrect. Regardless of what's typed, input() returns text (str).",
  hint: "Even numbers typed by a user come back as text."
},
{
  id: "q-py4-2", lessonId: "py-4", number: 2, total: 5, difficulty: "Beginner",
  question: "How do you convert a string '25' into an integer?",
  options: ["str('25')", "int('25')", "float('25')", "convert('25')"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! int() converts a numeric string into an integer.",
  explanationError: "Incorrect. int() is the correct conversion function here.",
  hint: "Use the function named after the target type."
},
{
  id: "q-py4-3", lessonId: "py-4", number: 3, total: 5, difficulty: "Beginner",
  question: "What prefix is used before a string to create an f-string?",
  options: ["s", "f", "r", "b"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! f\"...\" creates a formatted string.",
  explanationError: "Incorrect. The 'f' prefix enables variable interpolation.",
  hint: "It stands for 'formatted'."
},
{
  id: "q-py4-4", lessonId: "py-4", number: 4, total: 5, difficulty: "Intermediate",
  question: "What will f\"Next year you'll be {age + 1}\" do if age = 25?",
  options: ["Prints the raw text with {age + 1}", "Prints 'Next year you'll be 26'", "Throws an error", "Prints 'age + 1'"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! f-strings evaluate expressions inside {} and insert the result.",
  explanationError: "Incorrect. The expression inside {} is calculated and inserted into the string.",
  hint: "f-strings calculate what's inside the curly braces."
},
{
  id: "q-py4-5", lessonId: "py-4", number: 5, total: 5, difficulty: "Beginner",
  question: "Which function is used to display output to the user?",
  options: ["display()", "output()", "print()", "show()"],
  correctAnswerIndex: 2,
  explanationSuccess: "Correct! print() is Python's standard output function.",
  explanationError: "Incorrect. print() is the built-in function for displaying output.",
  hint: "It's the most commonly used function in this entire course so far!"
},

/* --- QUIZ: py-5 (Operators) --- */
{
  id: "q-py5-1", lessonId: "py-5", number: 1, total: 5, difficulty: "Beginner",
  question: "What does the % operator do?",
  options: ["Divides two numbers", "Returns the remainder of division", "Multiplies two numbers", "Raises to a power"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! % returns the remainder after division.",
  explanationError: "Incorrect. % is the modulo operator, giving the remainder.",
  hint: "Think about what's 'left over' after dividing."
},
{
  id: "q-py5-2", lessonId: "py-5", number: 2, total: 5, difficulty: "Beginner",
  question: "What does 2 ** 3 evaluate to?",
  options: ["6", "8", "5", "9"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! ** is the exponent operator: 2 raised to the power of 3 = 8.",
  explanationError: "Incorrect. ** means 'to the power of', not multiplication.",
  hint: "It's not multiplication — it's exponentiation."
},
{
  id: "q-py5-3", lessonId: "py-5", number: 3, total: 5, difficulty: "Beginner",
  question: "Which operator checks if two values are equal?",
  options: ["=", "==", "!=", "==="],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! == compares values for equality.",
  explanationError: "Incorrect. A single = is for assignment, not comparison.",
  hint: "You need TWO of the same symbol."
},
{
  id: "q-py5-4", lessonId: "py-5", number: 4, total: 5, difficulty: "Intermediate",
  question: "What will (age >= 18 and has_id) return if age = 20 and has_id = False?",
  options: ["True", "False", "None", "An error"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! 'and' requires BOTH conditions to be True — since has_id is False, the whole expression is False.",
  explanationError: "Incorrect. With 'and', if even one condition is False, the result is False.",
  hint: "'and' needs both sides to be True to succeed."
},
{
  id: "q-py5-5", lessonId: "py-5", number: 5, total: 5, difficulty: "Beginner",
  question: "What does 17 % 5 evaluate to?",
  options: ["3", "2", "12", "3.4"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! 17 divided by 5 leaves a remainder of 2.",
  explanationError: "Incorrect. 5 goes into 17 three times (15), leaving a remainder of 2.",
  hint: "17 - (5 × 3) = ?"
},

/* --- QUIZ: py-6 (Control Flow Logic) --- */
{
  id: "q-py6-1", lessonId: "py-6", number: 1, total: 5, difficulty: "Beginner",
  question: "Which keyword checks an additional condition after an initial 'if' fails?",
  options: ["else if", "elseif", "elif", "otherwise"],
  correctAnswerIndex: 2,
  explanationSuccess: "Correct! Python uses 'elif' as a contraction of 'else if'.",
  explanationError: "Incorrect. Python's keyword is specifically 'elif', not 'else if' or 'elseif'.",
  hint: "It's a short, unique Python-only keyword."
},
{
  id: "q-py6-2", lessonId: "py-6", number: 2, total: 5, difficulty: "Beginner",
  question: "What structural elements does Python use to define code blocks?",
  options: ["Curly braces {}", "Indentation (whitespace)", "Semicolons ;", "Parentheses ()"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Python relies on consistent indentation instead of braces.",
  explanationError: "Incorrect. Unlike many languages, Python uses whitespace/indentation to define blocks.",
  hint: "Think about spacing and alignment, not symbols."
},
{
  id: "q-py6-3", lessonId: "py-6", number: 3, total: 5, difficulty: "Intermediate",
  question: "If score = 85, what will the following print?\nif score >= 90:\n  print('A')\nelif score >= 80:\n  print('B')\nelse:\n  print('C')",
  options: ["A", "B", "C", "Nothing"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! 85 is not >= 90, but it IS >= 80, so 'B' is printed.",
  explanationError: "Incorrect. Trace through each condition in order — 85 satisfies the second condition.",
  hint: "Check each condition top to bottom until one is True."
},
{
  id: "q-py6-4", lessonId: "py-6", number: 4, total: 5, difficulty: "Beginner",
  question: "Is the 'else' block mandatory when using if/elif?",
  options: ["Yes, always required", "No, it's optional", "Only in loops", "Only with elif"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! else is optional — you can use if/elif without it.",
  explanationError: "Incorrect. else is not required; it just handles the 'none of the above' case.",
  hint: "Think about whether every conditional chain NEEDS a fallback."
},
{
  id: "q-py6-5", lessonId: "py-6", number: 5, total: 5, difficulty: "Intermediate",
  question: "What happens if you mix tabs and spaces inconsistently in Python code blocks?",
  options: ["Nothing, Python ignores it", "It runs slower", "It raises an IndentationError", "It auto-corrects"],
  correctAnswerIndex: 2,
  explanationSuccess: "Correct! Python is strict about indentation consistency and will throw an IndentationError.",
  explanationError: "Incorrect. Inconsistent indentation causes Python to fail with an error, not silently continue.",
  hint: "Recall the Pro Tip: Python demands strict, consistent indentation."
},
/* --- QUIZ: py-7 (for Loops) --- */
{
  id: "q-py7-1", lessonId: "py-7", number: 1, total: 5, difficulty: "Beginner",
  question: "What does range(5) generate?",
  options: ["1 to 5", "0 to 4", "0 to 5", "1 to 4"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! range(5) produces 0, 1, 2, 3, 4 — stopping before 5.",
  explanationError: "Incorrect. range() stops BEFORE the given number.",
  hint: "The end number is never included."
},
{
  id: "q-py7-2", lessonId: "py-7", number: 2, total: 5, difficulty: "Beginner",
  question: "Can a for loop iterate directly over a string?",
  options: ["Yes", "No", "Only with range()", "Only with lists"],
  correctAnswerIndex: 0,
  explanationSuccess: "Correct! Strings are iterable — a for loop can go character by character.",
  explanationError: "Incorrect. Strings are iterable sequences in Python, just like lists.",
  hint: "Recall the example: 'for letter in \"Hi\":'"
},
{
  id: "q-py7-3", lessonId: "py-7", number: 3, total: 5, difficulty: "Intermediate",
  question: "What will `for i in range(2, 6): print(i)` output?",
  options: ["2 3 4 5", "2 3 4 5 6", "0 1 2 3 4 5", "3 4 5 6"],
  correctAnswerIndex: 0,
  explanationSuccess: "Correct! range(2, 6) starts at 2 and stops before 6.",
  explanationError: "Incorrect. range(start, stop) begins at start and excludes stop.",
  hint: "Two arguments in range() define a start and an end point."
},
{
  id: "q-py7-4", lessonId: "py-7", number: 4, total: 5, difficulty: "Beginner",
  question: "What is the purpose of a for loop?",
  options: ["To define a function", "To repeat code for each item in a sequence", "To store data", "To handle errors"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! for loops iterate through sequences, executing code for each item.",
  explanationError: "Incorrect. That describes a different concept — loops are about repetition.",
  hint: "Think 'repeat for every item'."
},
{
  id: "q-py7-5", lessonId: "py-7", number: 5, total: 5, difficulty: "Intermediate",
  question: "How many times will `for i in range(3):` execute its block?",
  options: ["2 times", "3 times", "4 times", "0 times"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! range(3) gives 0, 1, 2 — exactly 3 iterations.",
  explanationError: "Incorrect. range(3) produces exactly 3 values: 0, 1, 2.",
  hint: "Count the numbers range(3) actually produces."
},

/* --- QUIZ: py-8 (while Loops) --- */
{
  id: "q-py8-1", lessonId: "py-8", number: 1, total: 5, difficulty: "Beginner",
  question: "When does a while loop stop running?",
  options: ["After 10 iterations", "When its condition becomes False", "When it reaches range()", "Never"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! while loops run only as long as their condition stays True.",
  explanationError: "Incorrect. while loops depend entirely on the condition becoming False to stop.",
  hint: "It's tied directly to the condition, not a fixed count."
},
{
  id: "q-py8-2", lessonId: "py-8", number: 2, total: 5, difficulty: "Beginner",
  question: "What does count += 1 mean?",
  options: ["count = 1", "count = count + 1", "count == 1", "count -= 1"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! += is shorthand for adding to the existing value.",
  explanationError: "Incorrect. += adds to the current value; it doesn't reset it.",
  hint: "It's a shortcut for incrementing a variable."
},
{
  id: "q-py8-3", lessonId: "py-8", number: 3, total: 5, difficulty: "Intermediate",
  question: "What happens if you forget to update the loop variable inside a while loop?",
  options: ["The loop runs once", "The loop becomes infinite", "Python throws a syntax error", "The loop skips entirely"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! If the condition never becomes False, the loop runs forever.",
  explanationError: "Incorrect. Forgetting to update the variable is the classic cause of infinite loops.",
  hint: "Recall the Pro Tip about the #1 cause of infinite loops."
},
{
  id: "q-py8-4", lessonId: "py-8", number: 4, total: 5, difficulty: "Beginner",
  question: "Which loop is best when you don't know exactly how many times to repeat?",
  options: ["for loop", "while loop", "Both are equal", "Neither"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! while loops are ideal when the number of repetitions depends on a condition.",
  explanationError: "Incorrect. for loops are best for known counts; while loops handle unknown durations.",
  hint: "Think about condition-based repetition vs fixed counts."
},
{
  id: "q-py8-5", lessonId: "py-8", number: 5, total: 5, difficulty: "Intermediate",
  question: "What will this print?\ncount = 0\nwhile count < 2:\n  print(count)\n  count += 1",
  options: ["0 1", "0 1 2", "1 2", "Infinite loop"],
  correctAnswerIndex: 0,
  explanationSuccess: "Correct! The loop runs while count < 2, printing 0 then 1, then stops.",
  explanationError: "Incorrect. Trace through: count starts at 0, prints, increments, checks condition again.",
  hint: "The loop stops as soon as count reaches 2."
},

/* --- QUIZ: py-9 (Lists — Basics) --- */
{
  id: "q-py9-1", lessonId: "py-9", number: 1, total: 5, difficulty: "Beginner",
  question: "What symbol is used to create a list in Python?",
  options: ["{}", "()", "[]", "<>"],
  correctAnswerIndex: 2,
  explanationSuccess: "Correct! Square brackets [] create a list.",
  explanationError: "Incorrect. {} creates dictionaries/sets, () creates tuples.",
  hint: "Think of square brackets, not curly or round."
},
{
  id: "q-py9-2", lessonId: "py-9", number: 2, total: 5, difficulty: "Beginner",
  question: "What index does the first item in a list have?",
  options: ["1", "0", "-1", "It depends"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Python lists are zero-indexed.",
  explanationError: "Incorrect. Indexing starts at 0, not 1.",
  hint: "Python counts starting from zero."
},
{
  id: "q-py9-3", lessonId: "py-9", number: 3, total: 5, difficulty: "Beginner",
  question: "What does len(fruits) return if fruits = [\"apple\", \"banana\", \"cherry\"]?",
  options: ["2", "3", "4", "An error"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! len() returns the total number of items in the list.",
  explanationError: "Incorrect. There are 3 items in the list, so len() returns 3.",
  hint: "Count the items inside the brackets."
},
{
  id: "q-py9-4", lessonId: "py-9", number: 4, total: 5, difficulty: "Intermediate",
  question: "What does fruits[-1] return?",
  options: ["The first item", "The last item", "An error", "An empty list"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Negative indexing counts from the end — -1 is the last item.",
  explanationError: "Incorrect. Negative indices count backward from the end of the list.",
  hint: "Recall the Pro Tip about negative indexing."
},
{
  id: "q-py9-5", lessonId: "py-9", number: 5, total: 5, difficulty: "Beginner",
  question: "Can a list hold different data types together (e.g., strings and numbers)?",
  options: ["Yes", "No", "Only numbers", "Only strings"],
  correctAnswerIndex: 0,
  explanationSuccess: "Correct! Python lists can mix different data types freely.",
  explanationError: "Incorrect. Unlike some languages, Python lists are flexible with mixed types.",
  hint: "Python lists are very flexible in what they can store."
},

/* --- QUIZ: py-10 (List Methods & Slicing) --- */
{
  id: "q-py10-1", lessonId: "py-10", number: 1, total: 5, difficulty: "Beginner",
  question: "Which method adds an item to the end of a list?",
  options: [".add()", ".append()", ".insert()", ".push()"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! .append() adds a single item to the end of a list.",
  explanationError: "Incorrect. .append() is Python's method for this; .push() is JavaScript syntax.",
  hint: "It's a commonly used method with a distinct name."
},
{
  id: "q-py10-2", lessonId: "py-10", number: 2, total: 5, difficulty: "Intermediate",
  question: "What does numbers[1:3] return if numbers = [1, 3, 5, 8, 9]?",
  options: ["[3, 5]", "[1, 3, 5]", "[5, 8]", "[3, 5, 8]"],
  correctAnswerIndex: 0,
  explanationSuccess: "Correct! Slicing [1:3] grabs index 1 and 2, excluding index 3.",
  explanationError: "Incorrect. The slice end index is exclusive — only indices 1 and 2 are included.",
  hint: "Remember: the second number in slicing is not included."
},
{
  id: "q-py10-3", lessonId: "py-10", number: 3, total: 5, difficulty: "Intermediate",
  question: "What does .sort() return when called on a list?",
  options: ["A new sorted list", "None (modifies in place)", "The original list unsorted", "An error"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! .sort() modifies the list directly and returns None.",
  explanationError: "Incorrect. This is a common trap — .sort() does NOT return the sorted list.",
  hint: "Recall the Pro Tip warning about overwriting your list with None."
},
{
  id: "q-py10-4", lessonId: "py-10", number: 4, total: 5, difficulty: "Beginner",
  question: "Which method removes a specific value from a list?",
  options: [".delete()", ".remove()", ".pop()", ".clear()"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! .remove() deletes the first occurrence of a specified value.",
  explanationError: "Incorrect. .remove() targets a value directly; .pop() removes by index.",
  hint: "Think about removing a specific value, not a position."
},
{
  id: "q-py10-5", lessonId: "py-10", number: 5, total: 5, difficulty: "Beginner",
  question: "What will [10, 20, 30, 40][:2] return?",
  options: ["[10, 20]", "[20, 30]", "[30, 40]", "[10, 20, 30]"],
  correctAnswerIndex: 0,
  explanationSuccess: "Correct! Leaving the start blank defaults to index 0, so [:2] grabs the first two items.",
  explanationError: "Incorrect. An empty start index means 'from the beginning'.",
  hint: "An empty slice start means start from index 0."
},

/* --- QUIZ: py-11 (Tuples & Sets) --- */
{
  id: "q-py11-1", lessonId: "py-11", number: 1, total: 5, difficulty: "Beginner",
  question: "What symbol is typically used to create a tuple?",
  options: ["[]", "{}", "()", "<>"],
  correctAnswerIndex: 2,
  explanationSuccess: "Correct! Tuples use parentheses ().",
  explanationError: "Incorrect. () creates tuples; [] creates lists.",
  hint: "Round brackets, not square or curly."
},
{
  id: "q-py11-2", lessonId: "py-11", number: 2, total: 5, difficulty: "Beginner",
  question: "Can you change a value inside a tuple after creating it?",
  options: ["Yes, anytime", "No, tuples are immutable", "Only with .append()", "Only numbers can change"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Tuples are immutable — once created, their values cannot change.",
  explanationError: "Incorrect. Unlike lists, tuples cannot be modified after creation.",
  hint: "Recall the key difference between tuples and lists."
},
{
  id: "q-py11-3", lessonId: "py-11", number: 3, total: 5, difficulty: "Beginner",
  question: "What does a set automatically do with duplicate values?",
  options: ["Keeps all duplicates", "Removes duplicates", "Throws an error", "Converts them to strings"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Sets only store unique values, automatically discarding duplicates.",
  explanationError: "Incorrect. A defining feature of sets is that they eliminate duplicate entries.",
  hint: "Sets are known for storing only unique items."
},
{
  id: "q-py11-4", lessonId: "py-11", number: 4, total: 5, difficulty: "Intermediate",
  question: "What will {1, 2, 2, 3, 3, 3} evaluate to?",
  options: ["{1, 2, 2, 3, 3, 3}", "{1, 2, 3}", "[1, 2, 3]", "An error"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Sets automatically remove duplicate entries, leaving only unique values.",
  explanationError: "Incorrect. The set collapses all duplicates down to unique values only.",
  hint: "Remember — sets never store duplicate values."
},
{
  id: "q-py11-5", lessonId: "py-11", number: 5, total: 5, difficulty: "Intermediate",
  question: "Are sets ordered (do items maintain a specific sequence)?",
  options: ["Yes, always", "No, sets are unordered", "Only with sort()", "Only small sets"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Sets do not guarantee any particular order of elements.",
  explanationError: "Incorrect. Unlike lists and tuples, sets are unordered collections.",
  hint: "Recall the lesson description: 'unique, unordered values'."
},

/* --- QUIZ: py-12 (Dictionaries) --- */
{
  id: "q-py12-1", lessonId: "py-12", number: 1, total: 5, difficulty: "Beginner",
  question: "How does a dictionary store data?",
  options: ["As ordered indexes", "As key-value pairs", "As unique values only", "As nested lists"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Dictionaries store data as key-value pairs.",
  explanationError: "Incorrect. The defining feature of dictionaries is the key-value structure.",
  hint: "Think about looking something up by a unique label."
},
{
  id: "q-py12-2", lessonId: "py-12", number: 2, total: 5, difficulty: "Beginner",
  question: "How do you access the value for the key 'name' in student = {\"name\": \"Ayesha\"}?",
  options: ["student.name", "student['name']", "student(name)", "student->name"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Use square brackets with the key name to access dictionary values.",
  explanationError: "Incorrect. Python dictionaries use square bracket syntax with the key.",
  hint: "It's similar to list indexing but uses a key instead of a number."
},
{
  id: "q-py12-3", lessonId: "py-12", number: 3, total: 5, difficulty: "Intermediate",
  question: "What happens if you access a key that doesn't exist using square brackets?",
  options: ["Returns None", "Returns an empty string", "Raises a KeyError", "Returns 0"],
  correctAnswerIndex: 2,
  explanationSuccess: "Correct! Accessing a missing key with [] raises a KeyError.",
  explanationError: "Incorrect. Square bracket access crashes with KeyError if the key is missing.",
  hint: "This is exactly why .get() is recommended for safety."
},
{
  id: "q-py12-4", lessonId: "py-12", number: 4, total: 5, difficulty: "Intermediate",
  question: "What is the safer way to access a dictionary key that might not exist?",
  options: ["Using []", "Using .get()", "Using .find()", "Using .fetch()"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! .get() returns None instead of crashing when a key is missing.",
  explanationError: "Incorrect. Recall the Pro Tip recommending .get() for safety.",
  hint: "Recall the Pro Tip from this lesson."
},
{
  id: "q-py12-5", lessonId: "py-12", number: 5, total: 5, difficulty: "Beginner",
  question: "Can you update a dictionary's value after creation?",
  options: ["No, dictionaries are immutable", "Yes, by reassigning the key", "Only by deleting and recreating", "Only with .update()"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! You can update a value by assigning a new value to its key, like student['age'] = 22.",
  explanationError: "Incorrect. Dictionaries are mutable — you can freely update their values.",
  hint: "Recall the example where student['age'] was changed to 22."
},
/* --- QUIZ: py-13 (Defining Functions) --- */
{
  id: "q-py13-1", lessonId: "py-13", number: 1, total: 5, difficulty: "Beginner",
  question: "Which keyword is used to define a function in Python?",
  options: ["function", "def", "func", "define"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! 'def' is Python's keyword for defining functions.",
  explanationError: "Incorrect. Python specifically uses 'def', not 'function' or 'func'.",
  hint: "It's a short, 3-letter keyword."
},
{
  id: "q-py13-2", lessonId: "py-13", number: 2, total: 5, difficulty: "Beginner",
  question: "How do you call a function named greet that takes no arguments?",
  options: ["greet", "call greet()", "greet()", "run(greet)"],
  correctAnswerIndex: 2,
  explanationSuccess: "Correct! Adding () after the function name calls/executes it.",
  explanationError: "Incorrect. Writing just the name without () only references the function, it doesn't run it.",
  hint: "You need parentheses to actually execute a function."
},
{
  id: "q-py13-3", lessonId: "py-13", number: 3, total: 5, difficulty: "Intermediate",
  question: "In `def send_welcome(name):`, what is 'name' called?",
  options: ["A return value", "A parameter", "A keyword", "A method"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! 'name' is a parameter — a placeholder for data passed into the function.",
  explanationError: "Incorrect. Values listed inside the parentheses of a function definition are called parameters.",
  hint: "Think about what goes inside the parentheses when defining a function."
},
{
  id: "q-py13-4", lessonId: "py-13", number: 4, total: 5, difficulty: "Beginner",
  question: "Why should functions be kept small and focused on one task?",
  options: ["Python requires it", "To make code reusable and easy to understand", "To make code run faster", "It's optional and has no benefit"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Focused functions are easier to read, test, and reuse.",
  explanationError: "Incorrect. This is a best practice for maintainability, not a language requirement.",
  hint: "Recall the Pro Tip about avoiding tangled code."
},
{
  id: "q-py13-5", lessonId: "py-13", number: 5, total: 5, difficulty: "Beginner",
  question: "What does the 'return' keyword do inside a function?",
  options: ["Prints a value", "Sends a value back to the caller", "Stops the whole program", "Deletes the function"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! 'return' sends a result back to wherever the function was called.",
  explanationError: "Incorrect. return is different from print — it sends data back to be used elsewhere.",
  hint: "It's how a function 'gives back' a result."
},

/* --- QUIZ: py-14 (Function Arguments & Return Values) --- */
{
  id: "q-py14-1", lessonId: "py-14", number: 1, total: 5, difficulty: "Beginner",
  question: "What happens if a function has no 'return' statement?",
  options: ["It returns 0", "It returns an empty string", "It returns None", "It throws an error"],
  correctAnswerIndex: 2,
  explanationSuccess: "Correct! Functions without an explicit return automatically return None.",
  explanationError: "Incorrect. Python doesn't throw an error — it just returns None by default.",
  hint: "Recall the Pro Tip about a common source of confusing bugs."
},
{
  id: "q-py14-2", lessonId: "py-14", number: 2, total: 5, difficulty: "Intermediate",
  question: "In `def calculate_total(price, tax=0.1):`, what is tax=0.1?",
  options: ["A required argument", "A default argument value", "A return value", "A syntax error"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! tax=0.1 sets a default value used if the caller doesn't provide one.",
  explanationError: "Incorrect. This syntax defines a default fallback value for the parameter.",
  hint: "It allows the function to work even without that argument being passed."
},
{
  id: "q-py14-3", lessonId: "py-14", number: 3, total: 5, difficulty: "Intermediate",
  question: "What will calculate_total(100) return if tax defaults to 0.1?",
  options: ["100", "110.0", "10", "An error, since tax is missing"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Since tax isn't provided, it uses the default 0.1: 100 + (100 * 0.1) = 110.",
  explanationError: "Incorrect. The default value 0.1 is used automatically since none was passed.",
  hint: "Use the default tax rate in your calculation."
},
{
  id: "q-py14-4", lessonId: "py-14", number: 4, total: 5, difficulty: "Beginner",
  question: "Can a function accept more than one argument?",
  options: ["No, only one", "Yes, multiple arguments are allowed", "Only two maximum", "Only if using *args"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Functions can accept as many parameters as needed, separated by commas.",
  explanationError: "Incorrect. Python functions can have multiple parameters.",
  hint: "Think about functions with several comma-separated parameters."
},
{
  id: "q-py14-5", lessonId: "py-14", number: 5, total: 5, difficulty: "Beginner",
  question: "What is the difference between 'print' and 'return' inside a function?",
  options: ["They are identical", "print displays output, return sends a value back for later use", "return displays output, print sends it back", "Neither does anything useful"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! print() just shows text on screen, while return actually passes data back to be used elsewhere.",
  explanationError: "Incorrect. These serve very different purposes — one displays, the other passes data back.",
  hint: "One is for showing, one is for handing back a usable value."
},

/* --- QUIZ: py-15 (*args and **kwargs) --- */
{
  id: "q-py15-1", lessonId: "py-15", number: 1, total: 5, difficulty: "Intermediate",
  question: "What data type does *args collect its values into?",
  options: ["List", "Dictionary", "Tuple", "Set"],
  correctAnswerIndex: 2,
  explanationSuccess: "Correct! *args gathers extra positional arguments into a tuple.",
  explanationError: "Incorrect. *args specifically creates a tuple, not a list or dictionary.",
  hint: "Think of an immutable ordered collection."
},
{
  id: "q-py15-2", lessonId: "py-15", number: 2, total: 5, difficulty: "Intermediate",
  question: "What data type does **kwargs collect its values into?",
  options: ["List", "Dictionary", "Tuple", "Set"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! **kwargs collects keyword arguments into a dictionary of key-value pairs.",
  explanationError: "Incorrect. **kwargs specifically builds a dictionary.",
  hint: "It maps names to values, just like a key-value structure."
},
{
  id: "q-py15-3", lessonId: "py-15", number: 3, total: 5, difficulty: "Beginner",
  question: "What symbol precedes *args in a function definition?",
  options: ["No symbol needed", "A single asterisk (*)", "A double asterisk (**)", "A hash (#)"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! A single * marks *args for variable positional arguments.",
  explanationError: "Incorrect. *args uses one asterisk; **kwargs uses two.",
  hint: "Count the asterisks in the name itself."
},
{
  id: "q-py15-4", lessonId: "py-15", number: 4, total: 5, difficulty: "Beginner",
  question: "Are the names 'args' and 'kwargs' mandatory in Python?",
  options: ["Yes, required exactly as is", "No, they are just naming conventions", "Only 'args' is required", "Only 'kwargs' is required"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! You could name them anything — the * and ** symbols are what matter functionally.",
  explanationError: "Incorrect. 'args' and 'kwargs' are simply common conventions, not required names.",
  hint: "Recall the Pro Tip about naming conventions."
},
{
  id: "q-py15-5", lessonId: "py-15", number: 5, total: 5, difficulty: "Intermediate",
  question: "What would add_all(1, 2, 3, 4) return using `def add_all(*args): return sum(args)`?",
  options: ["1234", "10", "[1,2,3,4]", "An error"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! sum() adds all values in the args tuple: 1+2+3+4 = 10.",
  explanationError: "Incorrect. sum(args) adds all the collected numbers together.",
  hint: "Add up all four numbers passed in."
},

/* --- QUIZ: py-16 (Lambda Functions) --- */
{
  id: "q-py16-1", lessonId: "py-16", number: 1, total: 5, difficulty: "Beginner",
  question: "What keyword is used to create a lambda function?",
  options: ["def", "lambda", "func", "anon"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! 'lambda' is the keyword for creating anonymous functions.",
  explanationError: "Incorrect. Lambda functions use the specific keyword 'lambda', not 'def'.",
  hint: "It's literally the name of this lesson."
},
{
  id: "q-py16-2", lessonId: "py-16", number: 2, total: 5, difficulty: "Intermediate",
  question: "What will (lambda x: x * x)(5) evaluate to?",
  options: ["10", "25", "5", "An error"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! The lambda squares its input: 5 * 5 = 25.",
  explanationError: "Incorrect. The lambda multiplies x by itself.",
  hint: "The function squares whatever number is passed in."
},
{
  id: "q-py16-3", lessonId: "py-16", number: 3, total: 5, difficulty: "Beginner",
  question: "Can a lambda function have a name like a regular function?",
  options: ["No, lambdas are always anonymous by nature", "Yes, but it's common to assign it to a variable", "Only in Python 2", "Never usable at all"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! While technically anonymous, lambdas are often assigned to variables for reuse, like square = lambda x: x * x.",
  explanationError: "Incorrect. You CAN assign a lambda to a variable name for convenience.",
  hint: "Recall the example: square = lambda x: x * x"
},
{
  id: "q-py16-4", lessonId: "py-16", number: 4, total: 5, difficulty: "Intermediate",
  question: "Can a lambda function contain multiple lines of code or if/else blocks?",
  options: ["Yes, unlimited lines", "No, only a single expression", "Only two lines maximum", "Only with semicolons"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Lambdas are restricted to a single expression only.",
  explanationError: "Incorrect. Recall the Pro Tip — lambdas cannot contain multi-line logic.",
  hint: "Recall the Pro Tip about lambda limitations."
},
{
  id: "q-py16-5", lessonId: "py-16", number: 5, total: 5, difficulty: "Beginner",
  question: "Lambda functions are most commonly used for what kind of tasks?",
  options: ["Large, complex programs", "Short, throwaway operations", "Database management", "File handling"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Lambdas shine for quick, simple, inline operations.",
  explanationError: "Incorrect. Lambdas are best suited for brief, simple logic, not complex programs.",
  hint: "Think 'quick and simple', not 'large and complex'."
},

/* --- QUIZ: py-17 (Recursion Basics) --- */
{
  id: "q-py17-1", lessonId: "py-17", number: 1, total: 5, difficulty: "Beginner",
  question: "What is recursion?",
  options: ["A loop that never ends", "A function that calls itself", "A type of data structure", "An error handling method"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Recursion is when a function calls itself to solve smaller versions of a problem.",
  explanationError: "Incorrect. Recursion specifically refers to self-calling functions.",
  hint: "Think about a function referencing itself."
},
{
  id: "q-py17-2", lessonId: "py-17", number: 2, total: 5, difficulty: "Intermediate",
  question: "What is a 'base case' in recursion?",
  options: ["The first line of code", "The condition that stops the recursive calls", "A syntax error", "The slowest part of the function"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! The base case is the stopping condition that prevents infinite recursion.",
  explanationError: "Incorrect. The base case is specifically what stops the function from calling itself forever.",
  hint: "It's the 'exit point' of a recursive function."
},
{
  id: "q-py17-3", lessonId: "py-17", number: 3, total: 5, difficulty: "Intermediate",
  question: "What will factorial(3) return using `def factorial(n): return 1 if n == 1 else n * factorial(n-1)`?",
  options: ["3", "6", "9", "1"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! factorial(3) = 3 * factorial(2) = 3 * 2 * factorial(1) = 3 * 2 * 1 = 6.",
  explanationError: "Incorrect. Trace through: 3 * 2 * 1 = 6.",
  hint: "Multiply 3 × 2 × 1."
},
{
  id: "q-py17-4", lessonId: "py-17", number: 4, total: 5, difficulty: "Beginner",
  question: "What happens if a recursive function has no base case?",
  options: ["It runs once and stops", "It causes infinite recursion and crashes", "It returns None immediately", "Python auto-adds a base case"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Without a base case, the function calls itself endlessly until Python crashes with a RecursionError.",
  explanationError: "Incorrect. Missing base cases cause the program to crash from excessive recursive calls.",
  hint: "Recall the Pro Tip about designing the base case first."
},
{
  id: "q-py17-5", lessonId: "py-17", number: 5, total: 5, difficulty: "Beginner",
  question: "According to the Pro Tip, when should you design the base case?",
  options: ["After writing the whole function", "First, before the rest of the logic", "It doesn't matter when", "Only if errors occur"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Designing the base case first acts as a safety net against infinite recursion.",
  explanationError: "Incorrect. The lesson recommends designing the base case FIRST.",
  hint: "Recall the exact wording of this lesson's Pro Tip."
},
/* --- QUIZ: py-18 (List Comprehensions) --- */
{
  id: "q-py18-1", lessonId: "py-18", number: 1, total: 5, difficulty: "Intermediate",
  question: "What will [n * 2 for n in [1, 2, 3]] produce?",
  options: ["[1, 2, 3]", "[2, 4, 6]", "[1, 4, 9]", "An error"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Each number is doubled: 1*2=2, 2*2=4, 3*2=6.",
  explanationError: "Incorrect. The expression n * 2 doubles each item in the list.",
  hint: "Multiply each number in the list by 2."
},
{
  id: "q-py18-2", lessonId: "py-18", number: 2, total: 5, difficulty: "Beginner",
  question: "What is the main benefit of a list comprehension over a regular for loop?",
  options: ["It's always faster to type and read", "It can only be used with strings", "It prevents all errors", "It doesn't need a list"],
  correctAnswerIndex: 0,
  explanationSuccess: "Correct! List comprehensions condense loop logic into a single, readable line.",
  explanationError: "Incorrect. The main benefit is conciseness and readability.",
  hint: "Think about writing less code for the same result."
},
{
  id: "q-py18-3", lessonId: "py-18", number: 3, total: 5, difficulty: "Intermediate",
  question: "What will [n for n in [1,2,3,4,5] if n % 2 == 0] return?",
  options: ["[1, 3, 5]", "[2, 4]", "[1, 2, 3, 4, 5]", "[]"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! The 'if' condition filters for only even numbers: 2 and 4.",
  explanationError: "Incorrect. Only numbers where n % 2 == 0 (even numbers) pass the filter.",
  hint: "The condition filters out odd numbers."
},
{
  id: "q-py18-4", lessonId: "py-18", number: 4, total: 5, difficulty: "Beginner",
  question: "Which brackets are used to write a list comprehension?",
  options: ["{}", "()", "[]", "<>"],
  correctAnswerIndex: 2,
  explanationSuccess: "Correct! List comprehensions are wrapped in square brackets, just like regular lists.",
  explanationError: "Incorrect. Since the result is a list, square brackets are used.",
  hint: "Think about what brackets create a list."
},
{
  id: "q-py18-5", lessonId: "py-18", number: 5, total: 5, difficulty: "Intermediate",
  question: "Is the 'if' clause required in a list comprehension?",
  options: ["Yes, always required", "No, it's optional", "Only for numbers", "Only for strings"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! The if clause is optional — you can write a comprehension without any filtering.",
  explanationError: "Incorrect. You can write a valid comprehension using just [expression for item in iterable].",
  hint: "Recall the syntax pattern — 'if condition' was marked as optional."
},

/* --- QUIZ: py-19 (Exception Handling) --- */
{
  id: "q-py19-1", lessonId: "py-19", number: 1, total: 5, difficulty: "Beginner",
  question: "Which block contains the code that might raise an error?",
  options: ["except", "finally", "try", "catch"],
  correctAnswerIndex: 2,
  explanationSuccess: "Correct! Code that might fail is placed inside the 'try' block.",
  explanationError: "Incorrect. Python uses 'try', not 'catch' (which is used in other languages like JavaScript).",
  hint: "It's the block you 'attempt' to run first."
},
{
  id: "q-py19-2", lessonId: "py-19", number: 2, total: 5, difficulty: "Beginner",
  question: "When does the 'finally' block execute?",
  options: ["Only if an error occurs", "Only if no error occurs", "Always, regardless of errors", "Never automatically"],
  correctAnswerIndex: 2,
  explanationSuccess: "Correct! 'finally' always runs, whether an exception happened or not.",
  explanationError: "Incorrect. finally is guaranteed to run in both success and failure scenarios.",
  hint: "Recall the Pro Tip about cleanup tasks."
},
{
  id: "q-py19-3", lessonId: "py-19", number: 3, total: 5, difficulty: "Intermediate",
  question: "What error type is raised by `10 / 0` in Python?",
  options: ["ValueError", "TypeError", "ZeroDivisionError", "SyntaxError"],
  correctAnswerIndex: 2,
  explanationSuccess: "Correct! Dividing by zero raises a ZeroDivisionError specifically.",
  explanationError: "Incorrect. Python has a specific error type for this exact scenario.",
  hint: "The error name describes exactly what went wrong mathematically."
},
{
  id: "q-py19-4", lessonId: "py-19", number: 4, total: 5, difficulty: "Beginner",
  question: "What is the main purpose of exception handling?",
  options: ["To make code run faster", "To prevent programs from crashing unexpectedly", "To remove all bugs automatically", "To skip writing functions"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Exception handling lets you gracefully manage errors instead of crashing.",
  explanationError: "Incorrect. It's about graceful error management, not speed or automatic bug removal.",
  hint: "Think about controlling what happens when something goes wrong."
},
{
  id: "q-py19-5", lessonId: "py-19", number: 5, total: 5, difficulty: "Intermediate",
  question: "Can you have multiple 'except' blocks for one 'try' block?",
  options: ["No, only one is allowed", "Yes, to catch different error types separately", "Only in Python 2", "Only with 'finally'"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! You can chain multiple except blocks to handle different exception types differently.",
  explanationError: "Incorrect. Python allows multiple except blocks to catch various specific error types.",
  hint: "Different errors can be caught with separate except blocks."
},

/* --- QUIZ: py-20 (File Handling) --- */
{
  id: "q-py20-1", lessonId: "py-20", number: 1, total: 5, difficulty: "Beginner",
  question: "Which mode opens a file for writing (overwriting existing content)?",
  options: ["'r'", "'w'", "'a'", "'x'"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! 'w' mode opens a file for writing, overwriting any existing content.",
  explanationError: "Incorrect. 'r' is for reading, 'a' is for appending without overwriting.",
  hint: "Think of the first letter of 'write'."
},
{
  id: "q-py20-2", lessonId: "py-20", number: 2, total: 5, difficulty: "Beginner",
  question: "Which mode adds new content to a file WITHOUT deleting existing content?",
  options: ["'w'", "'r'", "'a'", "'d'"],
  correctAnswerIndex: 2,
  explanationSuccess: "Correct! 'a' (append) mode adds new content to the end without erasing what's there.",
  explanationError: "Incorrect. 'w' mode would overwrite existing content; 'a' preserves it.",
  hint: "Think of the first letter of 'append'."
},
{
  id: "q-py20-3", lessonId: "py-20", number: 3, total: 5, difficulty: "Intermediate",
  question: "Why is 'with open(...) as file' recommended over manual open()/close()?",
  options: ["It's shorter to type", "It automatically closes the file safely, even on error", "It's the only way Python allows file access", "It reads files faster"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! The 'with' statement guarantees the file closes properly, preventing corruption.",
  explanationError: "Incorrect. The key benefit is automatic, safe file closure.",
  hint: "Recall the Pro Tip about preventing file corruption."
},
{
  id: "q-py20-4", lessonId: "py-20", number: 4, total: 5, difficulty: "Beginner",
  question: "Which method reads the entire content of a file as a single string?",
  options: [".readline()", ".read()", ".open()", ".fetch()"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! .read() returns the whole file's content as one string.",
  explanationError: "Incorrect. .readline() reads just one line; .read() gets everything.",
  hint: "Think about reading the WHOLE file at once."
},
{
  id: "q-py20-5", lessonId: "py-20", number: 5, total: 5, difficulty: "Beginner",
  question: "What function is used to open a file in Python?",
  options: ["file()", "open()", "read()", "access()"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! open() is the built-in function to access files.",
  explanationError: "Incorrect. Python's built-in function is specifically named open().",
  hint: "It's the simplest, most direct name possible."
},

/* --- QUIZ: py-21 (Modules & Imports) --- */
{
  id: "q-py21-1", lessonId: "py-21", number: 1, total: 5, difficulty: "Beginner",
  question: "Which keyword brings an entire module into your code?",
  options: ["include", "import", "require", "using"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! 'import' is Python's keyword for bringing in modules.",
  explanationError: "Incorrect. 'include'/'require'/'using' are keywords from other languages, not Python.",
  hint: "It's the most Python-specific keyword among the options."
},
{
  id: "q-py21-2", lessonId: "py-21", number: 2, total: 5, difficulty: "Beginner",
  question: "What does `from random import randint` do?",
  options: ["Imports the entire random module", "Imports only the randint function from random", "Creates a new module called randint", "Raises an error"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! This syntax imports just one specific function, not the whole module.",
  explanationError: "Incorrect. Using 'from X import Y' only brings in the specific piece Y.",
  hint: "Notice only one function name is mentioned, not the whole module."
},
{
  id: "q-py21-3", lessonId: "py-21", number: 3, total: 5, difficulty: "Beginner",
  question: "Which built-in module provides mathematical functions like sqrt()?",
  options: ["random", "math", "json", "os"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! The 'math' module provides functions like sqrt(), pi, and more.",
  explanationError: "Incorrect. 'math' is specifically for mathematical operations.",
  hint: "Its name directly describes its purpose."
},
{
  id: "q-py21-4", lessonId: "py-21", number: 4, total: 5, difficulty: "Intermediate",
  question: "Can you import your own custom .py file as a module?",
  options: ["No, only built-in modules can be imported", "Yes, using its filename without .py", "Only if it's named 'module.py'", "Only in Jupyter notebooks"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Any .py file can be imported by its filename (minus the .py extension).",
  explanationError: "Incorrect. Recall the Pro Tip about creating your own importable modules.",
  hint: "Recall the Pro Tip from this lesson."
},
{
  id: "q-py21-5", lessonId: "py-21", number: 5, total: 5, difficulty: "Beginner",
  question: "How do you access math's pi constant after `import math`?",
  options: ["pi", "math.pi", "math->pi", "math(pi)"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Use dot notation: module_name.item_name.",
  explanationError: "Incorrect. You must prefix with the module name and a dot.",
  hint: "Use dot notation with the module's name first."
},

/* --- QUIZ: py-22 (Working with JSON) --- */
{
  id: "q-py22-1", lessonId: "py-22", number: 1, total: 5, difficulty: "Beginner",
  question: "What does JSON stand for?",
  options: ["Java Standard Object Notation", "JavaScript Object Notation", "Java Source Open Network", "JavaScript Ordered Node"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! JSON stands for JavaScript Object Notation.",
  explanationError: "Incorrect. Despite the name, JSON is used across many languages, not just JavaScript.",
  hint: "It's named after the language it originated from."
},
{
  id: "q-py22-2", lessonId: "py-22", number: 2, total: 5, difficulty: "Intermediate",
  question: "Which function converts a Python dictionary INTO a JSON string?",
  options: ["json.loads()", "json.dumps()", "json.parse()", "json.stringify()"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! json.dumps() converts a Python object to a JSON string.",
  explanationError: "Incorrect. json.loads() does the opposite — converting JSON text back to Python.",
  hint: "Recall the mnemonic: 'dump' OUT to a string."
},
{
  id: "q-py22-3", lessonId: "py-22", number: 3, total: 5, difficulty: "Intermediate",
  question: "Which function converts a JSON string BACK into a Python object?",
  options: ["json.dumps()", "json.loads()", "json.stringify()", "json.parse()"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! json.loads() parses a JSON string back into Python data.",
  explanationError: "Incorrect. json.dumps() goes the other direction — Python to JSON.",
  hint: "Recall the mnemonic: 'load' IN to a Python object."
},
{
  id: "q-py22-4", lessonId: "py-22", number: 4, total: 5, difficulty: "Beginner",
  question: "Which module must you import to work with JSON in Python?",
  options: ["import data", "import json", "import object", "No import needed"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Python's built-in 'json' module handles all JSON operations.",
  explanationError: "Incorrect. You specifically need to import the 'json' module.",
  hint: "The module name matches the format's name."
},
{
  id: "q-py22-5", lessonId: "py-22", number: 5, total: 5, difficulty: "Beginner",
  question: "Why is JSON commonly used with APIs and web services?",
  options: ["It's the only format computers understand", "It's a lightweight, widely-supported data exchange format", "It only works with Python", "It requires no internet connection"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! JSON's simplicity and wide support make it ideal for exchanging data between systems.",
  explanationError: "Incorrect. JSON is popular because it's lightweight and universally supported, not because it's the 'only' option.",
  hint: "Think about why it's become a universal standard for data exchange."
},
/* --- QUIZ: py-23 (Introduction to OOP) --- */
{
  id: "q-py23-1", lessonId: "py-23", number: 1, total: 5, difficulty: "Beginner",
  question: "What keyword is used to define a class in Python?",
  options: ["object", "class", "struct", "define"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! 'class' is the keyword for defining a class blueprint.",
  explanationError: "Incorrect. Python specifically uses the keyword 'class'.",
  hint: "It's the same word used to describe the concept itself."
},
{
  id: "q-py23-2", lessonId: "py-23", number: 2, total: 5, difficulty: "Beginner",
  question: "What is an 'object' in OOP terms?",
  options: ["A blueprint for creating classes", "An instance created from a class", "A type of loop", "A built-in Python function"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! An object is a specific instance created from a class blueprint.",
  explanationError: "Incorrect. It's the class that's the blueprint; the object is what gets created from it.",
  hint: "Think about the relationship the other way around — class creates objects."
},
{
  id: "q-py23-3", lessonId: "py-23", number: 3, total: 5, difficulty: "Beginner",
  question: "What naming convention is typically used for class names?",
  options: ["snake_case", "PascalCase", "kebab-case", "ALL_CAPS"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Class names conventionally use PascalCase, like 'Dog' or 'StudentProfile'.",
  explanationError: "Incorrect. PascalCase (capitalizing each word) is the convention for classes.",
  hint: "Recall the Pro Tip about naming conventions."
},
{
  id: "q-py23-4", lessonId: "py-23", number: 4, total: 5, difficulty: "Intermediate",
  question: "What does `my_dog = Dog()` do?",
  options: ["Defines the Dog class", "Creates an object/instance of the Dog class", "Deletes the Dog class", "Prints the Dog class"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! This creates a new object (instance) based on the Dog class blueprint.",
  explanationError: "Incorrect. The class was already defined; this line creates an instance from it.",
  hint: "The class already exists — this line makes something FROM it."
},
{
  id: "q-py23-5", lessonId: "py-23", number: 5, total: 5, difficulty: "Beginner",
  question: "Why is OOP useful for modeling real-world things?",
  options: ["It's faster to execute", "It bundles data and behavior together, similar to real entities", "It removes the need for functions", "It only works with numbers"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! OOP mirrors real-world objects by combining their data and actions into one unit.",
  explanationError: "Incorrect. The core benefit is organizing data and behavior together, not speed.",
  hint: "Think about how a real dog has both properties (name) and abilities (bark)."
},

/* --- QUIZ: py-24 (__init__ and Instance Attributes) --- */
{
  id: "q-py24-1", lessonId: "py-24", number: 1, total: 5, difficulty: "Beginner",
  question: "When does the __init__ method run?",
  options: ["Only when explicitly called", "Automatically when an object is created", "Only at the end of a program", "Never automatically"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! __init__ runs automatically whenever a new object is instantiated.",
  explanationError: "Incorrect. __init__ is called automatically, not manually.",
  hint: "Think about what happens right when you write Dog('Buddy', 3)."
},
{
  id: "q-py24-2", lessonId: "py-24", number: 2, total: 5, difficulty: "Beginner",
  question: "What does 'self' refer to inside a class method?",
  options: ["The class itself", "The specific object calling the method", "A global variable", "Nothing, it's optional"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! 'self' refers to the specific instance/object the method is being called on.",
  explanationError: "Incorrect. 'self' represents the individual object, not the class blueprint itself.",
  hint: "It represents 'this particular object'."
},
{
  id: "q-py24-3", lessonId: "py-24", number: 3, total: 5, difficulty: "Intermediate",
  question: "Is 'self' a reserved Python keyword?",
  options: ["Yes, it must be named 'self'", "No, it's just a strong convention", "Only in Python 2", "Only for inherited classes"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! 'self' is a convention, not an actual reserved keyword — but changing it is strongly discouraged.",
  explanationError: "Incorrect. Recall the Pro Tip — 'self' is convention, not a hard requirement.",
  hint: "Recall the Pro Tip from this lesson."
},
{
  id: "q-py24-4", lessonId: "py-24", number: 4, total: 5, difficulty: "Intermediate",
  question: "In `Dog('Buddy', 3)`, which parameter does 'Buddy' map to given `def __init__(self, name, age):`?",
  options: ["self", "name", "age", "None of them"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! 'self' is automatically handled, so 'Buddy' maps to the next parameter, 'name'.",
  explanationError: "Incorrect. Since self is automatic, the first argument you provide maps to 'name'.",
  hint: "Remember, 'self' is filled in automatically — count from the next parameter."
},
{
  id: "q-py24-5", lessonId: "py-24", number: 5, total: 5, difficulty: "Beginner",
  question: "What are attributes like self.name and self.age called?",
  options: ["Global variables", "Instance attributes", "Class methods", "Dunder methods"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! These are instance attributes — data specific to each individual object.",
  explanationError: "Incorrect. Data stored using self.x on individual objects are called instance attributes.",
  hint: "They belong to each individual 'instance' of the class."
},

/* --- QUIZ: py-25 (Methods & Inheritance) --- */
{
  id: "q-py25-1", lessonId: "py-25", number: 1, total: 5, difficulty: "Beginner",
  question: "What is a 'method' in OOP?",
  options: ["A variable inside a class", "A function defined inside a class", "A class name", "A type of loop"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Methods are functions defined within a class that describe object behavior.",
  explanationError: "Incorrect. Methods are specifically functions that live inside a class.",
  hint: "It's essentially a function, but tied to a class."
},
{
  id: "q-py25-2", lessonId: "py-25", number: 2, total: 5, difficulty: "Intermediate",
  question: "How does a class inherit from a parent class?",
  options: ["class Child: Parent", "class Child(Parent):", "class Child extends Parent:", "class Child -> Parent:"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Writing the parent class name in parentheses establishes inheritance.",
  explanationError: "Incorrect. Python's inheritance syntax uses parentheses after the child class name.",
  hint: "The parent class name goes inside parentheses."
},
{
  id: "q-py25-3", lessonId: "py-25", number: 3, total: 5, difficulty: "Intermediate",
  question: "What happens when a child class defines a method with the same name as its parent?",
  options: ["Python throws an error", "It overrides the parent's method", "Both methods run together", "The parent method always wins"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! The child's method overrides (replaces) the parent's version when called on a child object.",
  explanationError: "Incorrect. This is called 'overriding' — the child's version takes priority.",
  hint: "Recall the Pro Tip about customizing behavior in child classes."
},
{
  id: "q-py25-4", lessonId: "py-25", number: 4, total: 5, difficulty: "Beginner",
  question: "What is the main benefit of inheritance?",
  options: ["It makes code run faster", "It allows reusing and extending existing code", "It removes the need for objects", "It prevents all bugs"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Inheritance lets you build on existing classes without rewriting shared logic.",
  explanationError: "Incorrect. The core benefit is code reuse and extension, not speed.",
  hint: "Think about avoiding rewriting the same code in every related class."
},
{
  id: "q-py25-5", lessonId: "py-25", number: 5, total: 5, difficulty: "Intermediate",
  question: "In `class Cat(Animal):`, which is the parent class?",
  options: ["Cat", "Animal", "Both are parents", "Neither"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Animal is the parent (base) class; Cat is the child (derived) class.",
  explanationError: "Incorrect. The class in parentheses is always the parent being inherited from.",
  hint: "The name inside the parentheses is the one being inherited FROM."
},

/* --- QUIZ: py-26 (Polymorphism & Encapsulation) --- */
{
  id: "q-py26-1", lessonId: "py-26", number: 1, total: 5, difficulty: "Intermediate",
  question: "What does encapsulation mean in OOP?",
  options: ["Making all data public", "Restricting direct access to certain data", "Creating multiple classes", "Deleting unused variables"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Encapsulation restricts direct external access to an object's internal data.",
  explanationError: "Incorrect. Encapsulation is specifically about controlling/restricting access to data.",
  hint: "Think about protecting data from being changed carelessly."
},
{
  id: "q-py26-2", lessonId: "py-26", number: 2, total: 5, difficulty: "Beginner",
  question: "What does a double underscore prefix (like __balance) signal?",
  options: ["A public variable", "A strong 'internal use only' signal via name mangling", "A syntax error", "A class name"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Double underscores trigger name mangling, strongly hinting at private/internal use.",
  explanationError: "Incorrect. This specific prefix pattern is Python's convention for stronger privacy.",
  hint: "It's stronger than a single underscore convention."
},
{
  id: "q-py26-3", lessonId: "py-26", number: 3, total: 5, difficulty: "Intermediate",
  question: "Does Python enforce true, unbreakable private variables?",
  options: ["Yes, completely locked", "No, it's a strong convention, not an unbreakable lock", "Only with __init__", "Only in classes with inheritance"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Python's privacy is convention-based; it can technically still be accessed if you try hard enough.",
  explanationError: "Incorrect. Recall the Pro Tip — Python doesn't have true enforced privacy like some other languages.",
  hint: "Recall the Pro Tip from this lesson."
},
{
  id: "q-py26-4", lessonId: "py-26", number: 4, total: 5, difficulty: "Beginner",
  question: "What is polymorphism?",
  options: ["Having only one class per program", "Different classes responding to the same method call in their own way", "Hiding all class data", "A type of loop"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Polymorphism lets different objects respond uniquely to the same method call.",
  explanationError: "Incorrect. Polymorphism is about varied behavior across classes sharing a method name.",
  hint: "Think of the Cat/Animal 'speak' example from the previous lesson."
},
{
  id: "q-py26-5", lessonId: "py-26", number: 5, total: 5, difficulty: "Beginner",
  question: "Why would you use get_balance() instead of directly accessing __balance?",
  options: ["It's required syntax", "It provides controlled access, following encapsulation principles", "It's faster to execute", "There's no real reason"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Using a method to access private data follows proper encapsulation practice.",
  explanationError: "Incorrect. This pattern exists specifically to control how internal data is accessed.",
  hint: "Think about controlled access versus direct, unrestricted access."
},

/* --- QUIZ: py-27 (Magic/Dunder Methods) --- */
{
  id: "q-py27-1", lessonId: "py-27", number: 1, total: 5, difficulty: "Beginner",
  question: "What does 'dunder' refer to in 'dunder methods'?",
  options: ["Double underscore", "A special class", "A Python library", "Default under"],
  correctAnswerIndex: 0,
  explanationSuccess: "Correct! 'Dunder' is short for 'double underscore', like __init__ or __str__.",
  explanationError: "Incorrect. It's a nickname for the double underscores surrounding these method names.",
  hint: "Look at the symbols surrounding these method names."
},
{
  id: "q-py27-2", lessonId: "py-27", number: 2, total: 5, difficulty: "Intermediate",
  question: "What does __str__ control?",
  options: ["How an object is deleted", "How an object appears when printed", "How an object is compared", "How an object is created"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! __str__ defines the readable string representation shown when printing an object.",
  explanationError: "Incorrect. __str__ specifically controls the printed/string appearance of an object.",
  hint: "Think about what happens when you call print() on an object."
},
{
  id: "q-py27-3", lessonId: "py-27", number: 3, total: 5, difficulty: "Intermediate",
  question: "What happens if you print an object WITHOUT a __str__ method defined?",
  options: ["It throws an error", "It shows an ugly default memory address representation", "It prints 'None'", "It prints an empty string"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Without __str__, Python shows a default representation like <__main__.Book object at 0x...>.",
  explanationError: "Incorrect. Recall the Pro Tip about the default unhelpful output.",
  hint: "Recall the Pro Tip about the 'ugly memory address'."
},
{
  id: "q-py27-4", lessonId: "py-27", number: 4, total: 5, difficulty: "Beginner",
  question: "Which dunder method allows the built-in len() function to work on your custom object?",
  options: ["__init__", "__str__", "__len__", "__size__"],
  correctAnswerIndex: 2,
  explanationSuccess: "Correct! __len__ lets Python's len() function work with your custom objects.",
  explanationError: "Incorrect. __len__ is specifically the method tied to the len() function.",
  hint: "Its name directly matches the built-in function it supports."
},
{
  id: "q-py27-5", lessonId: "py-27", number: 5, total: 5, difficulty: "Beginner",
  question: "What is the general purpose of dunder methods?",
  options: ["To make code run faster", "To let custom objects work with Python's built-in functions and operators", "To hide data completely", "To replace all regular methods"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Dunder methods integrate your custom classes with Python's built-in syntax and functions.",
  explanationError: "Incorrect. Their purpose is integration with built-in operators/functions, not speed.",
  hint: "Think about connecting your custom class to things like print() or len()."
},
/* --- QUIZ: py-28 (Decorators) --- */
{
  id: "q-py28-1", lessonId: "py-28", number: 1, total: 5, difficulty: "Intermediate",
  question: "What symbol is used to apply a decorator to a function?",
  options: ["#", "@", "&", "%"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! The @ symbol placed above a function applies a decorator to it.",
  explanationError: "Incorrect. Python uses the @ symbol specifically for decorator syntax.",
  hint: "It's the 'at' symbol, commonly seen in social media handles too."
},
{
  id: "q-py28-2", lessonId: "py-28", number: 2, total: 5, difficulty: "Intermediate",
  question: "What does a decorator function typically return?",
  options: ["A string", "A modified/wrapped version of the original function", "Nothing, decorators don't return", "The decorator's own name"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Decorators return a wrapper function that adds behavior around the original.",
  explanationError: "Incorrect. The decorator returns a new function that wraps the original one.",
  hint: "Recall the 'wrapper' function pattern from the lesson."
},
{
  id: "q-py28-3", lessonId: "py-28", number: 3, total: 5, difficulty: "Intermediate",
  question: "In the example, what does @shout do to the greet() function's output?",
  options: ["Lowercases it", "Uppercases it", "Reverses it", "Deletes it"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! The shout decorator converts the returned string to uppercase.",
  explanationError: "Incorrect. Trace through: 'hello'.upper() becomes 'HELLO'.",
  hint: "Look at what .upper() does inside the wrapper function."
},
{
  id: "q-py28-4", lessonId: "py-28", number: 4, total: 5, difficulty: "Beginner",
  question: "What is a real-world use of decorators mentioned in the Pro Tip?",
  options: ["Sorting lists", "Flask's @app.route() for web page handlers", "Creating variables", "Printing output"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Flask uses decorators like @app.route() to turn functions into web endpoints.",
  explanationError: "Incorrect. Recall the Pro Tip's specific Flask example.",
  hint: "Recall the framework mentioned in this lesson's Pro Tip."
},
{
  id: "q-py28-5", lessonId: "py-28", number: 5, total: 5, difficulty: "Beginner",
  question: "Do decorators modify the original function's actual code?",
  options: ["Yes, they rewrite it permanently", "No, they wrap it with extra behavior without changing its code", "Only if you use @override", "Decorators delete the original function"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Decorators add behavior around a function without altering its internal code.",
  explanationError: "Incorrect. The original function's code stays untouched; only extra behavior is wrapped around it.",
  hint: "Think about 'wrapping' something versus rewriting it."
},

/* --- QUIZ: py-29 (Generators & Iterators) --- */
{
  id: "q-py29-1", lessonId: "py-29", number: 1, total: 5, difficulty: "Intermediate",
  question: "Which keyword is used inside a generator function to produce values?",
  options: ["return", "yield", "give", "output"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! 'yield' produces a value while pausing the function's state for later resumption.",
  explanationError: "Incorrect. 'return' ends a function completely; 'yield' pauses and resumes.",
  hint: "It's a unique keyword specific to generators."
},
{
  id: "q-py29-2", lessonId: "py-29", number: 2, total: 5, difficulty: "Intermediate",
  question: "What is the main advantage of a generator over a regular list?",
  options: ["Generators are always sorted", "Generators save memory by producing values one at a time", "Generators run in parallel automatically", "Generators can't have bugs"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Generators compute values on demand instead of storing everything in memory at once.",
  explanationError: "Incorrect. The key advantage is memory efficiency, not sorting or parallelism.",
  hint: "Recall the Pro Tip about memory savings."
},
{
  id: "q-py29-3", lessonId: "py-29", number: 3, total: 5, difficulty: "Beginner",
  question: "How would you loop through all values produced by a generator function?",
  options: ["Using a for loop", "Generators cannot be looped through", "Only using while True", "Only with list comprehension"],
  correctAnswerIndex: 0,
  explanationSuccess: "Correct! A standard for loop works perfectly with generators, just like with lists.",
  explanationError: "Incorrect. Generators are iterable, so a normal for loop works fine.",
  hint: "Recall the example: 'for num in count_up_to(3):'"
},
{
  id: "q-py29-4", lessonId: "py-29", number: 4, total: 5, difficulty: "Intermediate",
  question: "What happens to a generator function's state between yield calls?",
  options: ["It resets completely", "It pauses and remembers where it left off", "It restarts from the beginning", "It crashes"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Generators pause execution at yield and resume exactly where they stopped.",
  explanationError: "Incorrect. Unlike normal functions, generators retain their state between calls.",
  hint: "Think about 'pausing' rather than restarting."
},
{
  id: "q-py29-5", lessonId: "py-29", number: 5, total: 5, difficulty: "Beginner",
  question: "When are generators especially useful?",
  options: ["For very small, fixed data only", "When working with large sequences of data", "Only for string operations", "Never — lists are always better"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Generators shine when handling large datasets where storing everything in memory would be wasteful.",
  explanationError: "Incorrect. Generators are specifically beneficial for large or infinite sequences.",
  hint: "Think about very big datasets that shouldn't be fully loaded into memory."
},

/* --- QUIZ: py-30 (Closures & Scope) --- */
{
  id: "q-py30-1", lessonId: "py-30", number: 1, total: 5, difficulty: "Intermediate",
  question: "What is a closure in Python?",
  options: ["A function that closes the program", "A function that remembers variables from its enclosing scope", "A type of loop", "A way to close files"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! A closure retains access to variables from the scope it was created in, even after that scope ends.",
  explanationError: "Incorrect. Closures are about remembering enclosing variables, not closing programs or files.",
  hint: "Think about a function 'remembering' something from where it was born."
},
{
  id: "q-py30-2", lessonId: "py-30", number: 2, total: 5, difficulty: "Intermediate",
  question: "Which keyword lets an inner function modify a variable from its enclosing (non-global) scope?",
  options: ["global", "nonlocal", "outer", "external"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! 'nonlocal' allows modifying variables from an enclosing function's scope.",
  explanationError: "Incorrect. 'global' is for truly global variables; 'nonlocal' targets enclosing function scope.",
  hint: "It's specifically NOT the 'global' keyword."
},
{
  id: "q-py30-3", lessonId: "py-30", number: 3, total: 5, difficulty: "Intermediate",
  question: "In the counter example, what will calling counter() a third time return?",
  options: ["1", "2", "3", "0"],
  correctAnswerIndex: 2,
  explanationSuccess: "Correct! Each call increments the remembered 'count' variable: 1, 2, then 3.",
  explanationError: "Incorrect. The closure remembers and increments count with each call — third call gives 3.",
  hint: "The count keeps increasing by 1 with every call."
},
{
  id: "q-py30-4", lessonId: "py-30", number: 4, total: 5, difficulty: "Beginner",
  question: "Which keyword is used to modify a truly global variable from inside a function?",
  options: ["nonlocal", "global", "public", "external"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! 'global' allows a function to modify a variable defined at the top module level.",
  explanationError: "Incorrect. 'global' specifically targets module-level variables, unlike 'nonlocal'.",
  hint: "It matches the term for variables accessible everywhere in a file."
},
{
  id: "q-py30-5", lessonId: "py-30", number: 5, total: 5, difficulty: "Intermediate",
  question: "What foundational concept do decorators rely heavily on?",
  options: ["Loops", "Closures", "Lists", "Dictionaries"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Decorators are built on the concept of closures — functions remembering their enclosing scope.",
  explanationError: "Incorrect. Recall the Pro Tip connecting closures to decorators.",
  hint: "Recall the Pro Tip linking this lesson to a previous one."
},

/* --- QUIZ: py-31 (Regular Expressions) --- */
{
  id: "q-py31-1", lessonId: "py-31", number: 1, total: 5, difficulty: "Beginner",
  question: "Which Python module provides regular expression functions?",
  options: ["regex", "re", "pattern", "match"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! The 're' module is Python's built-in regex toolkit.",
  explanationError: "Incorrect. Python's standard module is specifically named 're', not 'regex'.",
  hint: "It's a short, two-letter module name."
},
{
  id: "q-py31-2", lessonId: "py-31", number: 2, total: 5, difficulty: "Beginner",
  question: "What does the 'r' before a regex pattern string (r\"...\") do?",
  options: ["Makes the string uppercase", "Creates a raw string, preventing backslash misinterpretation", "Reverses the string", "Removes whitespace"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! The 'r' prefix creates a raw string so backslashes are treated literally.",
  explanationError: "Incorrect. Recall the Pro Tip about raw strings and backslashes.",
  hint: "Recall the Pro Tip from this lesson."
},
{
  id: "q-py31-3", lessonId: "py-31", number: 3, total: 5, difficulty: "Intermediate",
  question: "Which function searches for the FIRST match of a pattern in a string?",
  options: ["re.findall()", "re.search()", "re.split()", "re.count()"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! re.search() finds the first occurrence of a pattern in the text.",
  explanationError: "Incorrect. re.findall() returns ALL matches; re.search() finds just the first one.",
  hint: "Think about finding just one occurrence, not all of them."
},
{
  id: "q-py31-4", lessonId: "py-31", number: 4, total: 5, difficulty: "Beginner",
  question: "What is a common real-world use case for regular expressions?",
  options: ["Sorting numbers", "Validating email addresses or extracting patterns from text", "Creating classes", "Drawing graphics"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Regex is commonly used for validating formats like emails and extracting specific text patterns.",
  explanationError: "Incorrect. Regex is specifically about pattern matching in text, like the email example shown.",
  hint: "Recall the example searching for an email address."
},
{
  id: "q-py31-5", lessonId: "py-31", number: 5, total: 5, difficulty: "Intermediate",
  question: "What method is used on a match object to get the actual matched text?",
  options: [".text()", ".group()", ".value()", ".result()"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! .group() retrieves the actual string that matched the pattern.",
  explanationError: "Incorrect. Recall the example: match.group() was used to print the matched email.",
  hint: "Recall the exact method called in the lesson's example code."
},

/* --- QUIZ: py-32 (Final Capstone Project) --- */
{
  id: "q-py32-1", lessonId: "py-32", number: 1, total: 5, difficulty: "Intermediate",
  question: "In the ContactBook example, what data structure stores the contacts?",
  options: ["A list", "A dictionary", "A tuple", "A set"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! A dictionary maps each contact's name to their phone number.",
  explanationError: "Incorrect. self.contacts = {} initializes a dictionary, not a list.",
  hint: "Look at the curly braces used to initialize self.contacts."
},
{
  id: "q-py32-2", lessonId: "py-32", number: 2, total: 5, difficulty: "Intermediate",
  question: "What happens when find_contact() is called with a name that doesn't exist?",
  options: ["The program crashes", "It returns 'Contact not found.' due to exception handling", "It returns None silently", "It adds the contact automatically"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! The try/except block catches the KeyError and returns a friendly message instead of crashing.",
  explanationError: "Incorrect. The except KeyError block specifically handles this case gracefully.",
  hint: "Look at what happens inside the except block."
},
{
  id: "q-py32-3", lessonId: "py-32", number: 3, total: 5, difficulty: "Beginner",
  question: "Which OOP concept allows ContactBook to bundle both data (contacts) and behavior (methods) together?",
  options: ["Inheritance", "Encapsulation via classes", "Recursion", "Generators"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! Classes naturally encapsulate related data and behavior into one organized unit.",
  explanationError: "Incorrect. This bundling of data and methods within a class is a core OOP/encapsulation concept.",
  hint: "Think about the fundamental purpose of a class."
},
{
  id: "q-py32-4", lessonId: "py-32", number: 4, total: 5, difficulty: "Intermediate",
  question: "What method would you add to let users remove a contact from the ContactBook?",
  options: ["A method using 'del self.contacts[name]'", "There's no way to remove dictionary items", "Only recreating the whole class works", "Using a for loop to delete"],
  correctAnswerIndex: 0,
  explanationSuccess: "Correct! The 'del' keyword can remove a specific key-value pair from a dictionary.",
  explanationError: "Incorrect. Python's 'del' statement is the standard way to remove dictionary entries.",
  hint: "Think about a keyword specifically used to delete dictionary keys."
},
{
  id: "q-py32-5", lessonId: "py-32", number: 5, total: 5, difficulty: "Beginner",
  question: "This capstone project combines which concepts from the course?",
  options: ["Only loops", "Classes, dictionaries, and exception handling together", "Only functions", "Only variables"],
  correctAnswerIndex: 1,
  explanationSuccess: "Correct! The capstone brings together OOP, dictionaries, and error handling — key concepts from across the course.",
  explanationError: "Incorrect. This project deliberately combines multiple concepts learned throughout the course.",
  hint: "Recall the Pro Tip listing the building blocks used together."
},
];

// Community Study Groups Data
export const studyGroupsList: StudyGroup[] = [
  {
    id: "group-1",
    name: "Python Elite Creators",
    activeMembers: 34,
    avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAz2SM6xOgJF6eLelFGuT_im9a7KLyMYeYZirnQ9bIR1_S__5cDp7GV_zH8oTFZaWKgoszLrKb5PmHrpuoWrlbq3NYMRUi9a0YxbDhTnvVj7K3hHuiqtkba1jIyEJXzY3S9RdK4hSU6LNhyGsPgXoKR4R2xHYBVLWDYy8_GqIzNGbSsJNgugRV5WFPevR0fuWqfoz6g3NPKr0UqFwlZS7cmr7k70Lx5wnp8o0QuN_n-1n2lVDvXjstKI58aySmTO87Pbzc_s0y2p68"
  }
];

// Gamified Achievement Badges
export const badgesList: Badge[] = [
  {
    id: "badge-1",
    title: "12 Day Streak",
    icon: "Flame",
    colorClass: "text-orange-500 bg-orange-500/15 border-orange-500/25",
    unlocked: true
  },
  {
    id: "badge-2",
    title: "Quiz Wizard",
    icon: "Award",
    colorClass: "text-primary bg-primary/15 border-primary/25",
    unlocked: true
  },
  {
    id: "badge-3",
    title: "Sandbox Pioneer",
    icon: "Terminal",
    colorClass: "text-secondary-fixed bg-secondary-fixed/15 border-secondary-fixed/25",
    unlocked: true
  },
  {
    id: "badge-4",
    title: "Python Graduate",
    icon: "Lock",
    colorClass: "text-outline-variant bg-surface-container border-outline-variant/20",
    unlocked: false
  }
];

// Contextual Intelligent Mock AI Assistant Responses
export const getAITutorResponse = (message: string, context?: string): string => {
  const msg = message.toLowerCase();
  
  if (msg.includes("variable") || msg.includes("var")) {
    return "💡 Variables Info:\nIn Python, variables are dynamically typed (`x = 5`). Names are case-sensitive and must start with a letter or underscore.";
  }
  if (msg.includes("hint") || msg.includes("help")) {
    return "🔍 Code Bot Prompt:\nEnsure variable naming rules are clean: Letters/underscores first, no dashes, and check for consistent indentation!";
  }
  if (msg.includes("data type") || msg.includes("type")) {
    return "📊 Core Data Types:\nPython relies on Integers, Floats, Strings (text), and Booleans (True/False). Check any value's type using the `type()` function.";
  }
  if (msg.includes("indent") || msg.includes("error")) {
    return "⚠️ Syntax Alert:\nPython demands strict whitespace formatting. Always align block components inside conditionals and functions correctly!";
  }
  return "Hello! I am ByteBot, your virtual AI programming mentor. Ask me any Python syntax questions, request code explanations, or explore logic errors!";
};