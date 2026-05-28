const Badge = ({ role }) => {
  const styles = {
    staff: "bg-teal-50 text-teal-700",
    accountant: "bg-amber-50 text-amber-700",
    admin: "bg-purple-50 text-purple-700",
  };

  return (
    <span
      className={`text-xs px-2.5 py-0.5 rounded-full font-medium capitalize ${
        styles[role] ?? "bg-gray-100 text-gray-600"
      }`}
    >
      {role}
    </span>
  );
};

export default Badge;