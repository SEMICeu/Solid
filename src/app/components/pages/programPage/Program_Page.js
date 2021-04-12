import React, { useEffect, useState } from 'react'
import ReactDOM from "react-dom";
import { Tabs, Tab } from "react-bootstrap";

const Program_Page = () => {
    const [key, setKey] = useState('home');

    return (
        <div className="content container">            
            <div className="content-block pb-20">
                <h3>What is Accounting and Finance, BA Hons?</h3>
                <p>
                    The modules on our accounting and finance degree include auditing, banking, taxation and strategic financial management, so you'll gain the right skills and knowledge to kick-start your career. Recent Greenwich accounting and finance graduates have joined KPMG, Grant Thornton and Barclays Investment Bank.
                </p>
                <p>
                    The course is accredited by professional accounting bodies, including CIMA and ACCA. This means that if you successfully complete the relevant modules, you'll receive exemption from the following: 
                </p>
                <p className="pl-25">
                    ACCA: all foundation-level papers <br/>
                    AIA: papers 1-12 of 16<br/>
                    CIMA: all certificate-level papers, plus 4 of 6 managerial-level papers<br/>
                    CIPFA: 7 of 12 papers <br/>
                    ICAEW: 7 of 15 professional qualification papers <br/>
                    Institute of Financial Accountants (IFA): full exemption.
                </p>
                <button type="button" className="btn btn-warning pt-3 pr-25 pb-3 pl-25 right-aligned">Apply Now</button>
            </div>
            <div className="content-block pb-20">
                <h3>Entry requirements</h3>
                <p>
                    120 UCAS points from A-levels, including two at grade C. No more than 12 points should come from AS-levels.<br/><br/>
                    GCSE mathematics at grade B / 5 or above and English language or literature at grade C / 4 or above.<br/><br/>
                    For more information, contact 0123 456 7891<br/><br/>
                    You can also read our <a href="">admissions policy.</a>
                </p>
                <button type="button" className="btn btn-warning pt-3 pr-25 pb-3 pl-25 right-aligned">Apply Now</button>
            </div>
            <div className="content-block pb-20">
                <h3>What you will study</h3>
                <Tabs
                    id="controlled-tab-example"
                    activeKey={key}
                    onSelect={(k) => setKey(k)}
                    >
                    <Tab eventKey="full-tile" title="Full time">
                        <div>
                            <span className="title">Year 1</span>
                            <p>
                                Students are required to study the following compulsory modules.
                            </p>
                            <p className="pl-40">
                                Introduction to Financial Accounting (30 credits)<br/>
                                Introduction to Management Accounting (30 credits)<br/>
                                Personal and Professional Development 1 (Accounting) (15 credits)<br/>
                                Quantitative Methods (15 credits)<br/>
                                Introduction to Finance and Economics (30 credits)<br/>
                            </p>
                            <span className="title mt-30">Year 2</span>
                            <p>
                                Students are required to study the following compulsory modules.
                            </p>
                            <p className="pl-40">
                                Management Accounting (30 credits)<br/>
                                Financial Accounting (30 credits)<br/>
                                Future Paths<br/>
                                Business and Company Law (30 credits)<br/>
                            </p>
                            <p>
                                Students are required to choose 30 credits from this list of options.
                            </p>
                            <p className="pl-40">
                                Accounting Information Systems (30 credits)<br/>
                                Taxation (30 credits)<br/>
                                Banking: Principles, Practice and Regulation (30 credits)<br/>
                            </p>
                        </div>
                    </Tab>
                    <Tab eventKey="part-time" title="Part time">
                        <div>
                            <span className="title">Year 1</span>
                            <p>
                                Students are required to study the following compulsory modules.
                            </p>
                            <p className="pl-40">
                                Introduction to Financial Accounting (30 credits)<br/>
                                Introduction to Management Accounting (30 credits)<br/>
                                Personal and Professional Development 1 (Accounting) (15 credits)<br/>
                                Quantitative Methods (15 credits)<br/>
                                Introduction to Finance and Economics (30 credits)<br/>
                            </p>
                            <span className="title mt-30">Year 2</span>
                            <p>
                                Students are required to study the following compulsory modules.
                            </p>
                            <p className="pl-40">
                                Management Accounting (30 credits)<br/>
                                Financial Accounting (30 credits)<br/>
                                Future Paths<br/>
                                Business and Company Law (30 credits)<br/>
                            </p>
                            <p>
                                Students are required to choose 30 credits from this list of options.
                            </p>
                            <p className="pl-40">
                                Accounting Information Systems (30 credits)<br/>
                                Taxation (30 credits)<br/>
                                Banking: Principles, Practice and Regulation (30 credits)<br/>
                            </p>
                        </div>
                        
                    </Tab>
                    <Tab eventKey="sandwich" title="Sandwich">
                        <div>
                            <span className="title">Year 1</span>
                            <p>
                                Students are required to study the following compulsory modules.
                            </p>
                            <p className="pl-40">
                                Introduction to Financial Accounting (30 credits)<br/>
                                Introduction to Management Accounting (30 credits)<br/>
                                Personal and Professional Development 1 (Accounting) (15 credits)<br/>
                                Quantitative Methods (15 credits)<br/>
                                Introduction to Finance and Economics (30 credits)<br/>
                            </p>
                            <span className="title mt-30">Year 2</span>
                            <p>
                                Students are required to study the following compulsory modules.
                            </p>
                            <p className="pl-40">
                                Management Accounting (30 credits)<br/>
                                Financial Accounting (30 credits)<br/>
                                Future Paths<br/>
                                Business and Company Law (30 credits)<br/>
                            </p>
                            <p>
                                Students are required to choose 30 credits from this list of options.
                            </p>
                            <p className="pl-40">
                                Accounting Information Systems (30 credits)<br/>
                                Taxation (30 credits)<br/>
                                Banking: Principles, Practice and Regulation (30 credits)<br/>
                            </p>
                        </div>
                        
                        
                    </Tab>
                </Tabs>
            </div>
        </div>
    )
}

export default Program_Page
