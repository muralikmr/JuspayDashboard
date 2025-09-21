import React from 'react'
// import  RevenueForecast  from './RevenueForecast'
// import Dashboardcards from './Dashboardcards'
import DataTable from './charts/DataTable'
// import StatCards from './charts/StatCards'
 
import DashboardsCards from './DashboardsCards'
import DashBoardGraph from './DashBoardGraph'
  // import Schedules from './charts/Schedules'

const Dashboard = () => {
  return (
    <div>
   
       
             {/* <Dashboardcards/>  */}
      
      <DashboardsCards/>

      <DashBoardGraph/>
      
           
        <DataTable/>

    
    </div>
  )
}

export default Dashboard
