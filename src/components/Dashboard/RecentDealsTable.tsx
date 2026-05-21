import React from 'react';
import { Card, Table, Badge } from 'react-bootstrap';

const deals = [
  { id: 1, client: 'OOO "ОЦЕЛОТ"', clientInitial: 'ОО', amount: '450,000 $', status: 'Успешно', date: '24 Окт 2023', bgColor: '#e3f2fd', textColor: '#0059bb' },
  { id: 2, client: 'ТНК-BP Холдинг', clientInitial: 'ТС', amount: '125,000 $', status: 'В процессе', date: '23 Окт 2023', bgColor: '#e8f5e9', textColor: '#006e25' },
  { id: 3, client: 'ИП Иванов И.И.', clientInitial: 'ИИ', amount: '12,500 $', status: 'Отменено', date: '22 Окт 2023', bgColor: '#f5f5f5', textColor: '#414754' },
];

const getStatusBadge = (status) => {
  switch (status) {
    case 'Успешно':
      return <Badge bg="transparent" className="text-success" style={{ backgroundColor: 'rgba(128, 249, 139, 0.4) !important', color: 'var(--success-green) !important', padding: '6px 12px', borderRadius: '20px' }}>Успешно</Badge>;
    case 'В процессе':
      return <Badge bg="transparent" className="text-warning" style={{ backgroundColor: 'rgba(255, 218, 214, 0.4) !important', color: 'var(--warning-orange) !important', padding: '6px 12px', borderRadius: '20px' }}>В процессе</Badge>;
    case 'Отменено':
      return <Badge bg="transparent" className="text-danger" style={{ backgroundColor: 'rgba(255, 218, 214, 0.4) !important', color: 'var(--danger-red) !important', padding: '6px 12px', borderRadius: '20px' }}>Отменено</Badge>;
    default:
      return null;
  }
};

const RecentDealsTable = () => {
  return (
    <Card className="border-0 shadow-sm-custom rounded-xl mt-4 mb-4">
      <Card.Body className="p-0">
        <div className="d-flex justify-content-between align-items-center p-4 pb-3">
          <h4 className="fw-semibold mb-0" style={{ fontSize: '20px', color: 'var(--text-primary)' }}>Последние сделки</h4>
          <a href="#" className="text-decoration-none fw-bold" style={{ fontSize: '14px', color: 'var(--accent-blue)' }}>Смотреть все</a>
        </div>
        
        <Table hover responsive className="mb-0 border-0">
          <thead style={{ backgroundColor: '#f3f4f5' }}>
            <tr>
              <th className="border-0 text-muted text-uppercase fw-semibold ps-4 py-3" style={{ fontSize: '12px', letterSpacing: '0.5px' }}>КЛИЕНТ</th>
              <th className="border-0 text-muted text-uppercase fw-semibold py-3" style={{ fontSize: '12px', letterSpacing: '0.5px' }}>СУММА</th>
              <th className="border-0 text-muted text-uppercase fw-semibold py-3" style={{ fontSize: '12px', letterSpacing: '0.5px' }}>СТАТУС</th>
              <th className="border-0 text-muted text-uppercase fw-semibold pe-4 py-3" style={{ fontSize: '12px', letterSpacing: '0.5px' }}>ДАТА</th>
            </tr>
          </thead>
          <tbody>
            {deals.map((deal) => (
              <tr key={deal.id} className="align-middle border-bottom">
                <td className="ps-4 py-3 border-0">
                  <div className="d-flex align-items-center gap-3">
                    <div className="rounded-circle d-flex align-items-center justify-content-center fw-bold" style={{ width: '40px', height: '40px', backgroundColor: deal.bgColor, color: deal.textColor }}>
                      {deal.clientInitial}
                    </div>
                    <div>
                      <div className="fw-bold" style={{ fontSize: '14px', color: 'var(--text-primary)' }}>{deal.client}</div>
                      <div className="text-muted" style={{ fontSize: '12px' }}>{deal.client}</div>
                    </div>
                  </div>
                </td>
                <td className="py-3 border-0 fw-bold" style={{ fontSize: '14px', color: 'var(--text-primary)' }}>{deal.amount}</td>
                <td className="py-3 border-0">{getStatusBadge(deal.status)}</td>
                <td className="pe-4 py-3 border-0 text-muted" style={{ fontSize: '14px' }}>{deal.date}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card.Body>
    </Card>
  );
};

export default RecentDealsTable;
