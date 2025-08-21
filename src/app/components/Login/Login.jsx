'use client'

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    let user = {
      "email": email,
      "password": password
    };

    fetch("http://localhost:80/API/userData.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=utf-8"
      },
      body: JSON.stringify(user)
    })
      .then(function (response) {
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json();
      })
      .then(function (data) {
        if (typeof (data) !== "string") {
          console.log(data);
          document.cookie = "userId=" + data["USER_ID"];
          router.replace("/" + data.USER_ID + "");
        } else {
          console.log(data);
          setError(data);
        }
      })
      .catch(function (error) {
        console.error('Error fetching data:', error);
        setError("An error occurred while processing your request.");
      });
  };

  const handleChangeEm = (e) => {
    setEmail(e.target.value);
  };
  const handleChangePa = (e) => {
    setPassword(e.target.value);
  };

  return (
    <div className="login-container flex justify-center items-center min-h-screen bg-[#f0f0f0]">
      <div className="login-box flex flex-col items-center justify-center bg-white shadow-[0_0_10px_rgba(0,0,0,0.2)] w-[500px] scale-[0.75] sm:scale-100 border border-customGreen border-solid h-[350px] p-5 rounded-[20px]">
        <h1 className="text-center text-poppins text-bold m-4">Login</h1>
        <form className="flex flex-col items-center justify-center w-full">
          <input className="border mx-0 my-2 p-2.5 border-solid border-[#ccc] m-5 rounded-[50px] w-[80%] outline-customGreen" type="email" placeholder="Email or Username" required onChange={handleChangeEm} />
          <input className="border mx-0 my-2 p-2.5 border-solid border-[#ccc] m-5 rounded-[50px] w-[80%] outline-customGreen" type="password" placeholder="Password" required onChange={handleChangePa} />
          <button className=" bg-customGreen text-white rounded-[50px] w-[50%] cursor-pointer p-2.5 border-[none] m-5" type="submit" onClick={handleSubmit}>Login</button>
        </form>
        {error && <p className="text-red-500">{error}</p>}
      </div>
    </div>
  );
}
