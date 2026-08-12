import Header from '../Header'
import UserStories from '../UserStories'
import PostsList from '../PostsList'

import './index.css'

const Home = () => {
  return (
    <>
      <Header />
      <div className="home-container">
        <UserStories />
        <PostsList />
      </div>
    </>
  )
}
export default Home
