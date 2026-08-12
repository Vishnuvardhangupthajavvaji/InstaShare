import {useState, useEffect} from 'react'
import {Link, useNavigate, NavLink} from 'react-router-dom'
import {FaSearch} from 'react-icons/fa'
import Cookies from 'js-cookie'
import {GiHamburgerMenu} from 'react-icons/gi'
import {IoIosCloseCircle} from 'react-icons/io'

import './index.css'

const Header = () => {
  const [searchInput, setSearchInput] = useState('')
  // const [active, setActive] = useState({home: false, profile: false})
  const [hamburgerOn, setHamburgerOn] = useState(() => {
    const hamburger = localStorage.getItem('hamburgerOn')
    return hamburger === 'true' ? true : false
  })
  const [searchbarOn, setSearchbarOn] = useState(() => {
    const searchbar = localStorage.getItem('searchbarOn')
    return searchbar === 'true' ? true : false
  })
  const navigate = useNavigate()
  const onChangeInput = event => {
    setSearchInput(event.target.value)
  }
  const onSearch = () => {
    const url = `/posts?search=${searchInput}`
    navigate(url)
  }
  const onLogout = () => {
    Cookies.remove('jwt_token')
    navigate('/login', {replace: true})
  }
  if (document.getElementById('hamburgerIcon')?.style.display === 'none') {
    localStorage.removeItem('hamburgerOn')
    localStorage.removeItem('searchbarOn')
    console.log('removed hamburger, searchbar')
  }
  // useEffect(() => {
  //   return () => {
  //     localStorage.removeItem('hamburgerOn')
  //     localStorage.removeItem('searchbarOn')
  //   }
  // })

  // const setHamburgerOn = () => {
  //   let hamburgerOn = localStorage.getItem('hamburgerOn')
  //   hamburgerOn = hamburgerOn === 'true' ? 'false' : 'true'

  //   localStorage.setItem('hamburgerOn', hamburgerOn)
  // }

  // const setSearchbarOn = () => {
  //   let searchbarOn = JSON.parse(localStorage.getItem('searchbarOn'))
  //   searchbarOn =
  // }

  // const setLive = e => {
  //   e.target.style.color = 'blue'
  // }
  return (
    <>
      <div className="header">
        <div className="header-logo-part">
          {
            <Link to="/">
              <img
                className="header-logo"
                src="https://res.cloudinary.com/dw8nqm6h9/image/upload/v1785903057/logo_ab20hz.png"
                alt="website logo"
              />
            </Link>
          }
          <h1 className="login-title">Insta Share</h1>
        </div>
        <div className="desktop-view-header-options">
          <div className="input-search">
            <input
              type="search"
              name="searchbar"
              id="searchbar"
              value={searchInput}
              onChange={onChangeInput}
              placeholder="Search Caption"
            />
            <button className="search-icon" onClick={onSearch}>
              <FaSearch testid="searchIcon" color="#989898" />
            </button>
          </div>
          {/*<ul>
          <li>
            <Link
              to="/"
              style={{
                textDecoration: 'none',
                fontWeight: 500,
                fontSize: '14px',
                color: '#000000',
              }}
              onClick={e => setLive(e)}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              id="profile"
              to="/my-profile"
              style={{
                textDecoration: 'none',
                fontWeight: 500,
                fontSize: '14px',
                color: '#000000',
              }}
              onClick={e => setLive(e)}
            >
              Profile
            </Link>
          </li>
        </ul>*/}
          <ul>
            <li>
              <NavLink
                to="/"
                style={({isActive}) => ({
                  textDecoration: 'none',
                  fontWeight: 500,
                  fontSize: '14px',
                  color: isActive ? '#4094EF' : '#000',
                })}
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/my-profile"
                style={({isActive}) => ({
                  textDecoration: 'none',
                  fontWeight: 500,
                  fontSize: '14px',
                  color: isActive ? '#4094EF' : '#000',
                })}
              >
                Profile
              </NavLink>
            </li>
          </ul>
          <button className="logout-btn" onClick={onLogout}>
            Logout
          </button>
        </div>
        <div
          className="mobile-view-hamburger"
          id="hamburgerIcon"
          onClick={() => {
            hamburgerOn &&
              (localStorage.setItem('searchbarOn', 'false'),
              setSearchbarOn(false))
            localStorage.setItem('hamburgerOn', String(!hamburgerOn))
            setHamburgerOn(prev => !prev)
          }}
        >
          <GiHamburgerMenu size={24} />
        </div>
      </div>

      <div
        className="mobile-view-options-container"
        style={{display: hamburgerOn ? 'block' : 'none'}}
      >
        <div
          className={`mobile-view-options ${
            hamburgerOn && !searchbarOn ? 'show-mobile-options' : ''
          }`}
        >
          <NavLink
            to="/"
            style={({isActive}) => ({
              textDecoration: 'none',
              fontWeight: 500,
              fontSize: '14px',
              color: isActive ? '#4094EF' : '#000',
            })}
          >
            Home
          </NavLink>

          <p
            onClick={() => {
              localStorage.setItem('searchbarOn', String(!searchbarOn))
              setSearchbarOn(prev => !prev)
            }}
          >
            <Link to="/emptysearch" className="mobile-search-text">
              search
            </Link>
          </p>

          <NavLink
            to="/my-profile"
            style={({isActive}) => ({
              textDecoration: 'none',
              fontWeight: 500,
              fontSize: '14px',
              color: isActive ? '#4094EF' : '#000',
            })}
          >
            Profile
          </NavLink>

          <button className="logout-btn" onClick={onLogout}>
            Logout
          </button>

          <IoIosCloseCircle
            size={25}
            onClick={() => {
              localStorage.setItem('hamburgerOn', 'false')
              setHamburgerOn(false)
            }}
          />
        </div>
        <div
          className="mobile-input-search"
          style={{display: hamburgerOn && searchbarOn ? 'flex' : 'none'}}
        >
          <input
            type="search"
            name="searchbar"
            id="searchbar"
            value={searchInput}
            onChange={onChangeInput}
            placeholder="Search Caption"
          />
          <button className="search-icon" onClick={onSearch}>
            <FaSearch testid="searchIcon" color="#989898" />
          </button>
        </div>
      </div>
    </>
  )
}
export default Header
