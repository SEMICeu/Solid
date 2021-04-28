import React from 'react'
import { useParams } from 'react-router-dom';
import Connection from '../../../services/Connection';
import NOT_FOUND from "../notfound/NOT_FOUND"
// let s_banner_url = '';


const Banner = ({backgroud}) => {
    const { uni_id } = useParams();
    const { subject_id } = useParams();
    const { program_id } = useParams();
    const { email } = useParams();
    var banner_style = {
        width: "100%",
        backgroundImage: "url(" + backgroud + ")"
    };
    
    var con = new Connection();
    var data = con.getData();
    console.log(con.GUID())
    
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
