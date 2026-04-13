import React from "react";
import {auth} from "./firebase";
import { signInWithPopup, GoogleAuthProvider} from "firebase/auth";

const index = () => {
    return(
        <div className="h-screen flex justify-center items-center">
            <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                Button
            </button>
        </div>
    );
};

export default index;