import {Link} from 'react-router-dom'
function NavBar(){
    return(
        <>
            <div className='nav'>
                <Link to="/">Home</Link>
                <Link to="/viewstudent">View</Link>
            </div>
        </>
    );

}
export default NavBar;