import React from 'react'
import COURSE_TITLE from "./Course_Tile"

class Course_Main extends React.Component{
   constructor(props){
        super(props);
        this.handleNavigation = this.handleNavigation.bind(this);
        console.log('crs ',this.props.courses);
    }
    
    handleNavigation = (course_id) =>{
        window.location='/p/LMU%20Munich/'+this.props.subject_id+'/'+course_id;
    }
    render(){
       const courses = this.props.courses;
       return Object.keys(courses).map((key) => {
            return (
                <div key={key}>
                      <COURSE_TITLE 
                      handleNavigation={this.handleNavigation.bind(this,key)}  
                      title={courses[key].name} 
                      discription={courses[key].description} 
                      subtitle={courses[key].subtitle} />
                </div>
            )
        });
       
    }
}

export default Course_Main
