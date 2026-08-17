import {useEffect, useState} from 'react'
import {useNavigate} from 'react-router-dom'
import HeaderComponent from './HeaderComponent'
import TopRatedBookItem from './TopRatedBookItem'
import './HomeRoute.css'

function HomeRoute() {
  const [books, setBooks] = useState([])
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

    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    try {
      const response = await fetch(
        'https://apis.ccbp.in/book-hub/top-rated-books',
        options,
      )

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
  }, [])

  const renderLoadingView = () => (
    <div className="home-loader" data-testid="loader">
      <p>Loading...</p>
    </div>
  )

  const renderFailureView = () => (
    <div className="home-failure">
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png"
        alt="failure view"
        className="failure-image"
      />

      <h2>Something went wrong</h2>

      <button
        type="button"
        className="try-again-button"
        onClick={getBooks}
      >
        Try Again
      </button>
    </div>
  )

  const renderSuccessView = () => (
    <section className="top-rated-section">
      <h2 className="top-rated-heading">
        Top Rated Books
      </h2>

      <div className="top-rated-books">
        {books.map(book => (
          <TopRatedBookItem
            key={book.id}
            book={book}
          />
        ))}
      </div>
    </section>
  )

  const renderHomeContent = () => {
    if (isLoading) {
      return renderLoadingView()
    }

    if (isError) {
      return renderFailureView()
    }

    return renderSuccessView()
  }

  return (
    <div className="home-page">
      <HeaderComponent />

      <main className="home-container">
        <section className="hero-section">
          <div className="hero-content">
            <h1 className="hero-heading">
              Welcome to Book Hub
            </h1>

            <p className="hero-description">
              Find your next favourite book and explore our
              collection.
            </p>

            <button
              type="button"
              className="find-books-button"
              onClick={() => navigate('/shelf')}
            >
              Find Books
            </button>
          </div>
        </section>

        {renderHomeContent()}
      </main>
    </div>
  )
}

export default HomeRoute