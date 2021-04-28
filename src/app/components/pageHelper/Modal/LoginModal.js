import React, { useState, useEffect } from "react";
import { Button, Table, Modal, FormControl,InputGroup } from "react-bootstrap";
import Spinner from "../../pageHelper/Spinner/Spinner";


const LoginModal = (props) => {
    const {bLoading,inputPodUrl,setinputPodUrl} = props;
    return (
      <Modal
        {...props}
        size="lg"
        centered
      >
        {
          (bLoading) ?
          <>
            <Modal.Body>   
              <Spinner />
            </Modal.Body>
          </>
          :
          <>
            <Modal.Body>     
              <p>Pease enter your inrupt POD URL to access application you applied before.</p>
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
            <Modal.Footer className="model-no-border">          
              <Button className="btn-default" onClick={props.onSubmit}>
                Log in
              </Button>
              <Button className="btn-warning" onClick={props.onHide}>
                Close
              </Button>
            </Modal.Footer>
          </>
        }
      </Modal>
    );
  }

  export default LoginModal;
