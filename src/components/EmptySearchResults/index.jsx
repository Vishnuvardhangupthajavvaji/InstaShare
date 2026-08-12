import './index.css'

import Header from '../Header'

const EmptySearchResults = () => {
  return (
    <>
      <Header />
      <div className="empty-search-container">
        <img
          className="empty-search-image"
          src="https://res.cloudinary.com/dlsq8ojnt/image/upload/v1786185695/Frame_1473_hevlj9.png"
          alt="search"
        />
        <p className="empty-search-para">Search Results will be appear here</p>
      </div>
    </>
  )
}

export default EmptySearchResults
