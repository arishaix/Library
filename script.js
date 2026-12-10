const bookLibrary = document.querySelector(".book-lib");
const bookDialog = document.getElementById("bookDialog");
const bookForm = document.getElementById("bookForm");
const title = document.getElementById("title");
const author = document.getElementById("author");
const pages = document.getElementById("pages");
const isRead = document.getElementById("isRead");
const addBtn = document.getElementById("addBookBtn");
const cancelBtn = document.getElementById("cancelBtn");

let myLibrary = [];

function Book(title, author, pagesCount, isRead) {
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pagesCount = pagesCount;
  this.isRead = isRead;
  this.info = function () {
    return `${this.title} by ${this.author},${this.pagesCount} pages, ${this.isRead} yet`;
  };
}

Book.prototype.toggleRead = function () {
  if (this.isRead == "not read") {
    this.isRead = "is read";
  } else {
    this.isRead = "not read";
  }
};

function addBookToLibrary(title, author, pagesCount, isRead) {
  const book = new Book(title, author, pagesCount, isRead);
  myLibrary.push(book);
}

addBookToLibrary("HP", "JKR", "600", "is read");
addBookToLibrary("The Hobbit", "JRR Tolkien", 310, "is read");
addBookToLibrary("1984", "George Orwell", 328, "is read");
addBookToLibrary("Dune", "Frank Herbert", 688, "not read");
addBookToLibrary("The Great Gatsby", "F. Scott Fitzgerald", 180, "is read");
addBookToLibrary("Project Hail Mary", "Andy Weir", 496, "not read");

console.log(myLibrary);
console.log(bookLibrary);

function displayBooks() {
  bookLibrary.innerHTML = "";
  myLibrary.forEach((book) => {
    const bookCard = document.createElement("div");
    bookCard.classList.add("book-card");
    bookLibrary.appendChild(bookCard);
    const bookName = document.createElement("h3");
    bookName.classList.add("book-title");
    const removeBook = document.createElement("button");
    removeBook.innerText = "X";
    removeBook.setAttribute("data-book-id", book.id);
    removeBook.addEventListener("click", (event) => {
      const bookID = event.currentTarget.getAttribute("data-book-id");
      deleteBook(bookID);
    });
    const toggleReadBtn = document.createElement("button");
    toggleReadBtn.innerText = "Change Read Status";
    toggleReadBtn.setAttribute("data-book-id", book.id);
    toggleReadBtn.addEventListener("click", (event) => {
      const bookID = event.currentTarget.getAttribute("data-book-id");
      toggleReadSwitch(bookID);
    });
    const bookAuthor = document.createElement("h4");
    bookAuthor.classList.add("book-author");
    const bookPages = document.createElement("h5");
    bookPages.classList.add("book-pages");
    const bookStatus = document.createElement("h5");
    bookStatus.classList.add("book-status");
    bookName.innerText = book.title;
    bookAuthor.innerText = book.author;
    bookPages.innerText = book.pagesCount;
    bookStatus.innerText = book.isRead;
    bookCard.append(
      bookName,
      bookAuthor,
      bookPages,
      bookStatus,
      removeBook,
      toggleReadBtn,
    );
  });
}
displayBooks();

function deleteBook(id) {
  myLibrary = myLibrary.filter((book) => book.id !== id);
  displayBooks();
}
function toggleReadSwitch(id) {
  const book = myLibrary.find((book) => book.id === id);
  book.toggleRead();
  displayBooks();
}
addBtn.addEventListener("click", () => {
  bookDialog.showModal();
});

bookForm.addEventListener("submit", (event) => {
  event.preventDefault();
  let titleValue = title.value;
  let authorValue = author.value;
  let pagesValue = pages.value;
  let isReadValue = isRead.checked ? "is read" : "not read";
  addBookToLibrary(titleValue, authorValue, pagesValue, isReadValue);
  displayBooks();
  bookForm.reset();
  bookDialog.close();
});

cancelBtn.addEventListener("click", () => {
  bookForm.reset();
  bookDialog.close();
});
