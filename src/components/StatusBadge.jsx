const STATUS_STYLES = {
  Applied: {
    bg: "#d5defd",
    text: "#1f2937",
  },
  Interview: {
    bg: "#f0cbd7",
    text: "#1f2937",
  },
  Offer: {
    bg: "#dbe6db",
    text: "#1f2937",
  },
  Rejected: {
    bg: "#bbbbbb",
    text: "#1f2937",
  },
};

const StatusBadge = ({ status = "Applied" }) => {
  const style = STATUS_STYLES[status] || STATUS_STYLES.Applied;

  return (
    <span
      className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium"
      style={{
        backgroundColor: style.bg,
        color: style.text,
      }}
    >
      {status}
    </span>
  );
};

export default StatusBadge;
