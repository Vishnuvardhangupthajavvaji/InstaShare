import {useEffect, useState} from 'react'
import Cookies from 'js-cookie'
import {useParams} from 'react-router'

import Profile from '../Profile'

import apiStatusConstants from '../../constants/APIConstants'

const UserDetails = () => {
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)
  const [userProfileData, setUserProfileData] = useState({})
  const [reload, setReload] = useState(false)

  const jwt_token = Cookies.get('jwt_token')
  const {id} = useParams()
  const userprofileApi = `https://apis.ccbp.in/insta-share/users/${id}`

  useEffect(() => {
    const getUserDetails = async () => {
      setApiStatus(apiStatusConstants.inProgress)
      const options = {
        headers: {
          Authorization: `Bearer ${jwt_token}`,
        },
      }

      try {
        const response = await fetch(userprofileApi, options)
        const data = await response.json()

        if (response.ok) {
          setApiStatus(apiStatusConstants.success)
          setUserProfileData(data.user_details)
        } else {
          setApiStatus(apiStatusConstants.failure)
        }
      } catch (e) {
        setApiStatus(apiStatusConstants.failure)
      }
    }
    getUserDetails()
  }, [reload])

  return (
    <Profile
      profileData={userProfileData}
      apiStatus={apiStatus}
      reload={reload}
      setReload={setReload}
    />
  )
}
export default UserDetails
