import { X } from "lucide-react";
import { useAudio } from "../../context/audio-context";

export default function CloseDetailsButton({ onClose, iconSize }) {
  const { pause, seek } = useAudio();

  function closeDetails() {
    pause();
    seek(0);
    onClose();
  }

  return (
    <button
      type="button"
      aria-label="Close song details"
      onClick={closeDetails}
      className="text-gray-600 hover:text-gray-700 hover:bg-gray-200 p-2 rounded-sm"
    >
      <X size={iconSize} />
    </button>
  );
}
