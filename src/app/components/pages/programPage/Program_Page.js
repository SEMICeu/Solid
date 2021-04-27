import React, { useState } from "react";
import { Tabs, Tab } from "react-bootstrap";
import { useParams } from "react-router-dom";
import Connection from '../../../services/Connection';
import { Session } from "@inrupt/solid-client-authn-browser";
import NOT_FOUND from "../../pageHelper/notfound/NOT_FOUND";
import EnterPodUrlModal from '../../pageHelper/Modal/EnterPodUrlModal';

const session = new Session();
const con = new Connection();
const hostUrl = con.gethostUrl();

function isValidURL(string) {
  var res = string.match(
    /(http(s)?:\/\/.)?(www\.)?[-a-zA-Z0-9@:%._\+~#=]{2,256}\.[a-z]{2,6}\b([-a-zA-Z0-9@:%_\+.~#?&//=]*)/g
  );
  return res !== null;
}


async function login(url,u_id,subject_id,program_id) {
  if (!session.info.isLoggedIn) {
    await session.login({
      oidcIssuer: url,
      redirectUrl: hostUrl+"/shared_details?uni_id="+u_id+'&subject_id='+subject_id+'&program_id='+program_id,
    });
  }
}

const Program_Page = () => {
  const [key, setKey] = useState("home");
  const { subject_id } = useParams();
  const { program_id } = useParams();
  const { uni_id } = useParams();
  const [modalShow, setModalShow] = React.useState(false);

  
  var data = con.getData();

  if (!data[uni_id] ||
    !data[uni_id]["subjects"][subject_id] || 
    !data[uni_id]["subjects"][subject_id]["programs"][program_id] ) 
      return (<NOT_FOUND />)

  const programPageDetails = data[uni_id]["subjects"][subject_id]["programs"][program_id];  
  const courseDetails = programPageDetails["WhatWillYouStudy"];
  
 
  return (
    <div className="content container">
      <div className="content-block pb-20">
        <h3>What is {programPageDetails.name}?</h3>
        <p>
        At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis 
        praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias
         excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui 
         officia deserunt mollitia animi, id est laborum et dolorum fuga.
        </p>
        <p>
        Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est 
         eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, 
         omnis voluptas assumenda est, omnis dolor repellendus. 
        </p>
        <p className="pl-25">
        
         
          
        aut perferendis doloribus asperiores 
         repellat.
        </p>
        <p className="pl-25">
        Tempor:ibus autem quibusdam et  <br/>
        aut : officiis debitis aut rerum necessitatibus <br/>
        saepe: eveniet ut et voluptates repudiandae <br/>
        sint: et molestiae non recusandae. Itaque earum  <br/>
        rerum: hic tenetur a sapiente delectus,<br/>
        utaut: reiciendis voluptatibus maiores alias consequatur 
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
          Temporibus autem quibusdam et aut officiis debitis aut rerum
          necessitatibus saepe eveniet ut et voluptates repudiandae sint et
          <br />
          <br />
          molestiae non recusandae. Itaque earum rerum hic tenetur a sapiente
          delectus, ut aut reiciendis
          <br />
          <br />
          voluptatibus maiores alias consequatur aut
          <br />
          <br />
          perferendis doloribus asperiores repellat.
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
            login(myPodUrl, uni_id,subject_id,program_id);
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
              <Tab eventKey={key} title={key}>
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
