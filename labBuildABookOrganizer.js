let books = [
    {
      title: "Alpha",
      authorName: "Tom Clear",
      releaseYear: 1989
    },
    {
      title: "Beta",
      authorName: "John Cloudy",
      releaseYear: 2007
    },
    {
      title: "Charlie",
      authorName: "Fabio Storms",
      releaseYear: 1999
    }
  ];
  
  function sortByYear(book1, book2) {
    if(book1.releaseYear < book2.releaseYear) {
      return -1;
    }else if(book1.releaseYear > book2.releaseYear) {
      return 1;
    }else {
      return 0;
    }
  }
  
  let filteredBooks = books.filter(book => book.releaseYear > 1990);
  
  filteredBooks.sort(sortByYear);