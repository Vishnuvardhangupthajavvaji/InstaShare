import './index.css'

const FailureView = props => {
  const {reload, setReload} = props
  return (
    <div className="api-failure">
      <img
        className="api-failure-img"
        src={
          'https://res.cloudinary.com/dw8nqm6h9/image/upload/v1786041317/Group_7522_klrtie.png'
        }
        alt=""
      />
      <p className="api-failure-para">Something went wrong. Please try again</p>
      <button
        className="api-try-again-btn"
        onClick={() => setReload(!reload)}
        type="button"
      >
        Try again
      </button>
    </div>
  )
}
export default FailureView
