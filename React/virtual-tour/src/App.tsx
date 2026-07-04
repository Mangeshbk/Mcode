import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "./store/store";
import { login, logout } from "./store/auth/authSlice";
import AppRoutes from "./routes/router";

function App() {
  const dispatch = useDispatch();
  const { user } = useSelector((state: RootState) => state.auth);

  return (
    <main className='min-h-screen bg-[#0b1020] text-white font-sans'>
      <AppRoutes />
    </main>
  );
}

export default App;

// <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
//   {user ? (
//     <>
//       <h1 className="text-2xl font-bold">Welcome, {user}!</h1>
//       <button
//         className="mt-4 px-4 py-2 bg-red-500 text-white rounded-lg"
//         onClick={() => dispatch(logout())}
//       >
//         Logout
//       </button>
//     </>
//   ) : (
//     <button
//       className="px-4 py-2 bg-blue-500 text-white rounded-lg"
//       onClick={() => dispatch(login({ user: "John Doe", token: "12345" }))}
//     >
//       Login
//     </button>
//   )}
// </div>
