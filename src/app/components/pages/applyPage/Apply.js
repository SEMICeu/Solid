import React from 'react'

const Apply = () => {
    return (
        <div>
            <div className="container">
                <div className="row">
                    <div className="col-md-12">
                        <h3>Register: Welcome</h3>
                        <p>
                            You need to register before you can start your application. This is free and will take approximately 15 minutes.
                        </p>
                        <p>
                            If you apply more than once for the same year of entry, your application fee will not be refunded. If you have already registered but cannot remember your details, please use the 'forgotten login' link on the sign in screen.
                        </p>
                        <p>
                            If you are applying through a school, college or centre, you will be asked to enter their buzzword provided by them, so please have this available. This will allow your school, college or centre to support you through the UCAS application process. They will be able to see and check the progress of your application, attach a reference, add predicted grades, and send your application to UCAS on your behalf. They will also be able to see decisions made by your chosen universities and colleges, and your replies.
                        </p>
                        <p>
                            If you are not applying through a school, college or centre, you can apply as an individual applicant.
                        </p>
                        <p>
                            Once you have registered, a username will be automatically generated and you will be asked to create a password.Please make a note of these details as you will need them to sign in to your application later.
                        </p>
                        <p>
                            You can find more information about applying on ucas.com.
                            <br /><br />
                            Help text is available throughout each section.
                        </p>

                    </div>
                    <div className="col-md-8 col-sm-12 centered">
                        <form action="" method="post" id="fileForm" role="form">
                            <fieldset>

                                <div className="form-group">
                                    <label for="phonenumber"><span className="req">*</span> Title </label>
                                    <select name="cboTitle" size="1" onchange="" className="form-control" id="titleCombo" required>
                                        <option value="-" disabled selected>Please select...</option>
                                        <option value="Miss">Miss</option>
                                        <option value="Mr">Mr</option>
                                        <option value="Mrs">Mrs</option>
                                        <option value="Ms">Ms</option>
                                        <option value="Mx">Mx</option>
                                        <option value="Br">Br</option>
                                        <option value="Capt">Capt</option>
                                        <option value="Dame">Dame</option>
                                        <option value="Dr">Dr</option>
                                        <option value="Fr">Fr</option>
                                        <option value="Frau">Frau</option>
                                        <option value="Herr">Herr</option>
                                        <option value="Hon">Hon</option>
                                        <option value="HRH">HRH</option>
                                        <option value="Lady">Lady</option>
                                        <option value="Lord">Lord</option>
                                        <option value="Lt">Lt</option>
                                        <option value="Maj">Maj</option>
                                        <option value="Mdm">Mdm</option>
                                        <option value="Prin">Prin</option>
                                        <option value="Prof">Prof</option>
                                        <option value="Pte">Pte</option>
                                        <option value="Rev">Rev</option>
                                        <option value="Revd">Revd</option>
                                        <option value="Sir">Sir</option>
                                        <option value="Sgt">Sgt</option>
                                        <option value="Sr">Sr</option>
                                        <option value="Visc">Visc</option>
                                        <option value="Engr">Engr</option>
                                        <option value="Brns">Brns</option>
                                        <option value="Bron">Bron</option>
                                        <option value="Earl">Earl</option>
                                        <option value="Marq">Marq</option>
                                        <option value="Duch">Duch</option>
                                        <option value="Duke">Duke</option>
                                        <option value="PSir">PSir</option>
                                        <option value="RevD">RevD</option>
                                        <option value="RHon">RHon</option>
                                        <option value="Ven">Ven</option>
                                        <option value="VRev">VRev</option>
                                        <option value="RRev">RRev</option>
                                        <option value="Brgd">Brgd</option>
                                        <option value="Col">Col</option>
                                        <option value="Gen">Gen</option>
                                        <option value="WgCd">WgCd</option>
                                        <option value="GpCp">GpCp</option>
                                        <option value="ACdr">ACdr</option>
                                        <option value="AVM">AVM</option>
                                        <option value="AM">AM</option>
                                        <option value="Adm">Adm</option>
                                        <option value="RAdm">RAdm</option>
                                        <option value="VAdm">VAdm</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label for="phonenumber"><span className="req">* </span> Gender </label>
                                    <select name="cboGender" size="1" className="form-control" required>
                                        <option value="-">Please select...</option>
                                        <option value="M">Male</option>
                                        <option value="F">Female</option>
                                    </select>
                                </div>
                                <p>Please enter your name as it is stated on official documents, such as your passport, birth certificate or driving licence.</p>
                                <div className="form-group">
                                    <label for="firstname"><span className="req">* </span> First name: </label>
                                    <input className="form-control" type="text" name="firstname" id="txt" onkeyup="Validate(this)" required />
                                    <div id="errFirst"></div>
                                </div>

                                <div className="form-group">
                                    <label for="lastname"><span className="req">* </span> Last name: </label>
                                    <input className="form-control" type="text" name="lastname" id="txt" onkeyup="Validate(this)" placeholder="" required />
                                    <div id="errLast"></div>
                                </div>

                                <div className="form-group">
                                    <label for="email"><span className="req">* </span> Date of birth*: </label>
                                    <input className="form-control" required type="date" name="email" id="email" onchange="email_validate(this.value);" />
                                    <div className="status" id="status"></div>
                                </div>

                                <div className="form-group">
                                    <label for="email"><span className="req">* </span> Email Address: </label>
                                    <input className="form-control" required type="text" name="email" id="email" onchange="email_validate(this.value);" />
                                    <div className="status" id="status"></div>
                                </div>

                                <div className="form-group">
                                    <label for="email"><span className="req">* </span> Postal address: </label>
                                    <textarea className="form-control"></textarea>
                                    <div className="status" id="status"></div>
                                </div>

                                <div className="form-group">
                                    <label for="email"><span className="req">* </span> Country: </label>
                                    <select name="cboGender" size="1" className="form-control">
                                        <option value="-">Please select...</option>
                                        <option value="602">Afghanistan</option>
                                        <option value="853">Aland Islands</option>
                                        <option value="603">Albania</option>
                                        <option value="604">Algeria</option>
                                        <option value="854">American Samoa</option>
                                        <option value="605">Andorra</option>
                                        <option value="606">Angola</option>
                                        <option value="824">Anguilla</option>
                                        <option value="607">Antigua and Barbuda</option>
                                        <option value="608">Argentina</option>
                                        <option value="836">Armenia</option>
                                        <option value="855">Aruba</option>
                                        <option value="609">Australia</option>
                                        <option value="610">Austria</option>
                                        <option value="837">Azerbaijan</option>
                                        <option value="611">Bahamas</option>
                                        <option value="612">Bahrain</option>
                                        <option value="787">Bangladesh</option>
                                        <option value="613">Barbados</option>
                                        <option value="838">Belarus</option>
                                        <option value="614">Belgium</option>
                                        <option value="668">Belize</option>
                                        <option value="640">Benin</option>
                                        <option value="615">Bermuda</option>
                                        <option value="616">Bhutan</option>
                                        <option value="617">Bolivia</option>
                                        <option value="887">Bonaire, Sint Eustatius and Saba</option>
                                        <option value="848">Bosnia and Herzegovina</option>
                                        <option value="618">Botswana</option>
                                        <option value="619">Brazil</option>
                                        <option value="801">British Antarctic Territory</option>
                                        <option value="829">British Indian Ocean Territory</option>
                                        <option value="776">British Virgin Islands</option>
                                        <option value="620">Brunei Darussalam</option>
                                        <option value="621">Bulgaria</option>
                                        <option value="769">Burkina Faso</option>
                                        <option value="622">Burma (Myanmar)</option>
                                        <option value="623">Burundi</option>
                                        <option value="624">Cambodia</option>
                                        <option value="625">Cameroon</option>
                                        <option value="626">Canada</option>
                                        <option value="856">Canary Islands</option>
                                        <option value="788">Cape Verde</option>
                                        <option value="789">Cayman Islands</option>
                                        <option value="627">Central African Republic</option>
                                        <option value="629">Chad</option>
                                        <option value="630">Chile</option>
                                        <option value="631">China</option>
                                        <option value="857">Christmas Island</option>
                                        <option value="858">Cocos (Keeling) Islands</option>
                                        <option value="632">Colombia</option>
                                        <option value="804">Comoros</option>
                                        <option value="634">Congo</option>
                                        <option value="633">Congo (Democratic Republic)</option>
                                        <option value="859">Cook Islands</option>
                                        <option value="635">Costa Rica</option>
                                        <option value="834">Croatia</option>
                                        <option value="636">Cuba</option>
                                        <option value="885">Curacao</option>
                                        <option value="882">Cyprus (European Union)</option>
                                        <option value="883">Cyprus (Non-European Union)</option>
                                        <option value="638">Cyprus (Not otherwise specified)</option>
                                        <option value="849">Czech Republic</option>
                                        <option value="641">Denmark</option>
                                        <option value="749">Djibouti</option>
                                        <option value="642">Dominica</option>
                                        <option value="643">Dominican Republic</option>
                                        <option value="786">East Timor (Timor-Leste)</option>
                                        <option value="645">Ecuador</option>
                                        <option value="768">Egypt</option>
                                        <option value="646">El Salvador</option>
                                        <option value="790">Equatorial Guinea</option>
                                        <option value="851">Eritrea</option>
                                        <option value="831">Estonia</option>
                                        <option value="754">Eswatini</option>
                                        <option value="648">Ethiopia</option>
                                        <option value="649">Falkland Islands (Malvinas)</option>
                                        <option value="865">Faroe Islands</option>
                                        <option value="650">Fiji</option>
                                        <option value="651">Finland</option>
                                        <option value="653">France</option>
                                        <option value="791">French Guiana</option>
                                        <option value="822">French Polynesia</option>
                                        <option value="792">French West Indies (Not In Use)</option>
                                        <option value="654">Gabon</option>
                                        <option value="655">Gambia</option>
                                        <option value="847">Georgia</option>
                                        <option value="656">Germany</option>
                                        <option value="658">Ghana</option>
                                        <option value="659">Gibraltar</option>
                                        <option value="661">Greece</option>
                                        <option value="828">Greenland</option>
                                        <option value="662">Grenada</option>
                                        <option value="867">Guadeloupe</option>
                                        <option value="796">Guam</option>
                                        <option value="663">Guatemala</option>
                                        <option value="664">Guinea</option>
                                        <option value="802">Guinea Bissau</option>
                                        <option value="665">Guyana</option>
                                        <option value="666">Haiti</option>
                                        <option value="878">Holy See (Vatican City State)</option>
                                        <option value="667">Honduras</option>
                                        <option value="669">Hong Kong</option>
                                        <option value="670">Hungary</option>
                                        <option value="671">Iceland</option>
                                        <option value="672">India</option>
                                        <option value="673">Indonesia</option>
                                        <option value="674">Iran, Islamic Republic of</option>
                                        <option value="675">Iraq</option>
                                        <option value="676">Ireland</option>
                                        <option value="677">Israel</option>
                                        <option value="678">Italy</option>
                                        <option value="679">Ivory Coast (Cote d'Ivoire)</option>
                                        <option value="680">Jamaica</option>
                                        <option value="681">Japan</option>
                                        <option value="682">Jordan</option>
                                        <option value="839">Kazakhstan</option>
                                        <option value="683">Kenya</option>
                                        <option value="660">Kiribati</option>
                                        <option value="685">Korea, Democratic People's Republic of</option>
                                        <option value="684">Korea, Republic of</option>
                                        <option value="881">Kosovo</option>
                                        <option value="686">Kuwait</option>
                                        <option value="840">Kyrgyzstan</option>
                                        <option value="687">Lao PDR</option>
                                        <option value="832">Latvia</option>
                                        <option value="688">Lebanon</option>
                                        <option value="690">Lesotho</option>
                                        <option value="691">Liberia</option>
                                        <option value="692">Libya</option>
                                        <option value="827">Liechtenstein</option>
                                        <option value="833">Lithuania</option>
                                        <option value="693">Luxembourg</option>
                                        <option value="694">Macao</option>
                                        <option value="695">Madagascar</option>
                                        <option value="696">Malawi</option>
                                        <option value="698">Malaysia</option>
                                        <option value="793">Maldives</option>
                                        <option value="699">Mali</option>
                                        <option value="700">Malta</option>
                                        <option value="861">Marshall Islands</option>
                                        <option value="869">Martinique</option>
                                        <option value="701">Mauritania</option>
                                        <option value="702">Mauritius</option>
                                        <option value="821">Mayotte</option>
                                        <option value="703">Mexico</option>
                                        <option value="862">Micronesia, Federated States of</option>
                                        <option value="841">Moldova</option>
                                        <option value="825">Monaco</option>
                                        <option value="704">Mongolia</option>
                                        <option value="864">Montenegro</option>
                                        <option value="705">Montserrat</option>
                                        <option value="706">Morocco</option>
                                        <option value="707">Mozambique</option>
                                        <option value="798">Namibia</option>
                                        <option value="805">Nauru</option>
                                        <option value="709">Nepal</option>
                                        <option value="710">Netherlands</option>
                                        <option value="637">Netherlands Antilles</option>
                                        <option value="711">New Caledonia</option>
                                        <option value="712">New Guinea (Not In Use)</option>
                                        <option value="714">New Zealand</option>
                                        <option value="715">Nicaragua</option>
                                        <option value="716">Niger</option>
                                        <option value="717">Nigeria</option>
                                        <option value="871">Niue</option>
                                        <option value="872">Norfolk Island</option>
                                        <option value="852">North Macedonia</option>
                                        <option value="873">Northern Mariana Islands</option>
                                        <option value="718">Norway</option>
                                        <option value="782">Not Known</option>
                                        <option value="708">Oman</option>
                                        <option value="721">Pakistan</option>
                                        <option value="874">Palau</option>
                                        <option value="870">Palestinian, State of</option>
                                        <option value="722">Panama</option>
                                        <option value="723">Papua New Guinea</option>
                                        <option value="724">Paraguay</option>
                                        <option value="725">Peru</option>
                                        <option value="726">Philippines</option>
                                        <option value="823">Pitcairn Islands</option>
                                        <option value="727">Poland</option>
                                        <option value="728">Portugal</option>
                                        <option value="730">Puerto Rico</option>
                                        <option value="731">Qatar</option>
                                        <option value="795">Reunion</option>
                                        <option value="733">Romania</option>
                                        <option value="842">Russian Federation</option>
                                        <option value="734">Rwanda</option>
                                        <option value="738">Saint Vincent and the Grenadines</option>
                                        <option value="741">Samoa</option>
                                        <option value="826">San Marino</option>
                                        <option value="803">Sao Tome and Principe</option>
                                        <option value="743">Saudi Arabia</option>
                                        <option value="785">Senegal</option>
                                        <option value="780">Serbia</option>
                                        <option value="744">Seychelles</option>
                                        <option value="745">Sierra Leone</option>
                                        <option value="746">Singapore</option>
                                        <option value="886">Sint Maarten (Dutch Part)</option>
                                        <option value="850">Slovakia</option>
                                        <option value="835">Slovenia</option>
                                        <option value="747">Solomon Islands</option>
                                        <option value="748">Somalia</option>
                                        <option value="750">South Africa</option>
                                        <option value="830">South Georgia and South Sandwich Islands</option>
                                        <option value="884">South Sudan</option>
                                        <option value="751">Spain</option>
                                        <option value="628">Sri Lanka</option>
                                        <option value="889">St Barthelemy</option>
                                        <option value="735">St Helena, Ascension &amp; Tristan da Cunha</option>
                                        <option value="737">St Lucia</option>
                                        <option value="888">St Martin (French part)</option>
                                        <option value="875">St Pierre And Miquelon</option>
                                        <option value="736">St. Kitts-Nevis</option>
                                        <option value="752">Sudan</option>
                                        <option value="753">Suriname</option>
                                        <option value="876">Svalbard And Jan Mayen</option>
                                        <option value="755">Sweden</option>
                                        <option value="756">Switzerland</option>
                                        <option value="757">Syrian Arab Republic (Syria)</option>
                                        <option value="652">Taiwan</option>
                                        <option value="843">Tajikistan</option>
                                        <option value="759">Tanzania, United Republic of</option>
                                        <option value="760">Thailand</option>
                                        <option value="762">Togo</option>
                                        <option value="877">Tokelau</option>
                                        <option value="784">Tonga</option>
                                        <option value="763">Trinidad and Tobago</option>
                                        <option value="765">Tunisia</option>
                                        <option value="766">Turkey</option>
                                        <option value="844">Turkmenistan</option>
                                        <option value="799">Turks and Caicos Islands</option>
                                        <option value="647">Tuvalu</option>
                                        <option value="772">USSR (Not In Use)</option>
                                        <option value="767">Uganda</option>
                                        <option value="845">Ukraine</option>
                                        <option value="764">United Arab Emirates</option>
                                        <option value="771">United States of America</option>
                                        <option value="770">Uruguay</option>
                                        <option value="846">Uzbekistan</option>
                                        <option value="713">Vanuatu</option>
                                        <option value="773">Venezuela (Bolivarian Republic of)</option>
                                        <option value="774">Vietnam (Viet Nam)</option>
                                        <option value="800">Virgin Islands (US)</option>
                                        <option value="879">Wallis &amp; Futuna</option>
                                        <option value="880">Western Sahara</option>
                                        <option value="601">Yemen</option>
                                        <option value="781">Zambia</option>
                                        <option value="732">Zimbabwe</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label for="email"><span className="req">* </span> Relavent Documents: </label>
                                    <input className="form-control" type="file" />
                                </div>


                                <div className="form-group">
                                    <hr />

                                    <input type="checkbox" required name="terms" onchange="this.setCustomValidity(validity.valueMissing ? 'Please indicate that you accept the Terms and Conditions' : '');" id="field_terms" />   <label for="terms">I agree with the <a href="#" title="You may read our terms and conditions by clicking on this link">terms and conditions</a> for Registration.</label><span className="req">* </span>
                                </div>

                                <div className="form-group">
                                    <input className="btn btn-default" type="submit" name="submit_reg" value="Apply Now" />
                                </div>



                            </fieldset>
                        </form>

                    </div>

                </div>
            </div>

        </div>
    )
}

export default Apply
