import React, { useState } from "react";

interface ProjectProps {
  title: string;
  link: string;
  video: string;
  pitch: string;
  description: string;
}

const ProjectCard: React.FC<ProjectProps> = ({
  title,
  link,
  video,
  pitch,
  description,
}) => {
  const [showMore, setShowMore] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
      <div className="aspect-video">
        <iframe
          src={video}
          title={title}
          className="w-full h-full"
          allowFullScreen
        ></iframe>
      </div>

      <div className="p-4 flex flex-col justify-between">
        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
        <p className="text-gray-600 text-sm mt-1">{pitch}</p>

        {showMore && (
          <p className="text-gray-700 text-sm mt-2">{description}</p>
        )}

        <div className="flex justify-between items-center mt-3">
          <a
            href={link}
            target="_blank"
            className="text-indigo-600 text-sm hover:underline"
          >
            Visit Project ↗
          </a>
          <button
            className="text-indigo-500 text-sm font-medium"
            onClick={() => setShowMore(!showMore)}
          >
            {showMore ? "Show Less" : "Read More"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
