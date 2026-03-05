// Write your code here
import './index.css'

const SuggestionItem = props => {
  const {eachSearchItem, clickingArrow} = props
  const {id, suggestion} = eachSearchItem

  const clickingSearchResult = () => {
    clickingArrow(suggestion)
  }
  return (
    <li key={id} className="container4">
      <p>{suggestion}</p>
      <button type="button" className="button-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/diagonal-arrow-left-up.png"
          alt="arrow"
          onClick={clickingSearchResult}
          className="arrow-image"
        />
      </button>
    </li>
  )
}

export default SuggestionItem
