import React from 'react'
import COURSE_ICON from "./Course_Icon"
//import { useHistory } from "react-router-dom"
import accounting from "../../../../../assets/images/subjects/accounting.png"

class Course_Main extends React.Component{
   constructor(props){
        super(props);
        this.handleNavigation = this.handleNavigation.bind(this);
    }
    
    handleNavigation = (course_id) =>{
        window.location='/c/'+this.props.uni_id+'/'+course_id;
    }
    render(){
       const courses = this.props.courses;
       return Object.keys(courses).map((key) => {
            return (
                // <div key={key}>
                  <COURSE_ICON key={key} handleNavigation={this.handleNavigation.bind(this,key)} title={courses[key].name} banner={accounting} />
                // </div>
            )
        });
       
    }
}

export default Course_Main
