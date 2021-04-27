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
  return (
    <div className="content container">
      <h3>{pageDetails["course-page-heading"]}</h3>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, 
        sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
         Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris 
         nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in 
         reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla 
         pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa 
         qui officia deserunt mollit anim id est laborum.
      </p>

      <p>
      Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque 
      laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi 
      architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas 
      sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione 
      voluptatem sequi nesciunt. 
      </p>
      <p>
      Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet,
       consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et 
       dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem 
       ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? Quis autem vel eum 
       iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem 
       eum fugiat quo voluptas nulla pariatur?
      </p>
      <h3>Our Programs</h3>
      <div id="outer_course">
        <COURSE_MAIN courses={pageDetails["programs"]} subject_id={subject_id} uni_id={uni_id}/>
      </div>
    </div>
  );
};

export default Course_Page;
