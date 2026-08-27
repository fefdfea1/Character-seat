"use client";

interface Props {
  heading: string;
  text: string;
  count: string;
  over?: boolean;
  onCopy: () => void;
  copyLabel: string;
  children?: React.ReactNode;
}

export default function Output({ heading, text, count, over, onCopy, copyLabel, children }: Props) {
  return (
    <div className="out">
      <div className="out-head">
        <h3>{heading}</h3>
        <span className={over ? "count count--over" : "count"}>{count}</span>
      </div>
      <pre className="text" data-empty="항목을 채우면 여기에 새겨집니다.">{text}</pre>
      <div className="acts">
        <button type="button" className="seal" onClick={onCopy}>{copyLabel}</button>
        {children}
      </div>
    </div>
  );
}
