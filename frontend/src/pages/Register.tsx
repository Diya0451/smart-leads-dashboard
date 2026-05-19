import { useForm } from "react-hook-form";

import { useNavigate } from "react-router-dom";

import API from "../services/api";

type RegisterFormData = {
  name: string;
  email: string;
  password: string;
};

function Register() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
  } = useForm<RegisterFormData>();

  const onSubmit = async (
    data: RegisterFormData
  ) => {
    try {
      await API.post(
        "/auth/register",
        data
      );

      alert("Registration Successful");

      navigate("/");
    } catch (error) {
      alert("Registration Failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4">
      <div className="bg-gray-900 p-8 rounded-xl shadow-lg w-full max-w-md">
        <h1 className="text-white text-3xl font-bold mb-6 text-center">
          Register
        </h1>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4"
        >
          <input
            type="text"
            placeholder="Name"
            {...register("name")}
            className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700"
          />

          <input
            type="email"
            placeholder="Email"
            {...register("email")}
            className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700"
          />

          <input
            type="password"
            placeholder="Password"
            {...register("password")}
            className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700"
          />

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;