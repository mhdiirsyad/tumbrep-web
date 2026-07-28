export const metadata = {
  title: "Tumbrep | Peta Desa",
  description: "Peta Desa Tumbrep",
}

export default function MapLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col h-full justify-center">
      <div className="p-1 flex-1">
        {children}
      </div>
    </div>
  );
}