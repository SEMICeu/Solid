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
import SuccessModal from '../../pageHelper/Modal/SuccessModal';
import OpenFileModal from '../../pageHelper/Modal/OpenFileModal';
const $rdf = require("rdflib");
const con = new Connection();
const STORAGE_PREDICATE = "http://www.w3.org/ns/pim/space#storage";

const ShareFiles_Page = () => {

  const search = window.location.search;
  const params = new URLSearchParams(search);
  const history = useHistory();
  const { session } = useSession();
  const [webId, setWebId] = useState(getDefaultSession().info.webId);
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


  
  handleIncomingRedirect({
    restorePreviousSession: true,
  })
    .then((info) => {
      if (info === undefined) return;
      setWebId(info.webId);
    })
    .catch((ex) => {
      console.log("Error ", ex);
    });

    const selectAll = (modified_doc) => {
      let checkboxIndexs = new Set();
      for (let id in modified_doc) {
        let content = modified_doc[id].content;
        let tree = modified_doc[id].tree;
        for (let index in content) {
          const content_key =
            id +
            ":" +
            modified_doc[id].name +
            ":content:" +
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
              ":" +
              modified_doc[id].name +
              ":tree:" +
              key +
              ":" +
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

  const shareFile = async (url) => {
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

      setDoc(modified_doc);
      setLoadingModal(false);
      selectAll(modified_doc);
    } catch (e) {
      console.log("shareFile Exception", e);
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
  const clone = (obj) => {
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
      const profileDataset = await getSolidDataset(webId, {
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
              checkBoxObj={checkBoxObj}
              setCheckBoxObj={setCheckBoxObj}
              doc={doc}
              is_loading_modal={is_loading_modal}
              setLoadingModal={setLoadingModal}
              selectAllcheck={selectAllcheck}
              setSelectAllcheck={setSelectAllcheck}
              selectAll = {selectAll}
              onSubmit={async () => {
                let deletedKeys = [];
                let copyDoc = clone(doc);

               Object.keys(checkBoxObj).forEach(function (key) {
                if (checkBoxObj[key] === false) {
                  deletedKeys.push(key);
                }
              });
              try{
                if(deletedKeys.length>0){
                  deletedKeys.forEach(element => {
                    let myData = element.split(':');
                    if(myData.includes('content')){
                     
                     delete copyDoc[myData[0]][myData[2]][myData[3]].name;
                     delete copyDoc[myData[0]][myData[2]][myData[3]].value;
                     if(copyDoc[myData[0]][myData[2]][myData[3]].href !== undefined){
                      delete copyDoc[myData[0]][myData[2]][myData[3]].href;
                     }
                     
                    }
                    if(myData.includes('tree')){
                      
                      delete  copyDoc[myData[0]][myData[2]][myData[3]][myData[4]].name;
                      delete  copyDoc[myData[0]][myData[2]][myData[3]][myData[4]].value;
                      if(copyDoc[myData[0]][myData[2]][myData[3]][myData[4]].href !== undefined){
                        delete copyDoc[myData[0]][myData[2]][myData[3]][myData[4]].href;
                       }
                    }
                  });
                }
              }catch(e){
                console.log('delete key Error',e);
              }

                setModalShow(false);
          
                let universityData = con.getData();               

                const encodedUrl = encodeURI(podUrl);
                let fileName = url.substring(url.lastIndexOf("/") + 1);
                let program = universityData[uni_id]["subjects"][subject_id].name;
                let subject = universityData[uni_id]["subjects"][subject_id].programs[program_id].name;
                const { status } = await con.insertPrograms(encodedUrl,
                  program_id, program, uni_id, subject_id, subject, JSON.stringify(copyDoc), podUrl, fileName);


                if (status === 200) {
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
                setCheckBoxObj({});
                setSelectAllcheck(false);
                setSuccessModalShow(false);
                history.push('/course_detail');
              }}
              />
          </div>
      }
    </>
  );
};
export default ShareFiles_Page;
