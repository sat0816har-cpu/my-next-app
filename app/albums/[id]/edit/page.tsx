import prisma from "../../../lib/prisma";

export const instant = false;
import { notFound } from "next/navigation";
import { updateAlbum } from "../../../actions";

type EditAlbumPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditAlbumPage({
  params,
}: EditAlbumPageProps) {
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
      <div className="page-heading">
        <div>
          <p className="section-eyebrow">EDIT ALBUM</p>
          <h1>アルバムを編集</h1>
          <p className="page-description">
            アルバムの情報を変更できます。
          </p>
        </div>
      </div>

      <form action={updateAlbum} className="album-form">
        <input type="hidden" name="id" value={album.id} />

        <div>
          <label htmlFor="title">アルバム名</label>
          <input
            id="title"
            type="text"
            name="title"
            defaultValue={album.title}
            maxLength={100}
            required
          />
        </div>

        <div>
          <label htmlFor="artist">アーティスト名</label>
          <input
            id="artist"
            type="text"
            name="artist"
            defaultValue={album.artist}
            maxLength={100}
            required
          />
        </div>

        <div>
          <label htmlFor="musicians">主な演奏者</label>
          <textarea
            id="musicians"
            name="musicians"
            defaultValue={album.musicians}
            rows={3}
            maxLength={300}
            required
          />
        </div>

        <div>
          <label htmlFor="genre">ジャンル</label>
          <input
            id="genre"
            type="text"
            name="genre"
            defaultValue={album.genre}
            maxLength={50}
            required
          />
        </div>

        <div>
          <label htmlFor="description">アルバムの紹介文</label>
          <textarea
            id="description"
            name="description"
            defaultValue={album.description}
            rows={8}
            maxLength={2000}
            required
          />
        </div>

        <div className="form-actions">
          <button type="submit">変更を保存する</button>
          <a href={`/albums/${album.id}`} className="cancel-link">
            詳細ページに戻る
          </a>
        </div>
      </form>
    </main>
  );
}
