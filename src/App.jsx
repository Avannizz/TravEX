import React,{useState} from 'react';
import Header from './components/Header';
import Features from './components/Features';
import Results from './components/Results';
import './index.css';

const UNSPLASH_API_KEY = 'GZootvcVmuQ_r-Q759J89zCgq1Sv8hCTEnWH37pwJ2I';
const OPENWEATHERMAP_API_KEY = '5dde98875828a6dd67d05b1a00542dfb';



function App(){
    const [results,setResults] = useState(null);
    const [isLoading,setIsLoading] = useState(false);
    const [error,setError] = useState(null);
    const [showFeatures,setShowFeatures] = useState(true);
    const [isExiting,setIsExiting] = useState(false);

    const fetchAndSetData = async(query)=>{
            setIsLoading(true);
            setResults(null);
            setError(null);
            try{
            const [weatherResponse,photosResponse] = await Promise.all([
                fetch(`https://api.openweathermap.org/data/2.5/weather?q=${query}&appid=${OPENWEATHERMAP_API_KEY}&units=metric`),
                fetch(`https://api.unsplash.com/search/photos?query=${query}&per_page=9&client_id=${UNSPLASH_API_KEY}`)
            ]);

            if(!weatherResponse.ok || !photosResponse.ok){
                throw new Error('Location not found or API error');
            }

            const weatherData = await weatherResponse.json();
            const photosData = await photosResponse.json();

            setResults({weather:weatherData,photos:photosData.results});

            }
            catch (err){
                setError(err.message);
            }
            finally{
                setIsLoading(false);
            }
    };

    const handleSearch = (query)=>{
        if(results){
            setIsExiting(true);
            setTimeout(()=>{
                setIsExiting(false);
                fetchAndSetData(query);
            },500);
        }
        else{
            setShowFeatures(false);
            setTimeout(()=>{
                fetchAndSetData(query);
            },500);
        }
    };
    
    return(
        <div className='app-container'>
            <Header onSearch={handleSearch}/>
            <main className='main-content'>
                {isLoading && <p className='status-message'>Loading...</p> }
                {error &&<p className='status-message'>{error}</p>}
                {results && <Results weather={results.weather} photos={results.photos} isExiting={isExiting} />}
                <div id="intro-section" className={`intro-section ${!showFeatures ? 'hidden' : ''}`}>
                    <Features />
                </div>
            </main>
            
        </div>
    );
}

export default App;