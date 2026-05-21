import React from 'react';
import { Row, Col, Button, ButtonGroup } from 'react-bootstrap';
import { FiCreditCard, FiUserPlus, FiBriefcase, FiTrendingDown, FiCalendar } from 'react-icons/fi';
import StatCard from '../components/Dashboard/StatCard';
import SalesDynamicsChart from '../components/Dashboard/SalesDynamicsChart';
import DealStagesChart from '../components/Dashboard/DealStagesChart';
import RecentDealsTable from '../components/Dashboard/RecentDealsTable';

const Dashboard = () => {
  return (
    <div className="d-flex flex-column gap-4">
      {/* Header section */}
      <div className="d-flex justify-content-between align-items-center">
        <div>
          <h2 className="fw-bold mb-1" style={{ color: 'var(--text-primary)' }}>Дашборд</h2>
          <p className="text-muted mb-0" style={{ fontSize: '14px' }}>Добро пожаловать в Nexus. Вот ваши показатели на сегодня.</p>
        </div>
        
        <div className="d-flex align-items-center bg-white p-1 rounded-3 shadow-sm-custom border" style={{ borderColor: 'var(--border-color)' }}>
          <ButtonGroup className="me-2 gap-1">
            <Button variant="light" className="border-0 rounded text-primary fw-bold" style={{ backgroundColor: '#e7e8e9', fontSize: '14px', padding: '6px 16px' }}>День</Button>
            <Button variant="white" className="border-0 rounded text-muted fw-semibold" style={{ fontSize: '14px', padding: '6px 16px' }}>Неделя</Button>
            <Button variant="white" className="border-0 rounded text-muted fw-semibold" style={{ fontSize: '14px', padding: '6px 16px' }}>Месяц</Button>
          </ButtonGroup>
          
          <div className="vr text-muted opacity-25 mx-2" style={{ height: '24px' }}></div>
          
          <div className="d-flex align-items-center px-3 text-muted fw-semibold gap-2" style={{ fontSize: '14px' }}>
            <FiCalendar size={18} />
            <span>1 Окт — 31 Окт</span>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <Row className="g-4">
        <Col xs={12} sm={6} lg={3}>
          <StatCard 
            title="ОБЩАЯ ВЫРУЧКА" 
            value="2,450,000 ₽" 
            trend="+12%" 
            subtitle="Рост за текущий месяц" 
            icon={FiCreditCard} 
            iconBgColor="#e6f0fa" 
            iconColor="#0059bb"
            trendType="positive"
          />
        </Col>
        <Col xs={12} sm={6} lg={3}>
          <StatCard 
            title="НОВЫЕ ЛИДЫ" 
            value="145" 
            trend="+5%" 
            subtitle="Показатель за неделю" 
            icon={FiUserPlus} 
            iconBgColor="#e8f5e9" 
            iconColor="#006e25"
            trendType="positive"
          />
        </Col>
        <Col xs={12} sm={6} lg={3}>
          <StatCard 
            title="АКТИВНЫЕ СДЕЛКИ" 
            value="38" 
            subtitle="На текущий момент" 
            icon={FiBriefcase} 
            iconBgColor="#fdf3e8" 
            iconColor="#954500"
          />
        </Col>
        <Col xs={12} sm={6} lg={3}>
          <StatCard 
            title="КОНВЕРСИЯ" 
            value="18.5%" 
            trend="-0.8%" 
            subtitle="Процент закрытия лидов" 
            icon={FiTrendingDown} 
            iconBgColor="#fde8e8" 
            iconColor="#ba1a1a"
            trendType="negative"
          />
        </Col>
      </Row>

      {/* Charts */}
      <Row className="g-4">
        <Col lg={8}>
          <SalesDynamicsChart />
        </Col>
        <Col lg={4}>
          <DealStagesChart />
        </Col>
      </Row>

      {/* Recent Deals Table */}
      <RecentDealsTable />
    </div>
  );
};

export default Dashboard;
