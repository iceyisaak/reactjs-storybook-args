type ButtonProps = {
  label: string;
  primary?: boolean;
  onClick?: () => void;
};

const SimpleButton = ({ label, primary = false, onClick }: ButtonProps) => {
  return (
    <button
      onClick={onClick}
      style={{
        backgroundColor: primary ? "blue" : "gray",
        color: "white",
        padding: "10px 20px",
        border: "none",
        borderRadius: "5px",
      }}
    >
      {label}
    </button>
  );
};

export default SimpleButton;
