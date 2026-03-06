import CustomHeader from './shared/components/CustomHeader'
import SearchBar from './shared/components/SearchBar'
import PreviousSearches from './shared/components/PreviousSearches'
import GifList from './shared/components/GifList'
import useGifs from './counter/hooks/useGifs'

const GifsApp = () => {

  const {gifs, previousTerms, handleTermClicked, handleSearch} = useGifs()

  return (
    <>
        <CustomHeader 
            title="Buscador de Gifs"
            description='Descubre y comprate el gif perfecto'
        />

       <SearchBar placeholder='Busca lo que quieras' onQuery={handleSearch}/>

        <PreviousSearches searches={previousTerms} onLabelClicked={handleTermClicked}/>

       <GifList gifs={gifs}/>
    </>
  )
}

export default GifsApp
