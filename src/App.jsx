import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Convince from './pages/Convince';

export default function App() {
  return <Routes><Route path="/" element={<Home/>}/><Route path="/convince" element={<Convince/>}/><Route path="*" element={<Home/>}/></Routes>;
}
