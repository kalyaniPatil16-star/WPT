import React, { Component } from 'react';

export default class String extends Component {
  constructor(props) {
    super(props);
    this.state = {
      inputText: '',
      convertedText: ''
    };

    this.handleChange = this.handleChange.bind(this);
    this.handleUpperCase = this.handleUpperCase.bind(this);
    this.handleLowerCase = this.handleLowerCase.bind(this);
    this.handleTitleCase = this.handleTitleCase.bind(this);
  }

  handleChange(event) {
    this.setState({ inputText: event.target.value });
  }

  handleUpperCase() {
    const upper = this.state.inputText.toUpperCase();
    this.setState({ convertedText: upper });
  }

  handleLowerCase() {
    const lower = this.state.inputText.toLowerCase();
    this.setState({ convertedText: lower });
  }

  handleTitleCase() {
    const titleCased = this.state.inputText
      .toLowerCase()
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
    this.setState({ convertedText: titleCased });
  }

  render() {
    return (
      <div>
        <table>
          <tbody>
            <tr>
              <th>
                <input
                  type="text"
                  placeholder="Enter text"
                  value={this.state.inputText}
                  onChange={this.handleChange}
                />
              </th>
            </tr>
            <tr>
              <td>
                <button onClick={this.handleUpperCase}>Upper Case</button>
                <button onClick={this.handleLowerCase}>Lower Case</button>
                <button onClick={this.handleTitleCase}>Title Case</button>
              </td>
            </tr>
            <tr>
              <td>
                <h2>TEXT IS: {this.state.convertedText}</h2>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  }
}
