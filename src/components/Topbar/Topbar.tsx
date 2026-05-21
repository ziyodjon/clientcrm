import React from 'react';
import { FiSearch, FiBell, FiHelpCircle } from 'react-icons/fi';
import { InputGroup, Form } from 'react-bootstrap';

const Topbar = ({ searchPlaceholder }) => {
  return (
    <header className="d-flex align-items-center justify-content-between px-4 py-3 bg-white" style={{ height: '72px' }}>
      <div className="d-flex align-items-center" style={{ width: '400px' }}>
        <InputGroup className="bg-light rounded-pill px-3 py-2 d-flex align-items-center" style={{ border: 'none', backgroundColor: '#f3f4f5' }}>
          <FiSearch className="text-muted me-2" size={18} />
          <Form.Control
            placeholder={searchPlaceholder || "Поиск по системе..."}
            aria-label="Поиск по системе"
            className="bg-transparent border-0 shadow-none p-0"
            style={{ fontSize: '14px' }}
          />
        </InputGroup>
      </div>

      <div className="d-flex align-items-center gap-4">
        <div className="d-flex align-items-center gap-3">
          <button className="btn btn-link text-muted p-0 border-0 text-decoration-none">
            <FiBell size={20} />
          </button>
          <button className="btn btn-link text-muted p-0 border-0 text-decoration-none">
            <FiHelpCircle size={20} />
          </button>
        </div>

        <div className="vr text-muted opacity-25" style={{ height: '32px' }}></div>

        <div className="d-flex align-items-center gap-3 cursor-pointer">
          <div className="text-end">
            <div className="fw-bold" style={{ fontSize: '14px', lineHeight: '1', color: 'var(--text-primary)' }}>Александр В.</div>
            <div className="text-muted" style={{ fontSize: '12px' }}>Менеджер</div>
          </div>
          <div className="rounded-circle overflow-hidden shadow-sm" style={{ width: '40px', height: '40px', border: '2px solid white' }}>
            <img src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="Александр В." className="w-100 h-100 object-fit-cover" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
