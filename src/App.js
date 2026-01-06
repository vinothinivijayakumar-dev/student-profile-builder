import React, { useState } from "react";
import ProfileForm from "./components/ProfileForm";
import ProfileCard from "./components/ProfileCard";
import "./App.css";

function App() {
  const [profileData, setProfileData] = useState(null);

  const handleProfileSubmit = (data) => {
    setProfileData(data);
  };

  return (
    <div className="app-container">

      <div className="main-layout">
        <div className="card profile-form">
          <ProfileForm onSubmitProfile={handleProfileSubmit} />
        </div>

        {profileData && (
          <div className="card profile-card">
            <ProfileCard data={profileData} />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
