import {
    GoogleAuthProvider,
    onAuthStateChanged,
    signInWithPopup,
    signOut
} from "firebase/auth";
import { createContext, useEffect, useState } from "react";
import { auth } from "../firebase/firebase";

const AuthenticationContext = createContext();

const AuthenticationProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [error, setError] = useState(null);
    const [idToken, setIdToken] = useState(null);

    const googleSignIn = () => {
        const provider = new GoogleAuthProvider();
        signInWithPopup(auth, provider)
            .then((response) => {
                setIdToken(response._tokenResponse.oauthIdToken);
            })
            .catch((error) => {
                if (error.code === 'auth/popup-closed-by-user') {
                    // Handle the case when the user closes the popup
                    setError(error);
                } else {
                    // Handle other authentication errors
                    console.log('Error:', error);
                }
            });
    };

    const logout = () => {
        signOut(auth)
            .then(() => {
                setUser(null);
            })
            .catch((error) => {
                console.log(error);
            });
    };

    useEffect(() => {
        //Theo dõi trạng thái xác thực của người dùng
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                setUser(user);
            }

            // Hủy theo dõi khi component unmount
            return () => {
                unsubscribe();
            }
        })
    }, []);

    const value = {
        googleSignIn, logout,
        user, setUser,
        error, setError,
        idToken, setIdToken
    }


    return (
        <AuthenticationContext.Provider value={value} key="authentication-context">
            {children}
        </AuthenticationContext.Provider>
    );
}
export { AuthenticationContext, AuthenticationProvider };

