import { useNavigate } from 'react-router-dom';
export default function Login() {
  const nav = useNavigate();
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="p-8 bg-white rounded shadow-md w-80">
        <h2 className="text-2xl mb-6">Intern Portal Login</h2>
        <button
          onClick={() => nav('/dashboard')}
          className="w-full py-2 bg-blue-600 text-white rounded"
        >
          Sign In
        </button>
      </div>
    </div>
  );
}