import './css/App.css';
import React, { useEffect, useRef, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import { Life, Body, Mind } from './components/Life';
import Zema from './components/Zema';
import About from './components/About';
import Certifications from './components/Certifications';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Education from './components/Education';
import Footer from './components/Footer';
import Blog from './components/Blog';
import data from './data/data.json';

function SkillsRoute() {
    const { hash, search } = useLocation();
    if (hash === '#certifications-title') return <Navigate replace to={'/certifications' + search} />;
    return <Skills groups={data.skills} />;
}

function PageNavigation() {
    const { pathname, hash } = useLocation();
    const previous = useRef(pathname);
    useEffect(() => {
        const content = document.getElementById('content');
        const heading = content.querySelector('h1')?.textContent;
        document.title = pathname === '/' || pathname === '/about'
            ? data.name + ' | ' + data.title
            : heading ? heading + ' | ' + data.name : data.name;
        if (previous.current !== pathname && !hash) {
            content.focus({ preventScroll: true });
            document.scrollingElement?.scrollTo?.(0, 0);
        }
        previous.current = pathname;
    }, [pathname, hash]);
    return null;
}

export default function App() {
    const [night, setNight] = useState(true);
    return (
        <BrowserRouter>
            <div className="site">
                <PageNavigation />
                <Header night={night} onToggleSky={() => setNight(value => !value)} />
                <main id="content" className="site-width site-main" tabIndex={-1}>
                    <Routes>
                        <Route path="/" element={<About data={data} night={night} />} />
                        <Route path="/about" element={<About data={data} night={night} />} />
                        <Route element={<Life />}>
                            <Route path="/body" element={<Body />} />
                            <Route path="/mind" element={<Mind data={data} />} />
                            <Route path="/spirit" element={<Zema />} />
                        </Route>
                        <Route path="/skills" element={<SkillsRoute />} />
                        <Route path="/certifications" element={<Certifications issuers={data.certifications} />} />
                        <Route path="/experience" element={<Experience experience={data.experience} />} />
                        <Route path="/education" element={<Education education={data.education} research={data.research} />} />
                        <Route path="/blog" element={<Blog blogData={data.blog} />} />
                    </Routes>
                </main>
                <Footer name={data.name} linkedin={data.linkedin} />
            </div>
        </BrowserRouter>
    );
}
