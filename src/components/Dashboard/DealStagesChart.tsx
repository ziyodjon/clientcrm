import React from 'react';
import { Card } from 'react-bootstrap';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const data = [
  { name: 'Переговоры', value: 40, color: '#0059bb' },
  { name: 'Предложение', value: 25, color: '#006e25' },
  { name: 'Договор', value: 20, color: '#954500' },
  { name: 'Оплата', value: 15, color: '#717786' },
];

const DealStagesChart = () => {
  return (
    <Card className="border-0 shadow-sm-custom rounded-xl h-100">
      <Card.Body className="p-4 d-flex flex-column">
        <h4 className="fw-semibold mb-4" style={{ fontSize: '20px', color: 'var(--text-primary)' }}>Стадии сделок</h4>
        
        <div className="d-flex flex-column align-items-center justify-content-center mb-4 position-relative" style={{ height: '192px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={65}
                outerRadius={85}
                paddingAngle={0}
                dataKey="value"
                stroke="none"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `${value}%`} />
            </PieChart>
          </ResponsiveContainer>
          <div className="position-absolute top-50 start-50 translate-middle text-center">
            <div className="fw-semibold" style={{ fontSize: '24px', lineHeight: '1.2' }}>38</div>
            <div className="text-muted" style={{ fontSize: '12px' }}>Всего</div>
          </div>
        </div>

        <div className="d-flex flex-column gap-3 mt-auto">
          {data.map((item, index) => (
            <div key={index} className="d-flex justify-content-between align-items-center">
              <div className="d-flex align-items-center gap-2">
                <div className="rounded-circle" style={{ width: '12px', height: '12px', backgroundColor: item.color }}></div>
                <span style={{ fontSize: '14px', color: 'var(--text-primary)' }}>{item.name}</span>
              </div>
              <div className="fw-bold" style={{ fontSize: '14px', color: 'var(--text-primary)' }}>
                {item.value}%
              </div>
            </div>
          ))}
        </div>
      </Card.Body>
    </Card>
  );
};

export default DealStagesChart;
