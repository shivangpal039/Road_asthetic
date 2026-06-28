import { useState } from "react";
import { reportIssue } from "../api/issue";
import DashboardLayout from "../layouts/DashboardLayout";
import toast from "react-hot-toast";

function ReportIssue() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    address: "",
    latitude: "",
    longitude: "",
  });

  const [image, setImage] = useState(null);

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImage = (e) => {
    setImage(e.target.files[0]);
  };

  const getCurrentLocation = () => {
    navigator.geolocation.getCurrentPosition((position) => {
      setFormData((prev) => ({
        ...prev,
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      }));

      toast.success("Location captured");
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const data = new FormData();

      data.append("title", formData.title);
      data.append("description", formData.description);
      data.append("category", formData.category);
      data.append("address", formData.address);
      data.append("latitude", formData.latitude);
      data.append("longitude", formData.longitude);

      if (image) {
        data.append("image", image);
      }

      await reportIssue(data);

      toast.success("Issue Reported Successfully");

      setFormData({
        title: "",
        description: "",
        category: "",
        address: "",
        latitude: "",
        longitude: "",
      });

      setImage(null);

    } catch (error) {
      toast.error(
        error.response?.data?.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto bg-white shadow rounded-xl p-8">

        <h1 className="text-3xl font-bold mb-6">
          Report Civic Issue
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            name="title"
            placeholder="Issue Title"
            value={formData.title}
            onChange={handleChange}
            className="w-full border rounded p-3"
          />

          <textarea
            name="description"
            placeholder="Describe the issue"
            rows={5}
            value={formData.description}
            onChange={handleChange}
            className="w-full border rounded p-3"
          />

          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full border rounded p-3"
          >
            <option value="">Select Category</option>
            <option>Pothole</option>
            <option>Garbage</option>
            <option>Water Leakage</option>
            <option>Street Light</option>
            <option>Road Damage</option>
            <option>Other</option>
          </select>

          <input
            type="text"
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
            className="w-full border rounded p-3"
          />

          <button
            type="button"
            onClick={getCurrentLocation}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Use Current Location
          </button>

          <div className="grid grid-cols-2 gap-4">

            <input
              type="text"
              name="latitude"
              placeholder="Latitude"
              value={formData.latitude}
              readOnly
              className="border rounded p-3"
            />

            <input
              type="text"
              name="longitude"
              placeholder="Longitude"
              value={formData.longitude}
              readOnly
              className="border rounded p-3"
            />

          </div>

          <input
            type="file"
            accept="image/*"
            onChange={handleImage}
          />

          <button
            disabled={loading}
            className="bg-blue-600 text-white w-full py-3 rounded"
          >
            {loading ? "Submitting..." : "Report Issue"}
          </button>

        </form>

      </div>
    </DashboardLayout>
  );
}

export default ReportIssue;