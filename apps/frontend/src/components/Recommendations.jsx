function Recommendations({
    songs
}) {

    return (

        <div className="card">

            <h3>
                Recomendações
            </h3>

            {songs.map(song => (

                <div
                    key={song.spotifyId}
                    className="song"
                >

                    <strong>
                        {song.track}
                    </strong>

                    <div>
                        {song.artist}
                    </div>

                    <div>
                        Score:
                        {' '}
                        {song.score.toFixed(4)}
                    </div>

                </div>

            ))}

        </div>

    )

}

export default Recommendations