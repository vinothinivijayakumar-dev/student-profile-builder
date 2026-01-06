import React from "react";

function ProfileCard({ data }) {
  return (
    <div className="profile-preview">
      <h2 className="preview-title">Profile Preview</h2>

      <div className="preview-row">
        <span className="label">Name</span>
        <span className="value">
          {data.firstName} {data.lastName}
        </span>
      </div>

      <div className="preview-row">
        <span className="label">Email</span>
        <span className="value">{data.email}</span>
      </div>

      <div className="preview-row">
        <span className="label">Phone</span>
        <span className="value">{data.phone}</span>
      </div>

      <div className="preview-row">
        <span className="label">Gender</span>
        <span className="value">{data.gender}</span>
      </div>

      <div className="preview-row">
        <span className="label">Education</span>
        <span className="value">{data.education}</span>
      </div>

      <div className="preview-bio">
        <span className="label">About Me</span>
        <p className="bio-text">
          {data.bio || "No description added"}
        </p>
      </div>
    </div>
  );
}

export default ProfileCard;
