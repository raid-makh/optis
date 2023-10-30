export default function Login() {
    return (
      <div className="login-container flex justify-center items-center min-h-screen bg-[#f0f0f0]">
        <div className="login-box flex flex-col items-center justify-center bg-white shadow-[0_0_10px_rgba(0,0,0,0.2)] w-[500px] scale-[0.75] sm:scale-100 border border-customGreen border-solid h-[350px] p-5 rounded-[20px]">
          <h1 className="text-center text-poppins text-bold m-4">Login</h1>
          <form className="flex flex-col items-center justify-center w-full">
            <input className="border mx-0 my-2 p-2.5 border-solid border-[#ccc] m-5 rounded-[50px] w-[80%] outline-customGreen" type="text" placeholder="Email or Username" />
            <input className="border mx-0 my-2 p-2.5 border-solid border-[#ccc] m-5 rounded-[50px] w-[80%] outline-customGreen" type="password" placeholder="Password" />
            <button className=" bg-customGreen text-white rounded-[50px] w-[50%] cursor-pointer p-2.5 border-[none] m-5" type="submit">Login</button>
          </form>
        </div>
      </div>
    );
  }