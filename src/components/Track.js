import './Track.css';

function Track(props){

    return(
        <div className='track'>
            <div className='track-info'>
                <h3 className='track-title'>
                    {props.title}
                    {props.isExplicit ? <p className='explicit'>[E]</p> : null}
                </h3>
                <p className='track-artist'>{props.artist} | {props.album}</p>
            </div>
            <div className='track-duration'>
                {props.duration}
            </div>
        </div>
    );
}

export default Track;