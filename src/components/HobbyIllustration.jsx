const HobbyIllustration = ({ variant }) => {
  const sharedProps = {
    viewBox: "0 0 200 200",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": true,
    focusable: "false",
  };

  if (variant === 0) {
    return (
      <svg {...sharedProps}>
        <path d="M48 105V88a52 52 0 0 1 104 0v17" stroke="currentColor" strokeWidth="5" />
        <rect x="39" y="98" width="26" height="48" rx="12" fill="#63c5b5" fillOpacity=".22" stroke="currentColor" strokeWidth="4" />
        <rect x="135" y="98" width="26" height="48" rx="12" fill="#63c5b5" fillOpacity=".22" stroke="currentColor" strokeWidth="4" />
        <path d="M99 48v39l27-7v35a13 13 0 1 1-7-12V67l-20 5" stroke="#cfe4de" strokeWidth="4" strokeLinejoin="round" />
        <circle cx="78" cy="157" r="4" fill="#63c5b5" />
        <circle cx="122" cy="158" r="3" fill="#63c5b5" fillOpacity=".65" />
      </svg>
    );
  }

  if (variant === 1) {
    return (
      <svg {...sharedProps}>
        <rect x="43" y="39" width="114" height="122" rx="9" fill="#63c5b5" fillOpacity=".08" stroke="currentColor" strokeWidth="4" />
        <path d="M61 132h78" stroke="currentColor" strokeOpacity=".45" strokeWidth="3" strokeLinecap="round" />
        <g transform="rotate(35 112 99)">
          <path d="M103 54h18v82l-9 19-9-19V54Z" fill="#63c5b5" fillOpacity=".3" stroke="#cfe4de" strokeWidth="4" strokeLinejoin="round" />
          <path d="M103 67h18M103 132h18" stroke="#cfe4de" strokeWidth="3" />
        </g>
        <circle cx="68" cy="62" r="5" fill="#63c5b5" />
        <circle cx="84" cy="62" r="5" fill="#cfe4de" fillOpacity=".7" />
      </svg>
    );
  }

  if (variant === 2) {
    return (
      <svg {...sharedProps}>
        <path d="M56 87c0-22 18-40 42-40s46 18 46 43c0 31-23 61-48 61-24 0-40-27-40-64Z" fill="#63c5b5" fillOpacity=".14" stroke="currentColor" strokeWidth="4" />
        <path d="M67 83c14 11 31 16 48 15 11-1 20-5 28-11M64 103c17 14 37 19 58 16M68 123c15 11 31 15 47 13M83 58c-4 16-2 32 6 46M105 49c-6 18-4 37 5 54M126 56c-7 15-8 31-2 46" stroke="#cfe4de" strokeOpacity=".8" strokeWidth="3" strokeLinecap="round" />
        <path d="m140 53 24-19" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
        <circle cx="165" cy="32" r="4" fill="#cfe4de" />
        <path d="m49 151 10-10" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg {...sharedProps}>
      <rect x="42" y="38" width="116" height="124" rx="10" fill="#63c5b5" fillOpacity=".08" stroke="currentColor" strokeWidth="4" />
      <path d="M58 139h84" stroke="currentColor" strokeOpacity=".45" strokeWidth="3" strokeLinecap="round" />
      <path d="m100 55 8 20 21 1-16 13 5 21-18-12-18 12 5-21-16-13 21-1 8-20Z" fill="#63c5b5" fillOpacity=".26" stroke="#cfe4de" strokeWidth="3" strokeLinejoin="round" />
      <path d="m145 57 3 8 8 3-8 3-3 8-3-8-8-3 8-3 3-8ZM59 81l2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5Z" fill="#cfe4de" />
      <path d="M72 121c7 5 16 8 28 8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
};

export default HobbyIllustration;
