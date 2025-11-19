import React from 'react'
import Navbar from './Navbar'
import '../assets/css/Register.css'
const Register = () => {
  const handleGoogleSignIn = () => {
      signInWithPopup(auth, googleProvider)
        .then((result) => {
          console.log('Signed in user:', result.user)
        })
        .catch((error) => {
          console.error('Error:', error)
        })
    }
  return <>
    <Navbar/><br/>
    <h1 className='text-center text-primary'>Registration</h1>
    <div className='row w-100 justify-content-center center'>
    <div className='col-md-4 d-flex flex-column align-items-center justify-content-center'>
    <div className='w-100 mb-3 '> 
    <button onClick={handleGoogleSignIn} className='btn btn-outline-dark w-100'>
      <i className="bi bi-google me-2"></i> Sign in with Google
    </button>
  </div>
  </div>
      <div className='col-md-4'>
            <form method='POST'>
              <div className="form-floating mb-3">
                <input type="email" className="form-control" id="floatingInput" placeholder="name@example.com" />
                <label htmlFor="floatingInput">Email address</label>
              </div>
              <div className="form-floating mb-3">
                <input type="password" className="form-control" id="floatingPassword" placeholder="Password" />
                <label htmlFor="floatingPassword">Password</label>
              </div>
              <button type='submit' className='btn btn-outline-dark form-control'>Submit</button>
              </form>
    </div>
    </div>
  </>
}

export default Register