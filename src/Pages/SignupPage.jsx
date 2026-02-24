// import React from 'react'
// import { Link } from 'react-router-dom';

// export default function SignupPage(){
//   const [showPassword, setShowPassword] = React.useState(false);

//  const SignupPageComponent = () => {
//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
//       <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        
        
//         <div className="flex items-center justify-center gap-2 mb-6">
//           <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold text-xl">
//             Q
//           </div>
//           <h1 className="text-2xl font-bold text-gray-800">QuickCart</h1>
//         </div>

        
//         <h2 className="text-xl font-semibold text-center text-gray-800">
//           Create your account ✨
//         </h2>
//         <p className="text-center text-gray-500 text-sm mb-6">
//           Join QuickCart and start shopping smarter
//         </p>

        
//         <form className="space-y-4">
          
          
//           <div>
//             <label className="text-sm font-medium text-gray-700">Name</label>
//             <div className="relative mt-1">
//               <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
//               <input
//                 type="text"
//                 placeholder="Enter your full name"
//                 className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
//               />
//             </div>
//           </div>

         
//           <div>
//             <label className="text-sm font-medium text-gray-700">Email</label>
//             <div className="relative mt-1">
//               <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
//               <input
//                 type="email"
//                 placeholder="Enter your email"
//                 className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
//               />
//             </div>
//           </div>

         
//           <div>
//             <label className="text-sm font-medium text-gray-700">Password</label>
//             <div className="relative mt-1">
//               <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
//               <input
//                 type={showPassword ? "text" : "password"}
//                 placeholder="Create a password"
//                 className="w-full pl-10 pr-10 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
//               />
//               <button
//                 type="button"
//                 onClick={() => setShowPassword(!showPassword)}
//                 className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
//               >
//                 {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
//               </button>
//             </div>
//           </div>

         
//           <button
//             type="submit"
//             className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2.5 rounded-lg font-semibold transition"
//           >
//             Sign Up
//           </button>
//         </form>

       
//         <p className="text-center text-sm text-gray-600 mt-6">
//           Already have an account?{" "}
//           <Link 
//           to='/signin'>
//           <span className="text-orange-500 font-semibold cursor-pointer">
//             Sign in
//           </span>
//           </Link>
//         </p>
//       </div>
//     </div>
//   )
// }
// }



// export default SignupPageComponent

import React from 'react'
import { MdOutlineMail, MdLockOutline } from "react-icons/md";
import { IoEyeOutline } from "react-icons/io5";
import { FiUser } from "react-icons/fi";
import { Link } from 'react-router-dom';

const SignupComponent = () => {
  return (
    <div className=' bg-white rounded-2xl shadow-2xl p-8 lg:w-[35%] md:w-[50%] sm:w-[50%] m-auto items-center mt-5 mb-10'>
      <header className='text-center m-auto'>
        <div className="flex items-center gap-2 shrink-0 justify-center mb-6">
          <span className='inline-flex h-8 w-8 items-center justify-center rounded-full font-bold bg-orange-500 text-white'>Q</span>
          <span className='text-2xl font-extrabold tracking-tight text-gray-900'>Quick <span className='text-gray-800'>Cart</span></span>
        </div>
        <h1 className='text-2xl font-semibold'>Create your account ✨</h1>
        <p className='max-w-xl text-slate-600 my-2 m-auto'>Join QuickCart and start shopping smarter</p>
      </header>

      <div>
        <form className='pt-4'>
          <div className='mb-3 relative'>
              <label htmlFor="" className='text-[14px] font-bold'>Name</label><br />
              <FiUser className='text-slate-400 text-xl font-extrabold absolute top-[55%] left-4'/>
              <input type="text" placeholder='Enter your full name' className='border-2 border-gray-300 p-3 py-1 pl-11 rounded-md w-full focus:outline-orange-500'/>
          </div>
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
          <div>
              <input type="submit" value="Sign Up" className='font-semibold bg-orange-500 py-2 w-full rounded-lg text-white mt-4'/>
          </div>
        </form>
      </div>

      <hr className='text-slate-400 my-8'/>

      <p className='text-slate-600 text-center'>Already have an account? <Link to="/signin" className='text-orange-600 font-semibold'>Sign in</Link></p>
    </div>
  )
}

export default SignupComponent