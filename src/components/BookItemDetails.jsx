// import {useEffect, useState} from 'react'
// import {useParams} from 'react-router-dom'
// import HeaderComponent from './HeaderComponent'

// function BookItemDetails() {
//   const {id} = useParams()

//   const [book, setBook] = useState(null)
//   const [isLoading, setIsLoading] = useState(true)
//   const [isError, setIsError] = useState(false)

//   const getBookDetails = async () => {
//     setIsLoading(true)
//     setIsError(false)

//     const jwtToken = document.cookie
//       .split('; ')
//       .find(row => row.startsWith('jwt_token='))
//       ?.split('=')[1]

//     const options = {
//       method: 'GET',
//       headers: {
//         Authorization: `Bearer ${jwtToken}`,
//       },
//     }

//     try {
//       const response = await fetch(
//         `https://apis.ccbp.in/book-hub/books/${id}`,
//         options,
//       )

//       const data = await response.json()

//       if (response.ok) {
//         setBook(data.book_details)
//       } else {
//         setIsError(true)
//       }
//     } catch (error) {
//       setIsError(true)
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   useEffect(() => {
//     getBookDetails()
//   }, [id])

//   if (isLoading) {
//     return (
//       <div className="loader-container" data-testid="loader">
//         <p>Loading...</p>
//       </div>
//     )
//   }

//   if (isError) {
//     return (
//       <div>
//         <img
//           src="https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png"
//           alt="failure view"
//           width="250"
//         />

//         <h2>Something went wrong</h2>

//         <button type="button" onClick={getBookDetails}>
//           Try Again
//         </button>
//       </div>
//     )
//   }

//   return (
//     <div>
//       <HeaderComponent />

//       <div>
//         <img
//           src={book.cover_pic}
//           alt={book.title}
//           width="250"
//         />

//         <h1>{book.title}</h1>

//         <p>Author: {book.author_name}</p>

//         <p>Rating: {book.rating}</p>

//         <p>Read Status: {book.read_status}</p>

//         <h2>About Book</h2>
//         <p>{book.about_book}</p>

//         <h2>About Author</h2>
//         <p>{book.about_author}</p>
//       </div>
//     </div>
//   )
// }

// export default BookItemDetails



import {useEffect, useState} from 'react'
import {useParams} from 'react-router-dom'
import HeaderComponent from './HeaderComponent'
import './BookItemDetails.css'

function BookItemDetails() {
  const {id} = useParams()

  const [book, setBook] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isError, setIsError] = useState(false)

  const getBookDetails = async () => {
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
        `https://apis.ccbp.in/book-hub/books/${id}`,
        options,
      )

      const data = await response.json()

      if (response.ok) {
        setBook(data.book_details)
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
    getBookDetails()
  }, [id])

  if (isLoading) {
    return (
      <div className="details-loader" data-testid="loader">
        <p>Loading...</p>
      </div>
    )
  }

  if (isError) {
    return (
      <div className="details-failure">
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png"
          alt="failure view"
          className="failure-image"
        />

        <h2>Something went wrong</h2>

        <button
          type="button"
          className="try-again-button"
          onClick={getBookDetails}
        >
          Try Again
        </button>
      </div>
    )
  }

  return (
    <div className="details-page">
      <HeaderComponent />

      <main className="details-container">
        <section className="book-details-card">
          <div className="book-details-top">
            <img
              src={book.cover_pic}
              alt={book.title}
              className="details-book-image"
            />

            <div className="book-main-info">
              <h1 className="details-title">
                {book.title}
              </h1>

              <p className="details-author">
                By {book.author_name}
              </p>

              <p className="details-rating">
                ⭐ {book.rating}
              </p>

              <p className="details-status">
                {book.read_status}
              </p>
            </div>
          </div>

          <div className="about-section">
            <h2>About Book</h2>

            <p>{book.about_book}</p>
          </div>

          <div className="about-section">
            <h2>About Author</h2>

            <p>{book.about_author}</p>
          </div>
        </section>
      </main>
    </div>
  )
}

export default BookItemDetails