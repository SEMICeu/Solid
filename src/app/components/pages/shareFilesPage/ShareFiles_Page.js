import React, { useState, useEffect } from "react";
import { useParams } from 'react-router-dom';
import Turtle_Formatter from "../../../services/Turtle_Formatter";
import { SessionProvider, useSession } from "@inrupt/solid-ui-react";
import { useHistory } from "react-router-dom";
import Spinner from "../../pageHelper/Spinner/Spinner"
import {
  Button,
  Table,
  Modal,
  InputGroup,
  FormControl,
  Form,
  Alert,
} from "react-bootstrap";
import {
  getDefaultSession,
  handleIncomingRedirect,
  LDP,
} from "@inrupt/solid-client-authn-browser";
import { Session } from "@inrupt/solid-client-authn-browser";
import axios from 'axios';
import {
  getSolidDataset,
  getThing,
  getThingAll,
  getStringNoLocale,
  getStringNoLocaleAll,
  getUrlAll,
  getContainedResourceUrlAll,
  getSourceUrl,
  getFile,
} from "@inrupt/solid-client";
import Connection from '../../../services/Connection';

import { FOAF, VCARD } from "@inrupt/vocab-common-rdf";
const $rdf = require("rdflib");
const  con = new Connection();
const STORAGE_PREDICATE = "http://www.w3.org/ns/pim/space#storage";

const ShareFiles_Page = (props) => {
  ///uId,Program,subject from usePrams
  //programId,program,uni_id,subjectId,subject,
  //u_id+'&subject_id='+subject_id+'&program_id='+program_id
  
  const search = window.location.search;
  const params = new URLSearchParams(search);
  const  history = useHistory();
  const { session } = useSession();
  const [webId, setWebId] = useState(getDefaultSession().info.webId);
  const [resource, setResource] = useState(webId);
  const [profile, setProfile] = useState({ first_name: null });
  const [privateFileList, setPrivateFileList] = useState([]);
  const [modalShow, setModalShow] = React.useState(false);
  const [url, setUrl] = useState("");
  const [doc, setDoc] = useState();
  const [checkBoxObj, setCheckBoxObj] = useState({});
  const [selectAllcheck,setSelectAllcheck] = useState();
  const [successModalShow,setSuccessModalShow]=useState();
  const [podUrl,setpodUrl]=useState();
  const [is_loading, setLoading] = useState(true);
  const [is_loading_modal, setLoadingModal] = useState(true);
 //const {uni_id,subject_id,program_id} = useParams();
   const uni_id = params.get('uni_id');
   const subject_id = params.get('subject_id');
   const program_id = params.get('program_id');
   

  const selectAll = (modified_doc) =>{
    let checkboxIndexs = new Set(); 
      //setAllcheck box to true
      for (let id in modified_doc) {
      //  console.log(id, modified_doc[id]);
        let content = modified_doc[id].content;
        let tree = modified_doc[id].tree;
        for (let index in content) {
          checkboxIndexs.add(content[index].name+':'+content[index].value+':'+index);

        }

        for (let key in tree) {
          for(let i=0;i<tree[key].length;i++){
             checkboxIndexs.add(tree[key][i].name+':'+tree[key][i].value+':'+i);
          }
        }
      }
      //console.log('checkboxIndexs',checkboxIndexs);
      var arr = Array.from(checkboxIndexs);
      for(let val in arr){
       
        let eleme = arr[val];
        console.log('ele',eleme);
        //setPrivateFileList((urlList) => [...urlList, urls[id].internal_url]);
        setCheckBoxObj({ ...checkBoxObj, ...{ [eleme]: true } });
        
      }
      setSelectAllcheck(!selectAllcheck);
     // const [selectAllcheck,setSelectAllcheck] = useState();
  }
  const handleCheckChange = (id) => {
    setCheckBoxObj({ ...checkBoxObj, ...{ [id]: !checkBoxObj[id] } });
    console.log("checkbox", checkBoxObj);
  };
  //console.log("ShareFiles_Page", session);
  //checkbox and designing
  const renderPage = (modified_doc) => {
    
    //selectAll(modified_doc);
    return Object.keys(modified_doc).map((key) => {
      return (
        <div key={key}>
          <h3>{modified_doc[key].name}</h3>

          {modified_doc[key].tree !== undefined &&
            Object.keys(modified_doc[key].tree).map((tree_key, index) => {
              return (
                <tr key={tree_key}>
                  <h4>{tree_key}</h4>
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
                                    treName + ":" + treVal + ":" + index
                                  );
                                }}
                                checked={
                                  checkBoxObj[
                                    treName + ":" + treVal + ":" + index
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
                                contName + ":" + contVal + ":" + index
                              );
                            }}
                            checked={
                              checkBoxObj[
                                contName + ":" + contVal + ":" + index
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
                  </tr>
                )
              );
            })}
          <br />
        </div>
      );
    });
    
  };
  function OpenFileModal(props) {
    const onSubmit = () => {
       props.onSubmit();
      //  setinputPodUrl("");
    };
   // setLoadingModal(true);
  //  setCheckBoxObj();
    return (
      <Modal
        {...props}
        size="lg"
        aria-labelledby="contained-modal-Enter-user-pod-url"
        centered
      >
        <Modal.Header>
          <Modal.Title id="contained-modal-Enter-user-pod-url">
            File Name :{props.url.substring(url.lastIndexOf("/") + 1)}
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
          <Table borderless>
            <thead>
              <tr></tr>
            </thead>
            <tbody> {doc !== undefined && renderPage(doc)}</tbody>
          </Table>
        </Modal.Body>
        <Modal.Footer>
        <Button onClick={onSubmit} className="btn-defaut">Submit Application</Button>
          {/*
            (!is_loading_modal) ?
              <Button onClick={onSubmit} className="btn-defaut">Submit Application</Button>
            :
            ""
          */}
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
        size="lg"
        centered
      >
        <Modal.Body>
          <p> successfully Applied </p>
        </Modal.Body>
        <Modal.Footer className="model-no-border">
        
          <Button className="btn-defaut" onClick={props.onHide}>
            OK
          </Button>
        </Modal.Footer>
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
      
      setModalShow(true);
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
            Open & Share
          </Button>
        </td>
      </tr>
    );
  });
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
            <h3> Please Select Files to Share with this university </h3>

            <Table striped bordered hover>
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
              onSubmit={async() => {
                
                
                    localStorage.setItem('podUrl',  podUrl);
                    // insertPrograms(encodedUrl,programId,program,uni_id,subject_id,subject,sharedFileDetails,podUrl,fileName){
                    let sharedFileDetails = doc;
                    let universityData = con.getData();
                    //insert to db
                    //const {u_id,subject_id,program_id} = useParams();
                    
                    const encodedUrl = encodeURI(podUrl);
                    console.log('sharedFileDetails ',JSON.stringify(sharedFileDetails));
                    console.log('ene',encodedUrl);
                    let fileName = url.substring(url.lastIndexOf("/") + 1);
                    let program = universityData[uni_id]["subjects"][subject_id].name;
                    let subject = universityData[uni_id]["subjects"][subject_id].name;

                    const { data,status} = await con.insertPrograms(encodedUrl,
                      program_id,program,uni_id,subject_id,subject,JSON.stringify(sharedFileDetails),podUrl,fileName);
                    
                    
                      if(status===200){
                        console.log('success');
                        setModalShow(false);
                        setSuccessModalShow(true);
                        console.log('data',data);
                      }else{
                        console.log('error while inserting db');
                      }
                   
                  }}
              onHide={() => {setModalShow(false); setLoadingModal(true);} }
            />
             <SuccessModal
              show={successModalShow}
              onHide={()=>{
                history.push('/course_detail/'+podUrl);
                setSuccessModalShow(false);}}
              />
          </div>

      }
    </>
  );
};
export default ShareFiles_Page;
