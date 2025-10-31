import { useState } from "react";
import { Building2, FlaskConical, LayoutGrid, List, ArrowLeft } from "lucide-react";
import ModuleCard from "./components/ModuleCard";
import TimeSelector from "./components/TimeSelector";
import RoomMap from "./components/RoomMap";
import RoomList from "./components/RoomList";
import RoomDetails, { RoomData } from "./components/RoomDetails";
import AddClassDialog from "./components/AddClassDialog";
import { Button } from "./components/ui/button";
import { toast } from "sonner";

// Mock data generator
const generateMockData = (moduleName: string, startTime: string, endTime: string): RoomData[] => {
  const coordinators = [
    "Dr. Juan Pérez", 
    "Dra. María González", 
    "Ing. Carlos Ramírez",
    "Dra. Ana Martínez",
    "Dr. Roberto Silva"
  ];
  
  const classes = [
    "Cálculo Diferencial",
    "Programación Orientada a Objetos",
    "Base de Datos",
    "Arquitectura de Computadoras",
    "Sistemas Operativos",
    "Redes de Computadoras",
    "Ingeniería de Software",
    "Inteligencia Artificial",
    "Psicología General",
    "Neuropsicología",
    "Psicología Clínica"
  ];

  const professors = [
    "Prof. Luis Hernández",
    "Prof. Carmen Ruiz",
    "Prof. Miguel Ángel Torres",
    "Prof. Patricia López",
    "Prof. Fernando Castro"
  ];

  const roomCount = moduleName === "Laboratorios" ? 12 : 20;
  const rooms: RoomData[] = [];

  for (let i = 1; i <= roomCount; i++) {
    const roomCode = `${moduleName.charAt(moduleName.length - 1)}${i.toString().padStart(2, '0')}`;
    
    // Determinar si está ocupada basándose en el intervalo seleccionado
    const scheduleSlots = [
      { start: "08:00", end: "10:00", day: "Lunes" },
      { start: "10:00", end: "12:00", day: "Martes" },
      { start: "14:00", end: "16:00", day: "Miércoles" },
      { start: "16:00", end: "18:00", day: "Jueves" },
      { start: "09:00", end: "11:00", day: "Viernes" }
    ];

    const randomSchedule = scheduleSlots.sort(() => Math.random() - 0.5).slice(0, 3);
    
    // Check if any schedule slot overlaps with the selected time interval
    const isOccupied = randomSchedule.some(slot => {
      // Two intervals overlap if: start1 < end2 && start2 < end1
      return slot.start < endTime && slot.end > startTime;
    });

    rooms.push({
      id: `${moduleName}-${i}`,
      code: roomCode,
      className: isOccupied ? classes[Math.floor(Math.random() * classes.length)] : undefined,
      schedule: randomSchedule,
      professor: isOccupied ? professors[Math.floor(Math.random() * professors.length)] : undefined,
      coordinator: coordinators[Math.floor(Math.random() * coordinators.length)],
      isAvailable: !isOccupied
    });
  }

  return rooms;
};

export default function App() {
  const [startTime, setStartTime] = useState<string>("09:00");
  const [endTime, setEndTime] = useState<string>("11:00");
  const [selectedModule, setSelectedModule] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"map" | "list">("map");
  const [selectedRoom, setSelectedRoom] = useState<RoomData | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [addClassOpen, setAddClassOpen] = useState(false);

  const modules = [
    { name: "Módulo A", icon: Building2 },
    { name: "Módulo B", icon: Building2 },
    { name: "Módulo C", icon: Building2 },
    { name: "Módulo D", icon: Building2 },
    { name: "Módulo Psicología", icon: Building2 },
    { name: "Laboratorios", icon: FlaskConical }
  ];

  const currentRooms = selectedModule ? generateMockData(selectedModule, startTime, endTime) : [];
  const availableCount = currentRooms.filter(r => r.isAvailable).length;
  const occupiedCount = currentRooms.filter(r => !r.isAvailable).length;

  const handleRoomClick = (room: RoomData) => {
    setSelectedRoom(room);
    setDetailsOpen(true);
  };

  const handleAddClass = () => {
    setDetailsOpen(false);
    setAddClassOpen(true);
  };

  const handleClassAdded = (classData: any) => {
    toast.success(`Clase "${classData.className}" agregada exitosamente al aula ${selectedRoom?.code}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-gray-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {!selectedModule ? (
          <>
            <div className="text-center mb-8">
              <h1 className="text-gray-900 mb-2">Sistema de Gestión de Aulas</h1>
              <p className="text-gray-600">Consulta la disponibilidad de aulas en tiempo real</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {modules.map((module) => (
                <ModuleCard
                  key={module.name}
                  name={module.name}
                  icon={module.icon}
                  onClick={() => setSelectedModule(module.name)}
                />
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="mb-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setSelectedModule(null)}
                  className="rounded-full border-2 border-gray-800 hover:bg-gray-800 hover:text-white"
                >
                  <ArrowLeft className="w-5 h-5" />
                </Button>
                <div>
                  <h2 className="text-gray-900">{selectedModule}</h2>
                  <p className="text-gray-600">
                    {availableCount} disponibles • {occupiedCount} ocupadas
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <TimeSelector 
                  startTime={startTime} 
                  endTime={endTime}
                  onStartTimeChange={setStartTime}
                  onEndTimeChange={setEndTime}
                />
                
                <div className="flex items-center gap-2 bg-white rounded-lg p-1 shadow-lg border-2 border-gray-800">
                  <Button
                    variant={viewMode === "map" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("map")}
                    className={viewMode === "map" ? "bg-gray-800 hover:bg-gray-900 text-white" : "hover:bg-gray-100"}
                  >
                    <LayoutGrid className="w-4 h-4 mr-2" />
                    Croquis
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                    className={viewMode === "list" ? "bg-gray-800 hover:bg-gray-900 text-white" : "hover:bg-gray-100"}
                  >
                    <List className="w-4 h-4 mr-2" />
                    Lista
                  </Button>
                </div>
              </div>
            </div>

            {viewMode === "map" ? (
              <RoomMap rooms={currentRooms} onRoomClick={handleRoomClick} />
            ) : (
              <RoomList rooms={currentRooms} onRoomClick={handleRoomClick} />
            )}

            <RoomDetails
              room={selectedRoom}
              open={detailsOpen}
              onClose={() => setDetailsOpen(false)}
              onAddClass={selectedRoom?.isAvailable ? handleAddClass : undefined}
            />

            <AddClassDialog
              open={addClassOpen}
              onClose={() => setAddClassOpen(false)}
              roomCode={selectedRoom?.code || ""}
              onAddClass={handleClassAdded}
            />
          </>
        )}
      </div>
    </div>
  );
}
