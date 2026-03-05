import { useState } from "react"


const Header = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleHandler = () => setIsOpen((prev) => !prev);
    return (
        <div className="flex justify-between px-2 py-1  items-baseline shadow-2xl   bg-gray-50 border-b-gray-200 rounded-2xl ">
            <h1 className="font-extrabold text-xl ">
                Moody Player
            </h1>

            <button
                onClick={toggleHandler}
                className="text-2xl"
            >
                ➕
            </button>


            {isOpen && (
                <div className="absolute w-screen h-screen z-30 bg-black top-0 right-0 flex flex-col  gap-4 pt-5 ">

                    <button
                        onClick={toggleHandler}
                        className="text-2xl text-red-400 font-bold text-center"
                    >
                        close   ❌
                    </button>

                    <div className="text-white text-2xl font-light  flex flex-col w-full items-center">
                        <p>Settings</p>
                        <p>Favourites</p>
                        <p>Home</p>
                        <p>About us</p>
                        <p>Logout</p>
                    </div>
                </div>
            )}
        </div >
    )
}

export default Header
