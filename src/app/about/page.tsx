import AboutPage from "@/components/AboutPage";
import { getColePics } from "@/lib/colePics";

const Route = () => {
    return <AboutPage images={getColePics()} />;
}

export default Route;
