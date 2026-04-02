import axios from "axios";
import { useEffect, useState } from "react";

const Jokes = () => {
    const [jokes, setJokes] = useState<any[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            axios.get("/api/jokes")
                .then((res) => {
                    setJokes(res.data);
                })
                .catch((err) => {
                    console.log("Error message : ", err);
                })
        }

        fetchData();
    }, [])

    return (

        <>
            <div className="h-screen grid place-content-center items-center">
                <h1 className="text-xl font-bold">Jokes of the day...</h1>
                <p>JOKES : {jokes.length}</p>
                {jokes && jokes.length > 0 ? (
                    jokes.map((el, idx) => (
                        <div key={el.id || idx} className="mt-4 border p-2 rounded">
                            <h2 className="font-bold">{el.title}</h2>
                            <p>{el.content}</p>
                        </div>
                    ))
                ) : (
                    <p className="text-gray-500">Waiting for jokes to load...</p>
                )}
            </div>
        </>
    )
}

export default Jokes;