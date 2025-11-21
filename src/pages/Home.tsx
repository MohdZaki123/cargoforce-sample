import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Benefits from '../components/Benefits'
import Wchus from '../components/Wchus'
import Prices from '../components/Prices'
import Table from '../components/Table'
import Greviews from '../components/Greviews'
import GetQ from '../components/GetQ'
import Footer from '../components/Footer'

const Home = () => {
  return (
    <div className="min-h-screen bg-haze text-ink">
      <Navbar />
      <main>
        <Hero />
        <Benefits />
        <Wchus />
        <Prices />
        <Table />
        <Greviews />
        <GetQ />
      </main>
      <Footer />
    </div>
  )
}

export default Home

