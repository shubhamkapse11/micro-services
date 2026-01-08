import Navbar from "./components/Navbar"
import CreateSnippt from "./components/CreateSnippt"
function App() {

  return (
    <main className="flex flex-col min-h-screen ">
      <Navbar className='mt-4' />
      <CreateSnippt />
    </main>
  )
}

export default App
