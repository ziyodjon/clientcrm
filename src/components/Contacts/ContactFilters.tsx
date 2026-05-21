import React from 'react';
import { Row, Col, Form, Button } from 'react-bootstrap';
import { FiFilter, FiDownload } from 'react-icons/fi';

const ContactFilters = () => {
  return (
    <div className="d-flex align-items-center gap-3 mb-4">
      <div className="bg-white rounded-3 p-3 shadow-sm-custom border flex-grow-1" style={{ borderColor: 'var(--border-color)', maxWidth: '240px' }}>
        <div className="text-muted fw-semibold mb-2" style={{ fontSize: '12px' }}>Статус</div>
        <Form.Select className="border-0 shadow-none p-0 fw-semibold" style={{ color: 'var(--text-primary)', cursor: 'pointer' }}>
          <option>Все статусы</option>
          <option>Активен</option>
          <option>Потенциальный</option>
          <option>В ожидании</option>
        </Form.Select>
      </div>

      <div className="bg-white rounded-3 p-3 shadow-sm-custom border flex-grow-1" style={{ borderColor: 'var(--border-color)', maxWidth: '240px' }}>
        <div className="text-muted fw-semibold mb-2" style={{ fontSize: '12px' }}>Сумма сделок</div>
        <Form.Select className="border-0 shadow-none p-0 fw-semibold" style={{ color: 'var(--text-primary)', cursor: 'pointer' }}>
          <option>Любая сумма</option>
          <option>&gt; 100 000 $</option>
          <option>&gt; 500 000 $</option>
        </Form.Select>
      </div>

      <div className="bg-white rounded-3 p-3 shadow-sm-custom border flex-grow-1" style={{ borderColor: 'var(--border-color)', maxWidth: '240px' }}>
        <div className="text-muted fw-semibold mb-2" style={{ fontSize: '12px' }}>Дата контакта</div>
        <Form.Select className="border-0 shadow-none p-0 fw-semibold" style={{ color: 'var(--text-primary)', cursor: 'pointer' }}>
          <option>За все время</option>
          <option>За сегодня</option>
          <option>За месяц</option>
        </Form.Select>
      </div>

      <div className="ms-auto d-flex gap-3 h-100 align-items-stretch">
        <Button variant="light" className="d-flex align-items-center gap-2 px-4 rounded-3 fw-semibold border-0" style={{ backgroundColor: '#e7e8e9', color: 'var(--text-secondary)' }}>
          <FiFilter />
          СБРОСИТЬ
        </Button>
        <Button variant="success" className="d-flex align-items-center justify-content-center px-4 rounded-3 border-0" style={{ backgroundColor: '#80f98b', color: '#006e25' }}>
          <FiDownload size={20} />
        </Button>
      </div>
    </div>
  );
};

export default ContactFilters;
