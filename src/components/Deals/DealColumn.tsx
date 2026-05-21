import React from 'react';
import { FiMoreHorizontal } from 'react-icons/fi';
import DealCard from './DealCard';

interface Deal {
  id: number;
  title: string;
  contact: string;
  contactType: 'person' | 'company';
  amount: string;
  priority: 'new' | 'important' | 'waiting' | 'lead';
  time?: string;
  avatars?: string[];
}

interface DealColumnProps {
  title: string;
  count: number;
  color: string;
  deals: Deal[];
}

const DealColumn: React.FC<DealColumnProps> = ({ title, count, color, deals }) => {
  return (
    <div className="d-flex flex-column" style={{ minWidth: '320px', flex: 1 }}>
      {/* Column Header */}
      <div className="d-flex align-items-center justify-content-between mb-3">
        <div className="d-flex align-items-center gap-2">
          <div className="rounded-circle" style={{ width: '10px', height: '10px', backgroundColor: color }}></div>
          <span className="fw-bold text-uppercase" style={{ fontSize: '13px', color: 'var(--text-primary)', letterSpacing: '0.5px' }}>
            {title}
          </span>
          <Badge count={count} />
        </div>
        <FiMoreHorizontal className="text-muted" style={{ cursor: 'pointer' }} />
      </div>

      {/* Cards */}
      <div className="d-flex flex-column">
        {deals.map((deal) => (
          <DealCard
            key={deal.id}
            title={deal.title}
            contact={deal.contact}
            contactType={deal.contactType}
            amount={deal.amount}
            priority={deal.priority}
            time={deal.time}
            avatars={deal.avatars}
          />
        ))}
      </div>
    </div>
  );
};

const Badge: React.FC<{ count: number }> = ({ count }) => (
  <span
    className="d-inline-flex align-items-center justify-content-center fw-bold rounded-pill"
    style={{
      backgroundColor: '#e7e8e9',
      color: 'var(--text-secondary)',
      fontSize: '11px',
      width: '24px',
      height: '24px',
    }}
  >
    {count}
  </span>
);

export default DealColumn;
