import logo_en from "../../../../assets/images/logo_en.png"
import User from "./User"
import Search from "./Search"

const Header = () => {
    return (
        <header>
            <div className="container">
                <div className="row">
                    <div className="col-md-8 col-sm-12">
                        <a href="/">
                            <img src={logo_en} className="main-logo" alt="logo" />
                        </a>
                    </div>
                    <div className="col-md-4 col-sm-12 pt-15 pb-15">
                        <div className="row right-aligned">
                            <User />
                        </div>
                        <div className="row right-aligned">
                            <Search />
                        </div>
                    </div>
                </div>
            </div>
            
        </header>
    )
}

export default Header
