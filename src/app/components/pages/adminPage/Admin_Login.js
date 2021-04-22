import React, { useState } from "react";
import Connection from "../../../services/Connection"
import Spinner from "../../pageHelper/Spinner/Spinner"

const Admin_Login = ({ setToken }) => {
    const [loginData, setloginData] = useState({ username: '', password: '' });
    const [bInvalidPassword, setBInvalidPassword] = useState(false);
    const [bLoading, setLoading] = useState(false);

    let handleInputChange = (evnt) => {
        const target = evnt.target;
        const value = target.type === 'checkbox' ? target.checked : target.value;
        const name = target.name;
        if (name == "username")
            setloginData({
                "username": value,
                "password": loginData.password
            });
        else
            setloginData({
                "username": loginData.username,
                "password": value
            });
    }

    let validate_login =  (event) => {
        event.preventDefault();
        setLoading(true);
        setTimeout(async function(){ 
            let con = new Connection();
            let token = await con.validateUniLogin(loginData.username, loginData.password)
            if (token != null) setToken(token)
            else setBInvalidPassword(true)   
            setLoading(false);         
         }, 1500);
    }

    return (
        <>

            <div className="semi-header">
                <div className="container">
                    <div className="row">
                        <div className="col-md-7 col-sm-12">
                            <h1>
                                Login
                            </h1>
                        </div>
                    </div>
                </div>
            </div>
            <div className="container mt-15">
                <p>Please fill in your username and the password to login to the system. Alternativly you can reset your password. </p>
                <p>If you find any difficulities on loging-in, please feel free to contact us on support@pwc.com</p>
            </div>
            <div className="wrapper mb-30">
                {(bLoading) 
                ?  <Spinner />
                :
                <div id="formContent">

                    {
                        (bInvalidPassword) ?
                            <div className=" first">
                                <span className="error text-center">Invalid username or password</span>
                            </div>
                            :
                            ""

                    }

                    <form onSubmit={validate_login} method="post">
                        <div className="form-group">
                            <label>Username</label>
                            <input type="text" name="username" className="form-control" placeholder="Enter Username" value={loginData.username} onChange={handleInputChange} />
                            <small id="emailHelp" className="form-text text-muted">Please enter your University Username.</small>
                        </div>
                        <div className="form-group">
                            <label>Password</label>
                            <input type="password" className="form-control" placeholder="Password" name="password" value={loginData.password} onChange={handleInputChange} />
                        </div>
                        <a className="underlineHover right-aligned" href="#">Forgot Password?</a>
                        <button className="btn btn-primary display-block" onClick={validate_login}>Submit</button>
                    </form>

                </div>
                
            }
            </div>
        </>
    )
}

export default Admin_Login
