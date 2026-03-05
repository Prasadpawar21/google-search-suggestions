// Write your code here

import {Component} from 'react'
import SuggestionItem from '../suggestionItem'
import './index.css'

class GoogleSuggestions extends Component {
  // eslint-disable-next-line
  state = {searchedKey: ''}

  changingSearchKey = event => {
    this.setState({searchedKey: event.target.value})
  }

  clickingArrow = suggestion => {
    this.setState({searchedKey: suggestion})
  }

  render() {
    // const {searchedKey} = this.state
    const {suggestionsList} = this.props
    const {searchedKey} = this.state
    const filteredList = suggestionsList.filter(eachItem =>
      eachItem.suggestion.toLowerCase().includes(searchedKey.toLowerCase()),
    )

    return (
      <div className="container1">
        <img
          src="https://assets.ccbp.in/frontend/react-js/google-logo.png"
          alt="google logo"
          placeholder="Search Google"
          className="img-container"
        />
        <div className="container2">
          <div className="container5">
            <img
              src="https://assets.ccbp.in/frontend/react-js/google-search-icon.png"
              alt="search icon"
              className="search-icon"
            />
            <input
              type="search"
              onChange={this.changingSearchKey}
              value={searchedKey}
              className="search-bar"
              placeholder="Search Google"
            />
          </div>
          <ul className="container3">
            {filteredList.map(eachItem => (
              <SuggestionItem
                eachSearchItem={eachItem}
                key={eachItem.id}
                clickingArrow={this.clickingArrow}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}
export default GoogleSuggestions
