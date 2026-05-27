import "./App.css";

const docs = [
  {
    title: "BCA-629 Organization Behaviour",
    file: "BCA-629-Orgranization Behaviour (1).pdf",
  },
  {
    title: "BCA-642 CTIT",
    file: "BCA-642-CTIT.pdf",
  },
];

function App() {
  return (
    <main
      style={{
        padding: "32px 24px 40px",
        maxWidth: "700px",
        margin: "0 ",
      }}
    >
      <section className="docs-grid">
        {docs.map((doc) => {
          const fileUrl = `/${encodeURIComponent(doc.file)}`;
          return (
            <article className="doc-card" key={doc.file}>
              <div className="doc-preview">
                <iframe
                  src={`${fileUrl}#page=1&view=FitH`}
                  title={`Preview of ${doc.title}`}
                  loading="lazy"
                  aria-label={`Preview first page of ${doc.title}`}
                />
              </div>
              <div
                style={{
                  padding: "20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "18px",
                }}
              >
                <h2>{doc.title}</h2>
                <a
                  style={{
                    padding: "15px",
                    backgroundColor: "black",
                    color: "white",
                    borderRadius: "50px",
                    textAlign: "center",
                    textDecoration: "none",
                  }}
                  href={fileUrl}
                  download
                >
                  Download PDF
                </a>
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
}

export default App;
