import React from 'react'
import COURSE_MAIN from "./courses/Course_Main";
import NEWS_MAIN from "../news/News_Main"

import { useParams } from 'react-router-dom';

const Landing_Page = () => {
    console.log("landing", useParams())
    return (
        <div className="content container">            
            <div className="content-block">
                <h3>About LMU Munich</h3>
                <p>
                    Ludwig-Maximilians-Universität München is a leading research university in Europe. Since its founding in 1472 it has been committed to the highest international standards of excellence in research and teaching.
                </p>
                <p>
                    LMU doesn't disappoint. On top of studying, there's a variety of stimulating academic opportunities on offer — and all this in the heart of the beautiful city of Munich. Immerse yourself in our diverse community, and a world of intellectual and professional opportunities will open up to you.
                </p>
            </div>
            <div className="content-block">
                <h3>Studying at LMU</h3>
                <p>
                    LMU not only offers an extensive range of subjects but here you learn from world-class academics at Germany’s most renowned university. Study in the heart of Munich and gain essential practical experience as you go.
                </p>
            </div>
            <div className="content-block">
                <h3>Study, for sure! But what?</h3>
                <p>
                    What does studying History involve? What do I need to know before applying for the Biology degree program? At LMU, students are able to sample degree programs before committing and taking their final school exams.
                </p>
            </div>
            <div className="content-block">
                <h3>Our Subjects</h3>
                <div className="row">
                    <COURSE_MAIN/>
                    <COURSE_MAIN/>
                    <COURSE_MAIN/>
                </div>
            </div>
            <div className="content-block">
                <h3>News, events and publications</h3>
                <NEWS_MAIN />
            </div>
        </div>
    )
}

export default Landing_Page
