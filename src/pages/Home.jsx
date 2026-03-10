import React from "react";
import { useState } from "react";
import UserForm from "../components/UserForm";
import API from "../servies/api";
import { useEffect } from "react";
import UserTable from "../components/UserTable";


const Home = () => { 
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    age: "",
  });

  const getUsers = async () => {
    try {
        setLoading(true)
        const res = await API.get('/all')
        setUsers(res.data.user)
        setLoading(false)
    } catch (error) {
        setLoading(false)
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(editId) {
        await API.put(`/update/${editId}`, form);
        alert("User Update Successfully...")
        setEditId(null)
    } else {
        await API.post("/create", form);
        alert("Useer Added Successfully...")
    }
    setForm({
        name:"",
        email:"",
        age:""
    });
    getUsers()
  };

  const deleteUser = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this user.?");
    if(!confirmDelete) {
      return
    }
    await API.delete(`/delete/${id}`);
    getUsers()
  };

  const editUser = (user) => {
    setForm({
        name: user.name,
        email: user.email,
        age: user.age
    });
    setEditId(user._id);
  }
  

  return (
    <>
      <div className="min-h-screen bg-gray-400 flex flex-col items-center p-10">
        <h1 className="text-2xl font-bold mb-5 text-gray-800">
          User CRUD Application
        </h1>
        <UserForm
          form={form}
          setForm={setForm}
          handleSubmit={handleSubmit}
          editId={editId}
        />

        {
            loading ? (
                <div className="mt-6 text-lg font-semibold">Loading Users...</div>
            ) : (
                <UserTable users={users} deleteUser={deleteUser} editUser={editUser} />
            )
        }
      </div>
    </>
  );
};

export default Home;
