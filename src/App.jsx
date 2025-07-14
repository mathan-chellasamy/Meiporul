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
import { AuthProvider } from './component/Context/Context';
import Scroll from './component/Scroll/Scroll';
import Forgotpassword from './component/Forgotpassword/Forgotpassword';
import Profile from './component/Profile/Profile';
import Application from './component/Application/Application';
import Freshers from './component/Freshers/Freshers';
import WorkWomen from './component/WorkWomen/WorkWomen';
import NonIt from './component/NonIt/NonIt';
import CIVILservices from './component/CIVILservices/CIVILservices';
import Domainregistration from './component/Domainregistration/Domainregistration';
import Engineeringservices from './component/Engineeringservices/Engineeringservices';
import ITservices from './component/ITservices/ITservices';
import Mechanicalservices from './component/Mechanicalservices/Mechanicalservices';
import Networksolutions from './component/Networksolutions/Networksolutions';
import Others from './component/Others/Others';
import Softwaresolutions from './component/Softwaresolutions/Softwaresolutions';
import Testingsolutions from './component/Testingsolutions/Testingsolutions';
import Webdesigning from './component/Webdesigning/Webdesigning';
import FadeInSection from './component/FadeInSection/FadeInSection';




function App() {
  return (
    <>
      <AuthProvider>
        <Router>
          <Scroll/>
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
            <Route path='/signup' element={<Signup />} />
            <Route path='/jobdescfe' element={<Jobdesfe />} />
            <Route path='/jobdescbe' element={<Jobdesbe />} />
            <Route path='/jobdescdevops' element={<Jobdescdevops />} />
            <Route path='/jobdescdigi' element={<Jobdescdigi />} />
            <Route path='/jobdescmobile' element={<Jobdescmobile />} />
            <Route path="/morebrand" element={<Morebrand />} />
            <Route path='/moredesign' element={<Moredesign />} />
            <Route path='/moredev' element={<Moredevelopment />} />
            <Route path='/moremarket' element={<Moremarket />} />
            <Route path='/forgotpassword' element={<Forgotpassword/>}/>
            {/* <Route path='/profile' element={<Profile/>}/> */}
            <Route path='/apply' element={<Application/>}/>
            <Route path='/freshers' element={<Freshers/>}/>
            <Route path='/housewives' element={<WorkWomen/>}/>
            <Route path='/nonit' element={<NonIt/>}/>
            <Route path='/civilservice' element={<CIVILservices/>}/>
            <Route path='/Domainregister' element={<Domainregistration/>}/>
            <Route path='/Engineerservice' element={<Engineeringservices/>}/>
            <Route path='/Itservice' element={<ITservices/>}/>
            <Route path ="/mechanicalservices" element={<Mechanicalservices/>}/>
            <Route path="/networksolution" element={<Networksolutions/>}/>
            <Route path='/others' element={<Others/>}/>
            <Route path="/softwaresolution" element={<Softwaresolutions/>}/>
            <Route path="/testingsolution" element={<Testingsolutions/>}/>
            <Route path="/webdesign" element={<Webdesigning/>}/>
           

          </Routes>

        </Router>
      </AuthProvider>

      {/* <Header /> */}
      {/* <Home />
      <Footer /> */}
    </>
  )
}
export default App;
