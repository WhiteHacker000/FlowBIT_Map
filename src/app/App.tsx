import { Sidebar } from '../features/layout/components/Sidebar';
import { MapContainer } from '../features/map/components/MapContainer';

function App() {
    return (
        <div className="flex h-screen w-screen overflow-hidden bg-hero-gradient">
            <Sidebar />
            <main className="flex-1 relative">
                <MapContainer />

                {/* Overlay gradient for depth */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-neutral-900/5 to-transparent z-0" />
            </main>
        </div>
    );
}

export default App;
