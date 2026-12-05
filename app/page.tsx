export default function Home() {
  return (
    <main>
      <section className="home-hero">
        <p className="home-subtitle">JAZZ ALBUM COLLECTION</p>

        <h1>お気に入りのジャズを、みんなに。</h1>

        <p className="home-description">
          あなたの好きなジャズアルバムを登録して、
          その魅力をみんなに紹介してみませんか？
        </p>

        <div className="home-actions">
          <a href="/albums" className="home-button">
            アルバム一覧を見る
          </a>

          <a href="/albums/new" className="home-button home-button-outline">
            アルバムを登録する
          </a>

          <a
            href="https://sukitsuna.com/"
            className="home-button home-button-outline"
          >
            ← すきつなに戻る
          </a>
        </div>
      </section>
    </main>
  );
}
