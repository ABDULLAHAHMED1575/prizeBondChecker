import React, { useState } from 'react';
import { Card, Upload, Table, message } from 'antd';
import { InboxOutlined } from '@ant-design/icons';

const { Dragger } = Upload;

export const AdminPanel = () => {
    const [prizeList, setPrizeList] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleFileUpload = (file) => {
        setLoading(true);
        const reader = new FileReader();

        reader.onload = (event) => {
            try {
                const text = event.target.result;
                const numbers = text.split(/\s+/)
                    .filter(num => num.trim() !== '')
                    .map(num => num.padStart(6, '0'));

                const formattedNumbers = [];
                for (let i = 0; i < numbers.length; i += 5) {
                    formattedNumbers.push(numbers.slice(i, i + 5).join('     '));
                }

                setPrizeList(formattedNumbers);
                message.success(`Successfully loaded ${numbers.length} prize numbers`);
            } catch (error) {
                message.error('Error processing file');
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        reader.readAsText(file);
        return false;
    };

    const columns = [
        {
            title: 'Prize Numbers',
            dataIndex: 'numbers',
            key: 'numbers',
            render: text => <span className="font-mono whitespace-pre">{text}</span>
        }
    ];

    const tableData = prizeList.map((line, index) => ({
        key: index,
        numbers: line
    }));

    return (
        <div className="max-w-7xl mx-auto">
            <Card title="Upload Prize List" className="mb-6">
                <Dragger
                    accept=".txt"
                    beforeUpload={handleFileUpload}
                    showUploadList={false}
                >
                    <p className="ant-upload-drag-icon">
                        <InboxOutlined />
                    </p>
                    <p className="ant-upload-text">
                        Click or drag .txt file to upload
                    </p>
                    <p className="ant-upload-hint">
                        File should contain space-separated prize numbers
                    </p>
                </Dragger>
            </Card>

            {prizeList.length > 0 && (
                <Card 
                    title={`Loaded Prize Numbers (${prizeList.length * 5} total)`}
                    className="mb-6"
                >
                    <Table 
                        columns={columns}
                        dataSource={tableData}
                        loading={loading}
                        pagination={{ pageSize: 50 }}
                    />
                </Card>
            )}
        </div>
    );
};