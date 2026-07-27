import { useState } from "react";
import "./SearchBar.css";
import { FaSearch } from "react-icons/fa";
function SearchBar({ onSearch }) {
    const [city, setCity] = useState("");
    function HandleSearch() {
        console.log("Button Clicked");
        console.log(city);
        onSearch(city);
    }
    return (
        <>
            <div className="SearchBar">
                <input
                    type="text"
                    placeholder="Enter city..."
                    value={city}
                    onChange={(event) => setCity(event.target.value)}
                    onKeyDown={(event) => {
                        if (event.key === "Enter") {
                            HandleSearch();
                        }
                    }}
                />

                <button onClick={HandleSearch}><FaSearch /> Search</button>
            </div>


        </>
    );

}

export default SearchBar;