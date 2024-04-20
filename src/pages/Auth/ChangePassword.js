import React, { useState } from 'react';
import { auth } from '../../services/firebase-config';
import { reauthenticateWithCredential, EmailAuthProvider, updatePassword } from "firebase/auth";
import { toast, ToastContainer } from 'react-toastify';
import './ChangePassword.scss';

const ChangePassword = () => {
    const [email, setEmail] = useState('');
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const handleChangePassword = async (event) => {
        event.preventDefault();
        if (newPassword !== confirmPassword) {
            toast.error("New passwords do not match.");
            return;
        }

        try {
            const user = auth.currentUser;
            if (!user) {
                toast.error("No user is signed in.");
                return;
            }

            const credential = EmailAuthProvider.credential(email, currentPassword);
            await reauthenticateWithCredential(user, credential);
            console.log("User re-authenticated successfully.");

            await updatePassword(user, newPassword);
            console.log("Password updated successfully.");
            toast.success("Password has been changed successfully.");
        } catch (error) {
            alert("Failed to change password: " + error.message);
            console.error("Failed to change password: ", error);
            toast.error(`Failed to change password: ${error.message}`);
        }
    };

    return (
        <div className="change-password-background">
            <div className="change-password-container">
                <ToastContainer position="top-center" autoClose={5000} />
                <div className="change-password-content row">
                    <div className="col-12 text-change-password">Change Password</div>
                    <div className="col-12 form-group change-password-input">
                        <label>Email:</label>
                        <input
                            type="email"
                            value={email}
                            className="form-control"
                            placeholder="Enter your email"
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div className="col-12 form-group change-password-input">
                        <label>Current Password:</label>
                        <input
                            type="password"
                            value={currentPassword}
                            className="form-control"
                            placeholder="Enter your current password"
                            onChange={(e) => setCurrentPassword(e.target.value)}
                        />
                    </div>
                    <div className="col-12 form-group change-password-input">
                        <label>New Password:</label>
                        <input
                            type="password"
                            value={newPassword}
                            className="form-control"
                            placeholder="Enter your new password"
                            onChange={(e) => setNewPassword(e.target.value)}
                        />
                    </div>
                    <div className="col-12 form-group change-password-input">
                        <label>Confirm New Password:</label>
                        <input
                            type="password"
                            value={confirmPassword}
                            className="form-control"
                            placeholder="Enter your confirm new password"
                            onChange={(e) => setConfirmPassword(e.target.value)}
                        />
                    </div>
                    <div className="col-12">
                        <button className="button-change-password" onClick={handleChangePassword}>Change</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ChangePassword;
