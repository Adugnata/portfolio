import React from 'react';
import original from '../image/architecture.png';

export default function Architecture() {
    return (
        <figure className="architecture" aria-label="Portfolio architecture">
            <div className="architecture-scroll" role="region" aria-label="Full architecture diagram" tabIndex={0}>
                <div className="architecture-canvas">
                    <img src={original} width="822" height="494"
                        alt="Original AWS diagram with visitor, browser, Route 53, CloudFront, Certificate Manager, S3 and the former API Gateway, Lambda and SES contact form." />
                    <svg viewBox="0 0 822 494" role="img" aria-label="The browser runs the Google tag, which sends events to Google Analytics 4 for private reporting.">
                        <defs>
                            <marker id="event-arrow" viewBox="0 0 8 8" refX="7" refY="4"
                                markerWidth="6" markerHeight="6" orient="auto">
                                <path d="M0 0L8 4L0 8Z" fill="#ffc36c" />
                            </marker>
                        </defs>
                        <g fill="none" stroke="#ffc36c" strokeWidth="1.5" markerEnd="url(#event-arrow)">
                            <path d="M158 179V142H51V104" />
                            <path d="M79 57H135" />
                            <path d="M195 57H262" />
                        </g>
                        <g fill="#ffc36c" fontSize="11">
                            <text x="103" y="134">Page views</text>
                            <text x="107" y="48">Events</text>
                        </g>
                        <g transform="translate(51 57)">
                            <path fill="#4285f4" d="M0-27L27 0L0 27L-27 0Z" />
                            <path fill="none" stroke="white" strokeWidth="3" d="M-6-7L-13 0L-6 7M6-7L13 0L6 7M2-10L-2 10" />
                        </g>
                        <g transform="translate(165 57)">
                            <rect x="9" y="-26" width="15" height="51" rx="7.5" fill="#f9ab00" />
                            <rect x="-9" y="-9" width="15" height="34" rx="7.5" fill="#e8710a" />
                            <circle cx="-19" cy="17" r="7.5" fill="#e8710a" />
                        </g>
                        <g transform="translate(295 56)" stroke="#89d4b4" strokeWidth="3" fill="none">
                            <rect x="-20" y="-5" width="40" height="29" rx="5" />
                            <path d="M-12-5V-13A12 12 0 0 1 12-13V-5M0 7V15" />
                            <circle cy="7" r="2" />
                        </g>
                        <g fill="white" fontSize="13">
                            <text x="51" y="98">Google tag</text>
                            <text x="165" y="98">Google Analytics 4</text>
                            <text x="295" y="98">Private reports</text>
                        </g>
                        <rect x="476" y="148" width="342" height="151" rx="8" stroke="#cabfb0" strokeDasharray="5 5" fill="none" />
                        <text x="647" y="137" fill="#e5d8c7" fontSize="13">Original contact form · Retired</text>
                    </svg>
                </div>
            </div>
            <figcaption>
                <span className="diagram-hint">Scroll horizontally to see the full diagram. </span>
                The gold arrows trace GA4 events from the browser. Route 53 handles DNS, and CloudFront serves the site from S3.
                The dashed box marks the former contact form.
            </figcaption>
        </figure>
    );
}
