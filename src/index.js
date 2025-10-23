import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { Provider } from 'react-redux';
import configureStore from './container/store';
import GetInfo from './container/Getinfo';
import EmployeeInformation from './container/EmployeeInformation';

import { BrowserRouter, Route, Routes } from 'react-router-dom';
// import console from 'console-browserify';




const store=configureStore;

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  // <React.StrictMode>
  //   <App />
  // </React.StrictMode>
<Provider store={store}>    
  <BrowserRouter>
<Routes>
    {/* <GetInfo/> */}
    {/* <EmployeeInformation/> */}
   <Route path="/" element={<GetInfo/>}/>
   <Route path="/EmployeeInformation" element={<EmployeeInformation/>}/>
  </Routes>
  </BrowserRouter>
</Provider>
  
);

// If you want to start mea9suring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
