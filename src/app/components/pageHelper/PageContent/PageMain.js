import React from 'react'
import Page_Content_Item from "./pageContentItem"

class Page_Main extends React.Component {
    render(){
        console.log(this.props.content);
       const content = this.props.content;

    return Object.entries(content).map((key) => {
        return (
            <div key={key}>
                <Page_Content_Item heading={content[key].heading} content={content[key].content}/>
            </div>
        )
    });
}
}



export default Page_Main
