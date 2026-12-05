"use server";

import prisma from "./lib/prisma";
import { redirect } from "next/navigation";

export async function createAlbum(formData: FormData) {
  const title = formData.get("title");
  const artist = formData.get("artist");
  const musicians = formData.get("musicians");
  const genre = formData.get("genre");
  const description = formData.get("description");

  if (
    typeof title !== "string" ||
    typeof artist !== "string" ||
    typeof musicians !== "string" ||
    typeof genre !== "string" ||
    typeof description !== "string"
  ) {
    throw new Error("入力内容が正しくありません。");
  }

  const cleanTitle = title.trim();
  const cleanArtist = artist.trim();
  const cleanMusicians = musicians.trim();
  const cleanGenre = genre.trim();
  const cleanDescription = description.trim();

  if (
    !cleanTitle ||
    !cleanArtist ||
    !cleanMusicians ||
    !cleanGenre ||
    !cleanDescription
  ) {
    throw new Error("すべての項目を入力してください。");
  }

  if (
    cleanTitle.length > 100 ||
    cleanArtist.length > 100 ||
    cleanMusicians.length > 300 ||
    cleanGenre.length > 50 ||
    cleanDescription.length > 2000
  ) {
    throw new Error("入力できる文字数を超えています。");
  }

  await prisma.album.create({
    data: {
      title: cleanTitle,
      artist: cleanArtist,
      musicians: cleanMusicians,
      genre: cleanGenre,
      description: cleanDescription,
    },
  });

  redirect("/albums");
}

export async function updateAlbum(formData: FormData) {
  const id = formData.get("id");
  const title = formData.get("title");
  const artist = formData.get("artist");
  const musicians = formData.get("musicians");
  const genre = formData.get("genre");
  const description = formData.get("description");

  if (
    typeof id !== "string" ||
    !/^[1-9]\d*$/.test(id) ||
    typeof title !== "string" ||
    typeof artist !== "string" ||
    typeof musicians !== "string" ||
    typeof genre !== "string" ||
    typeof description !== "string"
  ) {
    throw new Error("入力内容が正しくありません。");
  }

  const cleanTitle = title.trim();
  const cleanArtist = artist.trim();
  const cleanMusicians = musicians.trim();
  const cleanGenre = genre.trim();
  const cleanDescription = description.trim();

  if (
    !cleanTitle ||
    !cleanArtist ||
    !cleanMusicians ||
    !cleanGenre ||
    !cleanDescription
  ) {
    throw new Error("すべての項目を入力してください。");
  }

  if (
    cleanTitle.length > 100 ||
    cleanArtist.length > 100 ||
    cleanMusicians.length > 300 ||
    cleanGenre.length > 50 ||
    cleanDescription.length > 2000
  ) {
    throw new Error("入力できる文字数を超えています。");
  }

  await prisma.album.update({
    where: {
      id: Number(id),
    },
    data: {
      title: cleanTitle,
      artist: cleanArtist,
      musicians: cleanMusicians,
      genre: cleanGenre,
      description: cleanDescription,
    },
  });

  redirect(`/albums/${id}`);
}


export async function deleteAlbum(formData: FormData) {
  const id = formData.get("id");

  if (typeof id !== "string" || !/^[1-9]\d*$/.test(id)) {
    throw new Error("アルバムIDが正しくありません。");
  }

  await prisma.album.delete({
    where: {
      id: Number(id),
    },
  });

  redirect("/albums");
}
