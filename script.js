const library = [];

function Book(author, title, pages, readStatus){
    this.author = author;
    this.title = title;
    this. pages = pages;
    this.readStatus = readStatus;
    this.id = crypto.randomUUID();
}

function addBook(author, title, pages, readStatus){
    library.push(new Book(author,title,pages,readStatus));
}
