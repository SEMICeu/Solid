import React from "react";
import { useParams } from "react-router-dom";
import COURSE_MAIN from "./Course_Main";
import Connection from '../../../services/Connection';
import NOT_FOUND from "../../pageHelper/notfound/NOT_FOUND"

const Course_Page = () => {
  const { uni_id } = useParams();
  const { subject_id } = useParams();
  
  var con = new Connection();
  var data = con.getData();

  if (!data[uni_id] ||
    !data[uni_id]["subjects"][subject_id]) 
      return (<NOT_FOUND />)

  const pageDetails = data[uni_id]["subjects"][subject_id];
  //const courses =  data['uni-id']['subjects'][subject_id]['programs'];
  console.log("courses ", pageDetails["programs"]);
  console.log("subject_id", subject_id);
  return (
    <div className="content container">
      <h3>{pageDetails["course-page-heading"]}</h3>
      <p>{pageDetails["course-page-content"]}</p>

      <p>
        subject_id is a highly specialised subject, but is about much more than
        just numbers. It looks specifically at the daily flow of money in and
        out of a business, keeping an eye on the balance and avoiding any future
        challenges.
      </p>
      <p>
        As one of the oldest and safest professions, often referred to as a ‘job
        for life’, a degree in {subject_id} will certain give you a wide variety
        of career options once you graduate.
      </p>
      <h3>Our Programs</h3>
      <div id="outer_course">
        <COURSE_MAIN courses={pageDetails["programs"]} subject_id={subject_id} uni_id={uni_id}/>
      </div>
    </div>
  );
};

export default Course_Page;
