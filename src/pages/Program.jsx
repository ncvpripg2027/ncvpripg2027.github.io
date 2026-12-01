import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { Page, Section, Tabs, Callout, ToBeAnnounced } from '../components/ui';
// The schedule below is switched off until the NCVPRIPG 2027 program is final.
// `data/program.js` still holds the 2026 schedule as a template: replace it with
// the 2027 schedule and set SCHEDULE_PUBLISHED to true to show it again.
import { scheduleData } from '../data/program';

const SCHEDULE_PUBLISHED = false;

const isBreak = (e) => e.venue === '-' || /^(lunch|tea|high tea)/i.test(e.title);

// Group consecutive events that share the same time into one slot (parallel sessions).
function toSlots(events) {
  const slots = [];
  events.forEach((e) => {
    const last = slots[slots.length - 1];
    if (last && last.time === e.time) last.items.push(e);
    else slots.push({ time: e.time, items: [e] });
  });
  return slots;
}

function Day({ events }) {
  return (
    <ol className="schedule">
      {toSlots(events).map((slot, i) => (
        <li className="slot" key={i}>
          <div className="slot__time">{slot.time}</div>
          <div className={`slot__items${slot.items.length > 1 ? ' slot__items--parallel' : ''}`}>
            {slot.items.map((e, j) => (
              <div className={`session${isBreak(e) ? ' session--break' : ''}`} key={j}>
                <span className="session__title">{e.title}</span>
                {e.details && <span className="session__details">{e.details.trim()}</span>}
                {e.venue && e.venue !== '-' && <span className="session__venue">{e.venue}</span>}
              </div>
            ))}
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function Program() {
  if (!SCHEDULE_PUBLISHED) {
    return (
      <Page title="Conference Program Schedule">
        <Section>
          <ToBeAnnounced>
            The detailed program for NCVPRIPG 2027 (30 June – 2 July 2027, IISER Bhopal) will be published here
            closer to the conference.
          </ToBeAnnounced>
        </Section>
      </Page>
    );
  }
  return <Schedule />;
}

function Schedule() {
  const [params] = useSearchParams();
  const day = Math.min(Math.max(parseInt(params.get('day') || '1', 10) - 1, 0), scheduleData.length - 1) || 0;
  const tabs = scheduleData.map((d, i) => {
    const m = d.day.match(/^(.*?)\s*\((.*)\)$/);
    return {
      id: `day-${i + 1}`,
      label: `Day ${i + 1}`,
      sub: m ? m[1] : d.day,
      content: (
        <>
          <h2 className="visually-hidden">{d.day}</h2>
          <Day events={d.events} />
        </>
      ),
    };
  });
  return (
    <Page title="Conference Program Schedule" lede="Full schedule for all three days listed below.">
      <Section>
        <Tabs tabs={tabs} initial={day} label="Conference days" />
        <div style={{ marginTop: 'var(--s-7)' }}>
          <Callout>
            <p><strong>Note:</strong> Schedule is subject to change. Detailed track breakdowns and abstract details will
            be provided at the registration desk in the RIEP Lobby.</p>
          </Callout>
        </div>
      </Section>
    </Page>
  );
}
