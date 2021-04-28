import React from "react";
import Check_Mark from "../../pageHelper/checkmark/Check_Mark"
import {Button,Modal} from "react-bootstrap";

const SuccessModal = (props) => {
    return (
      <Modal
        {...props}
        size="md"
        centered
      >
        <Modal.Body>
          <h2 className="text-center">Thank You!</h2>
          <Check_Mark />
          <span className="text-center mb-30"> The application process was success. <br />Press the following button to check the application status. </span>
          <Button className="btn-default text-center" onClick={props.onHide}>
            check application status
          </Button>
        </Modal.Body>
      </Modal>
    );
  }
  export default SuccessModal