import React from 'react'
import Dashboad from './Dashboad'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Paymentlist from './Paymentlist';
import Pending from './Pending';
import Layout from './Layout';
import Dummy from './Playerslist';
import Attendance from './Attendance';
import Playersattendance from './Playersattendance';
import Playerslist from './Playerslist';
import Playerregform from './Playerregform';
import Coachlist from './Coachlist';
import Coachregform from './Coachregform';
import Sportslist from './Sportslist';
import Batchlist from './Batchlist';
import Packagelist from './Packagelist';
import Newbatch from './Newbatch';
import Expenseentry from './Expenseentry';
import Expenseform from './Expenseform';

function App() {
  return (
    <div>
       <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboad />} />
        <Route path="/paymentlist" element={<Paymentlist />} />
        <Route path="/paymentlist/pending" element={<Pending />} /> 
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/attendance/playerattendance" element={<Playersattendance />} />
        <Route path="/playerslist" element={<Playerslist />} />
        <Route path="/playerslist/playerregform" element={<Playerregform />} />
        <Route path="/coachlist" element={<Coachlist />} />
       <Route path="/coachlist/coachregform" element={<Coachregform />} />
       <Route path="/sportslist" element={<Sportslist />} />
       <Route path="/batchlist" element={<Batchlist />} />
       <Route path="/batchlist/newbatch" element={<Newbatch />} />
       <Route path="/packagelist" element={<Packagelist />} />
        <Route path="/expenseentry" element={<Expenseentry />} />
        <Route path="/expenseentry/expenseform" element={<Expenseform />} />
      
      </Routes>
    </BrowserRouter>
    </div>
  )
}

export default App
