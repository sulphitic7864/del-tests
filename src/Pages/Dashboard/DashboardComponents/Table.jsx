import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";
import { useAuthContext } from "../../../hooks/useAuthContext";

const Table = () => {
  const { user } = useAuthContext();

  const [isModalOpen, setModalOpen] = useState(false);
  const [isEditModalOpen, setEditModalOpen] = useState(false);
  const [confirmationModalOpen, setConfirmationModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [sortedData, setSortedData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("name");
  const [userList, setUserList] = useState([]);

  const fetchUserList = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_APP_BACKEND_URL}/api/user/getEmployees/` +
        user?.user?._id
      );
      setUserList(res.data);
      setSortedData(res.data);
    } catch (error) {
      console.error("Error Fetching data:", error);
    }
  };

  useEffect(() => {
    if (user?.user?._id) {
      fetchUserList();
    }
  }, [user?.user?._id]);

  // New User Form States
  const [newUser, setNewUser] = useState({
    surname: "",
    firstname: "",
    email: "",
    reference: "",
  });
  const [editUser, setEditUser] = useState({
    surname: "",
    firstname: "",
    email: "",
    reference: "",
  });
  const handleAddNewUser = () => {
    setModalOpen(true);
  };

  const handleSubmitNewUser = async (e) => {
    e.preventDefault();

    let dat = newUser;
    dat.date = Date.now().toString();

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_APP_BACKEND_URL}/api/user/addEmployee/` +
        user?.user?._id,
        dat
      );
      console.log("New user added:", res.data);

      // Optionally refetch or update data after successful submission
      fetchUserList();

      // Close the modal
      setModalOpen(false);

      // Clear the form
      setNewUser({
        surname: "",
        firstname: "",
        email: "",
        reference: "",
      });
    } catch (error) {
      console.error("Error adding user:", error);
    }
  };

  function formatTimestampToDate(timestampStr) {
    const timestamp = Number(timestampStr);
    const date = new Date(timestamp);

    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }

  // Filter Users based on search term (by firstname)
  const handleSearch = () => {
    const filtered = userList.filter((user) =>
      user.firstname.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setSortedData(filtered);
  };

  // Sorting based on name, date, or reference
  const handleSortChange = (selectedOption) => {
    setSortOption(selectedOption);

    const sorted = [...userList].sort((a, b) => {
      if (selectedOption === "name") {
        return a.firstname.localeCompare(b.firstname);
      } else if (selectedOption === "date") {
        return Number(a.date) - Number(b.date);
      } else if (selectedOption === "reference") {
        return a.reference.localeCompare(b.reference);
      }
      return 0;
    });

    setSortedData(sorted);
  };

  // Filter by today, week, month
  const filterByDateRange = (range) => {
    const now = new Date();
    const filtered = userList.filter((user) => {
      const userDate = new Date(Number(user.date));

      if (range === "today") {
        return userDate.toDateString() === now.toDateString();
      } else if (range === "week") {
        const oneWeekAgo = new Date();
        oneWeekAgo.setDate(now.getDate() - 7);
        return userDate >= oneWeekAgo && userDate <= now;
      } else if (range === "month") {
        return (
          userDate.getMonth() === now.getMonth() &&
          userDate.getFullYear() === now.getFullYear()
        );
      }
      return false;
    });
    setSortedData(filtered);
  };

  const handleEditUser = (user) => {
    setSelectedUser(user);
    setEditModalOpen(true);
  };

  const handleEditUserSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.patch(
        `${import.meta.env.VITE_APP_BACKEND_URL}/api/user/editEmployee/${user?.user?._id}/` + editUser.email,
        editUser
      );

      // Refetch user list after editing
      fetchUserList();

      // Close the edit modal
      setEditModalOpen(false);
    } catch (error) {
      console.error("Error updating user:", error);
    }
  };
  const handleEditButtonClick = (user) => {
    setEditUser(user); // Populate the editUser state with the selected user's data
    setEditModalOpen(true); // Open the modal
  };

  const handleDeleteUser = async () => {
    try {
      await axios.delete(
        `${import.meta.env.VITE_APP_BACKEND_URL}/api/user/deleteEmployee/${user?.user?._id}/` +
        selectedUser.email
      );
      fetchUserList();
      setConfirmationModalOpen(false);
      setSelectedUser(null);
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  const displayData = sortedData.length > 0 ? sortedData : userList;

  return (
    <div className="flex flex-col justify-center">
      <div className="bg-gradient-to-r from-blue-50 to-blue-400 ">
        <div className="flex justify-between flex-row-reverse items-center p-4">
          {/* Left side buttons */}
          <div className="flex space-x-8">
            <button
              onClick={() => filterByDateRange("today")}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg"
            >
              Today
            </button>
            <button
              onClick={() => filterByDateRange("week")}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg"
            >
              This Week
            </button>
            <button
              onClick={() => filterByDateRange("month")}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg"
            >
              This Month
            </button>
          </div>

          {/* Right side search, sort, and add user */}
          <div className="flex items-center space-x-4">
            {/* Sort By dropdown */}
            <div className="relative">
              <select
                className="py-2 px-4 border rounded-md"
                value={sortOption}
                onChange={(e) => handleSortChange(e.target.value)}
              >
                <option value="name">Sort by Name</option>
                <option value="date">Sort by Date</option>
                <option value="reference">Sort by Reference</option>
              </select>
            </div>

            {/* Search input with icon on the right */}
            <div className="relative">
              <input
                type="text"
                name="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by firstname..."
                className="py-2 px-4 border rounded-md"
              />
              <div
                onClick={handleSearch}
                className="absolute inset-y-0 right-0 flex items-center pr-3 cursor-pointer"
              >
                <FaSearch />
              </div>
            </div>

            {/* Add New User Button */}
            <button
              onClick={handleAddNewUser}
              className="px-4 py-2 bg-green-500 text-white rounded-lg"
            >
              Add New User
            </button>
          </div>
        </div>

        <div className="min-h-screen">
          <div className="flex justify-center">
            <div className="w-full px-16">
              <table className="table text-lg">
                <thead>
                  <tr className="text-lg font-bold text-black">
                    <th className="text-center">Name</th>
                    <th className="text-center">Email</th>
                    <th className="text-center">Date</th>
                    <th className="text-center">Reference</th>
                    <th className="text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {displayData.map((item, index) => (
                    <tr key={index}>
                      <td className="text-center">{item.firstname + " " + item.surname}</td>
                      <td className="text-center">{item.email}</td>
                      <td className="text-center">{new Date(Number(item.date)).toLocaleDateString()}</td>
                      <td className="text-center">{item.reference}</td>
                      <td className="flex justify-center">
                        <button
                          onClick={() => handleEditButtonClick(item)}
                          className="px-2 py-1 bg-yellow-500 text-white rounded-md"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => {
                            setSelectedUser(item);
                            setConfirmationModalOpen(true);
                          }}
                          className="px-2 py-1 bg-red-500 text-white rounded ml-2"
                        >
                          Delete
                        </button>
                        <button
                          onClick={() => window.location.assign(`/test-result/${item._id}`)}
                          className="px-2 py-1 bg-green-500 text-white rounded ml-2"
                        >
                          See Test Result
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Add User Modal */}
      {isModalOpen && (
        <Modal title="Add New User" onClose={() => setModalOpen(false)}>
          <form onSubmit={handleSubmitNewUser}>
            <div className="mb-4">
              <label
                className="block text-gray-700 text-sm font-bold mb-2"
                htmlFor="surname"
              >
                Surname
              </label>
              <input
                type="text"
                id="surname"
                value={newUser.surname}
                onChange={(e) =>
                  setNewUser({ ...newUser, surname: e.target.value })
                }
                className="shadow appearance-none border rounded w-full py-2 px-3 text-black"
                required
              />
            </div>
            <div className="mb-4">
              <label
                className="block text-gray-700 text-sm font-bold mb-2"
                htmlFor="firstname"
              >
                Firstname
              </label>
              <input
                type="text"
                id="firstname"
                value={newUser.firstname}
                onChange={(e) =>
                  setNewUser({ ...newUser, firstname: e.target.value })
                }
                className="shadow appearance-none border rounded w-full py-2 px-3 text-black"
                required
              />
            </div>
            <div className="mb-4">
              <label
                className="block text-gray-700 text-sm font-bold mb-2"
                htmlFor="email"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                value={newUser.email}
                onChange={(e) =>
                  setNewUser({ ...newUser, email: e.target.value })
                }
                className="shadow appearance-none border rounded w-full py-2 px-3 text-black"
                required
              />
            </div>
            <div className="mb-4">
              <label
                className="block text-gray-700 text-sm font-bold mb-2"
                htmlFor="reference"
              >
                Reference
              </label>
              <input
                type="text"
                id="reference"
                value={newUser.reference}
                onChange={(e) =>
                  setNewUser({ ...newUser, reference: e.target.value })
                }
                className="shadow appearance-none border rounded w-full py-2 px-3 text-black"
                required
              />
            </div>

            <div className="flex items-center justify-between">
              <button
                type="submit"
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
              >
                Submit
              </button>
              <button
                type="submit"
                className="bg-red-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                onClick={() => setModalOpen(false)}
              >
                Close
              </button>
            </div>
          </form>
        </Modal>
      )}
      {isEditModalOpen && (
        <Modal title="Edit User" onClose={() => setEditModalOpen(false)}>
          <form onSubmit={handleEditUserSubmit}>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="surname">
                Surname
              </label>
              <input
                type="text"
                id="surname"
                value={editUser.surname}
                onChange={(e) => setEditUser({ ...editUser, surname: e.target.value })}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-black"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="firstname">
                Firstname
              </label>
              <input
                type="text"
                id="firstname"
                value={editUser.firstname}
                onChange={(e) => setEditUser({ ...editUser, firstname: e.target.value })}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-black"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
                Email
              </label>
              <input
                type="email"
                id="email"
                value={editUser.email}
                onChange={(e) => setEditUser({ ...editUser, email: e.target.value })}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-black"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="reference">
                Reference
              </label>
              <input
                type="text"
                id="reference"
                value={editUser.reference}
                onChange={(e) => setEditUser({ ...editUser, reference: e.target.value })}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-black"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="date">
                Date
              </label>
              <input
                type="date"
                id="date"
                value={new Date(Number(editUser.date)).toISOString().split("T")[0]}
                onChange={(e) => setEditUser({ ...editUser, date: new Date(e.target.value).getTime().toString() })}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-black"
                required
              />
            </div>
            <div className="flex items-center justify-between">
              <button
                type="submit"
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
              >
                Save Changes
              </button>
              <button
                type="button"
                onClick={() => setEditModalOpen(false)}
                className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
              >
                Cancel
              </button>
            </div>
          </form>
        </Modal>
      )}

      {confirmationModalOpen && (
        <Modal onClose={() => setConfirmationModalOpen(false)}>
          <p>Are you sure you want to delete this user?</p>
          <button
            onClick={handleDeleteUser}
            className="bg-red-500 text-white px-4 py-2 rounded"
          >
            Yes
          </button>
          <button
            onClick={() => setConfirmationModalOpen(false)}
            className="bg-gray-500 text-white px-4 py-2 rounded ml-4"
          >
            No
          </button>
        </Modal>
      )}
    </div>
  );
};

export default Table;

// Simple Modal Component Implementation
const Modal = ({ onClose, children }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
      <div className="bg-white p-6 rounded shadow-lg max-w-md w-full">
        {children}
      </div>
    </div>
  );
};
