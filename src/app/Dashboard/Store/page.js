import Image from "next/image"
import SearchBar from "@/app/components/searchBar"
import Product from "@/app/components/Store/Product"
import BtmNav from "@/app/components/BtmNav"

export default function Home() {
    return (
        <>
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
            <BtmNav />
        </>

    )

}
