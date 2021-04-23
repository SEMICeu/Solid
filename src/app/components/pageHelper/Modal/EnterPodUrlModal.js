import React,{useState} from "react";
import {Button,Modal,InputGroup,FormControl} from "react-bootstrap";

const EnterPodUrlModal= (props) => {
    const [inputPodUrl, setinputPodUrl] = useState("");
    const onSubmit = () => {
      props.onSubmitUrl(inputPodUrl);
       // setinputPodUrl("");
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
          <small>We never store your login information inside our platform</small>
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

  export default EnterPodUrlModal