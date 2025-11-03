import LikeButton from './LikeButton'; // se puede importar client desde server
export default function CardServer({ title }: { title: string }) {
  return (
    <article>
      <h3>{title}</h3>
      <LikeButton initial={3} />
    </article>
  );
}