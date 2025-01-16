import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Layout, Menu } from 'antd';
import { UserUpload } from './components/UserPanel';
import { AdminPanel } from './components/AdminPanel';

const { Header, Content } = Layout;

function App() {
    // Define menu items
    const menuItems = [
        {
            key: '1',
            label: <Link to="/">User Panel</Link>
        },
        {
            key: '2',
            label: <Link to="/admin">Admin Panel</Link>
        }
    ];

    return (
        <Router>
            <Layout className="min-h-screen">
                <Header>
                    <div className="flex justify-between items-center">
                        <h1 className="text-white text-xl">Prize Bond Checker</h1>
                        <Menu 
                            theme="dark" 
                            mode="horizontal" 
                            items={menuItems}  // Using items prop instead of children
                        />
                    </div>
                </Header>
                <Content>
                    <Routes>
                        <Route path="/" element={<UserUpload />} />
                        <Route path="/admin" element={<AdminPanel />} />
                    </Routes>
                </Content>
            </Layout>
        </Router>
    );
}

export default App;