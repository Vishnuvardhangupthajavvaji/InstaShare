import {useNavigate} from 'react-router'

import './index.css'

const NotFound = () => {
  const navigate = useNavigate()
  const onHomePageBtn = () => {
    navigate('/')
  }

  return (
    <div className="notfound-container">
      <img
        className="notfound-image"
        src="https://res.cloudinary.com/dw8nqm6h9/image/upload/v1786005084/Group_sk9oyp.png"
        alt="page not found"
      />
      <h1 className="notfound-heading">Page Not Found</h1>
      <p className="notfound-para">
        we are sorry, the page you requested could not be found.
        <br />
        Please go back to the homepage.
      </p>
      <button className="notfound-button" onClick={onHomePageBtn}>
        Home Page
      </button>
    </div>
  )
}

export default NotFound
