"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useInView } from "react-intersection-observer";
import AnimatedNumber from "../CounterUp/AnimatedNumber";
import { PLATFORMS, WORKFLOWS } from "./automationData";

const STEP_MS = 1700;

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);
    const onChange = (event) => setReduced(event.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

export default function AutomationHub() {
  const [workflowIndex, setWorkflowIndex] = useState(0);
  const [platformIndex, setPlatformIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = usePrefersReducedMotion();
  const { ref, inView } = useInView({ threshold: 0.2 });

  const workflow = WORKFLOWS[workflowIndex];
  const platform = PLATFORMS[platformIndex];
  const total = workflow.steps.length;
  const finished = step >= total;
  const current = finished ? null : workflow.steps[step];

  useEffect(() => {
    if (!inView || paused || reduced) return undefined;
    const timer = setInterval(() => {
      setStep((value) => (value >= total ? 0 : value + 1));
    }, STEP_MS);
    return () => clearInterval(timer);
  }, [inView, paused, reduced, total]);

  const selectWorkflow = (index) => {
    setWorkflowIndex(index);
    setStep(0);
    setPaused(false);
  };

  const selectNode = (index) => {
    setStep(index);
    setPaused(true);
  };

  const replay = () => {
    setStep(0);
    setPaused(false);
  };

  return (
    <div className="ah-wrap" ref={ref}>
      <div className="ah-card" data-in={inView}>
        <div className="ah-head ah-reveal" style={{ "--d": "0ms" }}>
          <span className="ah-eyebrow">
            <i className="fa-solid fa-wand-magic-sparkles" aria-hidden="true" />
            AI Workflow Automation
          </span>
          <h3 className="ah-title">
            Workflows That Think, Decide and Run Your Business Around the Clock
          </h3>
          <p className="ah-lead">
            We design, build and run automations on n8n, Make.com, Zapier and
            Power Automate, and add custom AI agents with LLMs, RAG and MCP
            where the work needs real reasoning. Pick a business process to
            watch it run.
          </p>
        </div>

        <div
          className="ah-tabs ah-reveal"
          role="group"
          aria-label="Choose a business workflow"
          style={{ "--d": "100ms" }}
        >
          {WORKFLOWS.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={`ah-tab${index === workflowIndex ? " is-active" : ""}`}
              aria-pressed={index === workflowIndex}
              onClick={() => selectWorkflow(index)}
            >
              <i className={`fa-solid ${item.icon}`} aria-hidden="true" />
              {item.label}
            </button>
          ))}
        </div>

        <div className="ah-stage ah-reveal" style={{ "--d": "200ms" }}>
          <div className="ah-progress" aria-hidden="true">
            <span style={{ width: `${(Math.min(step + 1, total) / total) * 100}%` }} />
          </div>

          <div className="ah-stage-bar">
            <span className="ah-live">
              <span className="ah-live-dot" aria-hidden="true" />
              Live workflow preview
            </span>
            <span className="ah-built">
              Built on <strong>{platform.name}</strong>
            </span>
            <button type="button" className="ah-replay" onClick={replay}>
              <i className="fa-solid fa-rotate-right" aria-hidden="true" />
              Replay
            </button>
          </div>

          <ol className="ah-flow" key={workflow.id}>
            {workflow.steps.map((item, index) => {
              const state =
                index < step ? "is-done" : index === step ? "is-active" : "";
              const isLast = index === total - 1;
              return (
                <li key={item.title} className="ah-flow-item">
                  <button
                    type="button"
                    className={`ah-node ${state}`}
                    aria-current={index === step ? "step" : undefined}
                    onClick={() => selectNode(index)}
                  >
                    <span className="ah-orb">
                      <i className={`fa-solid ${item.icon}`} aria-hidden="true" />
                    </span>
                    <span className="ah-node-text">
                      <span className="ah-node-type">{item.type}</span>
                      <span className="ah-node-title">{item.title}</span>
                    </span>
                  </button>
                  {!isLast && (
                    <span
                      className={`ah-link${index < step ? " is-done" : ""}${
                        index === step && !reduced ? " is-flowing" : ""
                      }`}
                      aria-hidden="true"
                    >
                      <span className="ah-link-track" />
                      <span className="ah-link-fill" />
                      <span className="ah-link-packet" />
                    </span>
                  )}
                </li>
              );
            })}
          </ol>

          <div className="ah-inspector" aria-live="polite">
            <div className="ah-inspector-body" key={`${workflow.id}-${step}`}>
              {finished ? (
                <>
                  <span className="ah-badge is-success">
                    <i className="fa-solid fa-check" aria-hidden="true" />
                    Complete
                  </span>
                  <div>
                    <h4 className="ah-inspector-title">Workflow complete</h4>
                    <p className="ah-inspector-text">{workflow.outcome}</p>
                  </div>
                </>
              ) : (
                <>
                  <span className={`ah-badge is-${current.type.toLowerCase()}`}>
                    {current.type}
                  </span>
                  <div>
                    <h4 className="ah-inspector-title">{current.title}</h4>
                    <p className="ah-inspector-text">{current.detail}</p>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="ah-platforms ah-reveal" style={{ "--d": "300ms" }}>
          <span className="ah-platforms-label">Choose your platform</span>
          <div className="ah-platform-row" role="group" aria-label="Automation platform">
            {PLATFORMS.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className={`ah-platform${index === platformIndex ? " is-active" : ""}`}
                aria-pressed={index === platformIndex}
                onClick={() => setPlatformIndex(index)}
              >
                {item.name}
              </button>
            ))}
          </div>
          <p className="ah-platform-note" key={platform.id}>
            <strong>{platform.tag}.</strong> {platform.best}
          </p>
        </div>

        <ul className="ah-metrics ah-reveal" style={{ "--d": "400ms" }}>
          <li>
            <span className="ah-metric-value">
              <AnimatedNumber end={500} suffix="+" />
            </span>
            <span className="ah-metric-label">Apps and APIs we connect</span>
          </li>
          <li>
            <span className="ah-metric-value">24/7</span>
            <span className="ah-metric-label">Always-on automations</span>
          </li>
          <li>
            <span className="ah-metric-value">
              <AnimatedNumber end={5} />
            </span>
            <span className="ah-metric-label">Platforms, one expert team</span>
          </li>
          <li>
            <span className="ah-metric-value">Human</span>
            <span className="ah-metric-label">Approval steps where it matters</span>
          </li>
        </ul>

        <div className="ah-cta-row ah-reveal" style={{ "--d": "500ms" }}>
          <Link href="/contact-us" className="ah-cta">
            Automate My Workflow
            <i className="fa-solid fa-arrow-right" aria-hidden="true" />
          </Link>
          <span className="ah-cta-note">
            Tell us the process that costs you the most time. We will map it for free.
          </span>
        </div>
      </div>
    </div>
  );
}
