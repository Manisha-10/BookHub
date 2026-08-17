import {useEffect, useState} from 'react'
import {useNavigate} from 'react-router-dom'
import HeaderComponent from './HeaderComponent'
import NoBooksComponent from './NoBooksComponent'
import './BookShelvesRoute.css'

const bookshelvesList = [
  {
    id: 'ALL',
    value: 'ALL',
    label: 'All Books',
  },
  {
    id: 'READ',
    value: 'READ',
    label: 'Read',
  },
  {
    id: 'CURRENTLY_READING',
    value: 'CURRENTLY_READING',
    label: 'Currently Reading',
  },
  {
    id: 'WANT_TO_READ',
    value: 'WANT_TO_READ',
    label: 'Want to Read',
  },
]

function BookShelvesRoute() {
  const [books, setBooks] = useState([])
  const [activeShelf, setActiveShelf] = useState('ALL')
  const [searchInput, setSearchInput] = useState('')
  const [searchText, setSearchText] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [isError, setIsError] = useState(false)

  const navigate = useNavigate()

  const getBooks = async () => {
    setIsLoading(true)
    setIsError(false)

    const jwtToken = document.cookie
      .split('; ')
      .find(row => row.startsWith('jwt_token='))
      ?.split('=')[1]

    const params = new URLSearchParams()

    if (activeShelf !== 'ALL') {
      params.append('shelf', activeShelf)
    }

    if (searchText !== '') {
      params.append('search', searchText)
    }

    const apiUrl = `https://apis.ccbp.in/book-hub/books?${params.toString()}`

    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    try {
      const response = await fetch(apiUrl, options)
      const data = await response.json()

      if (response.ok) {
        setBooks(data.books)
      } else {
        setIsError(true)
      }
    } catch (error) {
      setIsError(true)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    getBooks()
  }, [activeShelf, searchText])

  const selectShelf = shelfValue => {
    setActiveShelf(shelfValue)
  }

  const searchBooks = event => {
    event.preventDefault()
    setSearchText(searchInput)
  }

  const renderLoadingView = () => (
    <div className="loader-container" data-testid="loader">
      <p>Loading...</p>
    </div>
  )

  const renderFailureView = () => (
    <div className="failure-container">
      <h2>Something went wrong</h2>

      <button type="button" onClick={getBooks}>
        Try Again
      </button>
    </div>
  )

  const renderBooks = () => {
    if (books.length === 0) {
      return <NoBooksComponent />
    }

    return (
      <div className="books-grid">
        {books.map(book => (
          <div
            key={book.id}
            className="book-card"
            onClick={() => navigate(`/books/${book.id}`)}
          >
            <img
              src={book.cover_pic}
              alt={book.title}
              className="book-image"
            />

            <h3 className="book-title">{book.title}</h3>

            <p className="book-author">
              Author: {book.author_name}
            </p>

            <p className="book-rating">
              Rating: {book.rating}
            </p>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="bookshelf-page">
      <HeaderComponent />

      <main className="bookshelf-container">
        <h1 className="bookshelf-heading">
          {activeShelf === 'ALL'
            ? 'All Books'
            : `${
                bookshelvesList.find(
                  shelf => shelf.value === activeShelf,
                )?.label
              } Books`}
        </h1>

        <div className="bookshelves-buttons">
          {bookshelvesList.map(shelf => (
            <button
              key={shelf.id}
              type="button"
              className={
                activeShelf === shelf.value
                  ? 'shelf-button active'
                  : 'shelf-button'
              }
              onClick={() => selectShelf(shelf.value)}
            >
              {shelf.label}
            </button>
          ))}
        </div>

        <form className="search-form" onSubmit={searchBooks}>
          <input
            type="search"
            className="search-input"
            placeholder="Search books"
            value={searchInput}
            onChange={event => setSearchInput(event.target.value)}
          />

          <button
            type="submit"
            className="search-button"
            data-testid="searchButton"
          >
            Search
          </button>
        </form>

        {isLoading && renderLoadingView()}

        {!isLoading && isError && renderFailureView()}

        {!isLoading && !isError && renderBooks()}
      </main>
    </div>
  )
}

export default BookShelvesRoute