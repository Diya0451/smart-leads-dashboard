import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { Link } from "react-router-dom";
type LoginFormData = {
  email: string;
  password: string;
};

function Login() {
    const navigate = useNavigate();
  const {
    register,
    handleSubmit,
  } = useForm<LoginFormData>();

  const onSubmit = async (
    data: LoginFormData
  ) => {
    try {
      const response =
        await API.post(
          "/auth/login",
          data
        );

      localStorage.setItem(
        "token",
        response.data.token
      );
      localStorage.setItem(
  "user",
  JSON.stringify(
    response.data.user
  )
);
      navigate("/dashboard");
    } catch (error) {
      alert("Login Failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4">
      <div className="bg-gray-900 p-8 rounded-xl shadow-lg w-full max-w-md">
        <h1 className="text-white text-3xl font-bold mb-6 text-center">
          Smart Leads Dashboard
        </h1>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4"
        >
          <div>
            <label className="text-gray-300 text-sm">
              Email
            </label>

            <input
              type="email"
              {...register("email")}
              className="w-full mt-1 p-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none"
            />
          </div>

          <div>
            <label className="text-gray-300 text-sm">
              Password
            </label>

            <input
              type="password"
              {...register("password")}
              className="w-full mt-1 p-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
          >
            Login
          </button>
          <p className="text-gray-400 text-center">
                Don’t have an account?{" "}
                <Link
                    to="/register"
                    className="text-blue-500"
                >
                    Register
                </Link>
                </p>
        </form>
      </div>
    </div>
  );
}

export default Login;