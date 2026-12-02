
import searchIcon from '../assets/search.png'


const Search = ({searchTerm, setSearchTerm}) => {

  return (
    <div className="search">
        <div>
            <img src={searchIcon} alt="search" />

            <input type="text"
                   id="search"
                   name="search"
                   placeholder="Search your movies here!"
                   value={searchTerm}
                   onChange={(event) => setSearchTerm(event.target.value)}
            />
        </div>
    </div>
  )
}

export default Search