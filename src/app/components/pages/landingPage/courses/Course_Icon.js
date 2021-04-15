import React from 'react'


const Course_Icon = (props) => {
     
    return (
        <div className="col-md-12 col-sm-12" onClick={props.handleNavigation}>
            <div className="course-icon" style={{backgroundImage: "url(" + props.banner + ")"}}>
                <span>{props.title}</span>
            </div>            
        </div>
    )
}

export default Course_Icon
