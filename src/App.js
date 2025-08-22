import {Component} from 'react'

import './App.css'

const apiUrlPackages = 'https://apis.ccbp.in/tg/packages'

class App extends Component {
  state = {
    isLoading: true,
    packages: [],
  }

  componentDidMount() {
    this.getPackages()
  }

  getPackages = async () => {
    const response = await fetch(apiUrlPackages)
    if (response.ok) {
      const data = await response.json()
      this.setState({
        packages: data.packages,
        isLoading: false,
      })
    }
  }

  render() {
    const {isLoading, packages} = this.state

    return (
      <div>
        <h1>Travel Guide</h1>

        {isLoading ? (
          <div data-testid="loader">Loading...</div>
        ) : (
          <ul>
            {packages.map(pkg => (
              <li key={pkg.id}>
                <img src={pkg.image_url} alt={pkg.name} />
                <h1>{pkg.name}</h1>
                <p>{pkg.description}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    )
  }
}

export default App
