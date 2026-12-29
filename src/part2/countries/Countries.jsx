import { useState, useEffect } from "react"
import countryService from '../../services/country'
import Find from "./Find"
import Nation from "./Nation"

const Country = () => {
  const [countries, setCountries] = useState([])
  const [search, setSearch] = useState('')
  const [selectedCountry, setSelectedCountry] = useState(null)
 

  useEffect(() => {
    countryService
      .getAll()
      .then(initialCountries => {
        setCountries(initialCountries)
      })
  }, [])

  
  const handleSearchChange = (event) => {
    setSearch(event.target.value)
    setSelectedCountry(null)
  }
  
  const countriesToShow = countries.filter(country =>
    country.name.common.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="country">
      <Find
        value={search}
        onChange={handleSearchChange} 
      />

      {countriesToShow.length > 10 ? (
        <p>Too many matches, specify another filter</p>
      ) : countriesToShow.length > 1 && selectedCountry === null ? (
        countriesToShow.map(country => (
          <p key={country.cca3}>
            {country.name.common} 
            <button className="showBtn" 
              onClick={() => setSelectedCountry(country)}
            >
              show
            </button>
          </p>
        ))
      ) : countriesToShow.length === 1 ? (
        <Nation
          name={countriesToShow[0].name.common}
          capital={countriesToShow[0].capital}
          area={countriesToShow[0].area}
          languages={countriesToShow[0].languages || {}}
          flag={countriesToShow[0].flags.png}
        />
      ) : search !== '' && selectedCountry === null ? (
        <p>No country found</p>
      ) : null}

      {selectedCountry && (
        <Nation
          name={selectedCountry.name.common}
          capital={selectedCountry.capital}
          area={selectedCountry.area}
          languages={selectedCountry.languages || {}}
          flag={selectedCountry.flags.png}
        />
      )}
    </div>
  )
}

export default Country