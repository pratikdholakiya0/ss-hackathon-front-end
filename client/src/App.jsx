import { BrowserRouter, Route, Routes } from "react-router"
import { Home } from "./pages/Home"
import { Mock } from "./pages/Mock"
import { InterviewPrepForm } from "./pages/InterviewPrepForm"
import { Login } from "./pages/Login"
import { Register } from "./pages/Register"
import { Contact } from "./pages/Contact"
import { Navbar } from "./components/Navbar"
import { ToastContainer } from "react-toastify"
import { UserLayout } from "./components/layouts/UserLayout"
import { Profile } from "./pages/user/Profile"
import { Footer } from "./components/Footer"
import { ScrollToTop } from "./components/ScrollToTop"
import { Error } from "./components/Error"

import './App.css'

function App() {

  return <>
    <BrowserRouter>
      <ScrollToTop/>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/mock" element={<Mock />} />
        <Route path="/prepform" element={<InterviewPrepForm/>} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/user" element={<UserLayout/>}>
          <Route path="profile" element={<Profile/>} />
        </Route>
        <Route path="*" element={<Error/>} />
      </Routes>
      <ToastContainer
        position="bottom-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
      <Footer/>
    </BrowserRouter>
  </>
}

export default App
