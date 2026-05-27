import { useState, useEffect } from "react";
import { Home, Calculator, Settings, Play, CheckCircle, ArrowLeft, RefreshCw, Calendar, Loader2 } from "lucide-react";
import { DormRoomType, LaundryMachine } from "../types";
import { HOUSING_ROOM_TYPES, LAUNDRY_MACHINES } from "../data";

interface HousingSubpageProps {
  lang: "ko" | "en";
  onBack: () => void;
}

export default function HousingSubpage({ lang, onBack }: HousingSubpageProps) {
  const [roomTypes] = useState<DormRoomType[]>(HOUSING_ROOM_TYPES);
  const [selectedRoomId, setSelectedRoomId] = useState<string>("room-double");
  const [selectedMealPlan, setSelectedMealPlan] = useState<number>(450000); // Default: 2 Meals per day (₩450,000)
  const [semesterCount, setSemesterCount] = useState<number>(1);
  const [depositChecked, setDepositChecked] = useState<boolean>(true);

  // Laundry Statuses state
  const [laundries, setLaundries] = useState<LaundryMachine[]>(LAUNDRY_MACHINES);
  const [runningLaundryId, setRunningLaundryId] = useState<string | null>(null);

  // Simulation timer for running washers
  useEffect(() => {
    const interval = setInterval(() => {
      setLaundries((prev) =>
        prev.map((item) => {
          if (item.status === "In Use" && item.timeLeft > 0) {
            // Decement by 1 min (simulated or actual)
            // But if it's our running laundry, decrease faster or by 1
            return { ...item, timeLeft: item.timeLeft - 1 };
          } else if (item.status === "In Use" && item.timeLeft === 0) {
            return { ...item, status: "Available" };
          }
          return item;
        })
      );
    }, 10000); // every 10s decrement

    return () => clearInterval(interval);
  }, []);

  // Quick 30-sec active timer for our launched washer simulation
  const [actionTimer, setActionTimer] = useState<number>(0);
  useEffect(() => {
    let t: any;
    if (actionTimer > 0) {
      t = setTimeout(() => {
        setActionTimer((prev) => prev - 1);
      }, 1000);
    } else if (actionTimer === 0 && runningLaundryId) {
      // Completed!
      setLaundries((prev) =>
        prev.map((item) => {
          if (item.id === runningLaundryId) {
            return { ...item, status: "Available", timeLeft: 0 };
          }
          return item;
        })
      );
      setRunningLaundryId(null);
    }
    return () => clearTimeout(t);
  }, [actionTimer, runningLaundryId]);

  const handleStartSimulatedLaundry = (id: string) => {
    if (runningLaundryId) return;

    setRunningLaundryId(id);
    setActionTimer(30); // 30-second live wash cycle

    setLaundries((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          return { ...item, status: "In Use", timeLeft: 30 };
        }
        return item;
      })
    );
  };

  // Cost calculator math
  const chosenRoom = roomTypes.find((r) => r.id === selectedRoomId) || roomTypes[0];
  const roomCost = chosenRoom.costSemester * semesterCount;
  const mealCost = selectedMealPlan * semesterCount;
  const deposit = depositChecked ? 100000 : 0; // Key deposit
  const totalBill = roomCost + mealCost + deposit;

  return (
    <div className="py-10 bg-brand-surface font-sans" id="housing-subpage">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back navigation */}
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand-primary hover:text-brand-primary-container mb-6 cursor-pointer"
          id="housing-back-btn"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{lang === "ko" ? "메인 화면으로 돌아가기" : "Back to Home"}</span>
        </button>

        {/* Title panel */}
        <div className="bg-white border border-brand-outline-variant/30 rounded-lg p-6 md:p-8 mb-8">
          <h1 className="text-3xl font-sans font-bold text-brand-on-surface flex items-center gap-2">
            <Home className="w-8 h-8 text-brand-primary" />
            {lang === "ko" ? "우암마을 학생생활관 도우미" : "Residence Halls Smart Helper"}
          </h1>
          <p className="text-sm text-brand-on-surface-variant mt-2 max-w-2xl leading-relaxed font-sans">
            {lang === "ko"
              ? "우암마을 생활관 투명 비용 계산기, 세탁동 기기들의 실시간 가동 현황 스터디까지 원스톱으로 사생 여러분의 복지를 극대화합니다."
              : "Explore housing allocations, run a detailed rent simulator, and track real-time washer metrics inside your residential quarters."}
          </p>
        </div>

        {/* Master Details: Cost Calculator (Left) and Laundry Tracker (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Dorm Cost Calculator (7/12) */}
          <div className="lg:col-span-7 bg-white border border-brand-outline-variant/30 rounded-lg p-6 sm:p-8">
            <h3 className="text-lg font-bold text-brand-on-surface flex items-center gap-2 mb-6">
              <Calculator className="w-5 h-5 text-brand-primary" />
              {lang === "ko" ? "생활관 관리비 정밀 계산기" : "Dormitory Tuition & Meals Estimator"}
            </h3>

            <div className="space-y-6">
              {/* Box 1: Room Occupancy Selection */}
              <div>
                <label className="block text-xs font-bold text-brand-on-surface-variant tracking-wider uppercase mb-3">
                  {lang === "ko" ? "1. 희망 실형 구분" : "1. Room Classification Selection"}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {roomTypes.map((room) => (
                    <button
                      key={room.id}
                      type="button"
                      onClick={() => setSelectedRoomId(room.id)}
                      className={`p-4 border rounded-lg text-left transition-all ${
                        selectedRoomId === room.id
                          ? "border-brand-primary bg-brand-surface ring-1 ring-brand-primary"
                          : "border-brand-outline-variant/30 hover:border-brand-outline-variant/80"
                      }`}
                      id={`calc-room-${room.id}`}
                    >
                      <h4 className="text-sm font-bold text-brand-on-surface">{room.name}</h4>
                      <p className="text-xs font-mono font-bold text-brand-primary mt-1.5">
                        ₩{room.costSemester.toLocaleString()} <span className="text-[10px] font-medium text-slate-500">/학기</span>
                      </p>
                      <p className="text-[10px] text-brand-on-surface-variant/75 mt-2 leading-tight">
                        {room.description.slice(0, 32)}...
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Box 2: Meal plans */}
              <div>
                <label className="block text-xs font-bold text-brand-on-surface-variant tracking-wider uppercase mb-3">
                  {lang === "ko" ? "2. 식사 옵션 프로그램" : "2. Meal Option Plan (Cheongju Cafeteria)"}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { label: lang === "ko" ? "식사 없음" : "No Meals", cost: 0 },
                    { label: lang === "ko" ? "주말만 제공" : "Weekend only", cost: 180000 },
                    { label: lang === "ko" ? "일 2식 패스" : "2 Meals / day", cost: 450000 },
                    { label: lang === "ko" ? "일 3식 패스" : "3 Meals / day", cost: 680000 }
                  ].map((meal, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedMealPlan(meal.cost)}
                      className={`p-3 border rounded-lg text-center transition-all cursor-pointer text-xs ${
                        selectedMealPlan === meal.cost
                          ? "border-brand-primary bg-brand-surface font-semibold text-brand-primary"
                          : "border-brand-outline-variant/30 hover:border-brand-outline-variant/80"
                      }`}
                    >
                      <div>{meal.label}</div>
                      <div className="font-mono font-bold text-[10px] mt-1 text-slate-500">
                        + ₩{meal.cost.toLocaleString()}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Box 3: Semesters and Deposits */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                <div>
                  <label className="block text-xs font-bold text-brand-on-surface-variant tracking-wider uppercase mb-2">
                    {lang === "ko" ? "3. 거주 기간 단위" : "3. Length of Stay"}
                  </label>
                  <select
                    className="w-full px-3 py-2 bg-brand-surface border border-brand-outline-variant/60 rounded text-xs outline-none focus:border-brand-primary font-semibold"
                    value={semesterCount}
                    onChange={(e) => setSemesterCount(Number(e.target.value))}
                  >
                    <option value={1}>{lang === "ko" ? "1 학기 (Standard)" : "1 Semester"}</option>
                    <option value={2}>{lang === "ko" ? "2 학기 (정규 학년)" : "2 Semesters (Academic Year)"}</option>
                    <option value={3}>{lang === "ko" ? "방학 포함 연간 거주" : "Full year with summer break"}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-brand-on-surface-variant tracking-wider uppercase mb-2">
                    {lang === "ko" ? "4. 입사 보증금 항목" : "4. Facilities Key Deposit"}
                  </label>
                  <label className="flex items-center gap-3 bg-brand-surface border border-brand-outline-variant/40 rounded p-2.5 cursor-pointer text-xs font-medium">
                    <input
                      type="checkbox"
                      checked={depositChecked}
                      onChange={(e) => setDepositChecked(e.target.checked)}
                      className="w-4 h-4 text-brand-primary rounded"
                    />
                    <span>
                      {lang === "ko" ? "비품 위생 보증금 (₩100,000, 퇴사시 반납)" : "Include standard deposit (₩100,000, fully refundable)"}
                    </span>
                  </label>
                </div>
              </div>

              {/* Total Calculation Output */}
              <div className="bg-[#ebeef1]/50 border border-brand-outline-variant/30 rounded-lg p-6 mt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h4 className="text-xs font-bold text-brand-on-surface-variant uppercase tracking-wider">
                    {lang === "ko" ? "최종 납부 모의 세부" : "Calculated Semi-Annual Rent Breakdown"}
                  </h4>
                  <p className="text-[11px] text-brand-on-surface-variant mt-2 font-sans font-medium">
                    관리비 [₩{roomCost.toLocaleString()}] + 급식비 [₩{mealCost.toLocaleString()}] 
                    {deposit > 0 ? ` + 예치금 [₩${deposit.toLocaleString()}]` : ""}
                  </p>
                </div>
                
                <div className="text-right">
                  <span className="text-[10px] text-slate-500 font-bold uppercase block tracking-wider">Estimated Total</span>
                  <span className="text-2xl sm:text-3xl font-extrabold text-brand-primary font-mono tracking-tight text-right">
                    ₩{totalBill.toLocaleString()}
                  </span>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Laundry Machine Availability Tracker (5/12) */}
          <div className="lg:col-span-5 bg-white border border-brand-outline-variant/30 rounded-lg p-6">
            <h3 className="text-lg font-bold text-brand-on-surface flex items-center gap-2 mb-2">
              <Settings className="w-5 h-5 text-brand-primary" />
              {lang === "ko" ? "실시간 세탁실 가동 현황" : "Dorm Laundry Machine Hub"}
            </h3>
            <p className="text-xs text-brand-on-surface-variant font-sans mb-6">
              {lang === "ko" ? "우암복지관 지하실의 세탁설비 작동기 현황판입니다." : "Track washer/dryer availability and simulation times."}
            </p>

            {/* active simulation visual container */}
            {runningLaundryId ? (
              <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded flex items-center gap-3 animate-pulse">
                <Loader2 className="w-5 h-5 animate-spin text-emerald-600" />
                <div>
                  <p className="text-xs font-bold">
                    {lang === "ko" ? "내 원격 세탁기 가동 중!" : "Active Wash Tracker"}
                  </p>
                  <p className="text-[10px] text-emerald-700 font-mono mt-0.5">
                    Simulation cycle completes in {actionTimer}s (Secs)
                  </p>
                </div>
              </div>
            ) : null}

            {/* list of laundry slots */}
            <div className="space-y-3.5" id="laundry-list">
              {laundries.map((item) => {
                const isAvailable = item.status === "Available";
                const isOutOfOrder = item.status === "Out of Order";
                
                return (
                  <div
                    key={item.id}
                    className="flex justify-between items-center p-3 border border-brand-outline-variant/20 rounded-lg"
                    id={`laundry-row-${item.id}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${
                        item.type === "Washer" ? "bg-indigo-100 text-indigo-700" : "bg-amber-100 text-amber-700"
                      }`}>
                        {item.id}
                      </div>

                      <div>
                        <p className="text-xs font-bold text-brand-on-surface">
                          {item.type === "Washer" ? (lang === "ko" ? "세탁기" : "Washer") : (lang === "ko" ? "건조기" : "Dryer")}
                        </p>
                        <p className="text-[10px] text-brand-on-surface-variant/70 mt-0.5">
                          {isAvailable 
                            ? (lang === "ko" ? "즉시 사용 가능" : "Ready to launch") 
                            : isOutOfOrder 
                            ? (lang === "ko" ? "고장 (수리 중)" : "Under Maintenance") 
                            : (lang === "ko" ? `${item.timeLeft}분 전 남음` : `${item.timeLeft} mins left`)}
                        </p>
                      </div>
                    </div>

                    <div>
                      {isAvailable ? (
                        <button
                          onClick={() => handleStartSimulatedLaundry(item.id)}
                          disabled={!!runningLaundryId}
                          className={`px-3 py-1.5 rounded text-[10px] font-bold tracking-wide flex items-center gap-1 transition-all ${
                            runningLaundryId 
                              ? "bg-slate-100 text-slate-400 cursor-not-allowed" 
                              : "bg-brand-primary hover:bg-brand-primary-container text-white cursor-pointer"
                          }`}
                        >
                          <Play className="w-2.5 h-2.5" />
                          <span>{lang === "ko" ? "원격시작" : "Start"}</span>
                        </button>
                      ) : (
                        <span className={`px-2 py-1 rounded text-[9px] font-bold ${
                          isOutOfOrder 
                            ? "bg-rose-100 text-rose-700" 
                            : "bg-amber-100 text-amber-800"
                        }`}>
                          {item.status.toUpperCase()}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
