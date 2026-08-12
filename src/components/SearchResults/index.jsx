import {useEffect, useState} from 'react'
import {useSearchParams} from 'react-router'
import Cookies from 'js-cookie'
import {TailSpin} from 'react-loader-spinner'

import Header from '../Header'
import Post from '../Post'
import FailureView from '../FailureView'

import './index.css'
import apiStatusConstants from '../../constants/APIConstants'

const SearchResults = () => {
  const [searchParams] = useSearchParams()

  const jwt_token = Cookies.get('jwt_token')
  const [searchResults, setSearchResults] = useState([])
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)
  const [reload, setReload] = useState(false)

  useEffect(() => {
    const getSearchedPosts = async () => {
      setApiStatus(apiStatusConstants.inProgress)
      const searchPostsApi = `https://apis.ccbp.in/insta-share/posts?search=${searchParams.get(
        'search',
      )}`
      const options = {
        headers: {
          Authorization: `Bearer ${jwt_token}`,
        },
      }
      try {
        const response = await fetch(searchPostsApi, options)
        const data = await response.json()
        if (response.ok) {
          setSearchResults(data.posts)
          setApiStatus(apiStatusConstants.success)
          // console.log(data.posts)
        } else {
          setApiStatus(apiStatusConstants.failure)
        }
      } catch (e) {
        setApiStatus(apiStatusConstants.failure)
      }
    }
    getSearchedPosts()
  }, [reload, searchParams.get('search')])
  // console.log(userpostList)

  return (
    <>
      <Header />
      {apiStatus === apiStatusConstants.failure && (
        <FailureView reload={reload} setReload={setReload} />
      )}
      {apiStatus === apiStatusConstants.inProgress && (
        <div className="loader-container-search-posts" data-testid="loader">
          <TailSpin
            height={50}
            width={50}
            color="#4094EF"
            ariaLabel="loading"
          />
        </div>
      )}

      {searchResults.length === 0 ? (
        <div className="search-notfound-container">
          <img
            className="search-notfound-image"
            src="https://res.cloudinary.com/dw8nqm6h9/image/upload/v1786041236/Group_1_udtd5v.png"
            alt="search not found"
          />
          <h1 className="search-notfound-heading">Search Not Found</h1>
          <p className="search-notfound-para">
            Try different keyword or search again
          </p>
        </div>
      ) : (
        <div className="search-results-render">
          <h1 className="search-results-title">Search Results</h1>
          <div className="search-results-posts">
            {searchResults?.map(post => (
              <Post key={post.post_id} eachpost={post} />
            ))}
          </div>
        </div>
      )}
    </>
  )
}
export default SearchResults
