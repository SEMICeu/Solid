import React from 'react'
import { useParams } from 'react-router-dom';
import Connection from '../../../services/Connection';
import NOT_FOUND from "../notfound/NOT_FOUND";
import Accounting from "../../../../assets/images/subjects/Accounting.png"
import ArtAndDesign from "../../../../assets/images/subjects/ArtAndDesign.png"
import AgricultureScience from "../../../../assets/images/subjects/AgricultureScience.png"
import AerospaceEngineering from "../../../../assets/images/subjects/AerospaceEngineering.png"
import BiologicalSciences from "../../../../assets/images/subjects/BiologicalSciences.png"
import FilmAndPhotography from "../../../../assets/images/subjects/FilmAndPhotography.png"
// let s_banner_url = '';


const Banner = ({backgroud}) => {
    const { uni_id } = useParams();
    const { subject_id } = useParams();
    const { program_id } = useParams();
    const { email } = useParams();

    
    const getImage = (subject_id) => {
        switch (subject_id) {
          case "s1":
            return Accounting;
          case "s2":
            return ArtAndDesign;
          case "s3":
            return AgricultureScience;
          case "s4":
            return AerospaceEngineering;
          case "s5":
            return BiologicalSciences;
          case "s6":
            return FilmAndPhotography;
          default:
            return Accounting;
        }
      };

    var banner_style = {
        width: "100%",
        backgroundImage: subject_id !== undefined ? "url(" + getImage(subject_id) + ")" : "url(" + Accounting + ")" 
    };
    
    var con = new Connection();
    var data = con.getData();
    
    if(!data[uni_id]) return (<></>)
    if(subject_id && !data[uni_id]['subjects'][subject_id]) return (<></>)
    if(program_id && !data[uni_id]['subjects'][subject_id]['programs'][program_id]) return (<></>)
    
    return (
        <>        
            <div className="semi-header">
                <div className="container">
                    <div className="row">
                    <div className="col-md-7 col-sm-12">             
                        <h1>
                            {
                                (program_id !== undefined && subject_id !== undefined) ? data[uni_id]['subjects'][subject_id]['programs'][program_id].name: (subject_id !== undefined) ? data[uni_id]['subjects'][subject_id].name : (uni_id !== undefined) ?  data[uni_id].name :""
                            }
                        </h1>
                        <h1>{email !== undefined ? 'Selected University Programs':''}</h1>
                        <span>
                            {
                                (program_id !== undefined) ? data[uni_id].name + " : " +  data[uni_id]['subjects'][subject_id].name : (subject_id !== undefined) ? data[uni_id].name : ""
                            }      
                        </span>     
                    </div>
                    </div>
                </div>
            </div>
            <div className="banner" style={banner_style}>
                
            </div>
        </>
    )
}

export default Banner
