import prisma from "../lib/prisma";

export const instant = false;

export default async function AlbumsPage() {
  const albums = await prisma.album.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <main>
      <div className="page-heading">
        <div>
          <p className="section-eyebrow">ALBUM COLLECTION</p>
          <h1>おすすめジャズアルバム</h1>
          <p className="page-description">
            お気に入りのジャズアルバムを見つけてみましょう。
          </p>
        </div>

        <a href="/albums/new" className="home-button">
          ＋ アルバムを登録
        </a>
      </div>

      <div className="back-link">
        <a href="/">← ホームに戻る</a>
      </div>

      {albums.length === 0 ? (
        <div className="empty-message">
          <p>まだアルバムが登録されていません。</p>
          <p>最初のジャズアルバムを登録してみましょう。</p>
        </div>
      ) : (
        <div className="album-grid">
          {albums.map((album) => (
            <article key={album.id} className="album-card">
              <p className="album-card-label">JAZZ ALBUM</p>
              <h2>{album.title}</h2>
              <p className="album-artist">{album.artist}</p>
              <a href={`/albums/${album.id}`} className="detail-link">
                詳細を見る →
              </a>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
