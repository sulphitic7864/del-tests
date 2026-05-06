import axios from "axios";
import React, { useEffect, useState } from "react";
import { useAuthContext } from "../../../hooks/useAuthContext";

const Profile = () => {
  const { user } = useAuthContext();
  const [userProfile, setUserProfile] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editedProfile, setEditedProfile] = useState({
    firstName: "",
    lastName: "",
    companyName: "",
    phoneNumber: "",
    timezone: "",
    countryName: "",
    image: "",
  });
  const [newImage, setNewImage] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setUserProfile(user.user);
    }
  }, [user]);

  const refetch = async () => {
    setNewImage(null);
    const response = await axios.get(
      `${import.meta.env.VITE_APP_BACKEND_URL}/api/user/getSingleUser/${
        user?.user?._id
      }`
    );
    const data = response.data.data;
    setEditedProfile({
      firstName: data.firstName || "",
      lastName: data.lastName || "",
      companyName: data.companyName || "",
      phoneNumber: data.phoneNumber || "",
      timezone: data.timezone || "",
      countryName: data.countryName || "",
      image: data.image || "",
    });
    setUserProfile(data);
  };

  useEffect(() => {
    if (user?.user?._id) {
      refetch();
    }
  }, [user?.user?._id]);

  useEffect(() => {
    console.log("AAAA", userProfile);
  }, [userProfile]);

  const uploadFile = async (file) => {
    const formData = new FormData();
    formData.append("file", file);
    const response = await fetch(
      `${import.meta.env.VITE_APP_BACKEND_URL}/api/file/upload`,
      {
        method: "POST",
        body: formData,
      }
    );
    const data = await response.json();
    return data.filePath;
  };

  const handleSaveClick = async () => {
    setLoading(true);
    
    try {
      let uploadedImageUrl = editedProfile.image;
      
      // If a new image is selected, upload it
      if (newImage) {
        uploadedImageUrl = await uploadFile(newImage);
        
        console.log("HASHED", uploadedImageUrl);
      }

      const updatedData = {
        ...userProfile,
        ...editedProfile,
        image: uploadedImageUrl, // Set the uploaded image URL
      };

      const response = await axios.patch(
        `${import.meta.env.VITE_APP_BACKEND_URL}/api/user/updateUser/${
          userProfile._id
        }`,
        updatedData
      );
      refetch();
      setUserProfile(response.data);
      setIsEditing(false);
    } catch (error) {
      console.error(error);
      console.log("ERROR",error);
    }
    setLoading(false);
  };

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleChange = (e) => {
    setEditedProfile({
      ...editedProfile,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setNewImage(file); // Set the selected image file
    }
  };

  if (loading) {
    return <p>Loading...</p>;
  }

  if (!userProfile) {
    return <p>User profile not found</p>;
  }

  return (
    <div className="p-8 bg-gradient-to-r from-blue-50 to-blue-400 min-h-screen">
      <div className="max-w-xl mx-auto bg-white p-6 rounded-lg shadow-md">
        <div className="text-center mb-6">
          <img
            src={newImage ? URL.createObjectURL(newImage) : userProfile?.image || "https://via.placeholder.com/150"}
            alt="User Avatar"
            className="w-24 h-24 rounded-full mx-auto mb-4"
          />
          {isEditing && (
            <div>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="block w-full mb-4"
              />
            </div>
          )}
          <h2 className="text-2xl font-bold">
            {userProfile?.companyName || "Company Name"}
          </h2>
          <p className="text-sm">{userProfile.email}</p>
        </div>
        <div>
          <label className="block font-bold">First Name</label>
          <input
            type="text"
            name="firstName"
            value={editedProfile.firstName}
            onChange={handleChange}
            disabled={!isEditing}
            className="w-full p-2 mt-2 mb-4 border rounded"
          />
        </div>
        <div>
          <label className="block font-bold">Last Name</label>
          <input
            type="text"
            name="lastName"
            value={editedProfile.lastName}
            onChange={handleChange}
            disabled={!isEditing}
            className="w-full p-2 mt-2 mb-4 border rounded"
          />
        </div>
        <div>
          <label className="block font-bold">Company Name</label>
          <input
            type="text"
            name="companyName"
            value={editedProfile.companyName}
            onChange={handleChange}
            disabled={!isEditing}
            className="w-full p-2 mt-2 mb-4 border rounded"
          />
        </div>
        <div>
          <label className="block font-bold">Phone Number</label>
          <input
            type="text"
            name="phoneNumber"
            value={editedProfile.phoneNumber}
            onChange={handleChange}
            disabled={!isEditing}
            className="w-full p-2 mt-2 mb-4 border rounded"
          />
        </div>
        <div>
          <label className="block font-bold">Time Zone</label>
          <input
            type="text"
            name="timezone"
            value={editedProfile.timezone}
            onChange={handleChange}
            disabled={!isEditing}
            className="w-full p-2 mt-2 mb-4 border rounded"
          />
        </div>
        <div>
          <label className="block font-bold">Country Name</label>
          <input
            type="text"
            name="countryName"
            value={editedProfile.countryName}
            onChange={handleChange}
            disabled={!isEditing}
            className="w-full p-2 mt-2 mb-4 border rounded"
          />
        </div>
        {!isEditing ? (
          <button
            onClick={handleEditClick}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Edit Profile
          </button>
        ) : (
          <button
            onClick={handleSaveClick}
            className="bg-green-500 text-white px-4 py-2 rounded"
          >
            Save Changes
          </button>
        )}
      </div>
    </div>
  );
};

export default Profile;
