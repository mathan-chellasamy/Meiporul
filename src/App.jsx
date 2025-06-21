import React from 'react'
import Header from '././utils/Header/Header';
import Home from '././component/Home/Home';
import Footer from '././utils/Footer/Footer';
import About from '././component/About/About';
import Products from '././component/Products/Products';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Solutions from '././component/Solutions/Solutions';
import Careers from '././component/Careers/Careers';
import Interns from './component/Interns/Interns';
import Contact from '././component/Contact/Contact';
import Services from '././component/Services/Services';
import Moresolution from '././component/moresolution/moresolution'
import Positions from './component/Positions/Positions';
import Login from './component/login/Login';
import Signup from './component/Signup/Signup';  
import Jobdesfe from './component/Jobdescription/Jobdesfe';
import Jobdesbe from './component/Jobdescription/Jobdesbe';
import Jobdescdevops from './component/Jobdescription/Jobdescdevops';
import Jobdescdigi from './component/Jobdescription/Jobdescdigi';
import Jobdescmobile from './component/Jobdescription/Jobdescmobile';
import Morebrand from './component/Morebranding/Morebrand';
import Moredesign from './component/Moredesign/Moredesign';
import Moredevelopment from './component/Moredevelopment/Moredevelopment';
import Moremarket from './component/Moremarket/Moremarket';
import ITservices from './component/ITservices/ITservices'; 
import CIVILservices from './component/CIVILservices/CIVILservices';
import Engineeringservices from './component/Engineeringservices/Engineeringservices'; 
import Mechanicalservices from './component/Mechanicalservices/Mechanicalservices'; 
import Others from './component/Others/Others'; 
import Networksolutions from './component/Networksolutions/Networksolutions';
import Softwaresolutions from './component/Softwaresolutions/Softwaresolutions';
import Testingsolutions from './component/Testingsolutions/Testingsolutions';
import Webdesigning from './component/Webdesigning/Webdesigning';
import Domainregistration from './component/Domainregistration/Domainregistration';



function App() {
  return (
    <>
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/services" element={<Services />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/moresolution" element={<Moresolution />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/interns" element={<Interns />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/positions" element={<Positions />} />
          <Route path='/login' element={<Login />} />
          <Route path='/signup' element={<Signup/>}/>
          <Route path='/jobdescfe' element={<Jobdesfe/>}/>
          <Route path='/jobdescbe' element={<Jobdesbe/>}/>
          <Route path='/jobdescdevops' element={<Jobdescdevops/>}/>
          <Route path='/jobdescdigi' element={<Jobdescdigi/>}/>
          <Route path='/jobdescmobile' element={<Jobdescmobile/>}/>
          <Route path="/morebrand" element={<Morebrand/>}/>
          <Route path='/moredesign' element={<Moredesign/>}/>
          <Route path='/moredev' element={<Moredevelopment/>}/>
          <Route path='/moremarket' element={<Moremarket/>}/>
          <Route path='/itservices' element={<ITservices/>}/> 
          <Route path='/civilservices' element={<CIVILservices/>}/>
          <Route path='/engineeringservices' element={<Engineeringservices/>}/> 
          <Route path='/mechanicalservices' element={<Mechanicalservices/>}/> 
          <Route path='/others' element={<Others/>}/> 
          <Route path='/networksolutions' element={<Networksolutions/>}/> 
          <Route path='/softwaresolutions' element={<Softwaresolutions/>}/> 
          <Route path='/testingsolutions' element={<Testingsolutions/>}/> 
          <Route path='/webdesigning' element={<Webdesigning/>}/> 
          <Route path='/domainregistration' element={<Domainregistration/>}/> 
        </Routes>

      </Router>
      {/* <Header /> */}
      {/* <Home />
      <Footer /> */}
    </>
  )
}
export default App;
