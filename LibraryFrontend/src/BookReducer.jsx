const initialLibrary = [
  {
    book: 'The Hitchhiker\'s Guide to the Galaxy',
    author: 'Douglas Adams',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQA98WiZjgmCuDTqtF8SLmX63FOkD3Rm4DOIw&s',
    category: 'Science Fiction',
    available: true
  },
  {
    book: 'Pride and Prejudice',
    author: 'Jane Austen',
    img: 'https://m.media-amazon.com/images/I/81Scutrtj4L._UF1000,1000_QL80_.jpg',
    category: 'Classic',
    available: true
  },
  {
    book: '1984',
    author: 'George Orwell',
    img: 'https://m.media-amazon.com/images/I/61HkdyBpKOL._UF1000,1000_QL80_.jpg',
    category: 'History',
    available: true
  },
  {
    book: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    img: 'https://m.media-amazon.com/images/I/71t2jj68CXL._UF1000,1000_QL80_.jpg',
    category: 'Classic',
    available: true
  },
  {
    book: 'The Lord of the Rings',
    author: 'J.R.R. Tolkien',
    img: 'https://m.media-amazon.com/images/I/81j4C6j3dRL.jpg',
    category: 'Fantasy',
    available: true
  },
  {
    book: 'Dune',
    author: 'Frank Herbert',
    img: 'https://m.media-amazon.com/images/I/71oO1E-XPuL.jpg',
    category: 'Science Fiction',
    available: true
  },
  {
    book: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    img: 'https://m.media-amazon.com/images/I/71V1cA2fiZL._UF1000,1000_QL80_.jpg',
    category: 'Classic',
    available: true
  },
  {
    book: 'Harry Potter and the Sorcerer\'s Stone',
    author: 'J.K. Rowling',
    img: 'https://m.media-amazon.com/images/I/81DI+BAN2SL._UF1000,1000_QL80_.jpg',
    category: 'Fantasy',
    available: false
  },
  {
    book: 'The Alchemist',
    author: 'Paulo Coelho',
    img: 'https://m.media-amazon.com/images/I/617lxveUjYL._UF1000,1000_QL80_.jpg',
    category: 'Philosophical Fiction',
    available: true
  },
  {
    book: 'A Court of Thorns and Roses',
    author: 'Sarah J. Maas',
    img: 'https://m.media-amazon.com/images/I/81rJtdRBSFL._UF1000,1000_QL80_.jpg',
    category: 'Fantasy Romance',
    available: true
  },
  {
    book: 'It Ends with Us',
    author: 'Colleen Hoover',
    img: 'https://m.media-amazon.com/images/I/91CqNElQaKL.jpg',
    category: 'Romance',
    available: true
  },
  {
    book: 'Atomic Habits',
    author: 'James Clear',
    img: 'https://m.media-amazon.com/images/I/81F90H7hnML.jpg',
    category: 'Motivation',
    available: false
  },
  {
    book: 'The Midnight Library',
    author: 'Matt Haig',
    img: 'https://m.media-amazon.com/images/I/81J6APjwxlL.jpg',
    category: 'Motivation',
    available: true
  },
  {
    book: 'The Seven Husbands of Evelyn Hugo',
    author: 'Taylor Jenkins Reid',
    img: 'https://m.media-amazon.com/images/I/71pIEVU3EeL.jpg',
    category: 'History',
    available: true
  },
  {
    book: 'Project Hail Mary',
    author: 'Andy Weir',
    img: 'https://m.media-amazon.com/images/I/81zD9kaVW9L._UF1000,1000_QL80_.jpg',
    category: 'Science Fiction',
    available: true
  },
  {
    book: 'Circe',
    author: 'Madeline Miller',
    img: 'https://m.media-amazon.com/images/I/91c0yRVm+0L._UF1000,1000_QL80_.jpg',
    category: 'Mythology',
    available: true
  },
  {
    book: 'Where the Crawdads Sing',
    author: 'Delia Owens',
    img: 'https://m.media-amazon.com/images/I/81e+mSqZvnL.jpg',
    category: 'Fiction',
    available: true
  },
  {
    book: 'Normal People',
    author: 'Sally Rooney',
    img: 'https://m.media-amazon.com/images/I/61nFGO425OL._UF1000,1000_QL80_.jpg',
    category: 'Motivation',
    available: true
  },
  {
    book: 'Eleanor Oliphant Is Completely Fine',
    author: 'Gail Honeyman',
    img: 'https://m.media-amazon.com/images/I/81NamvANplL._UF1000,1000_QL80_.jpg',
    category: 'Motivation',
    available: false
  },
  {
    book: 'The Handmaid\'s Tale',
    author: 'Margaret Atwood',
    img: 'https://m.media-amazon.com/images/I/61SpcaD4poL.jpg',
    category: 'Classic',
    available: true
  },
];
 function BookReducer(state=initialLibrary,action){
    if(action.type==='Add_Book'){
      return [...state,action.payload];
    }
    if(action.type==='Available_Add'){
      return state.map((book)=>{
        if(book.book === action.payload.book){
          return{
            ...book,
            available:true,
          }
        }
        return book;
      })
    }
    return state;
 }

 export default BookReducer