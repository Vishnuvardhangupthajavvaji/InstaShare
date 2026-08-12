import './index.css'

const UserStory = props => {
  const {userName, storyUrl} = props
  // console.log(userName, storyUrl)
  return (
    <div className="slick-item">
      <img className="user-story-img" src={storyUrl} alt={userName} />
      <p className="user-story-name">{userName}</p>
    </div>
  )
}
export default UserStory
