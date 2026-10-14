import React from "react";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import { Route, Routes } from "react-router-dom";
import JobDetailsPage from "./pages/JobDetailsPage";
import PostJobPage from "./pages/PostJobPage";
import JobsPage from "./pages/JobsPage";
import Register from "./pages/Register";
import Login from "./pages/Login";
import EditJob from "./pages/EditJob";
import DeleteJob from "./pages/DeleteJob";
import PostedJobs from "./pages/PostedJobs";
import SavedJobs from "./pages/SavedJobs";
import NotFound from "./pages/NotFound";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar />

      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/job/:id" element={<JobDetailsPage />} />
          <Route path="/post-job" element={<PostJobPage />} />
          <Route path="/jobs" element={<JobsPage />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/delete-job/:id" element={<DeleteJob />} />
          <Route path="/edit-job/:id" element={<EditJob />} />
          <Route path="/posted-jobs" element={<PostedJobs />} />
          <Route path="/bookmarks" element={<SavedJobs />} />
          <Route path="/saved-jobs" element={<SavedJobs />} />
          <Route path="/my-jobs" element={<PostedJobs />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
};

export default App;