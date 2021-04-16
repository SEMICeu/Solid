import React, { useState } from 'react'
import { useParams } from 'react-router-dom';
import data from '../../data/data.json';
//import {useEasybase} from 'easybase-react';
import {useEffect} from 'react';
import axios from 'axios';
import Table from 'react-bootstrap/Table'

const endpoint ="https://jsonbox.io/box_11883395d84364d8f1c5";
const AppliedCourseDetail_Page = () => {
  const uni_id = 'u1';
  const { email } = useParams();
  const [programList,setProgramList] = useState([]);

  //const { Frame, configureFrame, sync } = useEasybase();
const fetchPrograms = async() =>{
  const { data,status} = await axios.get(endpoint+"/"+email);
  if(status === 200){
    console.log(data);
    setProgramList(data);
  }
}
  useEffect(() => {
    fetchPrograms();
  }, []);
 
 
  
    return (
     
      
    <div className="content container">
       <Table striped bordered hover>
        <thead>
          <tr>
            <th>Email</th>
            <th>Pod Url</th>
            <th>Subject</th>
            <th>Program</th>
          </tr>
        </thead>
        <tbody>
      {programList.map(ele => 
       
        <tr>
          <td>{ele.emailId}</td>
          <td>{ele.podUrl}</td>
          <td>{ele.subjectId}</td>
          <td>{ele.programId}</td>
        </tr>
      )}
       </tbody>
       </Table>
    </div>
    )
}

export default AppliedCourseDetail_Page
