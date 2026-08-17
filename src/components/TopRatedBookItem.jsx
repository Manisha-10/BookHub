import {Link} from 'react-router-dom'
import './TopRatedBookItem.css'

function TopRatedBookItem({book}) {
  return (
    <Link
      to={`/books/${book.id}`}
      className="book-link"
    >
      <div className="top-book-card">
        <img
          src={book.cover_pic}
          alt={book.title}
          className="top-book-image"
        />

        <h3 className="top-book-title">
          {book.title}
        </h3>

        <p className="top-book-author">
          {book.author_name}
        </p>

        <p className="top-book-rating">
          ⭐ {book.rating}
        </p>
      </div>
    </Link>
  )
}

export default TopRatedBookItem