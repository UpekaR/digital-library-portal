// Task 1 - Reverse Book Title

function reverseTitle() {
    let title = document.getElementById("title1").value;

    // Check whether the title is empty
    if (title.trim() === "") {
        document.getElementById("result1").textContent = "Please enter a book title.";
        return;
    }

    // Reverse the title
    let reversed = title.split("").reverse().join("");

    // Display the result
    document.getElementById("result1").textContent = reversed;
}

// Task 2 - Extract Characters

function extractCharacters() {
    let title = document.getElementById("title2").value.trim();

    // Check the length of the title
    if (title.length < 3) {
        document.getElementById("result2").textContent =
            "Please enter at least 3 characters.";
        return;
    }

    // Extract the characters
    let first = title.charAt(0);
    let third = title.charAt(2);
    let last = title.charAt(title.length - 1);

    // Display the result
    document.getElementById("result2").textContent =
        "First: " + first + ", Third: " + third + ", Last: " + last;
}

// Task 3 - Find the Longest Word

function findLongestWord() {
    let description = document.getElementById("description3").value.trim();

    // Check whether the description is empty
    if (description === "") {
        document.getElementById("result3").textContent =
            "Please enter a book description.";
        return;
    }

    // Split the description into words
    let words = description.split(/\s+/);
    let longest = "";

    // Find the longest word
    for (let i = 0; i < words.length; i++) {
        if (words[i].length > longest.length) {
            longest = words[i];
        }
    }

    // Display the result
    document.getElementById("result3").textContent =
        "Longest word: " + longest;
}

// Task 4 - Convert to Lowercase

function convertLowercase() {
    let title = document.getElementById("title4").value;

    // Check whether the title is empty
    if (title.trim() === "") {
        document.getElementById("result4").textContent =
            "Please enter a book title.";
        return;
    }

    // Convert to lowercase
    let lowercase = title.toLowerCase();

    // Display the result
    document.getElementById("result4").textContent = lowercase;
}

// Task 5 - Replace Author Name

function replaceAuthor() {
    let description = document.getElementById("description5").value.trim();
    let oldAuthor = document.getElementById("oldAuthor").value.trim();
    let newAuthor = document.getElementById("newAuthor").value.trim();

    // Check whether all fields are filled
    if (description === "" || oldAuthor === "" || newAuthor === "") {
        document.getElementById("result5").textContent =
            "Please fill in all fields.";
        return;
    }

    // Check whether the author exists
    if (!description.includes(oldAuthor)) {
        document.getElementById("result5").textContent =
            "Author not found.";
        return;
    }

    // Replace the author name
    let result = description.replace(oldAuthor, newAuthor);

    // Display the result
    document.getElementById("result5").textContent = result;
}

// Task 6 - Count Words and Special Symbols

function countWordsAndSymbols() {
    let description = document.getElementById("description6").value.trim();

    // Check whether the description is empty
    if (description === "") {
        document.getElementById("result6").textContent =
            "Please enter a book description.";
        return;
    }

    // Count the words
    let words = description.split(/\s+/).length;

    // Count the special symbols
    let symbols = description.match(/[^a-zA-Z0-9\s]/g);

    let symbolCount = 0;

    if (symbols !== null) {
        symbolCount = symbols.length;
    }

    // Display the result
    document.getElementById("result6").textContent =
        "Words: " + words + ", Special symbols: " + symbolCount;
}

// Task 7 - Display Book Collection

// Create an array of six books
let books = [
    "Atomic Habits",
    "Deep Work",
    "The Psychology of Money",
    "Rich Dad Poor Dad",
    "The Diary of a CEO",
    "Can't Hurt Me"
];

function displayBooks() {
    let result = document.getElementById("result7");

    // Clear the previous result
    result.innerHTML = "";

    // Display each book
    for (let i = 0; i < books.length; i++) {
        let item = document.createElement("li");
        item.textContent = books[i];
        result.appendChild(item);
    }
}

// Task 8 - Display the Fourth Book

function displayFourthBook() {

    // Get the fourth book from the array
    let book = books[3];

    // Display the result
    document.getElementById("result8").textContent = book;
}

// Task 9 - Enter Book Titles

function enterBooks() {

    // Create an empty array
    let enteredBooks = [];

    // Accept three book titles
    for (let i = 0; i < 3; i++) {
        let title = prompt("Enter book title " + (i + 1));

        // Validate the input
        if (title === null || title.trim() === "") {
            document.getElementById("result9").textContent =
                "Please enter a valid book title.";
            return;
        }

        enteredBooks.push(title);
    }

    // Get the last entered book
    let lastBook = enteredBooks[enteredBooks.length - 1];

    // Display the result
    document.getElementById("result9").textContent =
        "Last entered book: " + lastBook;
}

// Task 10 - Find Book Index

function findBookIndex() {
    let title = document.getElementById("title10").value.trim();

    // Check whether the title is empty
    if (title === "") {
        document.getElementById("result10").textContent =
            "Please enter a book title.";
        return;
    }

    // Find the index of the book
    let index = books.indexOf(title);

    // Display the result
    if (index === -1) {
        document.getElementById("result10").textContent =
            "Book not found.";
    } else {
        document.getElementById("result10").textContent =
            "Book index: " + index;
    }
}

// Task 11 - Convert Book Titles to Uppercase

function uppercaseBooks() {

    // Convert each book title to uppercase
    let uppercaseTitles = books.map(function(book) {
        return book.toUpperCase();
    });

    let result = document.getElementById("result11");

    // Clear the previous result
    result.innerHTML = "";

    // Display the converted titles
    for (let i = 0; i < uppercaseTitles.length; i++) {
        let item = document.createElement("li");
        item.textContent = uppercaseTitles[i];
        result.appendChild(item);
    }
}

// Task 12 - Remove Duplicate Book Titles

function removeDuplicates() {

    // Create a collection with duplicate titles
    let collection = [
        "Atomic Habits",
        "Deep Work",
        "Atomic Habits",
        "Rich Dad Poor Dad",
        "Deep Work"
    ];

    // Remove duplicate titles
    let uniqueBooks = [...new Set(collection)];

    // Display the original collection
    document.getElementById("original12").textContent =
        "Original collection: " + collection.join(", ");

    // Display the collection without duplicates
    document.getElementById("result12").textContent =
        "Updated collection: " + uniqueBooks.join(", ");
}

// Task 13 - Remove an Unavailable Book

function removeBook() {

    // Create a copy of the original array
    let collection = books.slice();

    let title = document.getElementById("title13").value.trim();

    // Validate the input
    if (title === "") {
        document.getElementById("result13").textContent =
            "Please enter a book title.";
        return;
    }

    // Find the index of the book
    let index = collection.indexOf(title);

    if (index === -1) {
        document.getElementById("result13").textContent =
            "Book not found.";
        return;
    }

    // Remove the selected book
    collection.splice(index, 1);

    // Display the updated collection
    document.getElementById("result13").textContent =
        "Updated collection: " + collection.join(", ");
}

// Task 14 - Insert a New Book

function insertBook() {

    // Create a copy of the original array
    let collection = books.slice();

    let title = document.getElementById("title14").value.trim();
    let position = Number(document.getElementById("position14").value);

    // Validate the book title
    if (title === "") {
        document.getElementById("result14").textContent =
            "Please enter a book title.";
        return;
    }

    // Validate the position
    if (!Number.isInteger(position) || position < 1 ||
        position > collection.length + 1) {
        document.getElementById("result14").textContent =
            "Please enter a valid position between 1 and 7.";
        return;
    }

    // Insert the new book
    collection.splice(position - 1, 0, title);

    // Display the updated collection
    document.getElementById("result14").textContent =
        "Updated collection: " + collection.join(", ");
}

// Task 15 - Library Fine Calculator

function calculateFine() {
    let first = document.getElementById("number15a").value;
    let second = document.getElementById("number15b").value;
    let operation = document.getElementById("operation15").value;
    let result;

    // Check whether both values are entered
    if (first === "" || second === "") {
        document.getElementById("result15").textContent =
            "Please enter both values.";
        return;
    }

    // Convert inputs into numbers
    let a = Number(first);
    let b = Number(second);

    // Perform the selected operation
    switch (operation) {
        case "+":
            result = a + b;
            break;

        case "-":
            result = a - b;
            break;

        case "*":
            result = a * b;
            break;

        case "/":
            if (b === 0) {
                document.getElementById("result15").textContent =
                    "Cannot divide by zero.";
                return;
            }

            result = a / b;
            break;
    }

    // Display the result
    document.getElementById("result15").textContent =
        "Result: €" + result.toFixed(2);
}

// Task 16 - Calculate Borrowing Fee

function calculateBorrowingFee() {
    let days = Number(document.getElementById("days16").value);

    // Set the borrowing fee per day
    let dailyFee = 0.50;

    // Validate the number of days
    if (!Number.isInteger(days) || days < 1) {
        document.getElementById("result16").textContent =
            "Please enter a positive whole number.";
        return;
    }

    // Calculate the total borrowing fee
    let total = days * dailyFee;

    // Display the result
    document.getElementById("result16").textContent =
        "Total borrowing fee: €" + total.toFixed(2);
}

// Task 17 - Calculate Total Book Price

function calculateBookPrice() {
    let first = document.getElementById("price17a").value;
    let second = document.getElementById("price17b").value;
    let third = document.getElementById("price17c").value;

    // Check whether all prices are entered
    if (first === "" || second === "" || third === "") {
        document.getElementById("result17").textContent =
            "Please enter all three book prices.";
        return;
    }

    // Convert inputs into numbers
    let a = Number(first);
    let b = Number(second);
    let c = Number(third);

    // Check for negative prices
    if (a < 0 || b < 0 || c < 0) {
        document.getElementById("result17").textContent =
            "Book prices cannot be negative.";
        return;
    }

    // Calculate the total price
    let total = a + b + c;

    // Display the result
    document.getElementById("result17").textContent =
        "Total book price: €" + total.toFixed(2);
}

// Task 18 - Check Book ID Palindrome

function checkPalindrome() {
    let bookId = document.getElementById("bookId18").value.trim();

    // Validate the book ID
    if (bookId === "") {
        document.getElementById("result18").textContent =
            "Please enter a book ID.";
        return;
    }

    // Reverse the book ID
    let reversed = bookId.split("").reverse().join("");

    // Compare the original and reversed ID
    if (bookId === reversed) {
        document.getElementById("result18").textContent =
            "The book ID is a palindrome.";
    } else {
        document.getElementById("result18").textContent =
            "The book ID is not a palindrome.";
    }
}

// Task 19 - Book Return Date

function calculateRemainingDays() {
    let date = document.getElementById("returnDate19").value;

    // Check whether a date is selected
    if (date === "") {
        document.getElementById("result19").textContent =
            "Please select a return date.";
        return;
    }

    // Get today's date
    let today = new Date();
    today.setHours(0, 0, 0, 0);

    // Get the selected return date
    let returnDate = new Date(date + "T00:00:00");

    // Calculate the difference in milliseconds
    let difference = returnDate - today;

    // Convert milliseconds into days
    let days = Math.round(difference / (1000 * 60 * 60 * 24));

    // Display the result
    if (days < 0) {
        document.getElementById("result19").textContent =
            "Book is overdue by " + Math.abs(days) + " day(s).";
    } else if (days === 0) {
        document.getElementById("result19").textContent =
            "The book must be returned today.";
    } else {
        document.getElementById("result19").textContent =
            "Days remaining: " + days;
    }
}

// Task 20 - Validate Membership Number

function validateMembership() {

    // Accept the membership number using a popup
    let membership = prompt("Enter your 8-digit membership number:");

    // Check whether the popup was cancelled
    if (membership === null) {
        document.getElementById("result20").textContent =
            "Input cancelled.";
        return;
    }

    // Validate exactly eight digits
    if (/^[0-9]{8}$/.test(membership)) {
        document.getElementById("result20").textContent =
            "Valid membership number: " + membership;
    } else {
        document.getElementById("result20").textContent =
            "Invalid membership number. Enter exactly 8 digits.";
    }
}

// Task 21 - Numeric and String Inputs

function checkInputTypes() {

    // Accept two values using popups
    let first = prompt("Enter the first value:");
    let second = prompt("Enter the second value:");

    let result = document.getElementById("result21");

    // Validate the inputs
    if (first === null || second === null ||
        first.trim() === "" || second.trim() === "") {
        result.textContent = "Please enter both values.";
        return;
    }

    // Check whether the inputs are numeric
    let firstNumber = Number.isFinite(Number(first));
    let secondNumber = Number.isFinite(Number(second));

    // If both inputs are numbers, add them
    if (firstNumber && secondNumber) {
        result.textContent =
            "Numeric result: " + (Number(first) + Number(second));
    }

    // If both inputs are strings, concatenate them
    else if (!firstNumber && !secondNumber) {
        result.textContent = "String result: " + first + " " + second;
    }

    // If the inputs have different types
    else {
        result.textContent = "Please enter two numbers or two strings.";
    }
}

// Task 22 - Validate Book Quantity

function validateQuantity() {
    let quantity = Number(document.getElementById("quantity22").value);

    // Check whether the quantity is a positive integer
    if (Number.isInteger(quantity) && quantity > 0) {
        document.getElementById("result22").textContent =
            "Valid book quantity: " + quantity;
    } else {
        document.getElementById("result22").textContent =
            "Please enter a positive whole number.";
    }
}

// Task 23 - Validate Member Email

function validateEmail() {
    let email = document.getElementById("email23").value.trim();

    // Define the email pattern
    let pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Check whether the email matches the pattern
    if (pattern.test(email)) {
        document.getElementById("result23").textContent =
            "Valid email address.";
    } else {
        document.getElementById("result23").textContent =
            "Please enter a valid email address.";
    }
}

// Task 24 - Library Membership Registration

// Create an array to store registered members
let members = [];

function registerMember(event) {

    // Prevent the page from reloading
    event.preventDefault();

    // Get the form values
    let name = document.getElementById("memberName").value.trim();
    let email = document.getElementById("memberEmail").value.trim();
    let phone = document.getElementById("memberPhone").value.trim();
    let category = document.getElementById("memberCategory").value;
    let date = document.getElementById("registrationDate").value;

    let result = document.getElementById("result24");

    // Validate all fields
    if (name === "" || email === "" || phone === "" ||
        category === "" || date === "") {
        result.textContent = "Please complete all fields.";
        return;
    }

    // Validate email address
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        result.textContent = "Please enter a valid email address.";
        return;
    }

    // Validate phone number
    if (!/^\+?[0-9]{8,15}$/.test(phone)) {
        result.textContent = "Please enter a valid phone number.";
        return;
    }

    // Create a member object
    let member = {
        name: name,
        email: email,
        phone: phone,
        category: category,
        date: date
    };

    // Add the member to the array
    members.push(member);

    // Display confirmation
    result.textContent = "Member registered successfully!";
}

// Task 25 - Display Registered Members

function displayMembers() {
    let table = document.getElementById("memberTable");
    let result = document.getElementById("result25");

    // Clear the previous table content
    table.innerHTML = "";

    // Check whether any members are registered
    if (members.length === 0) {
        result.textContent = "No registered members found.";
        return;
    }

    // Display each registered member
    for (let i = 0; i < members.length; i++) {
        let row = table.insertRow();

        row.insertCell().textContent = members[i].name;
        row.insertCell().textContent = members[i].email;
        row.insertCell().textContent = members[i].phone;
        row.insertCell().textContent = members[i].category;
        row.insertCell().textContent = members[i].date;
    }

    // Display the total number of members
    result.textContent = "Total registered members: " + members.length;
}

// Task 26 - Reset Membership Information

function resetMembership() {

    // Reset all form fields
    document.getElementById("membershipForm").reset();

    // Clear the registered members array
    members.length = 0;

    // Clear the table
    document.getElementById("memberTable").innerHTML = "";

    // Clear previous messages
    document.getElementById("result24").textContent = "";
    document.getElementById("result25").textContent = "";

    // Display confirmation
    document.getElementById("result26").textContent =
        "Membership information has been reset.";
}

// Task 27 - Book Object

function displayBookObject() {

    // Create a book object
    let book = {
        title: "Atomic Habits",
        author: "James Clear",
        year: 2018,
        category: "Self-development",
        available: true
    };

    // Display the book properties
    document.getElementById("result27").innerHTML =
        "<p>Title: " + book.title + "</p>" +
        "<p>Author: " + book.author + "</p>" +
        "<p>Publication year: " + book.year + "</p>" +
        "<p>Category: " + book.category + "</p>" +
        "<p>Availability: " +
        (book.available ? "Available" : "Unavailable") + "</p>";
}

// Task 28 - Book Collection Cards

function displayBookCards() {

    // Create an array of three book objects
    let bookCollection = [
        {
            title: "Atomic Habits",
            author: "James Clear",
            year: 2018,
            category: "Self-development",
            available: true
        },
        {
            title: "Deep Work",
            author: "Cal Newport",
            year: 2016,
            category: "Productivity",
            available: true
        },
        {
            title: "The Psychology of Money",
            author: "Morgan Housel",
            year: 2020,
            category: "Finance",
            available: false
        }
    ];

    let result = document.getElementById("result28");

    // Clear the previous result
    result.innerHTML = "";

    // Create a separate card for each book
    for (let i = 0; i < bookCollection.length; i++) {
        let book = bookCollection[i];

        let card = document.createElement("div");
        card.className = "book-card";

        card.innerHTML =
            "<h4>" + book.title + "</h4>" +
            "<p>Author: " + book.author + "</p>" +
            "<p>Year: " + book.year + "</p>" +
            "<p>Category: " + book.category + "</p>" +
            "<p>Status: " +
            (book.available ? "Available" : "Unavailable") + "</p>";

        result.appendChild(card);
    }
}

// Task 29 - Book Borrowing Countdown

let remainingTime = null;
let timer = null;

function startTimer() {

    // Prevent multiple timers from running
    if (timer !== null) {
        return;
    }

    // Get the starting time
    if (remainingTime === null || remainingTime === 0) {
        let seconds = Number(document.getElementById("seconds29").value);

        // Validate the input
        if (!Number.isInteger(seconds) || seconds < 1) {
            document.getElementById("result29").textContent =
                "Please enter a positive whole number.";
            return;
        }

        remainingTime = seconds;
    }

    document.getElementById("timer29").textContent =
        remainingTime + " seconds";

    document.getElementById("result29").textContent =
        "Countdown started.";

    // Update the countdown every second
    timer = setInterval(function() {
        remainingTime--;

        document.getElementById("timer29").textContent =
            remainingTime + " seconds";

        // Stop when the countdown reaches zero
        if (remainingTime === 0) {
            clearInterval(timer);
            timer = null;

            document.getElementById("result29").textContent =
                "Borrowing time has expired!";
        }
    }, 1000);
}

// Pause the countdown
function pauseTimer() {
    if (timer !== null) {
        clearInterval(timer);
        timer = null;

        document.getElementById("result29").textContent =
            "Countdown paused.";
    }
}

// Reset the countdown
function resetTimer() {
    clearInterval(timer);
    timer = null;
    remainingTime = null;

    document.getElementById("seconds29").value = 60;
    document.getElementById("timer29").textContent = "60 seconds";
    document.getElementById("result29").textContent =
        "Countdown reset.";
}

// Task 30 - Change Book Card Colour

function changeBookColour() {

    // Get the selected book
    let bookId = document.getElementById("selectedBook30").value;

    // Get the selected colour
    let colour = document.getElementById("colour30").value;

    // Change the background colour
    document.getElementById(bookId).style.backgroundColor = colour;

    // Display confirmation
    document.getElementById("result30").textContent =
        "Book card colour changed successfully.";
}