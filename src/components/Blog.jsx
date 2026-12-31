import React from 'react';
import { Link } from 'react-router-dom';
import '../css/Article.css';
import Architecture from './Architecture';

function Blog({ blogData: blog }) {
    return (
        <article className="page blog-container">
            <h1 className="blog-title">{blog.title}</h1>
            <p className="blog-content">{blog.intro}</p>
            <Architecture />
            {blog.sections.map((section, index) => (
                <div className="blog-section" key={index}>
                    {section.subtitle && <h2 className="blog-subtitle">{section.subtitle}</h2>}
                    <p className="blog-content">{section.content}</p>
                </div>
            ))}
            <Link className="work-link" to="/mind">Research &amp; publications →</Link>
        </article>
    );
}

export default Blog;
