import React, { useState, useEffect } from "react";
import Turtle_Formatter from "../../../services/Turtle_Formatter";
import { useSession } from "@inrupt/solid-ui-react";
import { useHistory } from "react-router-dom";
import Spinner from "../../pageHelper/Spinner/Spinner"
import Check_Mark from "../../pageHelper/checkmark/Check_Mark"
import {Button,Table,Modal,Form} from "react-bootstrap";
import {getDefaultSession,handleIncomingRedirect} from "@inrupt/solid-client-authn-browser";
import {getSolidDataset,getThing,getUrlAll,getContainedResourceUrlAll,getSourceUrl,getFile} from "@inrupt/solid-client";
import Connection from '../../../services/Connection';

const $rdf = require("rdflib");
const con = new Connection();
const STORAGE_PREDICATE = "http://www.w3.org/ns/pim/space#storage";

const ShareFiles_Page = (props) => {

  const search = window.location.search;
  const params = new URLSearchParams(search);
  const history = useHistory();
  const { session } = useSession();
  const [webId, setWebId] = useState(getDefaultSession().info.webId);
  const [resource, setResource] = useState(webId);
  const [profile, setProfile] = useState({ first_name: null });
  const [privateFileList, setPrivateFileList] = useState([]);
  const [modalShow, setModalShow] = React.useState(false);
  const [url, setUrl] = useState("");
  const [doc, setDoc] = useState();
  const [checkBoxObj, setCheckBoxObj] = useState({});
  const [selectAllcheck, setSelectAllcheck] = useState(false);
  const [successModalShow, setSuccessModalShow] = useState(false);
  const [podUrl, setpodUrl] = useState();
  const [is_loading, setLoading] = useState(true);
  const [is_loading_modal, setLoadingModal] = useState(false);
  const uni_id = params.get('uni_id');
  const subject_id = params.get('subject_id');
  const program_id = params.get('program_id');
  const [sharedFileDetails, setSharedFileDetails] = useState([]);

  const selectAll = (modified_doc) => {
    let checkboxIndexs = new Set();
    for (let id in modified_doc) {
      let content = modified_doc[id].content;
      let tree = modified_doc[id].tree;
      for (let index in content) {
        const content_key = id+':name:'+modified_doc[id].name+':content:key:'+index+':name:'+ content[index].name + ":value:" + content[index].value;
        //const content_key = content[index].name + ':' + content[index].value + ':' + index;
        if (!checkboxIndexs.has(content_key)) {
          checkboxIndexs.add(content_key);
        }

      }

      for (let key in tree) {
        for (let i = 0; i < tree[key].length; i++) {
          const tree_key = id+':name:'+modified_doc[id].name+':tree:tree_key:'+key+':tree_tree_key:'+i+':name:'+ tree[key][i].name + ":value:" + tree[key][i].value;
                               
          //const tree_key = tree[key][i].name + ':' + tree[key][i].value + ':' + i;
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
        [element]: !selectAllcheck
      }
      mergeObj = { ...mergeObj, ...obj };
    }
    setCheckBoxObj({ ...checkBoxObj, ...mergeObj });
    setSelectAllcheck(!selectAllcheck);
    console.log('checkBoxObj',checkBoxObj);

  }
  const handleCheckChange = (id) => {
    setCheckBoxObj({ ...checkBoxObj, ...{ [id]: !checkBoxObj[id] } });
  };

  const renderPage = (modified_doc) => {
    console.log('modified_doc',modified_doc);
    return Object.keys(modified_doc).map((key) => {
      return (
        <tr key={key}>
          <td>{
                (modified_doc[key].href)? <a href={modified_doc[key].href} target="_blank">{modified_doc[key].name}</a>
                    : modified_doc[key].name
                }</td>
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
                  {Object.keys(modified_doc[key].tree[tree_key]).map(
                    (tree_tree_key, index) => {
                      const treName =
                        modified_doc[key].tree[tree_key][tree_tree_key].name !==
                          undefined
                          ? modified_doc[key].tree[tree_key][tree_tree_key].name
                          : "";
                      const treVal =
                        modified_doc[key].tree[tree_key][tree_tree_key]
                          .value !== undefined
                          ? modified_doc[key].tree[tree_key][tree_tree_key]
                            .value
                          : "";
                          const trehref =
                          modified_doc[key].tree[tree_key][tree_tree_key]
                            .href !== undefined
                            ? modified_doc[key].tree[tree_key][tree_tree_key]
                              .href
                            : "";
                      return (
                        <tr key={treName + ":" + treVal + ":" + index}>
                          <td>
                            <Form.Group
                              controlId={treName + ":" + treVal + ":" + index}
                            >
                              <Form.Check
                                type="checkbox"
                                defaultValue="true"
                                onChange={() => {
                                  handleCheckChange(
                                    key+':name:'+modified_doc[key].name+':tree:tree_key:'+tree_key+':tree_tree_key:'+tree_tree_key+':name:'+ treName + ":value:" + treVal
                                  );
                                }}
                                checked={
                                  checkBoxObj[
                                    key+':name:'+modified_doc[key].name+':tree:tree_key:'+tree_key+':tree_tree_key:'+tree_tree_key+':name:'+ treName + ":value:" + treVal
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
                            <td key={treName + ":" + treVal + ":value"}>
                              {treVal}
                            </td>
                          )}
                        </tr>
                      );
                    }
                  )}
                  </tbody>
                  </Table>
                  </td>
                </tr>
              );
            })}

          {modified_doc[key].content !== undefined &&
            Object.keys(modified_doc[key].content).map((content_key, index) => {
              const contName =
                modified_doc[key].content[content_key].name !== undefined
                  ? modified_doc[key].content[content_key].name
                  : "";
              const contVal =
                modified_doc[key].content[content_key].value !== undefined
                  ? modified_doc[key].content[content_key].value
                  : "";

              return (
                modified_doc[key].content[content_key].name !== undefined && (
                  
                    <tr
                      key={modified_doc[key].content[content_key] + ":" + index}
                    >
                      <td>
                        <Form.Group
                          controlId={contName + ":" + contVal + ":" + index}
                        >
                          <Form.Check
                            type="checkbox"
                            defaultValue="true"
                            onChange={() => {
                              handleCheckChange(
                                key+':name:'+modified_doc[key].name+':content:key:'+content_key+':name:'+ contName + ":value:" + contVal
                              );
                            }}
                            checked={
                              checkBoxObj[
                                key+':name:'+modified_doc[key].name+':content:key:'+content_key+':name:'+ contName + ":value:" + contVal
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
            })}

          </tbody>
          </Table>
          </td>
        </tr>
      );
    });

  };
  function OpenFileModal(props) {
    const onSubmit = () => {
      props.onSubmit();
    };

    return (

      <Modal
        {...props}
        size="lg"
        aria-labelledby="contained-modal-Enter-user-pod-url"
        centered
      >



          {(!is_loading_modal) ?
            <>
              <Modal.Header>
                <Modal.Title id="contained-modal-Enter-user-pod-url">
                  File Name: {props.url.substring(url.lastIndexOf("/") + 1)}
                </Modal.Title>
              </Modal.Header>
              <Modal.Body>
                <Form.Group
                  controlId="Select All"
                >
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
            :
              <>              
              <Modal.Body>
                <Spinner />
              </Modal.Body>
              </>
             }

        <Modal.Footer>

          {(!is_loading_modal) ?
            <Button onClick={onSubmit} className="btn-defaut">Submit Application</Button>
            :
            ""}

          <Button className="btn-warning" onClick={props.onHide}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

    );
  }

  function SuccessModal(props) {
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
          <Button className="btn-defaut text-center" onClick={props.onHide}>
            check application status
          </Button>
        </Modal.Body>
      </Modal>
    );
  }

  handleIncomingRedirect({
    restorePreviousSession: true,
  })
    .then((info) => {
      if (info === undefined) return;
      setWebId(info.webId);
      setResource(webId);
    })
    .catch((ex) => {
      console.log("Error ", ex);
    });

  const shareFile = async (url) => {
    console.log("open URl : " + url);
    setLoadingModal(true);
    setModalShow(true);

    setUrl(url);
    try {
      var datas = await getFile(url, { fetch: session.fetch });
      // const text = datas
      //console.log('datas',datas);
      let text = await datas.text();
      let doc = $rdf.sym(url);
      let store = $rdf.graph();
      $rdf.parse(text, store, doc.uri, datas.type);
      let xml = $rdf.serialize(
        doc,
        store,
        datas.internal_resourceInfo.aclUrl,
        "application/rdf+xml"
      );
      let formatter = new Turtle_Formatter();
      let modified_doc = formatter.generate_doc(xml);
      //console.log("modified_doc", modified_doc);

      setDoc(modified_doc);
      setLoadingModal(false);
      // console.log('checkBoxObj',checkBoxObj);
    } catch (e) {
      console.log("e", e);
    }
  };

  const privateUrl = privateFileList.map((url) => {
    let name = url.substring(url.lastIndexOf("/") + 1);
    return (
      <tr>
        <td> {name} </td>
        <td>
          {" "}
          <Button
            onClick={() => {
              shareFile(url);
            }}
          >
            Select File
          </Button>
        </td>
      </tr>
    );
  });
  function clone(obj) {
    var copy;

    // Handle the 3 simple types, and null or undefined
    if (null == obj || "object" != typeof obj) return obj;

    // Handle Date
    if (obj instanceof Date) {
        copy = new Date();
        copy.setTime(obj.getTime());
        return copy;
    }

    // Handle Array
    if (obj instanceof Array) {
        copy = [];
        for (var i = 0, len = obj.length; i < len; i++) {
            copy[i] = clone(obj[i]);
        }
        return copy;
    }

    // Handle Object
    if (obj instanceof Object) {
        copy = {};
        for (var attr in obj) {
            if (obj.hasOwnProperty(attr)) copy[attr] = clone(obj[attr]);
        }
        return copy;
    }

    throw new Error("Unable to copy obj! Its type isn't supported.");
}
  //read files
  useEffect(() => {
    if (!session || !session.info.isLoggedIn) return;
    (async () => {
      const profileDataset = await getSolidDataset(session.info.webId, {
        fetch: session.fetch,
      });
      const profileThing = getThing(profileDataset, session.info.webId);
      const podsUrls = getUrlAll(profileThing, STORAGE_PREDICATE);
      const pod = podsUrls[0];
      setpodUrl(pod);
      const containerUri = `${pod}private/`;
      var datas = await getSolidDataset(containerUri, { fetch: session.fetch });

      const fileContentUrls = getContainedResourceUrlAll(datas);
      const urls = fileContentUrls.map((file) =>
        getThing(getSourceUrl(datas), file)
      );

      setPrivateFileList([]);

      for (let id in urls) {
        setPrivateFileList((urlList) => [...urlList, urls[id].internal_url]);
      }
      setLoading(false);
    })();
  }, [session, session.info.isLoggedIn]);

  return (
    <>
      {
        (is_loading) ?
          <Spinner />
          :
          <div className="content container">
            <h3> Your Private Files </h3>
            <p>Following is a list of your private files stored on the POD you logged in. Please select the file to select the information you wish to share with the university.</p>
            <p>If you find any difficulities to select the file, please feel free to contact us on support@pwc.com</p>
            <Table >
              <thead>
                <tr>
                  <th>File Name</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>{privateUrl}</tbody>
            </Table>

            <OpenFileModal
              url={url}
              show={modalShow}
              onSubmit={async () => {
                let deletedKeys = [];
                let copyDoc = clone(doc);

               Object.keys(checkBoxObj).forEach(function (key, value) {
                if (checkBoxObj[key] === false) {
                  deletedKeys.push(key);
                }
              });
             
                if(deletedKeys.length>0){
                  deletedKeys.forEach(element => {
                    let myData = element.split(':');
                    if(myData.includes('content')){
                      copyDoc[myData[0]][myData[3]].splice(myData[5],1);
                    }
                    if(myData.includes('tree')){
                      copyDoc[myData[0]][myData[3]][myData[5]].splice(myData[7],1);
                    }
                  });
                }
          
                let universityData = con.getData();
               
                
                console.log('copyDoc',copyDoc);

                const encodedUrl = encodeURI(podUrl);
               // console.log('sharedFileDetails ', JSON.stringify(copyDoc));
               // console.log('ene', encodedUrl);
                let fileName = url.substring(url.lastIndexOf("/") + 1);
                let program = universityData[uni_id]["subjects"][subject_id].name;
                let subject = universityData[uni_id]["subjects"][subject_id].programs[program_id].name;

                const { data, status } = await con.insertPrograms(encodedUrl,
                  program_id, program, uni_id, subject_id, subject, JSON.stringify(copyDoc), podUrl, fileName);


                if (status === 200) {
                  console.log('success');
                  setModalShow(false);
                  setSuccessModalShow(true);
                } else {
                  console.log('error while inserting db');
                }

              }}
              onHide={() => { 
                setCheckBoxObj({});
                setSelectAllcheck(false);
                setModalShow(false); 
                setLoadingModal(true); }}
            />
            <SuccessModal
              show={successModalShow}
              onHide={()=>{
                history.push('/course_detail');
                setSuccessModalShow(false);}}
              />
          </div>

      }
    </>
  );
};
export default ShareFiles_Page;
