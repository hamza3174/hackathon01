// src/pages/Dashboard/DonorDashboard.jsx
import React, { useState } from "react";
import { Button, Layout, Menu, Card, Modal, Form, Input, message } from "antd";
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UserOutlined,
  DollarOutlined,
  UploadOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

const { Header, Sider, Content } = Layout;

const DonorDashboard = () => {
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  // Dummy campaign data
  const [campaigns] = useState([
    {
      id: 1,
      title: "Help Flood Victims",
      description: "Food & shelter",
      target: 5000,
      raised: 1200,
      category: "Disaster Relief",
    },
    {
      id: 2,
      title: "Support Orphanage",
      description: "Education & healthcare",
      target: 10000,
      raised: 4000,
      category: "Children",
    },
  ]);

  // Donation history
  const [donations, setDonations] = useState([]);

  // Donation modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [form] = Form.useForm();

  // Handle logout → clear localStorage and go to login
  const handleLogout = () => {
    localStorage.removeItem("token");
    message.success("Logged out successfully");
    navigate("/"); // redirect to login page
  };

  // Open donate modal
  const handleDonate = (campaign) => {
    setSelectedCampaign(campaign);
    setIsModalOpen(true);
  };

  // Save donation
  const handleFinish = (values) => {
    const donation = {
      campaign: selectedCampaign.title,
      amount: values.amount,
      date: new Date().toLocaleString(),
    };
    setDonations([...donations, donation]);
    message.success(`Donated $${values.amount} to ${selectedCampaign.title}`);
    form.resetFields();
    setIsModalOpen(false);
  };

  return (
    <Layout style={{ minHeight: "100vh" }}>
      {/* Sidebar */}
      <Sider trigger={null} collapsible collapsed={collapsed}>
        <div className="demo-logo-vertical" />
        <Menu
          theme="dark"
          mode="inline"
          defaultSelectedKeys={["1"]}
          items={[
            { key: "1", icon: <UserOutlined />, label: "Browse Campaigns" },
            { key: "2", icon: <DollarOutlined />, label: "My Donations" },
            { key: "3", icon: <UploadOutlined />, label: "Settings" },
          ]}
        />
      </Sider>

      {/* Main layout */}
      <Layout>
        <Header
          style={{
            padding: 0,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{ fontSize: "16px", width: 64, height: 64 }}
          />
          <Button
            type="primary"
            onClick={handleLogout}
            style={{ marginRight: "16px" }}
          >
            Logout
          </Button>
        </Header>

        <Content style={{ margin: "24px 16px", padding: 24 }}>
          {/* Campaigns */}
          <h2>Available Campaigns</h2>
          <div className="d-flex flex-wrap gap-3">
            {campaigns.map((c) => (
              <Card
                key={c.id}
                title={c.title}
                style={{ width: 300 }}
                actions={[
                  <Button type="primary" onClick={() => handleDonate(c)}>
                    Donate
                  </Button>,
                ]}
              >
                <p>
                  <b>Description:</b> {c.description}
                </p>
                <p>
                  <b>Category:</b> {c.category}
                </p>
                <p>
                  <b>Target Goal:</b> ${c.target}
                </p>
                <p>
                  <b>Raised:</b> ${c.raised}
                </p>
              </Card>
            ))}
          </div>

          {/* Donation History */}
          <div className="mt-4">
            <h2>My Donation History</h2>
            {donations.length === 0 ? (
              <p>No donations yet.</p>
            ) : (
              <ul>
                {donations.map((d, i) => (
                  <li key={i}>
                    Donated ${d.amount} to <b>{d.campaign}</b> on {d.date}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Donation Modal */}
          <Modal
            title={`Donate to ${selectedCampaign?.title}`}
            open={isModalOpen}
            onCancel={() => setIsModalOpen(false)}
            footer={null}
          >
            <Form form={form} layout="vertical" onFinish={handleFinish}>
              <Form.Item
                label="Amount"
                name="amount"
                rules={[{ required: true, message: "Enter donation amount" }]}
              >
                <Input type="number" placeholder="Enter amount" />
              </Form.Item>
              <Form.Item>
                <Button type="primary" htmlType="submit" block>
                  Confirm Donation
                </Button>
              </Form.Item>
            </Form>
          </Modal>
        </Content>
      </Layout>
    </Layout>
  );
};

export default DonorDashboard;
