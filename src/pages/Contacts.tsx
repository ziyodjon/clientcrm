import React, { useState } from 'react';
import { Button, Modal, Form } from 'react-bootstrap';
import { FiUserPlus } from 'react-icons/fi';
import ContactFilters from '../components/Contacts/ContactFilters';
import ContactTable from '../components/Contacts/ContactTable';
import ContactStats from '../components/Contacts/ContactStats';

const Contacts = () => {
  const [showModal, setShowModal] = useState(false);

  const handleClose = () => setShowModal(false);
  const handleShow = () => setShowModal(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Logic to save the new contact would go here
    handleClose();
  };

  return (
    <>
      <div className="d-flex flex-column">
        {/* Header section */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2 className="fw-bold mb-1" style={{ color: 'var(--text-primary)' }}>Список контактов</h2>
            <p className="text-muted mb-0" style={{ fontSize: '14px' }}>Управляйте отношениями с клиентами и отслеживайте активность.</p>
          </div>
          
          <Button onClick={handleShow} variant="primary" className="d-flex align-items-center gap-2 fw-semibold px-4 py-2 rounded-3" style={{ backgroundColor: 'var(--accent-blue)', border: 'none' }}>
            <FiUserPlus size={18} />
            Добавить контакт
          </Button>
        </div>

        <ContactFilters />
        <ContactTable />
        <ContactStats />
      </div>

      <Modal show={showModal} onHide={handleClose} centered>
        <Modal.Header closeButton className="border-0 pb-0">
          <Modal.Title className="fw-bold" style={{ color: 'var(--text-primary)' }}>Новый контакт</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit} id="newContactForm">
            <Form.Group className="mb-3">
              <Form.Label className="text-muted fw-semibold" style={{ fontSize: '13px' }}>ИМЯ КЛИЕНТА</Form.Label>
              <Form.Control type="text" placeholder="Введите имя и фамилию" required className="shadow-none rounded-3 py-2" />
            </Form.Group>
            
            <Form.Group className="mb-3">
              <Form.Label className="text-muted fw-semibold" style={{ fontSize: '13px' }}>EMAIL</Form.Label>
              <Form.Control type="email" placeholder="example@mail.com" required className="shadow-none rounded-3 py-2" />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="text-muted fw-semibold" style={{ fontSize: '13px' }}>КОМПАНИЯ</Form.Label>
              <Form.Control type="text" placeholder="Название компании" required className="shadow-none rounded-3 py-2" />
            </Form.Group>
            
            <Form.Group className="mb-3">
              <Form.Label className="text-muted fw-semibold" style={{ fontSize: '13px' }}>СТАТУС</Form.Label>
              <Form.Select required className="shadow-none rounded-3 py-2">
                <option value="Active">Активен</option>
                <option value="Prospect">Потенциальный</option>
                <option value="Pending">В ожидании</option>
              </Form.Select>
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer className="border-0 pt-0">
          <Button variant="light" onClick={handleClose} className="rounded-3 fw-semibold text-muted px-4 py-2 bg-light border-0">
            Отмена
          </Button>
          <Button variant="primary" type="submit" form="newContactForm" className="rounded-3 fw-semibold px-4 py-2 border-0" style={{ backgroundColor: 'var(--accent-blue)' }}>
            Сохранить
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default Contacts;
