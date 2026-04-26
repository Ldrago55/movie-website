import { useEffect, useState } from "react"

const Card = (props) => {
    const [count, setCount] = useState(0);
    const [hasLiked, setHasLiked] = useState(false);

    useEffect(() => {
        console.log(`${props.title} has been liked: ${hasLiked}`);
    }, [hasLiked])

    return (
        <div className="flex justify-center m-2">
            <div className="border rounded-2xl p-2 px-5" onClick={() => {setCount(count + 1)}}>
                <h2 className="text-2xl text-blue-500 m-2 text-center">{props.title} <br /> {count}</h2>
                <button
                className="text-white p-2 bg-blue-400 hover:bg-blue-600 rounded-lg"
                onClick={() => {setHasLiked(!hasLiked)}}>
                    {/* jsx */}
                    {hasLiked ? "Dislike" : "Like"}
                </button>
            </div>
        </div>
    )
}

export default Card;