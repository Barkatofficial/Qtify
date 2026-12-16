import Hero from "./components/Hero/Hero"
import Navbar from "./components/Navbar/Navbar"
import Section from "./components/Section/Section"
const API_BASE_URL = "https://qtify-backend.labs.crio.do";

function App() {
  return (
    <>
     <Navbar />
     <Hero />
      <Section
        title="Top Albums"
        apiEndpoint={`${API_BASE_URL}/albums/top`}
      />

      <Section
        title="New Albums"
        apiEndpoint={`${API_BASE_URL}/albums/new`}
      />

    </>
  )
}

export default App
