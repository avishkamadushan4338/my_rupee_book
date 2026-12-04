// Signed-in shell: sidebar navigation + top header (Section 11.3)
export default function AppLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen">{children}</div>;
}
