
const SearchBar = () => {
  return (
    <div className="bg-white shadow-md rounded-full p-3 flex items-center  border border-customGreen border-solid">
      <input
        type="text"
        className="bg-transparent outline-none w-full text-gray-700"
        placeholder="Search..."
      />
      <button className="text-customGreen hover:text-green-500">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M15 11a4 4 0 11-8 0 4 4 0 018 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M17.293 18.293a2 2 0 01-2.828 0L12 14.828 9.121 17.707a2 2 0 01-2.828 0"
          />
        </svg>
      </button>
    </div>
  );
};

export default SearchBar;
