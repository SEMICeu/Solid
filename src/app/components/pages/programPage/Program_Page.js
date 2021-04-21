import React, { useState } from "react";
import { Tabs, Tab } from "react-bootstrap";
import { useParams } from "react-router-dom";
import Connection from '../../../services/Connection';
import axios from "axios";
import { Modal, Button, InputGroup, FormControl } from "react-bootstrap";
import { Session } from "@inrupt/solid-client-authn-browser";
import NOT_FOUND from "../../pageHelper/notfound/NOT_FOUND"

const session = new Session();

function isValidURL(string) {
  var res = string.match(
    /(http(s)?:\/\/.)?(www\.)?[-a-zA-Z0-9@:%._\+~#=]{2,256}\.[a-z]{2,6}\b([-a-zA-Z0-9@:%_\+.~#?&//=]*)/g
  );
  return res !== null;
}


async function login(url,u_id) {
  if (!session.info.isLoggedIn) {
    await session.login({
      oidcIssuer: url,
      redirectUrl: "http://localhost:3000/shared_details?u_id="+u_id,
    });
  }
}
function EnterPodUrlModal(props) {
  const [inputPodUrl, setinputPodUrl] = useState("");
  const onSubmit = () => {
    console.log("inputPodUrl ", inputPodUrl);
    props.onSubmitUrl(inputPodUrl);
    //  setinputPodUrl("");
  };
  return (
    <Modal
      {...props}
      size="lg"
      aria-labelledby="contained-modal-Enter-user-pod-url"
      centered
    >
      <Modal.Header>
        <Modal.Title id="contained-modal-Enter-user-pod-url">
          Apply now
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p>If you are a UK or EU student and want to study full-time then you apply through the Universities and Colleges Admission Service (UCAS).</p>
        <p>Pease enter your inrupt POD URL to login to your inrupt account. If you are not registered with inrupt yet, please <a href="https://inrupt.net/register" target="_blank">click here</a>. </p>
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
      <Modal.Footer>
        <Button onClick={onSubmit} className="btn-defaut">Login to your POD now</Button>
        <Button className="btn-warning" onClick={props.onHide}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
const Program_Page = () => {


  const [key, setKey] = useState("home");
  const { subject_id } = useParams();
  const { program_id } = useParams();
  const { uni_id } = useParams();
  const [modalShow, setModalShow] = React.useState(false);

  var con = new Connection();
  var data = con.getData();

  if (!data[uni_id] ||
    !data[uni_id]["subjects"][subject_id] || 
    !data[uni_id]["subjects"][subject_id]["programs"][program_id] ) 
      return (<NOT_FOUND />)

  const programPageDetails = data[uni_id]["subjects"][subject_id]["programs"][program_id];  
  const courseDetails = programPageDetails["WhatWillYouStudy"];
  
  localStorage.setItem('subject',  data[uni_id]["subjects"][subject_id].name);
  localStorage.setItem('program', data[uni_id]["subjects"][subject_id]["programs"][program_id].name);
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
          onClick={() => { setModalShow(true); }}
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
          onClick={() => { setModalShow(true); }}
        >
          Apply Now
        </button>
      </div>
      <EnterPodUrlModal
        show={modalShow}
        onSubmitUrl={(myPodUrl) => {
          if (isValidURL(myPodUrl)) {
            login(myPodUrl, uni_id);
          }
          setModalShow(false);
        }}
        onHide={() => setModalShow(false)}
      />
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
