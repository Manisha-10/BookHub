import {Routes, Route, Navigate} from 'react-router-dom'
import LoginPage from './components/LoginPage'
import HomeRoute from './components/HomeRoute'
import ProtectedRoute from './components/ProtectedRoute'
import BookShelvesRoute from './components/BookShelvesRoute'
import BookItemDetails from './components/BookItemDetails'

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <HomeRoute />
          </ProtectedRoute>
        }
      />

      <Route
        path="/shelf"
        element={
          <ProtectedRoute>
            <BookShelvesRoute />
          </ProtectedRoute>
        }
      />

      <Route
        path="/books/:id"
        element={
          <ProtectedRoute>
            <BookItemDetails />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}

export default App