import React from "react";
import Layout from "../../components/shared/Layout/Layout";
import { useSelector } from "react-redux";

const AdminHome = () => {
  const { user } = useSelector((state) => state.auth);
  return (
    <Layout>
      <div className="container">
        <div className="d-felx flex-column mt-4">
          <h1>
            Welcome Admin <i className="text-success">{user?.name}</i>
          </h1>
          <h3>Manage Donate Blood Now</h3>
          <hr />
          <p>
            Welcome, Admin Souvik Dinda! Manage the Donate Blood Now efficiently by overseeing donor registrations, blood inventory, and hospital requests. Ensure a smooth and organized system to connect donors with those in need, making a real difference in saving lives.</p>
        </div>
      </div>
    </Layout>
  );
};

export default AdminHome;
