import React from 'react'
import Accounting from "../../../../../assets/images/subjects/Accounting.png"

    
const Course_Icon = (props) => {
   
    const importAll=(resource)=> {
        let images = {};
        resource.keys().map((item, index) => { images[item.replace('./', '')] = resource(item); });
        return images;
      }
      
      const images = importAll(require.context('../../../../../assets/images/subjects', false, /\.(png|jpe?g|svg)$/));


    const getImg = (param)=>{
        if(param === undefined){
            param = 'Accounting.png';
        }
        return images[param].default;
    }
    
     
    return (
        <div className="col-lg-4 col-md-6 col-sm-12 display-inline" onClick={props.handleNavigation}>
            <div className="course-icon" style={{backgroundImage: "url(" + getImg(props.banner) + ")"}}>
                <span>{props.title}</span>
            </div>            
        </div>
    )
}

export default Course_Icon
