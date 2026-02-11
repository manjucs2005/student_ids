import React, { useEffect, useState } from "react";
import "./ProfilePage.css";

export default function ProfilePage() {
  const [profile, setProfile] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({});
  const [previewImage, setPreviewImage] = useState(null);

  useEffect(() => {
    const selectedId = localStorage.getItem("ss_selected_student");

    if (selectedId) {
      const students = JSON.parse(localStorage.getItem("ss_students_v2") || "[]");
      const found = students.find((s) => String(s.id) === String(selectedId));

      if (found) {
        setProfile(found);
        setFormData(found);
        setPreviewImage(found.profileImage);
      }
      return;
    }

    const loggedUser = JSON.parse(localStorage.getItem("ss_logged_user"));
    if (!loggedUser) return;

    let data = null;

    const roleMap = {
      student: "ss_students_v2",
      faculty: "ss_faculty_v2",
      hod: "ss_hod_v2",
      admin: "ss_admin_v2"
    };

    const storageKey = roleMap[loggedUser.role];
    if (storageKey) {
      const all = JSON.parse(localStorage.getItem(storageKey) || "[]");
      data = all.find((u) => String(u.id) === String(loggedUser.id));
    }

    if (data) {
      setProfile(data);
      setFormData(data);
      setPreviewImage(data.profileImage);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("ss_logged_user");
    localStorage.removeItem("ss_selected_student");
    window.location.href = "/";
  };

  // Handle text inputs
  const updateField = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle Profile Photo Upload
  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setPreviewImage(reader.result);
      setFormData({
        ...formData,
        profileImage: reader.result
      });
    };
    reader.readAsDataURL(file);
  };

  // Save Profile
  const saveProfile = () => {
    const role = profile.role || "student";

    const storageMap = {
      student: "ss_students_v2",
      faculty: "ss_faculty_v2",
      hod: "ss_hod_v2",
      admin: "ss_admin_v2"
    };

    const key = storageMap[role];
    let all = JSON.parse(localStorage.getItem(key) || "[]");

    const updated = all.map((item) =>
      String(item.id) === String(profile.id) ? formData : item
    );

    localStorage.setItem(key, JSON.stringify(updated));

    if (localStorage.getItem("ss_logged_user")) {
      localStorage.setItem("ss_logged_user", JSON.stringify(formData));
    }

    setProfile(formData);
    setEditMode(false);
    alert("Profile Updated Successfully!");
  };

  if (!profile)
    return (
      <div className="loading-screen">
        <h2>No Profile Found</h2>
      </div>
    );

  return (
    <div className="profile-layout">

      {/* SIDEBAR */}
      <div className="sidebar">
        <img src={previewImage || "/placeholder.png"} className="sidebar-photo" />

        {editMode && (
          <label className="upload-btn">
            Change Photo
            <input type="file" hidden onChange={handleImageUpload} />
          </label>
        )}

        <h3 className="sidebar-name">{profile.fullName}</h3>
        <p className="sidebar-role">{profile.role?.toUpperCase()}</p>

        <div className="sidebar-options">
          <button className="sidebar-btn" onClick={() => setEditMode(true)}>
            ✏ Edit Profile
          </button>
          <button className="sidebar-btn logout" onClick={handleLogout}>
            ⛔ Logout
          </button>
        </div>
      </div>

      {/* MAIN PROFILE CONTENT */}
      <div className="main-content">
        <h2>Profile Details</h2>

        <div className="profile-form">
          <label>Full Name</label>
          <input
            disabled={!editMode}
            name="fullName"
            value={formData.fullName}
            onChange={updateField}
          />

          <label>Email</label>
          <input
            disabled={!editMode}
            name="email"
            value={formData.email}
            onChange={updateField}
          />

          <label>Mobile</label>
          <input
            disabled={!editMode}
            name="mobile"
            value={formData.mobile}
            onChange={updateField}
          />

          {/* Student Fields */}
          {profile.usn && (
            <>
              <label>USN</label>
              <input
                disabled={!editMode}
                name="usn"
                value={formData.usn}
                onChange={updateField}
              />

              <label>Branch</label>
              <input
                disabled={!editMode}
                name="branch"
                value={formData.branch}
                onChange={updateField}
              />

              <label>Year</label>
              <input
                disabled={!editMode}
                name="year"
                value={formData.year}
                onChange={updateField}
              />
            </>
          )}

          {/* HOD / Faculty */}
          {profile.department && (
            <>
              <label>Department</label>
              <input
                disabled={!editMode}
                name="department"
                value={formData.department}
                onChange={updateField}
              />
            </>
          )}

          {editMode && (
            <button className="save-btn" onClick={saveProfile}>
              Save Changes
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
