
import Header from "./pages/Header"
import RecentActivities from "./pages/RecentActivities"
import Showcase from "./pages/Showcase"
import Status from "./pages/Status"
import RecentOrders from "./pages/RecentOrders"
import TopSoldProducts from "./pages/TopSoldProducts"
import DashboardHeader from "./pages/DashboardHeader"
const App = () => {
  return (
    <div>
      <Header/>
      <Showcase/>
      <Status/>
      <RecentActivities/>
      <RecentOrders/>
      <TopSoldProducts/>
      <DashboardHeader/>
    </div>
  )
}

export default App