import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import PersonalDetailsModal from "./components/PersonalDetailsModal";
import Companies from "./pages/Companies";
import AllCompanies from "./pages/AllCompanies";
import RoundDetailsModal from "./components/RoundDetailsModal";
import CompanyDetailsModal from "./components/CompanyDetailsModal";
import FeedBackDetailsModal from "./components/FeedBackDetailsModal";
import Experiences from "./pages/Experiences";
// import AdminLogin from "./pages/AdminLogin";
// import AdminDashboard from "./pages/AdminDashboard";
import ReviewDetail from "./pages/ReviewDetail";
// import Contact from "./pages/Contact";
import Layout from "./components/Layout";
import {
  ExperienceProvider,
  useExperiences,
} from "./context/ExperienceContext";

const AppContent = () => {
  const { addExperience } = useExperiences();
  const [isSubmitModalOpen, setSubmitModalOpen] = useState(false);
  const [isCompanyModalOpen, setCompanyModalOpen] = useState(false);
  const [isRoundModalOpen, setRoundModalOpen] = useState(false);
  const [isFeedBackModelOpen, setFeedBackModalOpen] = useState(false);

  // Form data state to persist across modals
  const [formData, setFormData] = useState({
    personalDetails: {
      name: "",
      email: "",
    },
    companyDetails: {
      companyName: "",
      position: "",
      difficulty: "",
      timeline: "",
      applySource: "",
      mode: "",
    },
    roundDetails: {},
    feedbackDetails: {
      result: "",
      salaryRange: "N/A (Not Applicable)",
      experienceRating: "",
      preparationTips: "",
      generalAdvice: "",
    },
  });

  return (
    <Router>
      <Layout>
        <div className="min-h-screen flex flex-col bg-gray-700">
          <div className="flex-grow">
            {/* Routes */}
            <Routes>
              <Route
                path="/"
                element={
                  <Home onOpenSubmitModal={() => setSubmitModalOpen(true)} />
                }
              />
              <Route path="/companies/all" element={<AllCompanies />} />
              <Route path="/companies" element={<Companies />} />
              <Route path="/experiences" element={<Experiences />} />
              <Route path="/experiences/:company" element={<Experiences />} />
              <Route path="/review/:id" element={<ReviewDetail />} />
            </Routes>
          </div>

          {/* MODAL RENDER */}
          {isSubmitModalOpen && (
            <PersonalDetailsModal
              initialData={formData.personalDetails}
              onDataChange={(data) =>
                setFormData((prev) => ({ ...prev, personalDetails: data }))
              }
              onClose={() => setSubmitModalOpen(false)}
              onNext={(data) => {
                setFormData((prev) => ({ ...prev, personalDetails: data }));
                setSubmitModalOpen(false);
                setCompanyModalOpen(true);
              }}
            />
          )}

          {isCompanyModalOpen && (
            <CompanyDetailsModal
              initialData={formData.companyDetails}
              onDataChange={(data) =>
                setFormData((prev) => ({ ...prev, companyDetails: data }))
              }
              onClose={() => setCompanyModalOpen(false)}
              onPrev={() => {
                setCompanyModalOpen(false);
                setSubmitModalOpen(true);
              }}
              onNext={(data) => {
                setFormData((prev) => ({ ...prev, companyDetails: data }));
                setCompanyModalOpen(false);
                setRoundModalOpen(true);
              }}
              all
            />
          )}

          {isRoundModalOpen && (
            <RoundDetailsModal
              initialData={formData.roundDetails}
              onDataChange={(data) =>
                setFormData((prev) => ({ ...prev, roundDetails: data }))
              }
              onClose={() => setRoundModalOpen(false)}
              onPrev={() => {
                setRoundModalOpen(false);
                setCompanyModalOpen(true);
              }}
              onNext={(data) => {
                setFormData((prev) => ({ ...prev, roundDetails: data }));
                setRoundModalOpen(false);
                setFeedBackModalOpen(true);
              }}
            />
          )}

          {isFeedBackModelOpen && (
            <FeedBackDetailsModal
              initialData={formData.feedbackDetails}
              onDataChange={(data) =>
                setFormData((prev) => ({ ...prev, feedbackDetails: data }))
              }
              onClose={() => setFeedBackModalOpen(false)}
              onPrev={() => {
                setFeedBackModalOpen(false);
                setRoundModalOpen(true);
              }}
              onNext={(data) => {
                setFormData((prev) => ({ ...prev, feedbackDetails: data }));
                // Submit all form data and add to experiences
                const finalData = { ...formData, feedbackDetails: data };
                console.log("Final form data:", finalData);

                // Create experience object from form data
                const experienceData = {
                  name: finalData.personalDetails?.name || "Anonymous",
                  company:
                    finalData.companyDetails?.companyName || "Unknown Company",
                  role: finalData.companyDetails?.position || "Unknown Role",
                  difficulty: finalData.companyDetails?.difficulty || "Medium",
                  summary:
                    finalData.feedbackDetails?.generalAdvice ||
                    finalData.feedbackDetails?.preparationTips ||
                    "Shared interview experience",
                  rounds: Object.keys(finalData.roundDetails || {}).length || 1,
                  problems:
                    Object.keys(finalData.roundDetails || {}).length || 1,
                  mode: finalData.companyDetails?.mode || "Remote",
                  experience: "0-1 years",
                  result: finalData.feedbackDetails?.result || "Pending",
                  // Persist full round and feedback details so review page can show them
                  roundDetails: finalData.roundDetails || {},
                  feedbackDetails: finalData.feedbackDetails || {},
                  // additional optional metadata
                  email: finalData.personalDetails?.email || "",
                  timeline: finalData.companyDetails?.timeline || "",
                  applySource: finalData.companyDetails?.applySource || "",
                };

                // Add experience to context
                addExperience(experienceData);
                setFeedBackModalOpen(false);

                // Reset form data
                setFormData({
                  personalDetails: {
                    name: "",
                    email: "",
                  },
                  companyDetails: {
                    companyName: "",
                    position: "",
                    difficulty: "",
                    timeline: "",
                    applySource: "",
                    mode: "",
                  },
                  roundDetails: {},
                  feedbackDetails: {
                    result: "",
                    salaryRange: "N/A (Not Applicable)",
                    experienceRating: "",
                    preparationTips: "",
                    generalAdvice: "",
                  },
                });

                alert(
                  "Experience submitted successfully! It will appear on the home page."
                );
              }}
            />
          )}
        </div>
      </Layout>
    </Router>
  );
};

const App = () => {
  return (
    <ExperienceProvider>
      <AppContent />
    </ExperienceProvider>
  );
};

export default App;
