import React from 'react';
import { Card, Badge } from 'react-bootstrap';
import { FiUser, FiClock, FiMoreHorizontal } from 'react-icons/fi';
import { BsBuilding } from 'react-icons/bs';

interface DealCardProps {
  title: string;
  contact: string;
  contactType: 'person' | 'company';
  amount: string;
  priority: 'new' | 'important' | 'waiting' | 'lead';
  time?: string;
  avatars?: string[];
}

const priorityConfig = {
  new: { label: 'НОВОЕ', bg: '#e3f2fd', color: '#0059bb' },
  important: { label: 'ВАЖНО', bg: '#fff3cd', color: '#954500' },
  waiting: { label: 'ОЖИДАНИЯ', bg: '#f8d7da', color: '#ba1a1a' },
  lead: { label: 'ЛИД', bg: '#e7e8e9', color: '#414754' },
};

const DealCard: React.FC<DealCardProps> = ({ title, contact, contactType, amount, priority, time, avatars }) => {
  const pConfig = priorityConfig[priority];

  return (
    <Card className="border-0 shadow-sm-custom rounded-3 mb-3" style={{ cursor: 'grab' }}>
      <Card.Body className="p-3">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <Badge
            bg="transparent"
            className="fw-bold text-uppercase"
            style={{
              backgroundColor: pConfig.bg,
              color: pConfig.color,
              padding: '4px 10px',
              borderRadius: '6px',
              fontSize: '10px',
              letterSpacing: '0.5px',
            }}
          >
            {pConfig.label}
          </Badge>
          {time && (
            <span className="text-muted d-flex align-items-center gap-1" style={{ fontSize: '12px' }}>
              {time}
            </span>
          )}
          {!time && (
            <span className="text-muted" style={{ fontSize: '14px', cursor: 'pointer' }}>
              <FiMoreHorizontal />
            </span>
          )}
        </div>

        <h6 className="fw-bold mb-2" style={{ fontSize: '14px', color: 'var(--text-primary)', lineHeight: '1.4' }}>{title}</h6>

        <div className="d-flex align-items-center gap-2 mb-3 text-muted" style={{ fontSize: '13px' }}>
          {contactType === 'person' ? <FiUser size={14} /> : <BsBuilding size={14} />}
          <span>{contact}</span>
        </div>

        <div className="d-flex justify-content-between align-items-center">
          <span className="fw-bold" style={{ fontSize: '15px', color: 'var(--accent-blue)' }}>{amount}</span>
          <div className="d-flex">
            {avatars && avatars.map((avatar, index) => (
              <img
                key={index}
                src={avatar}
                alt="avatar"
                className="rounded-circle border border-2 border-white"
                style={{
                  width: '32px',
                  height: '32px',
                  objectFit: 'cover',
                  marginLeft: index > 0 ? '-10px' : '0',
                }}
              />
            ))}
          </div>
        </div>
      </Card.Body>
    </Card>
  );
};

export default DealCard;
