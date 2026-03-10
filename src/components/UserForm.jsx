import React from "react";

const UserForm = ({form, setForm, handleSubmit, editId}) => {

    const handleChange = (e) => {
        setForm({...form, [e.target.name]:e.target.value})   
    }
  return (
    <>
      <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-lg">
        <h2 className="text-xl font-bold mb-4 text-gray-700 text-center">{editId ? "Update User" : "Add User"}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex items-center gap-2">
            <label className="w-20 text-sm font-medium text-gray-600">Name :</label>
            <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter Your Name"
            className="w-full border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          </div>
          <div className="flex items-center gap-2">
            <label className="w-20 text-sm font-medium text-gray-600">Email :</label>
             <input
            type="text"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter Your Email"
            className="w-full border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          </div>
         <div className="flex items-center gap-2">
          <label className="w-20 text-sm font-medium text-gray-600">Age :</label>
          <input
            type="text"
            name="age"
            value={form.age}
            onChange={handleChange}
            placeholder="Enter Your Age"
            className="w-full border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
         </div>
          
          <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-700 transition">{editId ? "Update User" : "Add User"}</button>
        </form>
      </div>
    </>
  );
};

export default UserForm;
