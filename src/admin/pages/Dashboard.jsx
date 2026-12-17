import AdminLayout from "../components/AdminLayout";

const Dashboard = () => {
  return (
    <AdminLayout>
      <h1 className="text-2xl font-semibold mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded shadow">
          <p className="text-gray-500">Projects</p>
          <h2 className="text-3xl font-bold">0</h2>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <p className="text-gray-500">Skills</p>
          <h2 className="text-3xl font-bold">0</h2>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <p className="text-gray-500">Messages</p>
          <h2 className="text-3xl font-bold">0</h2>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Dashboard;