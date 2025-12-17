import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import GitHubProfileViewer from './hooks/gitHubProfileViewer/gitHubProfileViewer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <GitHubProfileViewer/>
    </>
  )
}

export default App
