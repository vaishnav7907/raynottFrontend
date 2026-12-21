import React, { useState } from "react";
import axios from "axios";
const Admission = () => {
  const inputStyle =
    "w-full px-4 py-3 bg-[#1A1A1A] border border-gray-700 text-white rounded-lg outline-none placeholder:text-gray-500 focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all duration-300";

  const labelStyle = "text-sm text-gray-300 mb-2 capitalize";

  const [studentName, setStudentName] = useState("");
  const [gender, setGender] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [aadhaarNumber, setAadhaarNumber] = useState("");
  const [religion, setReligion] = useState("");
  const [nationality, setNationality] = useState("");
  const [fatherName, setFatherName] = useState("");
  const [occupation, setOccupation] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [annualIncome, setAnnualIncome] = useState("");
  const [houseName, setHouseName] = useState("");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [district, setDistrict] = useState("");
  const [state, setState] = useState("");
  const [pincode, setPincode] = useState("");
  const [country, setCountry] = useState("");

  const createAdmission = async (e) => {
    e.preventDefault();

    try {
      const admissionData = {
        studentName,
        gender,
        dateOfBirth,
        bloodGroup,
        aadhaarNumber,
        religion,
        nationality,
        fatherName,
        occupation,
        phoneNumber,
        annualIncome,
        houseName,
        street,
        city,
        district,
        state,
        pincode,
        country,
      };

      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/Raynott/admission`,
        admissionData,
      );

      console.log("admision",response.data.admission);
      

      alert(response.data.message);

      // Clear the form after successful submission
      setStudentName("");
      setGender("");
      setDateOfBirth("");
      setBloodGroup("");
      setAadhaarNumber("");
      setReligion("");
      setNationality("");
      setFatherName("");
      setOccupation("");
      setPhoneNumber("");
      setAnnualIncome("");
      setHouseName("");
      setStreet("");
      setCity("");
      setDistrict("");
      setState("");
      setPincode("");
      setCountry("");
    } catch (error) {
      console.error("Admission submission error:", error);

      alert(
        error.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    }
  };

  return (
    <div className="min-h-screen bg-black px-5 py-12 md:px-10 lg:px-20 text-white">
      {/* Heading */}
      <div className="text-center mb-12">
        <p className="text-amber-400 uppercase tracking-[0.3em] text-sm mb-3">
          Join Our School
        </p>

        <h1 className="text-3xl md:text-5xl font-bold uppercase">
          Admission Application
        </h1>

        <div className="w-20 h-1 bg-amber-400 mx-auto mt-5 rounded-full"></div>

        <p className="text-gray-400 mt-5 text-sm md:text-base">
          Please fill in the details below to apply for admission.
        </p>
      </div>

      <form
        className="max-w-5xl mx-auto bg-[#101010] border border-gray-800 rounded-2xl p-6 md:p-10 space-y-12"
        onSubmit={createAdmission}
      >
        <section>
          <h2 className="text-xl md:text-2xl font-semibold text-amber-400 mb-6">
            01. Student Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col">
              <label className={labelStyle}>Student Name</label>
              <input
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Enter student name"
                className={inputStyle}
              />
            </div>

            <div className="flex flex-col">
              <label className={labelStyle}>Gender</label>
              <select
                className={inputStyle}
                value={gender}
                onChange={(e) => setGender(e.target.value)}
              >
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="flex flex-col">
              <label className={labelStyle}>Date of Birth</label>
              <input
                type="date"
                value={dateOfBirth}
                onChange={(e) => setDateOfBirth(e.target.value)}
                className={inputStyle}
              />
            </div>

            <div className="flex flex-col">
              <label className={labelStyle}>Blood Group</label>
              <input
                type="text"
                value={bloodGroup}
                onChange={(e) => setBloodGroup(e.target.value)}
                className={inputStyle}
              />
            </div>

            <div className="flex flex-col">
              <label className={labelStyle}>Aadhaar Number</label>
              <input
                type="text"
                value={aadhaarNumber}
                onChange={(e) => setAadhaarNumber(e.target.value)}
                maxLength="12"
                placeholder="Enter 12-digit Aadhaar number"
                className={inputStyle}
              />
            </div>

            <div className="flex flex-col">
              <label className={labelStyle}>Religion</label>
              <input
                type="text"
                value={religion}
                onChange={(e) => setReligion(e.target.value)}
                placeholder="Enter religion"
                className={inputStyle}
              />
            </div>

            <div className="flex flex-col">
              <label className={labelStyle}>Nationality</label>
              <input
                type="text"
                value={nationality}
                onChange={(e) => setNationality(e.target.value)}
                placeholder="Enter nationality"
                className={inputStyle}
              />
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-xl md:text-2xl font-semibold text-amber-400 mb-6">
            02. Father's Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col">
              <label className={labelStyle}>Father's Name</label>
              <input
                type="text"
                value={fatherName}
                onChange={(e) => setFatherName(e.target.value)}
                placeholder="Enter father's name"
                className={inputStyle}
              />
            </div>

            <div className="flex flex-col">
              <label className={labelStyle}>Occupation</label>
              <input
                type="text"
                value={occupation}
                onChange={(e) => setOccupation(e.target.value)}
                placeholder="Enter occupation"
                className={inputStyle}
              />
            </div>

            <div className="flex flex-col">
              <label className={labelStyle}>Phone Number</label>
              <input
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="Enter phone number"
                className={inputStyle}
              />
            </div>

            <div className="flex flex-col">
              <label className={labelStyle}>Annual Income</label>
              <input
                type="number"
                value={annualIncome}
                onChange={(e) => setAnnualIncome(e.target.value)}
                placeholder="Enter annual income"
                className={inputStyle}
              />
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-xl md:text-2xl font-semibold text-amber-400 mb-6">
            03. Address Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col">
              <label className={labelStyle}>House Name</label>
              <input
                type="text"
                value={houseName}
                onChange={(e) => setHouseName(e.target.value)}
                placeholder="Enter house name"
                className={inputStyle}
              />
            </div>

            <div className="flex flex-col">
              <label className={labelStyle}>Street</label>
              <input
                type="text"
                value={street}
                onChange={(e) => setStreet(e.target.value)}
                placeholder="Enter street"
                className={inputStyle}
              />
            </div>

            <div className="flex flex-col">
              <label className={labelStyle}>City</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Enter city"
                className={inputStyle}
              />
            </div>

            <div className="flex flex-col">
              <label className={labelStyle}>District</label>
              <input
                type="text"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                placeholder="Enter district"
                className={inputStyle}
              />
            </div>

            <div className="flex flex-col">
              <label className={labelStyle}>State</label>
              <input
                type="text"
                value={state}
                onChange={(e) => setState(e.target.value)}
                placeholder="Enter state"
                className={inputStyle}
              />
            </div>

            <div className="flex flex-col">
              <label className={labelStyle}>Pincode</label>
              <input
                type="text"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                maxLength="6"
                placeholder="Enter pincode"
                className={inputStyle}
              />
            </div>

            <div className="flex flex-col">
              <label className={labelStyle}>Country</label>
              <input
                type="text"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                placeholder="Enter country"
                className={inputStyle}
              />
            </div>
          </div>
        </section>

        <div className="flex justify-center pt-5 border-t border-gray-800">
          <button
            type="submit"
            className="px-10 py-4 bg-amber-400 text-black font-bold uppercase tracking-wider rounded-lg hover:bg-amber-300 hover:shadow-lg hover:shadow-amber-400/20 transition-all duration-300"
          >
            Submit Application →
          </button>
        </div>
      </form>
    </div>
  );
};

export default Admission;
