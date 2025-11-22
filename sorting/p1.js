// create a book data array, with object as each value, name, year, genre, number of pages

const books = [
  {
    name: "To Kill a Mockingbird",
    year: 1960,
    genre: "Fiction",
    pages: 281
  },
  {
    name: "1984",
    year: 1949,
    genre: "Dystopian",
    pages: 328
  },
  {
    name: "The Great Gatsby",
    year: 1925,
    genre: "Classic",
    pages: 180
  },
  {
    name: "The Catcher in the Rye",
    year: 1951,
    genre: "Fiction",
    pages: 214
  },
  {
    name: "Moby Dick",
    year: 1851,
    genre: "Adventure",
    pages: 635
  }
];



books.sort(customLogic)  // nlog(n)

function customLogic(obj1, obj2) {
     
    if(obj1.pages < obj2.pages){
        return 1
    }
    else{
        return -1
    }
}

console.log(books)


