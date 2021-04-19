import React, { useState } from "react";
import { Tabs, Tab } from "react-bootstrap";
import { useParams } from "react-router-dom";
import Connection from '../../../services/Connection';
import axios from "axios";

const endpoint ="https://jsonbox.io/box_11883395d84364d8f1c5";

const Program_Page = () => {
  const [key, setKey] = useState("home");
  const { subject_id } = useParams();
  const { program_id } = useParams();
  const { uni_id } = useParams();
  
  var con = new Connection();
  var data = con.getData();

  const programPageDetails =
    data[uni_id]["subjects"][subject_id]["programs"][program_id];
  const courseDetails = programPageDetails["WhatWillYouStudy"];
  
  const email_id = localStorage.getItem("email");
  const pod_url = localStorage.getItem("podUrl");

  const saveData = async() =>{
    const body = {
      emailId:email_id,
      podUrl:pod_url,
      subjectId:data[uni_id]['subjects'][subject_id].name,
      programId:data[uni_id]['subjects'][subject_id]['programs'][program_id].name
  }
  const {status} = await axios.post(endpoint+ "/"+email_id,body);
    if(status===200){
      console.log('Succesfully saved');
      ///course_detail/:email
      window.location='/course_detail/'+email_id;
    }
  }
  return (
    <div className="content container">
      <div className="content-block pb-20">
        <h3>What is {programPageDetails.name}?</h3>
        <p>
          The modules on our {data[uni_id]["subjects"][subject_id].name} degree
          include auditing, banking, taxation and strategic financial
          management, so you'll gain the right skills and knowledge to
          kick-start your career. Recent Greenwich accounting and finance
          graduates have joined KPMG, Grant Thornton and Barclays Investment
          Bank.
        </p>
        <p>
          The course is accredited by professional accounting bodies, including
          CIMA and ACCA. This means that if you successfully complete the
          relevant modules, you'll receive exemption from the following:
        </p>
        <p className="pl-25">
          ACCA: all foundation-level papers <br />
          AIA: papers 1-12 of 16
          <br />
          CIMA: all certificate-level papers, plus 4 of 6 managerial-level
          papers
          <br />
          CIPFA: 7 of 12 papers <br />
          ICAEW: 7 of 15 professional qualification papers <br />
          Institute of Financial Accountants (IFA): full exemption.
        </p>

        <button
          type="button"
          className="btn btn-warning pt-3 pr-25 pb-3 pl-25 right-aligned"
          onClick={() => { saveData(); }}
        >
          Apply Now
        </button>
      </div>
      <div className="content-block pb-20">
        <h3>Entry requirements</h3>
        <p>
          120 UCAS points from A-levels, including two at grade C. No more than
          12 points should come from AS-levels.
          <br />
          <br />
          GCSE mathematics at grade B / 5 or above and English language or
          literature at grade C / 4 or above.
          <br />
          <br />
          For more information, contact 0123 456 7891
          <br />
          <br />
          You can also read our <a href="">admissions policy.</a>
        </p>
        <button
          type="button"
          className="btn btn-warning pt-3 pr-25 pb-3 pl-25 right-aligned"
          onClick={() => { saveData(); }}
        >
          Apply Now
        </button>
      </div>
      <div className="content-block pb-20">
        <h3>What you will study</h3>
        <Tabs
          id="controlled-tab-example"
          activeKey={key}
          onSelect={(k) => setKey(k)}
        >
          {Object.keys(courseDetails).map((key) => {
            return (
              <Tab eventKey={courseDetails[key]} title={key}>
                {Object.keys(courseDetails[key]).map((year) => {
                  return (
                    <div>
                      <span className="title mt-30">{year}</span>
                      <div
                        dangerouslySetInnerHTML={{
                          __html: courseDetails[key][year],
                        }}
                      ></div>
                    </div>
                  );
                })}
              </Tab>
            );
          })}
        </Tabs>
      </div>
    </div>
  );
};

export default Program_Page;
