import { createAlbum } from "../../actions";

export default function NewAlbumPage() {
  return (
    <main>
      <div className="page-heading">
        <div>
          <p className="section-eyebrow">NEW ALBUM</p>
          <h1>ジャズアルバムを登録</h1>
          <p className="page-description">
            お気に入りのアルバムを紹介してみましょう。
          </p>
        </div>
      </div>

      <form action={createAlbum} className="album-form">
        <div>
          <label htmlFor="title">アルバム名</label>
          <input
            id="title"
            name="title"
            type="text"
            placeholder="例：Waltz for Debby"
            required
            maxLength={100}
          />
        </div>

        <div>
          <label htmlFor="artist">アーティスト名</label>
          <input
            id="artist"
            name="artist"
            type="text"
            placeholder="例：Bill Evans"
            required
            maxLength={100}
          />
        </div>

        <div>
          <label htmlFor="musicians">主な演奏者</label>
          <input
            id="musicians"
            name="musicians"
            type="text"
            placeholder="例：Bill Evans, Scott LaFaro, Paul Motian"
            required
            maxLength={300}
          />
        </div>

        <div>
          <label htmlFor="genre">ジャンル</label>
          <input
            id="genre"
            name="genre"
            type="text"
            placeholder="例：モダンジャズ"
            required
            maxLength={50}
          />
        </div>

        <div>
          <label htmlFor="description">アルバムの紹介文</label>
          <textarea
            id="description"
            name="description"
            rows={8}
            placeholder="アルバムの魅力やおすすめのポイントを紹介してください。"
            required
            maxLength={2000}
          />
        </div>

        <div className="form-actions">
          <button type="submit">登録する</button>
          <a href="/albums" className="cancel-link">
            一覧に戻る
          </a>
        </div>
      </form>
    </main>
  );
}
