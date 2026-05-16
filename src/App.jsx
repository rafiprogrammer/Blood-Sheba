import { useState } from 'react';
import './App.css'
import Donorlist from './Components/Donorlist/Donorlist';
import DonorRegistry from './Components/DonorRegistry/DonorRegistry'
import Navber from './Components/Nav/Navber'
function App() {
  const [donors, setDonors] = useState([]);
  const divisions = [
  "Dhaka",
  "Chattogram",
  "Rajshahi",
  "Khulna",
  "Barishal",
  "Sylhet",
  "Rangpur",
  "Mymensingh"
];
const bloodCompatibility = {
  "A+": ["A+", "A-", "O+", "O-"],
  "A-": ["A-", "O-"],
  "B+": ["B+", "B-", "O+", "O-"],
  "B-": ["B-", "O-"],
  "AB+": ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
  "AB-": ["A-", "B-", "AB-", "O-"],
  "O+": ["O+", "O-"],
  "O-": ["O-"]
};
const BloodGroups = Object.keys(bloodCompatibility);
  return (
    <>
      <main className='py-4 bg-slate-700 pb-32 text-white'>
        <div className='container mx-auto space-y-4'>
           <Navber></Navber>
           <DonorRegistry divisions={divisions} BloodGroups={BloodGroups} donors={donors} setDonors={setDonors}></DonorRegistry>
           <Donorlist BloodGroups={BloodGroups} donors={donors} setDonors={setDonors}></Donorlist>
        </div>
        
      </main>
    </>
  )
}

export default App
