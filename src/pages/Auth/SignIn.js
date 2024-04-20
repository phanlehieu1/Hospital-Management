//Các thứ liên quan đến React
import React, { useState } from 'react';
import { connect } from 'react-redux';
import { push } from "connected-react-router";
import { useNavigate } from 'react-router-dom';
import { auth, db } from '../../services/firebase-config';
//đăng nhập và gửi email reset password
import { signInWithEmailAndPassword, sendPasswordResetEmail } from "firebase/auth"; //Đăng nhập và quên pass

//Lấy thông tin user từ filestore
import { getFirestore, getDoc, doc } from "firebase/firestore";

import './SignIn.scss';


import { Link } from 'react-router-dom';

const SignIn = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    // const dispatch = useDispatch();
    const handleOnChangeUsername = (event) => {
        setUsername(event.target.value);
    };

    const handleOnChangePassword = (event) => {
        setPassword(event.target.value);
    };

    const handleSignIn = async () => {
        try {
            const userCredential = await signInWithEmailAndPassword(auth, username, password);
            const userID = userCredential.user.uid;
            const roles = ['admin', 'patients', 'doctors'];

            const roleChecks = roles.map(role => {
                const userRef = doc(db, role, userID);
                return getDoc(userRef).then(userSnap => ({ role, exists: userSnap.exists() }));
            });

            const results = await Promise.all(roleChecks);
            const foundRole = results.find(result => result.exists);

            if (foundRole) {
                alert(`Logged in successfully as ${foundRole.role}`);
                // Dựa vào role, chuyển hướng đến trang tương ứng
                switch (foundRole.role) {
                    case 'admin':
                        // chuyển hướng đến trang admin
                        break;
                    case 'patients':
                        // chuyển hướng đến trang patients
                        break;
                    case 'doctors':
                        // chuyển hướng đến trang doctors
                        break;
                    default:
                    // chuyển hướng đến trang chủ hoặc trang mặc định
                }
            } else {
                alert("User role not found");
            }
        } catch (error) {
            console.error("Error logging in: ", error);
            alert("Login failed: " + error.message);
        }
    };

    // console.log(formError);
    return (
        <div className="login-background">
            <div className="login-container">
                <div className="login-content">
                    <h1 className="text-login">Sign In</h1>
                    <div className="form-group login-input">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Username"
                            value={username}
                            onChange={handleOnChangeUsername}
                        />
                        <i class='bx bxs-user'></i>
                    </div>
                    <div className="form-group login-input">
                        <input
                            type="password"
                            className="form-control"
                            placeholder="Password"
                            value={password}
                            onChange={handleOnChangePassword}
                        />
                        <i class='bx bxs-lock-alt' ></i>
                    </div>
                    <div className="remember-forgot">
                        <div className="login-remember">
                            <input type="checkbox" id="remember-me" />
                            <label htmlFor="remember-me">Remember me</label>
                        </div>
                        <div className="login-forgot">
                            <Link to="/password-reset" className="forgot-password">Forgot password?</Link>
                        </div>
                    </div>
                    <button className="button-login" onClick={handleSignIn}>Login</button>
                    <div className="login-register">
                        Don't have an account? <Link to="/signup" className="register-link">Sign Up</Link>
                    </div>
                    {/* <div className="text-other-login">Or Login with:</div> */}
                    <div className="social">
                        <div className="google"><i className="fab fa-google"></i>Google</div>
                        <div className="facebook"><i className="fab fa-facebook"></i>Facebook</div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SignIn;
