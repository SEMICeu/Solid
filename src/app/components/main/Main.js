import React from 'react'
import { BrowserRouter, Route, Switch } from 'react-router-dom';
import LANDING_PAGE from '../landingpaage/Landing_Page'
import COURSE_PAGE from '../coursespage/Course_Page'
import PROGRAM_PAGE from "../programpage/Program_Page"
import Banner from "../banner/Banner"
import accounting  from "../../../assets/images/subjects/accounting.png"
import program_banner  from "../../../assets/images/subjects/program_banner.jpg"
import LMU_Munich_Landing from "../../../assets/images/LMU_Munich_Landing.jpg"


const Main = () => {  
    return (
        <>
            <BrowserRouter>
                <Switch>
                    <Route path="/u/:uni_id">
                        <Banner backgroud={LMU_Munich_Landing} />
                        <LANDING_PAGE />
                    </Route>
                    <Route path="/c/:uni_id/:subject_id">
                        <Banner backgroud={accounting} />
                        <COURSE_PAGE />
                    </Route>
                    <Route path="/p/:uni_id/:subject_id/:program_id">
                        <Banner backgroud={program_banner} />
                        <PROGRAM_PAGE />
                    </Route>
                    <Route path="">
                        <Banner backgroud={LMU_Munich_Landing} />
                    </Route>
                </Switch>
            </BrowserRouter>
        </>
    )
}

export default Main
