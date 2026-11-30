import React from 'react';
import '../css/blog.css';
import architectureImage from '../image/architecture.png';
function Blog({ blogData: blog }) {
    return (
        <section className="page-section blog-container">
            <div className="section-heading">
                <p className="eyebrow">Case study</p>
                <h1 className="blog-title">{blog.title}</h1>
            </div>
            <img src={architectureImage} alt="AWS architecture diagram" className="blog-architecture-image"/>
            {blog.sections.map((section, index) => (
                <article className="blog-section" key={`${section.subtitle}-${index}`}>
                    {section.subtitle && <h3 className="blog-subtitle">{section.subtitle}</h3>}
                    <p className="blog-content">{section.content}</p>
                </article>
            ))}
        </section>
    );
}

export default Blog;
