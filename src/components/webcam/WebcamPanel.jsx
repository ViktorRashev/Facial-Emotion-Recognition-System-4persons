import useWebcam from "../../hooks/useWebcam.js";
import Button from "../ui/Button.jsx";
import Icon from "../ui/Icon.jsx";
import StatusBadge from "../ui/StatusBadge.jsx";

/**
 * Панел „Уеб камера“: видео, наслагване с лицеви точки и бутони за управление.
 * Остава монтиран и в режим „Снимка“ (само скрит), за да може камерата да се спре коректно.
 */
export default function WebcamPanel({ active, onResult, onError }) {
  const { videoRef, canvasRef, status, isActive, isStarting, noFace, start, stop } = useWebcam({
    active,
    onResult,
    onError
  });

  return (
    <div className={active ? "" : "hidden"}>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <h2 className="text-lg font-semibold text-slate-900">Преглед от уеб камера</h2>
        <StatusBadge text={status.text} tone={status.tone} />
      </div>

      <div className="relative w-full aspect-video bg-slate-100 rounded-lg border border-slate-200 overflow-hidden flex items-center justify-center">
        <video
          ref={videoRef}
          className={`w-full h-full object-cover ${isActive ? "" : "hidden"}`}
          autoPlay
          muted
          playsInline
        />
        <canvas
          ref={canvasRef}
          className={`absolute inset-0 w-full h-full object-cover pointer-events-none ${isActive ? "" : "hidden"}`}
        />

        {!isActive && (
          <div className="text-center px-6 py-8">
            <div className="mx-auto w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 mb-3">
              <Icon name="camera" className="w-6 h-6" />
            </div>
            <p className="text-sm font-medium text-slate-700">Камерата не е активна</p>
            <p className="text-xs text-slate-500 mt-1">
              Натиснете бутона „Стартирай камерата“, за да разрешите достъп и да започнете разпознаването.
            </p>
          </div>
        )}
      </div>

      {noFace && (
        <div className="mt-3 rounded-lg bg-amber-50 border border-amber-200 px-3.5 py-2.5 text-sm text-amber-900">
          Не е открито лице. Моля, застанете пред камерата.
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button icon="play" onClick={start} disabled={isStarting || isActive}>
          Стартирай камерата
        </Button>
        <Button variant="secondary" icon="stop" onClick={stop} disabled={!isActive}>
          Спри камерата
        </Button>
      </div>
    </div>
  );
}
