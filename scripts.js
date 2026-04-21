const myLibrary = [];

function Book(title, author, pages, read) {
  // the constructor...
  if(!new.target)
    return "use the keyword 'new'";
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
  this.info = function() {
  	let r = "not read yet";
  	if(this.read)
    	r = "read";
  	return this.title +  " by " + this.author + ", " + this.pages + " pages, " + r;
  };
}

function addBookToLibrary(book) {
  // take params, create a book then store it in the array
  myLibrary.push(book);
}

let book1 = new Book("bla", "asd", 100, true);
addBookToLibrary(book1);