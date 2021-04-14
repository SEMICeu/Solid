import React from 'react'
import { useParams } from 'react-router-dom';
import data from '../../data/data.json';
// let s_banner_url = '';


const Banner = ({backgroud}) => {
    const { uni_id } = useParams();
    const { subject_id } = useParams();
    const { program_id } = useParams();

    var banner_style = {
        width: "100%",
        backgroundImage: "url(" + backgroud + ")"
    };
    
    
    return (
        <>        
            <div className="semi-header">
                <div className="container">
                    <div className="row">
                    <div className="col-md-7 col-sm-12">             
                        <h1>
                            {
                                (program_id !== undefined && subject_id!= undefined) ? data['uni-id']['subjects'][subject_id]['programs'][program_id].name: (subject_id !== undefined) ? data['uni-id']['subjects'][subject_id].name : uni_id
                            }
                        </h1>
                        <span>
                            {
                                (program_id !== undefined) ? uni_id + " : " +  data['uni-id']['subjects'][subject_id].name : (subject_id !== undefined) ? uni_id : ""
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
