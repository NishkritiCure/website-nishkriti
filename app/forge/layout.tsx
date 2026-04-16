export default function ForgeLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-[#010302] min-h-screen">
      {children}
    </div>
  );
}
