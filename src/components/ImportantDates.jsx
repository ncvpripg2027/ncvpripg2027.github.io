import React from 'react';
import { dateCategories } from '../data/dates';

// Renders important dates from data/dates.js. `only` limits it to some categories.
export default function ImportantDates({ headingLevel = 3, only, showHeadings = true }) {
  const H = `h${headingLevel}`;
  const cats = only ? dateCategories.filter((c) => only.includes(c.category)) : dateCategories;
  return (
    <div className="dates-grid">
      {cats.map((cat) => (
        <div className="dates" key={cat.category}>
          {showHeadings && (
            <H>
              {cat.category}
              {cat.note && <small className="dates__note"> ({cat.note})</small>}
            </H>
          )}
          <dl>
            {cat.dates.map((d) => (
              <div className="dates__row" key={d.event}>
                <dt>{d.event}</dt>
                <dd>
                  {d.was?.map((w) => <del key={w}>{w}</del>)}
                  {d.was ? <ins>{d.date}</ins> : d.date}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}
