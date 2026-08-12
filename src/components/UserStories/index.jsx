import {useState, useEffect} from 'react'
import Cookies from 'js-cookie'
import Slider from 'react-slick'
import {TailSpin} from 'react-loader-spinner'

import UserStory from '../UserStory'

import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

import './index.css'
import endpoints from '../endpoints'
import apiStatusConstants from '../../constants/APIConstants'
import {reactSlickSettings} from '../../constants/UIConstants'

const UserStories = () => {
  const jwt_token = Cookies.get('jwt_token')

  const [APIstatus, setAPIstatus] = useState(apiStatusConstants.initial)
  const [userStoriesList, setUserStoriesList] = useState([])

  useEffect(() => {
    const userStories = async () => {
      setAPIstatus(apiStatusConstants.inProgress)
      const {userStoriesApi} = endpoints
      const options = {
        headers: {
          Authorization: `Bearer ${jwt_token}`,
        },
      }

      const response = await fetch(userStoriesApi, options)
      const data = await response.json()
      if (response.ok) {
        setAPIstatus(apiStatusConstants.success)
        setUserStoriesList(data.users_stories)
        // console.log('useEffect: ', data.users_stories)
      } else {
        setAPIstatus(apiStatusConstants.failure)
      }
    }
    userStories()
  }, [])
  // console.log('outer: ', userStoriesList)

  return APIstatus !== apiStatusConstants.inProgress ? (
    <div className="user-stories-container">
      <div className="slick-container-destop">
        <Slider {...reactSlickSettings}>
          {userStoriesList.map(story => {
            const {user_id, user_name, story_url} = story
            return (
              <UserStory
                key={user_id}
                userName={user_name}
                storyUrl={story_url}
              />
            )
          })}
        </Slider>
      </div>
      <div className="slick-container-mobile">
        <Slider {...reactSlickSettings} slidesToShow={4}>
          {userStoriesList.map(story => {
            const {user_id, user_name, story_url} = story
            return (
              <UserStory
                key={user_id}
                userName={user_name}
                storyUrl={story_url}
              />
            )
          })}
        </Slider>
      </div>
    </div>
  ) : (
    <div className="loader-container-stories" testid="loader">
      <TailSpin height={30} width={30} color="#4094EF" ariaLabel="loading" />
    </div>
  )
}
export default UserStories
