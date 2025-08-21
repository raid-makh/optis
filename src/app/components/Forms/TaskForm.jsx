import Image from "next/image"
import { useState, useEffect } from "react";
export default function TaskForm({ taskData, onSubmit }) {

  const [formdt,setupformdt] = useState(()=>{
    const temp =new FormData()
    return temp;
  });
  const handleChangeimg = (e)=>{

    const file = e.target.files[0];
    if(['image/jpeg','image/png'].includes(file.type))
    {
      const formTemp=new FormData();
      formTemp.append("file",file);
      setupformdt(formTemp);
    }
    else{
      console.log("type of file does not accepted");
    }
     }
 
  const [formData, setFormData] = useState({
    id: taskData?.id || '',
    title: taskData?.title || '',
    description: taskData?.description || '',
    color: taskData?.color || '#000000',
    difficulty: taskData?.difficulty || 'Easy',
    strikes: taskData?.strikes || 0,
  });
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    console.log(value);
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Final form data structure
    const finalFormData = {
      id: formData.id,
      title: formData.title,
      description: formData.description,
      color: formData.color,
      difficulty: formData.difficulty,
      strikes: formData.strikes,
    };
    console.log(finalFormData);
    const finalObject = {
      ...finalFormData,
      formdt
    }
    console.log(finalObject);
    onSubmit && onSubmit(finalObject);
  };


  return (
    <div className=" fixed bg-white top-0 left-0 w-full h-full z-[10000] flex items-center justify-center">
      <div className="relative -translate-y-5 min-w-[50%] max-w-[600px] mx-auto bg-white rounded-3xl shadow-lg text-poppins overflow-clip px-[24px] py-[16px] min-h-[40vh] h-fit" style={{ fontFamily: 'Poppins' }} data-aos='fade-in'>
        <div className="z-1">
          <div className="relative flex items-center justify-between w-full">
            <input className="text-[22px] font-black text-poppins text-border-md-white pb-[10.4px] flex-row outline-none focus:bg-slate-200 duration-300"
              style={{ color: formData.color }}
              name="title"
              placeholder="Title..."
              value={formData.title}
              onChange={handleInputChange}
              autoComplete="off"
            ></input>
            <div className="h-[20px] w-[20px] flex items-center justify-center cursor-pointer relative" >
              <Image src={'/choices.png'} className="w-[4.16px] h-[16.22px]" height={16} width={4} alt="choices" />
            </div>
          </div>
          <div className="relative flex items-start justify-between flex-row-reverse w-full h-[60%]">
            <div className="flex flex-row-reverse w-full h-[121px] justify-between items-start relative mb-5">
              <input
                type="file"
                name="img"
                className="z-10 h-[121px] w-auto border border-gray-300 p-2 rounded-md bg-white text-gray-700 focus:outline-none focus:border-customGreen"
                width={140}
                height={121}
                alt=""
                onChange={handleChangeimg}
                autoComplete="off" />
              <textarea
                name="description"
                className="text-poppins outline-none focus:bg-slate-200 duration-300 resize-none p-1 break-all hyphens-manual text-border-sm-white font-normal text-[14pt] h-[121px] w-[60%]"
                placeholder="description ..."
                value={formData.description}
                onChange={handleInputChange}
                autoComplete="off">
              </textarea>
            </div>
          </div>
        </div>
        <div className="w-full flex flex-row justify-between items-center">

          <select name="difficulty" id="" onChange={handleInputChange}>
            <option value="Trivial">Trivial</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
          <div className="flex gap-2">
            <p className="text-poppins text-border-sm-white font-normal text-[14pt] mb-4">Choose a color</p>
            <input type="color"
              name="color"
              className="border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"
              placeholder="Choose Color"
              value={formData.color}
              onChange={handleInputChange}
              autoComplete="off"
            />
          </div>
        </div>
        <div className="flex justify-between items-center p-0 absolute bottom-0 w-[90%]">

          <div className="w-[146.432px] h-[35.36px] rounded-[18px] text-white flex justify-center items-center text-[16.64px] font-poppins font-black" style={{ background: formData.color }}>
            <Image className="mr-[10%]" src={'/strike.png'} width={15} height={23} alt="" unoptimized />
            <p>
              {formData.strikes} Days
            </p>
          </div>
          <button
            className="w-[146.432px] h-[35.36px] bg-customGreen rounded-[18px] text-white flex justify-center items-center text-[16.64px] font-poppins font-black"
            onClick={handleSubmit}>
            Save
          </button>
        </div>
      </div>

    </div>
  )
}
