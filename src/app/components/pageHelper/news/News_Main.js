import React from 'react'
import NEWS_ICON from "./News_Icon"

class News_Main extends React.Component {
    render(){
       const news = this.props.news;

    return Object.keys(news).map((key) => {
        return (
            <div key={key}>
                <NEWS_ICON title={news[key].heading} subtitle={news[key].type} date={news[key].date} content={news[key].content} />
            </div>
        )
    });
}
}



export default News_Main
