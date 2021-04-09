import React from 'react'

const s_year = new Date();

const Footer = () => {
    return (
        <footer>
            <div className="container">
                <div className="row">
                    <div className="col-md-4 col-sm-6">
                        <h6>European Commision’s Student Portal</h6>
                        <span>This stie is managed by ABC company</span>
                    </div>
                    <div className="col-md-3 col-sm-6">
                        <a href="/">About Us</a>
                        <a href="/">What we do</a>
                        <a href="/">Strategy</a>
                        <a href="/">Study in EU</a>
                        <a href="/">Funding</a>
                    </div>
                    <div className="col-md-3 col-sm-6">
                        <a href="/">Education</a>
                        <a href="/">News</a>
                        <a href="/">Events</a>
                        <a href="/">Publications</a>
                    </div>
                    <div className="col-md-2 col-sm-6">
                        <a href="/">Contact Us</a>
                        <a href="/">Language Policy</a>
                        <a href="/">Cookies</a>
                        <a href="/">Privacy Policy</a>
                        <a href="/">Legal Notice</a>
                    </div>
                </div>
            </div>
            <small>© {s_year.getFullYear()} European Union</small>
        </footer>
    )
}

export default Footer
