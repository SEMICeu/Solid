import React, { useState } from "react";
import { Button, Modal, InputGroup, FormControl } from "react-bootstrap";

function isValidURL(string) {
  var res = string.match(
    /(http(s)?:\/\/.)?(www\.)?[-a-zA-Z0-9@:%._\+~#=]{2,256}\.[a-z]{2,6}\b([-a-zA-Z0-9@:%_\+.~#?&//=]*)/g
  );
  return res !== null;
}

const EnterPodUrlModal = (props) => {
  const [inputPodUrl, setinputPodUrl] = useState("");
  const [b_valid_url, setValidUrl] = useState(true);
  const onSubmit = () => {
    if(inputPodUrl == "" || !isValidURL(inputPodUrl)){ setValidUrl(false); return;}
    props.onSubmitUrl(inputPodUrl);
    // setinputPodUrl("");
  };
  const onDirectApply = () => {
    window.location= "/apply";
  };
  return (
    <Modal
      {...props}
      size="lg"
      aria-labelledby="contained-modal-Enter-user-pod-url"
      centered
    >
      <Modal.Body>
        <div className="row">
          <div className="col-md-7 col-sm-12">
            <h4>Apply via inrupt</h4>
            <p className="pr-25">Pease enter your inrupt POD URL to login to your inrupt account. If you want to register with inrupt, please <a href="https://inrupt.net/register" target="_blank">click here</a>. </p>
            {(!b_valid_url)?
            <small className="text-danger">Invalid URL, Please enter a valid URL</small>
            : <></>
            }
            <InputGroup>
              <FormControl
                placeholder="please enter your POD URL eg: https://pwc-solid.inrupt.net/"
                aria-label="pod url"
                value={inputPodUrl}
                onChange={(e) => setinputPodUrl(e.target.value)}
                type="text"
              />
            </InputGroup>
            <small>We never store your login information inside our platform</small>
            <Button onClick={onSubmit} className="btn-default text-center">Login to your POD now</Button>
          </div>
          <div className="col-md-5 col-sm-12">
            <h4>Apply Directly</h4>
            <p>If you are a UK or EU student and want to study full-time then you apply through the Universities and Colleges Admission Service (UCAS). <br />If you are a Non-EU student, you can apply directly via our website.</p>
            <Button onClick={onDirectApply} className="btn-default text-center">Apply Directly</Button>
          </div>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <Button className="btn-warning" onClick={props.onHide}>
          Close
          </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default EnterPodUrlModal