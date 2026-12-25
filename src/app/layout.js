import "bootstrap/dist/css/bootstrap.min.css";
import "../styles.scss";
import Header from "../components/header";
import Footer from "../components/footer";

export const metadata = {
  title: "Maija Barnett",
  description: "Maija Barnett's YA verse novel hi-lo author site",
  keywords: ["maija barnett", "ya books", "verse novel", "hi-lo"],
  authors: [{ name: "Maija Barnett" }],
  metadataBase: new URL("https://maijabarnett.com"),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main role="main" className="content-wrapper">
          <div className="container">{children}</div>
        </main>
        <Footer />
      </body>
    </html>
  );
}
