import { Link, NavLink } from 'react-router';
import Container from './Container';

export default function Navbar() {
  const links = (
    <>
      <li>
        <NavLink to='/'>Home</NavLink>
      </li>
      <li>
        <NavLink to='/products'>All Products</NavLink>
      </li>
      <li>
        <NavLink to='/my-products'>My Products</NavLink>
      </li>
      <li>
        <NavLink to='/my-bids'>My Bids</NavLink>
      </li>
      <li>
        <NavLink to='/create-product'>Create Product</NavLink>
      </li>
    </>
  );
  return (
    <header className='shadow-sm bg-white'>
      <Container>
        <nav className='navbar'>
          {/* Navbar Start */}
          <div className='navbar-start'>
            <div className='dropdown'>
              <div
                tabIndex={0}
                role='button'
                className='btn btn-ghost lg:hidden'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  className='h-5 w-5'
                  fill='none'
                  viewBox='0 0 24 24'
                  stroke='currentColor'>
                  {' '}
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth='2'
                    d='M4 6h16M4 12h8m-8 6h16'
                  />{' '}
                </svg>
              </div>
              <ul
                tabIndex='-1'
                className='menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow'>
                {links}
              </ul>
            </div>
            <Link to='/' className='text-2xl font-bold'>
              Smart
              <span className='bg-gradient-primary text-transparent bg-clip-text'>
                Deals
              </span>
            </Link>
          </div>
          {/* Navbar Center */}
          <div className='navbar-center hidden lg:flex'>
            <ul className='menu menu-horizontal px-1'>{links}</ul>
          </div>
          {/* Navbar end */}
          <div className='navbar-end gap-2'>
            <Link
              to='/auth/login'
              className='group px-6 py-2 text-sm font-medium  border border-purple-400 rounded-sm transition duration-300 hover:bg-gradient-primary hover:text-white '>
              <span className='bg-gradient-primary text-transparent bg-clip-text  group-hover:text-white group-hover:bg-none'>
                Login
              </span>
            </Link>
            <Link
              to='/auth/register'
              className='btn bg-gradient-primary text-white hover:scale-105 transition duration-300'>
              Register
            </Link>
          </div>
        </nav>
      </Container>
    </header>
  );
}
