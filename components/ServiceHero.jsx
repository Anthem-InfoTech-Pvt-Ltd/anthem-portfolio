const css = `
  .service-hero > * {
    height: auto !important;
    min-height: 0 !important;
    padding-top: 110px !important;
    
  }

  @media (max-width: 1199px) {
    .service-hero > * {
      padding-top: 95px !important;
      padding-bottom: 5px !important;
    }
  }
`;

export default function ServiceHero({ children }) {
  return (
    <div className="service-hero">
      {children}
      <style dangerouslySetInnerHTML={{ __html: css }} />
    </div>
  );
}