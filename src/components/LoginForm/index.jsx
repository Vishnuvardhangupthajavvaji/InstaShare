import {useNavigate, Navigate} from 'react-router'
import {useState} from 'react'
import Cookies from 'js-cookie'
import endpoints from '../endpoints'

import './index.css'

const LoginForm = () => {
  const navigate = useNavigate()
  const token = Cookies.get('jwt_token')
  if (token) return <Navigate to="/" replace />

  const [userName, setUserName] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const onChangeName = event => {
    setUserName(event.target.value)
  }
  const onChangePass = event => {
    setPassword(event.target.value)
  }
  const onSubmit = async e => {
    e.preventDefault()
    const userDetails = {
      username: userName,
      password: password,
    }
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    const {loginApi} = endpoints
    const response = await fetch(loginApi, options)
    const data = await response.json()
    if (response.ok) {
      const {jwt_token} = data
      Cookies.set('jwt_token', jwt_token, {expires: 30})
      navigate('/', {replace: true})
    } else {
      setError(data.error_msg)
      console.log(data.error_msg)
      /* {
          "status_code": 404,
          "error_msg": "Username is not found"
        } */
    }
  }

  return (
    <div className="login-background">
      <div className="login-image">
        <img
          src="https://res.cloudinary.com/dw8nqm6h9/image/upload/v1785901686/Illustration_tvhnpu.png"
          alt="website login"
        />
      </div>

      <form className="login-container" onSubmit={onSubmit}>
        <div className="logo-part">
          <img
            className="login-logo"
            src="https://res.cloudinary.com/dw8nqm6h9/image/upload/v1785903057/logo_ab20hz.png"
            alt="website logo"
          />
          <h1 className="login-title">Insta Share</h1>
        </div>

        <div className="form-part">
          <div className="label-input">
            <label htmlFor="userName" type="text">
              USERNAME
            </label>
            <input
              type="text"
              name="userName"
              value={userName}
              placeholder="USERNAME"
              className="input"
              onChange={onChangeName}
            />
          </div>
          <div className="label-input">
            <label htmlFor="password" type="password">
              PASSWORD
            </label>
            <input
              type="password"
              key="*"
              name="password"
              value={password}
              placeholder="PASSWORD"
              className="input"
              onChange={onChangePass}
            />
          </div>
          <p className="login-error">{error && error}</p>
          <button className="login-btn" type="submit">
            Login
          </button>
        </div>
      </form>
    </div>
  )
}

export default LoginForm
