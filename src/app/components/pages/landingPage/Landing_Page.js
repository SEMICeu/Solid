import React from 'react'
import COURSE_MAIN from "./courses/Course_Main";
import NEWS_MAIN from "../../pageHelper/news/News_Main"

import { useParams } from 'react-router-dom';
import data from '../../data/data.json';


const Landing_Page = () => {
    console.log("landing", useParams())
   
   const news = data['uni-id']['news'];
   //const contents = data['uni-id']['landing-page-content'];
   const courses = data['uni-id']['subjects'];
   console.log('courses',courses);
    return (
        <div className="content container">            
            <div className="content-block">
                <h3>{data['uni-id']['landing-page-content'][0].heading}</h3>
                <div dangerouslySetInnerHTML={{__html:data['uni-id']['landing-page-content'][0].content}}></div>
            </div>
            
            <div className="content-block">
                <h3>{data['uni-id']['landing-page-content'][1].heading}</h3>
                <div dangerouslySetInnerHTML={{__html:data['uni-id']['landing-page-content'][1].content}}></div>
            </div>
            <div className="content-block">
                 <h3>{data['uni-id']['landing-page-content'][2].heading}</h3>
                <div dangerouslySetInnerHTML={{__html:data['uni-id']['landing-page-content'][2].content}}></div>
            </div>
            <div className="content-block">
                <h3>Our Subjects</h3>
                <div id="outer">
                <COURSE_MAIN courses={courses}/>
                </div>
            </div>
            <div className="content-block">
                <h3>News, events and publications</h3>
                <NEWS_MAIN news={news}/>
            </div>
        </div>
    )
}

export default Landing_Page
