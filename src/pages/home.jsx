import Cards from '../components/Cards';
import Limit from '../components/Limit';
import FilterInput from '../components/FilterInput';
import Sort from '../components/Sort';
import LoaderIcon from '../components/Loader-icon';

const HomePage = ({coins,limit, setLimit, filter, setFilter, sortBy, setSortBy, loading, error}) => {
    const filteredCoins = coins.filter((coin)=> {
        return coin.name.toLowerCase().includes(filter.toLowerCase()) || coin.symbol.toLowerCase().includes(filter.toLowerCase());
      }).slice()
      .sort((a,b)=> {
        switch(sortBy){
          case 'market_cap_asc':
            return a.market_cap - b.market_cap;
          case 'market_cap_desc':
            return b.market_cap - a.market_cap;
          case 'price_asc':
            return a.current_price - b.current_price;
          case 'price_desc':
            return b.current_price - a.current_price;
          case 'change_asc':
            return a.price_change_percentage_24h - b.price_change_percentage_24h;
          case 'change_desc':
            return b.price_change_percentage_24h - a.price_change_percentage_24h;
        }
      })
    return (
        <div>
      <h1>Crypto Dashboard</h1>
      {/* {loading ? <p>Loading...</p> : null} */}
      {loading && <LoaderIcon color='white' size='100' />}
      {error && <div className='error'>{error}</div>}

      <div className='controls'>
        <FilterInput filter={filter} setFilter={setFilter} />
        <Sort sortBy={sortBy} setSortBy={setSortBy} />
        <Limit limit={limit} setLimit={setLimit} />               
      </div>

      {!loading && !error && (
        <main className='grid'>
          {filteredCoins.length > 0 ? filteredCoins.map((coin)=>(
            <Cards key={coin.id} coin={coin} />
          )) : <p>No coins found</p>}
        </main>
      )}
    </div>
    )
}

export default HomePage;