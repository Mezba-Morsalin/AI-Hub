
import './App.css'
import Model from './assets/components/Ai Models/model'
import Banner from './assets/components/Banner/banner'
import Footer from './assets/components/Footer/footer';
import Navbar from './assets/components/Navbar/navbar'
const models = fetch('model.json').then(res => res.json());
function App() {
  return (
    <>
      <Navbar></Navbar>
      <Banner></Banner>
      <Model key={models.id} models={models}></Model>
      <Footer></Footer>
    </>
  )
}

export default App
