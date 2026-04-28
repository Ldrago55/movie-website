const MovieCard = ({movie: {title, overview}}) => {
    return (
        <div className="card w-96">
            <figure>
                <img src="https://placehold.co/300x300" alt="movie-img" />
            </figure>
            <div className="card-body">
                <h2 className="card-title">{title}</h2>
                <p>{overview}</p>
            </div>
        </div>
    )
};

export default MovieCard;