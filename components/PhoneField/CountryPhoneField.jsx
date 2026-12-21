"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import "flag-icons/css/flag-icons.min.css";
import "./phone-field.css";
import {
  findCountry,
  getCountryList,
  maxNationalDigits,
  onlyDigits,
  parsePastedNumber,
} from "./phone";

const CountryPhoneField = ({
  id = "contactnumber",
  country,
  onCountryChange,
  inputProps,
  setNumber,
  error,
}) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const rootRef = useRef(null);
  const searchRef = useRef(null);
  const listRef = useRef(null);

  const selected = findCountry(country);
  const { all, popular } = getCountryList();

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase().replace(/^\+/, "");
    if (!q) {
      return [
        ...popular.map((c) => ({ ...c, group: "Popular" })),
        ...all.map((c) => ({ ...c, group: "All countries" })),
      ];
    }
    return all
      .filter((c) => c.name.toLowerCase().includes(q) || c.iso.toLowerCase() === q || c.dial.startsWith(q))
      .map((c) => ({ ...c, group: "" }));
  }, [query, all, popular]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
    };
  }, [open]);

  useEffect(() => {
    if (open) searchRef.current?.focus();
  }, [open]);

  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const choose = (iso) => {
    onCountryChange(iso);
    setOpen(false);
    setQuery("");
    document.getElementById(id)?.focus();
  };

  const toggle = () => {
    setOpen((v) => !v);
    setQuery("");
    setActive(0);
  };

  const onSearchKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, rows.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (rows[active]) choose(rows[active].iso);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
      rootRef.current?.querySelector(".cpf-trigger")?.focus();
    }
  };

  const limit = maxNationalDigits(country);
  let lastGroup = null;

  return (
    <div className="cpf" ref={rootRef}>
      <div className="cpf-row">
        <button
          type="button"
          className="textbox-border cpf-trigger"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-label={`Country code: ${selected?.name} plus ${selected?.dial}. Change country`}
          onClick={toggle}
        >
          <span className={`fi fi-${country.toLowerCase()} cpf-flag`} aria-hidden="true" />
          <span className="cpf-dial">+{selected?.dial}</span>
          <svg className={`cpf-chevron${open ? " is-open" : ""}`} width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
            <path d="M2 4.5 6 8.5 10 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <input
          id={id}
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          className="textbox-border cpf-input"
          placeholder="Enter phone number"
          aria-invalid={error ? "true" : "false"}
          onInput={(e) => {
            e.target.value = onlyDigits(e.target.value).slice(0, limit);
          }}
          onPaste={(e) => {
            e.preventDefault();
            const text = e.clipboardData.getData("text");
            const intl = parsePastedNumber(text);
            if (intl) {
              onCountryChange(intl.iso);
              setNumber(intl.digits.slice(0, maxNationalDigits(intl.iso)));
              return;
            }
            setNumber(onlyDigits(text).slice(0, limit));
          }}
          {...inputProps}
        />
      </div>

      {open && (
        <div className="cpf-menu">
          <div className="cpf-search">
            <input
              ref={searchRef}
              type="text"
              value={query}
              placeholder="Search country or code"
              aria-label="Search country or code"
              role="combobox"
              aria-expanded="true"
              aria-controls={`${id}-countries`}
              aria-activedescendant={rows[active] ? `${id}-opt-${rows[active].group}-${rows[active].iso}` : undefined}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              onKeyDown={onSearchKeyDown}
            />
          </div>
          <ul className="cpf-list" role="listbox" id={`${id}-countries`} ref={listRef}>
            {rows.length === 0 && <li className="cpf-empty">No country found</li>}
            {rows.map((c, i) => {
              const header = c.group && c.group !== lastGroup ? c.group : null;
              lastGroup = c.group;
              return (
                <React.Fragment key={`${c.group}-${c.iso}`}>
                  {header && (
                    <li className="cpf-group" role="presentation">
                      {header}
                    </li>
                  )}
                  <li
                    id={`${id}-opt-${c.group}-${c.iso}`}
                    role="option"
                    data-index={i}
                    aria-selected={c.iso === country}
                    className={`cpf-option${i === active ? " is-active" : ""}${c.iso === country ? " is-selected" : ""}`}
                    onMouseEnter={() => setActive(i)}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => choose(c.iso)}
                  >
                    <span className={`fi fi-${c.iso.toLowerCase()} cpf-flag`} aria-hidden="true" />
                    <span className="cpf-name">{c.name}</span>
                    <span className="cpf-code">+{c.dial}</span>
                  </li>
                </React.Fragment>
              );
            })}
          </ul>
        </div>
      )}

      {error && <p className="text-danger">{error}</p>}
    </div>
  );
};

export default CountryPhoneField;
