import React, { useState, useEffect } from "react";
import "regenerator-runtime/runtime";
import { LoginButton, LogoutButton, SessionProvider, useSession } from "@inrupt/solid-ui-react";
import { getDefaultSession, handleIncomingRedirect } from "@inrupt/solid-client-authn-browser";
import {
    getSolidDataset,
    getThing,
    getStringNoLocale,
    getUrlAll
  } from "@inrupt/solid-client";

  import { FOAF, VCARD } from "@inrupt/vocab-common-rdf";

const User = () => {

    const [webId, setWebId] = useState(getDefaultSession().info.webId);
    const { session } = useSession();
    const [resource, setResource] = useState(webId);
    const [profile, setProfile] = useState({"first_name": null});

    // useEffect(() =>{
        console.log("1")
        console.log("2")
        // After redirect, the current URL contains login information.
        handleIncomingRedirect({
            restorePreviousSession: true,
        }).then((info) => {
            console.log("3")
            if(info === undefined) return;
            setWebId(info.webId);
            setResource(webId);
        }).then(()=>{
            console.log("4", profile.first_name)
            if(profile.first_name == null){
                getSolidDataset("https://semic-absi.inrupt.net/profile/card")
                .then((response)=>{
                    console.log("5", webId)
                    if(webId === undefined) return;
                    let user = getThing(response, webId); 
                    setProfile(
                        {
                            "first_name": getStringNoLocale(user, VCARD.fn)
                        }
                    )     
                    console.log("profile", profile)                 
                });  
            }
        })
    // },[])

  
    
    console.log(session)


    return (
        <>
            <SessionProvider sessionId="session-provider-example" onError={console.log}>
                {
                    (!session.info.isLoggedIn)
                    ?
                    <>
                    <LoginButton 
                        oidcIssuer="https://semic-absi.inrupt.net/"
                        redirectUrl={window.location.href}
                        onError={console.log}>
                            <button type="button" className="btn btn-light pt-3 pr-25 pb-3 pl-25 mr-15">Login</button>
                    </LoginButton>
                        
                    <button type="button" className="btn btn-warning pt-3 pr-25 pb-3 pl-25 ">Register here today</button>
                    </>
                    :
                    <>
                        Welcome {profile.first_name}
                        {/* <img src={image}></img> */}
                        <LogoutButton>
                                <button type="button" className="btn btn-warning pt-3 pr-25 pb-3 pl-25 ">Log Out</button>
                        </LogoutButton>
                    </>
                
                }
                {/* <button type="button" className="btn btn-light pt-3 pr-25 pb-3 pl-25 mr-15">Login</button> */}
            </SessionProvider>
        </>
    )
}

export default User
