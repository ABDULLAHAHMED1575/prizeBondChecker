import React, { useState } from 'react';
import { Card, Upload, Table, Button, message } from 'antd';
import { InboxOutlined } from '@ant-design/icons';

const { Dragger } = Upload;

export const UserUpload = () => {
    const [userBonds, setUserBonds] = useState([]);
    const [winningBonds, setWinningBonds] = useState([]);
    const [loading, setLoading] = useState(false);
    const [prizeList, setPrizeList] = useState([]); // To store prize numbers

    // For user bonds
    const handleBondFileUpload = (file) => {
        setLoading(true);
        const reader = new FileReader();

        reader.onload = (event) => {
            try {
                const text = event.target.result;
                const bonds = text.split(/\s+/)
                    .filter(bond => bond.trim() !== '')
                    .map(bond => bond.padStart(6, '0'));

                setUserBonds(bonds);
                message.success(`Successfully loaded ${bonds.length} bonds`);
            } catch (error) {
                message.error('Error processing file');
            } finally {
                setLoading(false);
            }
        };

        reader.readAsText(file);
        return false;
    };

    // For prize list
    const handlePrizeFileUpload = (file) => {
        setLoading(true);
        const reader = new FileReader();

        reader.onload = (event) => {
            try {
                const text = event.target.result;
                const numbers = text.split(/\s+/)
                    .filter(num => num.trim() !== '')
                    .map(num => num.padStart(6, '0'));

                setPrizeList(numbers);
                message.success(`Successfully loaded ${numbers.length} prize numbers`);
            } catch (error) {
                message.error('Error processing prize list');
            } finally {
                setLoading(false);
            }
        };

        reader.readAsText(file);
        return false;
    };

    // Check for winning bonds
    const checkWinningBonds = () => {
        if (userBonds.length === 0 || prizeList.length === 0) {
            message.warning('Please upload both bond list and prize list');
            return;
        }

        const winners = userBonds.filter(bond => prizeList.includes(bond));
        setWinningBonds(winners);

        if (winners.length > 0) {
            message.success(`Congratulations! You have ${winners.length} winning bonds!`);
        } else {
            message.info('No winning bonds found.');
        }
    };

    const columns = [
        {
            title: 'Bond Numbers',
            dataIndex: 'bond',
            key: 'bond',
            render: text => <span className="font-mono">{text}</span>
        }
    ];

    const formattedUserBonds = userBonds.map((bond, index) => ({
        key: `user-${index}`,
        bond
    }));

    const formattedWinningBonds = winningBonds.map((bond, index) => ({
        key: `win-${index}`,
        bond,
        style: { backgroundColor: '#f6ffed' }  // Green highlight for winning bonds
    }));

    return (
        <div className="max-w-7xl mx-auto">
            {/* User Bonds Upload */}
            <Card title="Upload Your Bonds" className="mb-6">
                <Dragger
                    accept=".txt"
                    beforeUpload={handleBondFileUpload}
                    showUploadList={false}
                >
                    <p className="ant-upload-drag-icon">
                        <InboxOutlined />
                    </p>
                    <p className="ant-upload-text">
                        Upload your bond list (.txt)
                    </p>
                </Dragger>
            </Card>

            <Card title="Upload Prize List" className="mb-6">
                <Dragger
                    accept=".txt"
                    beforeUpload={handlePrizeFileUpload}
                    showUploadList={false}
                >
                    <p className="ant-upload-drag-icon">
                        <InboxOutlined />
                    </p>
                    <p className="ant-upload-text">
                        Upload prize list (.txt)
                    </p>
                </Dragger>
            </Card>

            <Button 
                type="primary" 
                onClick={checkWinningBonds}
                disabled={!userBonds.length || !prizeList.length}
                className="mb-6"
                block
            >
                Check Winning Bonds
            </Button>

            {winningBonds.length > 0 && (
                <Card title="Winning Bonds" className="mb-6">
                    <Table 
                        columns={columns}
                        dataSource={formattedWinningBonds}
                        pagination={false}
                    />
                </Card>
            )}

            {userBonds.length > 0 && (
                <Card title={`Your Bonds (${userBonds.length} total)`}>
                    <Table 
                        columns={columns}
                        dataSource={formattedUserBonds}
                        loading={loading}
                        pagination={{ pageSize: 50 }}
                    />
                </Card>
            )}
        </div>
    );
};