import React from 'react'
import { BrowserRouter, Route, Switch } from 'react-router-dom';
import LANDING_PAGE from '../pages/landingPage/Landing_Page';
import COURSE_PAGE from '../pages/coursesPage/Course_Page';
import PROGRAM_PAGE from '../pages/programPage/Program_Page';
import Banner from "../pageHelper/banner/Banner"
import Accounting from "../../../assets/images/subjects/Accounting.png"
import program_banner  from "../../../assets/images/subjects/program_banner.jpg"
import LMU_Munich_Landing from "../../../assets/images/LMU_Munich_Landing.jpg"
import APPLIEDCOURSEDETAIL_PAGE from '../pages/appliedCourseDetailPage/AppliedCourseDetail_Page';
import Admin_Dashboard from '../pages/adminPage/Admin_Dashboard';
import SHAREFILE_PAGE from '../pages/shareFilesPage/ShareFiles_Page';
import APPLY_PAGE from '../pages/applyPage/Apply';
import NOT_FOUND from "../pageHelper/notfound/NOT_FOUND"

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
                        <Banner backgroud={Accounting} />
                        <COURSE_PAGE />
                    </Route>
                    <Route path="/p/:uni_id/:subject_id/:program_id">
                        <Banner backgroud={program_banner} />
                        <PROGRAM_PAGE />
                    </Route>
                    <Route path="/apply">
                        <APPLY_PAGE />
                    </Route>
                    <Route path="/course_detail">
                        <Banner backgroud={Accounting} />
                        <APPLIEDCOURSEDETAIL_PAGE />
                    </Route>
                    <Route path="/admin">
                        <Admin_Dashboard />
                    </Route>
                    <Route path="/shared_details">                       
                        <SHAREFILE_PAGE/>
                    </Route>                    
                    {/* <Route path="">
                        <Banner backgroud={LMU_Munich_Landing} />
                    </Route> */}
                    <Route path='*' exact={true} component={NOT_FOUND} />
                </Switch>
            </BrowserRouter>
        </>
    )
}

export default Main
