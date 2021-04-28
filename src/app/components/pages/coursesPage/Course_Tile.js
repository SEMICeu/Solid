import React from 'react'

const Course_Tile = (props) => {
    return (
        <div className="col-md-12 col-sm-12">
            <div className="col-12 course-tile">
                <span className="title">{props.title}</span>
                <span className="discription">{props.discription}</span>
                <span className="subtitle">{props.subtitle}</span>
                <button type="button" className="btn btn-warning pt-3 pr-25 pb-3 pl-25 right-aligned" onClick={props.handleNavigation}>more information</button>
            </div>
        </div>
    )
}

export default Course_Tile
