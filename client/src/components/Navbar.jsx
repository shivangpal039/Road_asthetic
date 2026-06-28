import { useAuth } from "../context/AuthContext";

function Navbar() {

  const { user } = useAuth();

  return (
    <div className="bg-white shadow px-8 py-5 flex justify-between">

      <h1 className="text-2xl font-bold">
        Dashboard
      </h1>

      <div>

        <h2 className="font-semibold">
          {user?.fullName?.firstName} {user?.fullName?.lastName}
        </h2>

        <p className="text-sm text-gray-500">
          {user?.email}
        </p>

      </div>

    </div>
  );
}

export default Navbar;