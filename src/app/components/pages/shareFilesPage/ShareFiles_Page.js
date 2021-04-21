import React, { useState, useEffect } from "react";
import Turtle_Formatter from "../../../services/Turtle_Formatter";
import { SessionProvider, useSession } from "@inrupt/solid-ui-react";
import { Button, Table, Modal, InputGroup, FormControl, Form } from "react-bootstrap";
import Spinner from "../../pageHelper/Spinner/Spinner"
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

import { FOAF, VCARD } from "@inrupt/vocab-common-rdf";
const $rdf = require('rdflib');

const STORAGE_PREDICATE = "http://www.w3.org/ns/pim/space#storage";

const ShareFiles_Page = (props) => {
  const { session } = useSession();
  const [webId, setWebId] = useState(getDefaultSession().info.webId);
  const [resource, setResource] = useState(webId);
  const [profile, setProfile] = useState({ first_name: null });
  const [privateFileList, setPrivateFileList] = useState([]);
  const [modalShow, setModalShow] = React.useState(false);
  const [url, setUrl] = useState('');
  const [doc, setDoc] = useState();
  const [check, setCheck] = useState(true);
  const [is_loading, setLoading] = useState(true);
  const [is_loading_modal, setLoadingModal] = useState(true);

  console.log("ShareFiles_Page", session);
  //checkbox and designing
  const renderPage = (modified_doc) => {
    return Object.keys(modified_doc).map((key) => {
      return (<div key={key}>
        <h4>Section: {modified_doc[key].name}</h4>

        {modified_doc[key].tree !== undefined && Object.keys(modified_doc[key].tree).map((tree_key) => {
          return (<tr key={tree_key}><h6>{tree_key}</h6>
            {Object.keys(modified_doc[key].tree[tree_key]).map((tree_tree_key) => {
              return (
                <tr key={modified_doc[key].tree[tree_key]}>
                  <td>
                    <Form.Group controlId={modified_doc[key].tree[tree_key]}>
                      <Form.Check type="checkbox" checked={check} />
                    </Form.Group>
                  </td>
                  <td class="customWidth" >{modified_doc[key].tree[tree_key][tree_tree_key].name}</td>

                  <td  >{modified_doc[key].tree[tree_key][tree_tree_key].value}</td>
                </tr>);
            })}
          </tr>);
        })}

        {modified_doc[key].content !== undefined && Object.keys(modified_doc[key].content).map((content_key) => {
          return (modified_doc[key].content[content_key].name !== undefined &&
            <tr key={modified_doc[key].content[content_key]}>
              <tr key={modified_doc[key].content[content_key]}>
                <td>
                  <Form.Group controlId={modified_doc[key].content[content_key]}>
                    <Form.Check type="checkbox" checked={check} />
                  </Form.Group>
                </td>
                <td class="customWidth" key={modified_doc[key].content[content_key].name}>

                  {modified_doc[key].content[content_key].name}</td>
                {modified_doc[key].content[content_key].value !== undefined &&
                  <td key={modified_doc[key].content[content_key].value}>{modified_doc[key].content[content_key].value}</td>}
              </tr>
            </tr>);
        })}
        <br />
      </div>)
    })
  }
  function OpenFileModal(props) {
    const [inputPodUrl, setinputPodUrl] = useState("");
    const onSubmit = () => {

      props.onSubmitUrl(inputPodUrl);
      //  setinputPodUrl("");
    };
    if (props.url !== undefined) {
      //getData form solid
      try {

        console.log("modified_doc in popup", typeof doc);
        // let name = props.url.substring(url.lastIndexOf("/") + 1);
      } catch (e) {
        console.log('e', e);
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
            File Name: {props.url.substring(url.lastIndexOf("/") + 1)}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {
            (is_loading_modal) ?
              <Spinner />
              :
              <>
                <p>Please select the data field which you want to share with the University/College.</p>
                <Table borderless >
                  <thead>
                    <tr>
                    </tr>
                  </thead>
                  <tbody> {doc !== undefined && renderPage(doc)}</tbody>
                </Table>
              </>
          }


        </Modal.Body>
        <Modal.Footer>
          {
            (!is_loading_modal) ?
              <Button onClick={onSubmit} className="btn-defaut">Submit Application</Button>
            :
            ""
          }
          <Button className="btn-warning" onClick={props.onHide}>
            Close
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
    console.log('open URl : ' + url);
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
      let xml = $rdf.serialize(doc, store, datas.internal_resourceInfo.aclUrl, 'application/rdf+xml');
      let formatter = new Turtle_Formatter();
      let modified_doc = formatter.generate_doc(xml);
      setLoadingModal(false)
      //console.log("modified_doc", modified_doc);


      setDoc(modified_doc);
    } catch (e) {
      console.log('e', e);
    };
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
              onSubmitUrl={(myPodUrl) => {
                // if (isValidURL(myPodUrl)) {
                console.log("valid url");
                // login(myPodUrl);
                //   }
                setModalShow(false);
                
              }}
              onHide={() => {setModalShow(false); setLoadingModal(true);} }
            />
          </div>

      }
    </>
  );
};
export default ShareFiles_Page;
