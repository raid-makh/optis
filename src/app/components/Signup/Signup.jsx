'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Signup() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Reset errors
    setErrors({});

    // Validate form fields
    const newErrors = {};
    Object.entries(formData).forEach(([key, value]) => {
      if (!value.trim()) {
        newErrors[key] = `${key.charAt(0).toUpperCase() + key.slice(1)} is required`;
      }
    });

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (Object.keys(newErrors).length > 0) {
      // Update errors state if there are validation errors
      setErrors(newErrors);
    } else {
      // Proceed with form submission
      let user = {
        "email": formData.email,
        "user_name": formData.username,
        "password": formData.password
      };

      fetch("http://localhost:80/API/signUp.php", {
        "method": "POST",
        "headers": {
          "Content-Type": "application/json; charset=utf-8"
        },
        "body": JSON.stringify(user)
      })
        .then(function (response) {
          if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
          }
          return response.json();
        })
        .then(function (data) {
          document.cookie = "userId="+data;
          router.replace("/" + data + "");
          if (data.error) {
            // Update errors state with API error
            setErrors({ apiError: data.error });
          } else {
            console.log(data);
          }
        })
        .catch(function (error) {
          console.error('Error submitting form:', error);
          // Update errors state with a generic error message
          setErrors({ apiError: 'An error occurred while processing your request.' });
        });
    }
  };

  return (
    <div className="login-container flex justify-center items-center min-h-screen bg-[#f0f0f0]">
      <div className="login-box flex flex-col items-center justify-center bg-white shadow-[0_0_10px_rgba(0,0,0,0.2)] w-[500px] scale-75 sm:scale-100 border border-customGreen border-solid h-fit p-5 rounded-[20px]">
        <h1 className="text-center text-['Poppins', 'sans'] text-bold m-4">Sign Up</h1>
        <div className="flex flex-col items-center justify-center w-full">
          {Object.entries(formData).map(([key, value]) => (
            <div key={key}>
              <input
                className={`border mx-0 my-2 p-2.5 border-solid border-[#ccc] m-5 rounded-[50px] w-[300px] outline-customGreen ${errors[key] && 'border-red-500'}`}
                type={key.includes('password') ? 'password' : 'text'}
                placeholder={key.charAt(0).toUpperCase() + key.slice(1)}
                name={key}
                value={value}
                autoComplete="off"
                onChange={handleChange}
                required
              />
              {errors[key] && <p className="text-red-500">{errors[key]}</p>}
            </div>
          ))}

          {errors.apiError && <p className="text-red-500">{errors.apiError}</p>}

          <button
            className="bg-customGreen text-white rounded-[50px] w-[50%] cursor-pointer p-2.5 border-[none] m-5"
            onClick={handleSubmit}
          >
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
}
