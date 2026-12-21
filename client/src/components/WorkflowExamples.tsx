import { useState } from "react";
import { useTranslation } from "react-i18next";
import "./WorkflowExamples.css";

export default function WorkflowExamples() {
  const { t } = useTranslation("home");
  const [selected, select] = useState(0);
  const example = `examples.${selected}`;

  return (
    <section className="studio-workflow" id="workflow" aria-label={t("workflowLink")}>
      <div className="studio-wrap">
        <div className="workflow-heading">
          <p className="studio-label">Workflow design</p>
          <div role="group" aria-label={t("workflowLink")}>
            {[0, 1, 2].map(index => (
              <button key={index} type="button" aria-pressed={selected === index}
                aria-controls="workflow-example" onClick={() => select(index)}>
                {t(`examples.${index}.topic`)}
              </button>
            ))}
          </div>
        </div>
        <div id="workflow-example" aria-live="polite" aria-atomic="true">
          <div className="workflow-example" key={selected}>
            <div>
              <h2>{t(`${example}.start`)}<br/><span>{t(`${example}.question`)}</span></h2>
              <p>{t(`${example}.proposal`)}</p>
            </div>
            <ol>
              {[0, 1, 2, 3].map(step => (
                <li key={step}>
                  <span aria-hidden="true">0{step + 1}</span>
                  <strong>{t(`${example}.steps.${step}.0`)}</strong>
                  <div>{t(`${example}.steps.${step}.1`)}</div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
