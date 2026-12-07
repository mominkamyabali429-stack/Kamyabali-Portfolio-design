import React from 'react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectMockupProps {
  type: ProjectItem['mockupType'];
  accent: string;
}

export const ProjectMockup: React.FC<ProjectMockupProps> = ({ type }) => {
  if (type === 'architecture') {
    // MeetSync Planner — Real Calendar & Meeting Scheduler UI
    return (
      <div
        style={{
          height: 250,
          background: '#dcdcd0',
          padding: 18,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderBottom: '1px solid var(--bone-border)',
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            background: '#ffffff',
            borderRadius: 10,
            border: '1px solid rgba(22,24,21,0.1)',
            boxShadow: '0 12px 30px rgba(22,24,21,0.08)',
            display: 'grid',
            gridTemplateColumns: '130px 1fr',
            overflow: 'hidden',
          }}
        >
          {/* Left Sidebar */}
          <div style={{ background: '#161815', color: '#e7e7db', padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '-0.02em' }}>MeetSync</div>
            <div style={{ fontSize: '0.68rem', color: '#8f9086', marginTop: 4 }}>TODAY · 3 EVENTS</div>
            <div style={{ padding: '7px 9px', borderRadius: 6, background: 'rgba(231,231,219,0.1)', fontSize: '0.7rem' }}>
              09:30 Design Sync
            </div>
            <div style={{ padding: '7px 9px', borderRadius: 6, fontSize: '0.7rem', color: '#a6a79d' }}>
              11:00 Client Review
            </div>
            <div style={{ padding: '7px 9px', borderRadius: 6, fontSize: '0.7rem', color: '#a6a79d' }}>
              14:30 Sprint Plan
            </div>
          </div>

          {/* Right Schedule View */}
          <div style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#161815' }}>Weekly Schedule</span>
              <span style={{ fontSize: '0.66rem', padding: '3px 8px', background: '#e7e7db', borderRadius: 99, color: '#161815', fontWeight: 600 }}>
                + New Meeting
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, flex: 1 }}>
              <div style={{ background: '#f5f5ef', borderRadius: 8, padding: 10, borderLeft: '3px solid #161815' }}>
                <div style={{ fontSize: '0.64rem', color: '#68685e' }}>MON · 10:00</div>
                <div style={{ fontSize: '0.72rem', fontWeight: 600, color: '#161815', marginTop: 4 }}>UX Audit</div>
                <div style={{ fontSize: '0.64rem', color: '#68685e', marginTop: 6 }}>45 min · Zoom</div>
              </div>
              <div style={{ background: '#eef4f6', borderRadius: 8, padding: 10, borderLeft: '3px solid #3d6b7d' }}>
                <div style={{ fontSize: '0.64rem', color: '#3d6b7d' }}>TUE · 13:00</div>
                <div style={{ fontSize: '0.72rem', fontWeight: 600, color: '#161815', marginTop: 4 }}>System Handoff</div>
                <div style={{ fontSize: '0.64rem', color: '#68685e', marginTop: 6 }}>30 min · Figma</div>
              </div>
              <div style={{ background: '#f5f5ef', borderRadius: 8, padding: 10, borderLeft: '3px solid #7d6847' }}>
                <div style={{ fontSize: '0.64rem', color: '#7d6847' }}>WED · 16:00</div>
                <div style={{ fontSize: '0.72rem', fontWeight: 600, color: '#161815', marginTop: 4 }}>Roadmap Q2</div>
                <div style={{ fontSize: '0.64rem', color: '#68685e', marginTop: 6 }}>60 min · Meet</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'system') {
    // Nefty Marketplace — Collectibles Showcase UI
    return (
      <div
        style={{
          height: 250,
          background: '#161815',
          padding: 18,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderBottom: '1px solid var(--bone-border)',
        }}
      >
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#e7e7db' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 700 }}>Nefty.</span>
            <div style={{ display: 'flex', gap: 12, fontSize: '0.68rem', color: '#8f9086' }}>
              <span style={{ color: '#e7e7db' }}>Drops</span>
              <span>Collections</span>
              <span>Activity</span>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, flex: 1 }}>
            {[
              { title: 'Mono Form #04', price: '2.4 ETH', bg: 'linear-gradient(135deg, #2d3436, #636e72)' },
              { title: 'Solstice #19', price: '1.8 ETH', bg: 'linear-gradient(135deg, #4b3d2a, #a68a64)' },
              { title: 'Kinetic #08', price: '3.1 ETH', bg: 'linear-gradient(135deg, #1f333a, #5c8a99)' },
            ].map((item) => (
              <div
                key={item.title}
                style={{
                  background: '#1f221e',
                  borderRadius: 10,
                  border: '1px solid rgba(231,231,219,0.12)',
                  padding: 8,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ height: 92, borderRadius: 7, background: item.bg }} />
                <div style={{ marginTop: 8 }}>
                  <div style={{ fontSize: '0.72rem', fontWeight: 600, color: '#e7e7db' }}>{item.title}</div>
                  <div style={{ fontSize: '0.66rem', color: '#8f9086', marginTop: 2 }}>Floor · {item.price}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (type === 'commerce') {
    // Foodio Delivery — Clean Mobile Ordering UI
    return (
      <div
        style={{
          height: 250,
          background: '#dcd6cb',
          padding: 18,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 16,
          borderBottom: '1px solid var(--bone-border)',
        }}
      >
        {/* Phone 1 */}
        <div
          style={{
            width: 155,
            height: 210,
            background: '#ffffff',
            borderRadius: 20,
            border: '3px solid #161815',
            padding: 12,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            boxShadow: '0 14px 28px rgba(22,24,21,0.14)',
          }}
        >
          <div style={{ fontSize: '0.68rem', fontWeight: 700, color: '#161815' }}>Foodio · Surat</div>
          <div style={{ background: '#f5efe6', borderRadius: 10, padding: 8 }}>
            <div style={{ fontSize: '0.66rem', fontWeight: 700, color: '#161815' }}>Artisan Bowl</div>
            <div style={{ fontSize: '0.6rem', color: '#68685e', marginTop: 2 }}>20–25 min · ★ 4.9</div>
          </div>
          <div style={{ background: '#f5f5ef', borderRadius: 10, padding: 8 }}>
            <div style={{ fontSize: '0.66rem', fontWeight: 700, color: '#161815' }}>Woodfire Pizza</div>
            <div style={{ fontSize: '0.6rem', color: '#68685e', marginTop: 2 }}>15–20 min · ★ 4.8</div>
          </div>
          <div
            style={{
              marginTop: 'auto',
              background: '#161815',
              color: '#fff',
              fontSize: '0.64rem',
              fontWeight: 600,
              textAlign: 'center',
              padding: '6px 0',
              borderRadius: 99,
            }}
          >
            Checkout · ₹420
          </div>
        </div>

        {/* Phone 2 */}
        <div
          style={{
            width: 155,
            height: 210,
            background: '#161815',
            color: '#e7e7db',
            borderRadius: 20,
            border: '3px solid #161815',
            padding: 12,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            boxShadow: '0 14px 28px rgba(22,24,21,0.16)',
          }}
        >
          <div style={{ fontSize: '0.66rem', color: '#8f9086' }}>LIVE ORDER</div>
          <div style={{ fontSize: '0.82rem', fontWeight: 700 }}>Arriving in 14 min</div>
          <div style={{ height: 4, borderRadius: 99, background: 'rgba(231,231,219,0.16)', overflow: 'hidden' }}>
            <div style={{ width: '72%', height: '100%', background: '#e7e7db' }} />
          </div>
          <div style={{ marginTop: 'auto', fontSize: '0.64rem', color: '#a6a79d', lineHeight: 1.4 }}>
            Order picked up from kitchen · On route to your address
          </div>
        </div>
      </div>
    );
  }

  // TaskFlow Workspace — Clean Kanban & Sprint Board UI
  return (
    <div
      style={{
        height: 250,
        background: '#cfd8dc',
        padding: 18,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderBottom: '1px solid var(--bone-border)',
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#ffffff',
          borderRadius: 10,
          border: '1px solid rgba(22,24,21,0.1)',
          padding: 14,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          boxShadow: '0 12px 30px rgba(22,24,21,0.08)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#161815' }}>TaskFlow · Product Sprint</span>
          <span style={{ fontSize: '0.66rem', color: '#68685e' }}>12 Tasks Active</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, flex: 1 }}>
          {[
            { col: 'To Do', task: 'Design Token Audit', tag: 'System' },
            { col: 'In Progress', task: 'Checkout Flow v2', tag: 'Mobile' },
            { col: 'Done', task: 'Usability Testing', tag: 'Research' },
          ].map((col) => (
            <div key={col.col} style={{ background: '#f4f4ef', borderRadius: 8, padding: 10, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ fontSize: '0.66rem', fontWeight: 700, color: '#68685e', textTransform: 'uppercase' }}>
                {col.col}
              </div>
              <div style={{ background: '#ffffff', borderRadius: 6, padding: 8, border: '1px solid rgba(22,24,21,0.08)' }}>
                <div style={{ fontSize: '0.7rem', fontWeight: 600, color: '#161815' }}>{col.task}</div>
                <span
                  style={{
                    display: 'inline-block',
                    marginTop: 6,
                    fontSize: '0.6rem',
                    padding: '2px 6px',
                    background: '#e7e7db',
                    borderRadius: 4,
                    color: '#161815',
                  }}
                >
                  {col.tag}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
