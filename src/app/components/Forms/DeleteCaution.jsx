import React from 'react'

export default function DeleteCaution({id, name, onDelete, onCanceled}) {
  return (
    <div className=' w-full h-[100vh] bg-white/60 fixed z-[100000] items-center flex justify-center top-0 left-0'>
        <div className='w-[250px] md:w-[450px] text-center items-center justify-center flex-col flex gap-4'>
            <span className=' text-[10vw] text-red-600 font-poppins font-bold'>Delete?</span>
            <br />
            <p className=' text-lg font-poppins'>
                This item ' {name} ' will be entirely deleted... 
            </p>
            <button
            className=" w-[146.432px] h-[35.36px] bg-red-600 rounded-[18px] text-white flex justify-center items-center text-[16.64px] font-poppins font-black"
            onClick={() => onDelete(id)}>
            Delete
          </button>
          <button
            className="w-[146.432px] h-[35.36px] rounded-[18px] text-black flex justify-center items-center text-[16.64px] font-poppins font-black"
            onClick={onCanceled}>
            Cancel
          </button>
        </div>

    </div>
  )
}
