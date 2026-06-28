import { useState } from "react";
import { registerUser } from "../api/auth";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    mobile: "",
    fullName: {
      firstName: "",
      lastName: "",
    },
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "firstName" || name === "lastName") {
      setFormData({
        ...formData,
        fullName: {
          ...formData.fullName,
          [name]: value,
        },
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await registerUser(formData);

      alert("Registration Successful");

      navigate("/login");
    } catch (error) {
      alert(error.response?.data?.message || "Registration Failed");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-lg shadow-lg w-96"
      >
        <h1 className="text-3xl font-bold mb-6 text-center">
          Register
        </h1>

        <input
          className="border p-2 w-full mb-3"
          placeholder="Username"
          name="username"
          onChange={handleChange}
        />

        <input
          className="border p-2 w-full mb-3"
          placeholder="First Name"
          name="firstName"
          onChange={handleChange}
        />

        <input
          className="border p-2 w-full mb-3"
          placeholder="Last Name"
          name="lastName"
          onChange={handleChange}
        />

        <input
          className="border p-2 w-full mb-3"
          placeholder="Email"
          name="email"
          onChange={handleChange}
        />

        <input
          className="border p-2 w-full mb-3"
          placeholder="Mobile"
          name="mobile"
          onChange={handleChange}
        />

        <input
          className="border p-2 w-full mb-4"
          type="password"
          placeholder="Password"
          name="password"
          onChange={handleChange}
        />

        <button
          className="bg-blue-600 text-white w-full p-2 rounded"
        >
          Register
        </button>

        <p className="text-center mt-4">
          Already have an account?{" "}
          <Link className="text-blue-600" to="/login">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Register;