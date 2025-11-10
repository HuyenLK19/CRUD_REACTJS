import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import validator from 'validator';
import { getById, updateById } from '../services';

function UpdateStaff() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [staff, setStaff] = useState(null);
  const [errors, setErrors] = useState({});
  const [alert, setAlert] = useState({ show: false, message: '', type: '' });

  useEffect(() => {
    (async () => {
      try {
        const currentStaff = await getById('/staffs', id);
        if (currentStaff) {
          setStaff({
            name: currentStaff.name || '',
            dateOfBirth: currentStaff.dateOfBirth || '',
            gender: currentStaff.gender || '',
            email: currentStaff.email || '',
            address: currentStaff.address || ''
          });
        }
      } catch (error) {
        console.log(error);
      }
    })();
  }, [id]);

  if (!staff) return <p className="text-center mt-20 text-gray-500">Loading staff data...</p>;

  const validateField = (field, value) => {
    switch (field) {
      case 'name':
      case 'address':
      case 'gender':
        if (!value.trim()) return `${field.charAt(0).toUpperCase() + field.slice(1)} is required`;
        return '';
      case 'dateOfBirth':
        if (!value) return 'Date of Birth is required';
        const [y, m, d] = value.split('-').map(Number);
        const dateObj = new Date(value);
        if (isNaN(dateObj.getTime()) || y < 1920 || y > new Date().getFullYear() || m < 1 || m > 12 || d < 1 || d > 31)
          return 'Invalid Date';
        return '';
      case 'email':
        if (!value.trim()) return 'Email is required';
        if (!validator.isEmail(value)) return 'Invalid Email';
        return '';
      default:
        return '';
    }
  };

  const handleChange = (field, value) => {
    setStaff(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: validateField(field, value) }));
  };

  const handleUpdate = async () => {
    const newErrors = {};
    Object.keys(staff).forEach(field => {
      const error = validateField(field, staff[field]);
      if (error) newErrors[field] = error;
    });
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    try {
      await updateById('/staffs', id, staff);
      setAlert({ show: true, message: 'Staff updated successfully!', type: 'success' });
      setTimeout(() => navigate('/'), 2000);
    } catch (error) {
      console.log(error);
      setAlert({ show: true, message: 'Failed to update staff!', type: 'error' });
      setTimeout(() => setAlert({ show: false, message: '', type: '' }), 3000);
    }
  };

  const inputClass = "p-4 border border-gray-300 rounded-xl w-full bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all";

  return (
    <div className="max-w-3xl mx-auto mt-16 p-10 bg-white dark:bg-gray-900 rounded-3xl shadow-2xl">
      <h2 className="text-4xl font-extrabold mb-6 text-gray-900 dark:text-white text-center">Update Staff</h2>

      {alert.show && (
        <div className={`mb-6 p-4 rounded-xl text-white text-center font-semibold 
          ${alert.type === 'success' ? 'bg-green-500' : 'bg-red-500'} transition-all`}>
          {alert.message}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6">
        <div>
          <input
            type="text"
            placeholder="Full Name"
            value={staff.name}
            onChange={e => handleChange('name', e.target.value)}
            className={inputClass}
          />
          {errors.name && <p className="text-red-600 text-sm mt-2">{errors.name}</p>}
        </div>

        <div>
          <input
            type="date"
            value={staff.dateOfBirth}
            onChange={e => handleChange('dateOfBirth', e.target.value)}
            className={inputClass}
          />
          {errors.dateOfBirth && <p className="text-red-600 text-sm mt-2">{errors.dateOfBirth}</p>}
        </div>

        <div>
          <select
            value={staff.gender}
            onChange={e => handleChange('gender', e.target.value)}
            className={inputClass}
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
          {errors.gender && <p className="text-red-600 text-sm mt-2">{errors.gender}</p>}
        </div>

        <div>
          <input
            type="email"
            placeholder="Email Address"
            value={staff.email}
            onChange={e => handleChange('email', e.target.value)}
            className={inputClass}
          />
          {errors.email && <p className="text-red-600 text-sm mt-2">{errors.email}</p>}
        </div>

        <div>
          <input
            type="text"
            placeholder="Address"
            value={staff.address}
            onChange={e => handleChange('address', e.target.value)}
            className={inputClass}
          />
          {errors.address && <p className="text-red-600 text-sm mt-2">{errors.address}</p>}
        </div>

        <button
          onClick={handleUpdate}
          className="w-full py-4 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-bold text-lg rounded-2xl shadow-lg transform hover:-translate-y-1 transition-all"
        >
          Update Staff
        </button>
      </div>
    </div>
  );
}

export default UpdateStaff;
