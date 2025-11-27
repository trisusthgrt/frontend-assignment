import Sidebar from './components/Sidebar'
import Header from './components/Header'
import People from './components/People'
import './App.css'

function App() {
  return (
    <div className="app">
      <Sidebar />
      <div className="main-content">
        <div className="main-panel">
          <Header />
          <People />
        </div>
      </div>
    </div>
  )
}

export default App
