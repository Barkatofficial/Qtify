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

      <Section
        title="Songs"
        type="songs"
        apiEndpoint="https://qtify-backend.labs.crio.do/songs"
        genresEndpoint="https://qtify-backend.labs.crio.do/genres"
      />
    </>
  )
}

export default App
