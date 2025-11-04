"use client";
//Modify this file to import and use all the side bar related features from other files 
import { useState } from "react";

export default function SideBar(name) {
    //create state variable for button
    const [pressed, setPressed] = useState(false);

    //render UI that opens sideBar
    const changeState = () => {
        if (pressed) {
            setPressed(true);
        } else {
            setPressed(false);
        };
    };


    if (pressed) {
        return (
            <div style={{ textAlign: "left"}}>
                <button onClick={changeState} className="sideBarButton">Hide Side Bar</button>
                (name && {
                    <h2>{name}</h2>
                } else {
                    <div>
                        <h2>Hello User</h2>
                    </div>
                    })
            </div>
        );
    } else {
        return (
            <button onClick={changeState}>Open Side Bar</button>
        );
    }
}