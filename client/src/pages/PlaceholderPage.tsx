
type PlaceholderPageProps = {
  title: string;
  description: string;
};

function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return (
    <main className="placeholder-page">
      <span className="eyebrow">YOUR MUSIC JOURNAL</span>
      <h2>{title}</h2>
      <p>{description}</p>

      <div className="placeholder-card">
        <p>Something lovely is coming soon.</p>
        <span>♪</span>
      </div>
    </main>
  );
}

export default PlaceholderPage;
