import Link from "next/link";

export default function Navigation() {
  return (
    <nav>
      <ul>
        <li>
          <Link href="/">ホーム</Link>
        </li>

        <li>
          <Link href="/about">このサイトについて</Link>
        </li>

        <li>
          <Link href="/contact">お問い合わせ</Link>
        </li>
      </ul>
    </nav>
  );
}