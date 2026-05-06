import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import './navlink.css';
import { useLogout } from '../../../hooks/useLogout';

const DashboardHome = () => {
    const { logout } = useLogout();
    return (
        <div className="grid grid-cols-12">
            <div className="col-span-2 bg-slate-800">
                <div className="px-4 py-6">
                    <span className=" h-10 w-full place-content-center rounded-lg px-4 text-2xl text-white">
                        VERBA LTD
                    </span>

                    <ul className="mt-6 space-y-1">
                        <li>
                            <NavLink to='/dashboard/users' className="block rounded-lg px-4 py-2 text-lg font-medium text-white">
                                All Users
                            </NavLink>
                        </li>

                        <li>
                            <NavLink to='/dashboard/profile' className="block rounded-lg px-4 py-2 text-lg font-medium text-white">
                                Profile Settings
                            </NavLink>
                        </li>

                        <li>
                            <NavLink to='/' className="block rounded-lg px-4 py-2 text-lg font-medium text-white">
                                Main Home
                            </NavLink>
                        </li>
                    </ul>
                </div>

                <div className="sticky inset-x-0 bottom-0 px-4 border-gray-100">
                    <button to='/dashboard/users' onClick={logout} className="block rounded-lg px-4 py-2 text-lg font-medium text-white">
                        Log Out
                    </button>
                </div>
            </div>


            <div className="col-span-10">
                <Outlet />
            </div>
        </div>
    )
}

// <div className='grid grid-cols-12 bg-red-700'>
//     <div className="col-span-1">
//         <div className="flex fixed min-h-screen flex-col justify-between border-e bg-[#003343]">
//         </div>
//     </div>

//     <div className='w-full col-span-8 ml-52'>
//         <Outlet />
//     </div>
// </div>
export default DashboardHome