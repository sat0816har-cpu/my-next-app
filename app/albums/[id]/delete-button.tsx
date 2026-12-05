"use client";

import { deleteAlbum } from "../../actions";

export default function DeleteButton({ id }: { id: number }) {
  return (
    <form action={deleteAlbum}>
      <input type="hidden" name="id" value={id} />

      <button
        type="submit"
        onClick={(event) => {
          if (!window.confirm("このアルバムを削除してもよろしいですか？")) {
            event.preventDefault();
          }
        }}
      >
        削除する
      </button>
    </form>
  );
}
