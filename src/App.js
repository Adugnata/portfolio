import './css/App.css';
import React from 'react';
import {BrowserRouter as Router, Route, Routes} from 'react-router-dom';
import Header from './components/Header';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Education from './components/Education';
import ContactForm from './components/ContactForm';

import data from './data/data.json';
import Footer from "./components/Footer";
import Blog from "./components/Blog";


function ContactMe() {
    return (
        <div>
            <ContactForm/>
        </div>
    );
}


function App() {
    return (
        <Router>
            <div className="app-shell">
                <Header name={data.name}/>
                <main>
                    <Routes>
                        <Route path="/" element={<About data={data}/>}/>
                        <Route path="/about" element={<About data={data}/>}/>
                        <Route path="/skills" element={<Skills skills={data.skills}/>}/>
                        <Route path="/experience" element={<Experience experience={data.experience}/>}/>
                        <Route path="/education" element={<Education education={data.education}/>}/>
                        <Route path="/contactMe" element={<ContactMe/>}/>
                        <Route path="/blog" element={<Blog blogData={data.blog}/>}/>
                    </Routes>
                </main>
                <Footer/>
            </div>
        </Router>
    );
}

export default App;
