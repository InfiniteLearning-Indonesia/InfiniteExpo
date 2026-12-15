export default function ExhibitionTemplate({ children }: { children: React.ReactNode }) {
  return <main id="main-content" tabIndex={-1} className="expo-route">{children}</main>;
}
