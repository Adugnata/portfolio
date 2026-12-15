import './css/App.css';
import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Education from './components/Education';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import Blog from './components/Blog';
import data from './data/data.json';

export default function App() {
    return (
        <BrowserRouter>
            <div className="site">
                <Header name={data.name} />
                <main className="site-width site-main">
                    <Routes>
                        <Route path="/" element={<About data={data} />} />
                        <Route path="/about" element={<About data={data} />} />
                        <Route path="/skills" element={<Skills groups={data.skills} certifications={data.certifications} github={data.github} />} />
                        <Route path="/experience" element={<Experience experience={data.experience} />} />
                        <Route path="/education" element={<Education education={data.education} research={data.research} />} />
                        <Route path="/contactMe" element={
                            <section className="page contact-page">
                                <h1>Contact</h1>
                                <ContactForm />
                            </section>
                        } />
                        <Route path="/blog" element={<Blog blogData={data.blog} />} />
                    </Routes>
                </main>
                <Footer name={data.name} linkedin={data.linkedin} />
            </div>
        </BrowserRouter>
    );
}
