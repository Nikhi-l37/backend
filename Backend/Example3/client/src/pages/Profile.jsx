import api from "../api/axios";
import { useState } from "react";

function Profile() {

    const [profileData, setProfileData] = useState(null);
    const [error, setError] = useState("");

    const getProfile = async () => {
        try {
            const res = await api.get("/auth/profile");
            setProfileData(res.data.user);
            setError("");
        } catch (err) {
            setError(err.response?.data?.message || "Error fetching profile");
            setProfileData(null);
        }
    }

    return (
        <div>
            <h2>Profile</h2>
            <button onClick={getProfile}>Get Profile</button>
            <br />
            {error && <p style={{ color: "red" }}>{error}</p>}

            {profileData && (
                <div style={{ marginTop: "10px", padding: "10px", border: "1px solid #ccc" }}>
                    <p><strong>Name:</strong> {profileData.name}</p>
                    <p><strong>Role:</strong> {profileData.role}</p>
                    {profileData.profile_image && (
                        <div>
                            <p><strong>Profile Image:</strong></p>
                            <img
                                src={`http://localhost:5000${profileData.profile_image}`}
                                alt="Profile"
                                style={{ width: "150px", height: "150px", borderRadius: "50%", objectFit: "cover" }}
                            />
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

export default Profile;