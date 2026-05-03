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
  if(read)
    read = "READ";
  else 
    read = "NOT READ";

  let book = new Book(title, author, pages, read);
  myLibrary.push(book);
}

function showBooks(){
  let div = document.querySelector(".mainDiv");
  
  while (div.firstChild) {
    div.removeChild(div.firstChild);
  }

  myLibrary.forEach(elem => {
    let childDiv = document.createElement("div");
    let button = document.createElement("button");
    let read = document.createElement("button");
    let status = document.createElement("p");
    status.className = "status";
    status.innerText = elem.read;
    read.innerText = "Change Status";
    read.className = "read";
    button.innerText = "Remove";
    button.className = "remove";
    childDiv.id = elem.uuid;

    for (const [key, value] of Object.entries(elem)) {
      if(["title", "author", "pages"].includes(key)){
          childDiv.innerText += value;
          childDiv.innerText += ", ";
      }
    }

    childDiv.appendChild(status);
    childDiv.appendChild(read);
    childDiv.appendChild(button);
    div.appendChild(childDiv);

    read.addEventListener("click", e => {
      let p = e.target.parentElement.querySelector("p");

      if(p.innerText == "READ")
        p.innerText = "NOT READ";
      else
        p.innerText = "READ";
    });

    button.addEventListener("click", e => {
      e.target.parentElement.remove();
    });
  });
}

addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 295, false);
addBookToLibrary("Harry Potter", "Mos Craciun", 400, true);
showBooks();

let body = document.querySelector("body");
let button = document.createElement("button");
button.innerText = "Add New Book";
body.appendChild(button);

button.addEventListener("click", e => {
  let form = document.createElement("form");
  form.method = "post";
  ["title", "author", "pages"].forEach(elem => {
    let label = document.createElement("label");
    let input = document.createElement("input");
    let br = document.createElement("br");
    label.htmlFor = elem;
    label.innerText = elem + ": ";
    if(elem == "pages")
      input.type = "number";
    else
      input.type = "text";
    input.id = elem;
    input.name = elem;
    input.required = true;
    form.append(label, input, br);
  });

  let submit = document.createElement("input");
  let br = document.createElement("br");
  submit.type = "submit";
  submit.value = "Submit";
  form.append(br, submit);
  body.appendChild(form);

  form.addEventListener("submit", e => {
    e.preventDefault();
    const formData =  new FormData(form);
    let title = formData.get("title");
    let author = formData.get("author");
    let pages = formData.get("pages");
    addBookToLibrary(title, author, pages, false);
    showBooks();
    form.remove();
  });
});