/**************************************************************************
 * @author PwC IT Services
 * @Description : Mock Connection for SOLID Project
 * ========================================================================
 * @History
 * ------------------------------------------------------------------------
 * VERSION    AUTHOR                   DATE        DETAIL
     1.0   Rajind Pamoda            04/20/2021   Initial implementation
 **************************************************************************/


import data from "../../assets/data/data.json"
import login_data from "../../assets/data/login_data.json"

export default class Connection {
    constructor(){ console.debug("initializing connection");}

    getData(){
        return data;
    }

    async getUniUser(user_id){
        let user = {};
        for(let key in login_data.logins){
            let login = login_data.logins[key]
            if(login.id === user_id){
                user = login;
                break;
            }
        }
        if(Object.keys(user).length === 0) return null;

        return user;
    }

    async getUniUserByToken(user_id){
        let user = {};
        for(let key in login_data.logins){
            let login = login_data.logins[key]
            if(login.id === user_id){
                user = login;
                break;
            }
        }
        if(Object.keys(user).length === 0) return null;

        return user;
    }

    async validateUniLogin(username, password){
        let user = {};
        for(let key in login_data.logins){
            let login = login_data.logins[key]
            if(login.username === username && login.password === password){
                login.token = this.GUID(); //TODO
                user = login;
                break;
            }
        }
        if(Object.keys(user).length === 0) return null;

        return user.id;
        // return user.token;
    }

    GUID() {
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
          var r = Math.random() * 16 | 0, v = c === 'x' ? r : (r & 0x3 | 0x8);
          return v.toString(16);
        });
    }

}