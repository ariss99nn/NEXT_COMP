export default function LayoutContainer({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        maxWidth: 900,
        margin: '0 auto',
        padding: 24,
      }}
    >
      {children}
    </div>
  );
}