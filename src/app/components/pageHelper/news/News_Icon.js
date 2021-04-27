import React from 'react'

const News_Icon = (props) => {
    return (
        <div className="news-icon">
            <span>{props.subtitle}</span>
            <span>{props.date}</span>
            <h5>{props.title}</h5>
            <h5>{props.content}</h5>
        </div>
    )
}

export default News_Icon
