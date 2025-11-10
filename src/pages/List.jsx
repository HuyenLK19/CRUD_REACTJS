import React, { useEffect, useState } from 'react';
import { getAll, removeById } from '../services';
import { useNavigate } from 'react-router-dom';

function List() {
  const [staffs, setStaffs] = useState([]);
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [alert, setAlert] = useState({ show: false, message: '', type: '' });
  const [sortConfig, setSortConfig] = useState({ key: '', direction: '' });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      const data = await getAll('/staffs');
      setStaffs(data);
    })();
  }, []);

  const handleDeleteClick = (id) => {
    setDeleteId(id);
    setShowConfirm(true);
  };

  const handleConfirmDelete = async () => {
    try {
      await removeById('/staffs', deleteId);
      setStaffs(prev => prev.filter(staff => staff.id !== deleteId));
      setAlert({ show: true, message: 'Deleted successfully!', type: 'success' });
    } catch {
      setAlert({ show: true, message: 'Delete failed!', type: 'error' });
    } finally {
      setShowConfirm(false);
      setDeleteId(null);
      setTimeout(() => setAlert({ show: false, message: '', type: '' }), 3000);
    }
  };

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') direction = 'desc';

    const sortedStaffs = [...staffs].sort((a, b) => {
      let valA = a[key] ? a[key].toString().toLowerCase() : '';
      let valB = b[key] ? b[key].toString().toLowerCase() : '';
      if (key === 'name') {
        valA = valA.split(' ').slice(-1)[0];
        valB = valB.split(' ').slice(-1)[0];
      }
      return direction === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
    });

    setStaffs(sortedStaffs);
    setSortConfig({ key, direction });
    // setCurrentPage(1);
  };

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return <span className="ml-1 text-gray-400">⇅</span>;
    return sortConfig.direction === 'asc' ? <span className="ml-1 text-gray-200">↑</span> : <span className="ml-1 text-gray-200">↓</span>;
  };

  const totalPages = Math.ceil(staffs.length / itemsPerPage);
  const currentStaffs = staffs.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-4xl font-bold tracking-wide text-black">Staffs List</h1>
        <button
          className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-lg transition-all duration-200"
          onClick={() => navigate('/create')}
        >
          + Add New Staff
        </button>
      </div>

      {alert.show && (
        <div className={`fixed top-0 left-1/2 transform -translate-x-1/2 mt-8 px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 text-white text-base 
          ${alert.type === 'success' ? 'bg-green-500' : 'bg-red-500'} animate-slideDown z-50`}>
          {alert.message}
        </div>
      )}

      <div className="relative overflow-x-auto shadow-lg rounded-xl">
        <table className="w-full text-sm text-left text-gray-100">
          <thead className="text-xs bg-gray-900 text-gray-200 uppercase">
            <tr>
              <th className="px-6 py-3">ID</th>
              <th className="px-6 py-3 cursor-pointer" onClick={() => handleSort('name')}>
                Name {getSortIcon('name')}
              </th>
              <th className="px-6 py-3">Date of Birth</th>
              <th className="px-6 py-3">Gender</th>
              <th className="px-6 py-3">Email</th>
              <th className="px-6 py-3 cursor-pointer" onClick={() => handleSort('address')}>
                Address {getSortIcon('address')}
              </th>
              <th className="px-6 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentStaffs.map(staff => (
              <tr key={staff.id} className="bg-gray-800 border-b border-gray-700 hover:bg-gray-700 transition-all">
                <td className="px-6 py-4 font-medium">{staff.id}</td>
                <td className="px-6 py-4">{staff.name}</td>
                <td className="px-6 py-4">{staff.dateOfBirth}</td>
                <td className="px-6 py-4">{staff.gender}</td>
                <td className="px-6 py-4">{staff.email}</td>
                <td className="px-6 py-4">{staff.address}</td>
                <td className="px-6 py-4 text-center flex justify-center gap-2">
                  <button
                    className="text-blue-400 hover:text-blue-200"
                    onClick={() => navigate(`/update/${staff.id}`)}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536M4 20h4l11-11-4-4-11 11z" />
                    </svg>
                  </button>
                  <button
                    className="text-red-500 hover:text-red-300"
                    onClick={() => handleDeleteClick(staff.id)}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex justify-center items-center mt-4 gap-2">
        <button
          className="px-3 py-1 bg-gray-700 text-gray-100 rounded hover:bg-gray-600"
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Prev
        </button>
        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i}
            className={`px-3 py-1 rounded ${currentPage === i + 1 ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-100 hover:bg-gray-600'}`}
            onClick={() => handlePageChange(i + 1)}
          >
            {i + 1}
          </button>
        ))}
        <button
          className="px-3 py-1 bg-gray-700 text-gray-100 rounded hover:bg-gray-600"
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>

      {showConfirm && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-40">
          <div className="bg-gray-900 rounded-lg p-6 shadow-lg w-96 text-gray-100">
            <h2 className="text-xl font-semibold mb-4">Confirm Delete</h2>
            <p className="mb-6">Are you sure you want to delete this staff?</p>
            <div className="flex justify-end gap-4">
              <button
                className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded"
                onClick={() => setShowConfirm(false)}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded text-white"
                onClick={handleConfirmDelete}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      <style>
        {`
          @keyframes slideDown {
            0% { transform: translateY(-100%); opacity: 0; }
            100% { transform: translateY(0); opacity: 1; }
          }
          .animate-slideDown {
            animation: slideDown 0.5s ease forwards;
          }
        `}
      </style>
    </>
  );
}

export default List;
