// src/pages/Dashboard/NGODashboard.jsx
import React, { useState } from "react";
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UploadOutlined,
  UserOutlined,
  VideoCameraOutlined,
  PlusCircleOutlined,
  EditOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import { Button, Layout, Menu, theme, Form, Input, Modal, Card, message } from "antd";
import { useNavigate } from "react-router-dom";

const { Header, Sider, Content } = Layout;

const NGODashboard = () => {
  const [collapsed, setCollapsed] = useState(false);
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  const navigate = useNavigate();

  // Campaign state
  const [campaigns, setCampaigns] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);

  const [form] = Form.useForm();

  // Logout (local only)
  const handleLogout = () => {
    localStorage.removeItem("token");
    message.success("Logged out successfully");
    navigate("/");
  };

  // Handle create/edit campaign
  const handleFinish = (values) => {
    if (editingIndex !== null) {
      const updated = [...campaigns];
      updated[editingIndex] = values;
      setCampaigns(updated);
      setEditingIndex(null);
      message.success("Campaign updated successfully!");
    } else {
      setCampaigns([...campaigns, values]);
      message.success("New campaign created!");
    }
    form.resetFields();
    setIsModalOpen(false);
  };

  // Edit campaign
  const handleEdit = (index) => {
    setEditingIndex(index);
    form.setFieldsValue(campaigns[index]);
    setIsModalOpen(true);
  };

  // Delete campaign
  const handleDelete = (index) => {
    setCampaigns(campaigns.filter((_, i) => i !== index));
    message.success("Campaign deleted");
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
            { key: "1", icon: <UserOutlined />, label: "Dashboard" },
            { key: "2", icon: <VideoCameraOutlined />, label: "Campaigns" },
            { key: "3", icon: <UploadOutlined />, label: "Settings" },
          ]}
        />
      </Sider>

      {/* Main Layout */}
      <Layout>
        <Header
          style={{
            padding: 0,
            background: colorBgContainer,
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
            style={{ marginRight: "16px" }}
            onClick={handleLogout}
          >
            Logout
          </Button>
        </Header>

        {/* Content */}
        <Content
          style={{
            margin: "24px 16px",
            padding: 24,
            minHeight: 280,
            background: colorBgContainer,
            borderRadius: borderRadiusLG,
          }}
        >
          {/* Header */}
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h2>NGO Campaigns</h2>
            <Button
              type="primary"
              icon={<PlusCircleOutlined />}
              onClick={() => setIsModalOpen(true)}
            >
              New Campaign
            </Button>
          </div>

          {/* Campaign List */}
          <div className="d-flex flex-wrap gap-3">
            {campaigns.length === 0 && (
              <p>No campaigns yet. Click "New Campaign" to create one.</p>
            )}
            {campaigns.map((c, index) => (
              <Card
                key={index}
                title={c.title}
                style={{ width: 300 }}
                actions={[
                  <EditOutlined key="edit" onClick={() => handleEdit(index)} />,
                  <DeleteOutlined key="delete" onClick={() => handleDelete(index)} />,
                ]}
              >
                <p><b>Description:</b> {c.description}</p>
                <p><b>Category:</b> {c.category}</p>
                <p><b>Target Goal:</b> {c.target}</p>
                <p><b>Raised:</b> {c.raised || 0}</p>
              </Card>
            ))}
          </div>

          {/* Modal for Add/Edit */}
          <Modal
            title={editingIndex !== null ? "Edit Campaign" : "New Campaign"}
            open={isModalOpen}
            onCancel={() => setIsModalOpen(false)}
            footer={null}
          >
            <Form form={form} layout="vertical" onFinish={handleFinish}>
              <Form.Item
                label="Title"
                name="title"
                rules={[{ required: true, message: "Enter campaign title" }]}
              >
                <Input />
              </Form.Item>
              <Form.Item
                label="Description"
                name="description"
                rules={[{ required: true, message: "Enter description" }]}
              >
                <Input.TextArea rows={3} />
              </Form.Item>
              <Form.Item
                label="Category"
                name="category"
                rules={[{ required: true, message: "Enter category" }]}
              >
                <Input />
              </Form.Item>
              <Form.Item
                label="Target Goal"
                name="target"
                rules={[{ required: true, message: "Enter target goal" }]}
              >
                <Input type="number" />
              </Form.Item>
              <Form.Item label="Raised" name="raised">
                <Input type="number" />
              </Form.Item>
              <Form.Item>
                <Button type="primary" htmlType="submit" block>
                  {editingIndex !== null ? "Update" : "Create"}
                </Button>
              </Form.Item>
            </Form>
          </Modal>
        </Content>
      </Layout>
    </Layout>
  );
};

export default NGODashboard;
