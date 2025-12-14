const library = [];
const cardContainer = document.querySelector("#container");

function Book(author, title, pages, readStatus) {
  this.author = author;
  this.title = title;
  this.pages = pages;
  this.readStatus = readStatus;
  this.id = crypto.randomUUID();
}

function addBook(author, title, pages, readStatus) {
  library.push(new Book(author, title, pages, readStatus));
}

function createCard(book) {
  let card = document.createElement("div");
  card.classList.add("card");

  let title = document.createElement("h4");
  title.classList.add("title");
  title.textContent = book.title;
  card.appendChild(title);

  let infoDiv = document.createElement("div");
  card.appendChild(infoDiv);

  for (let i = 0; i < 3; i++) {
    let p = document.createElement("p");
    p.classList.add("card-label");
    if (i == 0) p.textContent = `Author: ${book.author}`;
    if (i == 1) p.textContent = `No. Pages: ${book.pages}`;
    if (i == 2 && book.readStatus == false) {
      p.textContent = "Status: Not read";
      p.classList.add("red");
    } else if (i == 2 && book.readStatus == true) {
      p.textContent = "Status: Read";
      p.classList.add("green");
    }
    infoDiv.appendChild(p);
  }
  let buttonDiv = document.createElement("div");
  card.appendChild(buttonDiv);
  let readBtn = document.createElement("button");
  readBtn.classList.add("card-btn");
  readBtn.textContent = "Read";

  let removeBtn = document.createElement("button");
  removeBtn.classList.add("card-btn");
  removeBtn.textContent = "Remove";

  readBtn.addEventListener("click", () => {
    if (book.readStatus == true) book.readStatus = false;
    else if (book.readStatus == false) book.readStatus = true;
    cardContainer.replaceChildren();
    library.forEach((b) => cardContainer.appendChild(createCard(b)));
  });

  removeBtn.addEventListener("click", () => {
    const index = library.findIndex((b) => b.id === book.id);
    if (index > -1) library.splice(index, 1);
    cardContainer.replaceChildren();
    library.forEach((b) => cardContainer.appendChild(createCard(b)));
  });

  buttonDiv.append(readBtn, removeBtn);

  return card;
}

addBook("James Clear", "Atomic Habits", 320, false);
addBook("David J. Schwartz", "The Magic of Thinking Big", 228, false);
addBook("Rhonda Byrne", "The Secret", 198, false);

document.querySelector("#add-book").addEventListener("click", () => {
  const author = document.querySelector("#author").value;
  const title = document.querySelector("#title").value;
  const pages = parseInt(document.querySelector("#pages").value, 10);

  if (author !== "" && title !== "" && !isNaN(pages)) {
    addBook(author, title, pages, false);
    cardContainer.replaceChildren();
    library.forEach((book) => {
      cardContainer.appendChild(createCard(book));
    });

    document.querySelector("#author").value = "";
    document.querySelector("#title").value = "";
    document.querySelector("#pages").value = "";
  }
});

library.forEach((book) => {
  cardContainer.appendChild(createCard(book));
});
