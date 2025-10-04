import React,{useState} from 'react';
import './Header.css';


const Header = ({onSearch}) => {
    const [searchItem,setSearchItem]  = useState('');
    const handleSearch = (event)=>{
        event.preventDefault();
        if(searchItem){
            onSearch(searchItem);
        }
        console.log("Search Item: ",searchItem);
    }

    return(
        <>
            <header className='header'>
                <div className='header-left'>
                    <h1>TravEX</h1>
                </div>
                <div className='header-center'>
                    <form onSubmit={handleSearch} className='search-form'>
                        <input
                            type = 'text'
                            placeholder='Type the city name!'
                            value = {searchItem}
                            className='search-input'
                            onChange={(e)=>setSearchItem(e.target.value)}
                        />
                        <button type='submit' className='search-button'>
                            <svg xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 0 24 24" width="24" focusable="false">
                                <path d="m20.87 20.17-5.59-5.59C16.35 13.35 17 11.75 17 10c0-3.87-3.13-7-7-7s-7 3.13-7 7 3.13 7 7 7c1.75 0 3.35-.65 4.58-1.71l5.59 5.59zM10 16c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6z"></path>
                            </svg>
                        </button>
                    </form>
                </div>
                <div className='header-right'>
                    <div className='profile-icon'></div>
                </div>
                
            </header>
        </>
    );
}

export default Header;
