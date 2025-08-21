import Image from "next/image"
import { useState, useEffect } from "react";

export default function ProjectForm({ projectData, onSubmit }) {
    const [formData, setFormData] = useState({
        title: projectData?.title || '',
        description: projectData?.description || '',
        color: projectData?.color || '#000000',
        DueDate: projectData?.DueDate || '',
        steps: projectData?.steps || ['', '', '', ''],
        members: projectData?.members || ['', '', ''],
    });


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
    useEffect(() => {
        setFormData((prevData) => ({
            ...prevData,
            ...projectData,
        }));
    }, [projectData]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleStepChange = (index, value) => {
        const newSteps = [...formData.steps];
        newSteps[index] = value;
        setFormData((prevData) => ({
            ...prevData,
            steps: newSteps,
        }));
    };


    const handleDueDateChange = (e) => {
        const newDueDate = e.target.value;
        setFormData((prevData) => ({
            ...prevData,
            DueDate: newDueDate,
        }));
    };

    const handleMembersChange = (index, value) => {
        const newMembers = [...formData.members];
        newMembers[index] = value;
        setFormData((prevData) => ({
            ...prevData,
            members: newMembers,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Placeholder for handling steps and members data
        const stepsData = formData.steps.map((step, index) => ({
            content: step,
            isDone: false,
        }));
        const membersData = formData.members;
        // Final form data structure
        const finalFormData = {
            title: formData.title,
            description: formData.description,
            color: formData.color,
            DueDate: formData.DueDate,
            steps: stepsData,
            members: membersData,
        };
        const finalObject = {
            ...finalFormData,
            formdt
          }
        console.log(finalObject);
        onSubmit && onSubmit(finalObject);
    };
    return (
        <div className=" fixed bg-white top-0 left-0 w-full h-full z-[10000] flex items-center justify-center">
            <div className="relative -translate-y-5 min-w-[50%] max-w-[600px] mx-auto bg-white rounded-3xl shadow-lg text-poppins overflow-clip px-[24px] py-[16px] min-h-[80vh] h-fit" style={{ fontFamily: 'Poppins' }} data-aos='fade-in'>
                <div className="z-1">
                    <div className="relative flex items-center justify-between w-full">
                        <input className="text-[22px] font-black text-poppins text-border-md-white pb-[10.4px] flex-row outline-none focus:bg-slate-200 duration-300"
                            style={{ color: formData.color }}
                            name="title"
                            placeholder="Title..."
                            value={formData.title}
                            onChange={handleInputChange}
                            autoComplete="off">
                        </input>
                        <div className="h-[20px] w-[20px] flex items-center justify-center cursor-pointer">
                            <Image src={'/choices.png'} className="w-[4.16px] h-[16.22px]" height={16} width={4} alt="choices" />
                        </div>
                    </div>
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
                    <p className="text-poppins text-border-sm-white font-normal text-[14pt] mb-4">Steps</p>
                    <div className="steps-auto-grid relative min-w-full h-[80px] overflow-hidden">
                        {formData.steps.map((step, index) => (
                            <div key={index} className="cursor-pointer step text-border-sm-white text-ellipsis h-[32px] flex flex-row justify-start items-start relative">
                                <div className="h-[14px] w-[14px] dot rounded-full mr-3 relative flex items-center justify-center p-0" style={{ background: formData.color }}>
                                    <div className="h-[10px] w-[10px] rounded-full bg-white" />
                                </div>
                                <input
                                    type="text"
                                    name="step"
                                    value={step}
                                    onChange={(e) => handleStepChange(index, e.target.value)}
                                    className="font-normal text-[14px] outline-none focus:bg-slate-200 duration-300"
                                    placeholder="Add Step ..."
                                    autoComplete="off"
                                />
                            </div>
                        ))}
                        <div className=" w-full h-[20px] bg-gradient-to-t from-white to-transparent absolute top-[60px]" />
                    </div>
                    <p className="text-poppins text-border-sm-white font-normal text-[14pt] mb-4">Project Members</p>
                    <div className="w-full h-[40px] flex items-center justify-between flex-row">
                        {formData.members.map((member, index) => (
                            <input
                                key={index}
                                type="email"
                                name={`member-${index}`}
                                value={member}
                                onChange={(e) => handleMembersChange(index, e.target.value)}
                                className="outline-none focus:bg-slate-200 duration-300"
                                placeholder={`Add Member ${index + 1} +`}
                                autoComplete="off"
                            />
                        ))}

                    </div>
                    <p className="text-poppins text-border-sm-white font-normal text-[14pt] mb-4">Choose a color</p>
                    <input type="color"
                        name="color"
                        className="border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"
                        placeholder="Choose Color"
                        value={formData.color}
                        onChange={handleInputChange}
                        autoComplete="off"
                    />
                    <div className="w-full h-[40px] flex items-center justify-between flex-col">
                        <div className="relative w-full h-[20px] my-6 flex flex-row-reverse items-center justify-end">
                            <div className="flex items-center justify-center max-w-fit h-auto text-[14px]">
                                <p className="font-bold mx-2" style={{ color: formData.color }}>Due Date</p>
                                <input
                                    type="date"
                                    name="DueDate"
                                    value={formData.DueDate}
                                    onChange={handleInputChange}
                                    className="p-2 rounded-full flex items-center justify-center border-black border"
                                    min={new Date().toISOString().split('T')[0]}
                                    autoComplete="off"
                                >
                                </input>
                            </div>
                        </div>
                        <button type="submit" onClick={handleSubmit}>Save</button>

                    </div>

                </div>
            </div>
        </div>
    )
}
