import React, { Component } from 'react';
import './App.css';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      person: {
        fullName: 'fahd graine',
        bio: 'Full-stack developer trained at GoMyCode, with experience in React and Node.js. Passionate about creating user-friendly applications and solving complex problems.',
        imgSrc: 'https://avatars.githubusercontent.com/u/206947106?s=400&u=c13b5567ab9c5621b1bbeffaddce5326084da23e&v=4',
        profession: 'Software Developer'
      },
      shows: false,
      timeInterval: 0
    };
    this.intervalId = null;
  }

  componentDidMount() {
    // Start the timer when component mounts
    this.intervalId = setInterval(() => {
      this.setState(prevState => ({
        timeInterval: prevState.timeInterval + 1
      }));
    }, 1000);
  }

  componentWillUnmount() {
    // Clear the interval when component unmounts
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  toggleShow = () => {
    this.setState(prevState => ({
      shows: !prevState.shows
    }));
  }

  formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}h ${minutes}m ${secs}s`;
    } else if (minutes > 0) {
      return `${minutes}m ${secs}s`;
    } else {
      return `${secs}s`;
    }
  }

  render() {
    const { person, shows, timeInterval } = this.state;

    return (
      <div className="App">
        <header className="App-header">
          <h1>React Class Component Profile</h1>
          
          <div className="timer">
            <p>Time since component mounted: {this.formatTime(timeInterval)}</p>
          </div>

          <button 
            onClick={this.toggleShow}
            className="toggle-button"
          >
            {shows ? 'Hide Profile' : 'Show Profile'}
          </button>

          {shows && (
            <div className="profile-card">
              <img 
                src={person.imgSrc} 
                alt={person.fullName}
                className="profile-image"
              />
              <h2>{person.fullName}</h2>
              <h3>{person.profession}</h3>
              <p className="bio">{person.bio}</p>
            </div>
          )}
        </header>
      </div>
    );
  }
}

export default App;
