'use client'

import Image from "next/image"
import './Product.css'
import { Tilt } from "react-tilt"
import getCookie from "@/app/utils/getCookie";
import { useState } from "react";
import TaskMarked from "../Forms/TaskMarked";

export default function Product({ id, name, price, imageSrc, rarity, type }) {
  const [isPurchased, setIsPurchased] = useState(false);
  const renderIcon = () => {
    switch (type) {
      case 'head':
        return <Image src={'/helmet1.png'} height={20} width={20} alt="" />;
      case 'face':
        return <Image src={'/mask.png'} height={20} width={20} alt="" />;
      case 'hands':
        return <Image src={'/wings.png'} height={20} width={20} alt="" />;
      case 'back':
        return <Image src={'/robe.png'} height={20} width={20} alt="" />;
      default:
        return null;
    }
  };

  const handleClick = () => {
    setTimeout(() => {
      window.location.reload()
    }, 2000);
    const purchaseData = {
      "USER_ID": getCookie("userId"),
      "PRODUCT_ID": 2424525,
    }
    fetch('http://localhost:80/API/BuyProduct.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(purchaseData),
    })
      .then(response => response.json())
      .then(data => {
        // Handle the JSON response here
        console.log(data);

        // Example: Display the purchase status
        console.log(data);
        setIsPurchased(true)
      })
      .catch(error => {
        console.error('Error:', error);
      });
  }

  return (
    <>
    {isPurchased && <TaskMarked title={'Purchased!'} message={'Thank you for your purchase!'}/>}
    <Tilt options={{ max: 25, scale: 1.0 }}>
      <div data-aos='fade-in' className="prod duration-200 relative h-[400px] min-w-[300px] bg-white rounded-[25px] overflow-hidden shadow-xl font-poppins cursor-pointer" onClick={handleClick}>
        <div className="absolute duration-300 w-full h-full -z-1 bg-gradient-to-tr from-[#d1f7c1] to-[#ecffe3] opacity-0" />
        <div className="title flex items-center justify-center absolute top-[34px] right-[23px] rounded-full bg-[rgb(82,224,19)] w-[180px] h-[30px]">
          <span className="text-[17px] text-white font-bold text-center scale-x-[1.1]">
            {name}
          </span>
        </div>
        <Image src={imageSrc} height={600} width={500} alt="" className="prodImg h-[356px] w-auto absolute top-[71px] left-[-100px]" />
        <span className="degree absolute bottom-[25px] right-[35px] text-sm text-[rgb(102,102,102)] text-center scale-x-[1.4] origin-right tracking-[3px] text-border-sm-white">
          {rarity}
        </span>
        <div className="priceBar absolute top-full  bg-[rgb(67,220,0)] opacity-[0.78] w-full h-[62px] z-[4] flex flex-row justify-between items-center px-6">
          <div className="h-4 w-4 cursor-pointer flex justify-center items-center">
            {renderIcon()}
          </div>
          <div className=" flex items-center flex-row ">
            <span className="mx-4 text-sm text-white leading-[5.703] text-center scale-x-[1.1]">{price}</span>
            <Image src={'/coin.png'} height={19} width={19} alt="" />
          </div>
        </div>

      </div>
    </Tilt>
    </>
  )
}
