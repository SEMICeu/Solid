import React from 'react'


const Course_Icon = (props) => {
     
    return (
        <div className="col-md-4 col-sm-12 display-inline" onClick={props.handleNavigation}>
            <div className="course-icon" style={{backgroundImage: "url(" + props.banner + ")"}}>
                <span>{props.title}</span>
            </div>            
        </div>
    )
}

export default Course_Icon
