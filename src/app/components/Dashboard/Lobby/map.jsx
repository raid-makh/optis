import Image from "next/image"


export default function Map({ xp, lvl }) {


    return (
        <div className="w-full h-full flex items-center justify-center flex-col relative bg-white island">
            <div className="relative text-lg font-bold flex flex-col items-center justify-center">
                <h1>1/5</h1>
                <h1>Default Island</h1>
            </div>
            <div className=" w-[40%] h-9 bg-slate-300 shadow-md rounded-[50px] relative ">
                <div className="absolute top-1 left-2 opacity-50 bg-gradient-to-r from-slate-200 to-transparent h-5 w-5 rounded-full"></div>
                <div className={'h-full rounded-[50px] bg-gradient-to-br from-customGreen to-green-600'} style={{
                    width: ((xp % 20) * 5) + '%',
                    border: '#000 solid 2px',
                }}></div>
            </div>
            <Image src={'/island-low-poly.jpg'} width={800} height={800} alt="map" className="h-[300px] w-[auto] sm:h-[400px]  md:h-[600px]" />
        </div>
    )
}
