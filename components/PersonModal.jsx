const PersonModal = ({ person, isOpen, onClose }) => {
  if (!isOpen || !person) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-purple-100">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-4">
            <div className="text-4xl">{person.photo || '👤'}</div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">
                {person.name}
              </h2>
              <p className="text-gray-600">
                {person.occupation || 'Family Member'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl font-bold hover:bg-gray-100 w-8 h-8 rounded-full transition-colors"
          >
            ×
          </button>
        </div>

        <div className="space-y-4 bg-gray-50 rounded-xl p-4">
          <div className="flex justify-between items-center">
            <strong className="text-gray-700">Birth Year:</strong>
            <span className="text-gray-600 bg-white px-3 py-1 rounded-full text-sm">
              {person.birthYear || 'Unknown'}
            </span>
          </div>

          {person.location && (
            <div className="flex justify-between items-center">
              <strong className="text-gray-700">Location:</strong>
              <span className="text-blue-600 bg-white px-3 py-1 rounded-full text-sm">
                📍 {person.location}
              </span>
            </div>
          )}

          {person.spouse && (
            <div className="flex justify-between items-center">
              <strong className="text-gray-700">Spouse:</strong>
              <span className="text-purple-600 bg-white px-3 py-1 rounded-full text-sm font-medium">
                💍 {person.spouse.name}
              </span>
            </div>
          )}

          {person.children && person.children.length > 0 && (
            <div>
              <strong className="text-gray-700 block mb-2">Children:</strong>
              <ul className="space-y-2">
                {person.children.map((child) => (
                  <li
                    key={child.id}
                    className="flex items-center gap-3 bg-white rounded-lg p-3 shadow-sm"
                  >
                    <span className="text-lg">{child.photo || '👤'}</span>
                    <div>
                      <span className="text-green-700 font-medium">
                        {child.name}
                      </span>
                      {child.birthYear && (
                        <span className="text-gray-500 text-sm ml-2">
                          ({child.birthYear})
                        </span>
                      )}
                      {child.occupation && (
                        <div className="text-xs text-blue-600">
                          {child.occupation}
                        </div>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default PersonModal;
