import "bootstrap/dist/css/bootstrap.min.css"
import './App.css'
import Home from "./pages/Home/Home"
import { Navigate, Route, Routes } from "react-router-dom"
import AllJobs from "./pages/AllJobs"
import About from "./pages/AboutUs"
import Contact from "./pages/ContactUs"
import JobDetails from "./pages/JobDetails"
import { Toaster } from "react-hot-toast"
import Login from "./pages/auth/Login"
import SignUp from "./pages/auth/SignUp"
import JobSeeker from "./pages/auth/signup/JobSeeker"
import EmployerSignup from "./pages/auth/signup/Employer"
import PublicLayout from "./layout/Public.jsx"
import AdminLayout from "./layout/AdminLayout.jsx"
import AdminDashboard from "./pages/admin/AdminDashboard.jsx"
import AdminEmployer from "./pages/admin/AdminEmployer.jsx"
import AdminSettings from "./pages/admin/AdminSettings.jsx"
import AdminJobSeeker from "./pages/admin/AdminJobSeekers.jsx"
import Jobs from "./pages/admin/Jobs.jsx"
import EmployerLayout from "./layout/EmployerLayout.jsx"
import EmployerDashboard from "./pages/employer/EmployerDashboard.jsx"
import JobList from "./pages/employer/JobList.jsx"
import Applicants from "./pages/employer/Applicants.jsx"
import JobPost from "./pages/employer/JobPost.jsx"
import EmployerSettings from "./pages/employer/EmployerSettings.jsx"
import JobSeekerlayout from "./layout/JobSeekerLayout.jsx"
import JobSeekerdashboard from "./pages/jobseeker/Dashboard.jsx"
import JobSeekerApplication from "./pages/jobseeker/Applications.jsx"
import SeekerHelp from "./pages/jobseeker/Help.jsx"
import SeekerSettings from "./pages/jobseeker/Settings.jsx"
import Skills from "./pages/jobseeker/Skills.jsx"
import { useEffect } from "react"
import axios from "axios"
import { useSelector, useDispatch } from "react-redux"
import { authActions } from "./store/auth.js"
import ProtectedRoute from "./components/ProtectedRoute"
import GuestRoute from "./components/GuestRoute"
import Unauthorized from "./pages/Unauthorized"
import InfoPage from "./pages/InfoPage"

function App() {

  const backendLink = useSelector((state) => state.prod.link);
  const dispatch = useDispatch();

  useEffect(() => {
    let active = true;

    const checkAuthentication = async () => {
      try {
        const response = await axios.get(`${backendLink}/api/v1/auth/user-details`, {
          withCredentials: true
        });

        if (!active) return;
        dispatch(authActions.login(response.data.user));
      } catch {
        if (!active) return;
        dispatch(authActions.logout());
      }
    };

    checkAuthentication();

    return () => {
      active = false;
    };
  }, [backendLink, dispatch]);

  return (
    <div>
      <Toaster />

      <Routes>
        <Route element={<PublicLayout />} >
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/all-jobs" element={<AllJobs />} />
          <Route path="/about-us" element={<About />} />
          <Route path="/contact-us" element={<Contact />} />
          <Route path="/job-details/:id" element={<JobDetails />} />
          <Route path="/faq" element={<InfoPage page="faq" />} />
          <Route path="/privacy" element={<InfoPage page="privacy" />} />
          <Route path="/terms" element={<InfoPage page="terms" />} />
          <Route path="/cookies" element={<InfoPage page="cookies" />} />
          <Route path="/careers" element={<InfoPage page="careers" />} />
        </Route>

        {/* Guest-only auth routes */}
        <Route element={<PublicLayout />}>
          <Route element={<GuestRoute />}>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/register" element={<SignUp />} />
            <Route path="/job-seekers" element={<JobSeeker />} />
            <Route path="/employers" element={<EmployerSignup />} />
          </Route>
        </Route>

        {/* Admin route */}
        <Route element={<ProtectedRoute allowedRole="admin" />}>
          <Route path="/admin" element={<AdminLayout />} >
            <Route index element={<AdminDashboard />} />
            <Route path="job-seekers" element={<AdminJobSeeker />} />
            <Route path="employers" element={<AdminEmployer />} />
            <Route path="settings" element={<AdminSettings />} />
            <Route path="jobs" element={<Jobs />} />
          </Route>
        </Route>

        {/* Employer Routes */}
        <Route element={<ProtectedRoute allowedRole="employer" />}>
          <Route path="/employer" element={<EmployerLayout />} >
            <Route index element={<EmployerDashboard />} />
            <Route path="jobs" element={<JobList />} />
            <Route path="applicants" element={<Applicants />} />
            <Route path="post-job" element={<JobPost />} />
            <Route path="settings" element={<EmployerSettings />} />
          </Route>
        </Route>

        {/* Job seekers routes */}
        <Route element={<ProtectedRoute allowedRole="jobseeker" />}>
          <Route path="/job-seeker" element={<JobSeekerlayout />}>
            <Route index element={<JobSeekerdashboard />} />
            <Route path="applications" element={<JobSeekerApplication />} />
            <Route path="skills" element={<Skills />} />
            <Route path="settings" element={<SeekerSettings />} />
            <Route path="help" element={<SeekerHelp />} />
          </Route>
        </Route>

        <Route path="/unauthorized" element={<Unauthorized />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>


    </div>
  )
}

export default App
