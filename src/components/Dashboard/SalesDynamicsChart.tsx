import React from 'react';
import { Card } from 'react-bootstrap';
import { FiMoreHorizontal } from 'react-icons/fi';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Пн', sales: 1200 },
  { name: 'Вт', sales: 1800 },
  { name: 'Ср', sales: 1400 },
  { name: 'Чт', sales: 2200 },
  { name: 'Пт', sales: 1900 },
  { name: 'Сб', sales: 2600 },
  { name: 'Вс', sales: 2300 },
];

const SalesDynamicsChart = () => {
  return (
    <Card className="border-0 shadow-sm-custom rounded-xl h-100">
      <Card.Body className="p-4 d-flex flex-column">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h4 className="fw-semibold mb-0" style={{ fontSize: '20px', color: 'var(--text-primary)' }}>Динамика продаж</h4>
          <button className="btn btn-link text-muted p-0 border-0 text-decoration-none">
            <FiMoreHorizontal size={20} />
          </button>
        </div>
        
        <div className="flex-grow-1" style={{ height: '300px', width: '100%' }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e0e0e0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-secondary)' }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-secondary)' }} />
              <Tooltip cursor={{ stroke: '#f0f0f0', strokeWidth: 2 }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
              <Line type="monotone" dataKey="sales" stroke="var(--accent-blue)" strokeWidth={3} dot={{ r: 4, fill: 'var(--accent-blue)', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card.Body>
    </Card>
  );
};

export default SalesDynamicsChart;
