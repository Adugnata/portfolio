import React from 'react';
import '../css/Article.css';
import architectureImage from '../image/architecture.png';
function Blog({ blogData: blog }) {
    return (
        <article className="page blog-container">
            <h1 className="blog-title">{blog.title}</h1>
            <img src={architectureImage} alt="AWS architecture for the portfolio and contact form" className="blog-architecture-image"/>
            {blog.sections.map((section, index) => (
                <div className="blog-section" key={index}>
                    {section.subtitle && <h2 className="blog-subtitle">{section.subtitle}</h2>}
                    <p className="blog-content">{section.content}</p>
                </div>
            ))}
        </article>
    );
}

export default Blog;
