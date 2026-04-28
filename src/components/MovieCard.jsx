const MovieCard = ({movie: {title, overview, poster_path}}) => {
    return (
        <div className="card w-96">
            <figure>
                <img 
                    src={poster_path ? `https://image.tmdb.org/t/p/w200/${poster_path}` : 'https://placeholder.co/200x200'}
                    alt="movie-img"
                />
            </figure>
            <div className="card-body">
                <h2 className="card-title">{title}</h2>
                <p>{overview}</p>
            </div>
        </div>
    )
};

export default MovieCard;