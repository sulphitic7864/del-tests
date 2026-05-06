import { Outlet } from 'react-router-dom'
import Navbar from '../Components/Navbar'
import Footer from '../Pages/Footer'
import ScrollToTop from '../Components/ScrollToTop'

const Main = () => {
    return (
        <div>

            <ScrollToTop/>
            <Navbar />
            <Outlet />
            {/* <Footer /> */}
        </div>
    )
}

export default Main