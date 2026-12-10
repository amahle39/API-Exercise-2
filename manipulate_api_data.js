 // TODO: Fetch all books and use filter() to keep only the Fantasy books

 const BASE_URL = "https://matthew-dean-brown.github.io/lifechoices_api";

async function getBooks() {
    try {

        let response = await fetch(BASE_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        let data = await response.json();

        let books = data.books;
        let authors = data.authors;
        let loans = data.loans;

        let fantasyBooks = books.filter(book => book.genre === "Fantasy");

        console.log("Fantasy books:", fantasyBooks);


 // TODO: Use sort() to order the books by rating, highest first

        let sortedBooks = [...books].sort((a, b) => b.rating - a.rating);

        console.log("Books by rating:", sortedBooks);


// TODO: Use find() to get the first book published before 1950

        let oldBook = books.find(book => book.year < 1950);

        console.log("First book before 1950:", oldBook);


// TODO: Use reduce() to work out the average number of pages, rounded to one decimal place

        let totalPages = books.reduce((total, book) => total + book.pages, 0);

        let averagePages = (totalPages / books.length).toFixed(1);

        console.log("Average pages:", averagePages);


// TODO: Fetch the authors and add an authorName property to each book using its authorId

        let booksWithAuthors = books.map(book => {
            let author = authors.find(author => author.id === book.authorId);

            return {
                ...book,
                authorName: author.name
            };
        });

        console.log("Books with author names:", booksWithAuthors);


// TODO: Fetch a single author by id (/authors/6) and use filter() on the books to list the titles they wrote

        let author = authors.find(author => author.id === 6);

        let authorBooks = books.filter(book => book.authorId === 6);

        console.log("Author:", author.name);

        authorBooks.forEach(book => {
            console.log(book.title);
        });


// TODO: Fetch the loans for one member using a query string (/loans?memberId=1) and log how many books they have borrowed 

        let memberLoans = loans.filter(loan => loan.memberId === 1);

        console.log("Books borrowed by member 1:", memberLoans.length);


    } catch (error) {
        console.log("Something went wrong: " + error.message);
    }
}

getBooks();
