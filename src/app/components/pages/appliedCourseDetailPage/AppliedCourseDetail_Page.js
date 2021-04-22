import React, { useState } from 'react'
import { useParams } from 'react-router-dom';
//import {useEasybase} from 'easybase-react';
import {useEffect} from 'react';
import axios from 'axios';
import Connection from '../../../services/Connection';
import {
  Button,
  Table,
  Modal,
  Form,
  InputGroup,
  FormControl
} from "react-bootstrap";
const endpoint = "https://jsonbox.io/box_e99491b289197c9b0829";
const AppliedCourseDetail_Page = () => {
  const uni_id = 'u1';
  //const { podurl } = useParams();
  const [programList,setProgramList] = useState([]);
  const [modalShow,setModalShow] = useState(true);
  const [inputPodUrl,setinputPodUrl] = useState();
  const con = new Connection();
  //const { Frame, configureFrame, sync } = useEasybase();

 
function SuccessModal(props) {
  return (
    <Modal
      {...props}
      size="lg"
      centered
    >
      <Modal.Body>
     
        <p>Pease enter your inrupt POD URL to view apllied program details.If you are not registered with inrupt yet, please <a href="https://inrupt.net/register" target="_blank">click here</a>. </p>
        <InputGroup>
          <FormControl
            placeholder="please enter your POD URL eg: https://pwc-solid.inrupt.net/"
            aria-label="pod url"
            value={inputPodUrl}
            onChange={(e) => setinputPodUrl(e.target.value)}
            type="text"
          />
        </InputGroup>
      </Modal.Body>
      <Modal.Footer className="model-no-border">
      
        <Button className="btn-defaut" onClick={props.onSubmit}>
          OK
        </Button>
        <Button className="btn-defaut" onClick={props.onHide}>
          Home
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
  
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

       <SuccessModal
              show={modalShow}
              onSubmit={
                async()=>{
                  const { data,status} = await con.fetchprograms(inputPodUrl);
                  if(status === 200){
                    console.log(data);
                    setModalShow(false);
                    setProgramList(data);
                  }
                }
              }
              onHide={()=>{
                setModalShow(false);}}
              />
    </div>
    )
}

export default AppliedCourseDetail_Page
