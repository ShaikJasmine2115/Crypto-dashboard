const Sort = ({sortBy, setSortBy}) => {
    return (
        <div className='sort'>
            <label htmlFor='sort'>Sort by : </label>
            <select id='sort' value={sortBy} onChange={(e)=>setSortBy(e.target.value)}>
                <option value='market_cap_asc'>Market Cap (Low to High)</option>
                <option value='market_cap_desc'>Market Cap (High to Low)</option>
                <option value='price_asc'>Price (Low to High)</option>
                <option value='price_desc'>Price (High to Low)</option>
                <option value='change_asc'>24hr Change (Low to High)</option>
                <option value='change_desc'>24hr Change(High to Low)</option>
            </select>
        </div>
    )
}
export default Sort;