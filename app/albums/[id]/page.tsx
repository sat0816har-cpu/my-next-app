export const instant = false;

import prisma from "../../lib/prisma";
import { notFound } from "next/navigation";
import DeleteButton from "./delete-button";

type AlbumDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function AlbumDetailPage({
  params,
}: AlbumDetailPageProps) {
  const { id } = await params;

  const album = await prisma.album.findUnique({
    where: {
      id: Number(id),
    },
  });

  if (!album) {
    notFound();
  }

  return (
    <main>
      <div className="detail-heading">
        <p className="section-eyebrow">JAZZ ALBUM</p>
        <h1>{album.title}</h1>
        <p className="detail-artist">{album.artist}</p>
      </div>

      <div className="album-info">
        <div className="info-row">
        </div>

        <div className="info-row">
          <span>主な演奏者</span>
          <strong>{album.musicians}</strong>
        </div>

        <div className="info-row">
          <span>ジャンル</span>
          <strong>{album.genre}</strong>
        </div>
      </div>

      <section className="description-card">
        <h2>アルバムの紹介</h2>
        <p>{album.description}</p>
      </section>

      <div className="detail-actions">
        <a href={`/albums/${album.id}/edit`} className="home-button">
          編集する
        </a>

        <DeleteButton id={album.id} />
      </div>

      <div className="back-link">
        <a href="/albums">← アルバム一覧に戻る</a>
      </div>
    </main>
  );
}
