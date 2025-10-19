import React from "react";
import { Link } from "react-router-dom";

interface CategoriesHeaderProps {
  title: string;
  link: string;
}

const CategoriesHeader: React.FC<CategoriesHeaderProps> = ({ title, link }) => {
  return (
    <div className="mb-6 flex items-center justify-between">
      <h2 className="text-3xl font-bold mb-4">{title}</h2>
      <Link
        to={link}
        className="text-blue-600 hover:text-blue-800 font-semibold text-lg transition-all duration-150"
      >
        View All →
      </Link>
    </div>
  );
};

export default CategoriesHeader;
