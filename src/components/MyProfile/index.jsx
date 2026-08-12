import {useEffect, useState} from 'react'
import Cookies from 'js-cookie'

import Profile from '../Profile'

import endpoints from '../endpoints'
import apiStatusConstants from '../../constants/APIConstants'

const MyProfile = () => {
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)
  const [myProfileData, setMyProfileData] = useState({})
  const [reload, setReload] = useState(false)

  const jwt_token = Cookies.get('jwt_token')
  const {myProfileApi} = endpoints
  useEffect(() => {
    const getUserDetails = async () => {
      setApiStatus(apiStatusConstants.inProgress)
      const options = {
        headers: {
          Authorization: `Bearer ${jwt_token}`,
        },
      }

      try {
        const response = await fetch(myProfileApi, options)
        const data = await response.json()

        if (response.ok) {
          setApiStatus(apiStatusConstants.success)
          setMyProfileData(data.profile)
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
      profileData={myProfileData}
      apiStatus={apiStatus}
      reload={reload}
      setReload={setReload}
    />
  )
}
export default MyProfile
