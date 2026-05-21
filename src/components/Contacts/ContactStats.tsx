import React from 'react';
import { Row, Col, Card, ProgressBar } from 'react-bootstrap';
import { FiTrendingUp } from 'react-icons/fi';

const ContactStats = () => {
  return (
    <Row className="g-4 mb-4">
      <Col md={4}>
        <Card className="border-0 shadow-sm-custom rounded-xl h-100 overflow-hidden position-relative" style={{ backgroundColor: 'var(--accent-blue)', color: 'white' }}>
          <Card.Body className="p-4 z-1">
            <div className="text-uppercase fw-semibold mb-2" style={{ fontSize: '11px', letterSpacing: '0.6px', opacity: 0.9 }}>ВСЕГО КЛИЕНТОВ</div>
            <div className="fw-bold mb-4" style={{ fontSize: '36px', lineHeight: '1.2' }}>1,248</div>
            <div className="d-flex align-items-center gap-2 mt-auto" style={{ fontSize: '12px', opacity: 0.9 }}>
              <FiTrendingUp size={16} />
              <span>+12% к прошлому месяцу</span>
            </div>
          </Card.Body>
          {/* Decorative background element for blue card */}
          <div className="position-absolute" style={{ right: '-20px', bottom: '-20px', width: '120px', height: '120px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.1)' }}></div>
          <div className="position-absolute" style={{ right: '40px', bottom: '10px', width: '60px', height: '60px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.1)' }}></div>
        </Card>
      </Col>
      <Col md={4}>
        <Card className="border-0 shadow-sm-custom rounded-xl h-100 overflow-hidden position-relative" style={{ backgroundColor: '#80f98b', color: '#006e25' }}>
          <Card.Body className="p-4 z-1">
            <div className="text-uppercase fw-semibold mb-2" style={{ fontSize: '11px', letterSpacing: '0.6px', opacity: 0.8 }}>ОБЪЕМ СДЕЛОК</div>
            <div className="fw-bold mb-4" style={{ fontSize: '36px', lineHeight: '1.2' }}>14.2M $</div>
            <div className="d-flex align-items-center gap-2 mt-auto" style={{ fontSize: '12px', opacity: 0.9 }}>
              <FiTrendingUp size={16} />
              <span>на 5% выше цели</span>
            </div>
          </Card.Body>
          {/* Decorative background element for green card (money note mockup) */}
          <div className="position-absolute bg-white opacity-25 rounded-3" style={{ right: '20px', bottom: '20px', width: '80px', height: '50px' }}></div>
          <div className="position-absolute bg-white opacity-50 rounded-circle" style={{ right: '45px', bottom: '30px', width: '30px', height: '30px' }}></div>
        </Card>
      </Col>
      <Col md={4}>
        <Card className="border-0 shadow-sm-custom rounded-xl h-100 overflow-hidden position-relative" style={{ backgroundColor: '#e7e8e9', color: 'var(--text-primary)' }}>
          <Card.Body className="p-4 z-1 d-flex flex-column">
            <div className="text-uppercase fw-semibold mb-2 text-muted" style={{ fontSize: '11px', letterSpacing: '0.6px' }}>АКТИВНЫЕ ЗАДАЧИ</div>
            <div className="fw-bold mb-4" style={{ fontSize: '36px', lineHeight: '1.2' }}>32</div>
            <div className="mt-auto d-flex align-items-center gap-3">
              <ProgressBar now={75} className="flex-grow-1" style={{ height: '8px', backgroundColor: '#c1c6d7' }} variant="primary" />
              <span className="fw-bold" style={{ fontSize: '12px' }}>75%</span>
            </div>
          </Card.Body>
          {/* Decorative background element for gray card (clock mockup) */}
          <div className="position-absolute opacity-25" style={{ right: '-20px', bottom: '-20px', width: '120px', height: '120px', borderRadius: '50%', border: '12px solid #c1c6d7' }}></div>
          <div className="position-absolute bg-secondary opacity-25" style={{ right: '40px', bottom: '30px', width: '4px', height: '30px', transform: 'rotate(45deg)' }}></div>
        </Card>
      </Col>
    </Row>
  );
};

export default ContactStats;
