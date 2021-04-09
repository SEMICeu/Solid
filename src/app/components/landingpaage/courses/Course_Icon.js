import React from 'react'


const Course_Icon = ({title, banner}) => {
    return (
        <div className="col-md-4 col-sm-12" onClick="window.location='/c/LMU%20Munich/Accounting'">
            <div className="course-icon" style={{backgroundImage: "url(" + banner + ")"}}>
                <span>{title}</span>
            </div>            
        </div>
    )
}

export default Course_Icon
