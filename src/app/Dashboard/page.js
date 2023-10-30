import Lobby from "../components/Dashboard/Lobby/Lobby"
import Tasks from "../components/Dashboard/Tasks/Tasks"
import Image from "next/image"

export default function Home() {
    return (
        <>
            <section className=" h-full w-full">
                <Lobby />
            </section>
            <section className="h-fit">
                <Tasks />
            </section>
        </>

    )

}
