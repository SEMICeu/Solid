import React, { useState, useEffect } from "react";
import Turtle_Formatter from "../../../services/Turtle_Formatter";
import { SessionProvider, useSession } from "@inrupt/solid-ui-react";
import { Button, Table,Modal,InputGroup,FormControl } from "react-bootstrap";
import {
  getDefaultSession,
  handleIncomingRedirect,
  LDP,
} from "@inrupt/solid-client-authn-browser";
import { Session } from "@inrupt/solid-client-authn-browser";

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

import { FOAF, VCARD, SCHEMA_INRUPT } from "@inrupt/vocab-common-rdf";

const STORAGE_PREDICATE = "http://www.w3.org/ns/pim/space#storage";

const ShareFiles_Page = () => {
  const { session } = useSession();
  const [webId, setWebId] = useState(getDefaultSession().info.webId);
  const [resource, setResource] = useState(webId);
  const [profile, setProfile] = useState({ first_name: null });
  const [privateFileList, setPrivateFileList] = useState([]);
  const [modalShow, setModalShow] = React.useState(false);
  const [url,setUrl] = useState('');

  function OpenFileModal(props) {
    const [inputPodUrl, setinputPodUrl] = useState("");
    const onSubmit = () => {
     
      props.onSubmitUrl(inputPodUrl);
    //  setinputPodUrl("");
    };
    if(props.url != undefined){
        //getData form solid
        try{
       // var datas =  getSolidDataset(props.url , { fetch: session.fetch });
        //const urls = getThing(getSourceUrl(datas, props.url));
        //console.log('datas',datas);
        }catch(e ){
            console.log('e',e);
        };
    
    }
    return (
      <Modal
        {...props}
        size="lg"
        aria-labelledby="contained-modal-Enter-user-pod-url"
        centered
      >
        <Modal.Header>
          <Modal.Title id="contained-modal-Enter-user-pod-url">
            Please Enter your pod url
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <InputGroup>
            <FormControl
              placeholder={props.url}
              aria-label="pod url"
              value={inputPodUrl}
              onChange={(e) => setinputPodUrl(e.target.value)}
              type="text"
            />
          </InputGroup>
        </Modal.Body>
        <Modal.Footer>
          <Button onClick={onSubmit}>Submit</Button>
          <Button className="btn-danger" onClick={props.onHide}>
            Cancel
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

    const shareFile = async (url) =>{
        console.log('open URl : '+url);
        setModalShow(true);
        setUrl(url);


        var datas = await getFile(url, { fetch: session.fetch });
        let text = await datas.text()

        
        const $rdf = require('rdflib')
        
        // $rdf.fetcher.setCredentials(url, {fetch: session.fetch})
        let doc = $rdf.sym(url);
        let store = $rdf.graph();
        $rdf.parse(text, store, doc.uri, datas.type);  // pass base URI
        let xml = $rdf.serialize(doc, store, datas.internal_resourceInfo.aclUrl, 'application/rdf+xml');

        let formatter = new Turtle_Formatter();
        let modified_doc = formatter.generate_doc(xml);
        console.log("modified_doc", modified_doc)
    }

  const privateUrl = privateFileList.map((url) => {
    let name = url.substring(url.lastIndexOf("/") + 1);
    return (
      <tr>
        <td> {name} </td>
        <td> <Button onClick={() => { shareFile(url); }}>Open & Share</Button></td>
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
    })();
  }, [session, session.info.isLoggedIn]);

  return (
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
        url= {url}
        show={modalShow}
        onSubmitUrl={(myPodUrl) => {
         // if (isValidURL(myPodUrl)) {
            console.log("valid url");
           // login(myPodUrl);
       //   }
          setModalShow(false);
        }}
        onHide={() => setModalShow(false)}
      />
    </div>
  );
};
export default ShareFiles_Page;
