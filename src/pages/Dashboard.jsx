import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-3xl font-bold mb-6 text-gray-800">Dashboard</h1>
          
          <div className="space-y-4 mb-8">
            <div className="border-b pb-3">
              <label className="text-sm text-gray-500 font-semibold">NAME</label>
              <p className="text-xl font-medium text-gray-800">{user?.name}</p>
            </div>
            
            <div className="border-b pb-3">
              <label className="text-sm text-gray-500 font-semibold">EMAIL</label>
              <p className="text-xl font-medium text-gray-800">{user?.email}</p>
            </div>
          </div>
          
          <button
            onClick={handleLogout}
            className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;