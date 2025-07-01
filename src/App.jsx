import { useState } from 'react'
import Button from 'react-bootstrap/Button';
import { BrowserRouter, Route, Routes, useParams } from "react-router-dom";
import Login from './pages/login';
import Menu from './pages/menu';

// import './App.css'
import Dashboard from './pages/admin/dashboard';
// import "bootstrap-icons/font/bootstrap-icons.css";
import Home from './pages/admin/home';
import Registration from './pages/admin/registration';
import ListCar from './pages/admin/listcar';
import { AuthProvider } from './config/Provider';
import { CheckIn } from './pages/display/checkin';
import TestDrive from './pages/admin/testdrive';
import RegisterTestDrive from './pages/admin/registerdrive';
import LaporanTestDrive from './pages/admin/laporantestdrive';
import DashboardMarketing from './pages/marketing/dbmarketing';
import Undangan from './pages/marketing/undangan';
import CheckinUndangan from './pages/marketing/checkin';
import ReportUndangan from './pages/marketing/reportundangan';
import ReportCheckin from './pages/marketing/reportcheckin';


function App() {

  return (
      <BrowserRouter>
        <Routes>
          
          <Route path='/' element={
          <AuthProvider>
            <Login/>
          </AuthProvider>
          }/>
          <Route path='/home' element={<Menu/>}/>
          <Route path='/display/checkin' element={<CheckIn />} />
          <Route path='/admin' element={
            <AuthProvider>
              <Dashboard/>
            </AuthProvider>}>
            <Route index element={<Home/>}/>
            <Route path='registration' element={<Registration/>}/>
            <Route path='antrian' element={<TestDrive/>}/>
            <Route path='mobil' element={<ListCar/>}/>
            <Route path='reportpengunjung' element={<RegisterTestDrive/>}/>
            <Route path='reporttestdrive' element={<LaporanTestDrive/>}/>
          </Route>
          <Route path='/marketing' element={
            <AuthProvider>
              <DashboardMarketing/>
            </AuthProvider>}>
            <Route index element={<Undangan/>}/>
            <Route path='checkin' element={<CheckinUndangan/>}/>
            <Route path='reportundangan' element={<ReportUndangan/>}/>
            <Route path='reportcheckin' element={<ReportCheckin/>}/>
            <Route path='reportpengunjung' element={<RegisterTestDrive/>}/>
            <Route path='reporttestdrive' element={<LaporanTestDrive/>}/>
          </Route>
        </Routes>
      </BrowserRouter>
  )
}

export default App
