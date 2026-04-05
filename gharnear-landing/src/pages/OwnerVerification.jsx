import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuthHook";
import logo from "../assets/gharnear-logo.png";

export default function OwnerVerification() {
  const navigate = useNavigate();
  const { user, updateUser } = useAuth();
  const [activeStep, setActiveStep] = useState(1);
  
  // Check if documents already submitted
  useEffect(() => {
    const submittedData = localStorage.getItem("ownerVerification");
    if (submittedData && user?.verificationStatus === "pending") {
      // Already submitted, redirect to dashboard
      navigate("/owner-dashboard");
    }
  }, [navigate, user]);
  
  const [formData, setFormData] = useState({
    fullName: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    streetAddress: "",
    city: "",
    state: "",
    zipCode: "",
    governmentId: null,
    ownershipProof: null,
  });
  const [governmentIdPreview, setGovernmentIdPreview] = useState(null);
  const [ownershipProofPreview, setOwnershipProofPreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [agreeDeclaration, setAgreeDeclaration] = useState(false);

  const steps = [
    { id: 1, label: "BASIC INFO" },
    { id: 2, label: "ADDRESS" },
    { id: 3, label: "DOCUMENTS" },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleFileChange = (e, fieldName) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({
        ...prev,
        [fieldName]: file,
      }));

      const reader = new FileReader();
      reader.onloadend = () => {
        if (fieldName === "governmentId") {
          setGovernmentIdPreview(reader.result);
        } else {
          setOwnershipProofPreview(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const validateStep = (step) => {
    const newErrors = {};

    if (step === 1) {
      if (!formData.fullName.trim()) {
        newErrors.fullName = "Full name is required";
      }
      if (!formData.email.trim()) {
        newErrors.email = "Email is required";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = "Please enter a valid email";
      }
      if (!formData.phone.trim()) {
        newErrors.phone = "Phone number is required";
      } else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ""))) {
        newErrors.phone = "Please enter a valid 10-digit phone number";
      }
    } else if (step === 2) {
      if (!formData.streetAddress.trim()) {
        newErrors.streetAddress = "Street address is required";
      }
      if (!formData.city.trim()) {
        newErrors.city = "City is required";
      }
      if (!formData.state) {
        newErrors.state = "State is required";
      }
      if (!formData.zipCode.trim()) {
        newErrors.zipCode = "Zip code is required";
      }
    } else if (step === 3) {
      if (!formData.governmentId) {
        newErrors.governmentId = "Government ID is required";
      }
      if (!formData.ownershipProof) {
        newErrors.ownershipProof = "Ownership proof is required";
      }
      if (!agreeDeclaration) {
        newErrors.agreeDeclaration = "You must agree to the declaration";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(activeStep)) {
      if (activeStep < 3) {
        setActiveStep(activeStep + 1);
      }
    }
  };

  const handlePrevious = () => {
    if (activeStep > 1) {
      setActiveStep(activeStep - 1);
    }
  };

  const handleSubmit = () => {
    if (validateStep(3)) {
      // Build a serializable save object (File objects can't be JSON.stringified)
      const saveData = {
        ...formData,
        governmentId: governmentIdPreview || null,
        ownershipProof: ownershipProofPreview || null,
      };

      // Save draft (includes previews/base64)
      localStorage.setItem("ownerVerification", JSON.stringify(saveData));
      console.log("Verification submitted:", saveData);

      // Mark user verification status as pending so UI can reflect it
      if (updateUser) updateUser({ verificationStatus: "pending" });

      // Redirect to dashboard or success page
      navigate("/owner-dashboard");
    }
  };

  const handleSaveDraft = () => {
    const saveData = {
      ...formData,
      governmentId: governmentIdPreview || null,
      ownershipProof: ownershipProofPreview || null,
    };
    localStorage.setItem("ownerVerification", JSON.stringify(saveData));
    alert("Draft saved successfully!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white py-12 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 fade-in-down">
          <img src={logo} alt="GharNear" className="h-10 w-auto mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-extrabold mb-3 text-slate-900">
            Verify Your Ownership
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Become a trusted host on GharNear by verifying your identity and property details. This helps us maintain a safe community for students.
          </p>
        </div>

        {/* Step Indicators */}
        <div className="mb-12 fade-in-up" style={{ animationDelay: "0.1s" }}>
          <div className="flex justify-between items-center">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center flex-1">
                {/* Step Circle */}
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-all duration-500 transform ${
                    activeStep >= step.id
                      ? "bg-gradient-to-br from-[#6C63FF] to-[#5a52d5] text-white scale-110 shadow-lg step-complete"
                      : "bg-gray-200 text-gray-600"
                  }`}
                >
                  {activeStep > step.id ? (
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  ) : (
                    step.id
                  )}
                </div>

                {/* Label */}
                <div className="ml-3">
                  <p
                    className={`text-sm font-bold transition-colors duration-300 ${
                      activeStep >= step.id ? "text-[#6C63FF]" : "text-gray-500"
                    }`}
                  >
                    {step.label}
                  </p>
                </div>

                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div
                    className={`flex-1 h-1 mx-4 rounded-full transition-all duration-500 ${
                      activeStep > step.id
                        ? "bg-gradient-to-r from-[#6C63FF] to-[#5a52d5]"
                        : "bg-gray-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Step 1: Basic Information */}
          {activeStep === 1 && (
            <div className="p-8 md:p-12 slide-in-content">
              <h2 className="text-2xl md:text-3xl font-bold mb-8 text-slate-900 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6C63FF] to-[#5a52d5] text-white flex items-center justify-center text-lg font-bold">
                  👤
                </div>
                Basic Information
              </h2>

              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div className="input-group">
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="E.g. Rahul Sharma"
                      className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none transition-all duration-300 ${
                        errors.fullName
                          ? "border-red-500 focus:border-red-600"
                          : "border-gray-200 focus:border-[#6C63FF]"
                      }`}
                    />
                    {errors.fullName && (
                      <p className="text-red-500 text-sm mt-2">{errors.fullName}</p>
                    )}
                  </div>

                  {/* Email Address */}
                  <div className="input-group">
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="E.g. rahul@example.com"
                      className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none transition-all duration-300 ${
                        errors.email
                          ? "border-red-500 focus:border-red-600"
                          : "border-gray-200 focus:border-[#6C63FF]"
                      }`}
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-2">{errors.email}</p>
                    )}
                  </div>
                </div>

                {/* Phone Number */}
                <div className="input-group">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+91 98765 43210"
                    className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none transition-all duration-300 ${
                      errors.phone
                        ? "border-red-500 focus:border-red-600"
                        : "border-gray-200 focus:border-[#6C63FF]"
                    }`}
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-sm mt-2">{errors.phone}</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Property Address */}
          {activeStep === 2 && (
            <div className="p-8 md:p-12 slide-in-content">
              <h2 className="text-2xl md:text-3xl font-bold mb-8 text-slate-900 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6C63FF] to-[#5a52d5] text-white flex items-center justify-center text-lg font-bold">
                  📍
                </div>
                Property Address
              </h2>

              <div className="space-y-6">
                {/* Street Address */}
                <div className="input-group">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Street Address
                  </label>
                  <input
                    type="text"
                    name="streetAddress"
                    value={formData.streetAddress}
                    onChange={handleInputChange}
                    placeholder="House No., Street, Landmark"
                    className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none transition-all duration-300 ${
                      errors.streetAddress
                        ? "border-red-500 focus:border-red-600"
                        : "border-gray-200 focus:border-[#6C63FF]"
                    }`}
                  />
                  {errors.streetAddress && (
                    <p className="text-red-500 text-sm mt-2">{errors.streetAddress}</p>
                  )}
                </div>

                {/* City, State, Zip Code */}
                <div className="grid md:grid-cols-3 gap-6">
                  {/* City */}
                  <div className="input-group">
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      City
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      placeholder="E.g. Pune"
                      className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none transition-all duration-300 ${
                        errors.city
                          ? "border-red-500 focus:border-red-600"
                          : "border-gray-200 focus:border-[#6C63FF]"
                      }`}
                    />
                    {errors.city && (
                      <p className="text-red-500 text-sm mt-2">{errors.city}</p>
                    )}
                  </div>

                  {/* State */}
                  <div className="input-group">
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      State
                    </label>
                    <select
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none transition-all duration-300 ${
                        errors.state
                          ? "border-red-500 focus:border-red-600"
                          : "border-gray-200 focus:border-[#6C63FF]"
                      }`}
                    >
                      <option value="">Select State</option>
                      <option value="Maharashtra">Maharashtra</option>
                      <option value="Delhi">Delhi</option>
                      <option value="Karnataka">Karnataka</option>
                      <option value="Tamil Nadu">Tamil Nadu</option>
                      <option value="Telangana">Telangana</option>
                      <option value="Uttar Pradesh">Uttar Pradesh</option>
                      <option value="West Bengal">West Bengal</option>
                      <option value="Gujarat">Gujarat</option>
                      <option value="Rajasthan">Rajasthan</option>
                      <option value="Other">Other</option>
                    </select>
                    {errors.state && (
                      <p className="text-red-500 text-sm mt-2">{errors.state}</p>
                    )}
                  </div>

                  {/* Zip Code */}
                  <div className="input-group">
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Zip Code
                    </label>
                    <input
                      type="text"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleInputChange}
                      placeholder="411001"
                      className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none transition-all duration-300 ${
                        errors.zipCode
                          ? "border-red-500 focus:border-red-600"
                          : "border-gray-200 focus:border-[#6C63FF]"
                      }`}
                    />
                    {errors.zipCode && (
                      <p className="text-red-500 text-sm mt-2">{errors.zipCode}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Document Upload */}
          {activeStep === 3 && (
            <div className="p-8 md:p-12 slide-in-content">
              <h2 className="text-2xl md:text-3xl font-bold mb-8 text-slate-900 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6C63FF] to-[#5a52d5] text-white flex items-center justify-center text-lg font-bold">
                  📄
                </div>
                Document Upload
              </h2>

              <p className="text-slate-600 mb-8 text-sm">
                Upload clear images (PDF, JPG, PNG) Max size 5MB
              </p>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                {/* Government ID */}
                <div className="input-group">
                  <label className="flex text-sm font-semibold text-slate-700 mb-4 items-center gap-2">
                    <span className="w-6 h-6 rounded bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">
                      📋
                    </span>
                    Government ID
                  </label>

                  <div
                    className={`relative border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-all duration-300 ${
                      governmentIdPreview || formData.governmentId
                        ? "border-green-500 bg-green-50"
                        : errors.governmentId
                        ? "border-red-500 bg-red-50"
                        : "border-gray-300 hover:border-[#6C63FF] hover:bg-indigo-50"
                    }`}
                  >
                    <input
                      type="file"
                      accept="image/*,.pdf"
                      onChange={(e) => handleFileChange(e, "governmentId")}
                      className="hidden"
                      id="governmentId"
                    />
                    <label htmlFor="governmentId" className="cursor-pointer">
                      {governmentIdPreview ? (
                        <div className="text-center">
                          <svg className="w-12 h-12 mx-auto text-green-600 mb-2" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          <p className="text-sm font-semibold text-gray-700">Uploaded</p>
                          <p className="text-xs text-gray-500 mt-1">Click to change</p>
                        </div>
                      ) : (
                        <div>
                          <svg className="w-12 h-12 mx-auto text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                          </svg>
                          <p className="text-sm font-semibold text-gray-700">Drag & drop or browse</p>
                          <p className="text-xs text-gray-500 mt-1">Aadhar, Passport, Driver License</p>
                        </div>
                      )}
                    </label>
                  </div>
                  {errors.governmentId && (
                    <p className="text-red-500 text-sm mt-2">{errors.governmentId}</p>
                  )}
                </div>

                {/* Ownership Proof */}
                <div className="input-group">
                  <label className="flex text-sm font-semibold text-slate-700 mb-4 items-center gap-2">
                    <span className="w-6 h-6 rounded bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">
                      🏠
                    </span>
                    Ownership Proof
                  </label>

                  <div
                    className={`relative border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-all duration-300 ${
                      ownershipProofPreview || formData.ownershipProof
                        ? "border-green-500 bg-green-50"
                        : errors.ownershipProof
                        ? "border-red-500 bg-red-50"
                        : "border-gray-300 hover:border-[#6C63FF] hover:bg-indigo-50"
                    }`}
                  >
                    <input
                      type="file"
                      accept="image/*,.pdf"
                      onChange={(e) => handleFileChange(e, "ownershipProof")}
                      className="hidden"
                      id="ownershipProof"
                    />
                    <label htmlFor="ownershipProof" className="cursor-pointer">
                      {ownershipProofPreview ? (
                        <div className="text-center">
                          <svg className="w-12 h-12 mx-auto text-green-600 mb-2" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          <p className="text-sm font-semibold text-gray-700">Uploaded</p>
                          <p className="text-xs text-gray-500 mt-1">Click to change</p>
                        </div>
                      ) : (
                        <div>
                          <svg className="w-12 h-12 mx-auto text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                          </svg>
                          <p className="text-sm font-semibold text-gray-700">Drag & drop or browse</p>
                          <p className="text-xs text-gray-500 mt-1">Property Deed, Agreement, or Tax Bill</p>
                        </div>
                      )}
                    </label>
                  </div>
                  {errors.ownershipProof && (
                    <p className="text-red-500 text-sm mt-2">{errors.ownershipProof}</p>
                  )}
                </div>
              </div>

              {/* Declaration */}
              <div className="bg-slate-50 rounded-lg p-6 mb-6">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreeDeclaration}
                    onChange={(e) => setAgreeDeclaration(e.target.checked)}
                    className="w-5 h-5 mt-1 accent-[#6C63FF] cursor-pointer"
                  />
                  <span className="text-sm text-slate-700">
                    I declare that the information provided above is true and correct to the best of my knowledge. I understand that providing false information may result in suspension/termination.
                  </span>
                </label>
                {errors.agreeDeclaration && (
                  <p className="text-red-500 text-sm mt-2">{errors.agreeDeclaration}</p>
                )}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="px-8 md:px-12 py-8 border-t border-gray-200 bg-gray-50 flex flex-col sm:flex-row gap-4 justify-between fade-in-up">
            <div className="flex gap-4">
              <button
                onClick={handlePrevious}
                disabled={activeStep === 1}
                className={`px-8 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  activeStep === 1
                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                    : "border-2 border-gray-300 text-gray-700 hover:border-[#6C63FF] hover:text-[#6C63FF]"
                }`}
              >
                Previous
              </button>
              {activeStep < 3 && (
                <button
                  onClick={handleNext}
                  className="px-8 py-3 bg-gradient-to-r from-[#6C63FF] to-[#5a52d5] text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300 button-hover-pulse"
                >
                  Next
                </button>
              )}
            </div>

            {activeStep === 3 && (
              <div className="flex gap-4">
                <button
                  onClick={handleSaveDraft}
                  className="px-8 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:border-[#6C63FF] hover:text-[#6C63FF] transition-all duration-300"
                >
                  Save Draft
                </button>
                <button
                  onClick={handleSubmit}
                  className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300 button-hover-pulse"
                >
                  Submit for Verification
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
