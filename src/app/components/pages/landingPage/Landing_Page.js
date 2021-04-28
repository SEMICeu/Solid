import React from 'react'
import COURSE_MAIN from "./courses/Course_Main";
import NEWS_MAIN from "../../pageHelper/news/News_Main"
import NOT_FOUND from "../../pageHelper/notfound/NOT_FOUND"

import { useParams } from 'react-router-dom';
import Connection from '../../../services/Connection';


const Landing_Page = () => {
    const { uni_id } = useParams();

    var con = new Connection();
    var data = con.getData();

    
    if(!data[uni_id])
    return (<NOT_FOUND />)

    const news = data[uni_id]['news'];
    const courses = data[uni_id]['subjects'];
    //local Storage: store loginId
    
    return (
      <div className="content container">
        <div className="content-block">
          <h3>{data[uni_id]["landing-page-content"][0].heading}</h3>
          <div>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Turpis
            massa tincidunt dui ut ornare lectus sit. Sollicitudin aliquam
            ultrices sagittis orci a scelerisque. Elit at imperdiet dui accumsan
            sit amet nulla facilisi. Velit scelerisque in dictum non
            consectetur. Dui ut ornare lectus sit amet. Vestibulum morbi blandit
            cursus risus at. Enim ut tellus elementum sagittis vitae et.
            Scelerisque in dictum non consectetur a erat nam at. In ante metus
            dictum at. Morbi tristique senectus et netus et malesuada fames ac
            turpis. Nulla porttitor massa id neque aliquam vestibulum. Volutpat
            maecenas volutpat blandit aliquam etiam erat velit scelerisque.
          </p>
          </div>
        </div>

        <div className="content-block">
          <h3>{data[uni_id]["landing-page-content"][1].heading}</h3>
          <div>
            <p>
              In ante metus dictum at tempor. Lacus sed viverra tellus in. In
              aliquam sem fringilla ut morbi tincidunt. Pulvinar elementum
              integer enim neque. Magna sit amet purus gravida quis blandit
              turpis cursus. Eros donec ac odio tempor orci. Egestas pretium
              aenean pharetra magna ac placerat. Eu ultrices vitae auctor eu
              augue ut lectus arcu. Tincidunt augue interdum velit euismod in
              pellentesque massa placerat. Mauris a diam maecenas sed enim ut
              sem. Sed tempus urna et pharetra pharetra massa. Egestas tellus
              rutrum tellus pellentesque eu tincidunt tortor aliquam nulla.
              Tincidunt tortor aliquam nulla facilisi cras fermentum odio eu
              feugiat. Pellentesque elit ullamcorper dignissim cras. Imperdiet
              massa tincidunt nunc pulvinar. Est ante in nibh mauris cursus
              mattis molestie a. Lectus quam id leo in vitae turpis massa sed
              elementum. Tincidunt eget nullam non nisi est. Vulputate enim
              nulla aliquet porttitor lacus.
            </p>
          </div>
        </div>
        <div className="content-block">
          <h3>{data[uni_id]["landing-page-content"][2].heading}</h3>
          <div>
            <p>
              In ante metus dictum at tempor. Lacus sed viverra tellus in. In
              aliquam sem fringilla ut morbi tincidunt. Pulvinar elementum
              integer enim neque. Magna sit amet purus gravida quis blandit
              turpis cursus. Eros donec ac odio tempor orci. Egestas pretium
              aenean pharetra magna ac placerat. Eu ultrices vitae auctor eu
              augue ut lectus arcu. Tincidunt augue interdum velit euismod in
              pellentesque massa placerat. Mauris a diam maecenas sed enim ut
              sem. Sed tempus urna et pharetra pharetra massa. Egestas tellus
              rutrum tellus pellentesque eu tincidunt tortor aliquam nulla.
              Tincidunt tortor aliquam nulla facilisi cras fermentum odio eu
              feugiat. Pellentesque elit ullamcorper dignissim cras. Imperdiet
              massa tincidunt nunc pulvinar. Est ante in nibh mauris cursus
              mattis molestie a. Lectus quam id leo in vitae turpis massa sed
              elementum. Tincidunt eget nullam non nisi est. Vulputate enim
              nulla aliquet porttitor lacus.
            </p>
          </div>
        </div>
        <div className="content-block">
          <h3>Our Subjects</h3>
          <div id="outer">
            <COURSE_MAIN courses={courses} uni_id={uni_id} />
          </div>
        </div>
        <div className="content-block">
          <h3>News, events and publications</h3>
          <NEWS_MAIN news={news} />
        </div>
      </div>
    );
}

export default Landing_Page
