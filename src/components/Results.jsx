import React,{useState,useEffect} from 'react';
import './Results.css';


const Results = ({weather,photos,isExiting})=>{
    const [isVisible,setIsVisible] = useState(false);

    useEffect(()=>{
        const timer = setTimeout(()=>{
            setIsVisible(true);
        },100)
        return() => clearTimeout(timer);
    },[])
    const animationClass = isExiting?'exiting':isVisible?'visible':'';
    return(
        <section className={`results-section ${animationClass}`}>
            <div className='weather-card'>
                <h2>Weather in {weather.name}</h2>
                <p className='temp'>{Math.round(weather.main.temp)}°C</p>
                <p className='description'>{weather.weather[0].description}</p>
            </div>
            <div className = 'photo-gallery'>
                {photos.map(photo=>(
                    <img key={photo.id} src={photo.urls.small} alt={photo.alt_description} />
                ))}
            </div>
        </section>
    );
}

export default Results;