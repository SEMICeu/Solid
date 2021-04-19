import React, { useState } from "react";
import Login from './Admin_Login';
import useToken from './useToken';
import removeToken from './removeToken';
import Connection from "../../../services/Connection"

const Admin_Dashboard = () => {
    const { token, setToken } = useToken();
    const [user, setUser] = useState({ "username": "", "university_name": "" });

    if (!token) {
        return <Login setToken={setToken} />
    }

    let con = new Connection();
    con.getUniUserByToken(token).then(user => {
        setUser(user)
    })

    let logout = async () => {
        setToken("");
        removeToken();
    }

    return (
        <>
            <div className="semi-header">
                <div className="container">
                        <button type="button" className="btn btn-warning pt-3 pr-25 pb-3 pl-25 right-aligned mr-15" onClick={logout}>
                                Log out
                        </button>
                    <div className="row">
                        <div className="col-md-7 col-sm-12">
                            <h1>
                                Dashboard
                            </h1>
                        </div>
                    </div>
                </div>
            </div>
            <div className="container">
                <br /><br /><br /><br />
                <h2>Welcome {user.username}</h2>
                <h5>Dashboard for {user.university_name}</h5>
                <br /><br /><br /><br />
            </div>
        </>
    )
}

export default Admin_Dashboard
