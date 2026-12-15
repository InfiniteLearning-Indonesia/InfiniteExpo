import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ExhibitionAnalytics from "@/components/ExhibitionAnalytics";

export default function ExhibitionLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="expo-site">
      <Navbar />
      {children}
      <Footer />
      {process.env.NEXT_PUBLIC_EXHIBITION_ANALYTICS === "true" && <ExhibitionAnalytics />}
    </div>
  );
}
