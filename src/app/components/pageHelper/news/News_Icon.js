import React from 'react'

const News_Icon = ({title, subtitle, date}) => {
    return (
        <div className="news-icon">
            <span>{subtitle}</span>
            <span>{date}</span>
            <h5>{title}</h5>
        </div>
    )
}

export default News_Icon
