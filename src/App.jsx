import Hero from "./components/Hero/Hero"
import Navbar from "./components/Navbar/Navbar"
import Section from "./components/Section/Section"


function App() {
  return (
    <>
     <Navbar />
     <Hero />
    <Section title="Top Albums" />
    <Section title="New Albums" />

    </>
  )
}

export default App
