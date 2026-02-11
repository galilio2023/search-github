import {useState} from "react";
import {Link, Navigate, Route, Routes, useNavigate} from "react-router-dom"; // 1.
                                                                             // Added
                                                                             // the
                                                                             // Navigation
                                                                             // tools
import SearchForm from "./components/form/SearchForm";
import UserProfile from "./components/user/UserProfile";
import MapPage from "./pages/MAP.tsx";
import {GithubIcon, Map as MapIcon} from "lucide-react";

const App = () => {
    const [userName, setUserName] = useState("quincylarson");
    const navigate = useNavigate();
    const [isUnlocked, setIsUnlocked] = useState(localStorage.getItem("tablawy_secret") === "unlocked");

    const handleMapAccess = () => {
        if (isUnlocked) {
            navigate("/map");
            return;
        }

        const password = prompt("Enter Developer Secret Key:");
        if (password === "tablawy2026") {
            localStorage.setItem("tablawy_secret", "unlocked");
            setIsUnlocked(true);
            navigate("/map");
        }
    };

    return (
        <div className="min-h-screen bg-background font-sans antialiased">
            <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">

                    {/* LOGO: Clicking this now resets to Home */}
                    <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                        <div className="p-2 bg-primary rounded-lg text-primary-foreground">
                            <GithubIcon className="w-6 h-6" />
                        </div>
                        <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                            GitStats
                        </h1>
                    </Link>

                    <div className="flex items-center gap-4">
                        {/* 2. NAVIGATION LINKS: Official Router Links */}
                        <button
                            onClick={handleMapAccess}
                            className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors bg-secondary/50 px-3 py-1.5 rounded-full border border-border"
                        >
                            <MapIcon className="w-4 h-4" /> View Blueprint
                        </button>

                        <Link to="/" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                            App
                        </Link>
                    </div>
                </div>
            </header>

            <main className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8">
                {/* 3. THE ADDRESS MAP: Defines which component shows at which URL */}
                <Routes>

                    {/* THE HOME ROOM: Shows the Search & Results */}
                    <Route path="/" element={
                        <>
                            <div className="mb-8">
                                <SearchForm userName={userName} setUserName={setUserName} />
                            </div>
                            {userName ? (
                                <UserProfile userName={userName} />
                            ) : (
                                <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
                                    <div className="p-4 rounded-full bg-muted">
                                        <GithubIcon className="w-12 h-12 text-muted-foreground" />
                                    </div>
                                    <h2 className="text-2xl font-semibold tracking-tight">Search for a GitHub User</h2>
                                </div>
                            )}
                        </>
                    } />

                    {/* THE BLUEPRINT ROOM: Shows your logic map */}
                    <Route path="/map" element={isUnlocked ? <MapPage /> : <Navigate to="/" replace />} />

                </Routes>
            </main>
        </div>
    );
};

export default App;