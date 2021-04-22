import React, { useState, useEffect } from 'react'
import { useSession } from "@inrupt/solid-ui-react";
import { Session } from "@inrupt/solid-client-authn-browser";
import Connection from '../../../services/Connection';
import { Button, Table, Modal, Form, InputGroup, FormControl} from "react-bootstrap";
import { getDefaultSession, handleIncomingRedirect} from "@inrupt/solid-client-authn-browser";
import {
  getSolidDataset,
  getThing,
  getUrlAll,
  getContainedResourceUrlAll,
  getSourceUrl,
  getFile,
} from "@inrupt/solid-client";
import Spinner from "../../pageHelper/Spinner/Spinner"

const session = new Session();

function isValidURL(string) {
  var res = string.match(
    /(http(s)?:\/\/.)?(www\.)?[-a-zA-Z0-9@:%._\+~#=]{2,256}\.[a-z]{2,6}\b([-a-zA-Z0-9@:%_\+.~#?&//=]*)/g
  );
  return res !== null;
}

async function login(url) {
  if (!session.info.isLoggedIn) {
    await session.login({
      oidcIssuer: url,
      redirectUrl: window.location,
    });
  }
}

function format_date(txt) {
  let date = new Date(txt);
  return (date.getHours() + ":" + (date.getMinutes()<10?'0':'') + date.getMinutes() + " " + date.getDate() + "/" + (date.getMonth() + 1) + "/" + date.getFullYear())
}

const AppliedCourseDetail_Page = () => {

  const [programList, setProgramList] = useState([]);
  const [webId, setWebId] = useState(getDefaultSession().info.webId);
  const { session } = useSession();
  const [resource, setResource] = useState(webId);
  const [modalShow,setModalShow] = useState(true);
  const [inputPodUrl,setinputPodUrl] = useState();
  const [bDataLoaded,setbDataLoaded] = useState(false);
  const [bLoading, setbLoading] = useState(false);
  const [b_show_modal, set_show_modal] = useState(false);
  const [selected_application, set_selected_application] = useState({});

  let load_application = async () =>{
    let con = new Connection();
    let programs = await con.fetchprograms(session.info.webId.replace("profile/card#me",""))
    console.log(programs);
    programs.forEach(element => {
      console.log('programs',JSON.parse(element.sharedFileDetails));
    });
   
    setProgramList(programs)
  }

  useEffect(() => {
    console.log("session", session)
    const urlParams = new URLSearchParams(window.location.search);
    if(urlParams.get('code')){
      setbLoading(true)
    }
  }, [])

  handleIncomingRedirect({
    restorePreviousSession: false,
  }).then((info) => {
      setbDataLoaded(true)
      if (info === undefined) return;
      setWebId(info.webId);
      setResource(webId);
      if(!session.info.isLoggedIn) setModalShow(true);
      else setModalShow(false);
      if(!bDataLoaded && session.info.isLoggedIn) load_application(); 
    })
    .catch((ex) => {
      console.log("Error ", ex);
    });

  //const { podurl } = useParams();
  //const { Frame, configureFrame, sync } = useEasybase();

 
function LoginModal(props) {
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
            <Button className="btn-defaut" onClick={props.onSubmit}>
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


function ViewApplicationPreview(props) {
  // const [selected_application, set_selected_application] = useState({});
  if (!selected_application.sharedFileDetails) { return (<></>) }
  let application = JSON.parse(selected_application.sharedFileDetails);
  console.log(application)


  return (
      <Modal
          {...props}
          size="lg"
          aria-labelledby="contained-modal-Enter-user-pod-url"
          centered
      >
          <Modal.Header>
              <Modal.Title id="contained-modal-Enter-user-pod-url">
                  Application For: {props.application.program}
              </Modal.Title>
          </Modal.Header>
          <Modal.Body>
              <Table hover>
                  <tbody>
                      {Object.entries(application).map(([key, value], i) =>
                          <tr key={key}>
                              <td>{
                                  (value.href)? <a href={value.href} target="_blank">{key}</a>
                                  : key
                              }</td>
                              <td>
                                  <Table hover>
                                      <tbody>
                                          {(value.tree) ? Object.entries(value.tree).map(([t_key, t_value], t_i) =>
                                              <tr key={t_key}>
                                                  <td>{t_key}</td>
                                                  <td>

                                                      <Table hover>
                                                          <tbody>
                                                              { Object.keys(t_value).map(([sub_key, sub_value], sub_i) =>
                                                                  <tr key={sub_key}>
                                                                      <td>{t_value[sub_key].name}</td>
                                                                      <td>{(t_value[sub_key].href) ? 
                                                                          <a href={t_value[sub_key].href} target="_blank">{t_value[sub_key].value}</a>
                                                                      :
                                                                          t_value[sub_key].value}</td>
                                                                  </tr>
                                                              ) 
                                                              }
                                                          </tbody>
                                                      </Table>
                                                  </td>
                                              </tr>
                                          ) :
                                              <></>
                                          }
                                          {(value.content) ? Object.entries(value.content).map(([c_key, c_value], t_i) =>
                                              <tr key={c_key}>
                                                  <td>{value.content[c_key].name}</td>
                                                  <td>
                                                      {value.content[c_key].value}
                                                      
                                                  </td>
                                              </tr>
                                          ) :
                                              <></>
                                          }
                                      </tbody>
                                  </Table>
                              </td>
                          </tr>
                      )}
                  </tbody>
              </Table>
          </Modal.Body>
          <Modal.Footer>
              <Button className="btn-warning" onClick={props.onHide}>
                  Close
    </Button>
          </Modal.Footer>
      </Modal>
  );
}
  
    return (      
      <div className="content container">
        {
          (bDataLoaded)?
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>File Name</th>
                <th>Subject</th>
                <th>Program</th>
                <th>Applied Date</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {programList.map((ele,i) => 
              
                <tr key={i}>
                  <td>{ele.sharedFile}</td>
                  <td>{ele.subject}</td>
                  <td>{ele.program}</td>
                  <td>{format_date(ele._createdOn)}</td>
                  <td>
                    <button type="button" className="btn btn-warning pt-3 pr-25 pb-3 pl-25 text-center" onClick={() => { set_show_modal(true); set_selected_application(ele) }}>
                        View Application
                    </button>
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
          : <></>
        }

        <LoginModal
                show={modalShow}
                onSubmit={
                  // async()=>{
                  //   const { data,status} = await con.fetchprograms(inputPodUrl);
                  //   if(status === 200){
                  //     console.log(data);
                  //     setModalShow(false);
                  //     setProgramList(data);
                  //   }
                  // }
                  (() => {
                    if (isValidURL(inputPodUrl)) {
                      login(inputPodUrl);
                    }
                  })

                }
                onHide={()=>{setModalShow(false);}}
                />
        
        <ViewApplicationPreview
                application={selected_application}
                show={b_show_modal}
                onHide={() => set_show_modal(false)}
            />
      </div>
    )
}

export default AppliedCourseDetail_Page
