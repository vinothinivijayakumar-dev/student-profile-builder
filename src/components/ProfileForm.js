import React, { useState } from "react";

function ProfileForm({ onSubmitProfile }) {
    const [formData, setFormData] = useState({
        name: "",
        lastName: "",
        email: "",
        phone: "",
        gender: "",
        education: "",
        bio: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmitProfile(formData);
    };

    const handleReset = () => {
        setFormData({
            firstName: "",
            lastName: "",
            email: "",
            phone: "",
            gender: "",
            education: "",
            bio: ""
        });
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2 className="form-title">Student Profile Form</h2>

            <input
                type="text"
                name="firstName"
                placeholder="First Name"
                value={formData.firstName}
                onChange={handleChange}
            />

            <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                value={formData.lastName}
                onChange={handleChange}
            />

            <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
            />

            <input
                type="text"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
            />

            <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className={formData.gender === "" ? "select-placeholder" : ""}
            >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
            </select>

            <input
                type="text"
                name="education"
                placeholder="Education (e.g. B.Sc Computer Science)"
                value={formData.education}
                onChange={handleChange}
            />

            <textarea
                name="bio"
                placeholder="About Me..."
                value={formData.bio}
                onChange={handleChange}
            />

            <button type="submit">Submit</button>
            <button type="button" onClick={handleReset}>
                Reset
            </button>

        </form>
    );
}

export default ProfileForm;
