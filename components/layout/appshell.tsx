import Navbar from "./navbar";
import Footer from "./footer";

export default function AppShell({
  children,
}: Readonly<{
  children: React.ReactNode;
}>){
    return (
        <div id="top">
            <Navbar />
            <div className="px-8 pb-8 pt-6 lg:px-12 lg:pb-12 xl:px-16 xl:pb-16 space-y-64 m-auto max-w-[1500px]">
                {children}
            </div>
            <Footer />
        </div>
    )
}
