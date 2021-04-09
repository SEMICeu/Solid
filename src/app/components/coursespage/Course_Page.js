import React from 'react'
import { useParams } from 'react-router-dom';

import COURSE_TITLE from "./Course_Tile"

const Course_Page = () => {
    const { uni_id } = useParams();
    const { subject_id } = useParams();
    return (
        <div className="content container">
            <h3>What is Accounting?</h3>
            <p>
                Accounting is one of the backbones of the modern world, and the backbone of business. Behind every successful company is a skilled accountant – who understands how to use their knowledge of finance, mathematics, statistics, and economics to grow a business.
            </p>
            <p>
                Accounting is a highly specialised subject, but is about much more than just numbers. It looks specifically at the daily flow of money in and out of a business, keeping an eye on the balance and avoiding any future challenges.
                </p>
            <p>
                As one of the oldest and safest professions, often referred to as a ‘job for life’, a degree in accountancy will certain give you a wide variety of career options once you graduate.</p>
            <h3>Our Programs</h3>
            <div className="row">
                <COURSE_TITLE title="Accounting and Finance (Extended), BA Hons" discription="Our accounting and finance degree provides sound knowledge in financial and management accounting. Study in Europe for top career opportunities." subtitle="Full time,  Sandwich" />
                <COURSE_TITLE title="Accounting and Finance, BA Hons" discription="Our accounting and finance degree provides sound knowledge in financial and management accounting. Study in Europe for top career opportunities." subtitle="Full time, Part time, Sandwich" />
                <COURSE_TITLE title="Accounting and Finance, BA Hons (Year 3 Direct Entry)" discription="Our accounting and finance degree provides sound knowledge in financial and management accounting. Study in Europe for top career opportunities." subtitle="Full time" />
                <COURSE_TITLE title="Finance and Investment Banking (Extended), BSc Hons" discription="Our accounting and finance degree provides sound knowledge in financial and management accounting. Study in Europe for top career opportunities." subtitle="Part time" />
                
            </div>
        </div>
    )
}

export default Course_Page
