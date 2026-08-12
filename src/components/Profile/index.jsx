import {BsGrid3X3} from 'react-icons/bs'
import {TailSpin} from 'react-loader-spinner'
import {FaCamera} from 'react-icons/fa'

import FailureView from '../FailureView'
import Header from '../Header'

import './index.css'
import apiStatusConstants from '../../constants/APIConstants'

const Profile = props => {
  const {profileData, apiStatus, reload, setReload} = props
  const {
    user_id,
    user_name,
    profile_pic,
    followers_count,
    following_count,
    user_bio,
    posts,
    posts_count,
    stories,
  } = profileData
  const renderProfile = () => (
    <div className="my-profile-container">
      <div className="profile-top-container">
        <div className="profile-pic-details">
          <div className="profile-pic-container">
            <img className="profile-pic" src={profile_pic} alt={user_name} />
          </div>
          <div className="profile-details-container">
            <h1 className="profile-user-name">{user_name}</h1>
            <div className="stats">
              <p>{posts_count} posts</p>
              <p>{followers_count} followers</p>
              <p>{following_count} following</p>
            </div>
            <p className="profile-user-id">{user_id}</p>
            <p>{user_bio}</p>
          </div>
        </div>
        <div className="mobile-profile-pic-details">
          <div className="mobile-row1">
            <div className="mobile-col1">
              <h1 className="profile-user-name">{user_name}</h1>
              <div className="profile-pic-container">
                <img
                  className="profile-pic"
                  src={profile_pic}
                  alt={user_name}
                />
                <div className="mobile-col2">
                  <div>
                    <p>{posts_count}</p>
                    <p>posts</p>
                  </div>
                  <div>
                    <p>{followers_count}</p>
                    <p>followers</p>
                  </div>
                  <div>
                    <p>{following_count}</p>
                    <p>following</p>
                  </div>
                </div>
              </div>
              <p className="profile-user-id">{user_id}</p>
            </div>
          </div>
          <div className="mobile-row2">
            <p>{user_bio}</p>
          </div>
        </div>

        <div className="user-stories-list">
          {stories?.map(story => (
            <div className="story-img-container" key={story.id}>
              <img className="story-img" src={story.image} alt={story.id} />
            </div>
          ))}
        </div>
      </div>
      <hr />
      <div className="profile-bottom-container">
        <div className="profile-grid-posts-container">
          <BsGrid3X3 /> <span className="posts-styling">Posts</span>
        </div>
        {posts_count > 0 ? (
          <div className="profile-posts-container">
            {posts?.map(eachpost => {
              return (
                <img
                  className="profile-post-image"
                  src={eachpost.image}
                  key={eachpost.id}
                />
              )
            })}
          </div>
        ) : (
          <div className="no-posts-view">
            <div className="camera-border">
              <FaCamera className="camera" />
            </div>
          </div>
        )}
      </div>
    </div>
  )

  const loading = () => (
    <div className="loader-container-profile" data-testid="loader">
      <TailSpin height={50} width={50} color="#4094EF" ariaLabel="loading" />
    </div>
  )

  let result = null
  // switch (apiStatusConstants.failure) {
  switch (apiStatus) {
    case apiStatusConstants.success:
      result = renderProfile()
      break
    case apiStatusConstants.inProgress:
      result = loading()
      break
    case apiStatusConstants.failure:
      result = <FailureView reload={reload} setReload={setReload} />
      break
    default:
      result = 'no switch matched'
      console.log('no switch matched')
  }

  return (
    <>
      <Header />
      {result}
    </>
  )
}
export default Profile
