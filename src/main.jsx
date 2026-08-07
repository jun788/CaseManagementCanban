import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  FluentProvider,
  webLightTheme,
  Button,
  Input,
  Dropdown,
  Option,
  Badge,
  Card,
  CardHeader,
  Text,
  Tooltip
} from '@fluentui/react-components';
import {
  AlertRegular,
  BotRegular,
  CalendarClockRegular,
  CheckmarkCircleRegular,
  ClockRegular,
  DismissRegular,
  FilterRegular,
  MailRegular,
  MoreVerticalRegular,
  PeopleTeamRegular,
  SearchRegular,
  ShieldRegular,
  SparkleRegular,
  WarningRegular
} from '@fluentui/react-icons';
import { initialCases } from './mockCases.js';
import { classifyCase, getKpis, getPendingActions } from './aiRules.js';
import './styles.css';

const STATUSES = [
  { key: 'Initial Contact Pending', short: 'Initial Contact Pending', tone: 'blue' },
  { key: 'Investigation', short: 'Investigation', tone: 'amber' },
  { key: 'Waiting on Customer Response', short: 'Waiting on Customer Response', tone: 'purple' },
  { key: 'Pending on PG', short: 'Pending on PG', tone: 'orange' },
  { key: 'Waiting on Customer Confirmation', short: 'Waiting on Customer Confirmation', tone: 'green' }
];

function App() {
  const [cases, setCases] = useState(() => initialCases.map(c => ({ ...c, ai: classifyCase(c) })));
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [ownerFilter, setOwnerFilter] = useState('My View');
  const [selectedCaseId, setSelectedCaseId] = useState(cases[2]?.caseId);
  const [draggedCaseId, setDraggedCaseId] = useState(null);

  const selectedCase = cases.find(c => c.caseId === selectedCaseId) || cases[0];

  const filteredCases = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cases.filter(c => {
      const matchesQuery = !q || [c.caseId, c.title, c.customer, c.owner, c.product, c.ai.reason]
        .join(' ')
        .toLowerCase()
        .includes(q);
      const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
      const matchesOwner = ownerFilter === 'All Cases' || c.owner === 'You';
      return matchesQuery && matchesStatus && matchesOwner;
    });
  }, [cases, query, statusFilter, ownerFilter]);

  const kpis = useMemo(() => getKpis(filteredCases), [filteredCases]);
  const pendingActions = useMemo(() => getPendingActions(filteredCases), [filteredCases]);

  function updateStatus(caseId, newStatus) {
    setCases(prev => prev.map(c => {
      if (c.caseId !== caseId) return c;
      const next = {
        ...c,
        status: newStatus,
        timeline: [
          { label: `Status moved to ${newStatus}`, time: 'Just now' },
          ...c.timeline
        ]
      };
      return { ...next, ai: classifyCase(next) };
    }));
  }

  function handleDrop(status) {
    if (draggedCaseId) {
      updateStatus(draggedCaseId, status);
      setDraggedCaseId(null);
    }
  }

  return (
    <FluentProvider theme={webLightTheme}>
      <div className="app-shell">
        <header className="topbar">
          <div className="brand">
            <Button appearance="transparent" icon={<MoreVerticalRegular />} aria-label="Menu" />
            <div>
              <h1>Case Management Kanban</h1>
              <span>AI-powered case status visualisation for Support Engineers</span>
            </div>
          </div>
          <div className="topbar-actions">
            <Input
              className="search"
              placeholder="Search cases..."
              value={query}
              onChange={(_, data) => setQuery(data.value)}
              contentBefore={<SearchRegular />}
            />
            <Tooltip content="Demo alerts" relationship="label">
              <Button appearance="subtle" icon={<AlertRegular />} />
            </Tooltip>
            <div className="avatar">JY</div>
          </div>
        </header>

        <main className="content-grid">
          <section className="left-hero panel">
            <div className="hero-copy">
              <p className="eyebrow">Phase 1 MVP Demo</p>
              <h2>AI-powered case status visualisation for Support Engineers</h2>
              <p>
                Automatically detect and highlight case status to drive proactive actions,
                avoid idle cases, reduce delay and improve customer outcomes.
              </p>
            </div>
            <div className="hero-visual">
              <div className="monitor">
                <div className="mini-board">
                  <span></span><span></span><span></span><span></span><span></span><span></span>
                </div>
              </div>
              <div className="bot"><BotRegular /><b>AI</b></div>
            </div>
          </section>

          <section className="dashboard panel">
            <div className="kpi-grid">
              <Kpi title="My Cases" value={kpis.myCases} icon={<ShieldRegular />} tone="blue" />
              <Kpi title="Overdue" value={kpis.overdue} icon={<WarningRegular />} tone="red" />
              <Kpi title="Due Today" value={kpis.dueToday} icon={<CalendarClockRegular />} tone="amber" />
              <Kpi title="At Risk" value={kpis.atRisk} icon={<ClockRegular />} tone="purple" />
              <div className="filters-card">
                <Dropdown value={ownerFilter} selectedOptions={[ownerFilter]} onOptionSelect={(_, d) => setOwnerFilter(d.optionValue)}>
                  <Option value="My View">My View</Option>
                  <Option value="All Cases">All Cases</Option>
                </Dropdown>
                <Dropdown value={statusFilter} selectedOptions={[statusFilter]} onOptionSelect={(_, d) => setStatusFilter(d.optionValue)}>
                  <Option value="All">All statuses</Option>
                  {STATUSES.map(s => <Option key={s.key} value={s.key}>{s.key}</Option>)}
                </Dropdown>
                <Button icon={<FilterRegular />}>Filters</Button>
              </div>
            </div>

            <div className="kanban-board">
              {STATUSES.map(status => {
                const columnCases = filteredCases.filter(c => c.status === status.key);
                return (
                  <section
                    key={status.key}
                    className={`kanban-column ${status.tone}`}
                    onDragOver={e => e.preventDefault()}
                    onDrop={() => handleDrop(status.key)}
                  >
                    <div className="column-header">
                      <h3>{status.short}</h3>
                      <Badge appearance="filled">{columnCases.length}</Badge>
                    </div>
                    <div className="cards-stack">
                      {columnCases.slice(0, 4).map(c => (
                        <CaseCard
                          key={c.caseId}
                          caseItem={c}
                          selected={selectedCase?.caseId === c.caseId}
                          onSelect={() => setSelectedCaseId(c.caseId)}
                          onDragStart={() => setDraggedCaseId(c.caseId)}
                        />
                      ))}
                      {columnCases.length > 4 && <button className="more-link">+ {columnCases.length - 4} more</button>}
                      {columnCases.length === 0 && <div className="empty-column">Drop cases here</div>}
                    </div>
                  </section>
                );
              })}
            </div>

            <ActionQueue cases={pendingActions} onSelect={setSelectedCaseId} />
          </section>

          <section className="business-value panel">
            <SectionTitle icon={<SparkleRegular />} title="Business Value" />
            <div className="value-grid">
              <Value icon="🎯" title="Improve visibility" text="Real-time status and priority focus" />
              <Value icon="⏱️" title="Reduce idle time" text="Highlight overdue and engineer pending cases" />
              <Value icon="⚠️" title="Proactive actions" text="Recommend next best action" />
              <Value icon="📈" title="Faster resolution" text="Drive cases to the right next step" />
              <Value icon="📋" title="Data insights" text="Trend and operational improvement" />
            </div>
          </section>

          <section className="solution panel">
            <SectionTitle icon={<BotRegular />} title="Solution Overview" />
            <p>
              The demo ingests mock case data, applies an AI-style rule engine and displays
              the case in a Kanban board. Each card includes status, risk, reason and a recommended action.
            </p>
            <div className="flow">
              <FlowBox title="DfM Case Status" detail="Dynamics 365" />
              <span>→</span>
              <FlowBox title="Email Communication" detail="Outlook / Graph" />
              <span>→</span>
              <FlowBox title="AI Status Detection" detail="Rules + LLM ready" active />
              <span>→</span>
              <FlowBox title="Kanban Board" detail="React + Fluent UI" />
            </div>
          </section>

          <section className="architecture panel">
            <SectionTitle icon={<PeopleTeamRegular />} title="Architecture - High Level" />
            <div className="architecture-row">
              <FlowBox title="Case Data" detail="Mock JSON" />
              <span>→</span>
              <FlowBox title="AI Rules Engine" detail="src/aiRules.js" active />
              <span>→</span>
              <FlowBox title="Status Service" detail="Local state" />
              <span>→</span>
              <FlowBox title="Kanban App" detail="React UI" />
            </div>
          </section>

          <section className="side-info panel">
            <SectionTitle icon={<CheckmarkCircleRegular />} title="Key Features" />
            <ul className="feature-list">
              <li>AI-style automatic status detection</li>
              <li>Five support case statuses</li>
              <li>SLA, overdue and at-risk indicators</li>
              <li>Search, saved view and status filter</li>
              <li>Pending action queue</li>
              <li>Case summary and timeline side panel</li>
            </ul>
          </section>

          <CaseDetails caseItem={selectedCase} onClose={() => setSelectedCaseId(null)} />

          <section className="implementation panel">
            <SectionTitle icon={<SparkleRegular />} title="Implementation Approach - Demo First" />
            <div className="steps">
              <Step title="Connect" text="Mock data now" />
              <Step title="Ingest" text="Normalise fields" />
              <Step title="Classify" text="AI rules engine" />
              <Step title="Build" text="Kanban UI" />
              <Step title="Test" text="Demo scenarios" />
              <Step title="Go Live" text="API integration" />
            </div>
          </section>

          <section className="roadmap panel">
            <SectionTitle icon={<CalendarClockRegular />} title="Roadmap" />
            <div className="roadmap-grid">
              <Roadmap phase="Phase 1" title="MVP" items={["Five status Kanban", "AI status detection", "Basic filters and alerts"]} />
              <Roadmap phase="Phase 2" title="Enhancements" items={["Advanced AI review", "SLA and risk analytics", "Notifications and reminders"]} />
              <Roadmap phase="Phase 3" title="Advanced Insights" items={["Power BI dashboards", "Predictive idle detection", "Continuous improvement"]} />
            </div>
          </section>
        </main>

        <footer className="outcome-bar">
          ⭐ Outcome: Proactive case management • Reduced idle time • Faster resolution • Better customer experience • Higher engineer productivity
        </footer>
      </div>
    </FluentProvider>
  );
}

function Kpi({ title, value, icon, tone }) {
  return (
    <div className={`kpi ${tone}`}>
      <div>{icon}</div>
      <span>{title}</span>
      <strong>{value}</strong>
    </div>
  );
}

function CaseCard({ caseItem, selected, onSelect, onDragStart }) {
  return (
    <Card
      className={`case-card ${selected ? 'selected' : ''} ${caseItem.ai.risk.toLowerCase()}`}
      draggable
      onDragStart={onDragStart}
      onClick={onSelect}
    >
      <CardHeader
        header={<Text weight="semibold" className="case-id">{caseItem.caseId}</Text>}
        action={<MoreVerticalRegular />}
      />
      <h4>{caseItem.title}</h4>
      <p>{caseItem.customer}</p>
      <p>Owner: {caseItem.owner}</p>
      <div className="case-meta">
        <span><MailRegular /> {caseItem.ai.actionLabel}</span>
        <span>{caseItem.lastActivity}</span>
      </div>
      <div className="risk-row">
        <Badge appearance={caseItem.ai.risk === 'Overdue' ? 'filled' : 'outline'} color={caseItem.ai.risk === 'Overdue' ? 'danger' : 'important'}>
          {caseItem.ai.risk}
        </Badge>
        <span>{caseItem.ai.confidence}% confidence</span>
      </div>
    </Card>
  );
}

function ActionQueue({ cases, onSelect }) {
  return (
    <section className="action-queue">
      <div className="queue-header">
        <h3><AlertRegular /> Pending Action on Engineer Side</h3>
        <Badge appearance="filled" color="danger">{cases.length}</Badge>
      </div>
      {cases.slice(0, 3).map(c => (
        <div className="queue-row" key={c.caseId}>
          <button onClick={() => onSelect(c.caseId)}>{c.caseId}</button>
          <span>{c.title}</span>
          <span>{c.customer}</span>
          <Badge color="danger" appearance="tint">{c.ai.risk}</Badge>
          <span>{c.ai.recommendedAction}</span>
          <Button size="small" appearance="primary" onClick={() => onSelect(c.caseId)}>Take Action</Button>
        </div>
      ))}
    </section>
  );
}

function CaseDetails({ caseItem, onClose }) {
  if (!caseItem) return null;
  return (
    <section className="details-panel panel">
      <div className="details-header">
        <h3>Case Details</h3>
        <Button appearance="subtle" icon={<DismissRegular />} onClick={onClose} />
      </div>
      <p className="case-id">{caseItem.caseId}</p>
      <h4>{caseItem.title}</h4>
      <p>{caseItem.customer}</p>
      <dl>
        <dt>Status</dt><dd><Badge appearance="tint">{caseItem.status}</Badge></dd>
        <dt>Detected by AI</dt><dd>{caseItem.detectedAt}</dd>
        <dt>Reason</dt><dd>{caseItem.ai.reason}</dd>
        <dt>Recommended action</dt><dd>{caseItem.ai.recommendedAction}</dd>
        <dt>Product</dt><dd>{caseItem.product}</dd>
      </dl>
      <h4>Recent Activity</h4>
      <div className="timeline">
        {caseItem.timeline.map((item, i) => (
          <div className="timeline-item" key={`${item.label}-${i}`}>
            <span></span>
            <div><b>{item.label}</b><small>{item.time}</small></div>
          </div>
        ))}
      </div>
    </section>
  );
}

function SectionTitle({ icon, title }) {
  return <h3 className="section-title">{icon} {title}</h3>;
}

function Value({ icon, title, text }) {
  return <div className="value"><span>{icon}</span><b>{title}</b><small>{text}</small></div>;
}

function FlowBox({ title, detail, active }) {
  return <div className={`flow-box ${active ? 'active' : ''}`}><b>{title}</b><small>{detail}</small></div>;
}

function Step({ title, text }) {
  return <div className="step"><div>{title}</div><small>{text}</small></div>;
}

function Roadmap({ phase, title, items }) {
  return <div className="roadmap-card"><b>{phase}</b><h4>{title}</h4><ul>{items.map(i => <li key={i}>{i}</li>)}</ul></div>;
}

createRoot(document.getElementById('root')).render(<App />);
