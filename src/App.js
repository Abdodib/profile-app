import React, { Component } from "react"
import "./App.css"

class App extends Component {
  constructor(props) {
    super(props)
    this.state = {
      Person: {
        fullName: "John Doe",
        bio: "Passionate software developer who loves React and clean code.",
        imgSrc:
          "https://upload.wikimedia.org/wikipedia/commons/7/7c/Profile_avatar_placeholder_large.png",
        profession: "Full Stack Developer",
      },
      shows: false,
      mountedTime: 0,
    }
    this.timer = null
  }

  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState((prevState) => ({
        mountedTime: prevState.mountedTime + 1,
      }))
    }, 1000)
  }

  componentWillUnmount() {
    
    clearInterval(this.timer)
  }

  toggleProfile = () => {
    this.setState((prevState) => ({
      shows: !prevState.shows,
    }))
  }

  render() {
    const { Person, shows, mountedTime } = this.state

    return (
      <div className="App" style={{ textAlign: "center", padding: "20px" }}>
        <h1>React Class Component Example</h1>
        <button
          onClick={this.toggleProfile}
          style={{
            padding: "10px 20px",
            marginBottom: "20px",
            cursor: "pointer",
          }}
        >
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        {shows && (
          <div
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "20px",
              width: "300px",
              margin: "0 auto",
            }}
          >
            <img
              src={Person.imgSrc}
              alt="profile"
              style={{ width: "100px", borderRadius: "50%" }}
            />
            <h2>{Person.fullName}</h2>
            <p>
              <strong>Profession:</strong> {Person.profession}
            </p>
            <p>{Person.bio}</p>
          </div>
        )}

        <h3>Component mounted since: {mountedTime} seconds</h3>
      </div>
    )
  }
}

export default App
