import React, { useState, useEffect } from "react";
import Connection from "../../../services/Connection"
import "./Dashboard_Content.css"
import fontawesome from '@fortawesome/fontawesome'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheckSquare, faCoffee } from '@fortawesome/fontawesome-free-solid'
import Table from 'react-bootstrap/Table';
import { Modal, Button, InputGroup, FormControl } from "react-bootstrap";
import Spinner from "../../pageHelper/Spinner/Spinner"


function format_date(txt) {
    let date = new Date(txt);
    return (date.getHours() + ":" + (date.getMinutes()<10?'0':'') + date.getMinutes() + " " + date.getDate() + "/" + (date.getMonth() + 1) + "/" + date.getFullYear())
}



const Dashboard_Content = ({ user }) => {
    const [selected_application, set_selected_application] = useState({});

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

    const [applications, set_aplications] = useState([]);
    const [student_count, set_student_count] = useState(0);
    const [subject_count, set_subject_count] = useState(0);
    const [program_count, set_program_count] = useState(0);
    const [b_data_loaded, setDataLoad] = useState(false);
    const [b_data_loading, setDataLoading] = useState(true);
    const [b_show_modal, set_show_modal] = useState(false);
    fontawesome.library.add(faCheckSquare, faCoffee);

    let load_data = (async () => {
        setDataLoad(true)
        let con = new Connection();
        let response = await con.fetchApplicationsByUniId(user.university_id)
        set_aplications(response);
        let pods = [];
        for (let key in response) {
            let app = response[key]
            if (!pods.includes(app.podUrl)) pods.push(app.podUrl)
        }
        set_student_count(pods.length);
        let programs = con.getData();
        let sub_count = 0, pro_count = 0;
        if (programs[user.university_id]) {
            for (let sub_key in programs[user.university_id].subjects) {
                let subject = programs[user.university_id].subjects[sub_key];
                sub_count++;
                for (let pro_key in subject.programs) pro_count++
            }
            set_subject_count(sub_count);
            set_program_count(pro_count)
            setDataLoading(false)
        }
    })

    useEffect(() => {
        if (user && user.university_id && !b_data_loaded) load_data();
    })

    if(b_data_loading) return (<Spinner />)

    return (
        <div className="mt-30">
            <h5>Welcome {user.name}</h5>
            <div className="container mb-30">
                <div className="row">
                    <div className="col-lg-3 col-md-6">
                        <div className="card-counter primary">
                            <i className="fa fa-check-circle fa-5x dashicon" aria-hidden="true"></i>
                            <span className="count-numbers">{applications.length}</span>
                            <span className="count-name">Applications</span>
                        </div>
                    </div>

                    <div className="col-lg-3 col-md-6">
                        <div className="card-counter danger">
                            <i className="fas fa-user-graduate fa-5x dashicon" aria-hidden="true"></i>
                            <span className="count-numbers">{student_count}</span>
                            <span className="count-name">Students</span>
                        </div>
                    </div>

                    <div className="col-lg-3 col-md-6">
                        <div className="card-counter success">
                            <i className="fas fa-briefcase fa-5x dashicon" aria-hidden="true"></i>
                            <span className="count-numbers">{subject_count}</span>
                            <span className="count-name">Subjects</span>
                        </div>
                    </div>

                    <div className="col-lg-3 col-md-6">
                        <div className="card-counter info">
                            <i className="fas fa-certificate fa-5x dashicon" aria-hidden="true"></i>
                            <span className="count-numbers">{program_count}</span>
                            <span className="count-name">Programs</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="container mb-30">
                <Table striped bordered hover>
                    <thead>
                        <tr>
                            <th>POD</th>
                            <th>Subject</th>
                            <th>Program</th>
                            <th>Applied On</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {

                            applications.map((ele, key) =>

                                <tr key={key}>
                                    <td>{ele.podUrl}</td>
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
            </div>

            <ViewApplicationPreview
                application={selected_application}
                show={b_show_modal}
                onHide={() => set_show_modal(false)}
            />
        </div>
    )
}

export default Dashboard_Content
