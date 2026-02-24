import React from 'react'
import { MdOutlineMail, MdLockOutline } from "react-icons/md";
import { IoEyeOutline } from "react-icons/io5";
import { Link } from 'react-router-dom';

const SigninComponent = () => {
  return (
    <>
    <div className=' bg-white rounded-2xl shadow-2xl p-10 lg:w-[35%] md:w-[50%] sm:w-[50%] m-auto items-center mt-5 mb-10'>
      <header className='text-center m-auto'>
        <div className="flex items-center gap-2 shrink-0 justify-center mb-6">
          <span className='inline-flex h-8 w-8 items-center justify-center rounded-full font-bold bg-orange-500 text-white'>Q</span>
          <span className='text-2xl font-extrabold tracking-tight text-gray-900'>Quick <span className='text-gray-800'>Cart</span></span>
        </div>
        <h1 className='text-2xl font-semibold'>Welcome Back 👋🏻</h1>
        <p className='max-w-xl text-slate-600 my-2 m-auto'>Sign in to continue to your account</p>
      </header>

      <div>
        <form className='pt-4'>
          <div className='mb-3 relative'>
              <label htmlFor="" className='text-[14px] font-bold'>Email</label><br />
              <MdOutlineMail className='text-slate-400 text-xl font-extrabold absolute top-[55%] left-4'/>
              <input type="email" placeholder='Enter your email' className='border-2 border-gray-300 p-3 py-1 pl-11 rounded-md w-full focus:outline-orange-500'/>
          </div>
          <div className='mb-3 relative'>
              <label htmlFor="" className='text-[14px] font-bold'>Password</label><br />
              <MdLockOutline className='text-slate-400 text-xl font-extrabold absolute top-[55%] left-4'/>
              <input type="password" placeholder='Enter your password' className='border-2 border-gray-300 p-3 py-1 pl-11 rounded-md w-full focus:outline-orange-500'/>
              <IoEyeOutline className='text-slate-400 text-xl font-extrabold absolute top-[55%] right-4'/>
          </div>
          <div className='my-6 font-semibold text-right'>
            <Link to="" className='text-orange-600'>Forgot password?</Link>
          </div>
          <div>
              <input type="submit" value="Sign In" className='font-semibold bg-orange-500 py-2 w-full rounded-lg text-white'/>
          </div>
        </form>
      </div>

      <hr className='text-slate-400 my-8'/>

      <p className='text-slate-600 text-center'>Don't have an account? <Link to="/signup" className='text-orange-600 font-semibold'>Create one</Link></p>
    </div>
    </>
  )
}

export default SigninComponent