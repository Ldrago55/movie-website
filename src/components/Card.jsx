const Card = (props) => {
    return (
        <div className="flex flex-wrap justify-center">
            <h2 className="text-2xl text-blue-500 p-4 m-2 border rounded-2xl">{props.title}</h2>
        </div>
    )
}

export default Card;