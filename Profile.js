import React from "react";
import Sidebar from "../components/Sidebar";
import "./Profile.css";

function Profile() {

  return (

    <div className="layout">

      <div className="main-content">

        {/* Header */}

        <div className="profile-header">

          <h1>My Profile</h1>

          <p>
            Manage your personal and medical information.
          </p>

        </div>

        {/* Profile Card */}

        <div className="profile-card">

          {/* Left Side — Avatar */}

          <div className="profile-left">

            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              alt="profile"
              className="profile-avatar"
            />

            <h2 className="profile-name">
              John Doe
            </h2>

            <span className="profile-role">
              Patient
            </span>

            <button className="upload-photo-btn">
              Upload Photo
            </button>

          </div>

          {/* Right Side — Info */}

          <div className="profile-right">

            {/* Personal Info */}

            <div className="info-section">

              <h3>Personal Information</h3>

              <div className="info-grid">

                <div className="info-item">
                  <label>Full Name</label>
                  <input
                    type="text"
                    value="John Doe"
                    readOnly
                  />
                </div>

                <div className="info-item">
                  <label>Email</label>
                  <input
                    type="email"
                    value="johndoe@email.com"
                    readOnly
                  />
                </div>

                <div className="info-item">
                  <label>Phone</label>
                  <input
                    type="text"
                    value="+91 9876543210"
                    readOnly
                  />
                </div>

                <div className="info-item">
                  <label>Age</label>
                  <input
                    type="text"
                    value="25"
                    readOnly
                  />
                </div>

                <div className="info-item">
                  <label>Gender</label>
                  <input
                    type="text"
                    value="Male"
                    readOnly
                  />
                </div>

              </div>

            </div>

            {/* Medical Info */}

            <div className="info-section">

              <h3>Medical Information</h3>

              <div className="info-grid">

                <div className="info-item">
                  <label>Blood Group</label>
                  <input
                    type="text"
                    value="B+"
                    readOnly
                  />
                </div>

                <div className="info-item">
                  <label>Medical ID</label>
                  <input
                    type="text"
                    value="MED123456"
                    readOnly
                  />
                </div>

              </div>

            </div>

            {/* Edit Button */}

            <button className="edit-profile-btn">
              Edit Profile
            </button>

          </div>

        </div>

      </div>

    </div>

  );
}

export default Profile;