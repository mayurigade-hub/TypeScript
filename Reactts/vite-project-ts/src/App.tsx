import './App.css'
import { ChaiCard } from './Components/ChaiCard.tsx'

function App() {

  return (
    <>
    <div>
      <h1>Welcome to My App</h1>
    </div>
    <ChaiCard name="Green Tea" price={2.99} isSpecial={true} />
    </>
  )
}

export default App
