
import { useState } from 'react'
import './App.css'

import Navbar from './Components/Navbar'
import Textform from './Components/Textform'
import Alert from './Components/Alert'
import About from './Components/About'

import {
  BrowserRouter as Router,
  Routes,
  Route
} from 'react-router-dom'

const App = () => {
  const [mood, setMOOD] = useState('light')
  const [alert, setAlert] = useState(null)

  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      typ: type
    })

    setTimeout(() => {
      setAlert(null)
    }, 3000)
  }

  const togglemode = () => {
    if (mood === 'light') {
      setMOOD('dark')
      document.body.style.backgroundColor = 'grey'
      showAlert('Dark mode has been enabled', 'success')
    } else {
      setMOOD('light')
      document.body.style.backgroundColor = 'white'
      showAlert('Light mode has been enabled', 'success')
    }
  }

  return (
    <Router>
      <Navbar
        title="textutils"
        mood={mood}
        togglemode={togglemode}
      />

      <Alert alert={alert} />

      <hr />

      <div className="container my-3">
        <Routes>
          <Route
            path="/about"
            element={<About />}
          />

          <Route
            path="/"
            element={
              <Textform
                showAlert={showAlert}
                heading="Enter the text to analyse to uppercase"
                mood={mood}
              />
            }
          />
        </Routes>
      </div>
    </Router>
  )
}

export default App
