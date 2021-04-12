import React from 'react'

const Course_Tile = ({title, discription, subtitle, course_id}) => {
    return (
        <div className="col-md-6 col-sm-12">
            <div className="col-12 course-tile">
                <span className="title">{title}</span>
                <span className="discription">{discription}</span>
                <span className="subtitle">{subtitle}</span>
                <button type="button" className="btn btn-warning pt-3 pr-25 pb-3 pl-25 right-aligned">Apply Now</button>
            </div>
        </div>
    )
}

export default Course_Tile
