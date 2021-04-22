import React, { useState } from 'react'
import { useParams } from 'react-router-dom';
//import {useEasybase} from 'easybase-react';
import {useEffect} from 'react';
import axios from 'axios';
import Table from 'react-bootstrap/Table';
import Connection from '../../../services/Connection';

const endpoint = "https://jsonbox.io/box_e99491b289197c9b0829";
const AppliedCourseDetail_Page = () => {
  const uni_id = 'u1';
  const { podurl } = useParams();
  const [programList,setProgramList] = useState([]);

  //const { Frame, configureFrame, sync } = useEasybase();
const fetchPrograms = async() =>{
  var con = new Connection();
  const { data,status} = await con.fetchprograms();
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
            <th>shared File</th>
            <th>Pod Url</th>
            <th>Subject</th>
            <th>Program</th>
          </tr>
        </thead>
        <tbody>
      {programList.map(ele => 
       
        <tr>
          <td>{ele.sharedFile}</td>
          <td>{ele.podUrl}</td>
          <td>{ele.subject}</td>
          <td>{ele.program}</td>
        </tr>
      )}
       </tbody>
       </Table>
    </div>
    )
}

export default AppliedCourseDetail_Page
