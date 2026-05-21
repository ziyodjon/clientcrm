import React from 'react';
import { Card, Table, Badge, Pagination } from 'react-bootstrap';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const contacts = [
  { id: 1, name: 'D ä', email: 'm.sokolov@example.com', company: 'ТНК-ВР Холдинг\nГруппа', status: 'Активен', lastContact: 'Сегодня, 14:20', totalDeals: '450\n000 $', initial: 'D ä', bgColor: '#0059bb', textColor: 'white' },
  { id: 2, name: 'ÀÜÜF BJÚKjBF', email: 'anna.v@design-pro.ru', company: 'Дизайн студия', status: 'Потенциальный', lastContact: '15 Окт 2023', totalDeals: '125\n000 $', initial: 'АВ', bgColor: '#fde8e8', textColor: '#ba1a1a' },
  { id: 3, name: 'До UoßUã\nÂUkuoÚÜ', email: 'dima@nikitin.pro', company: 'ИП Никитин', status: 'В ожидании', lastContact: '12 Окт 2023', totalDeals: '0 $', initial: 'ДА', bgColor: '#e7e8e9', textColor: '#414754' },
  { id: 4, name: 'AÚHÜF åỤT ÜHцJBF', email: 'elena@retail-solutions.com', company: 'Retail\nSolutions', status: 'Активен', lastContact: 'Вчера, 10:15', totalDeals: '2 100\n000 $', avatar: 'https://i.pravatar.cc/150?img=5', initial: '', bgColor: 'transparent', textColor: 'black' },
];

const getStatusBadge = (status) => {
  switch (status) {
    case 'Активен':
      return <Badge bg="transparent" className="text-uppercase fw-bold" style={{ backgroundColor: '#80f98b', color: '#006e25', padding: '6px 12px', borderRadius: '20px', letterSpacing: '0.5px', fontSize: '10px' }}>Активен</Badge>;
    case 'Потенциальный':
      return <Badge bg="transparent" className="text-uppercase fw-bold" style={{ backgroundColor: '#fdf3e8', color: '#954500', padding: '6px 12px', borderRadius: '20px', letterSpacing: '0.5px', fontSize: '10px' }}>Потенциальный</Badge>;
    case 'В ожидании':
      return <Badge bg="transparent" className="text-uppercase fw-bold" style={{ backgroundColor: '#e7e8e9', color: '#414754', padding: '6px 12px', borderRadius: '20px', letterSpacing: '0.5px', fontSize: '10px' }}>В ожидании</Badge>;
    default:
      return null;
  }
};

const ContactTable = () => {
  return (
    <Card className="border-0 shadow-sm-custom rounded-xl mb-4">
      <Card.Body className="p-0">
        <Table hover responsive className="mb-0 border-0">
          <thead style={{ backgroundColor: '#f3f4f5' }}>
            <tr>
              <th className="border-0 text-muted text-uppercase fw-semibold ps-4 py-3" style={{ fontSize: '12px', letterSpacing: '0.5px' }}>ИМЯ КЛИЕНТА</th>
              <th className="border-0 text-muted text-uppercase fw-semibold py-3" style={{ fontSize: '12px', letterSpacing: '0.5px' }}>КОМПАНИЯ</th>
              <th className="border-0 text-muted text-uppercase fw-semibold py-3" style={{ fontSize: '12px', letterSpacing: '0.5px' }}>СТАТУС</th>
              <th className="border-0 text-muted text-uppercase fw-semibold py-3" style={{ fontSize: '12px', letterSpacing: '0.5px' }}>ПОСЛЕДНИЙ КОНТАКТ</th>
              <th className="border-0 text-muted text-uppercase fw-semibold pe-4 py-3" style={{ fontSize: '12px', letterSpacing: '0.5px' }}>ВСЕГО СДЕЛОК</th>
            </tr>
          </thead>
          <tbody>
            {contacts.map((contact) => (
              <tr key={contact.id} className="align-middle border-bottom">
                <td className="ps-4 py-4 border-0">
                  <div className="d-flex align-items-center gap-3">
                    <div className="rounded-circle d-flex align-items-center justify-content-center fw-bold overflow-hidden" style={{ width: '48px', height: '48px', backgroundColor: contact.bgColor, color: contact.textColor, fontSize: '16px' }}>
                      {contact.avatar ? <img src={contact.avatar} alt="avatar" className="w-100 h-100 object-fit-cover" /> : contact.initial}
                    </div>
                    <div>
                      <div className="fw-bold" style={{ fontSize: '15px', color: 'var(--text-primary)', whiteSpace: 'pre-line' }}>{contact.name}</div>
                      <div className="text-muted" style={{ fontSize: '13px' }}>{contact.email}</div>
                    </div>
                  </div>
                </td>
                <td className="py-4 border-0" style={{ fontSize: '15px', color: 'var(--text-primary)', whiteSpace: 'pre-line' }}>{contact.company}</td>
                <td className="py-4 border-0">{getStatusBadge(contact.status)}</td>
                <td className="py-4 border-0 text-primary" style={{ fontSize: '15px', color: 'var(--text-primary)' }}>{contact.lastContact}</td>
                <td className="pe-4 py-4 border-0 fw-bold" style={{ fontSize: '15px', color: 'var(--accent-blue)', whiteSpace: 'pre-line' }}>{contact.totalDeals}</td>
              </tr>
            ))}
          </tbody>
        </Table>
        
        {/* Pagination Footer */}
        <div className="d-flex justify-content-between align-items-center p-4 bg-light" style={{ borderBottomLeftRadius: '12px', borderBottomRightRadius: '12px', backgroundColor: '#f8f9fa' }}>
          <div className="text-muted" style={{ fontSize: '14px' }}>Показано 1-4 из 124 контактов</div>
          <div className="d-flex align-items-center gap-2">
            <button className="btn btn-link text-muted p-1 border-0 text-decoration-none"><FiChevronLeft size={20} /></button>
            <div className="d-flex align-items-center gap-1">
              <button className="btn btn-primary rounded d-flex align-items-center justify-content-center p-0 fw-semibold shadow-sm" style={{ width: '32px', height: '32px', fontSize: '14px', backgroundColor: 'var(--accent-blue)', border: 'none' }}>1</button>
              <button className="btn btn-light rounded d-flex align-items-center justify-content-center p-0 fw-semibold text-dark bg-transparent border-0" style={{ width: '32px', height: '32px', fontSize: '14px' }}>2</button>
              <button className="btn btn-light rounded d-flex align-items-center justify-content-center p-0 fw-semibold text-dark bg-transparent border-0" style={{ width: '32px', height: '32px', fontSize: '14px' }}>3</button>
              <span className="text-muted mx-1">...</span>
              <button className="btn btn-light rounded d-flex align-items-center justify-content-center p-0 fw-semibold text-dark bg-transparent border-0" style={{ width: '32px', height: '32px', fontSize: '14px' }}>31</button>
            </div>
            <button className="btn btn-link text-muted p-1 border-0 text-decoration-none"><FiChevronRight size={20} /></button>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
};

export default ContactTable;
