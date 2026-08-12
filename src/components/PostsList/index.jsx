import {useEffect, useState} from 'react'
import Cookies from 'js-cookie'
import {TailSpin} from 'react-loader-spinner'
import {FaExclamationTriangle} from 'react-icons/fa'

import Post from '../Post'

import './index.css'
import endpoints from '../endpoints'
import apiStatusConstants from '../../constants/APIConstants'

const PostsList = () => {
  const jwt_token = Cookies.get('jwt_token')
  const [userpostList, setUserpostList] = useState([])
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)
  const [reload, setReload] = useState(false)

  useEffect(() => {
    const {postsApi} = endpoints
    const getPostList = async () => {
      setApiStatus(apiStatusConstants.inProgress)
      const options = {
        headers: {
          Authorization: `Bearer ${jwt_token}`,
        },
      }
      try {
        const response = await fetch(postsApi, options)
        const data = await response.json()
        console.log('response : ', response)
        if (response.ok) {
          setUserpostList(data.posts)
          setApiStatus(apiStatusConstants.success)
          // console.log(data.posts)
        } else {
          setApiStatus(apiStatusConstants.failure)
        }
      } catch (e) {
        console.log(e)
        setApiStatus(apiStatusConstants.failure)
      }
    }
    getPostList()
  }, [reload])
  // console.log(userpostList)

  const renderUserPosts = () => (
    <div className="userposts-container">
      {userpostList.map(post => (
        <Post key={post.post_id} eachpost={post} />
      ))}
    </div>
  )

  const postsAPIFailure = () => (
    <div className="request-failure">
      <FaExclamationTriangle color="#4094EF" size={40} />
      <p>Something went wrong. Please try again</p>
      <button
        className="try-again-btn"
        onClick={() => setReload(!reload)}
        type="button"
      >
        Try again
      </button>
    </div>
  )

  const loading = () => (
    <div className="loader-container-posts" testid="loader">
      <TailSpin height={50} width={50} color="#4094EF" ariaLabel="loading" />
    </div>
  )

  let result = null
  switch (apiStatus) {
    // switch (apiStatusConstants.inProgress) {
    // switch (apiStatusConstants.failure) {
    case apiStatusConstants.success:
      result = renderUserPosts()
      break
    case apiStatusConstants.inProgress:
      result = loading()
      break
    case apiStatusConstants.failure:
      result = postsAPIFailure()
      break
    default:
      result = 'no switch matched'
      console.log('no switch matched')
  }

  return <> {result}</>
}

export default PostsList
