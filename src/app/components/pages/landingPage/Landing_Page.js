import React from 'react'
import COURSE_MAIN from "./courses/Course_Main";
import NEWS_MAIN from "../../pageHelper/news/News_Main"
import NOT_FOUND from "../../pageHelper/notfound/NOT_FOUND"

import { useParams } from 'react-router-dom';
import Connection from '../../../services/Connection';


const Landing_Page = () => {
    console.log("landing", useParams())
    const { uni_id } = useParams();

    var con = new Connection();
    var data = con.getData();

    
    if(!data[uni_id])
    return (<NOT_FOUND />)

    const news = data[uni_id]['news'];
    const courses = data[uni_id]['subjects'];
    //local Storage: store loginId
    localStorage.setItem('email', '1234567@gmail.com');
    localStorage.setItem('podUrl', 'https://dummyurl.com');
    console.log('courses', courses);
    return (
        <div className="content container">
            <div className="content-block">
                <h3>{data[uni_id]['landing-page-content'][0].heading}</h3>
                <div dangerouslySetInnerHTML={{ __html: data[uni_id]['landing-page-content'][0].content }}></div>
            </div>

            <div className="content-block">
                <h3>{data[uni_id]['landing-page-content'][1].heading}</h3>
                <div dangerouslySetInnerHTML={{ __html: data[uni_id]['landing-page-content'][1].content }}></div>
            </div>
            <div className="content-block">
                <h3>{data[uni_id]['landing-page-content'][2].heading}</h3>
                <div dangerouslySetInnerHTML={{ __html: data[uni_id]['landing-page-content'][2].content }}></div>
            </div>
            <div className="content-block">
                <h3>Our Subjects</h3>
                <div id="outer">
                    <COURSE_MAIN courses={courses} uni_id={uni_id} />
                </div>
            </div>
            <div className="content-block">
                <h3>News, events and publications</h3>
                <NEWS_MAIN news={news} />
            </div>
        </div>
    )
}

export default Landing_Page
