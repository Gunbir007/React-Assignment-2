import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useParams
} from "react-router-dom";
import "./App.css";

const books = [
  {
    id: 1,
    title: "It Starts With Us",
    author: "Colleen Hoover",
    description:
      "A sequel to 'It Ends With Us', this story follows Lily and Atlas as they navigate a second chance at love while dealing with past relationships.",
    imageUrl: "https://imgs.search.brave.com/xJP8ZQzQ8kCcKYBe2LIvspV6Dt8o6GBv3RQ8fRDE9lE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9raXRh/YmNvcm5lci5pbi93/cC1jb250ZW50L3Vw/bG9hZHMvMjAyNC8w/My9JdC1TdGFydHMt/V2l0aC1Vcy53ZWJw"
  },
  {
    id: 2,
    title: "It Ends With Us",
    author: "Colleen Hoover",
    description:
      "A powerful story about love and resilience as Lily Bloom navigates an abusive relationship and confronts her past.",
    imageUrl: "https://imgs.search.brave.com/xScj15MlcYKFtDQdGg_-G1_LnfHndqQcdUVCe9M1KHw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/Y29sbGVlbmhvb3Zl/ci5jb20vY2RuL3No/b3AvZmlsZXMvSXRF/bmRzd2l0aFVzXzY1/OXgxMDI0LmpwZz92/PTE2OTE5NTkzNzk"
  },
  {
    id: 3,
    title: "Verity",
    author: "Colleen Hoover",
    description:
      "A psychological thriller where a writer uncovers disturbing secrets while finishing another author's manuscript.",
    imageUrl: "https://imgs.search.brave.com/yWKygfpTq-bDc-68YOk2wLTJ0bwZ_X9tlVN6Y3NPkAQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMtbmEuc3NsLWlt/YWdlcy1hbWF6b24u/Y29tL2ltYWdlcy9J/LzcxQ0RNUWN2S2lM/LmpwZw"
  },
  {
    id: 4,
    title: "Paper Towns",
    author: "John Green",
    description:
      "A coming-of-age mystery where Quentin searches for Margo, discovering deeper truths about life and identity.",
    imageUrl: "https://imgs.search.brave.com/1yX61Tc7F6Jyc3E3sOa1_XutFyj36nbwfZm-WlleiMM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL00v/TVY1Qk1qRTJPRFF4/T0RNd09GNUJNbDVC/YW5CblhrRnRaVGd3/TkRZNU5qWTNOREVA/LmpwZw"
  },
  {
    id: 5,
    title: "The Fault in Our Stars",
    author: "John Green",
    description:
      "A touching story of Hazel and Augustus, two teens who fall in love while dealing with illness.",
    imageUrl: "https://imgs.search.brave.com/sdzxa6iAo1hy_vTpUP7HBS3z433MDGkRhME9BP7E5ac/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/cHVibGlzaGVyc3dl/ZWtseS5jb20vY292/ZXIvOTc4MDUyNTQ3/ODgxMg"
  }
];

function BookList() {
  return (
    <div className="container">
      <h1>Book Explorer</h1>
      <div className="book-list">
        {books.map((book) => (
          <div className="book-card" key={book.id}>
            <h3>{book.title}</h3>
            <p>{book.author}</p>
            <Link to={`/books/${book.id}`} className="read-more-btn">
              Read More
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

function BookDetail() {
  const { id } = useParams();
  const book = books.find((b) => b.id === parseInt(id));

  if (!book) return <h2>Book not found</h2>;

  const isFirstBook = book.title === "It Starts With Us";
  const isVerity = book.title === "Verity";
  const isFaultInOurStars = book.title === "The Fault in Our Stars";
  const isPaperTowns = book.title === "Paper Towns";

  return (
    <div className="container">
      <div className={`book-detail ${isFirstBook ? "book-detail-blue" : ""} ${isVerity ? "book-detail-green" : ""} ${isFaultInOurStars ? "book-detail-light-blue" : ""} ${isPaperTowns ? "book-detail-blue-yellow" : ""}`}>
        <img src={book.imageUrl} alt={book.title} />
        <h2>{book.title}</h2>
        <h4>by {book.author}</h4>
        <p>{book.description}</p>
        <Link to="/" className={`back-link ${isFirstBook ? "back-link-blue" : ""} ${isVerity ? "back-link-green" : ""} ${isFaultInOurStars ? "back-link-light-blue" : ""} ${isPaperTowns ? "back-link-blue-yellow" : ""}`}>
          ⬅ Back to List
        </Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<BookList />} />
        <Route path="/books/:id" element={<BookDetail />} />
      </Routes>
    </Router>
  );
}