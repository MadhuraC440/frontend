import React, { useState, useEffect } from 'react'
import { auth} from '../authentication/firebase'
import { RecaptchaVerifier,signInWithPhoneNumber } from 'firebase/auth'

const PhoneSignIn = () => {
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [confirmationResult, setConfirmationResult] = useState(null)

  useEffect(() => {
    // Initialize reCAPTCHA verifier
    if (!window.recaptchaVerifier) {
      try {
        window.recaptchaVerifier = new RecaptchaVerifier(auth,
          'recaptcha-container',
          {
            size: 'invisible', // or 'normal' if you want to see the box
            callback: (response) => {
              console.log('reCAPTCHA verified successfully.')
            },
          },
        )
        window.recaptchaVerifier.render()
      } catch (error) {
        console.error('Error initializing reCAPTCHA:', error)
      }
    }
  }, [])

  const sendOtp = async () => {
    if (!phone.startsWith('+')) {
      alert('Please enter phone number with country code, e.g., +91XXXXXXXXXX')
      return
    }

    try {
      const appVerifier = window.recaptchaVerifier
      const result = await signInWithPhoneNumber(auth, phone, appVerifier)
      setConfirmationResult(result)
      alert('OTP sent successfully!')
    } catch (error) {
      console.error('Error sending OTP:', error)
      alert(error.message)
    }
  }

  const verifyOtp = async () => {
    if (!confirmationResult) return alert('Please send OTP first.')

    try {
      const result = await confirmationResult.confirm(otp)
      console.log('User signed in:', result.user)
      alert('Phone number verified and user signed in successfully!')
    } catch (error) {
      console.error('OTP verification failed:', error)
      alert('Invalid OTP, please try again.')
    }
  }

  return (
    <div className='container mt-5'>
      <h3 className='text-center mb-4'>📱 Phone Sign-In</h3>

      <div className='mb-3'>
        <label className='form-label'>Phone Number</label>
        <input
          type='tel'
          className='form-control'
          placeholder='+91XXXXXXXXXX'
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
      </div>

      <button className='btn btn-primary w-100 mb-3' onClick={sendOtp}>
        Send OTP
      </button>

      <div className='mb-3'>
        <label className='form-label'>Enter OTP</label>
        <input
          type='text'
          className='form-control'
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
        />
      </div>

      <button className='btn btn-success w-100' onClick={verifyOtp}>
        Verify OTP
      </button>

      {/* Invisible reCAPTCHA container */}
      <div id='recaptcha-container'></div>
    </div>
  )
}

export default PhoneSignIn
