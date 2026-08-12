import {useState} from 'react'
import Cookies from 'js-cookie'
import {Link} from 'react-router'

import CommentSection from '../CommentSection'
import PostActions from '../PostActions'

import './index.css'

const Post = props => {
  const {
    post_id,
    user_id,
    user_name,
    profile_pic,
    post_details,
    likes_count,
    comments,
    created_at,
  } = props.eachpost
  const [isLiked, setIsLiked] = useState(true)
  const [likesCount, setLikesCount] = useState(likes_count)
  const jwt_token = Cookies.get('jwt_token')

  const onLikeButton = async () => {
    setIsLiked(prev => !prev)
    isLiked ? setLikesCount(prev => prev + 1) : setLikesCount(prev => prev - 1)

    const likeApiUrl = `https://apis.ccbp.in/insta-share/posts/${post_id}/like`
    const options = {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${jwt_token}`,
      },
      body: JSON.stringify({
        like_status: isLiked,
      }),
    }
    const response = await fetch(likeApiUrl, options)
    const data = await response.json()
    // console.log(data)
  }

  return (
    <div className="post-container">
      {
        <Link
          to={`/users/${user_id}`}
          style={{textDecoration: 'none', color: '#000000'}}
        >
          <div className="post-user-details">
            <div className="status-feature">
              <img
                className="user-profile-icon"
                src={profile_pic}
                alt="post author profile"
              />
            </div>
            <p className="user-name">{user_name}</p>
          </div>
        </Link>
      }
      <div className="post-image-container">
        <img className="post-image" src={post_details.image_url} alt="post" />
      </div>
      <div className="likes-comments-time-container">
        <PostActions onLikeButton={onLikeButton} isLiked={isLiked} />
        <p className="likes-count">{likesCount} likes</p>
        <p className="post-caption">{post_details.caption}</p>
        <div className="comments-container">
          <CommentSection comments={comments} />
        </div>
        <p className="post-created-at">{created_at}</p>
      </div>
    </div>
  )
}

export default Post
