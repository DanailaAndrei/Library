const myLibrary = [];

function Book(title, author, pages, read) {
  if(!new.target)
    return "use the keyword 'new'";
  this.uuid = crypto.randomUUID();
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

function addBookToLibrary(title, author, pages, read) {
  let book = new Book(title, author, pages, read);
  myLibrary.push(book);
}

function showBooks(){
  let div = document.querySelector("div");
  myLibrary.forEach(elem => {
    let childDiv = document.createElement("div");
    childDiv.innerText = elem.title;
    div.appendChild(childDiv);
  });
}

addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 295, false);
addBookToLibrary("Harry Potter", "Mos Craciun", 400, true);
showBooks();