import React, { useState, useEffect } from "react";
import { Button, Table, Modal, Form } from "react-bootstrap";
import Spinner from "../../pageHelper/Spinner/Spinner";

const OpenFileModal = (props) => {
  const {
    checkBoxObj,
    setCheckBoxObj,
    url,
    doc,
    is_loading_modal,
    setLoadingModal,
    selectAllcheck,
    setSelectAllcheck
 } = props;
  

  const handleCheckChange = (id) => {
    setCheckBoxObj({ ...checkBoxObj, ...{ [id]: !checkBoxObj[id] } });
  };

  const onSubmit = () => {
    setLoadingModal(true);
    props.onSubmit();
  };
  const renderPage = (modified_doc) => {
    return Object.keys(modified_doc).map((key) => {
      return (
        <tr key={key}>
          <td>
            {modified_doc[key].href ? (
              <a href={modified_doc[key].href} target="_blank">
                {modified_doc[key].name}
              </a>
            ) : (
              modified_doc[key].name
            )}
          </td>
          <td>
            <Table hover>
              <tbody>
                {modified_doc[key].tree !== undefined &&
                  Object.keys(modified_doc[key].tree).map((tree_key, index) => {
                    return (
                      <tr key={tree_key}>
                        <td>{tree_key}</td>
                        <td>
                          <Table hover>
                            <tbody>
                              {Object.keys(
                                modified_doc[key].tree[tree_key]
                              ).map((tree_tree_key, index) => {
                                const treName =
                                  modified_doc[key].tree[tree_key][
                                    tree_tree_key
                                  ].name !== undefined
                                    ? modified_doc[key].tree[tree_key][
                                        tree_tree_key
                                      ].name
                                    : "";
                                const treVal =
                                  modified_doc[key].tree[tree_key][
                                    tree_tree_key
                                  ].value !== undefined
                                    ? modified_doc[key].tree[tree_key][
                                        tree_tree_key
                                      ].value
                                    : "";
                                const trehref =
                                  modified_doc[key].tree[tree_key][
                                    tree_tree_key
                                  ].href !== undefined
                                    ? modified_doc[key].tree[tree_key][
                                        tree_tree_key
                                      ].href
                                    : "";
                                return (
                                  <tr
                                    key={treName + ":" + treVal + ":" + index}
                                  >
                                    <td>
                                      <Form.Group
                                        controlId={
                                          treName + ":" + treVal + ":" + index
                                        }
                                      >
                                        <Form.Check
                                          type="checkbox"
                                          defaultValue="true"
                                          onChange={() => {
                                            handleCheckChange(
                                              key +
                                                ":" +
                                                modified_doc[key].name +
                                                ":tree:" +
                                                tree_key +
                                                ":" +
                                                tree_tree_key +
                                                ":name:" +
                                                treName +
                                                ":value:" +
                                                treVal
                                            );
                                          }}
                                          checked={
                                            checkBoxObj[
                                              key +
                                                ":" +
                                                modified_doc[key].name +
                                                ":tree:" +
                                                tree_key +
                                                ":" +
                                                tree_tree_key +
                                                ":name:" +
                                                treName +
                                                ":value:" +
                                                treVal
                                            ]
                                          }
                                        />
                                      </Form.Group>
                                    </td>
                                    {treName !== "" && (
                                      <td
                                        key={treName + ":" + treVal + ":name"}
                                      >
                                        {treName}
                                      </td>
                                    )}
                                    {treVal !== "" && (
                                      <td
                                        key={treName + ":" + treVal + ":value"}
                                      >
                                        {treVal}
                                      </td>
                                    )}
                                  </tr>
                                );
                              })}
                            </tbody>
                          </Table>
                        </td>
                      </tr>
                    );
                  })}

                {modified_doc[key].content !== undefined &&
                  Object.keys(modified_doc[key].content).map(
                    (content_key, index) => {
                      const contName =
                        modified_doc[key].content[content_key].name !==
                        undefined
                          ? modified_doc[key].content[content_key].name
                          : "";
                      const contVal =
                        modified_doc[key].content[content_key].value !==
                        undefined
                          ? modified_doc[key].content[content_key].value
                          : "";

                      return (
                        modified_doc[key].content[content_key].name !==
                          undefined && (
                          <tr
                            key={
                              modified_doc[key].content[content_key] +
                              ":" +
                              index
                            }
                          >
                            <td>
                              <Form.Group
                                controlId={
                                  contName + ":" + contVal + ":" + index
                                }
                              >
                                <Form.Check
                                  type="checkbox"
                                  defaultValue="true"
                                  onChange={() => {
                                    handleCheckChange(
                                      key +
                                        ":" +
                                        modified_doc[key].name +
                                        ":content:" +
                                        content_key +
                                        ":name:" +
                                        contName +
                                        ":value:" +
                                        contVal
                                    );
                                  }}
                                  checked={
                                    checkBoxObj[
                                      key +
                                        ":" +
                                        modified_doc[key].name +
                                        ":content:" +
                                        content_key +
                                        ":name:" +
                                        contName +
                                        ":value:" +
                                        contVal
                                    ]
                                  }
                                />
                              </Form.Group>
                            </td>
                            {contName !== "" && (
                              <td
                                key={contName + ":" + contVal + ":" + index}
                              >
                                {contName}
                              </td>
                            )}
                            {contVal !== "" && (
                              <td key={contName + ":" + contVal + ":" + index}>
                                {contVal}
                              </td>
                            )}
                          </tr>
                        )
                      );
                    }
                  )}
              </tbody>
            </Table>
          </td>
        </tr>
      );
    });
  };
  //props.selectAll(doc);
  return (
    <Modal
      {...props}
      size="lg"
      aria-labelledby="contained-modal-Enter-user-pod-url"
      centered
    >
      {!is_loading_modal ? (
        <>
          <Modal.Header>
            <Modal.Title id="contained-modal-Enter-user-pod-url">
              File Name: {url.substring(url.lastIndexOf("/") + 1)}
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form.Group controlId="Select All">
              <Form.Check
                type="checkbox"
                label="Select All Data"
                onChange={() => {
                  props.selectAll(doc);
                }}
                checked={selectAllcheck}
              />
            </Form.Group>

            <Table hover>
              <tbody> {doc !== undefined && renderPage(doc)}</tbody>
            </Table>
          </Modal.Body>
        </>
      ) : (
        <>
          <Modal.Body>
            <Spinner />
          </Modal.Body>
        </>
      )}

      <Modal.Footer>
        {!is_loading_modal ? (
          <Button onClick={onSubmit} className="btn-default">
            Submit Application
          </Button>
        ) : (
          ""
        )}

        <Button className="btn-warning" onClick={props.onHide}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
};
export default OpenFileModal;
