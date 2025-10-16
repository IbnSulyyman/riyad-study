interface IButton {
  primary?: boolean;
  children: React.ReactNode;
  modifier?: string;
  onClick?: () => void; // ✅ add this line
}

const Button = ({ primary, modifier, children, ...rest }: IButton) => {
  const baseStyle = `font-sans font-medium py-2 px-4 border rounded text-white`;

  const primaryStyle = {
    backgroundColor: '#200309',
    borderColor: '#200309',
  };

  const hoverStyle = {
    backgroundColor: '#3a0612',
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (primary) e.currentTarget.style.backgroundColor = hoverStyle.backgroundColor;
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (primary) e.currentTarget.style.backgroundColor = primaryStyle.backgroundColor;
  };

  return (
    <button
      type="button"
      style={primary ? primaryStyle : {}}
      className={`${baseStyle} ${modifier ?? ''}`}
      {...rest}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </button>
  );
};

export default Button;
