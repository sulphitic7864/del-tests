import React from 'react'
import left from '../../public/left.jpg';
import right from '../../public/right.jpg';

const Services = () => {
    return (
        <div className='p-10'>
            <div className='text-center px-10 pb-14 space-y-5'>
                <h1 className='text-4xl font-bold text-[#080808]'>Deltests DESIGNED FOR</h1>
                {/* <p className='text-lg'>Lorem sadsad ipsum dolor sit amet consectetur, adipisicing elit. Deserunt laudantium eos nesciunt corporis ut quisquam expedita, velit nostrum atque nam, totam iusto voluptas in doloribus tenetur autem? Maiores, dolorum ab! Lorem ipsum dolor sit, amet consectetur adipisicing elit. Eum facilis, animi dolorem sit error ab temporibus minima ducimus eligendi dolore, iste velit corporis totam vitae, tenetur suscipit ipsa aliquid consequuntur.</p> */}
            </div>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-8 items-center">
                <div className="rounded-lg h-full">
                    <img src={left} alt="" className='rounded-lg' />
                </div>
                <div className="rounded-lg h-full">
                    <img src={right} alt="" className='rounded-lg' />
                </div>
                {/* <div className="rounded-lg bg-gray-200">
                    <section className="bg-[#003343] text-white rounded-lg">
                        <div className="mx-auto max-w-screen-xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">

                            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-2">
                                <a
                                    className="block rounded-xl border border-gray-800 p-8 shadow-xl transition hover:border-pink-500/10 hover:shadow-pink-500/10"
                                    href="#"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="size-10 text-pink-500"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path d="M12 14l9-5-9-5-9 5 9 5z" />
                                        <path
                                            d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
                                        />
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"
                                        />
                                    </svg>

                                    <h2 className="mt-4 text-xl font-bold text-white">Track Employee</h2>

                                    <p className="mt-1 text-sm text-gray-300">
                                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex ut quo possimus adipisci
                                        distinctio alias voluptatum blanditiis laudantium.
                                    </p>
                                </a>

                                <a
                                    className="block rounded-xl border border-gray-800 p-8 shadow-xl transition hover:border-pink-500/10 hover:shadow-pink-500/10"
                                    href="#"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="size-10 text-pink-500"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path d="M12 14l9-5-9-5-9 5 9 5z" />
                                        <path
                                            d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
                                        />
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"
                                        />
                                    </svg>

                                    <h2 className="mt-4 text-xl font-bold text-white">Manage Employee</h2>

                                    <p className="mt-1 text-sm text-gray-300">
                                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex ut quo possimus adipisci
                                        distinctio alias voluptatum blanditiis laudantium.
                                    </p>
                                </a>

                                <a
                                    className="block rounded-xl border border-gray-800 p-8 shadow-xl transition hover:border-pink-500/10 hover:shadow-pink-500/10"
                                    href="#"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="size-10 text-pink-500"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path d="M12 14l9-5-9-5-9 5 9 5z" />
                                        <path
                                            d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
                                        />
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"
                                        />
                                    </svg>

                                    <h2 className="mt-4 text-xl font-bold text-white">Digital campaigns</h2>

                                    <p className="mt-1 text-sm text-gray-300">
                                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex ut quo possimus adipisci
                                        distinctio alias voluptatum blanditiis laudantium.
                                    </p>
                                </a>
                                <a
                                    className="block rounded-xl border border-gray-800 p-8 shadow-xl transition hover:border-pink-500/10 hover:shadow-pink-500/10"
                                    href="#"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="size-10 text-pink-500"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path d="M12 14l9-5-9-5-9 5 9 5z" />
                                        <path
                                            d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
                                        />
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"
                                        />
                                    </svg>

                                    <h2 className="mt-4 text-xl font-bold text-white">Digital campaigns</h2>

                                    <p className="mt-1 text-sm text-gray-300">
                                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex ut quo possimus adipisci
                                        distinctio alias voluptatum blanditiis laudantium.
                                    </p>
                                </a>
                            </div>
                        </div>
                    </section>
                </div> */}
            </div>
        </div>
    )
}

export default Services