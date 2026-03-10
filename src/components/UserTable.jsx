import React from 'react'
import * as XLSX from "xlsx"

const UserTable = ({users, deleteUser, editUser}) => {

    const downloadBtn = async () => {
      const sheet = XLSX.utils.json_to_sheet(users);
      const workBook = XLSX.utils.book_new();

      XLSX.utils.book_append_sheet(workBook, sheet, "Users");
      XLSX.writeFile(workBook, "users.xlsx")
  }

  return (
    <>
        <div className='bg-white shadow-lg rounded-xl p-6 mt-6 w-full max-w-4xl'>
            {/* <div className='flex justify-between items-center mb-4'> */}
            <div className='flex items-center justify-between p-3'>
                <h2 className='text-xl font-bold text-gray-700'>User List</h2>
            <button onClick={downloadBtn} className='bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 mb-2 items-end'>Sheet Download</button>
            </div>
            <table className='w-full border border-gray-200 rounded-xl border-collapse'>
                    <thead className='bg-gray-200'>
                        <tr>
                            <th className='p-3 border'>Name</th>
                            <th className='p-3 border'>Email</th>
                            <th className='p-3 border'>Age</th>
                            <th className='p-3 border'>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user._id} className='text-center hover:bg-gray-50 transition'>
                                <td className='border p-2'>{user.name}</td>
                                <td className='border p-2'>{user.email}</td>
                                <td className='border p-2'>{user.age}</td>

                                <td className='border p-2 space-x-2'>

                                <button onClick={() => editUser(user)} className='bg-yellow-400 px-3 py-1 rounded hover:bg-yellow-600'>Edit</button>
                                <button onClick={() => deleteUser(user._id)} className='bg-red-400 px-3 py-1 rounded hover:bg-red-600 text-white'>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
            </table>
            </div>
        {/* </div> */}
    </>
  )
}

export default UserTable