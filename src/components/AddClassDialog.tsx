import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Input } from "./ui/input";
import { useState } from "react";
import { BookOpen, User, GraduationCap, CalendarDays } from "lucide-react";

interface AddClassDialogProps {
  open: boolean;
  onClose: () => void;
  roomCode: string;
  onAddClass: (classData: {
    className: string;
    professor: string;
    coordinator: string;
    day: string;
    startTime: string;
    endTime: string;
  }) => void;
}

const availableClasses = [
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
  "Psicología Clínica",
  "Psicología Social",
  "Psicología del Desarrollo",
  "Metodología de la Investigación",
  "Estadística Aplicada",
  "Ética Profesional"
];

const availableProfessors = [
  "Prof. Luis Hernández",
  "Prof. Carmen Ruiz",
  "Prof. Miguel Ángel Torres",
  "Prof. Patricia López",
  "Prof. Fernando Castro",
  "Prof. Elena Martínez",
  "Prof. Diego Sánchez",
  "Prof. Sofia Ramírez"
];

const availableCoordinators = [
  "Dr. Juan Pérez", 
  "Dra. María González", 
  "Ing. Carlos Ramírez",
  "Dra. Ana Martínez",
  "Dr. Roberto Silva"
];

const daysOfWeek = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];

export default function AddClassDialog({ open, onClose, roomCode, onAddClass }: AddClassDialogProps) {
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedProfessor, setSelectedProfessor] = useState("");
  const [selectedCoordinator, setSelectedCoordinator] = useState("");
  const [selectedDay, setSelectedDay] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");

  const handleSubmit = () => {
    if (selectedClass && selectedProfessor && selectedCoordinator && selectedDay && startTime && endTime) {
      onAddClass({
        className: selectedClass,
        professor: selectedProfessor,
        coordinator: selectedCoordinator,
        day: selectedDay,
        startTime,
        endTime
      });
      
      // Reset form
      setSelectedClass("");
      setSelectedProfessor("");
      setSelectedCoordinator("");
      setSelectedDay("");
      setStartTime("");
      setEndTime("");
      onClose();
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-[550px] bg-white border-2 border-gray-800 shadow-2xl">
        <DialogHeader>
          <DialogTitle className="text-gray-900">Agregar Clase - Aula {roomCode}</DialogTitle>
          <DialogDescription className="text-gray-600">
            Selecciona una clase y asigna los detalles del horario
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label className="flex items-center gap-2 text-gray-700">
              <BookOpen className="w-4 h-4 text-blue-500" />
              Clase
            </Label>
            <Select value={selectedClass} onValueChange={setSelectedClass}>
              <SelectTrigger className="border-2 border-gray-300 focus:border-blue-500">
                <SelectValue placeholder="Selecciona una clase" />
              </SelectTrigger>
              <SelectContent>
                {availableClasses.map((cls) => (
                  <SelectItem key={cls} value={cls}>
                    {cls}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-2 text-gray-700">
              <User className="w-4 h-4 text-blue-500" />
              Docente
            </Label>
            <Select value={selectedProfessor} onValueChange={setSelectedProfessor}>
              <SelectTrigger className="border-2 border-gray-300 focus:border-blue-500">
                <SelectValue placeholder="Selecciona un docente" />
              </SelectTrigger>
              <SelectContent>
                {availableProfessors.map((prof) => (
                  <SelectItem key={prof} value={prof}>
                    {prof}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-2 text-gray-700">
              <GraduationCap className="w-4 h-4 text-blue-500" />
              Coordinador
            </Label>
            <Select value={selectedCoordinator} onValueChange={setSelectedCoordinator}>
              <SelectTrigger className="border-2 border-gray-300 focus:border-blue-500">
                <SelectValue placeholder="Selecciona un coordinador" />
              </SelectTrigger>
              <SelectContent>
                {availableCoordinators.map((coord) => (
                  <SelectItem key={coord} value={coord}>
                    {coord}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-2 text-gray-700">
              <CalendarDays className="w-4 h-4 text-blue-500" />
              Día
            </Label>
            <Select value={selectedDay} onValueChange={setSelectedDay}>
              <SelectTrigger className="border-2 border-gray-300 focus:border-blue-500">
                <SelectValue placeholder="Selecciona un día" />
              </SelectTrigger>
              <SelectContent>
                {daysOfWeek.map((day) => (
                  <SelectItem key={day} value={day}>
                    {day}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-gray-700">Hora Inicio</Label>
              <Input 
                type="time" 
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="border-2 border-gray-300 focus:border-blue-500"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-gray-700">Hora Fin</Label>
              <Input 
                type="time" 
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="border-2 border-gray-300 focus:border-blue-500"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <Button
            variant="outline"
            onClick={onClose}
            className="border-gray-800 text-gray-900 hover:bg-gray-100"
          >
            Cancelar
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={!selectedClass || !selectedProfessor || !selectedCoordinator || !selectedDay || !startTime || !endTime}
            className="bg-gray-800 hover:bg-gray-900 text-white disabled:opacity-50"
          >
            Agregar Clase
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
