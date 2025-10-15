'use client';

import { useState } from 'react';
import PersonCard from './PersonCard';

const FamilyTree = ({ data, onPersonClick }) => {
  const [expanded, setExpanded] = useState(true);

  return (
    <div className="flex flex-col items-center">
      {/* Current Person & Spouse */}
      <div className="flex items-center gap-6 mb-10">
        <PersonCard person={data} onClick={() => onPersonClick(data)} />

        {data.spouse && (
          <>
            <div className="w-12 h-1 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"></div>
            <PersonCard
              person={data.spouse}
              onClick={() => onPersonClick(data.spouse)}
            />
          </>
        )}
      </div>

      {/* Children Section */}
      {data.children && data.children.length > 0 && (
        <div className="relative">
          {/* Vertical connector */}
          <div className="absolute top-0 left-1/2 w-1 h-6 bg-gradient-to-b from-purple-300 to-purple-500 transform -translate-x-1/2 rounded-full"></div>

          {/* Expand/Collapse button */}
          <button
            onClick={() => setExpanded(!expanded)}
            className="absolute top-3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-full text-sm font-bold hover:from-purple-600 hover:to-pink-600 transition-all duration-300 z-10 flex items-center justify-center shadow-lg hover:shadow-xl"
            title={expanded ? 'Collapse' : 'Expand'}
          >
            {expanded ? '−' : '+'}
          </button>

          {expanded && (
            <div className="pt-10">
              {/* Horizontal connector */}
              <div className="absolute top-6 left-1/2 w-1 h-4 bg-gradient-to-b from-purple-300 to-purple-500 transform -translate-x-1/2 rounded-full"></div>

              <div className="flex gap-10 justify-center relative">
                {data.children.map((child, index) => (
                  <div key={child.id} className="flex flex-col items-center">
                    {/* Horizontal line to child */}
                    <div
                      className="absolute top-0 h-1 bg-gradient-to-r from-purple-300 to-purple-500 rounded-full"
                      style={{
                        left: `${(index / (data.children.length - 1)) * 100}%`,
                        width:
                          index === 0 || index === data.children.length - 1
                            ? '50%'
                            : '100%',
                        transform:
                          index === 0
                            ? 'translateX(50%)'
                            : index === data.children.length - 1
                            ? 'translateX(-50%)'
                            : 'translateX(0)',
                      }}
                    ></div>

                    {/* Vertical connector to child */}
                    <div
                      className="absolute top-0 h-6 w-1 bg-gradient-to-b from-purple-300 to-purple-500 rounded-full"
                      style={{
                        left: `${(index / (data.children.length - 1)) * 100}%`,
                        transform: 'translateX(-50%)',
                      }}
                    ></div>

                    <div className="pt-6">
                      <FamilyTree data={child} onPersonClick={onPersonClick} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default FamilyTree;
