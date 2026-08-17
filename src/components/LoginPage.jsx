import {useState} from 'react'
import {useNavigate} from 'react-router-dom'
import './LoginPage.css'

function LoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [errorMsg, setErrorMsg] = useState('')

  const navigate = useNavigate()

  const loginUser = async event => {
    event.preventDefault()

    const userDetails = {
      username,
      password,
    }

    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    const response = await fetch(
      'https://apis.ccbp.in/login',
      options,
    )

    const data = await response.json()

    if (response.ok) {
      document.cookie = `jwt_token=${data.jwt_token}`
      navigate('/')
    } else {
      setErrorMsg(data.error_msg)
    }
  }

 return (
  <div className="login-container">
    <div className="login-card">
      <h1 className="login-title">Book Hub</h1>

      <form onSubmit={loginUser}>
        <label htmlFor="username">Username</label>

        <input
          id="username"
          type="text"
          placeholder="Username"
          value={username}
          onChange={event => setUsername(event.target.value)}
        />

        <label htmlFor="password">Password</label>

        <input
          id="password"
          type="password"
          placeholder="Password"
          value={password}
          onChange={event => setPassword(event.target.value)}
        />

        <button type="submit">
          Login
        </button>

        {errorMsg !== '' && (
          <p className="error-message">{errorMsg}</p>
        )}
      </form>
    </div>
  </div>
)
}

export default LoginPage


