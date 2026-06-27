import { Link } from 'react-router';

const Headers = () => {
    return (
        <div className='header-links'>
            {/* <a href='/'>Home</a> */} 
            {/* causes page reload, so we can use Link for SPA */}
            <Link to='/'>Home</Link>
            <Link to='/about'>About</Link>
        </div>
       
    )
}

export default Headers;