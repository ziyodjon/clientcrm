import React from 'react';
import { Card } from 'react-bootstrap';

const StatCard = ({ title, value, trend, subtitle, icon: Icon, iconBgColor, iconColor, trendType }) => {
  const getTrendStyles = () => {
    if (trendType === 'positive') return { color: 'var(--success-green)', backgroundColor: 'rgba(128, 249, 139, 0.3)' };
    if (trendType === 'negative') return { color: 'var(--danger-red)', backgroundColor: 'rgba(255, 218, 214, 0.3)' };
    return { color: 'var(--text-secondary)', backgroundColor: 'rgba(0, 0, 0, 0.05)' };
  };

  const trendStyles = getTrendStyles();

  return (
    <Card className="border-0 shadow-sm-custom rounded-xl h-100 p-2">
      <Card.Body className="d-flex flex-column gap-2">
        <div className="d-flex justify-content-between align-items-start mb-1">
          <div className="rounded-3 d-flex align-items-center justify-content-center" style={{ width: '46px', height: '40px', backgroundColor: iconBgColor, color: iconColor }}>
            {Icon && <Icon size={20} />}
          </div>
          {trend && (
            <div className="rounded-pill px-2 py-1 fw-bold" style={{ fontSize: '12px', ...trendStyles }}>
              {trend}
            </div>
          )}
        </div>
        
        <div className="text-muted fw-semibold text-uppercase tracking-wider" style={{ fontSize: '11px', letterSpacing: '0.6px' }}>
          {title}
        </div>
        
        <div className="fw-semibold" style={{ fontSize: '24px', lineHeight: '1.2', color: title === 'ОБЩАЯ ВЫРУЧКА' ? 'var(--accent-blue)' : 'var(--text-primary)' }}>
          {value}
        </div>
        
        <div className="text-muted" style={{ fontSize: '12px' }}>
          {subtitle}
        </div>
      </Card.Body>
    </Card>
  );
};

export default StatCard;
