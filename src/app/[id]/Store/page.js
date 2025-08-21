'use client'

import Image from "next/image"
import Aos from "aos";
import 'aos/dist/aos.css';
import BtmNav from "@/app/components/BtmNav"
import { useEffect, useState } from "react";
import Motivation from "@/app/components/Dashboard/Motivation"
import Products from "@/app/components/Store/Products"
import Fuse from "fuse.js";
import Product from "@/app/components/Store/Product";
import getCookie from "@/app/utils/getCookie";

export default function Home() {
    useEffect(() => {
        Aos.init()
    }, [])

    const products = [
        {
            name: "Skin 1",
            price: 1000,
            imageSrc: '/helmet.png',
            rarity: 'rare',
            type: 'head'
        },
        {
            name: "Skin 2",
            price: 1000,
            imageSrc: '/helmet.png',
            rarity: 'Legendary',
            type: 'face'
        },
        {
            name: "Skin 3",
            price: 1000,
            imageSrc: '/helmet.png',
            rarity: 'Common',
            type: 'back'
        },
        {
            name: "Skin 4",
            price: 1000,
            imageSrc: '/helmet.png',
            rarity: 'Uncommon',
            type: 'hands'
        },
        {
            name: "Skin 5",
            price: 1000,
            imageSrc: '/helmet.png',
            rarity: 'Epic',
            type: 'face'
        },
        {
            name: "Skin 6",
            price: 1000,
            imageSrc: '/helmet.png',
            rarity: 'Uncommon',
            type: 'back'
        },

    ]

    useEffect(() => {
        const userId = getCookie('userId'); // Replace with the actual user ID

        fetch('http://localhost:80/API/GetStoreData.php', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ USER_ID: userId }),
        })
          .then(response => response.json())
          .then(data => {
            // Handle the JSON response here
            console.log(data);
        
            // Access products and items
            const products = data.products;
            const items = data.items;
        
            // Example: Display product names
            products.forEach(product => {
              console.log(`Product Name: ${product.NAME}`);
            });
        
            // Example: Display inventory item details with associated product info
            items.forEach(item => {
              console.log(`Inventory Item ID: ${item.ITEM_ID}`);
        
              // Access product details
              const product = item.product;
              console.log(`Product Name: ${product.PRODUCT_NAME}`);
            });
          })
          .catch(error => {
            console.error('Error:', error);
          });
        
    }, [])
    

    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);

    // Configuration for Fuse.js
    const fuseOptions = {
        keys: ['name', 'type'], // Specify the fields to search in
    };

    // Create a new instance of Fuse.js
    const fuse = new Fuse(products, fuseOptions);

    // Handle search input change
    const handleSearchChange = (e) => {
        const query = e.target.value;
        setSearchQuery(query);

        // Perform the search
        const results = fuse.search(query);
        setSearchResults(results.map((result) => result.item));
    };

    const sectionHeight = {height: searchResults.length > 0 ? '160vh' : '100vh'}

    return (
        <>
            <section className="min-h-[100vh] px-[8%] py-[8%] bg-gradient-to-tr from-[rgb(227,255,214)] to-[rgb(181,241,155)] font-poppins" style={sectionHeight}>
                <div className="absolute h-[44.05625%] scale-75 md:scale-100 origin-top-left flex flex-col items-start">
                    <div className="flex flex-row underline justify-between tracking-wider w-full scale-x-[1.1] origin-left">
                        <span className="text-poppins text-[15.55px] text-[#565656] font-light">Skins</span>
                        <span className="text-poppins text-[15.55px] text-[#565656] font-light">Skins</span>
                        <span className="text-poppins text-[15.55px] text-[#565656] font-light">Skins</span>
                    </div>
                    <span className="text-[24.53px] tracking-widest text-customGreen mt-[36px] mb-[49px] scale-x-[1.3] origin-left">New Releases</span>
                    <div className="w-[233.75px] grid grid-cols-2 gap-[34px]">
                        <div className="h-[100px] w-[100px] rounded-[10px] bg-[rgb(172,192,162)]" />
                        <div className=" h-[100px] w-[100px] rounded-[10px] bg-[rgb(172,192,162)]" />
                        <div className=" h-[100px] w-[100px] rounded-[10px] bg-[rgb(172,192,162)]" />
                    </div>
                </div>
                <div className="h-[82.37%] w-[75%] md:w-[52.38%] absolute right-0 top-0 origin-bottom-right scale-75 md:scale-100">
                    <div className="h-[90%] w-[87%] absolute right-0 top-0">
                        <Image src={'/helmet_store.png'} height={1300} width={800} alt="" className="absolute right-0 top-0 h-auto w-[1300px] max-w-[none] origin-top-right scale-75  md:scale-100" />
                        <div className="absolute left-0 top-[70%] w-[40%] text-[#565656] scale-x-[1.1]">
                            <span className="block font-normal tracking-widest text-[23px] ">New:</span>
                            <span className="text-[36px] tracking-[3px] font-bold">Netherite Helmet</span>
                        </div>
                    </div>
                    <div className="flex items-center justify-between min-w-[400px] w-[87%] h-[50px] absolute bottom-0 left-[-70%] sm:left-[-40%] md:left-0 bg-[rgba(103,103,103,0.102)] opacity-[0.98] border-[1.87px] border-[rgb(86,86,86)] border-solid rounded-full">
                        <input type="text" placeholder="Search any item . . ." value={searchQuery} className="mx-[30px] bg-transparent h-full w-full outline-none text-[21px] text-[rgb(86,86,86)] leading-[3.802] text-left px-8 scale-x-[1.1]" onChange={handleSearchChange} />
                        <Image src={'/shines.png'} height={30} width={30} alt="" className="mx-[14px] cursor-pointer" />
                    </div>
                </div>
{                searchResults.length > 0 && <div className="absolute bottom-[-450px] left-0 w-full h-[450px] flex flex-row items-center justify-start overflow-x-auto bg-black/20 gap-5">
                    {searchResults.map((product) => (
                        <Product
                            key={product.name}
                            name={product.name}
                            price={product.price}
                            imageSrc={product.imageSrc}
                            rarity={product.rarity}
                            type={product.type}
                        />
                    ))}
                </div>}
            </section>
            <section className="relative font-poppins h-[300px] md:h-[530px] bg-gradient-to-br from-[rgb(227,255,214)] to-[rgb(181,241,155)] overflow-hidden">
                <div className="absolute top-[10%] right-[10%] font-poppins flex justify-end items-end flex-col w-[43%]">
                    <div className="text-[20px] md:text-[53px] text-[rgb(84,84,84)] text-right scale-x-[1.2] origin-right tracking-wider font-bold mb-[37px]">
                        Secret Chest
                    </div>
                    <div className="w-[87%] text-[10px] md:text-[18px] text-right hyphens-auto mb-[24px]">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis.
                    </div>
                    <div className="flex w-[300px] items-center justify-between mb-[39px] scale-50 origin-right md:scale-100">
                        <div className="flex w-[30%] justify-between items-center">
                            <span className="text-[24px] text-[rgb(100,226,44)] font-semibold scale-x-[1.1] tracking-[4px] text-center">200</span>
                            <Image src={'/coin.png'} height={29} width={29} alt="" />
                        </div>
                        <div className="flex items-center w-fit justify-center bg-[rgb(100,226,44)] h-[42px] rounded-full px-[42px] py-[11px] text-xl text-[rgb(255,254,254)] font-bold scale-x-[1.1] cursor-pointer hover:tracking-widest duration-500">
                            Buy Now!
                        </div>

                    </div>
                    <div className="grid grid-cols-4 gap-6 origin-top-right scale-50 sm:scale-75 md:scale-100 w-[500px] h-[10%]">
                        <div className="bg-[rgb(83,83,83)] opacity-[0.678] w-[120px] h-[120px] rounded-[14px]" />
                        <div className="bg-[rgb(83,83,83)] opacity-[0.678] w-[120px] h-[120px] rounded-[14px]" />
                        <div className="bg-[rgb(83,83,83)] opacity-[0.678] w-[120px] h-[120px] rounded-[14px]" />
                        <div className="bg-[rgb(83,83,83)] opacity-[0.678] w-[120px] h-[120px] rounded-[14px]" />

                    </div>
                </div>
                <Image src={'/secretChest.png'} height={486} width={472} alt="secret chest" className="absolute top-[26px] left-0 w-[36%] h-auto" unoptimized />

            </section>

            < Products products={products} />

            <Motivation />
            <BtmNav />
        </>

    )

}

/*

            <section className="w-full h-[80vh] bg-[url('/storebg.png')] bg-cover bg-center flex items-center justify-center">
                <div className="flex items-center justify-center flex-col md:scale-[1.25] lg:[1.4]">
                    <h1 className="text-[50px] text-bold text-black text-stroke ">Store</h1>
                    <SearchBar />
                </div>
            </section>
            <section>
                <div className="w-full h-[100px] flex items-center justify-center" >
                    <button className="relative overflow-hidden font-poppins font-normal  border border-customGreen text-customGreen hover:bg-customGreen hover:text-white py-2 px-4 rounded-full transition duration-300 text-bold text-poppins m-5">
                        Store
                    </button>
                    <button className="relative overflow-hidden font-poppins font-normal  border border-customGreen text-customGreen hover:bg-customGreen hover:text-white py-2 px-4 rounded-full transition duration-300 text-bold text-poppins m-5">
                        Inventory
                    </button>
                </div>
                <div className="auto-grid">
                    <Product />
                    <Product />
                    <Product />
                    <Product />
                </div>
            </section>
*/