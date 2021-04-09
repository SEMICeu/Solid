import React from 'react'
import COURSE_ICON from "./Course_Icon"

import accounting from "../../../../assets/images/subjects/accounting.png"

const Course_Main = () => {
    return (
        <div className="row">            
            <COURSE_ICON title="Accounting" banner={accounting} />
        </div>
    )
}

export default Course_Main
