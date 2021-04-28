import React from 'react'

const Page_Content_Item = ({heading, content}) => {
    return (
        <div className="content-block">
            <h3>{heading}</h3>
            <p>
                {content}
            </p>
       </div>
    )
}

export default Page_Content_Item
