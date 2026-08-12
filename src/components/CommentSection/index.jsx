import './index.css'

const CommentSection = props => {
  const {comments} = props
  return (
    <>
      {comments.map(eachComment => (
        <p className="comment-para">
          <span className="comment-username">{eachComment.user_name}</span>{' '}
          {eachComment.comment}
        </p>
      ))}
    </>
  )
}

export default CommentSection
