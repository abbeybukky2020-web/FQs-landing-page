
import './App.css'
import profileImage from './assets/image.svg'
import emmaImage from './assets/icon-star.svg'
import minusImage from './assets/icon-minus.svg'
import plusImage from './assets/icon-plus.svg'

function App() {
  return (
    <>

  <div className='container'>
  <div className='container-image'>
  <img src={profileImage} alt="profile"/>
  </div>
  <div className='box'>
  <div className="box-header">
    <img src={emmaImage} alt="emma"/>
    <h1>FAQs</h1>
  </div>
  <div className="sub-header">
    <h3>What is Frontend Mentor, and how will it help me</h3>
    <img src={minusImage} alt="minus"/>
  </div>
  <p>Frontend Mentor offers realistic coding challenges
    to help developere improve their frontend coding skills
    with projects in HTML, CSS, JavaScript. it's suitable for all
    levels and ideal for portfolio building.
  </p>
  <div className="flex">
    <h3>Is Frontend Mentor free?</h3>
    <img src={plusImage} alt="plus"/>
  </div>
   <div className="flex">
    <h3>Can I use Frontend Mentor projects in my protfolio?</h3>
    <img src={plusImage} alt="plus"/>
  </div>
   <div className="flex">
    <h3>How can I get if I'm stuck on a challenge</h3>
    <img src={plusImage} alt="plus"/>
  </div>
  </div>
  </div>
    </>
  )
}

export default App
