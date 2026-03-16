import React, { useState } from 'react';
import { Row, Col, Modal } from 'react-bootstrap';
import CustomerMasterLayout from '../../../../layouts/customer/CustomerMasterLayout';
import '../../../../assets/styles/customer/CustomerSubscription.css';

const PLANS = [
  { id:'basic',    name:'Basic',    quantity:'1 Litre / Day',  price:4500,  display:'PKR 4,500',  perLitre:'PKR 150/L', features:['Daily delivery','QR verification','Basic support'],     extras:0 },
  { id:'standard', name:'Standard', quantity:'2 Litres / Day', price:9000,  display:'PKR 9,000',  perLitre:'PKR 150/L', features:['Daily delivery','QR verification','Priority support'],  extras:1, current:true },
  { id:'family',   name:'Family',   quantity:'3 Litres / Day', price:13050, display:'PKR 13,050', perLitre:'PKR 145/L', features:['Daily delivery','QR verification','Priority support'],  extras:2 },
  { id:'premium',  name:'Premium',  quantity:'5 Litres / Day', price:21000, display:'PKR 21,000', perLitre:'PKR 140/L', features:['Daily delivery','QR verification','Dedicated support'], extras:3 },
];

const CURRENT_FEATURES = [
  { icon:'bi-truck',        label:'Daily delivery'     },
  { icon:'bi-qr-code-scan', label:'QR verification'    },
  { icon:'bi-headset',      label:'Priority support'   },
  { icon:'bi-shield-check', label:'Dispute resolution' },
];

/* ── Renew Modal ── */
const RenewModal = ({ show, onHide }) => (
  <Modal show={show} onHide={onHide} centered>
    <div className="csub-modal">
      <div className="csub-modal__header">
        <div><h6 className="csub-modal__title">Renew Your Plan</h6><p className="csub-modal__sub">Renew your Standard plan for another month</p></div>
        <button className="csub-modal__close" onClick={onHide}><i className="bi bi-x" /></button>
      </div>
      <div className="csub-modal__body">
        {[['Plan','Standard — 2L/Day'],['Cost','PKR 9,000/month'],['New Period','Mar 1 — Apr 1, 2026']].map(([l,v])=>(
          <div key={l} className="csub-detail-row"><span className="csub-detail-label">{l}</span><span className="csub-detail-value">{v}</span></div>
        ))}
        <div className="csub-modal__actions">
          <button className="csub-btn csub-btn--outline" onClick={onHide}>Cancel</button>
          <button className="csub-btn csub-btn--primary" onClick={onHide}>Confirm Renewal</button>
        </div>
      </div>
    </div>
  </Modal>
);

/* ── Change Plan Modal — list style ── */
const ChangePlanModal = ({ show, onHide, currentPrice, onSelect }) => {
  const [selected, setSelected] = useState(null);

  const PRICE_LABELS = { 4500:'Rs 500/mo', 9000:'Rs 1,000/mo', 13050:'Rs 1,500/mo', 21000:'Rs 2,500/mo' };

  const handleConfirm = () => {
    if (!selected || selected.current) return;
    onHide(); onSelect(selected); setSelected(null);
  };

  return (
    <Modal show={show} onHide={onHide} centered>
      <div className="csub-modal">
        <div className="csub-modal__header">
          <h6 className="csub-modal__title">Change Plan</h6>
          <button className="csub-modal__close" onClick={onHide}><i className="bi bi-x" /></button>
        </div>
        <div className="csub-modal__body--nopad">
          {PLANS.map(plan => {
            const isCurrent  = plan.current;
            const isSelected = selected?.id === plan.id;
            return (
              <div
                key={plan.id}
                className={`csub-planlist-item${isCurrent ? ' csub-planlist-item--current' : ''}${isSelected ? ' csub-planlist-item--selected' : ''}`}
                onClick={() => !isCurrent && setSelected(plan)}
              >
                <div className="csub-planlist-item__left">
                  <div className="csub-planlist-item__name">{plan.name}</div>
                  <div className="csub-planlist-item__feat">{plan.features.length + plan.extras} features</div>
                  {isCurrent && <div className="csub-planlist-item__cur-label">Current Plan</div>}
                </div>
                <div className="csub-planlist-item__price">{PRICE_LABELS[plan.price]}</div>
                {!isCurrent && (
                  <div className={`csub-planlist-item__radio${isSelected ? ' csub-planlist-item__radio--on' : ''}`} />
                )}
              </div>
            );
          })}
        </div>
        <div className="csub-modal__footer">
          <button
            className="csub-btn csub-btn--primary csub-btn--full"
            onClick={handleConfirm}
            disabled={!selected || selected?.current}
            style={{ opacity: (!selected || selected?.current) ? 0.5 : 1 }}
          >
            Confirm Change
          </button>
        </div>
      </div>
    </Modal>
  );
};

/* ── Switch Confirm Modal ── */
const SwitchModal = ({ plan, onHide }) => (
  <Modal show={!!plan} onHide={onHide} centered>
    {plan && (
      <div className="csub-modal">
        <div className="csub-modal__header">
          <div><h6 className="csub-modal__title">Switch to {plan.name}</h6><p className="csub-modal__sub">Your plan will be updated from the next billing cycle</p></div>
          <button className="csub-modal__close" onClick={onHide}><i className="bi bi-x" /></button>
        </div>
        <div className="csub-modal__body">
          {[['New Plan',plan.name],['Quantity',plan.quantity],['Cost',`${plan.display}/month`]].map(([l,v])=>(
            <div key={l} className="csub-detail-row"><span className="csub-detail-label">{l}</span><span className="csub-detail-value">{v}</span></div>
          ))}
          <div className="csub-modal__actions">
            <button className="csub-btn csub-btn--outline" onClick={onHide}>Cancel</button>
            <button className="csub-btn csub-btn--primary" onClick={onHide}>Confirm Change</button>
          </div>
        </div>
      </div>
    )}
  </Modal>
);

/* ── Plan Card ── */
const PlanCard = ({ plan, currentPrice, onSelect }) => {
  const isCurrent = plan.current;
  const isUpgrade = plan.price > currentPrice;
  const btnLabel  = isCurrent ? 'Current Plan' : isUpgrade ? 'Upgrade' : 'Downgrade';
  const btnClass  = `csub-plan-btn${isCurrent ? ' csub-plan-btn--current' : isUpgrade ? ' csub-plan-btn--upgrade' : ' csub-plan-btn--downgrade'}`;
  return (
    <div className={`csub-plan-card${isCurrent ? ' csub-plan-card--active' : ''}`}>
      {isCurrent && <div className="csub-plan-card__badge">Current</div>}
      <div className="csub-plan-card__name">{plan.name}</div>
      <div className="csub-plan-card__qty">{plan.quantity}</div>
      <div className="csub-plan-card__price">{plan.display}</div>
      <div className="csub-plan-card__per">{plan.perLitre}</div>
      <ul className="csub-plan-card__features">
        {plan.features.map(f => (<li key={f}><i className="bi bi-check-circle-fill csub-check-icon" />{f}</li>))}
        {plan.extras > 0 && <li className="csub-extras">+{plan.extras} more</li>}
      </ul>
      <button className={btnClass} disabled={isCurrent} onClick={() => !isCurrent && onSelect(plan)}>{btnLabel}</button>
    </div>
  );
};

/* ── MAIN ── */
const CustomerSubscription = () => {
  const [showRenew,      setShowRenew]      = useState(false);
  const [showChangePlan, setShowChangePlan] = useState(false);
  const [switchTarget,   setSwitchTarget]   = useState(null);
  const currentPlan = PLANS.find(p => p.current);

  return (
    <CustomerMasterLayout>
      <div className="csub-wrapper">
        <div className="csub-header">
          <div><h1 className="csub-title">Subscription</h1><p className="csub-subtitle">Manage your milk delivery plan</p></div>
          <button className="csub-btn csub-btn--primary" onClick={() => setShowRenew(true)}><i className="bi bi-arrow-repeat me-1" />Renew Plan</button>
        </div>

        <div className="csub-alert">
          <i className="bi bi-exclamation-circle csub-alert__icon" />
          <div><div className="csub-alert__title">3 days remaining in your current plan</div><div className="csub-alert__desc">Expires on Mar 1, 2026 · Please renew to continue uninterrupted delivery</div></div>
        </div>

        <div className="csub-card">
          <p className="csub-section-label">Your Distributor</p>
          <div className="csub-distributor">
            <div className="csub-distributor__avatar">A</div>
            <div><div className="csub-distributor__name">Ahmed Dairy</div><div className="csub-distributor__loc"><i className="bi bi-geo-alt me-1" />Gulberg, Lahore</div></div>
          </div>
        </div>

        <div className="csub-card">
          <div className="csub-current-plan__top">
            <div className="d-flex align-items-center gap-3">
              <div className="csub-plan-icon"><i className="bi bi-box-seam" /></div>
              <div><div className="csub-current-plan__name">Current Plan — Standard</div><span className="csub-active-badge">Active</span></div>
            </div>
            <button className="csub-btn csub-btn--outline csub-btn--sm" onClick={() => setShowChangePlan(true)}>
              <i className="bi bi-arrow-down-up me-1" />Change Plan
            </button>
          </div>
          <Row className="g-3 mt-1">
            {[{icon:'bi-droplet',label:'Quantity',value:'2 Litres / Day'},{icon:'bi-clock',label:'Delivery Time',value:'6:00 AM'},{icon:'bi-credit-card',label:'Monthly Cost',value:'PKR 9,000'},{icon:'bi-calendar3',label:'Period',value:'Feb 1 — Mar 1, 2026'}].map(s=>(
              <Col xs={6} md={3} key={s.label}>
                <div className="csub-stat"><i className={`bi ${s.icon} csub-stat__icon`} /><div><div className="csub-stat__label">{s.label}</div><div className="csub-stat__value">{s.value}</div></div></div>
              </Col>
            ))}
          </Row>
          <div className="mt-3">
            <p className="csub-features-label">Plan Features</p>
            <div className="csub-features-wrap">
              {CURRENT_FEATURES.map(f => (<span key={f.label} className="csub-feature-tag"><i className={`bi ${f.icon} me-1`} />{f.label}</span>))}
            </div>
          </div>
        </div>

        <p className="csub-section-label mt-1 mb-3">Available Plans</p>
        <Row className="g-3">
          {PLANS.map(plan => (
            <Col xs={12} sm={6} lg={3} key={plan.id}>
              <PlanCard plan={plan} currentPrice={currentPlan.price} onSelect={setSwitchTarget} />
            </Col>
          ))}
        </Row>
      </div>

      <RenewModal     show={showRenew}      onHide={() => setShowRenew(false)}       />
      <ChangePlanModal show={showChangePlan} onHide={() => setShowChangePlan(false)} currentPrice={currentPlan.price} onSelect={setSwitchTarget} />
      <SwitchModal    plan={switchTarget}   onHide={() => setSwitchTarget(null)}     />
    </CustomerMasterLayout>
  );
};

export default CustomerSubscription;