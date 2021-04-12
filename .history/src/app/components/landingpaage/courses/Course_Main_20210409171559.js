import React from 'react'
import COURSE_ICON from "./Course_Icon"

//import accounting from "../../../assets/images/subjects/accounting.png"
import accounting from "../../../../assets/images/subjects/accounting.png"

const Course_Main = () => {
    return (
        <>            
            <COURSE_ICON title="Accounting" banner={accounting} />
        </>
    )
}

export default Course_Main
