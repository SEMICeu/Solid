import React from 'react'
import COURSE_ICON from "./Course_Icon"
//import { useHistory } from "react-router-dom"
import accounting from "../../../../../assets/images/subjects/accounting.png"

class Course_Main extends React.Component{
   constructor(props){
        super(props);
        this.handleNavigation = this.handleNavigation.bind(this);
    }
    
    handleNavigation = (title) =>{
        window.location='/c/LMU%20Munich/'+title;
     //  const history = useHistory();
       //this.props.history.push('/c/LMU%20Munich/'+title);
     //  navigate('/c/:uni_id/:subject_id', ['uni_id','subject_id'],  ['LMU Munich',title])
    }
    render(){
       const courses = this.props.courses;
       return Object.keys(courses).map((key) => {
            return (
                <div key={key}>
                  <COURSE_ICON handleNavigation={this.handleNavigation.bind(this,courses[key].name)} title={courses[key].name} banner={accounting} />
                </div>
            )
        });
       
    }
}

export default Course_Main
