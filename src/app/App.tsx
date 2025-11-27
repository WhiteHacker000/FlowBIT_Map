import { Sidebar } from '../features/layout/components/Sidebar';
import { MapContainer } from '../features/map/components/MapContainer';

function App() {
    return (
        <div className="flex h-screen w-screen overflow-hidden bg-gray-50">
            <Sidebar />
            <main className="flex-1 relative">
                <MapContainer />
            </main>
        </div>
    );
}

export default App;
