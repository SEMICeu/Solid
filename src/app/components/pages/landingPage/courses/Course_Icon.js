import React from 'react'
import Accounting from "../../../../../assets/images/subjects/Accounting.png"
import ArtAndDesign from "../../../../../assets/images/subjects/ArtAndDesign.png"
import AgricultureScience from "../../../../../assets/images/subjects/AgricultureScience.png"
import AerospaceEngineering from "../../../../../assets/images/subjects/AerospaceEngineering.png"
import BiologicalSciences from "../../../../../assets/images/subjects/BiologicalSciences.png"
import FilmAndPhotography from "../../../../../assets/images/subjects/FilmAndPhotography.png"
const Course_Icon = (props) => {
    //const images = require.context('../../../../../assets/images/subjects', true);
    const getImage = (param) => {
      switch (param) {
        case "accounting":
          return Accounting;
        case "ArtAndDesign":
          return ArtAndDesign;
        case "AgricultureScience":
          return AgricultureScience;
        case "AerospaceEngineering":
          return AerospaceEngineering;
        case "BiologicalSciences":
          return BiologicalSciences;
        case "FilmAndPhotography":
          return FilmAndPhotography;
        default:
          return Accounting;
      }
    };
     
    return (
        <div className="col-lg-4 col-md-6 col-sm-12 display-inline" onClick={props.handleNavigation}>
            <div className="course-icon" style={{backgroundImage: "url(" + getImage(props.banner) + ")"}}>
                <span>{props.title}</span>
            </div>            
        </div>
    )
}

export default Course_Icon
