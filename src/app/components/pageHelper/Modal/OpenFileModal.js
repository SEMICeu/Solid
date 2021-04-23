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
  const selectAll = (modified_doc) => {
    let checkboxIndexs = new Set();
    for (let id in modified_doc) {
      let content = modified_doc[id].content;
      let tree = modified_doc[id].tree;
      for (let index in content) {
        const content_key =
          id +
          ":name:" +
          modified_doc[id].name +
          ":content:key:" +
          index +
          ":name:" +
          content[index].name +
          ":value:" +
          content[index].value;
        //const content_key = content[index].name + ':' + content[index].value + ':' + index;
        if (!checkboxIndexs.has(content_key)) {
          checkboxIndexs.add(content_key);
        }
      }

      for (let key in tree) {
        for (let i = 0; i < tree[key].length; i++) {
          const tree_key =
            id +
            ":name:" +
            modified_doc[id].name +
            ":tree:tree_key:" +
            key +
            ":tree_tree_key:" +
            i +
            ":name:" +
            tree[key][i].name +
            ":value:" +
            tree[key][i].value;

          if (!checkboxIndexs.has(tree_key)) {
            checkboxIndexs.add(tree_key);
          }
        }
      }
    }
    var checkboxArray = Array.from(checkboxIndexs);
    var mergeObj = {};
    for (let val in checkboxArray) {
      let element = checkboxArray[val];
      let obj = {
        [element]: !selectAllcheck,
      };
      mergeObj = { ...mergeObj, ...obj };
    }
    setCheckBoxObj({ ...checkBoxObj, ...mergeObj });
    setSelectAllcheck(!selectAllcheck);
  };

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
                                                ":name:" +
                                                modified_doc[key].name +
                                                ":tree:tree_key:" +
                                                tree_key +
                                                ":tree_tree_key:" +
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
                                                ":name:" +
                                                modified_doc[key].name +
                                                ":tree:tree_key:" +
                                                tree_key +
                                                ":tree_tree_key:" +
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
                                        class="customWidth"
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
                                        ":name:" +
                                        modified_doc[key].name +
                                        ":content:key:" +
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
                                        ":name:" +
                                        modified_doc[key].name +
                                        ":content:key:" +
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
                                class="customWidth"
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
                  selectAll(doc);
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
          <Button onClick={onSubmit} className="btn-defaut">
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
