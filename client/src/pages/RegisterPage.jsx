import { useState } from 'react';
import { useNavigate } from 'react-router';
import Container from '../components/Container';
import { useAuth } from '../contexts/AuthContext';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [photo, setPhoto] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { googleLoginIn, setIsLoading } = useAuth();

  const navigate = useNavigate();

  function handleRegister(e) {
    e.preventDefault();
  }

  function handleGoogleLoginIn() {
    googleLoginIn()
      .then(result => {
        setIsLoading(false);
        navigate('/');
      })
      .catch(error => {
        console.log(error.code);
        console.log(error.message);
      });
  }
  return (
    <section className='h-full flex items-center justify-center'>
      <Container>
        <div className='card bg-base-100 max-w-lg sm:w-md shrink-0 shadow-2xl'>
          <div className='card-body'>
            <form onSubmit={handleRegister}>
              <fieldset className='fieldset'>
                {/* Name */}
                <label htmlFor='name' className='label'>
                  Name
                </label>
                <input
                  id='name'
                  type='text'
                  className='input w-full'
                  placeholder='Name'
                  value={name}
                  onChange={e => setName(e.target.value)}
                  required
                />
                {/* PhotoUrl */}
                <label htmlFor='photo' className='label'>
                  PhotoURL
                </label>
                <input
                  id='photo'
                  type='text'
                  className='input w-full'
                  placeholder='PhotoURL'
                  value={photo}
                  onChange={e => setPhoto(e.target.value)}
                  required
                />
                {/* Email */}
                <label htmlFor='email' className='label'>
                  Email
                </label>
                <input
                  id='email'
                  type='email'
                  className='input w-full'
                  placeholder='Email'
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />
                {/* Password */}
                <label htmlFor='password' className='label'>
                  Password
                </label>
                <input
                  id='password'
                  type='password'
                  className='input w-full'
                  placeholder='Password'
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                />

                <button className='btn bg-gradient-primary text-white mt-4'>
                  Register
                </button>
              </fieldset>
            </form>
            <div className='divider'>OR</div>
            <button
              onClick={handleGoogleLoginIn}
              className='btn bg-white text-black border-[#e5e5e5]'>
              <svg
                aria-label='Google logo'
                width='16'
                height='16'
                xmlns='http://www.w3.org/2000/svg'
                viewBox='0 0 512 512'>
                <g>
                  <path d='m0 0H512V512H0' fill='#fff'></path>
                  <path
                    fill='#34a853'
                    d='M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341'></path>
                  <path
                    fill='#4285f4'
                    d='m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57'></path>
                  <path
                    fill='#fbbc02'
                    d='m90 341a208 200 0 010-171l63 49q-12 37 0 73'></path>
                  <path
                    fill='#ea4335'
                    d='m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55'></path>
                </g>
              </svg>
              Login with Google
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
