import { useState, useEffect } from "react";
import { BookOpen, MapPin, Search, Calendar, ChevronRight, CheckCircle, ArrowLeft, RefreshCw, Layers } from "lucide-react";
import { LibraryRoom } from "../types";
import { LIBRARY_ROOMS } from "../data";

interface LibrarySubpageProps {
  lang: "ko" | "en";
  onBack: () => void;
}

export default function LibrarySubpage({ lang, onBack }: LibrarySubpageProps) {
  const [rooms, setRooms] = useState<LibraryRoom[]>(LIBRARY_ROOMS);
  const [selectedRoomId, setSelectedRoomId] = useState<string>("lib-1");
  const [studentIdInput, setStudentIdInput] = useState("");
  const [reservedSeat, setReservedSeat] = useState<{ roomId: string; seatNo: number } | null>(null);
  
  // Create 24 mock seats for each room
  // Seed seats based on selected room - e.g. seat 3, 5, 8 occupied, etc.
  const [seatsState, setSeatsState] = useState<boolean[]>([]); // true = occupied, false = free

  const selectedRoom = rooms.find(r => r.id === selectedRoomId) || rooms[0];

  useEffect(() => {
    // Generate a deterministically pseudo-random or stable state for the seats
    // depending on the room total/occupied ratio
    const totalRepresentedSeats = 28;
    const occupiedCount = Math.round((selectedRoom.occupiedSeats / selectedRoom.totalSeats) * totalRepresentedSeats);
    const mockSeats = Array(totalRepresentedSeats).fill(false);
    
    // occupy randomly but stable
    let count = 0;
    for (let i = 0; i < totalRepresentedSeats; i++) {
      if (count < occupiedCount && (i % 3 === 0 || i % 5 === 1 || i % 7 === 2)) {
        mockSeats[i] = true;
        count++;
      }
    }

    // If we have a reserved seat in this room, override to occupied
    if (reservedSeat && reservedSeat.roomId === selectedRoomId) {
      mockSeats[reservedSeat.seatNo] = true;
    }

    setSeatsState(mockSeats);
  }, [selectedRoomId, reservedSeat, rooms]);

  const handleReserveSeat = (seatIndex: number) => {
    if (reservedSeat) {
      alert(lang === "ko" ? "이미 예약된 좌석이 있습니다. 기존 좌석을 먼저 반납해 주세요." : "You already have a reserved seat. Return it first.");
      return;
    }
    
    if (!studentIdInput || studentIdInput.trim() === "") {
      alert(lang === "ko" ? "학번(Student ID)을 입력해 주세요!" : "Please write down your Student ID!");
      return;
    }

    // Process Booking
    setReservedSeat({ roomId: selectedRoomId, seatNo: seatIndex });
    
    // Update occupied counter in state
    setRooms(prev => prev.map(r => {
      if (r.id === selectedRoomId) {
        return { ...r, occupiedSeats: r.occupiedSeats + 1 };
      }
      return r;
    }));
  };

  const handleReturnSeat = () => {
    if (!reservedSeat) return;

    const sourceRoomId = reservedSeat.roomId;
    setReservedSeat(null);
    setRooms(prev => prev.map(r => {
      if (r.id === sourceRoomId) {
        return { ...r, occupiedSeats: Math.max(0, r.occupiedSeats - 1) };
      }
      return r;
    }));
  };

  const handleSimulateRefresh = () => {
    // Random updates to make the seat tracker feel completely alive!
    setRooms(prev => prev.map(r => {
      const shift = Math.floor(Math.random() * 5) - 2; // -2 to +2
      const newOccupied = Math.max(0, Math.min(r.totalSeats, r.occupiedSeats + shift));
      return { ...r, occupiedSeats: newOccupied };
    }));
  };

  return (
    <div className="py-10 bg-brand-surface font-sans" id="library-subpage">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back navigation */}
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand-primary hover:text-brand-primary-container mb-6 cursor-pointer"
          id="lib-back-btn"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{lang === "ko" ? "메인 화면으로 돌아가기" : "Back to Home"}</span>
        </button>

        {/* Title area */}
        <div className="bg-white border border-brand-outline-variant/30 rounded-lg p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-sans font-bold text-brand-on-surface flex items-center gap-2">
              <BookOpen className="w-8 h-8 text-brand-primary" />
              {lang === "ko" ? "중앙도서관 좌석예약시스템" : "Central Library Intelligent Seat Allocator"}
            </h1>
            <p className="text-sm text-brand-on-surface-variant mt-2 max-w-2xl leading-relaxed">
              {lang === "ko"
                ? "학생증(모바일학습증) 또는 학번을 활성화하여 중앙도서관 주요 열람실들의 실시간 잔여석을 확인하고 모바일 가상 예약을 대행할 수 있습니다."
                : "Verify real-time seat occupancy and reserve study tables in standard reading halls with your Student ID."}
            </p>
          </div>
          
          <button
            onClick={handleSimulateRefresh}
            className="px-4 py-2 border border-brand-outline-variant/50 hover:border-brand-primary hover:text-brand-primary rounded-md text-xs font-semibold flex items-center gap-1.5 bg-white transition-all cursor-pointer"
            id="lib-refresh-btn"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>{lang === "ko" ? "새로고침" : "Simulation Refresh"}</span>
          </button>
        </div>

        {/* Master Details Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: List of Reading Rooms (5/12) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <h3 className="text-sm font-bold text-brand-on-surface-variant uppercase tracking-wider flex items-center gap-1.5 px-1">
              <Layers className="w-4 h-4 text-brand-primary" />
              {lang === "ko" ? "열람실 현황 목록" : "Reading Rooms List"}
            </h3>

            {rooms.map((room) => {
              const occupancyRate = (room.occupiedSeats / room.totalSeats) * 100;
              const isFull = occupancyRate >= 90;
              const isSelected = selectedRoomId === room.id;

              return (
                <div
                  key={room.id}
                  onClick={() => setSelectedRoomId(room.id)}
                  className={`bg-white border p-5 rounded-lg flex justify-between items-center cursor-pointer transition-all ${
                    isSelected
                      ? "border-brand-primary ring-1 ring-brand-primary shadow-sm"
                      : "border-brand-outline-variant/30 hover:border-brand-outline-variant/80"
                  }`}
                  id={`room-item-${room.id}`}
                >
                  <div className="flex-1 pr-4">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-brand-primary font-mono">{room.floor}</span>
                      <span className={`w-1.5 h-1.5 rounded-full ${isFull ? "bg-rose-500" : "bg-emerald-500"}`} />
                    </div>
                    <h4 className="text-base font-bold text-brand-on-surface mt-1">{room.name}</h4>
                    
                    {/* Linear Progress Bar of occupancy */}
                    <div className="w-full bg-slate-100 h-2 rounded mt-3.5 overflow-hidden">
                      <div
                        className={`h-full rounded transition-all duration-500 ${
                          isFull ? "bg-rose-500" : occupancyRate >= 70 ? "bg-amber-500" : "bg-brand-primary"
                        }`}
                        style={{ width: `${occupancyRate}%` }}
                      />
                    </div>
                  </div>

                  <div className="text-right flex-shrink-0">
                    <p className="text-sm font-extrabold text-brand-on-surface font-mono">
                      {room.totalSeats - room.occupiedSeats} <span className="text-xs font-medium text-brand-on-surface-variant">석 가용</span>
                    </p>
                    <p className="text-[10px] text-brand-on-surface-variant/60 font-mono mt-1">
                      점유 : {room.occupiedSeats} / {room.totalSeats}
                    </p>
                  </div>
                </div>
              );
            })}

            {/* Quick Borrow Library Info */}
            <div className="bg-[#ebeef1]/55 border border-brand-outline-variant/20 rounded-lg p-5 mt-2">
              <h4 className="text-xs font-bold text-brand-on-surface tracking-wide uppercase mb-2">
                도서관 이용 수칙 (Usage Advice)
              </h4>
              <ul className="text-[11px] text-brand-on-surface-variant/90 space-y-2 leading-relaxed font-sans">
                <li>• 좌석 배정 후 4시간 단위로 사용 가능 (모바일 앱으로 연장가능 및 무단 3회 이석 시 7일 정제)</li>
                <li>• 노트북 전용석 외 구역에서는 키보드 조작 및 음향 노출 자제</li>
                <li>• 상호협력 스터디실(U-Lounge)은 당일 앱을 통해 사전 대관 예약 2시간 전 승인 필수</li>
              </ul>
            </div>
          </div>

          {/* Right Column: Seating Interactive Diagram Visualizer (7/12) */}
          <div className="lg:col-span-7" id="lib-seating-panel">
            <div className="bg-white border border-brand-outline-variant/30 rounded-lg p-6">
              
              <div className="border-b border-brand-outline-variant/25 pb-4 mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                  <h3 className="text-lg font-bold text-brand-on-surface">
                    {selectedRoom.name}
                  </h3>
                  <p className="text-xs text-brand-on-surface-variant font-sans mt-0.5">
                    {lang === "ko" ? "그린 박스를 클릭하여 좌석을 모바일 예약하세요." : "Click a green box to allocate desk."}
                  </p>
                </div>

                <div className="flex gap-4 text-[10px] font-bold text-brand-on-surface-variant">
                  <span className="flex items-center gap-1">
                    <span className="w-3 h-3 bg-emerald-100 border border-emerald-400 rounded-sm" />
                    Available ({seatsState.filter(s => !s).length})
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-3 h-3 bg-slate-200 border border-slate-300 rounded-sm" />
                    Occupied
                  </span>
                </div>
              </div>

              {/* Student identification portal prior to reservation */}
              <div className="bg-brand-surface border border-brand-outline-variant/30 rounded-lg p-4 mb-6">
                <div className="flex flex-col sm:flex-row items-center gap-3">
                  <div className="w-full">
                    <label className="block text-[10px] uppercase font-bold text-brand-on-surface-variant tracking-wider mb-1">
                      {lang === "ko" ? "1단계: 예약자 학번 기입" : "Step 1: Student ID Registration"}
                    </label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 bg-white border border-brand-outline-variant/60 rounded text-xs outline-none focus:border-brand-primary font-mono font-bold"
                      placeholder="e.g. 202612345"
                      value={studentIdInput}
                      onChange={(e) => setStudentIdInput(e.target.value)}
                    />
                  </div>
                  
                  {reservedSeat ? (
                    <div className="w-full sm:w-auto self-end whitespace-nowrap">
                      <button
                        onClick={handleReturnSeat}
                        className="w-full px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded cursor-pointer transition-all"
                      >
                        {lang === "ko" ? "내 좌석 반납" : "Return Seat"}
                      </button>
                    </div>
                  ) : null}
                </div>
                {reservedSeat && (
                  <div className="mt-3 text-xs text-brand-primary bg-brand-primary-light/20 p-2 border border-brand-primary-light/50 rounded flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-brand-primary" />
                    <span>
                      {lang === "ko"
                        ? `예약 완료: ${rooms.find(r => r.id === reservedSeat.roomId)?.name} - [좌석번호 ${reservedSeat.seatNo + 1}번]`
                        : `Allocated Desk No. ${reservedSeat.seatNo + 1} at ${rooms.find(r => r.id === reservedSeat.roomId)?.name}`}
                    </span>
                  </div>
                )}
              </div>

              {/* Visual Grid representing tables with 4 seats each */}
              <div className="p-4 sm:p-6 bg-brand-surface rounded-lg border border-brand-outline-variant/20 flex flex-col gap-6" id="lib-seating-grid-container">
                <div className="text-center bg-[#dbdee1] text-[10px] font-bold text-brand-on-surface-variant/80 py-1.5 rounded uppercase tracking-widest mb-2">
                  Entrance / 제어용 게이트 방향
                </div>

                <div className="grid grid-cols-4 sm:grid-cols-7 gap-4">
                  {seatsState.map((isOccupied, idx) => {
                    const isMySeat = reservedSeat && reservedSeat.roomId === selectedRoomId && reservedSeat.seatNo === idx;
                    
                    return (
                      <button
                        key={idx}
                        id={`seat-box-${idx}`}
                        disabled={isOccupied && !isMySeat}
                        onClick={() => handleReserveSeat(idx)}
                        className={`aspect-square sm:h-12 border rounded-md font-mono text-[11px] font-bold flex flex-col items-center justify-center transition-all ${
                          isMySeat
                            ? "bg-brand-primary text-white border-brand-primary-container scale-105 animate-pulse cursor-pointer"
                            : isOccupied
                            ? "bg-slate-200 text-slate-400 border-slate-300 cursor-not-allowed"
                            : "bg-emerald-50 text-emerald-700 border-emerald-300 hover:bg-emerald-100 hover:border-emerald-500 hover:scale-105 cursor-pointer"
                        }`}
                      >
                        <span>{idx + 1}</span>
                        {isMySeat ? (
                          <span className="text-[7.5px] scale-90 tracking-wide font-sans">{lang === "ko" ? "내자리" : "Mine"}</span>
                        ) : isOccupied ? (
                          <span className="text-[7.5px] scale-90 text-slate-400 font-sans">{lang === "ko" ? "선점" : "Full"}</span>
                        ) : (
                          <span className="text-[7.5px] scale-90 text-emerald-600 font-sans">{lang === "ko" ? "가능" : "Free"}</span>
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="text-center text-[10px] text-brand-on-surface-variant/60 font-medium py-1">
                  ※ 각 격자는 중앙열람대 스터디 구획을 분산 배치한 모식도입니다.
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
