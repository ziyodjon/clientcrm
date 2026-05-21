import React, { useState } from 'react';
import { Nav, Modal, Button, Form } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';
import { FiGrid, FiUsers, FiCheckCircle, FiBarChart2, FiSettings, FiPlus } from 'react-icons/fi';
import { IoHandRightOutline } from 'react-icons/io5';

const Sidebar = () => {
  const [showModal, setShowModal] = useState(false);

  const handleClose = () => setShowModal(false);
  const handleShow = () => setShowModal(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    handleClose();
  };

  return (
    <>
      <div className="d-flex flex-column flex-shrink-0 p-3 bg-white border-end h-100" style={{ width: '280px', position: 'fixed', left: 0, top: 0, bottom: 0, zIndex: 10 }}>
        <a href="/" className="d-flex align-items-center mb-3 mb-md-0 me-md-auto link-dark text-decoration-none px-3 pt-2">
          <div className="bg-primary rounded text-white d-flex align-items-center justify-content-center me-2" style={{ width: '32px', height: '32px' }}>
            <FiGrid size={18} />
          </div>
          <div className="d-flex flex-column">
            <span className="fs-5 fw-bold" style={{ color: 'var(--accent-blue)', lineHeight: '1.2' }}>Nexus CRM</span>
            <span className="text-muted" style={{ fontSize: '11px' }}>Система управления</span>
          </div>
        </a>
        <hr className="my-4 text-muted opacity-25" />
        <Nav className="nav-pills flex-column mb-auto gap-1">
          <Nav.Item>
            <Nav.Link as={NavLink} to="/" end className="sidebar-link d-flex align-items-center rounded-3 px-3 py-2">
              <FiGrid className="me-3 sidebar-icon" size={20} />
              <span>Дашборд</span>
            </Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link as={NavLink} to="/contacts" className="sidebar-link d-flex align-items-center rounded-3 px-3 py-2">
              <FiUsers className="me-3 sidebar-icon" size={20} />
              <span>Контакты</span>
            </Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link as={NavLink} to="/deals" className="sidebar-link d-flex align-items-center rounded-3 px-3 py-2">
              <IoHandRightOutline className="me-3 sidebar-icon" size={20} />
              <span>Сделки</span>
            </Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link as={NavLink} to="/tasks" className="sidebar-link d-flex align-items-center rounded-3 px-3 py-2">
              <FiCheckCircle className="me-3 sidebar-icon" size={20} />
              <span>Задачи</span>
            </Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link as={NavLink} to="/reports" className="sidebar-link d-flex align-items-center rounded-3 px-3 py-2">
              <FiBarChart2 className="me-3 sidebar-icon" size={20} />
              <span>Отчеты</span>
            </Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link as={NavLink} to="/settings" className="sidebar-link d-flex align-items-center rounded-3 px-3 py-2">
              <FiSettings className="me-3 sidebar-icon" size={20} />
              <span>Настройки</span>
            </Nav.Link>
          </Nav.Item>
        </Nav>
        <hr className="my-3 text-muted opacity-25" />
        <div className="mt-auto px-2">
          <button onClick={handleShow} className="btn btn-primary w-100 rounded-3 py-2 d-flex align-items-center justify-content-center fw-semibold" style={{ backgroundColor: 'var(--accent-blue)' }}>
            <FiPlus className="me-2" size={18} /> Новая сделка
          </button>
        </div>
      </div>

      <Modal show={showModal} onHide={handleClose} centered>
        <Modal.Header closeButton className="border-0 pb-0">
          <Modal.Title className="fw-bold" style={{ color: 'var(--text-primary)' }}>Новая сделка</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit} id="newDealForm">
            <Form.Group className="mb-3">
              <Form.Label className="text-muted fw-semibold" style={{ fontSize: '13px' }}>НАЗВАНИЕ КЛИЕНТА</Form.Label>
              <Form.Control type="text" placeholder="Введите название компании или имя" required className="shadow-none rounded-3 py-2" />
            </Form.Group>
            
            <Form.Group className="mb-3">
              <Form.Label className="text-muted fw-semibold" style={{ fontSize: '13px' }}>СУММА СДЕЛКИ ($)</Form.Label>
              <Form.Control type="number" placeholder="0" required className="shadow-none rounded-3 py-2" />
            </Form.Group>
            
            <Form.Group className="mb-3">
              <Form.Label className="text-muted fw-semibold" style={{ fontSize: '13px' }}>СТАТУС</Form.Label>
              <Form.Select required className="shadow-none rounded-3 py-2">
                <option value="In progress">В процессе</option>
                <option value="Success">Успешно</option>
                <option value="Cancelled">Отменено</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="text-muted fw-semibold" style={{ fontSize: '13px' }}>ДАТА</Form.Label>
              <Form.Control type="date" required className="shadow-none rounded-3 py-2" />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer className="border-0 pt-0">
          <Button variant="light" onClick={handleClose} className="rounded-3 fw-semibold text-muted px-4 py-2 bg-light border-0">
            Отмена
          </Button>
          <Button variant="primary" type="submit" form="newDealForm" className="rounded-3 fw-semibold px-4 py-2 border-0" style={{ backgroundColor: 'var(--accent-blue)' }}>
            Сохранить
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default Sidebar;
