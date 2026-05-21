import React, { useState } from 'react';
import { Button, ButtonGroup } from 'react-bootstrap';
import { FiTrendingUp, FiFilter, FiList, FiGrid } from 'react-icons/fi';
import DealColumn from '../components/Deals/DealColumn';

const columnsData = [
  {
    id: 'primary',
    title: 'Первичный контакт',
    count: 5,
    color: '#0059bb',
    deals: [
      {
        id: 1,
        title: 'Внедрение ERP "ТехноПром"',
        contact: 'Игорь Соколов',
        contactType: 'person' as const,
        amount: '450 000 ₽',
        priority: 'new' as const,
        time: '12:30',
        avatars: ['https://i.pravatar.cc/150?img=11'],
      },
      {
        id: 2,
        title: 'Разработка мобильного приложения',
        contact: 'ООО "Глобал Софт"',
        contactType: 'company' as const,
        amount: '1 200 000 ₽',
        priority: 'lead' as const,
        avatars: ['https://i.pravatar.cc/150?img=12'],
      },
    ],
  },
  {
    id: 'negotiations',
    title: 'Переговоры',
    count: 3,
    color: '#954500',
    deals: [
      {
        id: 3,
        title: 'Лицензии Nexus CRM (50 шт)',
        contact: 'Марина Петрова',
        contactType: 'person' as const,
        amount: '750 000 ₽',
        priority: 'important' as const,
        avatars: ['https://i.pravatar.cc/150?img=5', 'https://i.pravatar.cc/150?img=8'],
      },
    ],
  },
  {
    id: 'prepayment',
    title: 'Предоплат/Начин',
    count: 8,
    color: '#006e25',
    deals: [
      {
        id: 4,
        title: 'Поставка оборудования Cisco',
        contact: 'ЗАО "Спектр"',
        contactType: 'company' as const,
        amount: '2 890 000 ₽',
        priority: 'waiting' as const,
        avatars: ['https://i.pravatar.cc/150?img=3'],
      },
    ],
  },
];

const Deals: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'board' | 'list'>('board');

  return (
    <div className="d-flex flex-column">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-start mb-4">
        <div>
          <h2 className="fw-bold mb-1" style={{ color: 'var(--text-primary)' }}>Воронка продаж</h2>
          <div className="d-flex align-items-center gap-3 text-muted" style={{ fontSize: '14px' }}>
            <span className="d-flex align-items-center gap-1">
              <FiTrendingUp size={14} />
              Активных сделок: <strong className="text-dark">24</strong>
            </span>
            <span>•</span>
            <span>Общая сумма: <strong className="text-dark">12.4 млн ₽</strong></span>
          </div>
        </div>

        <div className="d-flex align-items-center gap-3">
          <ButtonGroup>
            <Button
              variant={activeTab === 'board' ? 'primary' : 'light'}
              className="fw-semibold px-4 py-2 border-0 d-flex align-items-center gap-2"
              style={activeTab === 'board' ? { backgroundColor: 'var(--accent-blue)' } : { backgroundColor: '#e7e8e9', color: 'var(--text-secondary)' }}
              onClick={() => setActiveTab('board')}
            >
              <FiGrid size={16} />
              Доска
            </Button>
            <Button
              variant={activeTab === 'list' ? 'primary' : 'light'}
              className="fw-semibold px-4 py-2 border-0 d-flex align-items-center gap-2"
              style={activeTab === 'list' ? { backgroundColor: 'var(--accent-blue)' } : { backgroundColor: '#e7e8e9', color: 'var(--text-secondary)' }}
              onClick={() => setActiveTab('list')}
            >
              <FiList size={16} />
              Список
            </Button>
          </ButtonGroup>
          <Button
            variant="light"
            className="fw-semibold px-4 py-2 border-0 d-flex align-items-center gap-2"
            style={{ backgroundColor: '#e7e8e9', color: 'var(--text-secondary)' }}
          >
            <FiFilter size={16} />
            Фильтры
          </Button>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="d-flex gap-4" style={{ overflowX: 'auto', paddingBottom: '16px' }}>
        {columnsData.map((col) => (
          <DealColumn
            key={col.id}
            title={col.title}
            count={col.count}
            color={col.color}
            deals={col.deals}
          />
        ))}
      </div>
    </div>
  );
};

export default Deals;
