export function Logo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background Circle */}
      <circle cx="50" cy="50" r="48" fill="#384076" />
      
      {/* Inner Design - Letter A with graduation cap style */}
      <path
        d="M50 25L70 40L67 42L50 30L33 42L30 40L50 25Z"
        fill="white"
      />
      
      {/* Letter A body */}
      <path
        d="M35 45L50 35L65 45L65 70L60 70L60 48L50 41L40 48L40 70L35 70L35 45Z"
        fill="white"
      />
      
      {/* CDC Text or additional emblem detail */}
      <path
        d="M45 55L45 60L55 60L55 55L45 55Z"
        fill="#384076"
      />
      
      {/* Bottom accent line */}
      <rect x="30" y="75" width="40" height="3" rx="1.5" fill="white" />
    </svg>
  );
}

export function LogoText({ 
  showSubtext = true, 
  textColor = "text-gray-900",
  subtextColor = "text-gray-500"
}: { 
  showSubtext?: boolean;
  textColor?: string;
  subtextColor?: string;
}) {
  return (
    <div>
      <div className={`font-bold text-lg ${textColor}`}>AUST CDC</div>
      {showSubtext && (
        <div className={`text-xs ${subtextColor}`}>Career Development Club</div>
      )}
    </div>
  );
}
