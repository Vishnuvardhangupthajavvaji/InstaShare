import {BsHeart} from 'react-icons/bs'
import {FcLike} from 'react-icons/fc'
import {FaShareAlt} from 'react-icons/fa'
import {FaRegComment} from 'react-icons/fa6'

import './index.css'

const PostActions = props => {
  const {onLikeButton, isLiked} = props
  return (
    <div className="icons-container">
      <button className="like-button" onClick={onLikeButton}>
        {isLiked ? <BsHeart testid="likeIcon" /> : <FcLike />}
      </button>
      <FaRegComment />
      <FaShareAlt />
    </div>
  )
}

export default PostActions
